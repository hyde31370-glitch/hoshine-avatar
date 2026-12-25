// 交給 Muse：原話直接送，不改寫、不等確認
const { ipcRenderer: ipc } = require('electron'), $ = i => document.getElementById(i);
const SAY = { sent: '已送出，Muse 開始做了', login: '先在跳出的視窗登入 Muse，登入好會自動送出', full: 'Muse 的輸入框裡還有別的字，清掉再送一次', unsure: '字已經填好，但不確定有沒有送出，請看一下 Muse 視窗', busy: '上一件還在送，等一下' };
const note = t => $('mn').textContent = t; let log = () => { };
async function go(t) { t = String(t || '').trim().slice(0, 12000); if (!t) return 'none'; note('打開 Muse…'); $('mgo').disabled = true; try { const r = await ipc.invoke('muse', t); note(SAY[r] || 'Muse 打不開，可以改用「用我的瀏覽器開」'); if (r === 'sent' || r === 'login') log(t); return r } finally { $('mgo').disabled = false } }
function ui(f) { log = f; const send = async () => { const r = await go($('mt').value); if (r === 'sent' || r === 'login') $('mt').value = '' }; $('mgo').onclick = send; $('mt').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send() } }); $('mopen').onclick = () => ipc.send('museshow'); $('mweb').onclick = async () => { await navigator.clipboard.writeText($('mt').value).catch(() => { }); ipc.send('open', 'https://muse.ai/'); note('內容已複製，到 Muse 的輸入框按 Ctrl+V 貼上') }; ipc.on('muselate', (e, r) => note(SAY[r] || SAY.unsure)) }
module.exports = { go, ui, note };
