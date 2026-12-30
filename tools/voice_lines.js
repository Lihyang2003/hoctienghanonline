// Gom mọi câu tiếng Hàn game có thể đọc to, kèm người nói và vùng. In ra JSON.
// Chạy: node tools/voice_lines.js > tools/voice_lines.json
const fs = require('fs'), vm = require('vm'), path = require('path');
const D = path.join(__dirname, '..', 'game', 'js') + path.sep;
const ctx = {}; vm.createContext(ctx);
vm.runInContext(['data.js', 'grammar.js', 'market.js', 'school.js', 'river.js', 'beach.js', 'city.js', 'hanok.js', 'jeju.js', 'campus.js', 'ski.js', 'apt.js', 'yeouido.js', 'gyeongju.js', 'suncheon.js', 'incheon.js', 'sangam.js', 'daejeon.js', 'gamcheon.js', 'gwangalli.js', 'hahoe.js', 'chuncheon.js', 'seongsu.js', 'daegu.js', 'sokcho.js', 'gwanghwamun.js', 'boseong.js', 'paju.js', 'ulsan.js', 'sejong.js', 'gwangju.js', 'cheongju.js', 'mokpo.js', 'goheung.js'].map(f => fs.readFileSync(D + f, 'utf8')).join('\n') +
  '\n;this.X={W,TOPICS,GRAMMAR,TESTS,TEST_INTRO,NAMES,REGIONS,NPCS};', ctx);
const { W, TOPICS, GRAMMAR, TESTS, TEST_INTRO, NAMES, REGIONS } = ctx.X;
const norm = t => String(t).replace(/[_()]/g, ' ').replace(/\s+/g, ' ').trim();
const fills = s => /\{\w+\}/.test(s) ? Object.values(NAMES).map(n => s.replace(/\{(\w+)\}/g, (m, k) => n[k] ?? m)) : [s];
const out = new Map();
function add(text, who, region) {
  if (!text || !/[가-힣]/.test(text)) return;
  for (const t of fills(text)) { const k = norm(t); const key = (who ? who + '|' : '') + k; if (!out.has(key)) out.set(key, { key, text: k, who: who || '', region }); }
}
const regionOfTopic = t => Object.keys(REGIONS).find(r => REGIONS[r].topics.includes(t));
const regionOfWord = w => regionOfTopic(w.t) || Object.keys(REGIONS).find(r => REGIONS[r].explore === w.t) || 'village';
for (const [t, T] of Object.entries(TOPICS)) {
  const R = regionOfTopic(t);
  for (const st of T.steps) {
    if (st.s) { const ko = st.w ? W[st.w].ko : st.ko; add(ko, T.npc, R); if (st.w) add(ko, '', R); }
    if (st.r) for (const o of st.r) add(typeof o === 'string' ? W[o].ko : o[0], '', R);
    if (st.note) for (const r of st.note.rows) add(r[0], '', R);
    if (st.q === 'mc') { add(st.audio, '', R); add(st.ch[st.a], '', R); }
    if (st.q === 'build') add(st.say || (st.w && W[st.w].ko) || st.tiles.join(' '), '', R);
  }
}
for (const [id, w] of Object.entries(W)) add(w.ko, '', regionOfWord(w));
for (const G of Object.values(GRAMMAR)) { for (const r of G.rows) add(r[0], '', G.r); for (const d of G.drill) add(d.ch[d.a], '', G.r); }
for (const [R, list] of Object.entries(TESTS)) for (const q of list) { add(q.audio, '', R); add(q.ch[q.a], '', R); }
for (const [R, list] of Object.entries(TEST_INTRO)) for (const st of list) add(st.ko, REGIONS[R].test, R);
for (const R of Object.keys(REGIONS)) { add('먼저 네 가지를 배워요!', REGIONS[R].test, R); add(REGIONS[R].ko, '', R); }
for (const t of ['합격이에요! 축하해요!', '괜찮아요! 다시 해요.', '안녕하세요! 만나서 반갑습니다.']) add(t, '', 'village');
process.stdout.write(JSON.stringify([...out.values()], null, 1));
