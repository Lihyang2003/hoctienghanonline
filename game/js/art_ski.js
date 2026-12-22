// Hình vẽ cho Vùng 10 (Khu trượt tuyết Pyeongchang): nhân vật áo ấm, mũ len, kính trượt, gậy trượt; đồ thuê, bộ phận cơ thể, đồ thất lạc; nhà gỗ phủ tuyết, cáp treo ghế, người tuyết, thông tuyết, con thỏ
Object.assign(LOOK, {
  hwang: { skin: '#f1cdb3', hair: '#d6d1cc', style: 'bun', top: '#b8352a', bot: '#4d4d6b', apron: '#fffaf2', muffler: '#ffd24a' },
  woojin: { skin: '#f3cbb0', hair: '#231c1c', style: 'short', top: '#2bb35a', bot: '#2f3a55', beanie: '#ff9f43', goggles: true },
  moon: { skin: '#efc8ab', hair: '#5a5048', style: 'short', top: '#ffffff', bot: '#5d7fa3', steth: true, glasses: true, muffler: '#3f8ee0' },
  eunji: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#3f8ee0', bot: '#2f3a55', lanyard: '#ffd24a', beanie: '#ffffff' },
  baek: { skin: '#f0c8ab', hair: '#1f1a1d', style: 'short', top: '#e5484d', bot: '#2b2f38', helmetc: '#ffffff', goggles: true, poles: true },
  wk14: { skin: '#f3cbb0', hair: '#231c1c', style: 'short', top: '#3f8ee0', bot: '#2f3a55', beanie: '#e5484d', muffler: '#fff' },
  wk15: { skin: '#f8d5bd', hair: '#2b2128', style: 'long', top: '#ff9ac1', bot: '#3a3f4b', beanie: '#ffffff', muffler: '#b38cf0' },
  wk16: { skin: '#f0c8ab', hair: '#5a3a2a', style: 'bob', top: '#ffd24a', bot: '#2f3a55', beanie: '#2bb35a' },
  sk1: { skin: '#f3cbb0', hair: '#1f1a1d', style: 'short', top: '#ff9f43', bot: '#2b2f38', helmetc: '#2b2f38', goggles: true, poles: true },
  sk2: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#b38cf0', bot: '#f4f6f8', helmetc: '#ff7ab0', goggles: true, poles: true },
  sk3: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#2bb35a', bot: '#2f3a55', beanie: '#ffd24a', goggles: true, poles: true },
  kd1: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#e5484d', bot: '#3e6db5', kid: true, beanie: '#3f8ee0' },
  kd2: { skin: '#f9d8c2', hair: '#3a2420', style: 'pig', top: '#ffd24a', bot: '#b38cf0', kid: true, beanie: '#ff7ab0', muffler: '#fff' }
});

// mũ len có quả bông, khăn quàng cổ, mũ bảo hiểm, kính trượt tuyết, gậy trượt
const _chibiBase7 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  if (!(L.beanie || L.muffler || L.helmetc || L.goggles || L.poles)) return _chibiBase7(c, L, dir, t, walk);
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5;
  const by = -bob, hy = -38 - bob;
  // gậy phía sau người
  const pole = (x, s) => { c.strokeStyle = '#5d6370'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, by - 18); c.lineTo(x + s * 3, 0); c.stroke(); c.strokeStyle = '#2b2f38'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, by - 18); c.lineTo(x - s * .5, by - 23); c.stroke(); c.fillStyle = '#9aa7b5'; ell(c, x + s * 3, -1, 3, 1); c.fill(); };
  if (L.poles) { c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84); if (side) pole(4, 1); else { pole(-12, -1); pole(12, 1); } c.restore(); }
  _chibiBase7(c, L, dir, t, walk);
  c.save();
  if (dir === 'left') c.scale(-1, 1);
  if (L.kid) c.scale(.84, .84);
  if (L.muffler) {
    c.fillStyle = L.muffler; rr(c, -9.5, by - 30.5, 19, 5.5, 2.6); c.fill();
    c.fillStyle = shade(L.muffler, -.18); c.fillRect(-9, by - 27, 18, 1.2);
    if (!back) { c.fillStyle = L.muffler; rr(c, side ? -2 : 3, by - 28, 4.5, 11, 1.6); c.fill(); c.fillStyle = shade(L.muffler, -.2); c.fillRect(side ? -2 : 3, by - 19, 4.5, 1.4); }
  }
  if (L.beanie) {
    const col = L.beanie;
    c.fillStyle = col; c.beginPath(); c.arc(0, hy - 1, 15.6, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = shade(col, -.15); rr(c, -16, hy - 5, 32, 6, 3); c.fill();
    c.strokeStyle = shade(col, -.25); c.lineWidth = .8; for (let x = -12; x <= 12; x += 4) { c.beginPath(); c.moveTo(x, hy - 4.5); c.lineTo(x, hy + .5); c.stroke(); }
    c.fillStyle = col === '#ffffff' ? '#ff7ab0' : '#ffffff'; circ(c, 0, hy - 17.5, 4.6); c.fill();
    c.fillStyle = 'rgba(255,255,255,.28)'; ell(c, -6, hy - 10, 4, 2.4); c.fill();
  }
  if (L.helmetc) {
    const col = L.helmetc;
    c.fillStyle = col; c.beginPath(); c.arc(0, hy - .5, 16.2, Math.PI * .96, Math.PI * 2.04); c.closePath(); c.fill();
    c.fillStyle = shade(col, -.2); rr(c, -16.4, hy - 3, 32.8, 3.5, 1.5); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, -6, hy - 11, 5, 2.6); c.fill();
    c.strokeStyle = shade(col, -.3); c.lineWidth = 1; c.beginPath(); c.moveTo(0, hy - 16); c.lineTo(0, hy - 4); c.stroke();
  }
  if (L.goggles && !back) {
    const gy = hy - (L.helmetc || L.beanie ? 6.5 : 8);
    c.fillStyle = '#2b2f38'; rr(c, side ? -6 : -15, gy - 1, side ? 22 : 30, 3, 1.5); c.fill();
    const lens = c.createLinearGradient(0, gy - 4, 0, gy + 4); lens.addColorStop(0, '#ffb347'); lens.addColorStop(1, '#7a5ae0');
    c.fillStyle = '#2b2f38'; rr(c, side ? 1.5 : -9.5, gy - 4.5, side ? 13 : 19, 8, 3.5); c.fill();
    c.fillStyle = lens; rr(c, side ? 2.5 : -8.5, gy - 3.5, side ? 11 : 17, 6, 3); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(side ? 4 : -6.5, gy - 2.5, 3, 1.4);
  } else if (L.goggles && back) { c.fillStyle = '#2b2f38'; rr(c, -15, hy - 8, 30, 3, 1.5); c.fill(); }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
