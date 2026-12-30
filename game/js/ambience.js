// Âm thanh môi trường, tiếng bước chân và tiếng con vật, tất cả tự tổng hợp bằng WebAudio (không có file thu sẵn)
const Ambience = (() => {
  let X = null, out = null, wet = null, step1 = null, N = {}, beds = [], evs = [], rid = null, level = 0, scan = 0, near = 0, alt = 1, lsec = -1;
  const R = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];

  // beds: tiếng nền kéo dài. [loại, độ to] hoặc [loại, độ to, x, y, bán kính] nếu phát ra từ một chỗ; 'water' to dần khi lại gần nước.
  // ev: tiếng lẻ. [loại, cách nhau ít nhất, nhiều nhất (giây), độ to]
  const MAP = {
    village: { beds: [['wind', .5], ['stream', 1, 720, 215, 420]], ev: [['sparrow', 3, 8, .9], ['cuckoo', 14, 28, .7], ['chime', 12, 26, .5]] },
    market: { beds: [['crowd', 1.5], ['water', .7, 'stream'], ['sizzle', .8, 1690, 760, 300]], ev: [['clink', 5, 12, .6], ['bikebell', 16, 34, .7], ['sparrow', 10, 22, .5]] },
    school: { beds: [['city', .7], ['wind', .25]], ev: [['school', 40, 75, .55], ['car', 6, 13, .8], ['sparrow', 6, 14, .7]] },
    river: { beds: [['wind', .4], ['water', 1, 'lap'], ['fountain', 1, 1200, 780, 360]], ev: [['sparrow', 5, 12, .7], ['bikebell', 14, 28, .7], ['horn', 45, 80, .35], ['duck', 16, 34, .5]] },
    beach: { beds: [['wind', .4], ['water', 1.2, 'sea']], ev: [['gull', 5, 12, .9], ['horn', 40, 80, .45]] },
    city: { beds: [['crowd', .9], ['city', .8]], ev: [['car', 9, 20, .5], ['subway', 26, 50, .5], ['dove', 14, 30, .6]] },
    hanok: { beds: [['wind', .45], ['water', .5, 'lap']], ev: [['chime', 6, 15, .9], ['gayageum', 16, 32, .7], ['magpie', 12, 26, .6], ['sparrow', 8, 18, .6]] },
    jeju: { beds: [['wind', 1], ['water', 1.1, 'sea']], ev: [['gull', 10, 24, .6], ['sparrow', 8, 18, .6], ['horse', 26, 50, .5]] },
    campus: { beds: [['wind', .7], ['crowd', .9]], ev: [['magpie', 10, 24, .7], ['bell', 45, 80, .3], ['sparrow', 6, 15, .7], ['bikebell', 18, 40, .5]] },
    ski: { beds: [['wind', 1], ['motor', .7, 1480, 950, 420]], ev: [['ski', 5, 12, .8], ['snowfall', 14, 30, .5]] },
    apt: { beds: [['city', .5], ['wind', .25], ['motor', .6, 520, 600, 320]], ev: [['car', 9, 20, .6], ['dog', 22, 46, .5], ['sparrow', 6, 14, .7], ['scooter', 18, 36, .5]] },
    yeouido: { beds: [['city', 1], ['crowd', .4], ['sizzle', .9, 1150, 1000, 280]], ev: [['car', 5, 11, .9], ['bus', 14, 30, .7], ['sparrow', 12, 26, .5]] },
    gyeongju: { beds: [['wind', .45], ['water', .5, 'lap']], ev: [['bell', 26, 50, .8], ['chime', 9, 20, .7], ['magpie', 12, 26, .6], ['gayageum', 24, 46, .5]] },
    suncheon: { beds: [['reeds', 1], ['wind', .5], ['water', .4, 'lap']], ev: [['crane', 14, 30, .7], ['duck', 12, 26, .5], ['cricket', 5, 12, .5]] },
    incheon: { beds: [['wind', .4], ['city', .4], ['water', .5, 'lap']], ev: [['plane', 22, 42, .9], ['dingdong', 24, 48, .5], ['sparrow', 8, 18, .6]] },
    sangam: { beds: [['reeds', 1], ['crowd', 1]], ev: [['chimeup', 20, 40, .4], ['car', 12, 26, .4], ['turbine', 6, 12, .6]] },
    daejeon: { beds: [['wind', .35], ['fountain', 1, 820, 800, 340], ['water', .8, 'lap']], ev: [['robot', 12, 26, .5], ['train', 34, 60, .5], ['sparrow', 6, 15, .6]] },
    gamcheon: { beds: [['wind', 1], ['crowd', .6]], ev: [['gull', 12, 26, .6], ['chime', 9, 22, .6], ['cat', 24, 50, .4], ['horn', 45, 80, .3]] },
    gwangalli: { beds: [['water', 1.2, 'sea'], ['crowd', .9], ['wind', .4]], ev: [['firework', 6, 14, .8], ['cricket', 7, 16, .4], ['horn', 45, 80, .3]] },
    hahoe: { beds: [['wind', .5], ['water', .8, 'lap']], ev: [['janggu', 16, 32, .7], ['magpie', 10, 22, .7], ['leaves', 5, 12, .7], ['chime', 14, 30, .4]] },
    chuncheon: { beds: [['wind', .8], ['water', .6, 'lap']], ev: [['duck', 14, 30, .5], ['car', 14, 28, .5], ['railbike', 16, 32, .6], ['snowfall', 14, 30, .5]] },
    seongsu: { beds: [['city', .5], ['fountain', 1, 1250, 800, 320], ['crowd', .4], ['water', .7, 'lap']], ev: [['dog', 9, 20, .7], ['train', 22, 40, .6], ['sparrow', 7, 16, .6]] },
    daegu: { beds: [['cicada', 1], ['water', .8, 'stream']], ev: [['bell', 34, 60, .6], ['magpie', 14, 30, .5], ['mist', 7, 15, .7], ['duck', 18, 36, .4]] },
    sokcho: { beds: [['wind', .7], ['water', 1.2, 'sea']], ev: [['gull', 5, 12, .9], ['leaves', 7, 16, .7], ['horn', 34, 60, .45]] },
    gwanghwamun: { beds: [['wind', .6], ['crowd', .5], ['city', .4]], ev: [['drum', 28, 52, .6], ['jingle', 12, 26, .4], ['car', 12, 26, .4], ['snowfall', 14, 30, .5]] },
    boseong: { beds: [['wind', .9], ['water', .5, 'lap'], ['wheel', 1, 326, 1040, 380]], ev: [['skylark', 4, 10, .7], ['cuckoo', 14, 30, .6], ['sparrow', 8, 18, .6]] },
    paju: { beds: [['rain', 1], ['press', .8, 1960, 480, 300]], ev: [['frog', 5, 12, .7], ['drip', 1, 3, .7], ['thunder', 32, 65, .6]] },
    ulsan: { beds: [['cicada', .7], ['wind', .6], ['water', .7, 'lap'], ['motor', .7, 820, 480, 420]], ev: [['hammer', 9, 20, .5], ['whale', 26, 50, .5], ['horn', 40, 75, .4], ['splash', 8, 18, .6]] },
    sejong: { beds: [['wind', .6], ['city', .3], ['water', .6, 'lap']], ev: [['bus', 18, 36, .5], ['sparrow', 5, 13, .7], ['duck', 14, 30, .5], ['bikebell', 16, 34, .5]] },
    gwangju: { beds: [['wind', 1], ['crowd', .7], ['water', .7, 'lap']], ev: [['leaves', 5, 12, .8], ['magpie', 12, 26, .6], ['gayageum', 26, 50, .4], ['trainwhistle', 38, 70, .4]] },
    cheongju: { beds: [['wind', .8], ['water', .7, 'stream']], ev: [['chime', 9, 20, .6], ['snowfall', 12, 26, .6], ['duck', 14, 30, .5], ['jingle', 16, 34, .4]] },
    mokpo: { beds: [['wind', .7], ['water', 1.2, 'sea']], ev: [['gull', 5, 12, .9], ['horn', 24, 44, .6], ['cable', 12, 24, .5], ['snowfall', 16, 34, .4]] },
    goheung: { beds: [['wind', .6], ['water', 1.1, 'sea']], ev: [['sparrow', 5, 12, .7], ['gull', 9, 20, .6], ['robot', 20, 40, .35], ['horn', 45, 80, .3]] }
  };

  // ───── nguyên liệu ─────
  function noiseBuf(kind, sec) {
    const n = Math.floor(X.sampleRate * sec), f = Math.floor(X.sampleRate * .25), b = X.createBuffer(1, n, X.sampleRate), d = b.getChannelData(0), a = new Float32Array(n + f); let p0 = 0, p1 = 0, p2 = 0, br = 0;
    for (let i = 0; i < a.length; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'white') a[i] = w * .5; else if (kind === 'pink') { p0 = .99765 * p0 + w * .099046; p1 = .963 * p1 + w * .2965164; p2 = .57 * p2 + w * 1.0526913; a[i] = (p0 + p1 + p2 + w * .1848) * .11; } else { br = (br + .02 * w) / 1.02; a[i] = br * 3; }
    }
    // nối đầu với cuối để vòng lặp không bị khựng
    for (let i = 0; i < n; i++) d[i] = i < f ? a[i] * Math.sqrt(i / f) + a[n + i] * Math.sqrt(1 - i / f) : a[i];
    return b;
  }
  function attach(ctx, dest) {
    X = ctx; out = X.createGain(); out.gain.value = 0; out.connect(dest);
    step1 = X.createGain(); step1.gain.value = 1; step1.connect(dest);
    N = { white: noiseBuf('white', 2.5), pink: noiseBuf('pink', 5), brown: noiseBuf('brown', 6) };
    const n = Math.floor(X.sampleRate * 1.7), ir = X.createBuffer(2, n, X.sampleRate); for (const ch of [0, 1]) { const d = ir.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2) * .5; }
    const cv = X.createConvolver(); cv.buffer = ir; wet = X.createGain(); wet.gain.value = .5; wet.connect(cv); cv.connect(out);
    rid = null;
  }
  const G = (v, to) => { const g = X.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const F = (type, f, q, to) => { const b = X.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q || .7; if (to) b.connect(to); return b; };
  function src(kind, to, rate = 1) { const s = X.createBufferSource(); s.buffer = N[kind]; s.loop = true; s.playbackRate.value = rate; s.connect(to); s.start(X.currentTime, Math.random() * 2); return s; }
  function lfo(f, amt, param, type = 'sine') { const o = X.createOscillator(), g = G(amt); o.type = type; o.frequency.value = f; o.connect(g); g.connect(param); o.start(); return o; }

  // ───── tiếng nền ─────
  const BED = {
    wind(o) { const g = G(.17, o), f = F('bandpass', 380, .7, g); return [src('pink', f), lfo(.09, .07, g.gain), lfo(.23, .035, g.gain), lfo(.07, 160, f.frequency)]; },
    sea(o) { const g = G(.3, o), f = F('lowpass', 620, .3, g), h = G(.05, o), hf = F('highpass', 1700, .4, h); return [src('pink', f), src('white', hf, .8), lfo(.105, .2, g.gain), lfo(.067, .09, g.gain), lfo(.105, .038, h.gain), lfo(.067, .015, h.gain), lfo(.105, 260, f.frequency)]; },
    lap(o) { const g = G(.13, o), f = F('bandpass', 520, .8, g), h = G(.03, o), hf = F('bandpass', 1900, 1.2, h); return [src('pink', f), src('white', hf), lfo(.31, .07, g.gain), lfo(.47, .04, g.gain), lfo(.71, .02, h.gain), lfo(.31, 180, f.frequency)]; },
    stream(o) { const r = []; for (const [f0, q, v, m] of [[620, 1.4, .1, 2.3], [1350, 1.8, .07, 3.7], [2500, 1.2, .035, 5.1]]) { const g = G(v, o), f = F('bandpass', f0, q, g); r.push(src('white', f, R(.8, 1.1)), lfo(m, f0 * .22, f.frequency), lfo(m * .63, v * .35, g.gain)); } return r; },
    fountain(o) { const g = G(.11, o), f = F('lowpass', 5200, .3, g), h = F('highpass', 700, .3, f); return [src('white', h), lfo(.8, .018, g.gain)]; },
    rain(o) { const g = G(.12, o), f = F('lowpass', 6500, .2, g), h = F('highpass', 900, .2, f), b = G(.1, o), bf = F('lowpass', 420, .3, b); return [src('white', h), src('brown', bf), lfo(.13, .03, g.gain)]; },
    city(o) { const g = G(.34, o), f = F('lowpass', 190, .4, g), h = G(.035, o), hf = F('bandpass', 700, .5, h); return [src('brown', f), src('pink', hf), lfo(.06, .09, g.gain), lfo(.11, .014, h.gain)]; },
    crowd(o) { const r = []; for (let i = 0; i < 7; i++) { const p = X.createStereoPanner(); p.pan.value = -0.9 + i * .3; p.connect(o); const g = G(.028, p); for (const [f, v] of [[R(380, 620), 1], [R(900, 1500), .5], [R(2100, 2700), .16]]) { const b = F('bandpass', f, 5, G(v, g)); r.push(src('pink', b, R(.7, 1.2)), lfo(R(.4, 1.1), f * .16, b.frequency)); } r.push(lfo(R(2.6, 4.6), .02, g.gain), lfo(R(.13, .4), .016, g.gain)); } return r; },
    cicada(o) { const r = []; for (const [f, pan, sp] of [[4600, -.6, .09], [5400, .5, .13], [6300, .1, .07]]) { const p = X.createStereoPanner(); p.pan.value = pan; p.connect(o); const sw = G(.05, p), am = G(.5, sw), b = F('bandpass', f, 14, am); r.push(src('white', b), lfo(R(70, 110), .5, am.gain, 'square'), lfo(sp, .045, sw.gain)); } return r; },
    reeds(o) { const g = G(.05, o), f = F('highpass', 2600, .4, g); return [src('pink', f), lfo(.17, .026, g.gain), lfo(.41, .013, g.gain)]; },
    motor(o) { const g = G(.05, o), f = F('lowpass', 260, 1, g), s = X.createOscillator(); s.type = 'sawtooth'; s.frequency.value = 58; s.connect(f); s.start(); return [s, src('brown', G(1.2, f)), lfo(7.3, .012, g.gain)]; },
    sizzle(o) { const g = G(.055, o), f = F('highpass', 3200, .4, g); return [src('white', f), lfo(6.1, .012, g.gain), lfo(11.7, .01, g.gain), lfo(.3, .014, g.gain)]; },
    wheel(o) { const r = BED.stream(G(.8, o)), g = G(.0, o), f = F('bandpass', 260, 7, g); r.push(src('brown', f), lfo(.55, .16, g.gain)); return r; },
    press(o) { const g = G(0, o), f = F('bandpass', 420, 1.2, g); return [src('pink', f), lfo(1.6, .12, g.gain, 'triangle'), lfo(3.2, .05, g.gain, 'square')]; }
  };

  // ───── tiếng lẻ ─────
  // một chỗ phát tạm thời: có trái phải, có vọng, tự gỡ sau khi hết tiếng
  function spot(v, sec, pan = R(-.8, .8), send = .35) { const g = G(v), p = X.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(out); const w = G(send); p.connect(w); w.connect(wet); g.t = X.currentTime + .02; g.pan = p.pan; setTimeout(() => { try { p.disconnect(); w.disconnect(); } catch (e) { } }, (sec + .5) * 1000); return g; }
  function note(to, f, at, d, v, { type = 'sine', f2, atk = .008, curve = 'exp' } = {}) {
    const o = X.createOscillator(), g = G(0, to), t = to.t !== undefined ? to.t + at : at; o.type = type; o.frequency.setValueAtTime(f, t); if (f2) [].concat(f2).forEach((q, i, a) => o.frequency.exponentialRampToValueAtTime(q, t + d * (i + 1) / a.length));
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + atk); if (curve === 'exp') g.gain.exponentialRampToValueAtTime(.0001, t + d); else { g.gain.setValueAtTime(v, t + d * .7); g.gain.linearRampToValueAtTime(0, t + d); }
    o.connect(g); o.start(t); o.stop(t + d + .02); return o;
  }
  function puff(to, type, f, q, at, d, v, { f2, atk = .004, kind = 'white' } = {}) {
    const t = to.t !== undefined ? to.t + at : at, g = G(0, to), b = F(type, f, q, g), s = X.createBufferSource(); s.buffer = N[kind]; s.loop = true; s.connect(b); if (f2) { b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f2, t + d); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + atk); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.start(t, Math.random() * 2); s.stop(t + d + .02);
  }
  function pass(v, sec, build) { const dir = Math.random() < .5 ? 1 : -1, g = spot(v, sec, -.9 * dir, .12), e = G(0, g), t = g.t; g.pan.setValueAtTime(-.9 * dir, t); g.pan.linearRampToValueAtTime(.9 * dir, t + sec); e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(1, t + sec * .5); e.gain.exponentialRampToValueAtTime(.0001, t + sec); const list = build(e, t); setTimeout(() => list.forEach(s => { try { s.stop(); } catch (x) { } }), (sec + .2) * 1000); }
  const bellAt = (g, f, v, d, at = 0) => { for (const [m, a, k] of [[1, 1, 1], [2.02, .5, .7], [2.74, .35, .5], [3.76, .22, .35], [5.1, .12, .2]]) note(g, f * m, at, d * k, v * a, { atk: .006 }); };
  const formant = (g, f, f2, at, d, v, f1 = 700, fq = 1500, type = 'sawtooth') => { const e = G(1, g); const a = F('bandpass', f1, 4, G(1, e)), b = F('bandpass', fq, 5, G(.6, e)); for (const x of [a, b]) { x.t = g.t; note(x, f, at, d, v, { type, f2, atk: .02, curve: 'lin' }); } };
  const EV = {
    sparrow(v) { const g = spot(v * .05, 2); let t = 0; for (let i = 0, n = 2 + Math.random() * 5 | 0; i < n; i++) { const f = R(3300, 4900); note(g, f, t, R(.05, .1), 1, { f2: [f * R(1.1, 1.35), f * R(.75, .95)] }); t += R(.09, .24); } },
    skylark(v) { const g = spot(v * .035, 3); let t = 0; for (let i = 0; i < 22; i++) { const f = R(2900, 5200); note(g, f, t, R(.04, .08), 1, { f2: f * R(.7, 1.4) }); t += R(.05, .11); } },
    cuckoo(v) { const g = spot(v * .055, 4, undefined, .8); for (let i = 0; i < 2; i++) { note(g, 690, i * 1.25, .22, 1, { f2: 670, curve: 'lin', atk: .03 }); note(g, 550, i * 1.25 + .36, .36, 1, { f2: 535, curve: 'lin', atk: .03 }); } },
    magpie(v) { const g = spot(v * .06, 2); for (let i = 0, n = 4 + Math.random() * 4 | 0; i < n; i++) { puff(g, 'bandpass', 2100, 3, i * .1, .07, 1.2); note(g, 1500, i * .1, .06, .3, { type: 'sawtooth', f2: 1150 }); } },
    gull(v) { const g = spot(v * .035, 3, undefined, .6); let t = 0; for (let i = 0, n = 2 + Math.random() * 3 | 0; i < n; i++) { const f = R(880, 1080), d = R(.28, .5); formant(g, f, [f * 1.5, f * 1.25, f * .85], t, d, 1.6, 1500, 2700); t += d + R(.05, .18); } },
    crow(v) { const g = spot(v * .05, 2); for (let i = 0; i < 3; i++) formant(g, 420, [470, 380], i * .42, .26, 1, 1100, 1900); },
    duck(v) { const g = spot(v * .06, 2); for (let i = 0, n = 2 + Math.random() * 3 | 0; i < n; i++) formant(g, 270, [310, 210], i * .22, .14, 1.2, 900, 1700); },
    crane(v) { const g = spot(v * .03, 3, undefined, .8); for (let i = 0; i < 3; i++) formant(g, 620, [780, 690], i * .5, .4, 1.4, 950, 1900); },
    dove(v) { const g = spot(v * .06, 3); [[.0, .22, 420], [.3, .5, 470], [.95, .3, 410], [1.35, .3, 400]].forEach(([t, d, f]) => note(g, f, t, d, 1, { f2: f * .95, curve: 'lin', atk: .05 })); },
    owl(v) { const g = spot(v * .06, 3); note(g, 380, 0, .3, 1, { f2: 360, curve: 'lin', atk: .05 }); note(g, 390, .5, .7, 1, { f2: 340, curve: 'lin', atk: .08 }); },
    cricket(v) { const g = spot(v * .022, 3, undefined, .1), f = R(4000, 4600); for (let k = 0; k < 5; k++) for (let i = 0; i < 4; i++) note(g, f, k * .42 + i * .045, .035, 1); },
    frog(v) { const g = spot(v * .06, 3); for (let k = 0, n = 2 + Math.random() * 4 | 0; k < n; k++) for (let i = 0; i < 5; i++) note(g, 640 + i * 45, k * .42 + i * .032, .03, 1, { type: 'triangle' }); },
    dog(v) { const g = spot(v * .09, 2); for (let i = 0, n = 1 + Math.random() * 3 | 0; i < n; i++) { formant(g, 430, [620, 260], i * .3, .15, 1.4, 800, 1500); puff(g, 'bandpass', 900, 1, i * .3, .09, .5); } },
    cat(v) { const g = spot(v * .05, 2); formant(g, 520, [760, 700, 460], 0, .62, 1.3, 1000, 2100); },
    horse(v) { const g = spot(v * .05, 3); formant(g, 900, [1100, 700, 820, 480, 560, 330], 0, 1.3, 1.1, 1000, 2200); puff(g, 'bandpass', 700, 1, 1.4, .5, .6); },
    squeak(v) { const g = spot(v * .05, 1); for (let i = 0; i < 3; i++) note(g, 2100, i * .13, .08, 1, { f2: [2700, 1900] }); },
    chime(v) { const g = spot(v * .035, 5, undefined, .8); let t = 0; for (let i = 0, n = 2 + Math.random() * 3 | 0; i < n; i++) { bellAt(g, pick([1760, 1976, 2349]), .7, 2.4, t); t += R(.18, .7); } },
    bell(v) { const g = spot(v * .16, 9, R(-.4, .4), .7); bellAt(g, 112, .8, 8); note(g, 113.4, 0, 8, .5); puff(g, 'lowpass', 500, .5, 0, .12, .5); },
    drum(v) { const g = spot(v * .2, 4, undefined, .6);[0, .7, 1.4, 1.75, 2.1].forEach(t => { note(g, 95, t, .5, 1, { f2: 52 }); puff(g, 'lowpass', 400, .5, t, .08, .5); }); },
    janggu(v) { const g = spot(v * .13, 5, undefined, .4);[[0, 0], [.32, 1], [.48, 1], [.64, 0], [.96, 1], [1.28, 0], [1.6, 1], [1.76, 1], [1.92, 0], [2.24, 1]].forEach(([t, hi]) => { if (hi) { puff(g, 'bandpass', 1900, 1.4, t, .06, 1); note(g, 520, t, .07, .4, { f2: 380 }); } else { note(g, 150, t, .28, 1, { f2: 88 }); puff(g, 'lowpass', 700, .5, t, .04, .5); } }); },
    gayageum(v) { const g = spot(v * .06, 5, undefined, .7), s = [196, 220, 262, 294, 330, 392]; let t = 0, k = 1 + Math.random() * 4 | 0; for (let i = 0; i < 6; i++) { note(g, s[k] * 1.03, t, 1.6, 1, { type: 'triangle', f2: [s[k], s[k] * 1.012, s[k]], atk: .003 }); note(g, s[k] * 2, t, .7, .35); k = Math.max(0, Math.min(5, k + pick([-1, -1, 1, 1, 2]))); t += pick([.3, .3, .6]); } },
    jingle(v) { const g = spot(v * .03, 3, undefined, .6); for (let i = 0; i < 8; i++) { const t = i * .22; for (const f of [3100, 4150, 5230]) note(g, f * R(.98, 1.02), t, .16, .5); } },
    clink(v) { const g = spot(v * .04, 1); for (let i = 0; i < 2; i++) bellAt(g, R(2300, 3000), .6, .3, i * R(.1, .2)); },
    bikebell(v) { const g = spot(v * .04, 2); for (const t of [0, .16]) bellAt(g, 2550, .8, .7, t); },
    school(v) { const g = spot(v * .055, 7, 0, .7);[[659, 0], [523, .6], [587, 1.2], [392, 1.8], [392, 3], [587, 3.6], [659, 4.2], [523, 4.8]].forEach(([f, t]) => bellAt(g, f, .6, 1.4, t)); },
    subway(v) { const g = spot(v * .045, 3, undefined, .7);[784, 988, 1175, 988, 1319].forEach((f, i) => note(g, f, i * .16, .5, 1, { type: 'triangle' })); },
    dingdong(v) { const g = spot(v * .05, 4, undefined, .9);[659, 523, 784].forEach((f, i) => note(g, f, i * .42, 1.1, 1)); },
    chimeup(v) { const g = spot(v * .045, 3, undefined, .6);[523, 659, 784, 1047].forEach((f, i) => note(g, f, i * .13, .6, 1, { type: 'triangle' })); },
    robot(v) { const g = spot(v * .035, 2); for (let i = 0; i < 6; i++) note(g, pick([660, 880, 990, 1320, 1760]), i * .09, .07, 1, { type: 'square' }); },
    car(v) { pass(v * .22, 3.4, (e, t) => { const f = F('bandpass', 620, .6, e); f.frequency.setValueAtTime(760, t + 1.4); f.frequency.linearRampToValueAtTime(480, t + 2.1); const l = F('lowpass', 150, .7, G(2, e)); return [src('pink', f), src('brown', l)]; }); },
    bus(v) { pass(v * .26, 4.6, (e, t) => { const l = F('lowpass', 210, .8, G(1.6, e)), o = X.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(74, t); o.frequency.linearRampToValueAtTime(58, t + 4.6); o.connect(G(.14, l)); o.start(t); return [src('brown', l), o]; }); },
    scooter(v) { pass(v * .1, 3, (e, t) => { const l = F('lowpass', 900, .8, e), o = X.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(150, t + 1.2); o.frequency.linearRampToValueAtTime(118, t + 1.9); o.connect(G(.5, l)); o.start(t); return [o]; }); },
    plane(v) { pass(v * .3, 9, (e, t) => { const f = F('lowpass', 900, .5, e); f.frequency.setValueAtTime(1300, t); f.frequency.linearRampToValueAtTime(340, t + 9); return [src('brown', f), src('pink', G(.5, f))]; }); },
    train(v) { pass(v * .24, 6, e => { const f = F('lowpass', 420, .6, e), a = G(.7, f); return [src('brown', a), lfo(4.4, .5, a.gain, 'square'), src('pink', F('bandpass', 900, .8, G(.25, e)))]; }); },
    railbike(v) { pass(v * .14, 5, e => { const f = F('bandpass', 520, 1.2, e), a = G(.5, f); return [src('pink', a), lfo(5.2, .5, a.gain, 'square')]; }); },
    trainwhistle(v) { const g = spot(v * .04, 4, undefined, .9); for (const [t, d] of [[0, .5], [.7, 1.4]]) for (const f of [440, 554, 659]) note(g, f, t, d, .5, { type: 'triangle', atk: .08, curve: 'lin' }); },
    cable(v) { pass(v * .1, 5, e => { const f = F('bandpass', 340, 5, e); return [src('pink', f), lfo(9, 60, f.frequency)]; }); },
    turbine(v) { const g = spot(v * .1, 3); for (let i = 0; i < 3; i++) puff(g, 'bandpass', 420, .8, i * .8, .7, .8, { f2: 220, atk: .3, kind: 'pink' }); },
    horn(v) { const g = spot(v * .11, 5, undefined, .9), l = F('lowpass', 460, .8, g); l.t = g.t; for (const f of [98, 123, 147]) note(l, f, 0, 2.6, .5, { type: 'sawtooth', atk: .25, curve: 'lin' }); },
    whale(v) { const g = spot(v * .06, 5, undefined, 1); note(g, 180, 0, 2.8, 1, { f2: [330, 210, 420, 260], atk: .5, curve: 'lin' }); note(g, 361, 0, 2.8, .3, { f2: [662, 421, 842, 521], atk: .5, curve: 'lin' }); },
    hammer(v) { const g = spot(v * .06, 3, undefined, .7); for (let i = 0, n = 3 + Math.random() * 3 | 0; i < n; i++) { bellAt(g, 840, .5, .35, i * .46); puff(g, 'bandpass', 2400, 1, i * .46, .04, .8); } },
    firework(v) { const g = spot(v * .2, 5, undefined, .9); note(g, 500, 0, .7, .06, { f2: 1700, atk: .1 }); puff(g, 'lowpass', 520, .5, .8, 1.1, 1.3, { f2: 90, kind: 'brown' }); for (let i = 0; i < 26; i++) puff(g, 'highpass', 3800, .5, 1 + Math.random() * 1.2, .03, R(.05, .22)); },
    // tên lửa: tiếng nổ khai hỏa rồi ầm ầm kéo dài, xa dần
    launch(v) { const g = spot(v * .3, 16, 0, .7); puff(g, 'lowpass', 300, .5, 0, 13, 1.1, { f2: 70, kind: 'brown', atk: .5 }); puff(g, 'bandpass', 900, .5, .3, 10, .22, { f2: 260, kind: 'pink', atk: 1 }); for (let i = 0; i < 22; i++) puff(g, 'bandpass', R(300, 900), 1.2, 1 + i * .42 + R(0, .2), .16, R(.08, .2) * (1 - i / 26), { f2: 160 }); },
    beep(v) { const g = spot(v * .07, 1, 0, .3); note(g, 880, 0, .14, .8, { type: 'triangle' }); },
    thunder(v) { const g = spot(v * .3, 7, undefined, .8); puff(g, 'lowpass', 240, .5, 0, 5, 1.1, { f2: 60, kind: 'brown', atk: .35 }); puff(g, 'lowpass', 340, .5, .7, 3, .7, { f2: 70, kind: 'brown', atk: .2 }); },
    drip(v) { const g = spot(v * .06, 1), f = R(900, 1700); note(g, f, 0, .09, 1, { f2: f * 1.7 }); },
    splash(v) { const g = spot(v * .09, 2); puff(g, 'bandpass', 1300, .7, 0, .45, 1, { f2: 500 }); for (let i = 0; i < 5; i++) { const f = R(700, 1500); note(g, f, .15 + i * .07, .06, .4, { f2: f * 1.6 }); } },
    leaves(v) { const g = spot(v * .06, 3); for (let i = 0; i < 12; i++) puff(g, 'highpass', R(2200, 4200), .6, i * R(.06, .13), R(.06, .2), R(.2, .7), { atk: .02 }); },
    mist(v) { const g = spot(v * .06, 3); puff(g, 'highpass', 3600, .4, 0, 1.8, .7, { atk: .25 }); },
    ski(v) { pass(v * .13, 2.6, e => { const f = F('bandpass', 2300, .7, e); return [src('white', f), lfo(1.4, 700, f.frequency)]; }); },
    snowfall(v) { const g = spot(v * .14, 2); puff(g, 'lowpass', 700, .5, 0, .5, 1, { f2: 160, kind: 'pink' }); puff(g, 'highpass', 2600, .5, .05, .3, .16); }
  };

  // hệ số cân độ to, tính từ độ to đo được của từng tiếng (OfflineAudioContext)
  const CAL = {
    bed: { wind: 0.72, sea: 0.29, lap: 1.06, stream: 1.14, fountain: 0.46, rain: 0.46, city: 0.27, crowd: 3.91, cicada: 2.67, reeds: 1.37, motor: 0.44, sizzle: 0.51, wheel: 1.29, press: 1.96 },
    ev: { sparrow: 1.78, skylark: 1.63, cuckoo: 0.6, magpie: 6.67, gull: 1.18, crow: 3, duck: 2.4, crane: 2.61, dove: 0.51, owl: 0.45, cricket: 2.08, frog: 1.97, dog: 1.69, cat: 1.6, horse: 1, squeak: 2.4, chime: 1.28, bell: 0.35, drum: 0.95, janggu: 1.38, gayageum: 0.79, jingle: 2.06, clink: 3.16, bikebell: 1.71, school: 1.56, subway: 1.5, dingdong: 1.09, chimeup: 1.24, robot: 2.22, car: 0.53, bus: 0.52, scooter: 1.54, plane: 0.78, train: 1.26, railbike: 4.07, trainwhistle: 0.92, cable: 7.69, turbine: 4.29, horn: 0.64, whale: 0.49, hammer: 2.67, firework: 2.37, launch: 1.1, beep: 1, thunder: 1.19, drip: 1.67, splash: 2.55, leaves: 3.33, mist: 1.56, ski: 1.67, snowfall: 2.4 },
    step: { stone: 1.27, wood: 1.21, grass: 2.5, dirt: 1.71, sand: 4.17, snow: 6.36, puddle: 2 }
  };
  const LOUD = 2.7; // độ to chung của tiếng môi trường so với giọng đọc và nhạc
  const play = (k, v) => EV[k](v * CAL.ev[k]);

  // ───── bước chân ─────
  const STEP = {
    stone(g) { puff(g, 'bandpass', R(1500, 2100), 1.2, 0, .035, .8); note(g, R(150, 185), 0, .07, .9, { f2: 80 }); },
    wood(g) { note(g, R(205, 250), 0, .1, 1.2, { f2: 135, type: 'triangle' }); puff(g, 'bandpass', 950, 1.5, 0, .04, .8); },
    grass(g) { puff(g, 'bandpass', R(2300, 3200), .7, 0, .08, .55, { atk: .015 }); puff(g, 'highpass', 4200, .5, .045, .06, .25, { atk: .015 }); note(g, 110, 0, .05, .35, { f2: 70 }); },
    dirt(g) { puff(g, 'bandpass', R(800, 1200), .8, 0, .075, .8, { atk: .008 }); note(g, 125, 0, .06, .7, { f2: 70 }); },
    sand(g) { puff(g, 'bandpass', R(1100, 1500), .6, 0, .13, .75, { f2: 700, atk: .025 }); },
    snow(g) { for (let i = 0; i < 6; i++) puff(g, 'bandpass', R(1300, 3000), 2.4, i * .018 + R(0, .008), .03, R(.5, 1)); puff(g, 'lowpass', 420, .6, 0, .1, .8); },
    puddle(g) { puff(g, 'bandpass', 1700, .8, 0, .12, .5, { f2: 700 }); const f = R(700, 1100); note(g, f, .03, .05, .3, { f2: f * 1.6 }); }
  };
  function step(kind) {
    if (!X) return; alt = -alt; const g = G(R(.1, .135) * CAL.step[kind in STEP ? kind : 'stone']), p = X.createStereoPanner(); p.pan.value = alt * .12; g.connect(p); p.connect(step1); g.t = X.currentTime + .005;
    (STEP[kind] || STEP.stone)(g); if (rid === 'paju') STEP.puddle(g); setTimeout(() => p.disconnect(), 500);
  }

  // tiếng con vật khi người chơi chạm vào
  const PET = { dog: 'dog', cat: 'cat', pigeon: 'dove', ducks: 'duck', gull: 'gull', sparrows: 'sparrow', kkachi: 'magpie', horse: 'horse', crane: 'crane', pjfrog: 'frog', jikbakguri: 'sparrow', cheongdungori: 'duck', cjmandarin: 'duck', waegari: 'crane', ulegret: 'crane', mpcormorant: 'crow', nrwhiteeye: 'sparrow', streetcat: 'cat', kitten: 'cat', jindo: 'dog', seal: 'dog', tortoise: 'drip', hermit: 'drip', jamjari: 'leaves', sjhedgehog: 'leaves' };
  function pet(kind) { if (!X) return; if (level <= .01) return; play(PET[kind] || 'squeak', 1.5); }

  // ───── điều khiển ─────
  function enter(r) {
    const old = beds; old.forEach(b => { b.g.gain.setTargetAtTime(0, X.currentTime, .25); setTimeout(() => { b.nodes.forEach(n => { try { n.stop(); } catch (e) { } }); b.g.disconnect(); }, 1600); });
    rid = r; const M = MAP[r] || MAP.village; near = 0; scan = 0;
    beds = M.beds.map(([k, v, x, y, rad]) => { const g = G(0, out), water = k === 'water'; return { g, v: v * CAL.bed[water ? x : k], water, x: water ? undefined : x, y, rad, nodes: BED[water ? x : k](g) }; });
    evs = M.ev.map(([k, a, b, v]) => ({ k, a, b, v, t: R(a * .3, b * .7) }));
  }
  function waterNear(P) { let best = 1e9; for (let a = 0; a < 16; a++) { const dx = Math.cos(a * Math.PI / 8), dy = Math.sin(a * Math.PI / 8); for (let d = 0; d <= 520 && d < best; d += 26) if (Scene3D.isWater(P.x + dx * d, P.y + dy * d)) { best = d; break; } } return Math.max(0, 1 - best / 540); }
  // on: bật tiếng môi trường; duck: đang có giọng đọc thì hạ xuống
  function update(dt, r, P, on, duck) {
    if (!X) return;
    const want = on ? (duck ? .4 : 1) * LOUD : 0; if (want !== level) { level = want; out.gain.setTargetAtTime(want, X.currentTime, want < LOUD ? .12 : .5); }
    if (!on) return;
    if (rid !== r) enter(r);
    if ((scan -= dt) <= 0) {
      scan = .25; if (beds.some(b => b.water)) near = waterNear(P);
      for (const b of beds) { let v = b.v; if (b.water) v *= .1 + .9 * near * near; else if (b.x !== undefined) v *= Math.max(0, 1 - Math.hypot(P.x - b.x, P.y - b.y) / b.rad) ** 1.4; b.g.gain.setTargetAtTime(v, X.currentTime, .35); }
    }
    // Goheung: mười tiếng bíp đếm ngược rồi tên lửa khai hỏa, khớp với hình
    if (r === 'goheung') { const u = Math.floor(nrLaunchT(performance.now() / 1000)); if (u !== lsec) { if (lsec >= 0) { if (u === NRL.ign) play('launch', 1); else if (u >= NRL.go - 10 && u < NRL.ign) play('beep', 1); } lsec = u; } } else lsec = -1;
    for (const e of evs) if ((e.t -= dt) <= 0) { e.t = R(e.a, e.b); play(e.k, e.v); }
  }
  return { attach, update, step, play, CAL, pet, MAP, EV, BED, STEP, enter, get level() { return level; }, get near() { return near; }, get out() { return out; } };
})();
