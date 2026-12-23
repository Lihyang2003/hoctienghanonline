// Hình vẽ cho Vùng 14 (Vịnh sinh thái Suncheon): chị Nari cầm kẹp nhặt rác, anh Taeho ở trạm khí tượng, ông Ryu đeo ống nhòm, bà Oh đội nón làm ruộng; bảo tàng sinh thái, khu vứt rác phân loại, trạm khí tượng có máy đo gió, đài quan sát, chòi xem chim, chòi canh ruộng, bó lúa, lau sậy, sếu đen, cua và cá thòi lòi trên bãi bùn
Object.assign(LOOK, {
  nari: { skin: '#f6d0b5', hair: '#3a2420', style: 'pony', top: '#2f8a5a', bot: '#3a3f4b', vest: '#c8f06a', cap: '#2f6b4f', tongs: true },
  taehow: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#3f6fb0', bot: '#2b2f38', lanyard: '#ffd24a', glasses: true },
  ryubird: { skin: '#ecc3a3', hair: '#bdb6ae', style: 'short', top: '#8a7a52', bot: '#5a5040', vest: '#6b5a3a', sunhat: '#c9b48a', bino: true },
  ohfarm: { skin: '#e8bd9c', hair: '#d2cdc8', style: 'bun', top: '#f2b3c6', bot: '#5a6a8a', apron: '#7a9a6a', sunhat: '#e8d8a0', sickle: true },
  hanjang: { skin: '#f3cbb0', hair: '#9a948e', style: 'bob', top: '#2f6b4f', bot: '#3a3f4b', lanyard: '#3f8ee0', glasses: true },
  sc1: { skin: '#f8d5bd', hair: '#2b2128', style: 'long', top: '#ff9f43', bot: '#3a3f4b', pack: '#3f8ee0', sunhat: '#ffffff' },
  sc2: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#5ad1c8', bot: '#2f3a55', pack: '#e5484d', cap: '#2b2f38' },
  sc3: { skin: '#f9d8c2', hair: '#4a2f2a', style: 'bob', top: '#b38cf0', bot: '#3a3f4b', phone: true },
  sc4: { skin: '#eec5a8', hair: '#8a837c', style: 'short', top: '#c99a5a', bot: '#5a5040', bino: true, sunhat: '#9a8a60' },
  sc5: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#ffd24a', bot: '#2f6b4f', bino: true }
});

// sếu đen đứng (nhìn nghiêng, quay phải), gốc ở chân
function scCrane(c, x, y, s, t = 0, step = 0, peck = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#2b2f38'; c.lineWidth = 1.6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-3 + step * 2, 0); c.lineTo(-2, -22); c.moveTo(3 - step * 2, 0); c.lineTo(1, -22); c.stroke();
  c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(-14, -32); c.quadraticCurveTo(-24, -26, -20, -18); c.quadraticCurveTo(-14, -22, -8, -26); c.closePath(); c.fill();
  c.fillStyle = '#4f5660'; ell(c, -2, -30, 14, 9); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; ell(c, -4, -34, 9, 3); c.fill();
  const hx = 11 + peck * 4, hy = -54 + peck * 22;
  c.strokeStyle = '#f4f6f8'; c.lineWidth = 4.2; c.beginPath(); c.moveTo(6, -34); c.quadraticCurveTo(12, -44 + peck * 10, hx - 1, hy + 3); c.stroke();
  c.fillStyle = '#f4f6f8'; circ(c, hx, hy, 4); c.fill();
  c.fillStyle = '#2b2f38'; circ(c, hx - 1.2, hy - 2.6, 1.8); c.fill(); c.fillStyle = '#e5484d'; circ(c, hx - .6, hy - 3.6, 1); c.fill();
  c.strokeStyle = '#9a8a60'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(hx + 3, hy); c.lineTo(hx + 10, hy + 1.5 + peck * 2); c.stroke();
  c.fillStyle = '#1f2a3a'; circ(c, hx + 1, hy - .6, .9); c.fill();
  c.lineCap = 'butt'; c.restore();
}
// sếu bay
function scCraneFly(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const f = Math.sin(t * 5);
  c.strokeStyle = '#2b2f38'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-10, 1); c.lineTo(-24, 3); c.stroke();
  c.fillStyle = '#4f5660'; c.beginPath(); c.moveTo(-4, -1); c.lineTo(-10 - f * 2, -16 * f - 2); c.lineTo(6, -2); c.closePath(); c.fill();
  c.fillStyle = '#4f5660'; ell(c, -2, 0, 10, 3.4); c.fill();
  c.strokeStyle = '#f4f6f8'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(6, -1); c.lineTo(16, -3); c.stroke();
  c.fillStyle = '#f4f6f8'; circ(c, 17, -3, 2.4); c.fill(); c.strokeStyle = '#9a8a60'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(19, -3); c.lineTo(24, -2); c.stroke();
  c.fillStyle = '#3d434c'; c.beginPath(); c.moveTo(-2, 1); c.lineTo(-8 - f, 12 * f + 3); c.lineTo(8, 1); c.closePath(); c.fill();
  c.restore();
}
// một bụi lau sậy, khẽ đung đưa theo gió
function scReeds(c, x, y, h, t, seed, n = 9) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const dx = (r() - .5) * 26, hh = h * (.7 + r() * .45), sw = Math.sin(t * 1.4 + seed + i * .7) * hh * .08 + hh * .06;
    const bx = x + dx, tx = bx + sw, ty = y - hh;
    c.strokeStyle = r() < .5 ? '#b89a5a' : '#a3874a'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(bx, y); c.quadraticCurveTo(bx + sw * .3, y - hh * .5, tx, ty); c.stroke();
    c.strokeStyle = 'rgba(120,140,70,.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(bx, y - hh * .25); c.quadraticCurveTo(bx + 6 + sw * .4, y - hh * .45, bx + 10 + sw * .6, y - hh * .38); c.stroke();
    c.fillStyle = i % 3 ? '#e3cf9c' : '#d4bb82'; c.save(); c.translate(tx, ty); c.rotate(sw / hh * 1.4 + .25); ell(c, 0, -5, 3, 8); c.fill(); c.restore();
  }
}
// ống nhòm
function scBino(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#2b2f38'; rr(c, -16, -10, 13, 26, 4); c.fill(); rr(c, 3, -10, 13, 26, 4); c.fill(); c.fillRect(-4, -4, 8, 8);
  c.fillStyle = '#3d4652'; rr(c, -15, 10, 11, 10, 3); c.fill(); rr(c, 4, 10, 11, 10, 3); c.fill();
  c.fillStyle = '#5a7fa6'; ell(c, -9.5, 17, 4, 2.4); c.fill(); ell(c, 9.5, 17, 4, 2.4); c.fill();
  c.restore();
}
// bông lúa chín rủ xuống
function scRice(c, x, y, h, col = '#e2b13a') {
  c.strokeStyle = '#8fae4e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 2, y - h, x + h * .35, y - h * .82); c.stroke();
  c.fillStyle = col; for (let k = 0; k < 6; k++) { const u = k / 6, gx = x + h * .35 + u * h * .18, gy = y - h * .82 + u * h * .42; ell(c, gx + 2, gy, 2.4, 3.6); c.fill(); ell(c, gx - 2.4, gy + 1.5, 2.2, 3.2); c.fill(); }
}

