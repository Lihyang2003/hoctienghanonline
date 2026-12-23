// Hình vẽ cho Vùng 13 (Cố đô Gyeongju): người thuyết minh cầm cờ, ông Moon đội mũ gat, khách mặc hanbok, người cầm đèn lồng hoa sen; chùa Bulguksa, tháp Seokga, đài Cheomseongdae, lăng vua, đình bên hồ Wolji, gác chuông, sân khấu lễ hội, quầy hướng dẫn, bàn đồ lưu niệm, con rùa
Object.assign(LOOK, {
  seoguide: { skin: '#f6d0b5', hair: '#2b2020', style: 'bob', top: '#2f6b4f', bot: '#3a3f4b', lanyard: '#ffd24a', flag: '#ffd24a' },
  moongr: { skin: '#ecc3a3', hair: '#d2cdc8', style: 'short', top: '#efe6d6', bot: '#c8bfae', vest: '#6b4a2e', mustache: true, gat: true },
  dohyunv: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#ff9f43', bot: '#2f3a55', cap: '#ffffff', lanyard: '#3f8ee0' },
  yerin: { skin: '#f8d5bd', hair: '#4a2f2a', style: 'long', top: '#e9dcc4', bot: '#6b5a48', apron: '#7a9a6a' },
  gwanjang: { skin: '#efc39f', hair: '#8a837c', style: 'short', top: '#4a5a78', bot: '#2b2f38', shirt: true, tie: '#a8322a', glasses: true },
  gj1: { skin: '#f8d5bd', hair: '#2b2128', style: 'bun', top: '#ffd24a', bot: '#e5484d', hanbok: true },
  gj2: { skin: '#f9d8c2', hair: '#4a2f2a', style: 'long', top: '#bfe6f5', bot: '#b38cf0', hanbok: true, clip: '#ff5d8f' },
  gj3: { skin: '#f3cbb0', hair: '#231c1c', style: 'short', top: '#3f8ee0', bot: '#2b2f38', bag: '#ffd24a', phone: true },
  gj4: { skin: '#eec5a8', hair: '#1f1a1d', style: 'short', top: '#f2ede2', bot: '#2f6b4f', hanbok: true },
  ln1: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#ff9ac1', bot: '#3a3f4b', lantern: '#ff8fb0' },
  ln2: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#2bb35a', bot: '#2f3a55', lantern: '#ffd24a' },
  ln3: { skin: '#f9d8c2', hair: '#4a2f2a', style: 'bob', top: '#ffd24a', bot: '#e5484d', kid: true, lantern: '#ff9f43' }
});

// đèn lồng hoa sen (연등)
function gjLantern(c, x, y, r, col) {
  c.fillStyle = 'rgba(255,220,140,.25)'; circ(c, x, y, r * 1.7); c.fill();
  c.fillStyle = shade(col, -.15); ell(c, x, y + r * .15, r, r * .85); c.fill();
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * .55; c.fillStyle = k % 2 ? col : shade(col, .25); c.beginPath(); c.ellipse(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55 + r * .1, r * .32, r * .62, a + Math.PI / 2, 0, TAU); c.fill(); }
  c.fillStyle = '#2f8a5a'; ell(c, x, y + r * .8, r * .7, r * .22); c.fill();
  c.strokeStyle = '#ffd24a'; c.lineWidth = Math.max(1, r * .12); c.beginPath(); c.moveTo(x, y + r * .95); c.lineTo(x, y + r * 1.5); c.stroke();
}
// mái ngói cong
function gjRoof(c, cx, y, w, h, col = '#3d4652') {
  c.fillStyle = col; c.beginPath(); c.moveTo(cx - w / 2, y - 10); c.quadraticCurveTo(cx, y + 8, cx + w / 2, y - 10);
  c.lineTo(cx + w / 2 - w * .2, y - h); c.lineTo(cx - w / 2 + w * .2, y - h); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1.4;
  for (let x = cx - w / 2 + w * .22; x < cx + w / 2 - w * .2; x += 9) { c.beginPath(); c.moveTo(x, y - h + 2); c.lineTo(x + (x - cx) * .16, y - 2); c.stroke(); }
  c.fillStyle = shade(col, -.25); rr(c, cx - w / 2 + w * .19, y - h - 6, w - w * .38, 7, 3); c.fill();
  c.fillStyle = shade(col, -.25); c.beginPath(); c.moveTo(cx - w / 2 + w * .19, y - h - 6); c.lineTo(cx - w / 2 + w * .14, y - h - 14); c.lineTo(cx - w / 2 + w * .22, y - h - 4); c.fill();
  c.beginPath(); c.moveTo(cx + w / 2 - w * .19, y - h - 6); c.lineTo(cx + w / 2 - w * .14, y - h - 14); c.lineTo(cx + w / 2 - w * .22, y - h - 4); c.fill();
}
// dải hoa văn dancheong dưới mái
function gjBand(c, x0, x1, y, h) {
  c.fillStyle = '#3a9a7a'; c.fillRect(x0, y, x1 - x0, h);
  for (let x = x0 + 6; x < x1 - 4; x += 14) { c.fillStyle = ['#e5484d', '#2f6fb0', '#ffd24a'][Math.round(x / 14) % 3]; circ(c, x, y + h / 2, h * .3); c.fill(); }
  c.fillStyle = '#2b6f5a'; c.fillRect(x0, y + h - 2, x1 - x0, 2);
}
// tháp đá ba tầng
function gjPagoda(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const st = (x0, y0, w, h, col) => { c.fillStyle = col; c.fillRect(x0, y0, w, h); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x0 + w * .62, y0, w * .38, h); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x0, y0, w * .18, h); };
  st(-34, -18, 68, 18, '#bdb6aa'); st(-28, -40, 56, 22, '#c8c1b5');
  c.strokeStyle = 'rgba(90,80,70,.35)'; c.lineWidth = 1; for (const xx of [-17, 0, 17]) { c.beginPath(); c.moveTo(xx, -18); c.lineTo(xx, 0); c.stroke(); } for (const xx of [-10, 10]) { c.beginPath(); c.moveTo(xx, -40); c.lineTo(xx, -18); c.stroke(); }
  const roof = (yy, w) => { c.fillStyle = '#d2cbbf'; c.beginPath(); c.moveTo(-w, yy - 2); c.lineTo(w, yy - 2); c.lineTo(w * .82, yy - 9); c.lineTo(-w * .82, yy - 9); c.closePath(); c.fill(); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(-w * .7, yy - 2, w * 1.4, 3); c.fillStyle = '#b3ac9f'; c.beginPath(); c.moveTo(-w - 2, yy - 4); c.lineTo(-w, yy - 1); c.lineTo(-w + 6, yy - 2); c.fill(); c.beginPath(); c.moveTo(w + 2, yy - 4); c.lineTo(w, yy - 1); c.lineTo(w - 6, yy - 2); c.fill(); };
  st(-16, -66, 32, 26, '#cbc4b8'); roof(-64, 30);
  st(-13, -90, 26, 17, '#cbc4b8'); roof(-88, 25);
  st(-11, -110, 22, 13, '#cbc4b8'); roof(-108, 21);
  c.fillStyle = '#a8a196'; c.fillRect(-6, -126, 12, 9); c.fillRect(-2, -150, 4, 26); for (const yy of [-132, -138, -144]) { ell(c, 0, yy, 6, 2); c.fill(); }
  c.restore();
}
// lăng vua (đồi cỏ)
function gjMound(c, x, y, w, h) {
  c.fillStyle = 'rgba(40,60,30,.18)'; ell(c, x + 6, y + 2, w / 2 + 8, h * .14 + 4); c.fill();
  const g = c.createLinearGradient(x - w / 3, y - h, x + w / 3, y); g.addColorStop(0, '#a6d47c'); g.addColorStop(1, '#5f9a4a');
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y, w / 2, h, 0, Math.PI, 0); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.ellipse(x - w * .12, y - h * .62, w * .22, h * .22, -.3, 0, TAU); c.fill();
}
// đài thiên văn Cheomseongdae
function gjCheom(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#b3a990'; c.fillRect(-40, -12, 80, 12); c.fillStyle = '#c4ba9f'; c.fillRect(-34, -22, 68, 10);
  const rows = 24, top = -140, bot = -22;
  for (let i = 0; i < rows; i++) {
    const p0 = i / rows, p1 = (i + 1) / rows, y0 = bot + (top - bot) * p0, y1 = bot + (top - bot) * p1;
    const r0 = 17 + 13 * Math.pow(1 - p0, 1.5), r1 = 17 + 13 * Math.pow(1 - p1, 1.5);
    c.fillStyle = i % 2 ? '#cfc3a6' : '#c6b99b'; c.beginPath(); c.moveTo(-r0, y0); c.lineTo(r0, y0); c.lineTo(r1, y1); c.lineTo(-r1, y1); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(110,95,70,.35)'; c.lineWidth = .8; c.beginPath(); c.moveTo(-r1, y1); c.lineTo(r1, y1); c.stroke();
    for (let k = -2; k <= 2; k++) { const xx = k * r0 * .38 + (i % 2) * 4; c.beginPath(); c.moveTo(xx, y0); c.lineTo(xx * r1 / r0, y1); c.stroke(); }
  }
  c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.moveTo(6, bot); c.lineTo(30, bot); c.lineTo(17, top); c.lineTo(4, top); c.closePath(); c.fill();
  c.fillStyle = '#3a3226'; c.fillRect(-8, -86, 16, 16); c.fillStyle = '#6b5d48'; c.fillRect(-8, -86, 16, 3);
  c.fillStyle = '#d6cbb0'; c.fillRect(-21, -148, 42, 6); c.fillRect(-21, -142, 6, -0); c.fillStyle = '#c2b698'; c.fillRect(-21, -154, 6, 14); c.fillRect(15, -154, 6, 14); c.fillStyle = '#d6cbb0'; c.fillRect(-21, -156, 42, 5);
  c.restore();
}

