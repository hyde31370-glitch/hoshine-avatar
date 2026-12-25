// 程式接手：台詞一整段一起合成聲音（存在電腦裡，同一段只用一次額度），字幕和表情照長度對上去
const MARK = '【程式接手的台詞】', EX = ['一般', '開心', '大笑', '眨眼', '星星眼', '愛心眼', '得意', '害羞', '鼓臉', '生氣', '驚嚇', '大哭', '死魚眼'];
const BUILT = `# 自己聊 |
(一般)好，你忙你的，我自己講，不用回我。
(得意/撥頭髮)其實沒人在聽的時候，話反而比較好講。
(思考/思考)我剛剛看著窗外那排燈，想說每一盞後面都有一個還沒睡的理由。
# 雨聲 |
下雨的聲音分三種。打在鐵皮上的很急，打在樹葉上的很悶。
(害羞)第三種是雨已經停了，屋簷還在滴。我最喜歡這種。
(眨眼)它告訴你剛剛發生過什麼，但它不解釋。
# 影子的顏色 |
影子不是黑的。你看一下手邊的影子，靠近螢幕那邊偏藍。
(得意)影子是別的光。主燈照不到的地方，才輪到其他的光講話。
# 半夜的冰箱 | 夜
半夜開冰箱的人，多半不是餓，是想打開一個會發光的東西，站在那裡想一下。
(大笑)講得好像很有哲理，其實我只是想說你該清冰箱了。
# 等紅燈的人 |
我喜歡看人等紅燈。有人一定要站最前面，好像綠燈是一種比賽。
(開心)也有人站在樹蔭下，離斑馬線十公尺，太陽曬不到他就贏了。
# 夢的剪接 |
夢最厲害的是剪接。你剛剛還在教室，一轉身就在海上，而且不覺得奇怪。
(思考)它只抓住一樣東西不變，其他全部都可以換掉。`;
const split = s => { const i = (s || '').indexOf(MARK); return i < 0 ? [s || '', ''] : [s.slice(0, i), s.slice(i + MARK.length)] };
function parse(s) { return (s || '').split(/^#\s*/m).slice(1).map(b => { const [h, ...L] = b.split(/\r?\n/), [n, tag = ''] = h.split('|').map(x => x.trim()); return { id: n, tag, L: L.map(x => x.trim()).filter(Boolean).map(x => { const m = x.match(/^\(([^)/]*)(?:\/([^)]*))?\)\s*(.*)$/); return m ? { ex: EX.includes(m[1]) ? m[1] : '', act: m[2] || '', t: m[3] } : { ex: '', act: '', t: x } }).filter(x => x.t) } }).filter(e => e.id && e.L.length) }
// 挑下一段：連載照順序、隔幾段插一回；其他抽過的不重複，全部講完才重來
function pick(E, M, only) { const h = new Date().getHours(), fit = e => e.tag === '夜' ? h >= 22 || h < 5 : e.tag === '早' ? h >= 5 && h < 11 : true; if (only) { const L = E.filter(e => only.includes(e.id) && fit(e) && e.id !== M.last); if (L.length) return L[Math.floor(Math.random() * L.length)] } const S = E.filter(e => e.tag === '連載'); M.n = (M.n || 0) + 1; if (S.length && M.n % 3 === 0) { const e = S[(M.ch || 0) % S.length]; M.ch = ((M.ch || 0) + 1) % S.length; return e } const A = E.filter(e => e.tag !== '連載'); let L = A.filter(e => fit(e) && !(M.seen || []).includes(e.id)); if (!L.length) { M.seen = []; L = A.filter(e => fit(e) && (e.id !== M.last || A.length < 2)) } if (!L.length) L = S.length ? S : E; const e = L[Math.floor(Math.random() * L.length)]; M.seen = [...(M.seen || []), e.id]; return e }
const STOP = /^(好了?|欸|誒|ok|スミ|那個|妳|你|先|可以|拜託|麻煩|，|,|\s)*(停(一下|下來|止)?|安靜(一下|一點|點)?|閉嘴|(不要|別|不用)(再)?(講話|說話|講|說|吵|唸|念)|休息(一下)?|去睡(覺)?)(了|啦|吧|喔|好不好|好嗎|我|\s|[。！!，,.～~])*$/i;
module.exports = { MARK, split, parse, pick, BUILT, stop: t => STOP.test((t || '').trim()) };