// đồ cầm tay: kẹp nhặt rác và túi, ống nhòm đeo cổ, cái liềm
const _chibiBase11 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase11(c, L, dir, t, walk);
  if (!(L.tongs || L.bino || L.sickle)) return;
  const by = walk ? -Math.abs(Math.sin(t * 10)) * 1.6 : -Math.sin(t * 2.2) * .5, back = dir === 'up';
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.bino && !back) {
    c.strokeStyle = '#2b2f38'; c.lineWidth = .9; c.beginPath(); c.moveTo(-5, by - 28); c.lineTo(-3, by - 21); c.moveTo(5, by - 28); c.lineTo(3, by - 21); c.stroke();
    c.fillStyle = '#2b2f38'; rr(c, -4.6, by - 22, 4, 6, 1.5); c.fill(); rr(c, .6, by - 22, 4, 6, 1.5); c.fill(); c.fillStyle = '#5a7fa6'; c.fillRect(-4, by - 17, 3, 1.2); c.fillRect(1.2, by - 17, 3, 1.2);
  }
  if (L.tongs) {
    const sw = Math.sin(t * 2) * 1.5;
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(11, by - 21); c.lineTo(17 + sw, by - 3); c.moveTo(12, by - 21); c.lineTo(19 + sw, by - 4); c.stroke();
    c.fillStyle = '#3f8ee0'; circ(c, 11.5, by - 22, 2); c.fill();
    c.fillStyle = L.skin; circ(c, 11, by - 21, 2.3); c.fill();
    if (!back) { c.fillStyle = 'rgba(220,235,240,.9)'; c.beginPath(); c.moveTo(-15, by - 20); c.lineTo(-9, by - 20); c.lineTo(-8, by - 8); c.quadraticCurveTo(-12, by - 5, -16, by - 8); c.closePath(); c.fill(); c.fillStyle = 'rgba(120,150,170,.6)'; c.fillRect(-14, by - 14, 4, 3); c.fillStyle = L.skin; circ(c, -11, by - 21, 2.2); c.fill(); }
  }
  if (L.sickle) {
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(11, by - 19); c.lineTo(13, by - 30); c.stroke();
    c.strokeStyle = '#c9ced6'; c.lineWidth = 1.8; c.beginPath(); c.arc(18, by - 30, 5.5, Math.PI, Math.PI * 1.9); c.stroke();
    c.fillStyle = L.skin; circ(c, 11, by - 20, 2.3); c.fill();
  }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