// đồ cầm tay: gậy treo đèn lồng hoa sen
const _chibiBase10 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase10(c, L, dir, t, walk);
  if (!L.lantern) return;
  const by = walk ? -Math.abs(Math.sin(t * 10)) * 1.6 : -Math.sin(t * 2.2) * .5;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  c.strokeStyle = '#7a4b2e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(11, by - 21); c.lineTo(17, by - 50); c.stroke();
  const sw = Math.sin(t * 2.4) * 2;
  c.strokeStyle = '#c9b48a'; c.lineWidth = .8; c.beginPath(); c.moveTo(17, by - 50); c.lineTo(19 + sw, by - 44); c.stroke();
  gjLantern(c, 19 + sw, by - 39, 5.5, L.lantern);
  c.fillStyle = L.skin; circ(c, 11, by - 21, 2.4); c.fill();
  c.restore();
};

// ───── biểu tượng (120×120) ─────
Object.assign(ICONS, {
  heritage(c) {
    shadow(c, 40);
    gjPagoda(c, 50, 104, .6);
    c.fillStyle = '#ffd24a'; circ(c, 88, 40, 20); c.fill(); c.fillStyle = '#f2b705'; circ(c, 88, 40, 14); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(78, 56); c.lineTo(74, 80); c.lineTo(82, 74); c.lineTo(88, 82); c.lineTo(90, 58); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(98, 56); c.lineTo(102, 80); c.lineTo(94, 74); c.lineTo(88, 82); c.lineTo(86, 58); c.closePath(); c.fill();
    star(c, 88, 40, 9, 4, '#fff8d6'); c.fillStyle = '#fff8d6'; c.fill();
  },
  entryfee(c) {
    shadow(c, 46);
    c.save(); c.translate(60, 60); c.rotate(-.12);
    c.fillStyle = '#ffb3c6'; rr(c, -48, -28, 96, 56, 8); c.fill();
    c.fillStyle = '#fff'; circ(c, -48, 0, 9); c.fill(); circ(c, 48, 0, 9); c.fill();
    c.strokeStyle = '#e5486f'; c.setLineDash([4, 4]); c.lineWidth = 2; c.beginPath(); c.moveTo(18, -24); c.lineTo(18, 24); c.stroke(); c.setLineDash([]);
    ktext(c, '입장권', -14, -10, 15, '#8a2340'); ktext(c, '6,000원', -14, 12, 16, '#e5486f');
    gjPagoda(c, 34, 18, .22);
    c.restore();
  },
  viewing(c) {
    shadow(c, 44);
    c.fillStyle = '#a8784e'; rr(c, 16, 40, 88, 64, 6); c.fill(); c.fillStyle = '#e8f3f8'; c.fillRect(24, 48, 72, 48);
    c.fillStyle = '#8fb39a'; c.beginPath(); c.moveTo(24, 96); c.lineTo(48, 66); c.lineTo(62, 80); c.lineTo(78, 60); c.lineTo(96, 96); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 82, 58, 6); c.fill();
    c.fillStyle = '#fff'; ell(c, 60, 22, 26, 13); c.fill(); c.strokeStyle = '#2b2f38'; c.lineWidth = 3; ell(c, 60, 22, 26, 13); c.stroke();
    c.fillStyle = '#3f8ee0'; circ(c, 60, 22, 9); c.fill(); c.fillStyle = '#1f2a3a'; circ(c, 60, 22, 4.5); c.fill(); c.fillStyle = '#fff'; circ(c, 63, 19, 2); c.fill();
  },
  guidetalk(c) {
    shadow(c, 40);
    suitPerson(c, 40, 104, 1.1, '#2f6b4f', null, '#2b2020');
    c.strokeStyle = '#7a4b2e'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 92); c.lineTo(66, 26); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(66, 26); c.lineTo(92, 32); c.lineTo(66, 44); c.closePath(); c.fill();
    bubble(c, 70, 52, 42, 30, '#fff', -1); lines(c, 78, 60, 26, 2, 9);
  },
  camerashot(c) {
    shadow(c, 44);
    c.fillStyle = '#3d4652'; rr(c, 14, 40, 92, 60, 10); c.fill(); rr(c, 36, 30, 30, 14, 4); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, 60, 70, 22); c.fill(); c.fillStyle = '#5a7fa6'; circ(c, 60, 70, 15); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, 54, 64, 5); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 84, 46, 14, 8, 2); c.fill();
    star(c, 96, 22, 13, 5, '#fff'); c.fillStyle = '#fff3a8'; c.fill();
  },
  forbidden(c) {
    shadow(c, 40);
    c.fillStyle = '#fff'; circ(c, 60, 52, 40); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 10; circ(c, 60, 52, 36); c.stroke(); c.beginPath(); c.moveTo(35, 27); c.lineTo(85, 77); c.stroke();
    c.fillStyle = '#e5484d'; rr(c, 34, 96, 52, 20, 6); c.fill(); ktext(c, '금지', 60, 106, 15, '#fff');
  },
  touch(c) {
    shadow(c, 44);
    c.fillStyle = '#c8c1b5'; rr(c, 12, 74, 96, 28, 4); c.fill(); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(12, 92, 96, 10);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; for (const r of [10, 18]) { ell(c, 60, 76, r * 1.5, r * .4); c.stroke(); }
    c.save(); c.translate(0, 94); c.scale(1, -1);
    c.fillStyle = '#f6d0b5'; rr(c, 52, 18, 16, 58, 8); c.fill(); rr(c, 40, 44, 40, 30, 12); c.fill();
    c.fillStyle = '#e8bd9c'; rr(c, 42, 50, 8, 20, 4); c.fill(); rr(c, 70, 50, 8, 20, 4); c.fill();
    c.fillStyle = '#fff'; rr(c, 55, 20, 10, 7, 3); c.fill();
    c.restore(); c.fillStyle = '#3f8ee0'; rr(c, 42, 0, 36, 26, 6); c.fill();
  },
  pagoda(c) { shadow(c, 36); gjPagoda(c, 60, 108, .68); },
  temple(c) {
    shadow(c, 50);
    c.fillStyle = '#bdb6aa'; c.fillRect(14, 92, 92, 14);
    c.fillStyle = '#f4efe4'; c.fillRect(24, 64, 72, 28); c.fillStyle = '#b8402e'; for (const x of [24, 46, 70, 90]) c.fillRect(x, 60, 6, 32);
    c.fillStyle = '#efe0c2'; c.fillRect(50, 68, 20, 24); c.strokeStyle = '#9a6a45'; c.lineWidth = 1.4; c.strokeRect(50, 68, 20, 24);
    gjBand(c, 20, 100, 54, 8); gjRoof(c, 60, 56, 112, 34);
  },
  sillacrown(c) {
    shadow(c, 40);
    c.fillStyle = '#e2b13a'; rr(c, 22, 76, 76, 16, 4); c.fill(); c.fillStyle = '#f5d36a'; c.fillRect(22, 78, 76, 3);
    const up = x => { c.fillStyle = '#f2c94c'; c.fillRect(x - 3, 30, 6, 48); for (const yy of [38, 52, 64]) { c.fillRect(x - 12, yy, 24, 4); c.fillRect(x - 12, yy - 8, 4, 10); c.fillRect(x + 8, yy - 8, 4, 10); } };
    up(36); up(60); up(84);
    c.fillStyle = '#2bb35a'; for (const [x, y] of [[30, 98], [48, 100], [72, 100], [90, 98], [40, 44], [80, 44]]) { c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); c.fillRect(x - 1, y - 8, 2, 6); }
    c.fillStyle = '#fff8d6'; for (const x of [30, 56, 82]) { circ(c, x, 84, 2); c.fill(); }
  },
  historybook(c) {
    shadow(c, 40);
    c.fillStyle = '#8a5a3a'; rr(c, 24, 14, 74, 92, 4); c.fill(); c.fillStyle = '#c99a5a'; rr(c, 28, 16, 68, 88, 3); c.fill();
    c.strokeStyle = '#5b3a24'; c.lineWidth = 2; for (const y of [26, 48, 72, 94]) { c.beginPath(); c.moveTo(24, y); c.lineTo(34, y); c.stroke(); }
    c.fillStyle = '#f5ead0'; rr(c, 48, 30, 34, 56, 3); c.fill(); ktext(c, '역', 65, 46, 18, '#5b3a24'); ktext(c, '사', 65, 70, 18, '#5b3a24');
  },
  king(c) {
    shadow(c, 40);
    c.fillStyle = '#c0392b'; rr(c, 30, 70, 60, 40, 16); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 60, 86, 8); c.fill();
    c.fillStyle = '#f0c8ab'; circ(c, 60, 52, 22); c.fill();
    c.fillStyle = '#2b2020'; c.beginPath(); c.moveTo(44, 64); c.quadraticCurveTo(60, 84, 76, 64); c.quadraticCurveTo(60, 72, 44, 64); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 52, 50, 2.4); c.fill(); circ(c, 68, 50, 2.4); c.fill();
    c.fillStyle = '#f2c94c'; c.beginPath(); c.moveTo(38, 36); c.lineTo(42, 14); c.lineTo(52, 26); c.lineTo(60, 10); c.lineTo(68, 26); c.lineTo(78, 14); c.lineTo(82, 36); c.closePath(); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 60, 28, 3.5); c.fill();
  },
  royaltomb(c) {
    c.fillStyle = '#ffd24a'; circ(c, 92, 26, 12); c.fill();
    gjMound(c, 54, 100, 92, 54); gjMound(c, 98, 104, 40, 22);
    c.fillStyle = '#4f8a3a'; c.fillRect(14, 70, 4, 30); c.beginPath(); c.moveTo(4, 76); c.lineTo(16, 52); c.lineTo(28, 76); c.closePath(); c.fill();
  },
  oldtimes(c) {
    shadow(c, 46);
    c.fillStyle = '#c9a46a'; rr(c, 10, 22, 14, 80, 6); c.fill(); rr(c, 96, 22, 14, 80, 6); c.fill();
    c.fillStyle = '#f1e2bf'; c.fillRect(20, 28, 80, 68);
    c.fillStyle = 'rgba(120,90,50,.45)'; c.beginPath(); c.moveTo(24, 90); c.lineTo(44, 54); c.lineTo(58, 72); c.lineTo(74, 46); c.lineTo(96, 90); c.closePath(); c.fill();
    c.fillStyle = 'rgba(180,80,50,.55)'; circ(c, 80, 42, 7); c.fill();
    c.fillStyle = 'rgba(90,60,40,.6)'; c.beginPath(); c.moveTo(36, 88); c.quadraticCurveTo(48, 82, 60, 88); c.lineTo(56, 80); c.lineTo(40, 80); c.closePath(); c.fill();
  },
  legend(c) {
    shadow(c, 34);
    c.strokeStyle = 'rgba(255,210,74,.8)'; c.lineWidth = 4; for (let k = 0; k < 8; k++) { const a = k * TAU / 8; c.beginPath(); c.moveTo(60 + Math.cos(a) * 38, 62 + Math.sin(a) * 38); c.lineTo(60 + Math.cos(a) * 52, 62 + Math.sin(a) * 52); c.stroke(); }
    c.fillStyle = '#fff4dc'; ell(c, 60, 66, 26, 34); c.fill(); c.fillStyle = 'rgba(230,190,120,.5)'; ell(c, 68, 72, 14, 22); c.fill();
    c.strokeStyle = '#c99a5a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(36, 56); c.lineTo(46, 50); c.lineTo(54, 58); c.lineTo(64, 48); c.lineTo(74, 56); c.lineTo(84, 50); c.stroke();
    star(c, 96, 28, 8, 3.5, '#fff'); c.fillStyle = '#ffe680'; c.fill(); star(c, 24, 30, 6, 2.6, '#fff'); c.fillStyle = '#ffe680'; c.fill();
  },
  capital(c) {
    shadow(c, 50);
    c.fillStyle = '#bdb6aa'; c.fillRect(12, 88, 96, 18); c.fillStyle = '#3d4652'; rr(c, 48, 92, 24, 14, 10); c.fill();
    c.fillStyle = '#b8402e'; for (const x of [24, 42, 72, 90]) c.fillRect(x, 68, 6, 20); c.fillStyle = '#f4efe4'; c.fillRect(30, 70, 12, 18); c.fillRect(78, 70, 12, 18);
    gjBand(c, 18, 102, 62, 7); gjRoof(c, 60, 64, 112, 30);
    c.strokeStyle = '#5b3a24'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(60, 26); c.lineTo(60, 4); c.stroke();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 4); c.lineTo(82, 10); c.lineTo(60, 18); c.closePath(); c.fill();
  },
  buildup(c) {
    shadow(c, 44);
    c.fillStyle = '#c8c1b5'; rr(c, 22, 82, 76, 22, 3); c.fill(); c.fillStyle = '#d2cbbf'; rr(c, 30, 62, 60, 20, 3); c.fill();
    c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(70, 82, 28, 22); c.fillRect(70, 62, 20, 20);
    c.fillStyle = '#ddd6ca'; rr(c, 38, 22, 44, 18, 3); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 58); c.lineTo(60, 44); c.stroke();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(50, 48); c.lineTo(60, 40); c.lineTo(70, 48); c.closePath(); c.fill(); c.lineCap = 'butt';
    c.fillStyle = '#f6d0b5'; circ(c, 32, 30, 8); c.fill(); circ(c, 88, 30, 8); c.fill();
  },
  stargaze(c) {
    c.fillStyle = '#2b3a6b'; circ(c, 60, 56, 50); c.fill();
    for (const [x, y, r] of [[30, 30, 5], [82, 24, 6], [96, 50, 4], [44, 18, 3], [22, 58, 3]]) { star(c, x, y, r, r * .45, '#fff'); c.fillStyle = '#ffe680'; c.fill(); }
    gjCheom(c, 60, 112, .56);
  },
  festival(c) {
    shadow(c, 46);
    c.strokeStyle = '#7a4b2e'; c.lineWidth = 2; c.beginPath(); c.moveTo(6, 30); c.quadraticCurveTo(60, 58, 114, 30); c.stroke();
    for (const [x, col] of [[22, '#ff8fb0'], [46, '#ffd24a'], [74, '#ff9f43'], [98, '#ff8fb0']]) { const y = 30 + Math.sin((x - 6) / 108 * Math.PI) * 13; gjLantern(c, x, y + 14, 10, col); }
    for (const [x, y, col] of [[30, 84, '#3f8ee0'], [52, 98, '#e5484d'], [76, 88, '#2bb35a'], [94, 100, '#b38cf0'], [16, 102, '#ffd24a']]) { c.fillStyle = col; c.save(); c.translate(x, y); c.rotate(x); c.fillRect(-4, -2, 8, 4); c.restore(); }
  },
  stageshow(c) {
    shadow(c, 50);
    c.fillStyle = '#8a5a3a'; rr(c, 8, 86, 104, 18, 3); c.fill(); c.fillStyle = '#c0392b'; c.fillRect(8, 98, 104, 6);
    c.fillStyle = '#b8402e'; c.fillRect(8, 14, 18, 74); c.fillRect(94, 14, 18, 74); c.fillStyle = '#e5484d'; c.fillRect(8, 8, 104, 12);
    c.fillStyle = 'rgba(255,240,170,.35)'; c.beginPath(); c.moveTo(56, 8); c.lineTo(36, 86); c.lineTo(84, 86); c.lineTo(64, 8); c.closePath(); c.fill();
    c.fillStyle = '#2f6fb0'; c.beginPath(); c.moveTo(48, 86); c.lineTo(72, 86); c.lineTo(66, 60); c.lineTo(54, 60); c.closePath(); c.fill();
    c.fillStyle = '#f6d0b5'; circ(c, 60, 52, 8); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 50, 8, Math.PI, 0); c.fill();
    c.fillStyle = '#ff8fb0'; c.beginPath(); c.moveTo(48, 64); c.arc(48, 64, 14, Math.PI * 1.05, Math.PI * 1.55); c.closePath(); c.fill(); c.beginPath(); c.moveTo(72, 64); c.arc(72, 64, 14, -Math.PI * .55, -Math.PI * .05); c.closePath(); c.fill();
  },
  opened(c) {
    shadow(c, 46);
    c.fillStyle = 'rgba(255,230,140,.6)'; c.fillRect(38, 26, 44, 76);
    c.strokeStyle = 'rgba(255,210,74,.9)'; c.lineWidth = 3; for (const a of [-.5, -.2, .2, .5]) { c.beginPath(); c.moveTo(60, 60); c.lineTo(60 + Math.sin(a) * 30, 60 - Math.cos(a) * 30); c.stroke(); }
    c.fillStyle = '#b8402e'; c.beginPath(); c.moveTo(38, 26); c.lineTo(14, 18); c.lineTo(14, 108); c.lineTo(38, 102); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(82, 26); c.lineTo(106, 18); c.lineTo(106, 108); c.lineTo(82, 102); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 32, 64, 3); c.fill(); circ(c, 88, 64, 3); c.fill();
    c.fillStyle = '#3d4652'; c.fillRect(30, 16, 60, 10);
  },
  lotuslamp(c) {
    shadow(c, 32);
    c.strokeStyle = '#7a4b2e'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 4); c.lineTo(60, 26); c.stroke();
    gjLantern(c, 60, 56, 30, '#ff8fb0');
  },
  soldout(c) {
    shadow(c, 46);
    c.save(); c.translate(56, 54); c.rotate(-.1);
    c.fillStyle = '#bfe6f5'; rr(c, -44, -26, 88, 52, 8); c.fill(); c.fillStyle = '#fff'; circ(c, -44, 0, 8); c.fill(); circ(c, 44, 0, 8); c.fill();
    ktext(c, '공연', -6, -8, 16, '#2f5d9e'); lines(c, -26, 6, 40, 2, 8, '#8ab0cc');
    c.restore();
    c.save(); c.translate(76, 80); c.rotate(-.35);
    c.strokeStyle = '#e5484d'; c.lineWidth = 4; rr(c, -30, -16, 60, 32, 6); c.stroke(); ktext(c, '매진', 0, 1, 20, '#e5484d');
    c.restore();
  },
  fireworks(c) {
    c.fillStyle = '#1f2a4f'; rr(c, 8, 8, 104, 104, 18); c.fill();
    const burst = (x, y, r, col) => { c.strokeStyle = col; c.lineWidth = 2.6; c.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = k * TAU / 12; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .35, y + Math.sin(a) * r * .35); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.stroke(); } c.fillStyle = '#fff'; circ(c, x, y, 3); c.fill(); c.lineCap = 'butt'; };
    burst(42, 42, 26, '#ff8fb0'); burst(82, 56, 22, '#ffd24a'); burst(56, 86, 16, '#5ad1c8');
  },
  eventarea(c) {
    shadow(c, 50);
    c.fillStyle = '#e3d2b0'; ell(c, 60, 96, 52, 14); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(16, 92); c.lineTo(40, 58); c.lineTo(64, 92); c.closePath(); c.fill(); c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(40, 58); c.lineTo(52, 92); c.lineTo(64, 92); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(58, 92); c.lineTo(82, 52); c.lineTo(106, 92); c.closePath(); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(82, 52); c.lineTo(94, 92); c.lineTo(106, 92); c.closePath(); c.fill();
    c.strokeStyle = '#7a4b2e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(6, 28); c.quadraticCurveTo(60, 46, 114, 28); c.stroke();
    for (let k = 0; k < 7; k++) { const x = 14 + k * 15, y = 30 + Math.sin(k / 6 * Math.PI) * 9; c.fillStyle = ['#e5484d', '#ffd24a', '#2bb35a', '#3f8ee0'][k % 4]; c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x + 5, y); c.lineTo(x, y + 10); c.closePath(); c.fill(); }
  },
  volunteer(c) {
    shadow(c, 40);
    suitPerson(c, 60, 106, 1.4, '#ff9f43', null, '#231c1c', '#f0c8ab');
    c.fillStyle = '#fff'; circ(c, 70, 70, 9); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(70, 76); c.bezierCurveTo(60, 68, 64, 62, 70, 67); c.bezierCurveTo(76, 62, 80, 68, 70, 76); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(60, 33, 17.5, Math.PI, 0); c.fill(); c.fillRect(58, 29, 26, 5);
  },
  crowd(c) {
    shadow(c, 52);
    const head = (x, y, s, hair, top) => { c.fillStyle = top; rr(c, x - 12 * s, y, 24 * s, 30 * s, 9 * s); c.fill(); c.fillStyle = '#f3cbb0'; circ(c, x, y - 4 * s, 10 * s); c.fill(); c.fillStyle = hair; c.beginPath(); c.arc(x, y - 6 * s, 10.5 * s, Math.PI, 0); c.fill(); };
    head(30, 44, .9, '#2b2020', '#3f8ee0'); head(60, 38, .9, '#4a2f2a', '#e5484d'); head(90, 44, .9, '#231c1c', '#2bb35a');
    head(18, 72, 1, '#3a2420', '#ffd24a'); head(46, 68, 1, '#1f1a1d', '#b38cf0'); head(76, 70, 1, '#2b2128', '#ff9f43'); head(104, 74, 1, '#4a2e24', '#5ad1c8');
  },
  souvenir(c) {
    shadow(c, 46);
    c.fillStyle = '#ffd24a'; rr(c, 12, 62, 46, 40, 4); c.fill(); c.fillStyle = '#c99a1a'; c.fillRect(12, 62, 46, 8); ktext(c, '경주빵', 35, 86, 12, '#7a4b2e');
    c.fillStyle = '#6e8f74'; c.beginPath(); c.moveTo(74, 46); c.quadraticCurveTo(70, 90, 64, 100); c.lineTo(104, 100); c.quadraticCurveTo(98, 90, 94, 46); c.closePath(); c.fill();
    c.fillStyle = '#56755b'; c.fillRect(66, 92, 36, 4); c.fillStyle = '#8fb39a'; c.fillRect(72, 58, 24, 3); c.fillStyle = '#56755b'; rr(c, 78, 36, 12, 12, 4); c.fill();
    c.fillStyle = '#ff8fb0'; rr(c, 30, 20, 30, 36, 4); c.fill(); c.strokeStyle = '#c0392b'; c.lineWidth = 2; c.beginPath(); c.arc(45, 22, 8, Math.PI, 0); c.stroke();
  },
  teacup(c) {
    shadow(c, 42);
    c.fillStyle = '#7fb5a3'; ell(c, 60, 98, 42, 10); c.fill();
    c.fillStyle = '#9fd0bd'; c.beginPath(); c.moveTo(26, 56); c.quadraticCurveTo(30, 96, 60, 96); c.quadraticCurveTo(90, 96, 94, 56); c.closePath(); c.fill();
    c.fillStyle = '#c8ebdd'; ell(c, 60, 56, 34, 9); c.fill(); c.fillStyle = '#c99a5a'; ell(c, 60, 57, 28, 6); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(36, 66); c.quadraticCurveTo(40, 84, 52, 90); c.stroke();
    c.strokeStyle = 'rgba(150,150,150,.6)'; c.lineWidth = 2.4; for (const x of [48, 62, 76]) { c.beginPath(); c.moveTo(x, 44); c.quadraticCurveTo(x - 6, 34, x, 26); c.quadraticCurveTo(x + 6, 18, x, 10); c.stroke(); }
  },
  scratch(c) {
    shadow(c, 42);
    c.fillStyle = '#9fd0bd'; c.beginPath(); c.moveTo(16, 40); c.quadraticCurveTo(20, 96, 56, 96); c.quadraticCurveTo(92, 96, 96, 40); c.closePath(); c.fill();
    c.fillStyle = '#c8ebdd'; ell(c, 56, 40, 40, 10); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(40, 58); c.lineTo(48, 64); c.lineTo(44, 70); c.lineTo(54, 76); c.stroke();
    c.strokeStyle = '#3d4652'; c.lineWidth = 6; circ(c, 52, 68, 18); c.stroke(); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(66, 82); c.lineTo(88, 104); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = 'rgba(255,255,255,.3)'; circ(c, 52, 68, 15); c.fill();
  },
  defect(c) {
    shadow(c, 42);
    c.fillStyle = '#d9b46a'; c.fillRect(20, 46, 70, 56); c.fillStyle = '#c49a4e'; c.beginPath(); c.moveTo(20, 46); c.lineTo(36, 30); c.lineTo(106, 30); c.lineTo(90, 46); c.closePath(); c.fill();
    c.fillStyle = '#b3893f'; c.beginPath(); c.moveTo(90, 46); c.lineTo(106, 30); c.lineTo(106, 86); c.lineTo(90, 102); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(55, 54); c.lineTo(78, 94); c.lineTo(32, 94); c.closePath(); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.stroke();
    c.fillStyle = '#2b2f38'; c.fillRect(53, 66, 4, 14); circ(c, 55, 86, 2.4); c.fill();
  },
  cracked(c) {
    shadow(c, 42);
    c.fillStyle = '#9fd0bd'; c.beginPath(); c.moveTo(18, 36); c.quadraticCurveTo(22, 90, 52, 92); c.lineTo(56, 70); c.lineTo(48, 56); c.lineTo(58, 36); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(64, 38); c.lineTo(56, 54); c.lineTo(64, 70); c.lineTo(60, 92); c.quadraticCurveTo(90, 90, 96, 38); c.closePath(); c.fill();
    c.fillStyle = '#c8ebdd'; ell(c, 38, 37, 20, 6); c.fill(); ell(c, 80, 39, 16, 5); c.fill();
    c.fillStyle = '#9fd0bd'; c.beginPath(); c.moveTo(20, 104); c.lineTo(30, 98); c.lineTo(34, 106); c.closePath(); c.fill(); c.beginPath(); c.moveTo(80, 104); c.lineTo(92, 100); c.lineTo(88, 108); c.closePath(); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; for (const [x, y, a] of [[60, 18, -.6], [70, 22, .4]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(a) * 10, y - 10); c.stroke(); }
  },
  swapitem(c) {
    shadow(c, 46);
    c.fillStyle = '#9fd0bd'; c.beginPath(); c.moveTo(12, 44); c.quadraticCurveTo(14, 70, 32, 70); c.quadraticCurveTo(50, 70, 52, 44); c.closePath(); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 2; c.beginPath(); c.moveTo(26, 50); c.lineTo(32, 56); c.lineTo(28, 62); c.stroke();
    c.fillStyle = '#9fd0bd'; c.beginPath(); c.moveTo(68, 60); c.quadraticCurveTo(70, 86, 88, 86); c.quadraticCurveTo(106, 86, 108, 60); c.closePath(); c.fill();
    star(c, 102, 54, 7, 3, '#fff'); c.fillStyle = '#ffe680'; c.fill();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.arc(60, 64, 34, -2.6, -1.0); c.stroke(); c.beginPath(); c.arc(60, 64, 34, .5, 2.1); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(78, 28); c.lineTo(88, 38); c.lineTo(74, 40); c.closePath(); c.fill(); c.beginPath(); c.moveTo(42, 100); c.lineTo(32, 90); c.lineTo(46, 88); c.closePath(); c.fill(); c.lineCap = 'butt';
  },
  receipt(c) {
    shadow(c, 36);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(30, 10); c.lineTo(90, 10); c.lineTo(90, 100);
    for (let x = 90; x > 30; x -= 10) { c.lineTo(x - 5, 106); c.lineTo(x - 10, 100); }
    c.closePath(); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 1.5; c.stroke();
    ktext(c, '영수증', 60, 24, 14, '#2b2f38'); lines(c, 38, 40, 44, 4, 10); c.fillStyle = '#2b2f38'; c.fillRect(38, 82, 44, 2); ktext(c, '₩12,000', 60, 92, 12, '#e5484d');
  },
  refund(c) {
    shadow(c, 46);
    c.fillStyle = '#8a5a3a'; rr(c, 14, 54, 58, 46, 8); c.fill(); c.fillStyle = '#a8784e'; rr(c, 14, 54, 58, 14, 6); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 62, 76, 5); c.fill();
    c.fillStyle = '#8fd19e'; rr(c, 56, 18, 52, 30, 4); c.fill(); c.fillStyle = '#5aa86a'; circ(c, 82, 33, 9); c.fill(); ktext(c, '₩', 82, 34, 12, '#fff');
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, 54); c.quadraticCurveTo(84, 76, 64, 86); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(58, 78); c.lineTo(68, 94); c.lineTo(54, 92); c.closePath(); c.fill();
  },
  giftwrap(c) {
    shadow(c, 42);
    c.fillStyle = '#e5484d'; rr(c, 22, 50, 76, 52, 4); c.fill(); c.fillStyle = '#c0392b'; rr(c, 18, 40, 84, 16, 4); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(54, 40, 12, 62); c.fillRect(18, 44, 84, 8);
    c.beginPath(); c.moveTo(60, 40); c.bezierCurveTo(36, 14, 30, 40, 60, 40); c.fill(); c.beginPath(); c.moveTo(60, 40); c.bezierCurveTo(84, 14, 90, 40, 60, 40); c.fill();
    c.fillStyle = '#f2b705'; circ(c, 60, 40, 5); c.fill();
  }
});

