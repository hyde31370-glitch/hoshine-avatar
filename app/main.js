// スミ視訊替身：控制面板與乾淨畫面分成兩個視窗；畫面同時送進虛擬攝影機
const { app, BrowserWindow, protocol, net, ipcMain, session, screen, shell } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url'), { execFile } = require('child_process');
const W = 1280, H = 720, SITE = path.join(__dirname, 'site'), test = (process.argv.find(a => a.startsWith('--selftest=')) || '').slice(11);
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion'); app.commandLine.appendSwitch('disable-renderer-backgrounding'); app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
if (test) { for (const s of ['use-fake-device-for-media-stream', 'enable-unsafe-swiftshader', 'ignore-gpu-blocklist']) app.commandLine.appendSwitch(s); app.commandLine.appendSwitch('use-angle', 'swiftshader') }
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, codeCache: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
const VC = path.join(__dirname, 'vcam').replace('app.asar', 'app.asar.unpacked'); let panel, out, quitting = false, last = null, kind = '2d';
const cfgF = path.join(app.getPath('userData'), 'sumi.json'); let cfg = { kind: '2d', show: true, cam: false, dev: '', mode: '', view: '半身' }; try { Object.assign(cfg, JSON.parse(fs.readFileSync(cfgF, 'utf8'))) } catch (e) { } const save = () => { try { fs.writeFileSync(cfgF, JSON.stringify(cfg)) } catch (e) { } };
const reg = (mode) => Promise.all(['x64', 'x86'].map(a => new Promise(r => execFile(path.join(VC, a, 'sumicam_reg.exe'), [mode, path.join(VC, a, 'sumicam.dll')], { windowsHide: true }, (e, so) => r({ a, ok: !e, m: (so || '') + (e ? e.message : '') })))));
const load = k => { kind = cfg.kind = k; save(); return out.loadURL(`app://sumi/${k === '3d' ? 'mmd' : 'sumi'}/index.html`) };
function place(show) { cfg.show = show; save(); const a = screen.getPrimaryDisplay().workArea; if (show) { out.setSkipTaskbar(false); const w = Math.min(W, Math.round(a.width * .55)); out.setContentSize(w, Math.round(w * 9 / 16)); out.setPosition(a.x + 20, a.y + 20) } else { out.setSkipTaskbar(true); out.setContentSize(960, 540); out.setPosition(-20000, -20000) } }
app.on('second-instance', () => { if (panel) { panel.restore(); panel.focus() } });
app.whenReady().then(async () => {
  protocol.handle('app', q => { const u = new URL(q.url); const f = path.normalize(path.join(SITE, decodeURIComponent(u.pathname))); if (!f.startsWith(SITE + path.sep)) return new Response('', { status: 403 }); return net.fetch(pathToFileURL(f).toString()).then(r => { const h = new Headers(r.headers), t = { '.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm', '.webp': 'image/webp', '.json': 'application/json' }[path.extname(f)]; if (t) h.set('content-type', t); return new Response(r.body, { status: r.status, headers: h }) }).catch(() => new Response('', { status: 404 })) });
  const ok = p => ['media', 'display-capture', 'mediaKeySystem'].includes(p), S = session.defaultSession; S.setPermissionRequestHandler((w, p, cb) => cb(ok(p))); S.setPermissionCheckHandler((w, p) => ok(p));
  S.setDisplayMediaRequestHandler((q, cb) => cb({ video: out.webContents.mainFrame }));
  const wp = { backgroundThrottling: false, contextIsolation: false, sandbox: false };
  out = new BrowserWindow({ width: W, height: H, useContentSize: true, title: 'スミ畫面', autoHideMenuBar: true, backgroundColor: '#1c1a3a', show: false, icon: path.join(__dirname, 'icon.png'), webPreferences: { ...wp, preload: path.join(__dirname, 'out.js') } }); out.removeMenu(); out.setAspectRatio(16 / 9); out.on('page-title-updated', e => e.preventDefault());
  out.on('close', e => { if (!quitting) { e.preventDefault(); place(false); panel.webContents.send('cfg', cfg) } });
  panel = new BrowserWindow({ width: 1180, height: 800, minWidth: 760, minHeight: 560, title: 'スミ控制面板', autoHideMenuBar: true, backgroundColor: '#f6f5ff', icon: path.join(__dirname, 'icon.png'), webPreferences: { ...wp, nodeIntegration: true } }); panel.removeMenu();
  panel.on('close', () => { quitting = true; app.quit() });
  for (const w of [out, panel]) { w.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); w.webContents.on('will-navigate', (e, u) => { if (!/^(app:\/\/sumi\/|file:)/.test(u)) e.preventDefault() }) }
  ipcMain.on('state', (e, s) => { last = s; panel.webContents.send('state', s) }); ipcMain.on('do', (e, m) => out.webContents.send('do', m)); ipcMain.on('kind', (e, k) => load(k)); ipcMain.on('show', (e, v) => { place(v); panel.webContents.send('cfg', cfg) }); ipcMain.on('cfg', (e, c) => { Object.assign(cfg, c); save() }); ipcMain.handle('cfg', () => ({ ...cfg, VC, W, H, test: !!test })); ipcMain.on('outcfg', e => e.returnValue = cfg);
  ipcMain.handle('reg', (e, m) => reg(m)); ipcMain.on('input', (e, v) => { const [w, h] = out.getContentSize(); out.webContents.sendInputEvent({ ...v, x: Math.round(v.fx * w), y: Math.round(v.fy * h) }) }); ipcMain.handle('capgo', () => panel.webContents.executeJavaScript('window.__cap()', true));
  const L = []; const log = t => { L.push(t); console.log(t); if (test) fs.writeFileSync(path.join(test, 'log.txt'), L.join('\n')) }; if (test) { panel.webContents.on('console-message', (e) => log('P ' + e.message)); out.webContents.on('console-message', e => log('O ' + e.message)); out.webContents.on('render-process-gone', (e, d) => log('GONE ' + JSON.stringify(d))) } ipcMain.on('log', (e, t) => log(t));
  place(test ? true : cfg.show); out.showInactive(); if (test) cfg.kind = '2d'; await panel.loadFile(path.join(__dirname, 'panel.html')); load(cfg.kind).catch(e => log(String(e)));
  if (test) selftest(log);
});
app.on('window-all-closed', () => app.quit());
async function selftest(log) { // 自動檢查：兩種角色、鏡頭模式、虛擬攝影機
  const nap = t => new Promise(r => setTimeout(r, t)), until = async (f, s = 240) => { for (let i = 0; i < s * 2; i++) { if (await f()) return true; await nap(500) } log('TIMEOUT ' + f); return false }, mark = n => fs.writeFileSync(path.join(test, n), '1'), has = n => fs.existsSync(path.join(test, n)), pic = async (w, n) => fs.writeFileSync(path.join(test, n), (await w.webContents.capturePage()).toPNG());
  try { log('reg ' + JSON.stringify(await reg('r')));
    for (const k of ['2d', '3d']) { if (k === '3d') { last = null; load('3d') } await until(() => last && last.kind === k && last.ready); if (k === '2d') await panel.webContents.executeJavaScript('window.__camOn(true)', true); else out.webContents.send('do', { t: 'click', g: 'looks0', i: 2 }); await nap(k === '3d' ? 45000 : 12000); await pic(out, k + '_out.png'); await pic(panel, k + '_panel.png'); mark('ready-' + k); await until(() => has('go-' + k)) }
    out.webContents.send('do', { t: 'click', g: 'modes', i: 1 }); await until(() => last && last.mode === 'cam' && !last.status, 150); await nap(4000); log('CAM ' + JSON.stringify([last.mode, last.status])); await pic(panel, 'cam_panel.png'); log('stats ' + await panel.webContents.executeJavaScript('JSON.stringify(window.__stat)'));
  } catch (e) { log('ERR ' + e.stack) } mark('done'); await until(() => has('quit'), 120); quitting = true; app.quit() }
