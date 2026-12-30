// Khởi động, lưu tiến trình, âm thanh, giọng đọc, điều khiển, giao diện ngoài màn học
{
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const KEY = 'handuky.v1';
  const fresh = () => ({ v: 1, char: null, region: 'village', topics: {}, words: {}, gram: {}, found: {}, tests: {}, certs: {}, set: { rom: true, vi: true, music: true, sfx: true, amb: true, voice: true, gl: true }, pos: null, tut: false });
  function migrate(s) {
    s = { ...fresh(), ...s };
    s.set = { ...fresh().set, ...s.set };
    if (s.test) { s.tests.village = s.test; delete s.test; }
    if (s.certSeen) { s.certs.village = 1; delete s.certSeen; }
    if (!REGIONS[s.region]) s.region = 'village';
    return s;
  }
  let S = fresh();

  function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return s; } catch (e) { } return null; }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  window.claude?.hot?.snapshot?.(() => S);

  // ───── giọng đọc ─────
  let koVoice = null, voicesChecked = false;
  function pickVoice() {
    if (!window.speechSynthesis) return;
    const vs = speechSynthesis.getVoices();
    if (vs.length) voicesChecked = true;
    const ko = vs.filter(v => /^ko/i.test(v.lang));
    koVoice = ko.find(v => /Google|Yuna|Sora|SunHi|Heami|Neural|Natural|Online/i.test(v.name)) || ko[0] || null;
  }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  // giọng thu sẵn (edge-tts) đóng thành từng tệp mp3 theo vùng; thiếu thì đọc bằng giọng của máy
  const VO = { man: null, bufs: {}, ok: {}, src: null, tok: 0 };
  const norm = t => String(t).replace(/[_()]/g, ' ').replace(/\s+/g, ' ').trim();
  fetch('audio/voice.json').then(r => r.ok ? r.json() : null).then(m => { VO.man = m; }).catch(() => { });
  function voBuf(fi) {
    if (!VO.bufs[fi]) VO.bufs[fi] = fetch('audio/' + VO.man.f[fi]).then(r => r.arrayBuffer()).then(ab => new Promise((ok, no) => AU.ctx.decodeAudioData(ab, ok, no))).then(b => { VO.ok[fi] = 1; return b; }).catch(e => { VO.bufs[fi] = null; throw e; });
    return VO.bufs[fi];
  }
  function voPreload(region) { if (!VO.man || !AU.ctx) return; (VO.man.reg[region] || []).forEach(fi => voBuf(fi).catch(() => { })); }
  function voStop() { try { VO.src && VO.src.stop(); } catch (e) { } VO.src = null; try { speechSynthesis.cancel(); } catch (e) { } }
  function speak(text, slow, who) {
    if (!text) return;
    const k = norm(App.fill(text));
    const c = VO.man && S.set.voice && AU.ctx && ((who && VO.man.c[who + '|' + k]) || VO.man.c[k]);
    const tok = ++VO.tok;
    voStop();
    if (c) {
      // bản chậm tải sau; chưa có thì phát bản thường chậm lại
      let [fi, st, du] = c, rate = 1;
      if (slow) { if (c[3] != null && VO.ok[c[3]]) [fi, st, du] = c.slice(3); else { rate = .78; if (c[3] != null) voBuf(c[3]).catch(() => { }); } }
      voBuf(fi).then(buf => {
        if (tok !== VO.tok) return;
        const s = AU.ctx.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate; s.connect(AU.voice);
        s.start(0, Math.max(0, st - .02), du + .06); VO.src = s; s.onended = () => { if (VO.src === s) VO.src = null; };
      }).catch(() => { if (tok === VO.tok) speakTTS(k, slow); });
      return;
    }
    speakTTS(k, slow);
  }
  function speakTTS(text, slow) {
    if (!window.speechSynthesis || !text) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/[_()]/g, ' '));
      u.lang = 'ko-KR'; if (koVoice) u.voice = koVoice;
      u.rate = slow ? .6 : .9;
      speechSynthesis.speak(u);
    } catch (e) { }
  }

  // ───── âm thanh tự tạo ─────
  const AU = { ctx: null };
  function initAudio() {
    if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume(); return; }
    try {
      AU.ctx = new (window.AudioContext || window.webkitAudioContext)();
      AU.out = AU.ctx.createGain(); AU.out.gain.value = 1; AU.out.connect(AU.ctx.destination);
      AU.voice = AU.ctx.createGain(); AU.voice.gain.value = 1; AU.voice.connect(AU.ctx.destination);
      unlockIOS(); voPreload(S.region);
      AU.mus = AU.ctx.createGain(); AU.mus.gain.value = 0; AU.mus.connect(AU.out);
      const dl = AU.ctx.createDelay(); dl.delayTime.value = .32; const fb = AU.ctx.createGain(); fb.gain.value = .28;
      AU.mus.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(AU.out);
      Ambience.attach(AU.ctx, AU.out);
      startMusic();
    } catch (e) { AU.ctx = null; }
  }
  // iPhone để chế độ im lặng vẫn phát được tiếng: chạy một thẻ audio im lặng lặp lại
  function unlockIOS() {
    try {
      const n = 4410, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), w = (o, t) => [...t].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
      w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 44100, true); v.setUint32(28, 88200, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
      const a = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
      a.loop = true; a.setAttribute('playsinline', ''); a.volume = .01; a.play().catch(() => { });
      AU.silent = a;
    } catch (e) { }
  }
  function tone(f, d, type = 'sine', v = .12, at = 0, slide = 0, dest) {
    if (!AU.ctx) return;
    const t = AU.ctx.currentTime + at, o = AU.ctx.createOscillator(), g = AU.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.linearRampToValueAtTime(f + slide, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(dest || AU.out); o.start(t); o.stop(t + d + .05);
  }
  function sfx(k) {
    if (!S.set.sfx || !AU.ctx) return;
    if (k === 'tap') { tone(620, .05, 'triangle', .1, 0, 180); tone(1240, .03, 'sine', .04, .01); }
    else if (k === 'key') tone(900, .045, 'triangle', .08);
    else if (k === 'ok') { tone(660, .14, 'triangle', .18); tone(990, .26, 'triangle', .18, .09); tone(1320, .3, 'sine', .07, .16); }
    else if (k === 'bad') { tone(240, .24, 'square', .07, 0, -80); tone(180, .3, 'triangle', .1, .08, -40); }
    else if (k === 'star') [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .4, 'triangle', .14, i * .11));
    else if (k === 'pop') { tone(520, .08, 'sine', .14); tone(780, .16, 'sine', .12, .06); }
    else if (k === 'door') { [392, 523, 659, 784].forEach((f, i) => tone(f, .5, 'triangle', .1, i * .08)); }
  }
  // nhạc nền ngũ cung: làng chậm và êm, chợ nhanh và vui hơn
  const MUS = {
    village: { scale: [262, 294, 330, 392, 440, 523, 587, 659, 784], bass: [131, 98, 110, 87], beat: .42, p: .62, len: .9, vol: .1 },
    market: { scale: [294, 330, 370, 440, 494, 587, 659, 740, 880], bass: [147, 110, 123, 98], beat: .3, p: .7, len: .45, vol: .09, hat: true },
    school: { scale: [349, 392, 440, 523, 587, 698, 784, 880, 1047], bass: [175, 131, 147, 117], beat: .36, p: .66, len: .6, vol: .09 },
    river: { scale: [247, 277, 330, 370, 415, 494, 554, 659, 740], bass: [124, 92, 110, 82], beat: .46, p: .55, len: 1.0, vol: .09 },
    beach: { scale: [392, 440, 494, 587, 659, 784, 880, 988, 1175], bass: [196, 147, 165, 131], beat: .34, p: .64, len: .55, vol: .085, hat: true },
    city: { scale: [330, 370, 415, 494, 554, 659, 740, 831, 988], bass: [165, 124, 139, 110], beat: .28, p: .72, len: .4, vol: .08, hat: true },
    hanok: { scale: [294, 330, 392, 440, 494, 587, 659, 784, 880], bass: [147, 110, 131, 98], beat: .42, p: .55, len: .75, vol: .08, hat: false },
    jeju: { scale: [349, 392, 440, 523, 587, 698, 784, 880, 1047], bass: [175, 131, 147, 117], beat: .32, p: .66, len: .5, vol: .08, hat: true },
    campus: { scale: [392, 440, 494, 587, 659, 784, 880, 988, 1175], bass: [196, 165, 131, 147], beat: .3, p: .7, len: .45, vol: .08, hat: true },
    ski: { scale: [330, 392, 440, 494, 587, 659, 784, 880, 988], bass: [165, 131, 147, 110], beat: .4, p: .58, len: .85, vol: .08, hat: false },
    apt: { scale: [262, 294, 330, 392, 440, 523, 587, 659, 784], bass: [131, 110, 98, 123], beat: .34, p: .68, len: .5, vol: .08, hat: true },
    yeouido: { scale: [294, 330, 370, 440, 494, 587, 659, 740, 880], bass: [147, 123, 110, 165], beat: .3, p: .62, len: .42, vol: .075, hat: true },
    gyeongju: { scale: [262, 294, 349, 392, 440, 523, 587, 698, 784], bass: [131, 98, 117, 87], beat: .44, p: .56, len: .8, vol: .08, hat: false },
    suncheon: { scale: [247, 277, 330, 370, 415, 494, 554, 659, 740], bass: [123, 110, 92, 82], beat: .5, p: .5, len: .9, vol: .075, hat: false },
    incheon: { scale: [392, 440, 494, 523, 587, 659, 740, 784, 880], bass: [196, 165, 147, 131], beat: .36, p: .6, len: .55, vol: .075, hat: true },
    sangam: { scale: [349, 392, 440, 523, 587, 698, 784, 880, 1047], bass: [175, 147, 131, 165], beat: .3, p: .66, len: .42, vol: .072, hat: true },
    daejeon: { scale: [392, 440, 494, 587, 659, 784, 880, 988, 1175], bass: [196, 165, 147, 175], beat: .28, p: .6, len: .36, vol: .07 },
    gamcheon: { scale: [330, 370, 415, 494, 554, 659, 740, 831, 988], bass: [165, 139, 185, 123], beat: .34, p: .5, len: .5, vol: .07 },
    gwangalli: { scale: [294, 330, 370, 440, 494, 587, 659, 740, 880], bass: [147, 196, 165, 220], beat: .3, p: .55, len: .45, vol: .07 },
    hahoe: { scale: [262, 294, 349, 392, 440, 523, 587, 698, 784], bass: [131, 175, 196, 147], beat: .36, p: .5, len: .6, vol: .07 },
    chuncheon: { scale: [330, 370, 415, 494, 554, 659, 740, 831, 988], bass: [165, 208, 247, 185], beat: .4, p: .45, len: .7, vol: .07 },
    seongsu: { scale: [294, 330, 370, 440, 494, 587, 659, 740, 880], bass: [147, 196, 220, 165], beat: .34, p: .55, len: .55, vol: .07 },
    daegu: { scale: [262, 294, 330, 392, 440, 523, 587, 659, 784], bass: [131, 175, 196, 147], beat: .3, p: .5, len: .5, vol: .07 },
    sokcho: { scale: [220, 247, 294, 330, 370, 440, 494, 587, 659], bass: [110, 147, 165, 123], beat: .36, p: .42, len: .7, vol: .07 },
    gwanghwamun: { scale: [196, 220, 262, 294, 330, 392, 440, 523, 587], bass: [98, 131, 147, 110], beat: .42, p: .4, len: .85, vol: .07 },
    boseong: { scale: [349, 392, 440, 523, 587, 698, 784, 880, 1047], bass: [175, 233, 262, 196], beat: .38, p: .5, len: .65, vol: .07 },
    paju: { scale: [262, 294, 311, 349, 392, 415, 466, 523, 587], bass: [131, 104, 117, 98], beat: .44, p: .42, len: .75, vol: .06 },
    ulsan: { scale: [294, 330, 370, 440, 494, 587, 659, 740, 880], bass: [147, 110, 123, 98], beat: .3, p: .62, len: .5, vol: .06 },
    sejong: { scale: [349, 392, 440, 523, 587, 698, 784, 880, 1047], bass: [175, 131, 147, 117], beat: .38, p: .5, len: .65, vol: .06 },
    gwangju: { scale: [220, 262, 294, 330, 392, 440, 523, 587, 659], bass: [110, 147, 131, 98], beat: .42, p: .48, len: .7, vol: .06 },
    cheongju: { scale: [294, 330, 370, 440, 494, 587, 659, 740, 880], bass: [147, 110, 123, 98], beat: .46, p: .44, len: .8, vol: .055 },
    mokpo: { scale: [220, 262, 294, 330, 349, 440, 523, 587, 659], bass: [110, 87, 98, 82], beat: .5, p: .42, len: .9, vol: .055 },
    goheung: { scale: [196, 247, 294, 330, 370, 392, 494, 587, 740], bass: [98, 123, 82, 110], beat: .44, p: .46, len: .85, vol: .055 }
  };
  let mStep = 0, mNote = 4, mNext = 0, noise = null;
  function hat(at) {
    if (!noise) { noise = AU.ctx.createBuffer(1, 2205, 22050); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); }
    const s = AU.ctx.createBufferSource(), f = AU.ctx.createBiquadFilter(), g = AU.ctx.createGain();
    s.buffer = noise; f.type = 'highpass'; f.frequency.value = 6000; g.gain.value = .18;
    s.connect(f); f.connect(g); g.connect(AU.mus); s.start(AU.ctx.currentTime + at);
  }
  function startMusic() {
    setInterval(() => {
      if (!AU.ctx) return;
      const M = MUS[S.region] || MUS.village;
      const want = S.set.music && !document.hidden && !Lesson.active() ? M.vol : 0;
      AU.mus.gain.setTargetAtTime(want, AU.ctx.currentTime, .4);
      if (!want) return;
      const now = AU.ctx.currentTime;
      if (mNext < now) mNext = now + .05;
      while (mNext < now + .6) {
        const at = mNext - now;
        if (mStep % 8 === 0) tone(M.bass[(mStep / 8) % 4], M.beat * 5, 'sine', .5, at, 0, AU.mus);
        if (M.hat && mStep % 2 === 1) hat(at);
        if (M.hat && mStep % 4 === 2) tone(M.bass[(mStep >> 3) % 4] * 2, .18, 'triangle', .22, at, 0, AU.mus);
        if (Math.random() < M.p) { mNote = Math.max(0, Math.min(8, mNote + [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)])); tone(M.scale[mNote], M.len, 'triangle', .32, at, 0, AU.mus); }
        mStep++; mNext += M.beat;
      }
    }, 200);
  }

  // ───── App cho màn học ─────
  window.App = {
    get set() { return S.set; },
    get char() { return S.char || 'mai'; },
    fill: s => s && s.replace(/\{(\w+)\}/g, (m, k) => (NAMES[S.char || 'mai'][k] ?? m)),
    get region() { return S.region; },
    speak, sfx, hasKo: () => !!(VO.man && S.set.voice) || !voicesChecked || !!koVoice,
    gram(id) { if (S.gram[id]) return false; S.gram[id] = Date.now(); persist(); return true; },
    gramIds: () => Object.keys(S.gram).filter(id => GRAMMAR[id]),
    learn(id) { if (S.words[id]) return false; S.words[id] = { b: 0, at: Date.now() }; persist(); hud(); return true; },
    mark(id, ok) { const w = S.words[id] || (S.words[id] = { b: 0, at: Date.now() }); w.b = ok ? Math.min(5, w.b + 1) : 0; w.at = Date.now(); persist(); },
    box: id => (S.words[id] ? S.words[id].b : 0),
    learnedIds: () => Object.keys(S.words).filter(id => W[id]),
    topicDone(id, stars) { const t = S.topics[id] || (S.topics[id] = { stars: 0 }); t.stars = Math.max(t.stars, stars); persist(); hud(); },
    testDone(R, total, pass) { const t = S.tests[R] || (S.tests[R] = { best: 0, pass: false }); t.best = Math.max(t.best, total); if (pass) t.pass = true; persist(); hud(); },
    lessonClosed(L) {
      const R = S.region;
      if (L && L.kind === 'test' && passed(R) && !S.certs[R]) { S.certs[R] = 1; persist(); showCert(R); }
      else if (L && L.kind === 'topic' && doneCount() === RG().topics.length && !S.certs['all_' + R]) { S.certs['all_' + R] = 1; persist(); toast(`Học xong ${RG().topics.length} chủ đề! Đến gặp ${NPCS[RG().test].name} để thi thử nhé.`); }
      hud();
    },
    confirm: (msg, ok, fn) => dialog(msg, ok, fn),
    modalOpen: () => !!document.querySelector('.modal:not([hidden])')
  };

  // ───── trạng thái chủ đề và nhiệm vụ ─────
  const RG = () => REGIONS[S.region];
  const passed = R => !!S.tests[R]?.pass;
  const doneCount = (R = S.region) => REGIONS[R].topics.filter(t => S.topics[t]).length;
  function questKey(R = S.region) { for (const t of REGIONS[R].topics) if (!S.topics[t]) return t; return (passed(R) ? 'done_' : 'test_') + R; }
  function nextRegion(R = S.region) { return REGION_ORDER[REGION_ORDER.indexOf(R) + 1]; }
  const state = {
    time: 0, near: null,
    get char() { return S.char || 'mai'; },
    topicState(topic) {
      const q = questKey();
      if (topic === 'test') return passed(S.region) ? 'done' : doneCount() < RG().topics.length ? 'locked' : 'next';
      if (S.topics[topic]) return 'done';
      return q === topic ? 'next' : 'new';
    },
    stars: topic => topic === 'test' ? (passed(S.region) ? 3 : 0) : (S.topics[topic]?.stars || 0),
    found: id => !!S.found[id],
    questNpc: () => { const q = QUEST[questKey()]; if (q.npc) return q.npc; const nx = nextRegion(); return nx ? 'go_' + nx : null; }
  };

  // ───── canvas và camera ─────
  const cv = $('#cv'), ctx = cv.getContext('2d');
  let dpr = 1, Z = 1, VW = 0, VH = 0, built = false;
  const cam = { x: 700, y: 400, w: 800, h: 400 };
  const P = { x: 1000, y: 1215, dir: 'up', walk: false, t: 0, target: null, goal: null, stuck: 0 };
  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    VW = innerWidth; VH = innerHeight;
    cv.width = Math.round(VW * dpr); cv.height = Math.round(VH * dpr);
    Z = Math.max(.75, Math.min(1.7, VH / 400));
    if (VW / Z < 520) Z = VW / 520;
    cam.w = VW / Z; cam.h = VH / Z;
    World.setScale(Math.min(3, dpr * Z));
    World.makeVignette(VW, VH, dpr);
    Scene3D.resize(VW, VH, Z);
    if (!built) { World.buildGround(Math.max(1, Math.min(1.25, dpr * Z))); built = true; }
  }
  // cảnh 3D: bật được thì cv chỉ còn vẽ dấu hiệu và chữ, nằm trên khung WebGL
  let use3d = false;
  async function set3d(on) {
    if (on && !Scene3D.ok) { await Scene3D.init($('#gl')); if (Scene3D.ok) Scene3D.resize(VW, VH, Z); }
    use3d = !!(on && Scene3D.ok); $('#gl').hidden = !use3d; if (use3d) Scene3D.forget(); else World.clearSprites();
  }
  function follow(dt, x, y, snap) {
    const tx = Math.max(0, Math.min(World.WW - cam.w, x - cam.w / 2)), ty = Math.max(0, Math.min(World.WH - cam.h, y - cam.h / 2));
    const k = snap ? 1 : 1 - Math.exp(-dt * 6);
    cam.x += (tx - cam.x) * k; cam.y += (ty - cam.y) * k;
  }

  // ───── điều khiển ─────
  const keys = new Set();
  const joy = { id: null, sx: 0, sy: 0, x: 0, y: 0, on: false, t: 0 };
  addEventListener('keydown', e => {
    if (Lesson.active() || App.modalOpen() || mode !== 'play') return;
    keys.add(e.key.toLowerCase());
    if (e.key === ' ' || e.key === 'Enter' || e.key.toLowerCase() === 'e') { e.preventDefault(); if (state.near) interact(state.near); }
  });
  addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
  addEventListener('blur', () => keys.clear());
  cv.addEventListener('pointerdown', e => {
    initAudio();
    if (mode !== 'play' || joy.id !== null) return;
    joy.id = e.pointerId; joy.sx = joy.x = e.clientX; joy.sy = joy.y = e.clientY; joy.on = false; joy.t = performance.now();
    try { cv.setPointerCapture(e.pointerId); } catch (err) { }
  });
  cv.addEventListener('pointermove', e => {
    if (e.pointerId !== joy.id) return;
    joy.x = e.clientX; joy.y = e.clientY;
    if (!joy.on && Math.hypot(joy.x - joy.sx, joy.y - joy.sy) > 12) { joy.on = true; P.target = null; P.goal = null; const j = $('#joy'); j.style.left = joy.sx + 'px'; j.style.top = joy.sy + 'px'; j.hidden = false; }
    if (joy.on) { const dx = joy.x - joy.sx, dy = joy.y - joy.sy, d = Math.hypot(dx, dy), m = Math.min(d, 46); $('#knob').style.transform = `translate(${d ? dx / d * m : 0}px,${d ? dy / d * m : 0}px)`; }
  });
  const endPointer = e => {
    if (e.pointerId !== joy.id) return;
    if (!joy.on && performance.now() - joy.t < 450) tapAt(e.clientX, e.clientY);
    joy.id = null; joy.on = false; $('#joy').hidden = true; $('#knob').style.transform = '';
  };
  cv.addEventListener('pointerup', endPointer);
  cv.addEventListener('pointercancel', endPointer);

  function tapAt(sx, sy) {
    const w3 = use3d && Scene3D.unproject(sx, sy), wx = w3 ? w3.x : cam.x + sx / Z, wy = w3 ? w3.y : cam.y + sy / Z;
    let best = null, bd = 44;
    for (const o of World.interactables()) {
      const oy = o.type === 'npc' ? o.y - 26 : o.type === 'pet' ? o.y - 10 : o.type === 'gate' ? o.y - 20 : o.y - 30;
      let d;
      if (w3) { const [px, py] = Scene3D.project(o.x, o.y, o.y - oy); d = Math.hypot(sx - px, sy - py) / Z; } else d = Math.hypot(wx - o.x, wy - oy);
      if (d < bd) { bd = d; best = o; }
    }
    if (best) { P.target = { x: best.x, y: best.y + (best.type === 'npc' ? 26 : 22) }; P.goal = best; }
    else { P.target = { x: wx, y: wy }; P.goal = null; }
    P.stuck = 0;
  }

  function reach(o) { return o.type === 'npc' ? 64 : o.type === 'pet' ? 50 : o.type === 'gate' ? 62 : 58; }
  function update(dt) {
    state.time += dt;
    if (mode !== 'play') {
      const t = state.time * .05;
      follow(dt, 1000 + Math.sin(t) * 420, 650 + Math.cos(t * 1.3) * 230);
      World.updateActors(dt, P); World.updateFx(dt, cam); cam.free = true;
      return;
    }
    cam.free = false;
    let mx = 0, my = 0;
    if (joy.on) { const dx = joy.x - joy.sx, dy = joy.y - joy.sy, d = Math.hypot(dx, dy); if (d > 6) { const m = Math.min(1, d / 46); mx = dx / d * m; my = dy / d * m; } }
    if (keys.has('arrowleft') || keys.has('a')) mx -= 1;
    if (keys.has('arrowright') || keys.has('d')) mx += 1;
    if (keys.has('arrowup') || keys.has('w')) my -= 1;
    if (keys.has('arrowdown') || keys.has('s')) my += 1;
    if (mx || my) { P.target = null; P.goal = null; }
    else if (P.target) {
      const dx = P.target.x - P.x, dy = P.target.y - P.y, d = Math.hypot(dx, dy);
      if (P.goal && Math.hypot(P.goal.x - P.x, P.goal.y - P.y) < reach(P.goal) - 10) { const g = P.goal; P.target = null; P.goal = null; interact(g); }
      else if (d < 5) { P.target = null; if (P.goal) { const g = P.goal; P.goal = null; if (Math.hypot(g.x - P.x, g.y - P.y) < reach(g) + 14) interact(g); } }
      else { mx = dx / d; my = dy / d; }
    }
    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }
    P.walk = len > .05;
    if (P.walk) {
      const sp = 150 * dt;
      const moved = World.moveBody(P, mx * sp, my * sp, 9);
      if (P.target && !moved) { P.stuck += dt; if (P.stuck > .5) { P.target = null; P.goal = null; } }
      P.dir = Math.abs(mx) > Math.abs(my) ? (mx > 0 ? 'right' : 'left') : (my > 0 ? 'down' : 'up');
      P.t += dt;
      if (moved && (P.foot = (P.foot || 0) + dt * Math.min(1, len)) > .31) { P.foot = 0; if (S.set.sfx && AU.ctx) Ambience.step(Scene3D.surface(P.x, P.y)); }
    } else { P.t += dt * .3; P.foot = .24; }
    World.updateActors(dt, P);
    let near = null, nd = 1e9;
    for (const o of World.interactables()) { const d = Math.hypot(o.x - P.x, o.y - P.y); if (d < reach(o) && d < nd) { nd = d; near = o; } }
    state.near = near;
    const act = $('#act');
    act.classList.toggle('show', !!near);
    if (near) act.textContent = near.type === 'npc' ? 'Nói chuyện' : near.type === 'pet' ? ({ dog: 'Vuốt cún', cat: 'Vuốt mèo', pigeon: 'Cho chim ăn', ducks: 'Cho vịt ăn', gull: 'Cho hải âu ăn', sparrows: 'Cho chim sẻ ăn', kkachi: 'Cho chim ác là ăn', horse: 'Vuốt ngựa', squirrel: 'Cho sóc ăn', rabbit: 'Vuốt thỏ', streetcat: 'Cho mèo ăn', jindo: 'Vuốt chó Jindo', tortoise: 'Ngắm chú rùa', crane: 'Ngắm sếu đen', seal: 'Chơi với hải cẩu', raccoon: 'Ngắm chú lửng chó', otter: 'Ngắm rái cá', kitten: 'Vuốt mèo con', hermit: 'Ngắm ốc mượn hồn', jamjari: 'Ngắm chuồn chuồn ớt', cheongdungori: 'Ngắm vịt cổ xanh', kkotsasum: 'Ngắm hươu sao', waegari: 'Ngắm cò xám', sanyang: 'Ngắm sơn dương', jikbakguri: 'Ngắm chim chào mào', gorani: 'Ngắm hoẵng nước', pjfrog: 'Ngắm nhái bén', ulegret: 'Ngắm cò trắng', sjhedgehog: 'Ngắm nhím', gwsquirrel: 'Ngắm sóc', cjmandarin: 'Ngắm uyên ương', mpcormorant: 'Ngắm chim cốc', nrwhiteeye: 'Ngắm vành khuyên' })[near.kind] : near.type === 'gate' ? `Sang ${REGIONS[near.to].short}` : 'Đọc';
    if (near) act.style.fontSize = near.type === 'gate' && REGIONS[near.to].short.length > 8 ? '11.5px' : '';
    follow(dt, P.x, P.y - 30);
    World.updateFx(dt, cam);
    S.pos = { x: Math.round(P.x), y: Math.round(P.y), r: S.region };
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    Ambience.update(dt, S.region, P, S.set.amb && !document.hidden && !Lesson.active() && !!AU.ctx, !!VO.src);
    if (!Lesson.active()) {
      update(dt);
      if (use3d) {
        if (!Scene3D.draw(cam, P, state)) { S.set.gl = false; persist(); set3d(false); toast('Máy hơi chậm nên game chuyển sang cảnh 2D cho mượt. Bật lại cảnh 3D trong Cài đặt.'); }
        else Scene3D.overlay(ctx, dpr, P, state);
        if (mode === 'play') MiniMap.tick(P, state);
        return requestAnimationFrame(frame);
      }
      const k = dpr * Z;
      const c2 = { ...cam, x: Math.round(cam.x * k) / k, y: Math.round(cam.y * k) / k };
      World.draw(ctx, c2, Z, dpr, P, state);
      if (mode === 'play') MiniMap.tick(P, state);
    }
    requestAnimationFrame(frame);
  }

  // ───── tương tác ─────
  function interact(o) {
    if (Lesson.active() || App.modalOpen()) return;
    initAudio();
    P.target = null; P.goal = null; keys.clear();
    if (o.type === 'gate') {
      return travel(o.to);
    }
    if (o.type === 'npc') {
      const topic = NPCS[o.id].topic, n = RG().topics.length;
      if (topic === 'test') {
        if (doneCount() < n) { speak('먼저 네 가지를 배워요!', false, o.id); return toast(`${NPCS[o.id].name}: “Học xong ${n} chủ đề rồi quay lại nhé.” (${doneCount()}/${n})`); }
        if (passed(S.region)) return dialog('Bạn đã qua bài thi thử. Thi lại để lấy điểm cao hơn?', 'Thi lại', () => Lesson.start('test'));
        return Lesson.start('test');
      }
      if (S.topics[topic]) return dialog(`Học lại chủ đề ${TOPIC_NAME[topic]} với ${NPCS[o.id].name}?`, 'Học lại', () => Lesson.start('topic', topic));
      Lesson.start('topic', topic);
    } else {
      const id = o.id, w = W[id], isNew = !S.found[id];
      S.found[id] = 1; App.learn(id); persist(); hud();
      sfx('pop'); if (o.type === 'pet' && S.set.sfx) Ambience.pet(o.kind); speak(w.ko);
      $('#pop .pc').innerHTML = `<div class="pb"><div class="tag">${isNew ? 'Khám phá mới · thêm vào Sổ từ' : 'Đã có trong Sổ từ'}</div>
        <div class="ko huge">${esc(w.ko)}</div>${S.set.rom ? `<div class="rom">${esc(w.rom)}</div>` : ''}<div class="vi">${esc(w.vi)}</div></div>
        <div class="row"><button class="ib" data-say="${esc(w.ko)}" aria-label="Nghe lại"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button><span class="sp"></span><button class="btn pri" data-close>Đóng</button></div>`;
      openModal('#pop');
    }
  }

  // ───── đi sang vùng khác ─────
  const ARRIVE = { village: { market: [1850, 1050, 'left'] }, market: { village: [150, 560, 'down'], school: [2070, 560, 'left'] }, school: { market: [125, 820, 'right'], river: [2085, 820, 'left'] }, river: { school: [130, 600, 'right'], beach: [2280, 530, 'left'] }, beach: { river: [130, 560, 'right'], city: [2280, 520, 'left'] }, city: { beach: [130, 640, 'right'], hanok: [2280, 640, 'left'] }, hanok: { city: [130, 640, 'right'], jeju: [2280, 640, 'left'] }, jeju: { hanok: [130, 640, 'right'], campus: [2280, 640, 'left'] }, campus: { jeju: [130, 640, 'right'], ski: [2280, 640, 'left'] }, ski: { campus: [130, 640, 'right'], apt: [2280, 640, 'left'] }, apt: { ski: [130, 640, 'right'], yeouido: [2280, 640, 'left'] }, yeouido: { apt: [130, 640, 'right'], gyeongju: [2280, 640, 'left'] }, gyeongju: { yeouido: [130, 640, 'right'], suncheon: [2280, 640, 'left'] }, suncheon: { gyeongju: [130, 640, 'right'], incheon: [2280, 640, 'left'] }, incheon: { suncheon: [130, 640, 'right'], sangam: [2280, 640, 'left'] }, sangam: { incheon: [130, 640, 'right'], daejeon: [2280, 640, 'left'] }, daejeon: { sangam: [130, 640, 'right'], gamcheon: [2280, 640, 'left'] }, gamcheon: { daejeon: [130, 640, 'right'], gwangalli: [2280, 640, 'left'] }, gwangalli: { gamcheon: [130, 640, 'right'], hahoe: [2280, 640, 'left'] }, hahoe: { gwangalli: [130, 640, 'right'], chuncheon: [2280, 640, 'left'] }, chuncheon: { hahoe: [130, 640, 'right'], seongsu: [2280, 640, 'left'] }, seongsu: { chuncheon: [130, 640, 'right'], daegu: [2280, 640, 'left'] }, daegu: { seongsu: [130, 640, 'right'], sokcho: [2280, 640, 'left'] }, sokcho: { daegu: [130, 640, 'right'], gwanghwamun: [2280, 640, 'left'] }, gwanghwamun: { sokcho: [130, 640, 'right'], boseong: [2280, 640, 'left'] }, boseong: { gwanghwamun: [130, 640, 'right'], paju: [2280, 640, 'left'] }, paju: { boseong: [130, 640, 'right'], ulsan: [2280, 640, 'left'] }, ulsan: { paju: [130, 640, 'right'], sejong: [2280, 640, 'left'] }, sejong: { ulsan: [130, 640, 'right'], gwangju: [2280, 640, 'left'] }, gwangju: { sejong: [130, 640, 'right'], cheongju: [2280, 640, 'left'] }, cheongju: { gwangju: [130, 640, 'right'], mokpo: [2280, 640, 'left'] }, mokpo: { cheongju: [130, 640, 'right'], goheung: [2280, 640, 'left'] }, goheung: { mokpo: [130, 640, 'right'] } };
  let travelling = false;
  function travel(to) {
    if (travelling) return;
    travelling = true; sfx('door');
    const fd = $('#fade'); fd.hidden = false; requestAnimationFrame(() => fd.classList.add('on'));
    setTimeout(() => {
      const from = S.region;
      S.region = to; World.layout(to);
      const a = ARRIVE[to]?.[from] || [...REGIONS[to].spawn, 'down'];
      P.x = a[0]; P.y = a[1]; P.dir = a[2]; P.target = null; P.goal = null;
      S.pos = { x: P.x, y: P.y, r: to }; persist();
      follow(0, P.x, P.y - 30, true); hud(); voPreload(to);
      fd.classList.remove('on');
      setTimeout(() => { fd.hidden = true; travelling = false; }, 450);
      toast(`${REGIONS[to].name} · ${REGIONS[to].ko} — ${QUEST[questKey()].text}`);
      speak(REGIONS[to].ko);
    }, 450);
  }

  // ───── chọn vùng: học cấp TOPIK nào trước cũng được, không vùng nào bị khoá ─────
  const LV_NOTE = { 1: 'Sơ cấp', 2: 'Sơ cấp', 3: 'Trung cấp', 4: 'Trung cấp', 5: 'Cao cấp', 6: 'Cao cấp' };
  const lvOf = R => REGIONS[R].lv || 1, regsOf = lv => REGION_ORDER.filter(R => lvOf(R) === lv);
  let goLv = 1, goNext = null; // goNext: vùng đã chọn trước khi chọn nhân vật
  function renderGo() {
    const lvs = [...new Set(REGION_ORDER.map(lvOf))], here = S.char ? S.region : null;
    $('#go .tabs').innerHTML = lvs.map(lv => `<button class="tab${lv === goLv ? ' on' : ''}" data-golv="${lv}" aria-pressed="${lv === goLv}">TOPIK ${lv}<small>${LV_NOTE[lv]} · ${regsOf(lv).filter(passed).length}/${regsOf(lv).length}</small></button>`).join('');
    $('#go .gog').innerHTML = regsOf(goLv).map(R => {
      const G = REGIONS[R], n = doneCount(R), st = R === here ? '<em class="here">Đang ở đây</em>' : passed(R) ? '<em class="ok">Đã qua</em>' : n ? `<em>${n}/${G.topics.length} chủ đề</em>` : '';
      return `<button class="goc${R === here ? ' cur' : ''}" data-goto="${R}"><span class="gn">Vùng ${G.n}${st}</span><b>${esc(G.name)}</b><span class="k">${esc(G.ko)}</span><small>${G.topics.map(t => esc(TOPIC_NAME[t])).join(' · ')}</small></button>`;
    }).join('');
    $('#go .pb').scrollTop = 0;
  }
  function openGo(lv) { goLv = lv || lvOf(S.region); renderGo(); openModal('#go'); }
  function startAt(R) { S.region = R; S.pos = null; World.layout(R); [P.x, P.y] = REGIONS[R].spawn; P.dir = 'down'; persist(); voPreload(R); enterWorld(); }
  function goTo(R) {
    closeModals();
    if (!S.char) { goNext = R; return showPick(); }
    if (mode === 'play') { if (R !== S.region) travel(R); return; }
    $('#intro').hidden = true;
    if (R === S.region && S.pos) enterWorld(); else startAt(R);
  }
  document.addEventListener('click', e => {
    const lv = e.target.closest('[data-golv]'), go = e.target.closest('[data-goto]'), op = e.target.closest('[data-go]');
    if (lv) { goLv = +lv.dataset.golv; renderGo(); $(`#go [data-golv="${goLv}"]`)?.focus({ preventScroll: true }); }
    else if (go) goTo(go.dataset.goto);
    else if (op) { closeModals(); openGo(+op.dataset.go); }
  });

  // ───── HUD và hộp thoại ─────
  function hud() {
    const tp = RG().topics, stars = tp.reduce((a, t) => a + (S.topics[t]?.stars || 0), 0);
    $('#reg-nm').textContent = RG().name;
    $('#reg-st').textContent = `★ ${stars}/${tp.length * 3}`;
    $('#quest').textContent = QUEST[questKey()].text;
    $('#bk-badge').textContent = App.learnedIds().length;
  }
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; t.classList.remove('in'); void t.offsetWidth; t.classList.add('in'); clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3800); }
  function openModal(sel) { $(sel).hidden = false; $(sel).querySelectorAll('.pb').forEach(b => b.scrollTop = 0); setTimeout(() => $(sel).querySelector('[data-close],button')?.focus({ preventScroll: true }), 30); }
  function closeModals() { document.querySelectorAll('.modal').forEach(m => m.hidden = true); }
  let dlgFn = null;
  function dialog(msg, ok, fn) { $('#dlg .msg').textContent = msg; $('#dlg [data-ok]').textContent = ok; dlgFn = fn; openModal('#dlg'); }
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-close]') || (t.classList.contains('modal') && t.id !== 'cert')) { closeModals(); return; }
    const sayB = t.closest('[data-say]'); if (sayB) { speak(sayB.dataset.say); return; }
    if (t.closest('#dlg [data-ok]')) { closeModals(); const f = dlgFn; dlgFn = null; f && f(); return; }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && App.modalOpen()) closeModals(); });
  // tiếng bấm cho mọi nút ngoài màn học (màn học tự phát tiếng)
  document.addEventListener('pointerdown', e => { initAudio(); if (e.target.closest('button') && !e.target.closest('#lesson')) sfx('tap'); }, true);

  // Sổ từ: chọn vùng, rồi chủ đề, khám phá, ngữ pháp
  let bookTab = null, bookReg = null;
  const wordsOf = t => Object.keys(W).filter(id => W[id].t === t);
  const gramsOf = R => Object.keys(GRAMMAR).filter(id => GRAMMAR[id].r === R);
  function renderBook() {
    const RGB = REGIONS[bookReg];
    const tabs = [...RGB.topics, RGB.explore, 'gram'];
    if (!tabs.includes(bookTab)) bookTab = RGB.topics[0];
    $('#book .regs').innerHTML = REGION_ORDER.map(r => `<button class="rg${r === bookReg ? ' on' : ''}" data-reg="${r}">Vùng ${REGIONS[r].n} · ${REGIONS[r].short}</button>`).join('');
    requestAnimationFrame(() => { const on = $('#book .regs .rg.on'), rg = $('#book .regs'); if (on && rg) rg.scrollLeft = on.offsetLeft - rg.offsetLeft - 40; });
    $('#book .tabs').innerHTML = tabs.map(t => {
      if (t === 'gram') { const all = gramsOf(bookReg), n = all.filter(id => S.gram[id]).length; return `<button class="tab gt${t === bookTab ? ' on' : ''}" data-tab="gram">Ngữ pháp <small>${n}/${all.length}</small></button>`; }
      const all = wordsOf(t), n = all.filter(id => S.words[id]).length; return `<button class="tab${t === bookTab ? ' on' : ''}" data-tab="${t}">${TOPIC_NAME[t]} <small>${n}/${all.length}</small></button>`;
    }).join('');
    const g = $('#book .wgrid');
    if (bookTab === 'gram') {
      const ids = gramsOf(bookReg);
      g.className = 'wgrid ggrid';
      g.innerHTML = ids.map(id => {
        const G = GRAMMAR[id];
        if (!S.gram[id]) return `<div class="gc lock"><b>${esc(G.title)}</b><span>Chưa học · gặp trong chủ đề ${esc(TOPIC_NAME[Object.keys(TOPICS).find(t => TOPICS[t].steps.some(st => st.gram === id))] || '')}</span></div>`;
        return `<div class="gc"><b>${esc(App.fill(G.title))}</b><em>= ${esc(G.mean)}</em>
          <div class="gx">${G.rows.slice(0, 3).map(r => `<button data-say="${esc(App.fill(r[0]))}"><span class="k">${esc(App.fill(r[0]))}</span><small>${esc(App.fill(r[2]))}</small></button>`).join('')}</div>
          <p>${esc(App.fill(G.text))}</p></div>`;
      }).join('');
      $('#book .bk-sub').textContent = `${RGB.ko} · Ngữ pháp ${ids.filter(id => S.gram[id]).length}/${ids.length}`;
    } else {
      const ids = wordsOf(bookTab), got = ids.filter(id => S.words[id]).length;
      g.className = 'wgrid';
      g.innerHTML = ids.map(id => {
        const w = W[id];
        if (!S.words[id]) return `<div class="wc lock"><b>？</b><span>Chưa học</span></div>`;
        return `<button class="wc" data-say="${esc(App.fill(w.ko))}">${w.ic ? `<img src="${iconURL(w.ic)}" alt="">` : ''}<div><b>${esc(App.fill(w.ko))}</b>${S.set.rom ? `<small>${esc(App.fill(w.rom))}</small>` : ''}<span>${esc(App.fill(w.vi))}</span></div></button>`;
      }).join('');
      $('#book .bk-sub').textContent = `${TOPIC_KO[bookTab]} · ${got}/${ids.length}`;
    }
    const n = App.learnedIds().length;
    $('#book .bk-h small').textContent = `${n} từ · ${App.gramIds().length} ngữ pháp · chạm để nghe`;
    $('#bk-rev').disabled = n < 4;
  }
  $('#book').addEventListener('click', e => {
    const tb = e.target.closest('[data-tab]'); if (tb) { bookTab = tb.dataset.tab; renderBook(); }
    const rg = e.target.closest('[data-reg]'); if (rg) { bookReg = rg.dataset.reg; bookTab = null; renderBook(); }
  });
  $('#bk-rev').addEventListener('click', () => { closeModals(); Lesson.start('review'); });
  $('#b-book').addEventListener('click', () => { bookReg = S.region; renderBook(); openModal('#book'); });

  // Cài đặt
  function renderSet() {
    const T = [['rom', 'Hiện phiên âm La-tinh', 'Ví dụ: annyeonghaseyo'], ['vi', 'Luôn hiện nghĩa tiếng Việt', 'Tắt đi thì chạm “Xem nghĩa” mới hiện'], ['voice', 'Giọng người Hàn thu sẵn', 'Tắt thì dùng giọng đọc của máy'], ['music', 'Nhạc nền', 'Tự tắt khi đang học'], ['amb', 'Tiếng môi trường', 'Sóng, gió, chim, xe cộ quanh bạn'], ['sfx', 'Âm thanh', 'Tiếng bấm, đúng, sai, bước chân'], ['gl', 'Cảnh 3D', 'Tắt nếu máy nóng hoặc giật']];
    $('#set .opts2').innerHTML = T.map(([k, a, b]) => `<label class="tg"><span><b>${a}</b><small>${b}</small></span><input type="checkbox" id="set-${k}" data-k="${k}" ${S.set[k] ? 'checked' : ''}><i></i></label>`).join('');
    const dev = !window.speechSynthesis ? 'máy không có giọng tiếng Hàn' : koVoice ? `giọng của máy: ${koVoice.name}` : 'máy chưa có giọng tiếng Hàn';
    $('#set .voice').textContent = VO.man ? `Đang dùng giọng người Hàn thu sẵn (${Object.keys(VO.man.c).length} câu). Câu nào chưa thu thì dùng ${dev}.` : `Chưa tải được giọng thu sẵn, đang dùng ${dev}.`;
  }
  $('#set').addEventListener('change', e => { const k = e.target.dataset.k; if (k) { S.set[k] = e.target.checked; persist(); if (k === 'gl') set3d(S.set.gl); } });
  $('#b-set').addEventListener('click', () => { renderSet(); openModal('#set'); });
  $('#b-test-voice').addEventListener('click', () => speak('안녕하세요! 만나서 반갑습니다.'));
  $('#b-reset').addEventListener('click', () => dialog('Xoá toàn bộ tiến trình và bắt đầu lại?', 'Xoá', () => { S = fresh(); persist(); location.reload(); }));

  $('#b-help').addEventListener('click', () => openModal('#help'));
  $('#mini').addEventListener('click', () => { MiniMap.render(P, state); openModal('#map'); });
  $('#act').addEventListener('click', () => { if (state.near) interact(state.near); });

  function showCert(R = S.region) {
    const nm = NAMES[S.char || 'mai'];
    $('#cert .cname').textContent = REGIONS[R].name; $('#cert .cko').textContent = REGIONS[R].ko; $('#cert .cnum').textContent = REGIONS[R].n; $('#cert .clv').textContent = REGIONS[R].lv || 1;
    $('#cert .ctop').textContent = REGIONS[R].topics.map(t => TOPIC_NAME[t].charAt(0).toLowerCase() + TOPIC_NAME[t].slice(1)).join(', ');
    $('#cert .cby').textContent = `${NPCS[REGIONS[R].test].ko} · ${NPCS[REGIONS[R].test].name}`;
    const nx = nextRegion(R);
    $('#cert .cnext').textContent = nx ? `Vùng tiếp theo: ${REGIONS[nx].name} (${REGIONS[nx].ko}). ${QUEST['done_' + R].text}.` : (QUEST['done_' + R] ? `${QUEST['done_' + R].text}.` : `Vùng ${REGIONS[R].n + 1} sẽ mở ở bản sau.`);
    $('#cert .who').textContent = `${nm.Nv} · ${nm.N}`;
    const d = new Date();
    $('#cert .date').textContent = `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    sfx('star'); openModal('#cert');
  }

  // ───── màn mở đầu ─────
  let mode = 'title';
  function showTitle() {
    mode = 'title';
    $('#hud').hidden = true;
    const has = !!S.char;
    $('#title .btns').innerHTML = has
      ? `<button class="btn pri big" id="b-cont">Chơi tiếp ▶</button><button class="btn ghost" data-go="0">Chọn TOPIK</button><button class="btn ghost" id="b-new">Chơi lại từ đầu</button>`
      : `<button class="btn pri big" id="b-start">Bắt đầu ▶</button><button class="btn ghost" data-go="0">Chọn TOPIK</button>`;
    titleRoute(has);
    $('#title').hidden = false;
  }
  // đường đi các vùng theo cấp TOPIK; PLAN = số vùng dự kiến mỗi cấp (chủ dự án chốt)
  const PLAN = { 1: 9, 2: 6, 3: 6, 4: 6, 5: 6 };
  function titleRoute(has) {
    const lvs = Object.keys(PLAN).map(Number);
    $('#t-route').innerHTML = lvs.map(lv => {
      const rs = REGION_ORDER.filter(k => (REGIONS[k].lv || 1) === lv);
      const dots = rs.map(k => `<i class="${has && k === S.region ? 'cur' : passed(k) ? 'ok' : ''}" title="Vùng ${REGIONS[k].n} · ${REGIONS[k].name}"></i>`).join('') + '<i class="soon"></i>'.repeat(Math.max(0, PLAN[lv] - rs.length));
      return `<button class="lvg" data-go="${lv}" aria-label="Chọn vùng TOPIK ${lv}"><span class="lvn"><b>TOPIK ${lv}</b> · ${rs.length < PLAN[lv] ? (rs.length ? `${rs.length}/${PLAN[lv]} vùng` : 'sắp mở') : `${PLAN[lv]} vùng`}</span><span class="dots">${dots}</span></button>`;
    }).join('');
    const done = REGION_ORDER.filter(passed).length, Rg = REGIONS[S.region] || REGIONS.village;
    $('#t-where').innerHTML = has
      ? `Đang ở <b>Vùng ${Rg.n} · ${Rg.name}</b><br>Đã qua ${done}/${REGION_ORDER.length} vùng`
      : `<b>${REGION_ORDER.length} vùng</b> để khám phá · học TOPIK nào trước cũng được`;
    const duo = $('#title .duo'); duo.innerHTML = '';
    const order = S.char === 'nam' ? ['nam', 'mai'] : ['mai', 'nam'];
    for (const c of order) duo.appendChild(portraitCanvas(LOOK[c], 200, 300, 4.3));
  }
  function unlockSpeech() { try { if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) { } }
  function tryFull() { try { const el = document.documentElement; (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el)?.then?.(() => screen.orientation?.lock?.('landscape').catch(() => { })).catch(() => { }); } catch (e) { } }
  $('#title').addEventListener('click', e => {
    const id = e.target.closest('button')?.id || '';
    if (!id.startsWith('b-')) return;
    initAudio(); unlockSpeech();
    if (id === 'b-full') return tryFull();
    if (id === 'b-cont') return enterWorld();
    if (id === 'b-start') { goNext = null; return showPick(); }
    if (id === 'b-new') dialog('Bắt đầu lại từ đầu? Tiến trình cũ sẽ bị xoá.', 'Bắt đầu lại', () => { S = fresh(); persist(); goNext = null; showPick(); });
  });
  function showPick() {
    $('#title').hidden = true;
    const pk = $('#pick .pk');
    pk.innerHTML = ['mai', 'nam'].map(c => `<button class="pcard" data-c="${c}"><span class="pv"></span><b>${NAMES[c].Nv}</b><span class="kn">${NAMES[c].N}</span></button>`).join('');
    pk.querySelectorAll('.pcard').forEach(b => b.querySelector('.pv').appendChild(portraitCanvas(LOOK[b.dataset.c], 150, 190, 2.9)));
    $('#pick').hidden = false;
  }
  $('#pick').addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    sfx('pop'); S.char = b.dataset.c; persist();
    $('#pick').hidden = true;
    if (goNext) { const R = goNext; goNext = null; return startAt(R); }
    $('#intro .nm').textContent = NAMES[S.char].Nv;
    $('#intro').hidden = false;
  });
  $('#intro').addEventListener('click', e => {
    if (!e.target.closest('#b-go')) return;
    $('#intro').hidden = true; startAt('village');
  });
  function enterWorld() {
    $('#title').hidden = true;
    if (World.region !== S.region) World.layout(S.region);
    if (S.pos && (S.pos.r || 'village') === S.region && !World.blocked(S.pos.x, S.pos.y)) { P.x = S.pos.x; P.y = S.pos.y; }
    else [P.x, P.y] = RG().spawn;
    mode = 'play';
    follow(0, P.x, P.y - 30, true);
    $('#hud').hidden = false; hud();
    if (!S.tut) { S.tut = true; persist(); setTimeout(() => openModal('#help'), 500); }
    else toast(`Mục tiêu: ${QUEST[questKey()].text}`);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { persist(); voStop(); } });
  setInterval(persist, 8000);

  // ───── khởi động ─────
  function boot(d) {
    S = migrate(load() || (d && d.v === 1 ? d : fresh()));
    World.layout(S.region);
    resize();
    addEventListener('resize', resize);
    showTitle();
    const go = () => { if (go.done) return; go.done = true; requestAnimationFrame(t => { last = t; frame(t); }); $('#loading').hidden = true; };
    if (S.set.gl) set3d(true).then(go, go); else go();
    setTimeout(go, 5000);
  }
  const fontsReady = Promise.race([
    Promise.all(['16px Jua', '700 16px "Noto Sans KR"', '700 16px "Be Vietnam Pro"'].map(f => document.fonts?.load(f, '가나다 Ạ') || 0)),
    new Promise(r => setTimeout(r, 2500))
  ]).catch(() => { });
  // công cụ kiểm thử, chỉ bật khi địa chỉ có ?dev
  if (/[?&]dev/.test(location.search)) window.__hdk = { P, get S() { return S; }, travel, interact, state };
  fontsReady.then(() => {
    const h = window.claude?.hot;
    h?.ready ? h.ready(boot) : boot(h?.data ?? {});
  });
}