Object.assign(ICONS, {
  environment(c) {
    shadow(c, 40);
    c.fillStyle = '#5ab0e8'; circ(c, 60, 62, 38); c.fill();
    c.fillStyle = '#5cb85c'; c.beginPath(); c.moveTo(34, 48); c.quadraticCurveTo(46, 34, 62, 42); c.quadraticCurveTo(60, 56, 48, 60); c.quadraticCurveTo(40, 72, 30, 66); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(66, 70); c.quadraticCurveTo(84, 62, 92, 74); c.quadraticCurveTo(84, 92, 70, 94); c.quadraticCurveTo(64, 84, 66, 70); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.25)'; ell(c, 46, 42, 12, 6); c.fill();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(72, 26); c.quadraticCurveTo(100, 4, 108, 14); c.quadraticCurveTo(104, 40, 72, 26); c.fill();
    c.strokeStyle = '#1f7a42'; c.lineWidth = 2; c.beginPath(); c.moveTo(72, 26); c.quadraticCurveTo(90, 18, 104, 14); c.stroke();
  },
  pollution(c) {
    shadow(c, 50);
    c.fillStyle = '#7a8594'; c.fillRect(14, 60, 70, 40); c.fillStyle = '#5d6b7a'; c.fillRect(60, 22, 14, 40); c.fillRect(30, 36, 12, 26);
    c.fillStyle = '#ffd24a'; for (const x of [20, 36, 52]) c.fillRect(x, 70, 9, 9);
    c.fillStyle = 'rgba(80,80,80,.75)'; for (const [x, y, r] of [[70, 14, 9], [82, 8, 11], [96, 12, 8], [38, 28, 7], [46, 20, 8]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#8a7a52'; c.beginPath(); c.moveTo(0, 100); for (let x = 0; x <= 120; x += 15) c.quadraticCurveTo(x + 7, 94, x + 15, 100); c.lineTo(120, 116); c.lineTo(0, 116); c.closePath(); c.fill();
    c.fillStyle = '#c9ced6'; ell(c, 100, 106, 8, 3.4); c.fill(); c.beginPath(); c.moveTo(108, 106); c.lineTo(114, 101); c.lineTo(114, 111); c.closePath(); c.fill();
  },
  recyclemark(c) {
    shadow(c, 40);
    c.strokeStyle = '#2bb35a'; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round';
    for (let k = 0; k < 3; k++) {
      const a0 = -Math.PI / 2 + k * TAU / 3, a1 = a0 + TAU / 3 - .55;
      c.beginPath(); c.arc(60, 60, 34, a0 + .25, a1); c.stroke();
      const ex = 60 + Math.cos(a1) * 34, ey = 60 + Math.sin(a1) * 34, d = a1 + Math.PI / 2;
      c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(ex + Math.cos(d) * 12, ey + Math.sin(d) * 12); c.lineTo(ex + Math.cos(d - 2.2) * 11, ey + Math.sin(d - 2.2) * 11); c.lineTo(ex + Math.cos(d + 2.2) * 11, ey + Math.sin(d + 2.2) * 11); c.closePath(); c.fill();
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  },
  disposable(c) {
    shadow(c, 40);
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(32, 36); c.lineTo(76, 36); c.lineTo(70, 104); c.lineTo(38, 104); c.closePath(); c.fill();
    c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(35, 60); c.lineTo(73, 60); c.lineTo(71, 76); c.lineTo(37, 76); c.closePath(); c.fill();
    c.fillStyle = '#d8dde3'; rr(c, 28, 28, 52, 10, 4); c.fill();
    c.strokeStyle = '#ff8fb0'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(62, 30); c.lineTo(70, 8); c.lineTo(80, 4); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#bfe6f5'; c.beginPath(); c.moveTo(86, 104); c.lineTo(90, 62); c.lineTo(96, 62); c.lineTo(98, 104); c.closePath(); c.fill(); for (const x of [86, 90, 94]) c.fillRect(x, 50, 3, 14);
  },
  plastic(c) {
    shadow(c, 32);
    c.fillStyle = 'rgba(150,205,235,.85)'; c.beginPath(); c.moveTo(50, 30); c.lineTo(70, 30); c.quadraticCurveTo(86, 42, 84, 60); c.lineTo(84, 100); c.quadraticCurveTo(60, 110, 36, 100); c.lineTo(36, 60); c.quadraticCurveTo(34, 42, 50, 30); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 48, 14, 24, 16, 3); c.fill();
    c.fillStyle = '#fff'; c.fillRect(36, 62, 48, 18); ktext(c, 'PET', 60, 71, 12, '#3f8ee0');
    c.fillStyle = 'rgba(255,255,255,.5)'; rr(c, 42, 44, 5, 50, 3); c.fill();
  },
  plasticbag(c) {
    shadow(c, 40);
    c.strokeStyle = '#d8dde3'; c.lineWidth = 6; c.beginPath(); c.arc(44, 40, 10, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(76, 40, 10, Math.PI, 0); c.stroke();
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(28, 40); c.lineTo(92, 40); c.quadraticCurveTo(100, 80, 90, 104); c.lineTo(30, 104); c.quadraticCurveTo(20, 80, 28, 40); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,170,190,.5)'; c.lineWidth = 1.5; for (const x of [44, 60, 76]) { c.beginPath(); c.moveTo(x, 46); c.quadraticCurveTo(x - 4, 76, x + 2, 100); c.stroke(); }
    ktext(c, '비닐', 60, 76, 16, '#5d6b7a');
  },
  reduce(c) {
    shadow(c, 46);
    for (const [x, h, col] of [[18, 70, '#c9ced6'], [44, 52, '#b3c0cc'], [70, 34, '#8fd19e'], [96, 18, '#2bb35a']]) { c.fillStyle = col; rr(c, x - 10, 104 - h, 20, h, 4); c.fill(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(16, 18); c.quadraticCurveTo(60, 20, 92, 62); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(104, 76); c.lineTo(84, 66); c.lineTo(98, 52); c.closePath(); c.fill();
  },
  protect(c) {
    shadow(c, 46);
    c.fillStyle = '#8a5a3a'; ell(c, 60, 74, 22, 8); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 4; c.beginPath(); c.moveTo(60, 74); c.lineTo(60, 40); c.stroke();
    c.fillStyle = '#5cb85c'; c.beginPath(); c.moveTo(60, 52); c.quadraticCurveTo(36, 44, 38, 28); c.quadraticCurveTo(56, 30, 60, 52); c.fill(); c.beginPath(); c.moveTo(60, 44); c.quadraticCurveTo(84, 36, 84, 20); c.quadraticCurveTo(64, 22, 60, 44); c.fill();
    c.fillStyle = '#f6d0b5'; c.beginPath(); c.moveTo(14, 70); c.quadraticCurveTo(20, 100, 58, 102); c.lineTo(58, 90); c.quadraticCurveTo(34, 88, 30, 66); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(106, 70); c.quadraticCurveTo(100, 100, 62, 102); c.lineTo(62, 90); c.quadraticCurveTo(86, 88, 90, 66); c.closePath(); c.fill();
    c.fillStyle = '#e8bd9c'; for (const x of [20, 100]) { rr(c, x - 6, 58, 12, 16, 5); c.fill(); }
  },
  tumbler(c) {
    shadow(c, 30);
    const g = c.createLinearGradient(38, 0, 82, 0); g.addColorStop(0, '#9aa7b5'); g.addColorStop(.4, '#e8eef3'); g.addColorStop(1, '#7a8594');
    c.fillStyle = g; c.beginPath(); c.moveTo(38, 30); c.lineTo(82, 30); c.lineTo(78, 104); c.lineTo(42, 104); c.closePath(); c.fill();
    c.fillStyle = '#2f8a5a'; rr(c, 35, 16, 50, 16, 5); c.fill(); c.fillStyle = '#1f6b44'; rr(c, 52, 10, 16, 8, 3); c.fill();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 82); c.quadraticCurveTo(44, 70, 54, 54); c.quadraticCurveTo(74, 60, 60, 82); c.fill();
    c.strokeStyle = '#1f7a42'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(60, 82); c.lineTo(57, 60); c.stroke();
  },
  climate(c) {
    shadow(c, 44);
    c.fillStyle = '#ffd24a'; circ(c, 34, 40, 18); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 3; for (let k = 0; k < 8; k++) { const a = k * TAU / 8; c.beginPath(); c.moveTo(34 + Math.cos(a) * 23, 40 + Math.sin(a) * 23); c.lineTo(34 + Math.cos(a) * 30, 40 + Math.sin(a) * 30); c.stroke(); }
    c.strokeStyle = '#5ab0e8'; c.lineWidth = 3.4; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; c.beginPath(); c.moveTo(86 + Math.cos(a) * 18, 78 + Math.sin(a) * 18); c.lineTo(86 - Math.cos(a) * 18, 78 - Math.sin(a) * 18); c.stroke(); } c.lineCap = 'butt';
    c.fillStyle = '#fff'; rr(c, 54, 20, 14, 70, 7); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; rr(c, 54, 20, 14, 70, 7); c.stroke();
    c.fillStyle = '#e5484d'; c.fillRect(58, 50, 6, 36); circ(c, 61, 94, 10); c.fill();
  },
  warming(c) {
    shadow(c, 40);
    c.fillStyle = '#5ab0e8'; circ(c, 52, 64, 36); c.fill();
    c.fillStyle = '#e2a23a'; c.beginPath(); c.moveTo(26, 52); c.quadraticCurveTo(40, 36, 56, 46); c.quadraticCurveTo(52, 62, 40, 64); c.quadraticCurveTo(32, 74, 22, 66); c.closePath(); c.fill(); c.beginPath(); c.moveTo(58, 72); c.quadraticCurveTo(76, 64, 82, 78); c.quadraticCurveTo(74, 94, 60, 94); c.closePath(); c.fill();
    c.fillStyle = 'rgba(229,72,77,.25)'; circ(c, 52, 64, 44); c.fill();
    c.fillStyle = '#fff'; rr(c, 88, 14, 14, 72, 7); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; rr(c, 88, 14, 14, 72, 7); c.stroke();
    c.fillStyle = '#e5484d'; c.fillRect(92, 22, 6, 62); circ(c, 95, 92, 10); c.fill();
    c.fillStyle = '#5ab0e8'; for (const [x, y] of [[20, 22], [34, 14]]) { c.beginPath(); c.moveTo(x, y - 7); c.quadraticCurveTo(x + 5, y, x, y + 4); c.quadraticCurveTo(x - 5, y, x, y - 7); c.fill(); }
  },
  drought(c) {
    c.fillStyle = '#ffd24a'; circ(c, 90, 26, 16); c.fill(); c.fillStyle = 'rgba(255,210,74,.3)'; circ(c, 90, 26, 24); c.fill();
    c.fillStyle = '#c99a5a'; c.beginPath(); c.moveTo(6, 70); c.lineTo(114, 64); c.lineTo(114, 112); c.lineTo(6, 112); c.closePath(); c.fill();
    c.strokeStyle = '#7a4b2e'; c.lineWidth = 2; for (const p of [[[20, 74], [30, 88], [24, 104]], [[30, 88], [52, 92], [60, 108]], [[52, 92], [70, 78]], [[70, 78], [90, 92], [104, 86]], [[90, 92], [86, 110]]]) { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }
    c.strokeStyle = '#a3874a'; c.lineWidth = 3; c.beginPath(); c.moveTo(40, 72); c.quadraticCurveTo(40, 52, 30, 50); c.stroke(); c.fillStyle = '#b8a05a'; ell(c, 28, 52, 7, 3.5); c.fill(); c.beginPath(); c.moveTo(40, 62); c.quadraticCurveTo(50, 56, 54, 62); c.stroke();
  },
  worsen(c) {
    shadow(c, 46);
    c.fillStyle = '#fff'; rr(c, 12, 18, 96, 82, 8); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 1.5; for (const y of [40, 60, 80]) { c.beginPath(); c.moveTo(20, y); c.lineTo(100, y); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); c.moveTo(22, 88); c.lineTo(44, 76); c.lineTo(60, 80); c.lineTo(80, 50); c.lineTo(98, 30); c.stroke(); c.lineJoin = 'miter';
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(104, 22); c.lineTo(90, 28); c.lineTo(100, 38); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(30, 100); c.lineTo(46, 72); c.lineTo(62, 100); c.closePath(); c.fill(); ktext(c, '!', 46, 92, 16, '#2b2f38');
  },
  flood(c) {
    c.fillStyle = '#f4efe4'; c.fillRect(32, 40, 56, 40); c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(24, 42); c.lineTo(60, 14); c.lineTo(96, 42); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(44, 50, 12, 12); c.fillRect(66, 50, 12, 12);
    c.fillStyle = '#4f8fc0'; c.fillRect(0, 70, 120, 50);
    c.fillStyle = '#6fb0e0'; c.beginPath(); c.moveTo(0, 70); for (let x = 0; x <= 120; x += 20) c.quadraticCurveTo(x + 10, 62, x + 20, 70); c.lineTo(120, 80); c.lineTo(0, 80); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2.4; for (const [x, y] of [[20, 92], [70, 100], [96, 88]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 4, x + 16, y); c.stroke(); }
  },
  damage(c) {
    shadow(c, 50);
    c.save(); c.translate(56, 104); c.rotate(-.12);
    c.fillStyle = '#f4efe4'; c.fillRect(-36, -50, 72, 50); c.fillStyle = '#8a7a6a'; c.beginPath(); c.moveTo(-44, -48); c.lineTo(-6, -82); c.lineTo(10, -62); c.lineTo(18, -70); c.lineTo(46, -48); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(-6, -82); c.lineTo(10, -62); c.lineTo(4, -54); c.lineTo(-10, -66); c.closePath(); c.fill();
    c.strokeStyle = '#5d4a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-20, -48); c.lineTo(-12, -30); c.lineTo(-18, -14); c.stroke();
    c.fillStyle = '#8a5a3a'; c.fillRect(8, -30, 14, 30);
    c.restore();
    c.fillStyle = '#8a5a3a'; c.save(); c.translate(98, 104); c.rotate(-1.1); c.fillRect(-3, -46, 6, 46); c.fillStyle = '#4f8a3a'; circ(c, 0, -50, 12); c.fill(); c.restore();
  },
  typhoon(c) {
    c.fillStyle = '#3d5a80'; circ(c, 60, 60, 52); c.fill();
    c.strokeStyle = '#f4f6f8'; c.lineCap = 'round';
    for (let k = 0; k < 3; k++) { c.lineWidth = 7 - k * 1.5; c.beginPath(); for (let a = 0; a < 5.2; a += .1) { const r = 6 + a * 7, aa = a + k * TAU / 3; a ? c.lineTo(60 + Math.cos(aa) * r, 60 + Math.sin(aa) * r) : c.moveTo(60 + Math.cos(aa) * r, 60 + Math.sin(aa) * r); } c.stroke(); }
    c.lineCap = 'butt'; c.fillStyle = '#3d5a80'; circ(c, 60, 60, 6); c.fill();
  },
  alert(c) {
    shadow(c, 40);
    c.strokeStyle = '#e5484d'; c.lineWidth = 3.4; c.lineCap = 'round'; for (const a of [-2.6, -2.2, -.9, -.5]) { c.beginPath(); c.moveTo(60 + Math.cos(a) * 34, 58 + Math.sin(a) * 34); c.lineTo(60 + Math.cos(a) * 46, 58 + Math.sin(a) * 46); c.stroke(); } c.lineCap = 'butt';
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(36, 78); c.lineTo(36, 54); c.arc(60, 54, 24, Math.PI, 0); c.lineTo(84, 78); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, 50, 50, 6, 12); c.fill();
    c.fillStyle = '#3d4652'; rr(c, 28, 76, 64, 14, 4); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 34, 94, 52, 18, 5); c.fill(); ktext(c, '경보', 60, 103, 13, '#c0392b');
  },
  evacuate(c) {
    c.fillStyle = '#2bb35a'; rr(c, 8, 18, 104, 84, 10); c.fill();
    c.fillStyle = '#fff'; circ(c, 46, 34, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(42, 46); c.lineTo(36, 66); c.lineTo(48, 78); c.lineTo(44, 92); c.stroke();
    c.beginPath(); c.moveTo(36, 66); c.lineTo(24, 80); c.stroke(); c.beginPath(); c.moveTo(42, 50); c.lineTo(56, 58); c.lineTo(62, 50); c.stroke(); c.beginPath(); c.moveTo(42, 50); c.lineTo(28, 54); c.stroke();
    c.lineWidth = 6; c.beginPath(); c.moveTo(70, 60); c.lineTo(98, 60); c.stroke(); c.lineCap = 'butt'; c.lineJoin = 'miter';
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(104, 60); c.lineTo(90, 48); c.lineTo(90, 72); c.closePath(); c.fill();
  },
  migbird(c) {
    c.fillStyle = '#ffe2b8'; rr(c, 6, 10, 108, 100, 16); c.fill(); c.fillStyle = '#ffb36b'; circ(c, 60, 98, 26); c.fill();
    for (const [x, y, s] of [[34, 30, .9], [50, 42, .9], [66, 54, .9], [50, 66, .8], [34, 78, .8]]) scCraneFly(c, x + 18, y, s, 1 + x * .03);
    c.fillStyle = '#c2a070'; c.fillRect(6, 100, 108, 10);
  },
  crane(c) { shadow(c, 30); scCrane(c, 56, 106, 1.55, 0, 0, 0); },
  flyin(c) {
    c.strokeStyle = '#9fc9e6'; c.lineWidth = 3; c.lineCap = 'round'; for (const y of [44, 60, 76]) { c.beginPath(); c.moveTo(8, y); c.lineTo(34, y); c.stroke(); } c.lineCap = 'butt';
    scCraneFly(c, 66, 62, 2.1, .3);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(112, 92); c.lineTo(96, 84); c.lineTo(96, 100); c.closePath(); c.fill(); c.fillRect(74, 89, 24, 6);
  },
  endangered(c) {
    shadow(c, 34);
    c.fillStyle = '#fff3d6'; circ(c, 56, 60, 44); c.fill();
    scCrane(c, 52, 98, 1.15, 0, 0, 0);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(94, 20); c.lineTo(116, 58); c.lineTo(72, 58); c.closePath(); c.fill(); ktext(c, '!', 94, 46, 22, '#fff');
  },
  binoculars(c) { shadow(c, 38); scBino(c, 60, 52, 2.2); c.strokeStyle = '#3d4652'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(26, 34); c.quadraticCurveTo(60, 4, 94, 34); c.stroke(); },
  observe(c) {
    shadow(c, 40);
    c.fillStyle = '#e8f3f8'; circ(c, 50, 50, 32); c.fill();
    c.save(); circ(c, 50, 50, 30); c.clip(); scCrane(c, 46, 86, .95, 0, 0, 0); c.restore();
    c.strokeStyle = '#3d4652'; c.lineWidth = 8; circ(c, 50, 50, 32); c.stroke();
    c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(74, 74); c.lineTo(100, 100); c.stroke(); c.lineCap = 'butt';
  },
  wing(c) {
    shadow(c, 46);
    for (let k = 0; k < 7; k++) { const a = -2.6 + k * .32; c.fillStyle = k % 2 ? '#4f5660' : '#3d434c'; c.save(); c.translate(26, 96); c.rotate(a); rr(c, 0, -8, 80 - k * 5, 16, 8); c.fill(); c.restore(); }
    c.fillStyle = '#d8dde3'; c.save(); c.translate(26, 96); c.rotate(-1.2); ell(c, 22, 0, 26, 14); c.fill(); c.restore();
    c.fillStyle = '#f4f6f8'; circ(c, 26, 96, 8); c.fill();
  },
  reed(c) {
    c.fillStyle = '#ffe9c2'; rr(c, 6, 6, 108, 108, 16); c.fill();
    c.save(); c.translate(0, 0); scReeds(c, 40, 108, 84, 0, 4, 6); scReeds(c, 78, 110, 92, 1, 7, 6); c.restore();
  },
  mudflat(c) {
    c.fillStyle = '#9fc9e6'; c.fillRect(6, 10, 108, 30);
    c.fillStyle = '#8a7462'; c.beginPath(); c.moveTo(6, 40); c.quadraticCurveTo(60, 30, 114, 42); c.lineTo(114, 110); c.lineTo(6, 110); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; for (const [x, y] of [[24, 60], [80, 56], [50, 90], [96, 96]]) { ell(c, x, y, 12, 3); c.fill(); }
    c.fillStyle = '#5d4a3a'; for (const [x, y] of [[30, 76], [64, 66], [88, 80], [40, 100]]) { ell(c, x, y, 4, 2); c.fill(); }
    c.fillStyle = '#c0392b'; ell(c, 64, 92, 10, 6); c.fill(); c.fillStyle = '#e5484d'; ell(c, 78, 84, 7, 5); c.fill();
    c.strokeStyle = '#c0392b'; c.lineWidth = 2; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(64 + s * 8, 92 + k * 2); c.lineTo(64 + s * 16, 96 + k * 3); c.stroke(); }
    c.fillStyle = '#2b2f38'; circ(c, 60, 85, 1.6); c.fill(); circ(c, 66, 85, 1.6); c.fill();
  },
  farming(c) {
    c.fillStyle = '#c99a5a'; c.beginPath(); c.moveTo(6, 74); c.lineTo(114, 74); c.lineTo(114, 112); c.lineTo(6, 112); c.closePath(); c.fill();
    c.strokeStyle = '#a8784e'; c.lineWidth = 3; for (const y of [84, 96, 108]) { c.beginPath(); c.moveTo(6, y); c.lineTo(114, y); c.stroke(); }
    for (const x of [22, 46, 70, 94]) { c.strokeStyle = '#2bb35a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, 84); c.lineTo(x, 70); c.stroke(); c.fillStyle = '#5cb85c'; ell(c, x - 5, 70, 6, 3); c.fill(); ell(c, x + 5, 68, 6, 3); c.fill(); }
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 14); c.lineTo(84, 56); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#9aa7b5'; c.beginPath(); c.moveTo(80, 52); c.lineTo(100, 50); c.lineTo(96, 66); c.closePath(); c.fill();
  },
  farmer(c) {
    shadow(c, 40);
    suitPerson(c, 60, 106, 1.4, '#7a9a6a', null, '#2b2020', '#e8bd9c');
    c.fillStyle = '#e8d8a0'; ell(c, 60, 34, 34, 8); c.fill(); c.fillStyle = '#d9c27a'; c.beginPath(); c.arc(60, 32, 17, Math.PI, 0); c.fill(); c.fillStyle = '#c0392b'; c.fillRect(43, 28, 34, 4);
    c.strokeStyle = '#d8c08a'; c.lineWidth = 1; for (let x = 30; x < 92; x += 6) { c.beginPath(); c.moveTo(x, 32); c.lineTo(60 + (x - 60) * .5, 18); c.stroke(); }
  },
  paddy(c) {
    c.fillStyle = '#9fc9e6'; c.fillRect(0, 0, 120, 120);
    const cell = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; for (let yy = y + 6; yy < y + h; yy += 8) { c.beginPath(); c.moveTo(x + 2, yy); c.lineTo(x + w - 2, yy); c.stroke(); } };
    cell(8, 10, 48, 46, '#e2b13a'); cell(64, 10, 48, 46, '#d9c24a'); cell(8, 64, 48, 46, '#8fc45a'); cell(64, 64, 48, 46, 'rgba(90,160,200,.8)');
    c.fillStyle = '#8fae4e'; for (let x = 70; x < 110; x += 9) for (let y = 70; y < 106; y += 9) { c.fillRect(x, y, 2, 6); }
    c.fillStyle = '#7a9a3a'; c.fillRect(56, 0, 8, 120); c.fillRect(0, 56, 120, 8);
  },
  riceplant(c) { shadow(c, 30); for (const [x, h] of [[40, 80], [56, 92], [72, 84]]) scRice(c, x, 106, h); },
  plant(c) {
    c.fillStyle = '#6fa8d0'; c.fillRect(0, 72, 120, 48); c.fillStyle = 'rgba(255,255,255,.3)'; for (const x of [10, 50, 90]) c.fillRect(x, 84, 20, 2);
    for (const x of [16, 104]) { c.strokeStyle = '#2bb35a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 80); c.lineTo(x - 4, 60); c.moveTo(x, 80); c.lineTo(x + 4, 58); c.stroke(); }
    c.fillStyle = '#f6d0b5'; rr(c, 44, 18, 32, 36, 10); c.fill(); rr(c, 52, 50, 16, 24, 6); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 74); c.lineTo(54, 44); c.moveTo(60, 74); c.lineTo(66, 42); c.moveTo(60, 74); c.lineTo(60, 40); c.stroke();
    c.fillStyle = '#e8bd9c'; rr(c, 46, 30, 10, 18, 5); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 42, 4, 36, 18, 6); c.fill();
  },
  harvest(c) {
    shadow(c, 40);
    c.fillStyle = '#e2b13a'; c.beginPath(); c.moveTo(40, 104); c.lineTo(48, 50); c.lineTo(72, 50); c.lineTo(80, 104); c.closePath(); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(42, 70, 36, 7);
    for (let k = 0; k < 7; k++) scRice(c, 46 + k * 4, 52, 22 + (k % 3) * 4, '#f2c94c');
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(96, 106); c.lineTo(102, 70); c.stroke(); c.lineCap = 'butt';
    c.strokeStyle = '#c9ced6'; c.lineWidth = 4; c.beginPath(); c.arc(90, 64, 13, -Math.PI * .1, Math.PI * .95, true); c.stroke();
  },
  soil(c) {
    shadow(c, 46);
    c.fillStyle = '#8a5a3a'; c.beginPath(); c.moveTo(14, 104); c.quadraticCurveTo(60, 40, 106, 104); c.closePath(); c.fill();
    c.fillStyle = '#6b4226'; for (const [x, y] of [[40, 92], [62, 80], [80, 94], [54, 98], [70, 66]]) { circ(c, x, y, 4); c.fill(); }
    c.fillStyle = '#a8784e'; for (const [x, y] of [[48, 84], [74, 86], [36, 100]]) { circ(c, x, y, 2.6); c.fill(); }
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 62); c.lineTo(60, 40); c.stroke();
    c.fillStyle = '#5cb85c'; c.beginPath(); c.moveTo(60, 46); c.quadraticCurveTo(44, 40, 44, 28); c.quadraticCurveTo(58, 30, 60, 46); c.fill(); c.beginPath(); c.moveTo(60, 44); c.quadraticCurveTo(76, 36, 78, 24); c.quadraticCurveTo(62, 26, 60, 44); c.fill();
  },
  sweat(c) {
    shadow(c, 34);
    c.fillStyle = '#f6d0b5'; circ(c, 56, 62, 34); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(56, 56, 35, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.strokeStyle = '#2b2020'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, 62); c.lineTo(48, 64); c.moveTo(64, 64); c.lineTo(72, 62); c.stroke();
    c.beginPath(); c.arc(56, 82, 7, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#ff8fb0'; ell(c, 36, 74, 6, 3.4); c.fill(); ell(c, 76, 74, 6, 3.4); c.fill();
    c.fillStyle = '#5ab0e8'; for (const [x, y, s] of [[92, 40, 1.4], [100, 64, 1], [20, 46, 1]]) { c.beginPath(); c.moveTo(x, y - 9 * s); c.quadraticCurveTo(x + 7 * s, y, x, y + 5 * s); c.quadraticCurveTo(x - 7 * s, y, x, y - 9 * s); c.fill(); }
  },
  countryside(c) {
    c.fillStyle = '#bfe6f5'; rr(c, 4, 4, 112, 112, 14); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 90, 28, 11); c.fill();
    c.fillStyle = '#8fc45a'; c.beginPath(); c.moveTo(4, 72); c.quadraticCurveTo(36, 40, 70, 66); c.quadraticCurveTo(92, 50, 116, 64); c.lineTo(116, 116); c.lineTo(4, 116); c.closePath(); c.fill();
    c.fillStyle = '#e2b13a'; c.beginPath(); c.moveTo(4, 92); c.lineTo(116, 84); c.lineTo(116, 116); c.lineTo(4, 116); c.closePath(); c.fill();
    c.strokeStyle = '#c99a1a'; c.lineWidth = 1.5; for (const y of [96, 104, 112]) { c.beginPath(); c.moveTo(4, y); c.lineTo(116, y - 6); c.stroke(); }
    c.fillStyle = '#f4efe4'; c.fillRect(30, 62, 34, 22); c.fillStyle = '#d9b45a'; c.beginPath(); c.moveTo(24, 64); c.quadraticCurveTo(47, 40, 70, 64); c.closePath(); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(42, 70, 10, 14);
  }
});