// ───── vật thể trên bản đồ ─────
Object.assign(ART, {
  bulguksa(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 6, 4, 250, 18); c.fill();
    // nền đá: đá tự nhiên phía dưới, khung đá đẽo phía trên
    c.fillStyle = '#b3a998'; c.fillRect(-232, -124, 464, 124);
    const r = rng(13);
    for (let yy = -6; yy > -62; yy -= 11) for (let xx = -228 + r() * 8; xx < 228; xx += 14 + r() * 10) { ell(c, xx + 6, yy, 7 + r() * 5, 5 + r() * 2); fillWith(c, ['#bdb3a2', '#c9bfad', '#a89e8d', '#b7ad9b'][Math.floor(r() * 4)]); }
    c.fillStyle = '#d2c9b8'; c.fillRect(-232, -68, 464, 8); c.fillRect(-232, -128, 464, 8);
    for (let x = -228; x < 232; x += 38) { c.fillStyle = '#c8bfae'; c.fillRect(x, -120, 7, 52); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(x + 5, -120, 2, 52); }
    for (let x = -210; x < 230; x += 38) for (let yy = -114; yy < -72; yy += 14) { c.fillStyle = (x + yy) % 3 ? '#bfb5a3' : '#c6bca9'; c.fillRect(x + 9, yy, 26, 12); }
    // cầu thang Cheongungyo và Baegungyo (bên trái), Yeonhwagyo (bên phải)
    const stair = (x0, x1, y0, y1, step) => {
      c.fillStyle = '#d8d0c0'; c.fillRect(x0, y1, x1 - x0, y0 - y1);
      c.strokeStyle = 'rgba(90,80,70,.4)'; c.lineWidth = 1; for (let yy = y0 - step; yy > y1; yy -= step) { c.beginPath(); c.moveTo(x0, yy); c.lineTo(x1, yy); c.stroke(); }
      c.fillStyle = '#bdb3a2'; c.fillRect(x0 - 6, y1 - 4, 6, y0 - y1 + 4); c.fillRect(x1, y1 - 4, 6, y0 - y1 + 4);
      c.fillStyle = '#d2c9b8'; for (let yy = y1; yy < y0; yy += 12) { c.fillRect(x0 - 7, yy, 8, 3); c.fillRect(x1 - 1, yy, 8, 3); }
    };
    stair(-150, -66, 0, -64, 6); stair(-144, -72, -64, -128, 6);
    c.fillStyle = '#3a3226'; c.beginPath(); c.moveTo(-126, 0); c.lineTo(-126, -16); c.quadraticCurveTo(-108, -36, -90, -16); c.lineTo(-90, 0); c.closePath(); c.fill();
    stair(84, 140, 0, -64, 7); stair(88, 136, -64, -128, 7);
    // hành lang dài và cổng Jahamun
    c.fillStyle = '#f4efe4'; c.fillRect(-228, -164, 456, 36);
    c.fillStyle = '#b8402e'; for (let x = -226; x < 230; x += 32) c.fillRect(x, -168, 5, 40);
    c.fillStyle = '#e9dcc4'; for (let x = -220; x < 220; x += 32) { c.fillRect(x + 6, -156, 18, 14); c.strokeStyle = '#9a6a45'; c.lineWidth = 1; c.strokeRect(x + 6, -156, 18, 14); }
    gjBand(c, -234, 234, -176, 8); gjRoof(c, 0, -172, 486, 30, '#4b5663');
    c.fillStyle = '#f4efe4'; c.fillRect(-78, -228, 156, 64);
    c.fillStyle = '#b8402e'; for (const x of [-80, -42, 37, 75]) c.fillRect(x, -232, 7, 68);
    c.fillStyle = '#efe0c2'; c.fillRect(-34, -222, 68, 58); c.strokeStyle = '#9a6a45'; c.lineWidth = 1.4; c.strokeRect(-34, -222, 68, 58);
    for (let yy = -212; yy < -166; yy += 8) { c.beginPath(); c.moveTo(-34, yy); c.lineTo(34, yy); c.stroke(); } c.beginPath(); c.moveTo(0, -222); c.lineTo(0, -164); c.stroke();
    gjBand(c, -96, 96, -244, 12); gjRoof(c, 0, -238, 236, 58, '#3d4652');
    c.fillStyle = '#2b3a40'; rr(c, -22, -262, 44, 18, 3); c.fill(); c.fillStyle = '#ffd24a'; c.font = `bold 12px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('紫霞門', 0, -253);
    // đèn đá hai bên
    for (const x of [-196, 196]) { c.fillStyle = '#c8c1b5'; c.fillRect(x - 4, -24, 8, 24); c.fillRect(x - 10, -34, 20, 10); c.fillStyle = '#ffd88a'; c.fillRect(x - 5, -32, 10, 6); c.fillStyle = '#b3ac9f'; c.beginPath(); c.moveTo(x - 14, -34); c.lineTo(x + 14, -34); c.lineTo(x, -44); c.closePath(); c.fill(); }
  },
  seokgatap(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 4, 2, 40, 9); c.fill();
    gjPagoda(c, 0, 0, 1.1);
  },
  cheomseongdae(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 4, 2, 48, 10); c.fill();
    gjCheom(c, 0, 0, 1);
  },
  tombMound(c, o) { gjMound(c, 0, 0, o.w, o.h); c.strokeStyle = 'rgba(70,120,50,.35)'; c.lineWidth = 1.2; const r = rng(o.w); for (let i = 0; i < o.w / 3; i++) { const a = Math.PI + r() * Math.PI, d = Math.sqrt(r()) * .95, x = Math.cos(a) * o.w / 2 * d, y = Math.sin(a) * o.h * d; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.stroke(); } },
  palacePavilion(c) {
    c.fillStyle = 'rgba(30,50,60,.2)'; ell(c, 6, 4, 130, 12); c.fill();
    c.fillStyle = '#b9b2a6'; c.fillRect(-122, -26, 244, 26); c.strokeStyle = 'rgba(90,80,70,.35)'; c.lineWidth = 1;
    for (let x = -110; x < 122; x += 24) { c.beginPath(); c.moveTo(x, -26); c.lineTo(x, 0); c.stroke(); } c.beginPath(); c.moveTo(-122, -13); c.lineTo(122, -13); c.stroke();
    c.fillStyle = '#cfc8bb'; c.fillRect(-126, -30, 252, 5);
    c.fillStyle = '#7a4b2e'; c.fillRect(-112, -48, 224, 4); for (let x = -110; x < 112; x += 10) c.fillRect(x, -48, 2.4, 18);
    c.fillStyle = '#b8402e'; for (const x of [-104, -52, 0, 52, 104]) c.fillRect(x - 4, -108, 8, 78);
    gjBand(c, -116, 116, -118, 12);
    gjRoof(c, 0, -112, 290, 62, '#3d4652');
    for (const x of [-118, 118]) { c.strokeStyle = '#7a4b2e'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, -116); c.lineTo(x, -100); c.stroke(); c.fillStyle = '#ffd88a'; rr(c, x - 6, -100, 12, 16, 5); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(x - 6, -100, 12, 3); c.fillRect(x - 6, -87, 12, 3); }
  },
  bellPavilion(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 6, 4, 92, 12); c.fill();
    c.fillStyle = '#b9b2a6'; c.fillRect(-82, -16, 164, 16); c.fillStyle = '#cfc8bb'; c.fillRect(-86, -20, 172, 5);
    c.fillStyle = '#b8402e'; for (const x of [-70, 70]) c.fillRect(x - 5, -128, 10, 110);
    c.fillStyle = '#7a4b2e'; c.fillRect(-70, -128, 140, 7);
    c.fillStyle = '#3a3226'; c.fillRect(-3, -122, 6, 10);
    const g = c.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, '#86a88c'); g.addColorStop(.45, '#6e8f74'); g.addColorStop(1, '#4b6a52');
    c.fillStyle = g; c.beginPath(); c.moveTo(-20, -112); c.quadraticCurveTo(-28, -60, -32, -34); c.lineTo(32, -34); c.quadraticCurveTo(28, -60, 20, -112); c.closePath(); c.fill();
    c.fillStyle = '#56755b'; c.fillRect(-28, -46, 56, 4); c.fillRect(-21, -104, 42, 4); c.fillRect(-33, -36, 66, 4);
    c.fillStyle = '#8fb39a'; for (const x of [-14, 6]) { c.fillRect(x, -96, 8, 8); } c.fillStyle = '#9cc3a6'; circ(c, 0, -62, 6); c.fill();
    c.strokeStyle = '#c9b48a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(46, -121); c.lineTo(46, -82); c.moveTo(66, -121); c.lineTo(66, -82); c.stroke();
    c.fillStyle = '#8a5a3a'; rr(c, 36, -84, 40, 9, 4); c.fill();
    gjBand(c, -84, 84, -140, 10); gjRoof(c, 0, -136, 210, 56, '#3d4652');
  },
  festStage(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 6, 4, 140, 12); c.fill();
    c.fillStyle = '#5b3a24'; c.fillRect(-126, -170, 8, 140); c.fillRect(118, -170, 8, 140);
    c.fillStyle = '#2b3a6b'; c.fillRect(-118, -162, 236, 124); c.strokeStyle = '#e2b13a'; c.lineWidth = 4; c.strokeRect(-112, -156, 224, 112);
    c.fillStyle = '#f5e6b8'; circ(c, 70, -126, 18); c.fill(); c.fillStyle = 'rgba(43,58,107,.35)'; circ(c, 78, -130, 14); c.fill();
    c.fillStyle = '#ffd24a'; c.font = `30px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('신라문화제', -14, -96);
    c.fillStyle = '#8fb39a'; for (const x of [-96, -60, 60, 96]) { c.beginPath(); c.moveTo(x - 14, -46); c.quadraticCurveTo(x, -66, x + 14, -46); c.closePath(); c.fill(); }
    for (let k = 0; k < 6; k++) gjLantern(c, -110 + k * 44, -170, 8, ['#ff8fb0', '#ffd24a', '#ff9f43'][k % 3]);
    c.fillStyle = '#8a5a3a'; c.fillRect(-134, -36, 268, 14); c.fillStyle = '#c0392b'; c.fillRect(-134, -22, 268, 22);
    c.fillStyle = 'rgba(255,255,255,.18)'; for (let x = -130; x < 134; x += 18) c.fillRect(x, -22, 2, 22);
    for (const x of [-118, 106]) { c.fillStyle = '#2b2f38'; rr(c, x, -66, 16, 30, 3); c.fill(); c.fillStyle = '#5d6b7a'; circ(c, x + 8, -56, 5); c.fill(); circ(c, x + 8, -43, 3); c.fill(); }
  },
  infoBooth(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 4, 3, 66, 9); c.fill();
    c.fillStyle = '#cfd6de'; c.fillRect(-58, -96, 4, 96); c.fillRect(54, -96, 4, 96);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-66, -92); c.lineTo(0, -122); c.lineTo(66, -92); c.closePath(); c.fill();
    for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#ff9f43' : '#fff'; c.beginPath(); c.moveTo(-66 + k * 22, -92); c.lineTo(0, -122); c.lineTo(-44 + k * 22, -92); c.closePath(); c.fill(); }
    c.fillStyle = '#ff9f43'; for (let x = -66; x < 66; x += 22) { c.beginPath(); c.arc(x + 11, -92, 11, 0, Math.PI); c.fill(); }
    c.fillStyle = '#efe6d6'; c.fillRect(-56, -40, 112, 40); c.fillStyle = '#ff9f43'; c.fillRect(-56, -40, 112, 22);
    c.fillStyle = '#fff'; c.font = `17px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('축제 안내', 0, -29);
    c.fillStyle = '#fff'; c.fillRect(-46, -46, 18, 6); c.fillStyle = '#ffd9e6'; c.fillRect(-24, -46, 18, 6); c.fillStyle = '#bfe6f5'; c.fillRect(26, -46, 18, 6);
  },
  souvenirTable(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 3, 2, 50, 7); c.fill();
    c.fillStyle = '#6b4a2e'; c.fillRect(-44, -24, 6, 24); c.fillRect(38, -24, 6, 24);
    c.fillStyle = '#a8784e'; rr(c, -50, -30, 100, 8, 2); c.fill(); c.fillStyle = '#f2ede2'; c.fillRect(-48, -24, 96, 10);
    c.fillStyle = '#8fc4b0'; c.beginPath(); c.moveTo(-40, -30); c.quadraticCurveTo(-46, -46, -36, -56); c.lineTo(-28, -56); c.quadraticCurveTo(-18, -46, -24, -30); c.closePath(); c.fill(); c.fillStyle = '#6fa894'; c.fillRect(-35, -60, 6, 5);
    c.fillStyle = '#ffd24a'; rr(c, -16, -44, 26, 14, 2); c.fill(); c.fillStyle = '#c99a1a'; c.fillRect(-16, -44, 26, 4);
    c.fillStyle = '#6e8f74'; c.beginPath(); c.moveTo(20, -50); c.quadraticCurveTo(18, -36, 14, -30); c.lineTo(34, -30); c.quadraticCurveTo(30, -36, 28, -50); c.closePath(); c.fill(); c.fillRect(22, -54, 4, 4);
    c.fillStyle = '#9fd0bd'; for (const x of [40, 46]) { c.beginPath(); c.moveTo(x - 4, -36); c.lineTo(x + 4, -36); c.lineTo(x + 3, -30); c.lineTo(x - 3, -30); c.closePath(); c.fill(); }
  },
  tortoise(c, t, moving) {
    c.scale(1.35, 1.35);
    const w = moving ? Math.sin(t * 8) * 2 : 0, bob = moving ? Math.abs(Math.sin(t * 8)) * .6 : 0;
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 1, 16, 4); c.fill();
    c.fillStyle = '#8fa86a'; for (const [x, s] of [[-9, 1], [9, -1]]) { rr(c, x - 3 + w * s, -4, 6, 6, 2); c.fill(); }
    c.fillStyle = '#8fa86a'; ell(c, 16, -7 - bob + Math.sin(t * 1.5) * .6, 5, 4); c.fill(); c.fillStyle = '#2b2f38'; circ(c, 18, -8 - bob, 1); c.fill();
    c.beginPath(); c.moveTo(-14, -4); c.lineTo(-19, -3); c.lineTo(-14, -2); c.fill();
    c.fillStyle = '#5f7a3a'; c.beginPath(); c.ellipse(0, -5 - bob, 14, 10, 0, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = '#7a944a'; for (const [x, y] of [[-6, -9], [5, -9], [0, -13], [-10, -6], [10, -6]]) { c.beginPath(); for (let k = 0; k < 6; k++) { const a = k * TAU / 6; c.lineTo(x + Math.cos(a) * 3.2, y - bob + Math.sin(a) * 2.6); } c.closePath(); c.fill(); }
    c.fillStyle = '#c9b77a'; c.fillRect(-14, -5 - bob, 28, 2);
  }
});

// dây đèn lồng hoa sen giăng giữa hai cột, khẽ đung đưa
function gjLanternString(c, x0, y0, x1, y1, t, seed) {
  const sag = 26, n = Math.round((x1 - x0) / 34);
  c.strokeStyle = '#7a4b2e'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); c.stroke();
  for (let k = 1; k < n; k++) {
    const u = k / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + sag * 4 * u * (1 - u), sw = Math.sin(t * 1.8 + k + seed) * 1.6;
    c.strokeStyle = '#c9b48a'; c.lineWidth = .8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + sw, y + 7); c.stroke();
    gjLantern(c, x + sw, y + 14, 7, ['#ff8fb0', '#ffd24a', '#ff9f43', '#ffb3c6'][(k + seed) % 4]);
  }
}