function snowFlake(c, x, y, s, col = '#9fd3f0') {
  c.strokeStyle = col; c.lineWidth = Math.max(1.2, s * .16); c.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); c.moveTo(x + Math.cos(a) * s * .55, y + Math.sin(a) * s * .55); c.lineTo(x + Math.cos(a + .5) * s * .8, y + Math.sin(a + .5) * s * .8); c.stroke(); }
  c.lineCap = 'butt';
}
function cabin(c, x, y, w, roof = '#8a5a3a', wall = '#c98a5a') {
  c.fillStyle = wall; c.fillRect(x - w / 2, y - w * .55, w, w * .55);
  c.strokeStyle = shade(wall, -.25); c.lineWidth = 1.5; for (let yy = y - w * .5; yy < y; yy += w * .11) { c.beginPath(); c.moveTo(x - w / 2, yy); c.lineTo(x + w / 2, yy); c.stroke(); }
  c.fillStyle = roof; c.beginPath(); c.moveTo(x - w * .62, y - w * .5); c.lineTo(x, y - w * 1.02); c.lineTo(x + w * .62, y - w * .5); c.closePath(); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - w * .62, y - w * .5); c.lineTo(x, y - w * 1.02); c.lineTo(x + w * .62, y - w * .5); c.lineTo(x + w * .5, y - w * .58); c.lineTo(x, y - w * .92); c.lineTo(x - w * .5, y - w * .58); c.closePath(); c.fill();
}
function legShape(c, hi) {
  // chân nhìn nghiêng: đùi, gối, cẳng, cổ chân, bàn chân
  c.fillStyle = '#f6d0b5';
  c.beginPath(); c.moveTo(38, 8); c.lineTo(66, 8); c.lineTo(66, 50); c.quadraticCurveTo(66, 60, 62, 66); c.lineTo(60, 92); c.lineTo(84, 98); c.quadraticCurveTo(92, 104, 84, 110); c.lineTo(44, 110); c.lineTo(42, 92); c.lineTo(40, 66); c.quadraticCurveTo(36, 58, 38, 50); c.closePath(); c.fill();
  c.fillStyle = '#3f6fb5'; c.fillRect(37, 6, 30, 26);
  if (hi) { c.fillStyle = 'rgba(229,72,77,.35)'; circ(c, hi[0], hi[1], hi[2] + 8); c.fill(); c.fillStyle = 'rgba(229,72,77,.75)'; circ(c, hi[0], hi[1], hi[2]); c.fill(); }
}
Object.assign(ICONS, {
  pension(c) {
    shadow(c, 50);
    c.fillStyle = '#e6eef5'; c.beginPath(); c.moveTo(0, 80); c.lineTo(30, 46); c.lineTo(52, 70); c.lineTo(78, 36); c.lineTo(120, 80); c.lineTo(120, 120); c.lineTo(0, 120); c.fill();
    cabin(c, 60, 104, 70);
    c.fillStyle = '#ffe9a8'; c.fillRect(38, 76, 14, 14); c.fillRect(68, 76, 14, 14); c.fillStyle = '#6b4a2e'; c.fillRect(54, 82, 12, 22);
    c.fillStyle = '#8a5a3a'; c.fillRect(78, 42, 8, 16); c.fillStyle = 'rgba(200,210,220,.8)'; circ(c, 84, 34, 5); c.fill(); circ(c, 90, 26, 6); c.fill();
    snowFlake(c, 20, 24, 8); snowFlake(c, 104, 18, 6);
  },
  emptyroom(c) {
    c.fillStyle = '#efe6d6'; rr(c, 8, 8, 104, 104, 8); c.fill(); c.strokeStyle = '#a8916f'; c.lineWidth = 4; rr(c, 8, 8, 104, 104, 8); c.stroke();
    c.fillStyle = '#d9c4a0'; c.fillRect(10, 80, 100, 30);
    c.fillStyle = '#fff'; rr(c, 22, 60, 50, 26, 6); c.fill(); c.fillStyle = '#9fd3f0'; rr(c, 22, 52, 18, 12, 5); c.fill();
    c.fillStyle = '#9fd3f0'; c.fillRect(78, 20, 26, 30); c.strokeStyle = '#fff'; c.lineWidth = 3; c.strokeRect(78, 20, 26, 30);
    c.fillStyle = '#2bb35a'; circ(c, 84, 84, 16); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(76, 84); c.lineTo(82, 90); c.lineTo(92, 78); c.stroke(); c.lineCap = 'butt';
  },
  people(c) {
    shadow(c, 50);
    for (const [x, col, s] of [[30, '#3f8ee0', .9], [90, '#ff7ab0', .9], [48, '#2bb35a', 1.05], [72, '#ffd24a', 1.05]]) {
      c.fillStyle = col; rr(c, x - 14 * s, 106 - 40 * s, 28 * s, 40 * s, 12 * s); c.fill();
      c.fillStyle = '#f6d0b5'; circ(c, x, 106 - 52 * s, 13 * s); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(x, 106 - 55 * s, 13.5 * s, Math.PI, 0); c.fill();
    }
    c.fillStyle = '#e5484d'; circ(c, 100, 22, 14); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 18px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('4', 100, 23);
  },
  onenight(c) {
    c.fillStyle = '#2b3a66'; rr(c, 8, 10, 52, 100, 12); c.fill(); c.fillStyle = '#ffe9a8'; rr(c, 60, 10, 52, 100, 12); c.fill(); c.fillStyle = '#ffe9a8'; c.fillRect(60, 10, 12, 100);
    c.fillStyle = '#2b3a66'; c.fillRect(48, 10, 12, 100);
    c.fillStyle = '#fff4b0'; circ(c, 34, 44, 15); c.fill(); c.fillStyle = '#2b3a66'; circ(c, 41, 38, 13); c.fill();
    c.fillStyle = '#fff4b0'; for (const [x, y] of [[20, 26], [46, 70], [24, 84]]) { circ(c, x, y, 1.8); c.fill(); }
    c.fillStyle = '#ffb21a'; circ(c, 86, 44, 13); c.fill(); c.strokeStyle = '#ffb21a'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.beginPath(); c.moveTo(86 + Math.cos(a) * 17, 44 + Math.sin(a) * 17); c.lineTo(86 + Math.cos(a) * 22, 44 + Math.sin(a) * 22); c.stroke(); }
    c.font = `bold 17px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('1박', 34, 92); c.fillStyle = '#8a5a1a'; c.fillText('2일', 86, 92);
  },
  change(c) {
    const cal = (x, y, n, col) => { c.fillStyle = '#fff'; rr(c, x, y, 40, 44, 6); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, x, y, 40, 44, 6); c.stroke(); c.fillStyle = col; rr(c, x, y, 40, 13, 6); c.fill(); c.fillRect(x, y + 7, 40, 6); c.fillStyle = '#2b2f38'; c.font = 'bold 20px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, x + 20, y + 31); };
    cal(8, 14, '5', '#9aa7b5'); cal(72, 62, '6', '#e5484d');
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(60, 60, 30, -Math.PI * .1, Math.PI * .45); c.stroke(); c.beginPath(); c.arc(60, 60, 30, Math.PI * .9, Math.PI * 1.45); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(70, 94); c.lineTo(58, 84); c.lineTo(58, 102); c.closePath(); c.fill(); c.beginPath(); c.moveTo(50, 26); c.lineTo(62, 16); c.lineTo(62, 34); c.closePath(); c.fill();
  },
  cancel(c) {
    c.fillStyle = '#fff'; rr(c, 20, 14, 70, 86, 8); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 20, 14, 70, 86, 8); c.stroke();
    c.fillStyle = '#9aa7b5'; for (let i = 0; i < 5; i++) c.fillRect(30, 30 + i * 12, i % 2 ? 36 : 50, 4);
    c.fillStyle = '#e5484d'; circ(c, 84, 82, 24); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(74, 72); c.lineTo(94, 92); c.moveTo(94, 72); c.lineTo(74, 92); c.stroke(); c.lineCap = 'butt';
  },
  heating(c) {
    c.fillStyle = '#c98a5a'; rr(c, 8, 70, 104, 40, 6); c.fill(); c.fillStyle = '#d9a070'; for (let i = 0; i < 4; i++) c.fillRect(10 + i * 26, 72, 24, 36);
    c.strokeStyle = '#e5484d'; c.lineWidth = 5; c.lineCap = 'round';
    for (const x of [30, 60, 90]) { c.beginPath(); c.moveTo(x, 62); c.bezierCurveTo(x - 10, 50, x + 10, 40, x, 28); c.bezierCurveTo(x - 8, 20, x + 6, 14, x, 8); c.stroke(); }
    c.lineCap = 'butt'; c.fillStyle = '#ff9f43'; for (const x of [30, 60, 90]) { circ(c, x, 66, 4); c.fill(); }
  },
  bbq(c) {
    shadow(c, 40);
    c.fillStyle = '#2b2f38'; c.beginPath(); c.arc(60, 58, 38, 0, Math.PI); c.closePath(); c.fill();
    c.fillStyle = '#3a3f4b'; c.fillRect(56, 92, 8, 14); c.fillRect(34, 104, 52, 4);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.5; for (let x = 28; x <= 92; x += 9) { c.beginPath(); c.moveTo(x, 56); c.lineTo(x, 62); c.stroke(); } c.beginPath(); c.moveTo(22, 58); c.lineTo(98, 58); c.stroke();
    c.fillStyle = '#b8352a'; rr(c, 30, 44, 26, 12, 5); c.fill(); c.fillStyle = '#d9483b'; rr(c, 62, 46, 24, 10, 5); c.fill(); c.fillStyle = '#fff'; c.fillRect(36, 48, 14, 2); c.fillRect(66, 50, 14, 2);
    c.fillStyle = '#ff9f43'; for (const x of [40, 60, 80]) { c.beginPath(); c.moveTo(x - 6, 80); c.quadraticCurveTo(x, 64, x + 6, 80); c.fill(); }
    c.fillStyle = 'rgba(200,205,215,.7)'; circ(c, 46, 26, 7); c.fill(); circ(c, 56, 16, 8); c.fill(); circ(c, 72, 24, 6); c.fill();
  },
  checkout(c) {
    c.fillStyle = '#8a5a3a'; rr(c, 14, 14, 50, 96, 4); c.fill(); c.fillStyle = '#c99a5f'; rr(c, 20, 20, 38, 84, 3); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 50, 64, 4); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(68, 52); c.lineTo(92, 52); c.lineTo(92, 42); c.lineTo(110, 60); c.lineTo(92, 78); c.lineTo(92, 68); c.lineTo(68, 68); c.closePath(); c.fill();
    c.fillStyle = '#fff'; circ(c, 86, 96, 16); c.fill(); c.strokeStyle = '#2b2f38'; c.lineWidth = 3; circ(c, 86, 96, 16); c.stroke(); c.lineCap = 'round'; c.beginPath(); c.moveTo(86, 96); c.lineTo(86, 86); c.moveTo(86, 96); c.lineTo(78, 96); c.stroke(); c.lineCap = 'butt';
  },
  gear(c) {
    shadow(c, 50);
    c.save(); c.translate(36, 62); c.rotate(-.25); c.fillStyle = '#e5484d'; rr(c, -6, -52, 12, 104, 6); c.fill(); c.fillStyle = '#fff'; c.fillRect(-6, -10, 12, 6); c.restore();
    c.save(); c.translate(52, 62); c.rotate(-.25); c.fillStyle = '#3f8ee0'; rr(c, -6, -52, 12, 104, 6); c.fill(); c.fillStyle = '#fff'; c.fillRect(-6, -10, 12, 6); c.restore();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(86, 56, 22, Math.PI, 0); c.fill(); c.fillRect(64, 56, 44, 8); c.fillStyle = '#2b2f38'; rr(c, 68, 62, 36, 12, 5); c.fill(); c.fillStyle = '#ff9f43'; rr(c, 72, 64, 28, 8, 4); c.fill();
    c.fillStyle = '#2b2f38'; rr(c, 66, 84, 40, 22, 6); c.fill(); c.fillStyle = '#5d6370'; c.fillRect(66, 98, 40, 4);
  },
  ski(c) {
    c.fillStyle = '#e6eef5'; c.beginPath(); c.moveTo(0, 30); c.lineTo(120, 96); c.lineTo(120, 120); c.lineTo(0, 120); c.fill();
    c.save(); c.translate(60, 70); c.rotate(.5);
    for (const dy of [-8, 8]) { c.fillStyle = '#e5484d'; rr(c, -52, dy - 3.5, 104, 7, 3.5); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(-52, dy - 3.5); c.quadraticCurveTo(-62, dy - 4, -60, dy - 12); c.lineTo(-56, dy - 3); c.closePath(); c.fill(); c.fillStyle = '#2b2f38'; c.fillRect(-8, dy - 5, 16, 10); }
    c.restore();
    c.strokeStyle = '#5d6370'; c.lineWidth = 3; c.beginPath(); c.moveTo(30, 12); c.lineTo(46, 98); c.moveTo(42, 10); c.lineTo(62, 96); c.stroke();
    c.fillStyle = '#2b2f38'; rr(c, 26, 8, 8, 12, 3); c.fill(); rr(c, 38, 6, 8, 12, 3); c.fill();
  },
  snowboard(c) {
    c.fillStyle = '#e6eef5'; c.beginPath(); c.moveTo(0, 40); c.lineTo(120, 100); c.lineTo(120, 120); c.lineTo(0, 120); c.fill();
    c.save(); c.translate(60, 60); c.rotate(-.7);
    c.fillStyle = '#7a5ae0'; rr(c, -56, -14, 112, 28, 14); c.fill(); c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-30, -14); c.lineTo(-10, 14); c.lineTo(4, 14); c.lineTo(-16, -14); c.closePath(); c.fill(); c.fillStyle = '#ff7ab0'; c.beginPath(); c.moveTo(10, -14); c.lineTo(30, 14); c.lineTo(40, 14); c.lineTo(20, -14); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; rr(c, -34, -9, 14, 18, 4); c.fill(); rr(c, 20, -9, 14, 18, 4); c.fill();
    c.restore();
    sparkle(c, 98, 24, 8, '#9fd3f0');
  },
  beginner(c) {
    c.fillStyle = '#e8f6ea'; circ(c, 60, 60, 50); c.fill(); c.strokeStyle = '#2bb35a'; c.lineWidth = 5; circ(c, 60, 60, 50); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(60, 98); c.quadraticCurveTo(26, 72, 34, 30); c.quadraticCurveTo(54, 44, 60, 98); c.fill();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 98); c.quadraticCurveTo(94, 72, 86, 30); c.quadraticCurveTo(66, 44, 60, 98); c.fill();
    c.strokeStyle = '#1f8a45'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 96); c.lineTo(80, 42); c.stroke(); c.strokeStyle = '#d9a520'; c.beginPath(); c.moveTo(60, 96); c.lineTo(40, 42); c.stroke();
  },
  size(c) {
    shadow(c, 46);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(20, 50); c.lineTo(48, 50); c.lineTo(52, 74); c.lineTo(92, 80); c.quadraticCurveTo(102, 84, 100, 96); c.lineTo(18, 96); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; c.fillRect(16, 94, 86, 8); c.fillStyle = '#fff'; for (let i = 0; i < 3; i++) c.fillRect(30 + i * 9, 56 + i * 6, 14, 3);
    c.fillStyle = '#ffd24a'; c.fillRect(8, 106, 104, 10); c.fillStyle = '#8a6a1a'; for (let x = 12; x < 112; x += 8) c.fillRect(x, 106, 2, x % 16 === 12 ? 7 : 4);
    c.fillStyle = '#fff'; rr(c, 60, 14, 50, 26, 6); c.fill(); c.strokeStyle = '#3f8ee0'; c.lineWidth = 2; rr(c, 60, 14, 50, 26, 6); c.stroke(); c.fillStyle = '#2b2f38'; c.font = 'bold 17px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('250', 85, 28);
  },
  helmet(c) {
    shadow(c, 42);
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(60, 70, 42, Math.PI, 0); c.lineTo(102, 86); c.lineTo(18, 86); c.closePath(); c.fill();
    c.fillStyle = '#b8352a'; c.fillRect(18, 80, 84, 8); c.fillStyle = '#2b2f38'; for (const x of [40, 60, 80]) { rr(c, x - 4, 36, 8, 14, 4); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, 42, 44, 12, 7); c.fill();
    c.strokeStyle = '#2b2f38'; c.lineWidth = 3; c.beginPath(); c.moveTo(26, 88); c.quadraticCurveTo(30, 108, 50, 104); c.moveTo(94, 88); c.quadraticCurveTo(90, 108, 70, 104); c.stroke();
  },
  goggles(c) {
    c.strokeStyle = '#2b2f38'; c.lineWidth = 8; c.beginPath(); c.moveTo(6, 56); c.quadraticCurveTo(60, 40, 114, 56); c.stroke();
    c.fillStyle = '#2b2f38'; rr(c, 18, 36, 84, 46, 22); c.fill();
    const g = c.createLinearGradient(0, 40, 0, 78); g.addColorStop(0, '#ffb347'); g.addColorStop(.5, '#ff7ab0'); g.addColorStop(1, '#7a5ae0');
    c.fillStyle = g; rr(c, 24, 42, 72, 34, 17); c.fill();
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(34, 50); c.lineTo(52, 50); c.lineTo(42, 68); c.lineTo(30, 66); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(52, 82); c.lineTo(60, 70); c.lineTo(68, 82); c.closePath(); c.fill();
  },
  gloves(c) {
    shadow(c, 44);
    const glove = (x, flip, col) => { c.save(); c.translate(x, 0); c.scale(flip, 1); c.fillStyle = col; rr(c, -18, 30, 36, 56, 14); c.fill(); c.beginPath(); c.ellipse(-20, 62, 9, 15, -.5, 0, TAU); c.fill(); c.fillStyle = '#fff'; rr(c, -19, 82, 38, 18, 6); c.fill(); c.fillStyle = shade(col, -.2); c.fillRect(-6, 30, 2, 40); c.restore(); };
    glove(38, 1, '#3f8ee0'); glove(82, -1, '#3f8ee0');
    snowFlake(c, 60, 20, 10, '#9fd3f0');
  },
  fee(c) {
    shadow(c, 46);
    c.save(); c.translate(60, 60); c.rotate(-.18);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-44, -26); c.lineTo(30, -26); c.lineTo(48, 0); c.lineTo(30, 26); c.lineTo(-44, 26); c.closePath(); c.fill();
    c.fillStyle = '#fff'; circ(c, 30, 0, 6); c.fill();
    c.fillStyle = '#8a5a1a'; c.font = `bold 21px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', -24, 1); c.font = 'bold 15px "Be Vietnam Pro",sans-serif'; c.fillText('/1일', 6, 2);
    c.restore();
    c.save(); c.translate(84, 98); c.rotate(-.5); c.fillStyle = '#e5484d'; rr(c, -3, -18, 6, 36, 3); c.fill(); c.restore();
  },
  firstaid(c) {
    c.fillStyle = '#fff'; rr(c, 14, 30, 92, 76, 10); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 3; rr(c, 14, 30, 92, 76, 10); c.stroke();
    c.fillStyle = '#9aa7b5'; rr(c, 44, 18, 32, 16, 6); c.fill(); c.fillStyle = '#fff'; rr(c, 50, 22, 20, 10, 4); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(52, 46, 16, 44); c.fillRect(38, 60, 44, 16);
  },
  ankle(c) { c.fillStyle = '#eaf4fb'; rr(c, 8, 4, 104, 112, 14); c.fill(); legShape(c, [56, 90, 9]); },
  knee(c) { c.fillStyle = '#eaf4fb'; rr(c, 8, 4, 104, 112, 14); c.fill(); legShape(c, [54, 58, 10]); },
  waist(c) {
    c.fillStyle = '#eaf4fb'; rr(c, 8, 4, 104, 112, 14); c.fill();
    c.fillStyle = '#ff9f43'; rr(c, 34, 26, 52, 52, 16); c.fill(); c.fillStyle = '#3f6fb5'; rr(c, 36, 74, 48, 36, 6); c.fill(); c.fillStyle = '#5a3a2a'; c.fillRect(36, 72, 48, 6);
    c.fillStyle = '#f6d0b5'; circ(c, 60, 18, 13); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 15, 13.5, Math.PI, 0); c.fill();
    c.fillStyle = '#f6d0b5'; circ(c, 30, 70, 6); c.fill(); circ(c, 90, 70, 6); c.fill(); c.fillStyle = '#ff9f43'; rr(c, 24, 34, 12, 34, 6); c.fill(); rr(c, 84, 34, 12, 34, 6); c.fill();
    c.fillStyle = 'rgba(229,72,77,.35)'; ell(c, 60, 72, 30, 12); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 3; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(60 + s * 32, 64); c.lineTo(60 + s * 42, 58); c.moveTo(60 + s * 32, 74); c.lineTo(60 + s * 44, 76); c.stroke(); }
  },
  sprain(c) {
    c.fillStyle = '#eaf4fb'; rr(c, 8, 4, 104, 112, 14); c.fill(); legShape(c, [56, 90, 9]);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, 70); c.lineTo(92, 64); c.lineTo(88, 76); c.lineTo(102, 72); c.stroke(); c.beginPath(); c.moveTo(28, 76); c.lineTo(18, 70); c.lineTo(22, 82); c.lineTo(12, 80); c.stroke(); c.lineCap = 'butt';
  },
  swollen(c) {
    c.fillStyle = '#eaf4fb'; rr(c, 8, 4, 104, 112, 14); c.fill(); legShape(c, null);
    c.fillStyle = '#f2a08a'; ell(c, 54, 92, 20, 13); c.fill(); c.fillStyle = 'rgba(229,72,77,.5)'; ell(c, 54, 92, 13, 8); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, 48, 87, 5, 3); c.fill();
    c.fillStyle = '#e5484d'; c.font = 'bold 20px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.fillText('!', 92, 80);
  },
  xray(c) {
    c.fillStyle = '#1f2838'; rr(c, 14, 6, 92, 108, 8); c.fill(); c.strokeStyle = '#5d6b7a'; c.lineWidth = 3; rr(c, 14, 6, 92, 108, 8); c.stroke();
    c.fillStyle = '#dfeaf2'; c.globalAlpha = .9;
    rr(c, 48, 14, 14, 56, 6); c.fill(); ell(c, 55, 72, 10, 8); c.fill(); rr(c, 50, 76, 10, 20, 4); c.fill(); rr(c, 46, 94, 30, 9, 4); c.fill(); rr(c, 62, 14, 6, 56, 3); c.fill();
    c.globalAlpha = 1; c.fillStyle = 'rgba(160,210,240,.25)'; c.fillRect(18, 10, 84, 30);
  },
  cast(c) {
    c.fillStyle = '#eaf4fb'; rr(c, 8, 4, 104, 112, 14); c.fill(); legShape(c, null);
    c.fillStyle = '#ffffff'; rr(c, 38, 60, 30, 40, 6); c.fill(); rr(c, 40, 88, 48, 22, 8); c.fill();
    c.strokeStyle = '#d6dde5'; c.lineWidth = 2; for (let y = 64; y < 108; y += 7) { c.beginPath(); c.moveTo(40, y); c.lineTo(66, y + 3); c.stroke(); }
    c.fillStyle = '#3f8ee0'; c.font = `bold 11px ${KFONT}`; c.textAlign = 'center'; c.fillText('♡', 54, 80);
  },
  prescription(c) {
    c.fillStyle = '#fff'; rr(c, 18, 8, 76, 102, 6); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 18, 8, 76, 102, 6); c.stroke();
    c.fillStyle = '#2bb35a'; c.fillRect(18, 8, 76, 18); c.fillStyle = '#fff'; c.font = `bold 13px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('처방전', 56, 18);
    c.fillStyle = '#9aa7b5'; for (let i = 0; i < 5; i++) c.fillRect(28, 36 + i * 12, i % 2 ? 40 : 54, 4);
    c.fillStyle = '#e5484d'; circ(c, 78, 94, 9); c.fill();
    c.save(); c.translate(96, 70); c.rotate(.5); c.fillStyle = '#ffd24a'; rr(c, -12, -6, 24, 12, 6); c.fill(); c.fillStyle = '#fff'; rr(c, 0, -6, 12, 12, 6); c.fill(); c.restore();
  },
  lostbox(c) {
    shadow(c, 50);
    c.fillStyle = '#d9a86a'; c.fillRect(14, 50, 92, 56); c.fillStyle = '#c4904f'; c.beginPath(); c.moveTo(10, 50); c.lineTo(110, 50); c.lineTo(100, 38); c.lineTo(20, 38); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 22, 22, 26, 30, 10); c.fill(); c.fillStyle = '#fff'; rr(c, 22, 44, 26, 8, 3); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(76, 40, 16, Math.PI, 0); c.fill(); c.fillRect(58, 38, 36, 6);
    c.save(); c.translate(56, 30); c.rotate(-.3); c.fillStyle = '#2b2f38'; rr(c, -4, -18, 8, 28, 3); c.fill(); c.restore();
    c.fillStyle = '#fff'; rr(c, 40, 68, 40, 24, 4); c.fill(); c.fillStyle = '#e5484d'; c.font = 'bold 20px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 60, 81);
  },
  lost(c) {
    c.fillStyle = 'rgba(0,0,0,.08)'; ell(c, 60, 98, 38, 7); c.fill();
    c.setLineDash([6, 5]); c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; rr(c, 30, 60, 60, 38, 8); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#ffd24a'; circ(c, 60, 34, 22); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 30px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 60, 36);
    c.fillStyle = '#f6d0b5'; circ(c, 18, 74, 9); c.fill(); circ(c, 102, 74, 9); c.fill();
  },
  wallet(c) {
    shadow(c, 46);
    c.fillStyle = '#2b2f38'; rr(c, 14, 34, 92, 66, 10); c.fill(); c.fillStyle = '#3a3f4b'; rr(c, 14, 34, 92, 30, 10); c.fill();
    c.fillStyle = '#4a5160'; rr(c, 70, 54, 40, 26, 8); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 84, 67, 5); c.fill();
    c.fillStyle = '#7fd3ff'; c.fillRect(24, 26, 34, 14); c.fillStyle = '#ff9ac1'; c.fillRect(30, 22, 34, 12);
    c.strokeStyle = 'rgba(255,255,255,.2)'; c.setLineDash([4, 3]); c.lineWidth = 1.5; rr(c, 19, 39, 82, 56, 7); c.stroke(); c.setLineDash([]);
  },
  leftbehind(c) {
    c.fillStyle = '#e6eef5'; c.fillRect(0, 84, 120, 36);
    c.fillStyle = '#5d6370'; c.fillRect(14, 30, 4, 60); c.fillStyle = '#3f8ee0'; rr(c, 10, 66, 52, 10, 3); c.fill(); rr(c, 10, 40, 8, 34, 3); c.fill();
    c.fillStyle = '#2b2f38'; rr(c, 30, 56, 24, 12, 3); c.fill();
    c.strokeStyle = '#5d6370'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 14); c.lineTo(120, 30); c.stroke(); c.beginPath(); c.moveTo(16, 16); c.lineTo(16, 32); c.stroke();
    c.fillStyle = '#ff9f43'; rr(c, 76, 50, 22, 36, 9); c.fill(); c.fillStyle = '#f6d0b5'; circ(c, 87, 40, 10); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(87, 37, 10.5, Math.PI, 0); c.fill();
    c.fillStyle = '#2b2f38'; c.fillRect(78, 86, 7, 12); c.fillRect(90, 86, 7, 12);
    c.fillStyle = '#e5484d'; c.font = 'bold 18px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.fillText('!', 42, 50);
  },
  shape(c) {
    c.fillStyle = '#e5484d'; circ(c, 32, 36, 20); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(66, 16, 40, 40);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(32, 64); c.lineTo(56, 106); c.lineTo(8, 106); c.closePath(); c.fill();
    star(c, 86, 86, 22, 10, '#2bb35a');
  },
  inside(c) {
    shadow(c, 46);
    c.fillStyle = '#8a5a3a'; rr(c, 14, 44, 92, 62, 10); c.fill();
    c.fillStyle = '#7fd3ff'; c.save(); c.translate(42, 40); c.rotate(-.2); c.fillRect(-16, -14, 32, 22); c.restore();
    c.fillStyle = '#ffd24a'; c.save(); c.translate(74, 38); c.rotate(.15); c.fillRect(-14, -14, 28, 22); c.restore();
    c.fillStyle = '#a8784e'; rr(c, 14, 54, 92, 52, 10); c.fill(); c.fillStyle = '#6b4a2e'; c.fillRect(14, 54, 92, 5);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 72); c.lineTo(60, 96); c.moveTo(60, 72); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 70); c.lineTo(60, 94); c.moveTo(50, 84); c.lineTo(60, 94); c.lineTo(70, 84); c.stroke(); c.lineCap = 'butt';
  },
  idpaper(c) {
    shadow(c, 46);
    c.fillStyle = '#fff'; rr(c, 10, 28, 100, 64, 8); c.fill(); c.strokeStyle = '#3f8ee0'; c.lineWidth = 3; rr(c, 10, 28, 100, 64, 8); c.stroke();
    c.fillStyle = '#3f8ee0'; c.fillRect(10, 28, 100, 12);
    c.fillStyle = '#e9eef3'; rr(c, 18, 46, 32, 38, 4); c.fill(); c.fillStyle = '#f6d0b5'; circ(c, 34, 60, 9); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(34, 57, 9.5, Math.PI, 0); c.fill(); c.fillStyle = '#ff9f43'; rr(c, 24, 70, 20, 12, 5); c.fill();
    c.fillStyle = '#9aa7b5'; for (let i = 0; i < 4; i++) c.fillRect(58, 50 + i * 9, i === 0 ? 40 : 30, 4);
    c.fillStyle = '#e5484d'; circ(c, 96, 82, 6); c.fill();
  },
  pickup(c) {
    c.fillStyle = '#e6eef5'; c.fillRect(0, 92, 120, 28);
    c.fillStyle = '#2bb35a'; rr(c, 22, 76, 32, 18, 6); c.fill(); c.fillStyle = '#fff'; c.fillRect(22, 84, 32, 3);
    c.fillStyle = '#f6d0b5'; c.beginPath(); c.moveTo(58, 20); c.lineTo(78, 20); c.lineTo(78, 56); c.quadraticCurveTo(80, 70, 66, 76); c.lineTo(50, 76); c.quadraticCurveTo(40, 72, 44, 62); c.lineTo(58, 56); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(56, 8, 24, 16);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 66); c.lineTo(26, 58); c.moveTo(42, 64); c.lineTo(42, 54); c.moveTo(16, 72); c.lineTo(8, 66); c.stroke(); c.lineCap = 'butt';
  }
});

// ───── đồ vật khu trượt tuyết (gốc toạ độ = chân giữa) ─────
const _treeBase5 = ART.tree;
ART.tree = function (c, kind, seed) {
  if (kind === 'snowpine') {
    const r = rng(seed);
    c.fillStyle = 'rgba(60,80,110,.22)'; ell(c, 4, 2, 30, 8); c.fill();
    c.fillStyle = '#6b4a3a'; c.fillRect(-4, -22, 8, 22);
    const tiers = [[0, -24, 40, 38], [0, -54, 33, 36], [0, -82, 25, 33], [0, -106, 16, 28]];
    for (const [x, y, w, h] of tiers) {
      c.fillStyle = '#2f6b4f'; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x, y - h); c.lineTo(x + w, y); c.closePath(); c.fill();
      c.fillStyle = '#24573f'; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + w, y); c.lineTo(x + w * .2, y); c.closePath(); c.fill();
      // tuyết đọng trên tầng lá
      // mũ tuyết trên đỉnh tầng và vài cục tuyết đọng ở mép cành
      const sh = h * (.42 + r() * .1);
      c.fillStyle = '#f7fbff'; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + w * sh / h, y - h + sh);
      for (let k = 0; k < 3; k++) { const px = x + w * sh / h - (k + 1) * (2 * w * sh / h) / 3; c.quadraticCurveTo(px + w * sh / h / 3, y - h + sh + 5 + r() * 4, px, y - h + sh); }
      c.closePath(); c.fill();
      for (const sx of [-1, 1]) { c.fillStyle = '#f7fbff'; ell(c, x + sx * w * .78, y - 3, w * .2, 3.2); c.fill(); }
      c.fillStyle = 'rgba(160,190,220,.55)'; ell(c, x + w * .78, y - 1.5, w * .18, 1.4); c.fill();
    }
    c.fillStyle = '#fff'; circ(c, 0, -134, 3); c.fill();
    return;
  }
  return _treeBase5(c, kind, seed);
};
function snowRoof(c, x0, x1, y, depth = 10) {
  c.fillStyle = '#f7fbff'; c.beginPath(); c.moveTo(x0 - 4, y + 2);
  for (let x = x0; x <= x1; x += 14) c.quadraticCurveTo(x + 7, y - depth, x + 14, y - depth * .55);
  c.lineTo(x1 + 4, y + 2); c.closePath(); c.fill();
  c.fillStyle = 'rgba(150,185,215,.55)'; c.fillRect(x0 - 2, y, x1 - x0 + 4, 2.5);
}
function icicles(c, x0, x1, y, seed) {
  const r = rng(seed); c.fillStyle = 'rgba(205,235,250,.95)';
  for (let x = x0; x < x1; x += 7 + r() * 6) { const l = 6 + r() * 16; c.beginPath(); c.moveTo(x - 2.2, y); c.lineTo(x + 2.2, y); c.lineTo(x, y + l); c.closePath(); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.8)'; for (let x = x0 + 3; x < x1; x += 22) c.fillRect(x - .6, y + 1, 1.2, 5);
}
Object.assign(ART, {
  chalet(c, o) {
    const w = o.w || 190, h = o.h || 120, col = o.col || '#c98a5a', roof = o.roof || '#7a4a32';
    c.fillStyle = 'rgba(40,60,90,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 9);
    // tường gỗ
    c.fillStyle = col; c.fillRect(-w / 2, -h, w, h);
    c.strokeStyle = shade(col, -.22); c.lineWidth = 1.4; for (let y = -h + 9; y < 0; y += 9) { c.beginPath(); c.moveTo(-w / 2, y); c.lineTo(w / 2, y); c.stroke(); }
    c.fillStyle = shade(col, -.3); for (const x of [-w / 2, w / 2 - 7]) c.fillRect(x, -h, 7, h);
    // mái dốc phủ tuyết
    const ry = -h - 4, peak = -h - 74;
    c.fillStyle = roof; c.beginPath(); c.moveTo(-w / 2 - 18, ry); c.lineTo(0, peak); c.lineTo(w / 2 + 18, ry); c.closePath(); c.fill();
    c.fillStyle = '#f7fbff'; c.beginPath(); c.moveTo(-w / 2 - 20, ry + 2); c.lineTo(0, peak - 4); c.lineTo(w / 2 + 20, ry + 2); c.lineTo(w / 2 + 10, ry - 6); c.lineTo(0, peak + 8); c.lineTo(-w / 2 - 10, ry - 6); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-w / 2 - 20, ry + 2); for (let x = -w / 2 - 20; x < w / 2 + 20; x += 16) c.quadraticCurveTo(x + 8, ry + 9, x + 16, ry + 2); c.lineTo(w / 2 + 10, ry - 6); c.lineTo(-w / 2 - 10, ry - 6); c.closePath(); c.fill();
    icicles(c, -w / 2 - 14, w / 2 + 14, ry + 5, w + h);
    // ống khói
    c.fillStyle = '#8a8f98'; c.fillRect(w / 4, peak + 26, 16, 26); snowRoof(c, w / 4, w / 4 + 16, peak + 26, 6);
    // cửa sổ tam giác trên đầu hồi
    c.fillStyle = '#ffe9a8'; c.beginPath(); c.moveTo(-18, ry - 8); c.lineTo(0, peak + 22); c.lineTo(18, ry - 8); c.closePath(); c.fill(); c.strokeStyle = '#5a3a24'; c.lineWidth = 2; c.stroke();
    // biển hiệu
    koSign(c, 0, -h + 24, Math.min(w - 30, 32 + o.sign.length * 22), 28, o.sb || '#5b3a24', o.sf || '#fff', o.sign, 19);
    // cửa và cửa sổ
    const gy = -h + 46;
    c.fillStyle = '#5a3a24'; rr(c, -17, gy + 10, 34, -gy - 10, 3); c.fill(); c.fillStyle = '#ffe9a8'; c.fillRect(-11, gy + 16, 22, 16); c.fillStyle = '#ffd24a'; c.fillRect(9, gy + 40, 3, 6);
    for (const x of [-w / 2 + 16, w / 2 - 56]) {
      c.fillStyle = '#5a3a24'; c.fillRect(x - 3, gy + 6, 46, 40); c.fillStyle = '#ffe9a8'; c.fillRect(x, gy + 9, 40, 34);
      c.strokeStyle = '#5a3a24'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x + 20, gy + 9); c.lineTo(x + 20, gy + 43); c.moveTo(x, gy + 26); c.lineTo(x + 40, gy + 26); c.stroke();
      snowRoof(c, x - 5, x + 45, gy + 6, 5);
      if (o.kind === 'pension') { c.fillStyle = '#8a5a3a'; c.fillRect(x - 3, gy + 44, 46, 5); for (let k = 0; k < 5; k++) { circ(c, x + 3 + k * 9, gy + 42, 3.4); fillWith(c, ['#e5484d', '#fff', '#e5484d', '#2bb35a', '#fff'][k]); } }
      if (o.kind === 'rental') { c.fillStyle = ['#e5484d', '#3f8ee0', '#ffd24a', '#7a5ae0'][(x > 0) * 2]; for (let k = 0; k < 4; k++) { c.fillStyle = ['#e5484d', '#3f8ee0', '#ffd24a', '#7a5ae0'][k]; rr(c, x + 4 + k * 9, gy + 12, 5, 28, 2.5); c.fill(); } }
      if (o.kind === 'clinic') { c.fillStyle = '#fff'; c.fillRect(x + 6, gy + 12, 28, 28); c.fillStyle = '#e5484d'; c.fillRect(x + 16, gy + 15, 8, 22); c.fillRect(x + 9, gy + 22, 22, 8); }
      if (o.kind === 'lodge') { c.fillStyle = '#ff9f43'; circ(c, x + 20, gy + 30, 6); c.fill(); c.fillStyle = '#ffd24a'; circ(c, x + 20, gy + 28, 3); c.fill(); }
    }
    if (o.kind === 'clinic') { c.fillStyle = '#fff'; circ(c, w / 2 - 6, -h - 14, 14); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(w / 2 - 9, -h - 24, 6, 20); c.fillRect(w / 2 - 16, -h - 17, 20, 6); }
    // tuyết chân tường
    c.fillStyle = '#f7fbff'; c.beginPath(); c.moveTo(-w / 2 - 8, 4); for (let x = -w / 2 - 8; x < w / 2 + 8; x += 20) c.quadraticCurveTo(x + 10, -10, x + 20, 4); c.closePath(); c.fill();
  },
  skiHouse(c) {
    const w = 380, h = 200;
    c.fillStyle = 'rgba(40,60,90,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 10);
    c.fillStyle = '#e9eef3'; c.fillRect(-w / 2, -h, w, h);
    c.fillStyle = '#5d6b7a'; c.fillRect(-w / 2 - 10, -h - 14, w + 20, 16); snowRoof(c, -w / 2 - 10, w / 2 + 10, -h - 14, 9);
    // dải kính lớn hai tầng
    c.fillStyle = '#9fc6dc'; c.fillRect(-w / 2 + 14, -h + 16, w - 28, 66);
    c.strokeStyle = '#e9eef3'; c.lineWidth = 3; for (let x = -w / 2 + 14; x < w / 2 - 14; x += 38) { c.beginPath(); c.moveTo(x, -h + 16); c.lineTo(x, -h + 82); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; for (let x = -w / 2 + 20; x < w / 2 - 20; x += 76) { c.beginPath(); c.moveTo(x, -h + 18); c.lineTo(x + 20, -h + 18); c.lineTo(x, -h + 50); c.closePath(); c.fill(); }
    koSign(c, 0, -h + 104, 190, 32, '#2f5d9e', '#fff', '스키하우스', 22);
    c.fillStyle = '#e5484d'; snowFlake(c, -112, -h + 104, 10, '#2f5d9e'); snowFlake(c, 112, -h + 104, 10, '#2f5d9e');
    // tầng trệt: cửa quay và quầy
    const gy = -h + 128;
    c.fillStyle = '#d8ecf5'; c.fillRect(-w / 2 + 14, gy, w - 28, -gy - 4);
    c.fillStyle = '#5d6b7a'; c.fillRect(-w / 2 + 14, gy, w - 28, 3);
    c.fillStyle = '#3a3f4b'; rr(c, -24, gy + 6, 48, -gy - 10, 3); c.fill(); c.fillStyle = '#bfe3f7'; c.fillRect(-20, gy + 10, 18, -gy - 18); c.fillRect(2, gy + 10, 18, -gy - 18);
    // quầy đồ thất lạc bên trái
    koSign(c, -110, gy + 14, 100, 20, '#ff9f43', '#fff', '분실물 센터', 13);
    c.fillStyle = '#c9a77a'; c.fillRect(-152, gy + 48, 86, 6); for (let k = 0; k < 5; k++) { c.fillStyle = ['#3f8ee0', '#e5484d', '#ffd24a', '#2bb35a', '#2b2f38'][k]; rr(c, -148 + k * 16, gy + 34, 12, 14, 3); c.fill(); }
    // giá ván bên phải
    for (let k = 0; k < 6; k++) { c.fillStyle = ['#e5484d', '#3f8ee0', '#ffd24a', '#7a5ae0', '#2bb35a', '#ff7ab0'][k]; rr(c, 72 + k * 14, gy + 12, 7, 46, 3.5); c.fill(); }
    c.fillStyle = '#f7fbff'; c.beginPath(); c.moveTo(-w / 2 - 8, 4); for (let x = -w / 2 - 8; x < w / 2 + 8; x += 24) c.quadraticCurveTo(x + 12, -10, x + 24, 4); c.closePath(); c.fill();
  },
  liftStation(c) {
    c.fillStyle = 'rgba(40,60,90,.22)'; ell(c, 0, 3, 84, 10); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-70, -60, 140, 60); c.fillStyle = '#9fc6dc'; c.fillRect(-62, -52, 60, 30); c.fillStyle = '#ffd24a'; c.fillRect(-70, -60, 140, 6);
    c.fillStyle = '#3a3f4b'; c.fillRect(20, -150, 14, 92);
    c.fillStyle = '#e5484d'; rr(c, -40, -168, 110, 26, 6); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, 56, -155, 18); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, 56, -155, 12); c.fill(); c.fillStyle = '#2b2f38'; circ(c, 56, -155, 4); c.fill();
    snowRoof(c, -40, 70, -168, 6);
    koSign(c, -26, -38, 66, 22, '#2b2f38', '#fff', '리프트', 15);
    c.fillStyle = '#f7fbff'; c.beginPath(); c.moveTo(-78, 4); for (let x = -78; x < 78; x += 26) c.quadraticCurveTo(x + 13, -9, x + 26, 4); c.closePath(); c.fill();
  },
  liftPole(c) {
    c.fillStyle = 'rgba(40,60,90,.2)'; ell(c, 0, 2, 18, 5); c.fill();
    c.fillStyle = '#9aa0a8'; c.fillRect(-5, -186, 10, 186); c.fillStyle = '#c9ced6'; c.fillRect(-5, -186, 3, 186);
    c.fillStyle = '#3a3f4b'; c.fillRect(-26, -194, 52, 8); c.fillStyle = '#2b2f38'; circ(c, -22, -190, 4); c.fill(); circ(c, 22, -190, 4); c.fill();
    c.fillStyle = '#f7fbff'; ell(c, 0, 0, 14, 5); c.fill();
  },
  liftChair(c, rider, t) {
    c.strokeStyle = '#3a3f4b'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 30); c.stroke();
    c.fillStyle = '#3a3f4b'; c.fillRect(-14, 30, 28, 3); c.fillStyle = '#e5484d'; rr(c, -16, 32, 32, 7, 3); c.fill(); rr(c, -16, 18, 4, 16, 2); c.fill(); rr(c, 12, 18, 4, 16, 2); c.fill();
    c.fillStyle = '#3a3f4b'; c.fillRect(-16, 18, 32, 2);
    if (rider) { c.save(); c.translate(0, 44); c.scale(.82, .82); drawChibi(c, rider, 'down', t, false); c.restore(); }
  },
  snowman(c) {
    c.fillStyle = 'rgba(60,80,110,.2)'; ell(c, 2, 2, 24, 6); c.fill();
    c.fillStyle = '#f7fbff'; circ(c, 0, -20, 21); c.fill(); c.fillStyle = 'rgba(170,200,225,.5)'; c.beginPath(); c.arc(0, -20, 21, .2, Math.PI - .2); c.fill(); c.fillStyle = '#f7fbff'; circ(c, -2, -22, 18); c.fill();
    c.fillStyle = '#f7fbff'; circ(c, 0, -50, 14); c.fill(); c.fillStyle = 'rgba(170,200,225,.45)'; c.beginPath(); c.arc(0, -50, 14, .3, Math.PI - .3); c.fill(); c.fillStyle = '#f7fbff'; circ(c, -1, -52, 12); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, -5, -54, 1.8); c.fill(); circ(c, 5, -54, 1.8); c.fill(); for (const y of [-28, -18, -8]) { circ(c, 0, y, 1.8); c.fill(); }
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(0, -50); c.lineTo(12, -47); c.lineTo(0, -46); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; rr(c, -13, -40, 26, 6, 3); c.fill(); rr(c, 4, -38, 6, 12, 2); c.fill();
    c.fillStyle = '#2b2f38'; rr(c, -11, -64, 22, 4, 2); c.fill(); c.fillRect(-7, -76, 14, 13);
    c.strokeStyle = '#6b4a2e'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-18, -30); c.lineTo(-32, -42); c.moveTo(-27, -38); c.lineTo(-30, -46); c.moveTo(18, -30); c.lineTo(32, -40); c.stroke();
  },
  sled(c) {
    c.fillStyle = 'rgba(60,80,110,.2)'; ell(c, 0, 2, 24, 4); c.fill();
    c.strokeStyle = '#5d6370'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-22, 0); c.lineTo(18, 0); c.quadraticCurveTo(26, 0, 24, -8); c.stroke();
    c.fillStyle = '#e5484d'; rr(c, -22, -12, 40, 8, 3); c.fill(); c.fillStyle = '#b8352a'; for (const x of [-16, -4, 8]) c.fillRect(x, -6, 3, 6);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(18, -8); c.quadraticCurveTo(30, -2, 26, 10); c.stroke();
  },
  skiRack(c) {
    c.fillStyle = 'rgba(60,80,110,.2)'; ell(c, 0, 2, 46, 6); c.fill();
    c.fillStyle = '#6b4a2e'; c.fillRect(-44, -40, 88, 6); c.fillRect(-44, -14, 88, 5); c.fillRect(-42, -40, 5, 40); c.fillRect(37, -40, 5, 40);
    for (let k = 0; k < 7; k++) { c.fillStyle = ['#e5484d', '#3f8ee0', '#ffd24a', '#7a5ae0', '#2bb35a', '#ff7ab0', '#2b2f38'][k]; c.save(); c.translate(-34 + k * 11.5, -2); c.rotate(-.08); rr(c, -3, -62, 6, 62, 3); c.fill(); c.restore(); }
    snowRoof(c, -44, 44, -40, 4);
  },
  slopeFence(c, o) {
    const L = o.len;
    c.fillStyle = 'rgba(60,80,110,.15)'; c.fillRect(-L / 2, -2, L, 5);
    c.fillStyle = 'rgba(255,140,40,.85)'; c.fillRect(-L / 2, -26, L, 20);
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1; for (let x = -L / 2; x < L / 2; x += 6) { c.beginPath(); c.moveTo(x, -26); c.lineTo(x + 6, -6); c.moveTo(x + 6, -26); c.lineTo(x, -6); c.stroke(); }
    c.fillStyle = '#5d6370'; for (let x = -L / 2; x <= L / 2; x += 40) c.fillRect(x - 1.5, -30, 3, 30);
  },
  trailSign(c) {
    c.fillStyle = 'rgba(60,80,110,.2)'; ell(c, 0, 2, 14, 4); c.fill();
    c.fillStyle = '#6b4a2e'; c.fillRect(-2.5, -60, 5, 60);
    c.fillStyle = '#fff'; rr(c, -22, -88, 44, 32, 4); c.fill(); c.strokeStyle = '#2b2f38'; c.lineWidth = 2; rr(c, -22, -88, 44, 32, 4); c.stroke();
    c.fillStyle = '#2bb35a'; circ(c, -10, -72, 7); c.fill(); c.fillStyle = '#3f8ee0'; c.fillRect(2, -79, 13, 13);
    snowRoof(c, -22, 22, -88, 4);
  },
  rabbit(c, t, moving) {
    const hop = moving ? Math.abs(Math.sin(t * 9)) * 5 : 0, tw = Math.sin(t * 6) * .12;
    c.fillStyle = 'rgba(60,80,110,.22)'; ell(c, 0, 1, 10, 3); c.fill();
    c.fillStyle = '#ffffff'; ell(c, -2, -8 - hop, 10, 8); c.fill();
    c.fillStyle = '#f2f4f8'; circ(c, -11, -9 - hop, 4); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 6, -14 - hop, 6.5); c.fill();
    c.save(); c.translate(5, -19 - hop); c.rotate(-.25 + tw); c.fillStyle = '#fff'; ell(c, 0, -8, 2.6, 8); c.fill(); c.fillStyle = '#ffc4d4'; ell(c, 0, -8, 1.2, 6); c.fill(); c.restore();
    c.save(); c.translate(8, -19 - hop); c.rotate(.15 - tw); c.fillStyle = '#f2f4f8'; ell(c, 0, -7, 2.4, 7); c.fill(); c.restore();
    c.fillStyle = '#e5484d'; circ(c, 9, -15 - hop, 1.4); c.fill(); c.fillStyle = '#ff9ab0'; circ(c, 12.2, -13 - hop, .9); c.fill();
    c.fillStyle = 'rgba(150,170,200,.5)'; ell(c, -2, -3 - hop * .3, 7, 2); c.fill();
  },
  skierShape(c, L, dx, t) {
    // ván dưới chân, rồi người cầm gậy hơi nghiêng theo hướng trượt
    c.save(); c.rotate(dx * .08);
    c.fillStyle = 'rgba(60,80,110,.25)'; ell(c, 0, 1, 16, 4); c.fill();
    c.fillStyle = L.top; for (const oy of [-1.5, 2]) { rr(c, -17, oy - 1.2, 34, 2.6, 1.3); c.fill(); }
    drawChibi(c, L, dx > 0 ? 'right' : 'left', t, false);
    c.restore();
    c.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 1; i < 4; i++) { circ(c, -dx * i * 7, 2 - i * 2.5, 3 - i * .6); c.fill(); }
  }
});