// ───── vật thể trên bản đồ ─────
Object.assign(ART, {
  ecoCenter(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 6, 4, 160, 14); c.fill();
    c.fillStyle = '#efe6d6'; c.fillRect(-146, -110, 292, 110);
    c.fillStyle = '#a8784e'; for (let x = -146; x < 146; x += 12) c.fillRect(x, -110, 6, 40);
    const g = c.createLinearGradient(0, -100, 0, -6); g.addColorStop(0, '#bfe6f5'); g.addColorStop(1, '#8fbfd8');
    c.fillStyle = g; c.fillRect(-110, -68, 220, 62); c.strokeStyle = '#e8eef3'; c.lineWidth = 3; for (let x = -110; x <= 110; x += 44) { c.beginPath(); c.moveTo(x, -68); c.lineTo(x, -6); c.stroke(); } c.beginPath(); c.moveTo(-110, -38); c.lineTo(110, -38); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(-90, -68); c.lineTo(-60, -68); c.lineTo(-100, -6); c.lineTo(-110, -6); c.closePath(); c.fill();
    c.fillStyle = '#5a4a3a'; c.fillRect(-22, -42, 44, 42); c.fillStyle = '#9fd0ea'; c.fillRect(-18, -38, 17, 38); c.fillRect(1, -38, 17, 38);
    // mái cỏ xanh uốn cong và tấm pin mặt trời
    c.fillStyle = '#6aa84f'; c.beginPath(); c.moveTo(-160, -104); c.quadraticCurveTo(0, -176, 160, -104); c.lineTo(160, -96); c.quadraticCurveTo(0, -164, -160, -96); c.closePath(); c.fill();
    c.fillStyle = '#8fc45a'; c.beginPath(); c.moveTo(-150, -106); c.quadraticCurveTo(0, -172, 150, -106); c.quadraticCurveTo(0, -150, -150, -106); c.fill();
    c.fillStyle = '#4f8a3a'; for (let x = -130; x < 140; x += 22) { const y = -106 - (1 - (x / 150) ** 2) * 52; c.beginPath(); c.moveTo(x, y + 2); c.lineTo(x + 3, y - 6); c.lineTo(x + 6, y + 2); c.fill(); }
    for (const x of [-96, -40, 30, 86]) { const y = -114 - (1 - (x / 150) ** 2) * 52; c.save(); c.translate(x, y); c.rotate(-x / 400); c.fillStyle = '#2f4a78'; c.fillRect(-20, -8, 40, 12); c.strokeStyle = '#8fb0d8'; c.lineWidth = .8; for (let k = -20; k <= 20; k += 8) { c.beginPath(); c.moveTo(k, -8); c.lineTo(k, 4); c.stroke(); } c.beginPath(); c.moveTo(-20, -2); c.lineTo(20, -2); c.stroke(); c.restore(); }
    c.fillStyle = '#2f6b4f'; rr(c, -84, -100, 168, 24, 4); c.fill();
    c.fillStyle = '#fff'; c.font = `17px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('순천만 자연생태관', 0, -88);
  },
  recycleStation(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 4, 4, 118, 10); c.fill();
    c.fillStyle = '#7a5a3e'; c.fillRect(-112, -112, 7, 112); c.fillRect(105, -112, 7, 112);
    c.fillStyle = '#5a7a4a'; c.beginPath(); c.moveTo(-122, -106); c.lineTo(122, -106); c.lineTo(112, -126); c.lineTo(-112, -126); c.closePath(); c.fill(); c.fillStyle = '#466338'; c.fillRect(-122, -106, 244, 6);
    c.fillStyle = '#fff'; rr(c, -60, -100, 120, 20, 4); c.fill(); c.fillStyle = '#2f6b4f'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('분리배출장', 0, -90);
    const bins = [['일반', '#7a8594'], ['플라스틱', '#3f8ee0'], ['캔', '#e5484d'], ['종이', '#ffb02e'], ['비닐', '#2bb35a']];
    bins.forEach(([t, col], k) => {
      const x = -92 + k * 46;
      c.fillStyle = shade(col, -.2); rr(c, x - 19, -66, 38, 8, 3); c.fill();
      c.fillStyle = col; c.beginPath(); c.moveTo(x - 18, -60); c.lineTo(x + 18, -60); c.lineTo(x + 15, 0); c.lineTo(x - 15, 0); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x - 14, -58, 5, 56);
      c.fillStyle = '#fff'; rr(c, x - 16, -44, 32, 14, 3); c.fill();
      c.fillStyle = shade(col, -.35); c.font = `${t.length > 2 ? 8 : 11}px ${KFONT}`; c.fillText(t, x, -37);
      c.fillStyle = 'rgba(255,255,255,.85)'; circ(c, x, -18, 5); c.fill(); c.fillStyle = col; circ(c, x, -18, 2.4); c.fill();
    });
  },
  weatherStation(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 10, 4, 120, 11); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-108, -96, 140, 96); c.fillStyle = '#d8dde3'; c.fillRect(-108, -16, 140, 16);
    c.fillStyle = '#3f6fb0'; c.fillRect(-114, -106, 152, 12);
    c.fillStyle = '#9fd0ea'; for (const x of [-96, -56]) { c.fillRect(x, -78, 28, 24); c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(x, -78, 28, 24); }
    c.fillStyle = '#5a6a7a'; c.fillRect(-16, -52, 28, 52); c.fillStyle = '#9fd0ea'; c.fillRect(-12, -48, 20, 18);
    c.fillStyle = '#fff'; rr(c, -100, -128, 124, 22, 4); c.fill(); c.fillStyle = '#3f6fb0'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('기상 관측소', -38, -117);
    // lều khí tượng trắng có cửa chớp, ống đo mưa
    c.fillStyle = '#c9ced6'; for (const x of [52, 84]) c.fillRect(x, -40, 4, 40);
    c.fillStyle = '#fff'; c.fillRect(46, -74, 46, 36); c.fillStyle = '#e8eef3'; c.beginPath(); c.moveTo(42, -74); c.lineTo(96, -74); c.lineTo(69, -86); c.closePath(); c.fill();
    c.strokeStyle = '#c9ced6'; c.lineWidth = 1.2; for (let y = -70; y < -40; y += 5) { c.beginPath(); c.moveTo(48, y); c.lineTo(90, y + 2); c.stroke(); }
    c.fillStyle = '#9aa7b5'; c.fillRect(108, -36, 14, 36); c.fillStyle = '#c9ced6'; ell(c, 115, -36, 9, 3); c.fill(); c.fillStyle = '#5ab0e8'; c.fillRect(111, -20, 8, 18);
  },
  anemometer(c, x, y, t) {
    c.fillStyle = '#c9ced6'; c.fillRect(x - 2.5, y - 132, 5, 132); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x + 1, y - 130, 2, 130);
    c.strokeStyle = '#c9ced6'; c.lineWidth = 1; for (let yy = y - 122; yy < y - 10; yy += 20) { c.beginPath(); c.moveTo(x - 2.5, yy); c.lineTo(x + 2.5, yy + 10); c.stroke(); }
    // cánh chong chóng đo gió
    const a0 = t * 3.2;
    for (let k = 0; k < 3; k++) { const a = a0 + k * TAU / 3, cx = x + Math.cos(a) * 16, sq = Math.sin(a); c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y - 138); c.lineTo(cx, y - 138 + sq * 3); c.stroke(); c.fillStyle = sq > 0 ? '#e5484d' : '#c0392b'; ell(c, cx, y - 138 + sq * 3, 4.4, 3.4); c.fill(); }
    c.fillStyle = '#5d6b7a'; circ(c, x, y - 138, 3); c.fill();
    // chong chóng chỉ hướng gió
    const d = Math.sin(t * .6) * .4;
    c.save(); c.translate(x, y - 120); c.scale(Math.cos(d), 1); c.fillStyle = '#3d4652'; c.fillRect(-14, -1.5, 28, 3); c.beginPath(); c.moveTo(14, 0); c.lineTo(8, -5); c.lineTo(8, 5); c.closePath(); c.fill(); c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-14, 0); c.lineTo(-20, -7); c.lineTo(-20, 7); c.closePath(); c.fill(); c.restore();
  },
  lookoutTower(c) {
    c.save(); c.scale(.72, .72);
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 6, 4, 64, 10); c.fill();
    c.fillStyle = '#7a5a3e'; for (const x of [-44, 40]) { c.fillRect(x, -170, 8, 170); }
    c.strokeStyle = '#8a6a4a'; c.lineWidth = 4; for (let y = -10; y > -160; y -= 50) { c.beginPath(); c.moveTo(-40, y); c.lineTo(44, y - 46); c.moveTo(44, y); c.lineTo(-40, y - 46); c.stroke(); }
    c.fillStyle = '#a8784e'; c.beginPath(); c.moveTo(-26, 0); c.lineTo(-8, 0); c.lineTo(30, -150); c.lineTo(14, -150); c.closePath(); c.fill();
    c.strokeStyle = '#7a5a3e'; c.lineWidth = 1.4; for (let k = 1; k < 14; k++) { const u = k / 14; c.beginPath(); c.moveTo(-26 + 40 * u, -150 * u); c.lineTo(-8 + 38 * u, -150 * u); c.stroke(); }
    c.fillStyle = '#8a6a4a'; c.fillRect(-60, -178, 120, 10);
    c.strokeStyle = '#7a5a3e'; c.lineWidth = 2; c.beginPath(); c.moveTo(-58, -196); c.lineTo(58, -196); c.stroke(); for (let x = -56; x <= 56; x += 10) { c.beginPath(); c.moveTo(x, -196); c.lineTo(x, -178); c.stroke(); }
    c.fillStyle = '#7a5a3e'; c.fillRect(-56, -226, 6, 50); c.fillRect(50, -226, 6, 50);
    c.fillStyle = '#5a4030'; c.beginPath(); c.moveTo(-70, -222); c.lineTo(70, -222); c.lineTo(0, -252); c.closePath(); c.fill();
    c.restore();
  },
  birdHide(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 4, 3, 86, 9); c.fill();
    c.fillStyle = '#a8784e'; c.fillRect(-80, -70, 160, 70); c.strokeStyle = 'rgba(80,50,30,.4)'; c.lineWidth = 1; for (let x = -80; x < 80; x += 10) { c.beginPath(); c.moveTo(x, -70); c.lineTo(x, 0); c.stroke(); }
    c.fillStyle = '#3a2a1e'; for (const x of [-64, -22, 20]) rr(c, x, -54, 40, 10, 3), c.fill();
    c.fillStyle = '#c9b48a'; for (let x = -86; x < 90; x += 6) { c.beginPath(); c.moveTo(x, -66); c.lineTo(x + 3, -96); c.lineTo(x + 6, -66); c.fill(); }
    c.fillStyle = '#d8c08a'; c.beginPath(); c.moveTo(-94, -68); c.lineTo(94, -68); c.lineTo(80, -100); c.lineTo(-80, -100); c.closePath(); c.fill();
    c.strokeStyle = '#b89a5a'; c.lineWidth = 1.2; for (let x = -78; x < 80; x += 6) { c.beginPath(); c.moveTo(x, -100); c.lineTo(x * 1.16, -68); c.stroke(); }
    c.fillStyle = '#fff'; rr(c, -40, -30, 80, 18, 3); c.fill(); c.fillStyle = '#5a4030'; c.font = `12px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('조류 관찰대', 0, -21);
  },
  telescope(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 1, 14, 4); c.fill();
    c.strokeStyle = '#3d4652'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -24); c.lineTo(-10, 0); c.moveTo(0, -24); c.lineTo(10, 0); c.moveTo(0, -24); c.lineTo(2, 0); c.stroke();
    c.save(); c.translate(0, -28); c.rotate(-.35); c.fillStyle = '#5d6b7a'; rr(c, -14, -5, 30, 10, 4); c.fill(); c.fillStyle = '#2b2f38'; rr(c, 14, -6, 8, 12, 3); c.fill(); c.fillStyle = '#5a7fa6'; c.fillRect(20, -4, 2, 8); c.restore();
  },
  wondumak(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 4, 3, 58, 9); c.fill();
    c.fillStyle = '#7a5a3e'; for (const [x, y] of [[-46, 0], [42, 0], [-38, -10], [34, -10]]) c.fillRect(x, -96 + (y ? 4 : 0), 6, 96 + y);
    c.fillStyle = '#a8784e'; c.fillRect(-54, -50, 108, 10); c.strokeStyle = '#7a5a3e'; c.lineWidth = 1; for (let x = -52; x < 54; x += 9) { c.beginPath(); c.moveTo(x, -50); c.lineTo(x, -40); c.stroke(); }
    c.strokeStyle = '#7a5a3e'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-22, 0); c.lineTo(-30, -40); c.moveTo(-10, 0); c.lineTo(-18, -40); c.stroke(); for (let y = -8; y > -40; y -= 8) { c.beginPath(); c.moveTo(-23 - (y / -40) * 8 + 1, y); c.lineTo(-11 - (y / -40) * 8, y); c.stroke(); }
    c.fillStyle = '#d9b45a'; c.beginPath(); c.moveTo(-68, -88); c.quadraticCurveTo(0, -132, 68, -88); c.lineTo(58, -84); c.lineTo(-58, -84); c.closePath(); c.fill();
    c.strokeStyle = '#b8943a'; c.lineWidth = 1.2; for (let x = -60; x < 62; x += 6) { c.beginPath(); c.moveTo(x, -86); c.lineTo(x * .6, -110 + Math.abs(x) * .25); c.stroke(); }
    c.fillStyle = '#c4a04a'; c.fillRect(-60, -88, 120, 4);
  },
  riceStack(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 2, 2, 22, 5); c.fill();
    c.fillStyle = '#d9b45a'; c.beginPath(); c.moveTo(-16, 0); c.lineTo(-10, -30); c.lineTo(10, -30); c.lineTo(16, 0); c.closePath(); c.fill();
    c.strokeStyle = '#b8943a'; c.lineWidth = 1; for (let x = -14; x < 16; x += 3) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x * .6, -30); c.stroke(); }
    c.fillStyle = '#8a5a3a'; c.fillRect(-12, -16, 24, 3);
    c.fillStyle = '#e2b13a'; for (let k = 0; k < 7; k++) { ell(c, -10 + k * 3.4, -32 - Math.sin(k) * 2, 2.6, 4); c.fill(); }
  },
  ecoBoat(c) {
    c.fillStyle = 'rgba(0,40,60,.2)'; ell(c, 0, 3, 46, 6); c.fill();
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(-44, -14); c.lineTo(48, -14); c.lineTo(38, 0); c.lineTo(-38, 0); c.closePath(); c.fill();
    c.fillStyle = '#2bb35a'; c.fillRect(-40, -8, 82, 4);
    c.fillStyle = '#e8eef3'; rr(c, -30, -34, 54, 20, 4); c.fill(); c.fillStyle = '#9fd0ea'; for (let x = -26; x < 20; x += 12) c.fillRect(x, -30, 8, 9);
    c.fillStyle = '#2bb35a'; rr(c, -34, -38, 62, 6, 3); c.fill();
  }
});

