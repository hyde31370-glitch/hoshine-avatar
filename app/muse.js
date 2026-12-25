// 交給 Muse：原話直接送，不改寫、不等確認
const { ipcRenderer: ipc } = require('electron'), $ = i => document.getElementById(i);
const SAY = { sent: '已送出，Muse 開始做了', login: 'Muse 還沒登入或頁面沒開好，登入後再送一次', full: 'Muse 的輸入框裡還有別的字，清掉再送一次', unsure: '字已經貼上，但不確定有沒有送出，請看一下 Chrome', focus: 'Chrome 被擋住，沒有貼上。點一下 Chrome 再送一次', busy: '上一件還在送，等一下', nochrome: '找不到 Chrome' };
const note = t => $('mn').textContent = t; let log = () => { };
async function go(t) { t = String(t || '').trim().slice(0, 12000); if (!t) return 'none'; note('打開 Chrome 的 Muse…'); $('mgo').disabled = true; try { const r = await ipc.invoke('muse', t); note(SAY[r] || 'Muse 打不開'); if (r === 'sent') log(t); return r } finally { $('mgo').disabled = false } }
function ui(f) { log = f; const send = async () => { const r = await go($('mt').value); if (r === 'sent') $('mt').value = '' }; $('mgo').onclick = send; $('mt').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send() } }); $('mopen').onclick = () => ipc.send('museshow'); }
module.exports = { go, ui, note };
