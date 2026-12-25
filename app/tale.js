// 內建知識：每段都查證過、附來源（know.txt）。一整段一起合成聲音（存在電腦裡，同一段只用一次額度），字幕和表情照長度對上去
const MARK = '【程式接手的台詞】', EX = ['一般', '開心', '大笑', '眨眼', '星星眼', '愛心眼', '得意', '害羞', '鼓臉', '生氣', '驚嚇', '大哭', '死魚眼'];
const BUILT = require('fs').readFileSync(require('path').join(__dirname, 'know.txt'), 'utf8');
const split = s => { const i = (s || '').indexOf(MARK); return i < 0 ? [s || '', ''] : [s.slice(0, i), s.slice(i + MARK.length)] };
function parse(s) { return (s || '').split(/^#\s*/m).slice(1).map(b => { const [h, ...L] = b.split(/\r?\n/), [n, tag = ''] = h.split('|').map(x => x.trim()); return { id: n, tag, src: L.filter(x => /^@/.test(x)).map(x => { const [u, t] = x.slice(1).split('|').map(y => y.trim()); return { uri: u, title: t || u } }), L: L.map(x => x.trim()).filter(x => x && x[0] !== '@').map(x => { const m = x.match(/^\(([^)/]*)(?:\/([^)]*))?\)\s*(.*)$/); return m ? { ex: EX.includes(m[1]) ? m[1] : '', act: m[2] || '', t: m[3] } : { ex: '', act: '', t: x } }).filter(x => x.t) } }).filter(e => e.id && e.L.length) }
// 挑下一段：講過的不再講；全部講完回 null，就安靜，不拿別的湊
const EPS = parse(BUILT); function pick(M) { const L = EPS.filter(e => !(M.know || []).includes(e.id)); if (!L.length) return null; const e = L[Math.floor(Math.random() * L.length)]; M.know = [...(M.know || []), e.id]; return e }
const STOP = /^(好了?|欸|誒|ok|スミ|那個|妳|你|先|可以|拜託|麻煩|，|,|\s)*(停(一下|下來|止)?|安靜(一下|一點|點)?|閉嘴|(不要|別|不用)(再)?(講話|說話|講|說|吵|唸|念)|休息(一下)?|去睡(覺)?)(了|啦|吧|喔|好不好|好嗎|我|\s|[。！!，,.～~])*$/i;
module.exports = { split, pick, EPS, stop: t => STOP.test((t || '').trim()) };
