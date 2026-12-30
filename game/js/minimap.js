// Bản đồ của vùng đang học: ô tròn ở góc màn hình và bản đồ tổng quan khi chạm vào ô tròn.
// Ảnh nền là chính bức vẽ mặt đất cộng nhà cửa trong world.js, thu nhỏ. Vùng mới tự có bản đồ, không cần khai thêm gì.
const MiniMap = (() => {
  const SC = .5, SPAN = 1000, TAU = Math.PI * 2; // SC: tỉ lệ ảnh bản đồ; SPAN: bề ngang vùng đất hiện trong ô tròn
  const COL = { done: '#17a085', next: '#f59f00', new: '#ff5d8f', locked: '#9a93a0' };
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let img = null, ic = null, rev = -1, jobs = [], sel = null;

  // ───── ảnh nền: vẽ mỗi khung hình một ít để không giật lúc sang vùng ─────
  function start() {
    rev = World.rev; sel = null;
    img = document.createElement('canvas'); img.width = Math.round(World.WW * SC); img.height = Math.round(World.WH * SC);
    ic = img.getContext('2d'); ic.drawImage(World.ground, 0, 0, img.width, img.height);
    jobs = World.objs.map(ob => ({ y: ob.y, x: ob.x, f: c => { c.translate(ob.x, ob.y); World.drawKind(c, ob); } }));
    for (const d of World.dyn) if (!/drawChibi/.test(d.f.toString())) jobs.push({ y: d.y, x: d.x, f: d.f }); // bỏ người đi đường
    jobs.sort((a, b) => b.y - a.y);
  }
  function work(ms) {
    if (rev !== World.rev) start();
    const t = performance.now();
    while (jobs.length && performance.now() - t < ms) { const j = jobs.pop(); ic.setTransform(SC, 0, 0, SC, 0, 0); ic.globalAlpha = 1; ic.save(); try { j.f(ic); } catch (e) { } ic.restore(); }
  }

  const target = state => { const q = state.questNpc(); return q && (World.npcs.find(n => n.id === q) || World.gates.find(g => g.id === q)); };
  const mid = (v, half, max) => max <= half * 2 ? max / 2 : Math.max(half, Math.min(max - half, v));

  // ───── ô tròn ─────
  function tick(P, state) {
    work(3);
    const cv = $('#mini canvas'), css = cv.clientWidth; if (!css) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1), N = Math.round(css * dpr); if (cv.width !== N) cv.width = cv.height = N;
    const c = cv.getContext('2d'), k = css / SPAN, R = css / 2, cx = mid(P.x, SPAN / 2, World.WW), cy = mid(P.y, SPAN / 2, World.WH);
    const at = (x, y) => [(x - cx) * k + R, (y - cy) * k + R], dot = (x, y, r, col, rim = 1.5) => { c.beginPath(); c.arc(x, y, r + rim, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); };
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, css, css); c.save(); c.beginPath(); c.arc(R, R, R, 0, TAU); c.clip();
    c.imageSmoothingQuality = 'high'; c.drawImage(img, (cx - SPAN / 2) * SC, (cy - SPAN / 2) * SC, SPAN * SC, SPAN * SC, 0, 0, css, css);
    for (const s of World.signs) { const [x, y] = at(s.x, s.y), f = state.found(s.id); c.save(); c.translate(x, y); c.rotate(TAU / 8); c.globalAlpha = f ? .55 : 1; c.fillStyle = '#fff'; c.fillRect(-2.9, -2.9, 5.8, 5.8); c.fillStyle = '#2bb38a'; c.fillRect(-1.9, -1.9, 3.8, 3.8); c.restore(); }
    for (const g of World.gates) { const [x, y] = at(g.x, g.y); dot(Math.max(5, Math.min(css - 5, x)), y, 3.4, '#2b2230'); }
    for (const n of World.npcs) dot(...at(n.x, n.y), 3.8, COL[state.topicState(NPCS[n.id].topic)]);
    const q = target(state), pu = .5 + .5 * Math.sin(state.time * 4);
    if (q) { // nơi cần tới; ở ngoài ô tròn thì hiện sát viền
      let [x, y] = at(q.x, q.y); const d = Math.hypot(x - R, y - R), m = R - 8; if (d > m) { x = R + (x - R) / d * m; y = R + (y - R) / d * m; }
      c.strokeStyle = `rgba(245,159,0,${.9 - pu * .6})`; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 6 + pu * 5, 0, TAU); c.stroke(); dot(x, y, 4.4, COL.next);
    }
    const [px, py] = at(P.x, P.y), a = { right: 0, down: 1, left: 2, up: 3 }[P.dir] * TAU / 4;
    c.translate(px, py); c.rotate(a); c.beginPath(); c.moveTo(8, 0); c.lineTo(-5.5, -6); c.lineTo(-2.6, 0); c.lineTo(-5.5, 6); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 3.6; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#e5386d'; c.fill();
    c.restore();
  }

  // ───── bản đồ tổng quan ─────
  const row = (id, sym, a, b, end = '') => `<button class="mi" data-pin="${esc(id)}">${sym}<span><b>${a}</b><small>${b}</small></span>${end}</button>`;
  function render(P, state) {
    work(1e9);
    const Rg = REGIONS[App.region], WW = World.WW, WH = World.WH, rom = App.set.rom, pos = o => `left:${(o.x / WW * 100).toFixed(2)}%;top:${(o.y / WH * 100).toFixed(2)}%`;
    $('#map h3').textContent = `Bản đồ ${Rg.name}`; $('#map .bk-h small').textContent = `${Rg.ko} · Vùng ${Rg.n} · TOPIK ${Rg.lv || 1}`;
    const box = $('#map .mapv'), cv = $('#map canvas'); box.style.setProperty('--ar', WW / WH); cv.width = img.width; cv.height = img.height; cv.getContext('2d').drawImage(img, 0, 0);
    const edge = (o, m, dn) => (o.x < WW * m ? ' el' : o.x > WW * (1 - m) ? ' er' : '') + (o.y > WH * dn ? ' up' : ''); // nhãn gần mép thì lật vào trong
    const q = target(state), star = n => `<em class="ms">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></em>`;
    const npcs = [...Rg.topics, 'test'].map((t, i) => ({ t, no: t === 'test' ? '문' : i + 1, n: World.npcs.find(n => NPCS[n.id].topic === t) })).filter(o => o.n);
    let pins = '', list = '<h4>Chủ đề</h4>';
    for (const { t, no, n } of npcs) {
      const st = state.topicState(t), N = NPCS[n.id], sym = t === 'test' ? 'Thi' : no;
      pins += `<button class="pin np${q === n ? ' go' : ''}${edge(n, .1, .86)}" data-pin="${n.id}" style="${pos(n)};--c:${COL[st]}"><i>${sym}</i><span>${esc(N.name)}</span></button>`;
      list += row(n.id, `<i class="no" style="--c:${COL[st]}">${sym}</i>`, esc(t === 'test' ? 'Thi thử' : TOPIC_NAME[t]), `${esc(N.name)} · ${esc(N.ko)}`, st === 'locked' ? '<em>Chưa mở</em>' : t === 'test' ? (st === 'done' ? '<em class="ok">Đã qua</em>' : '') : star(state.stars(t)));
    }
    if (World.gates.length) list += '<h4>Lối sang vùng khác</h4>';
    for (const g of World.gates) {
      const G = REGIONS[g.to], left = g.x < WW / 2;
      pins += `<button class="pin gt ${left ? 'l' : 'r'}${q === g ? ' go' : ''}" data-pin="${g.id}" style="${pos(g)}"><span>${left ? '← ' : ''}Vùng ${G.n}${left ? '' : ' →'}</span></button>`;
      list += row(g.id, `<i class="no" style="--c:#2b2230">${esc(g.arrow)}</i>`, esc(G.name), `${esc(G.ko)} · Vùng ${G.n}`);
    }
    const sg = [...World.signs, World.pet], got = sg.filter(s => state.found(s.id)).length;
    list += `<h4>Địa điểm và đồ vật <small>đã khám phá ${got}/${sg.length}</small></h4>`;
    for (const s of sg) {
      const w = W[s.id], f = state.found(s.id); if (!w) continue;
      const [vi, ...more] = (w.vi.replace(/\s*\([^)]*\)/g, '').trim() || w.vi).split(/:\s+/), ex = more.join(': '); // phần giải thích trong ngoặc đã có ở thẻ từ
      pins += `<button class="pin sg${f ? ' f' : ''}${edge(s, .22, .6)}" data-pin="${s.id}" style="${pos(s)}" aria-label="${esc(vi)}"><i></i><span>${esc(w.ko)}<br>${esc(vi)}</span></button>`;
      list += row(s.id, `<i class="mdia${f ? ' f' : ''}"></i>`, esc(vi), `${esc(w.ko)}${rom ? ` · ${esc(w.rom)}` : ''}${ex ? `<br>${esc(ex.charAt(0).toUpperCase() + ex.slice(1))}` : ''}`, f ? '<em class="ok">✓</em>' : '');
    }
    pins += `<div class="me" style="${pos(P)}"><i></i><span>Bạn</span></div>`;
    $('#map .pins').innerHTML = pins; $('#map .mlist').innerHTML = list; $('#map .mlist').scrollTop = 0;
  }
  function pick(id, fromMap) {
    sel = id; let it = null;
    document.querySelectorAll('#map [data-pin]').forEach(b => { const on = b.dataset.pin === id; b.classList.toggle('on', on); if (on && b.classList.contains('mi')) it = b; });
    if (it && fromMap) { const L = $('#map .mlist'); L.scrollTo({ top: it.offsetTop - L.offsetTop - 60, behavior: 'smooth' }); }
    const g = World.gates.find(o => o.id === id);
    App.speak(NPCS[id] ? TOPIC_KO[NPCS[id].topic] || NPCS[id].ko : g ? REGIONS[g.to].ko : W[id].ko);
  }
  document.addEventListener('click', e => { const b = e.target.closest('#map [data-pin]'); if (b) pick(b.dataset.pin, b.classList.contains('pin')); });
  return { tick, render, get left() { return jobs.length; } };
})();