// cua bãi bùn giơ càng, cá thòi lòi nhảy
function scCrab(c, x, y, t, seed) {
  const k = Math.sin(t * 3 + seed), out = (Math.sin(t * .5 + seed) + 1) / 2;
  if (out < .25) { c.fillStyle = '#4a3a2e'; ell(c, x, y, 3.4, 1.8); c.fill(); return; }
  const dx = Math.sin(t * .9 + seed) * 6;
  c.fillStyle = '#6b4a3a'; ell(c, x + dx, y, 6, 4); c.fill();
  c.strokeStyle = '#6b4a3a'; c.lineWidth = 1; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x + dx + s * 4, y + i - 1); c.lineTo(x + dx + s * 9, y + i * 1.6 + 1); c.stroke(); }
  c.fillStyle = '#e5484d'; ell(c, x + dx + 8, y - 5 - k * 2, 4.6, 3.2); c.fill();
  c.fillStyle = '#2b2f38'; circ(c, x + dx - 2, y - 4, 1); c.fill(); circ(c, x + dx + 2, y - 4, 1); c.fill();
}
function scSkipper(c, x, y, t, seed) {
  const ph = (t * .7 + seed) % 1, hop = ph < .3 ? Math.sin(ph / .3 * Math.PI) * 12 : 0, dx = Math.floor(t * .7 + seed) % 2 ? 1 : -1;
  c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, x, y + 1, 5, 1.6); c.fill();
  c.save(); c.translate(x, y - hop); c.scale(dx, 1);
  c.fillStyle = '#7a6a5a'; c.beginPath(); c.ellipse(0, -3, 8, 3, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-7, -3); c.lineTo(-12, -6); c.lineTo(-12, 0); c.closePath(); c.fill();
  c.fillStyle = '#5ab0e8'; for (let k = 0; k < 4; k++) { circ(c, -3 + k * 2.2, -4.6, .7); c.fill(); }
  c.fillStyle = '#2b2f38'; circ(c, 5, -6, 1.4); c.fill();
  c.restore();
}

Object.assign(ART, {
  crane(c, t, moving) {
    const step = moving ? Math.sin(t * 6) : 0, peck = moving ? 0 : Math.max(0, Math.sin(t * .9)) ** 6;
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 1, 14, 3.5); c.fill();
    scCrane(c, 0, 0, 1.1, t, step, peck);
  }
});
