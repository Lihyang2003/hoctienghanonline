// Hình vẽ cho Vùng 6 (Phố Myeongdong): nhân vật, nghề nghiệp, ngân hàng, chỉ đường, màu sắc, nhà phố, xe đồ ăn, ga tàu điện, chim sẻ
Object.assign(LOOK, {
  hana: { skin: '#f8d5bd', hair: '#3a2420', style: 'bob', top: '#e8eef5', bot: '#2f3a55', vest: '#c9402a', mic: true },
  yoon: { skin: '#f3cbb0', hair: '#1f1a1d', style: 'short', top: '#e9eef5', bot: '#2f3540', vest: '#2f5d9e', tie: '#ffd24a', glasses: true },
  cho: { skin: '#eec5a8', hair: '#2b2020', style: 'short', top: '#2b3f66', bot: '#1f2b45', policeHat: true, badge: true, iconS: 1.8 },
  ara: { skin: '#f9d8c2', hair: '#6b3a2a', style: 'long', top: '#ff9ac1', bot: '#f4f6f8', dress: true, clip: '#3f8ee0' },
  shin: { skin: '#ecc3a3', hair: '#e3ded8', style: 'short', top: '#7a5ea8', bot: '#4a4a52', mustache: true, beret: '#c9402a', palette: true },
  chef: { skin: '#f0c8ab', hair: '#2b2020', style: 'short', top: '#ffffff', bot: '#3a3f4b', chefHat: true, apron: '#f2f2f2', iconS: 1.62 },
  singer: { skin: '#f8d5bd', hair: '#2b2128', style: 'pony', top: '#b38cf0', bot: '#2b2230', dress: true, mic: true, clip: '#ffd24a' },
  actor: { skin: '#f3cbb0', hair: '#231c1c', style: 'spiky', top: '#2b2230', bot: '#2b2230', shades: true, shirt: true },
  driver: { skin: '#f0c8ab', hair: '#1f1a1d', style: 'short', top: '#5d7fa3', bot: '#2f3540', cap: '#2f4a73', wheel: true, iconS: 1.9 },
  wk1: { skin: '#f8d5bd', hair: '#2b2128', style: 'long', top: '#ffd24a', bot: '#3a4f7a', bag: '#e5484d' },
  wk2: { skin: '#f3cbb0', hair: '#231c1c', style: 'short', top: '#4cb08c', bot: '#38404d', bag: '#ffd24a' },
  wk3: { skin: '#f9d8c2', hair: '#4a2f2a', style: 'bob', top: '#f08c6a', bot: '#f4f6f8', dress: true, bag: '#3f8ee0' },
  wk4: { skin: '#eec5a8', hair: '#1f1a1d', style: 'spiky', top: '#3f8ee0', bot: '#2e3a4f', bag: '#ff9ac1' }
});

// đồ cầm tay và mũ: micro, mũ cảnh sát, mũ đầu bếp, mũ nồi, kính râm, bảng màu, vô lăng, túi mua sắm
const _chibiBase3 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase3(c, L, dir, t, walk);
  if (!(L.mic || L.policeHat || L.chefHat || L.beret || L.shades || L.palette || L.cap || L.wheel || L.bag || L.badge)) return;
  c.save();
  if (dir === 'left') c.scale(-1, 1);
  if (L.kid) c.scale(.84, .84);
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5;
  const by = -bob, hy = -38 - bob, back = dir === 'up', side = dir === 'left' || dir === 'right';
  const hx = side ? .5 : 10, hyy = by - 15;
  if (L.badge && !back && !side) { c.fillStyle = '#ffd24a'; star(c, -4.5, by - 23, 2.6, 1.2, '#ffd24a'); }
  if (L.bag && !back) { c.strokeStyle = shade(L.bag, -.3); c.lineWidth = 1.2; c.beginPath(); c.moveTo(hx - 2, hyy); c.lineTo(hx - 2, hyy + 3); c.moveTo(hx + 4, hyy); c.lineTo(hx + 4, hyy + 3); c.stroke(); c.fillStyle = L.bag; rr(c, hx - 4, hyy + 3, 10, 10, 2); c.fill(); }
  if (L.mic && !back) { c.fillStyle = '#2b2b30'; c.save(); c.translate(hx, hyy + 1); c.rotate(-.5); c.fillRect(-1.3, -10, 2.6, 10); c.fillStyle = '#6b7685'; circ(c, 0, -11, 3.2); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; circ(c, -1, -12, 1); c.fill(); c.restore(); }
  if (L.palette && !back) { c.fillStyle = '#d9a774'; ell(c, hx + 1, hyy + 2, 7, 5); c.fill(); for (const [dx, dy, col] of [[-3, 0, '#e5484d'], [0, -2.5, '#ffd24a'], [3, -1, '#3f8ee0'], [3, 2.5, '#2bb35a']]) { c.fillStyle = col; circ(c, hx + 1 + dx, hyy + 2 + dy, 1.4); c.fill(); } }
  if (L.wheel && !back && !side) { c.strokeStyle = '#2b2b30'; c.lineWidth = 2.4; circ(c, 0, by - 18, 8); c.stroke(); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-8, by - 18); c.lineTo(8, by - 18); c.moveTo(0, by - 18); c.lineTo(0, by - 10); c.stroke(); }
  if (L.shades && !back) {
    c.fillStyle = '#1f1a1d'; const xs = side ? [6] : [-4.8, 4.8];
    for (const x of xs) { rr(c, x - 3.8, hy + .2, 7.6, 4.6, 2); c.fill(); }
    if (!side) { c.fillRect(-1.2, hy + 1, 2.4, 1); }
    c.fillStyle = 'rgba(255,255,255,.5)'; for (const x of xs) c.fillRect(x - 2.6, hy + 1, 2, 1);
  }
  if (L.policeHat) {
    c.fillStyle = '#1f2b45'; ell(c, 0, hy - 9, 15, 6); c.fill(); rr(c, -12, hy - 18, 24, 9, 4); c.fill();
    c.fillStyle = '#2b3f66'; ell(c, 0, hy - 18, 13, 3.5); c.fill();
    if (!back) { c.fillStyle = '#1f1a1d'; ell(c, 0, hy - 6.5, 11, 2.6); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 0, hy - 13.5, 2.8); c.fill(); c.fillStyle = '#c9a227'; c.fillRect(-11, hy - 10.5, 22, 1.6); }
  }
  if (L.chefHat) {
    c.fillStyle = '#fff'; rr(c, -11, hy - 18, 22, 10, 2); c.fill();
    circ(c, -7, hy - 22, 6.5); c.fill(); circ(c, 0, hy - 25, 7.5); c.fill(); circ(c, 7, hy - 22, 6.5); c.fill();
    c.strokeStyle = 'rgba(150,160,175,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-11, hy - 11); c.lineTo(11, hy - 11); c.stroke();
  }
  if (L.beret) {
    c.fillStyle = L.beret; ell(c, -2, hy - 11, 15, 6.5); c.fill();
    c.fillStyle = shade(L.beret, -.25); circ(c, 1, hy - 17.5, 1.8); c.fill();
  }
  if (L.cap) {
    c.fillStyle = L.cap; c.beginPath(); c.arc(0, hy - 6, 14.5, Math.PI, 0); c.fill();
    if (!back) { c.fillStyle = shade(L.cap, -.2); ell(c, side ? 9 : 0, hy - 5.5, side ? 9 : 12, 3); c.fill(); c.fillStyle = '#ffd24a'; rr(c, -3, hy - 15, 6, 4, 1); c.fill(); }
  }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
function shirtShape(c, x, y, s, col, out) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.moveTo(-14, -30); c.lineTo(-34, -20); c.lineTo(-42, 0); c.lineTo(-28, 6); c.lineTo(-24, -4); c.lineTo(-24, 34); c.lineTo(24, 34); c.lineTo(24, -4); c.lineTo(28, 6); c.lineTo(42, 0); c.lineTo(34, -20); c.lineTo(14, -30); c.quadraticCurveTo(0, -18, -14, -30); c.closePath();
  c.fillStyle = col; c.fill(); c.strokeStyle = out || shade(col, -.25); c.lineWidth = 2.5; c.lineJoin = 'round'; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(-20, -8, 6, 36);
  c.restore();
}
function colorIcon(c, col, out) {
  c.fillStyle = 'rgba(0,0,0,.08)'; ell(c, 60, 104, 40, 6); c.fill();
  shirtShape(c, 52, 62, 1, col, out);
  c.fillStyle = col; c.beginPath(); c.moveTo(98, 30); for (let i = 0; i <= 10; i++) { const a = i / 10 * TAU, r = i % 2 ? 9 : 14; c.lineTo(94 + Math.cos(a) * r, 30 + Math.sin(a) * r); } c.closePath(); c.fill();
  c.strokeStyle = out || shade(col, -.25); c.lineWidth = 2; c.stroke();
}
function arrowPath(c, pts, col, w = 12) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  const [x1, y1] = pts[pts.length - 2], [x2, y2] = pts[pts.length - 1], a = Math.atan2(y2 - y1, x2 - x1);
  c.fillStyle = col; c.beginPath(); c.moveTo(x2 + Math.cos(a) * 14, y2 + Math.sin(a) * 14); c.lineTo(x2 + Math.cos(a + 2.2) * 16, y2 + Math.sin(a + 2.2) * 16); c.lineTo(x2 + Math.cos(a - 2.2) * 16, y2 + Math.sin(a - 2.2) * 16); c.closePath(); c.fill();
}
function roadCross(c) {
  c.fillStyle = '#8a929c'; c.fillRect(42, 4, 36, 112); c.fillRect(4, 42, 112, 36);
  c.fillStyle = '#ffd24a'; for (let y = 8; y < 40; y += 12) c.fillRect(59, y, 2, 7); for (let y = 82; y < 116; y += 12) c.fillRect(59, y, 2, 7); for (let x = 8; x < 40; x += 12) c.fillRect(x, 59, 7, 2); for (let x = 82; x < 116; x += 12) c.fillRect(x, 59, 7, 2);
}
Object.assign(ICONS, {
  job(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, 104, 42, 6); c.fill();
    c.strokeStyle = '#6b4a2e'; c.lineWidth = 6; rr(c, 44, 22, 32, 20, 6); c.stroke();
    c.fillStyle = '#8a5a3a'; rr(c, 16, 38, 88, 62, 10); c.fill(); c.fillStyle = '#6b4a2e'; c.fillRect(16, 62, 88, 6);
    c.fillStyle = '#ffd24a'; rr(c, 52, 56, 16, 18, 3); c.fill(); c.fillStyle = '#c98a1a'; c.fillRect(58, 63, 4, 6);
  },
  company(c) {
    c.fillStyle = '#c9ced6'; c.fillRect(4, 104, 112, 6);
    c.fillStyle = '#5d7fa3'; c.fillRect(30, 12, 60, 92); c.fillStyle = '#4a6a8c'; c.fillRect(76, 12, 14, 92);
    c.fillStyle = '#bfe0f2'; for (let y = 20; y < 88; y += 12) for (let x = 36; x < 76; x += 13) c.fillRect(x, y, 9, 7);
    c.fillStyle = '#8a95a3'; c.fillRect(6, 54, 24, 50); c.fillStyle = '#dbe7f0'; for (let y = 60; y < 98; y += 10) c.fillRect(10, y, 16, 5);
    c.fillStyle = '#2b3f66'; c.fillRect(52, 88, 16, 16);
  },
  dream(c) {
    cloudShape(c, 60, 66, 1.05);
    star(c, 60, 52, 14, 6, '#ffd24a'); star(c, 30, 30, 7, 3, '#ffd24a'); star(c, 94, 34, 6, 2.6, '#ffd24a');
    c.fillStyle = '#b38cf0'; c.beginPath(); c.arc(28, 92, 9, -1.2, 1.9); c.arc(24, 90, 7, 1.7, -1.0, true); c.fill();
  },
  exchange(c) {
    c.fillStyle = '#2bb35a'; rr(c, 10, 22, 56, 34, 5); c.fill(); c.strokeStyle = '#1f8a45'; c.lineWidth = 2; rr(c, 14, 26, 48, 26, 3); c.stroke();
    c.fillStyle = '#fff'; c.font = 'bold 18px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 38, 40);
    c.fillStyle = '#f2b33d'; circ(c, 82, 80, 22); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 82, 80, 17); c.fill(); c.fillStyle = '#b8761a'; c.font = `bold 20px ${KFONT}`; c.fillText('₩', 82, 81);
    arrowPath(c, [[72, 30], [96, 30], [96, 48]], '#3f8ee0', 6); arrowPath(c, [[48, 90], [24, 90], [24, 72]], '#e5484d', 6);
  },
  dollar(c) {
    c.save(); c.translate(60, 62); c.rotate(-.12);
    for (const [dx, dy] of [[8, 10], [0, 0]]) { c.fillStyle = dx ? '#1f8a45' : '#2bb35a'; rr(c, -48 + dx, -26 + dy, 96, 52, 5); c.fill(); }
    c.strokeStyle = '#cfe9d4'; c.lineWidth = 2; rr(c, -42, -20, 84, 40, 3); c.stroke();
    c.fillStyle = '#cfe9d4'; circ(c, 0, 0, 14); c.fill(); c.fillStyle = '#1f8a45'; c.font = 'bold 20px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 0, 1);
    c.font = 'bold 10px "Be Vietnam Pro",sans-serif'; c.fillStyle = '#fff'; c.fillText('100', -30, -10); c.fillText('100', 30, 12);
    c.restore();
  },
  bankbook(c) {
    c.fillStyle = 'rgba(0,0,0,.12)'; rr(c, 30, 20, 64, 88, 5); c.fill();
    c.fillStyle = '#2f5d9e'; rr(c, 26, 16, 64, 88, 5); c.fill(); c.fillStyle = '#244a80'; c.fillRect(26, 16, 8, 88);
    c.fillStyle = '#ffd24a'; rr(c, 42, 30, 38, 10, 2); c.fill();
    c.fillStyle = '#fff'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('통장', 61, 62);
    c.fillStyle = '#9fc3ea'; c.fillRect(44, 80, 34, 3); c.fillRect(44, 88, 26, 3);
  },
  card(c) {
    c.save(); c.translate(60, 60); c.rotate(-.15);
    c.fillStyle = 'rgba(0,0,0,.12)'; rr(c, -44, -26, 92, 58, 7); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, -48, -30, 92, 58, 7); c.fill(); c.fillStyle = '#2f6fb8'; c.fillRect(-48, -18, 92, 10);
    c.fillStyle = '#ffd24a'; rr(c, -38, 0, 16, 12, 2); c.fill(); c.strokeStyle = '#c98a1a'; c.lineWidth = 1; c.beginPath(); c.moveTo(-38, 6); c.lineTo(-22, 6); c.moveTo(-30, 0); c.lineTo(-30, 12); c.stroke();
    c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) rr(c, -14 + i * 14, 4, 10, 4, 1); c.fill();
    c.fillStyle = 'rgba(255,255,255,.8)'; rr(c, -38, 16, 40, 4, 2); c.fill();
    c.restore();
  },
  cash(c) {
    c.save(); c.translate(56, 64);
    for (const [r, dx, dy, col] of [[.2, 8, -10, '#7fb2dd'], [-.1, -4, 0, '#f2b33d'], [.05, 2, 10, '#4cb08c']]) {
      c.save(); c.translate(dx, dy); c.rotate(r); c.fillStyle = col; rr(c, -42, -20, 84, 40, 4); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; rr(c, -37, -15, 74, 30, 2); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.55)'; circ(c, 18, 0, 9); c.fill(); c.restore();
    }
    c.fillStyle = '#2b2230'; c.font = `bold 12px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('10000', -12, 10);
    c.restore();
    c.fillStyle = '#ffd24a'; circ(c, 98, 96, 12); c.fill(); c.fillStyle = '#f2b33d'; circ(c, 98, 96, 8); c.fill();
  },
  pin(c) {
    c.fillStyle = '#6b7685'; rr(c, 22, 8, 76, 104, 10); c.fill(); c.fillStyle = '#2b2b30'; rr(c, 30, 16, 60, 18, 4); c.fill();
    c.fillStyle = '#7fd3ff'; c.font = 'bold 14px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('* * * *', 60, 26);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { c.fillStyle = r === 3 && k !== 1 ? (k ? '#2bb35a' : '#e5484d') : '#e9eef5'; rr(c, 32 + k * 20, 42 + r * 17, 16, 13, 3); c.fill(); if (!(r === 3 && k !== 1)) { c.fillStyle = '#3a3f4b'; c.font = 'bold 9px "Be Vietnam Pro",sans-serif'; c.fillText(r === 3 ? '0' : String(r * 3 + k + 1), 40 + k * 20, 49 + r * 17); } }
  },
  map(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(14, 24, 96, 82);
    c.fillStyle = '#f7f1df'; c.beginPath(); c.moveTo(10, 22); c.lineTo(40, 14); c.lineTo(76, 22); c.lineTo(108, 14); c.lineTo(108, 96); c.lineTo(76, 104); c.lineTo(40, 96); c.lineTo(10, 104); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,.06)'; c.beginPath(); c.moveTo(40, 14); c.lineTo(76, 22); c.lineTo(76, 104); c.lineTo(40, 96); c.closePath(); c.fill();
    c.fillStyle = '#bfe0a0'; ell(c, 30, 40, 14, 10); c.fill(); c.fillStyle = '#9fd0ea'; c.fillRect(10, 74, 30, 10);
    c.strokeStyle = '#c9a227'; c.lineWidth = 3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(22, 90); c.quadraticCurveTo(50, 50, 86, 44); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(88, 38, 9, Math.PI, 0); c.lineTo(88, 56); c.closePath(); c.fill(); c.fillStyle = '#fff'; circ(c, 88, 38, 3.5); c.fill();
  },
  straight(c) { roadCross(c); c.fillStyle = 'rgba(255,255,255,.0)'; arrowPath(c, [[60, 108], [60, 22]], '#e5484d', 12); },
  crossroad(c) { roadCross(c); c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { c.fillRect(44 + i * 9, 34, 5, 6); c.fillRect(44 + i * 9, 80, 5, 6); c.fillRect(34, 44 + i * 9, 6, 5); c.fillRect(80, 44 + i * 9, 6, 5); } c.strokeStyle = '#ff5d8f'; c.lineWidth = 3; c.setLineDash([5, 4]); circ(c, 60, 60, 26); c.stroke(); c.setLineDash([]); },
  turn(c) { roadCross(c); arrowPath(c, [[60, 108], [60, 66], [100, 62]], '#e5484d', 12); },
  crosswalk(c) {
    c.fillStyle = '#5d6068'; c.fillRect(4, 30, 112, 70);
    c.fillStyle = '#fff'; for (let x = 12; x < 112; x += 16) c.fillRect(x, 40, 9, 50);
    c.save(); c.translate(60, 82); c.scale(1.3, 1.3); drawChibi(c, LOOK.nam, 'right', .4, true); c.restore();
  },
  across(c) {
    c.fillStyle = '#5d6068'; c.fillRect(0, 58, 120, 26); c.fillStyle = '#ffd24a'; for (let x = 4; x < 120; x += 18) c.fillRect(x, 70, 10, 2);
    c.fillStyle = '#e9e2d4'; c.fillRect(70, 12, 44, 44); c.fillStyle = '#2f5d9e'; c.fillRect(70, 12, 44, 10); c.fillStyle = '#9fd0ea'; c.fillRect(78, 30, 12, 12); c.fillRect(96, 30, 12, 12);
    c.save(); c.translate(26, 116); c.scale(1.05, 1.05); drawChibi(c, LOOK.nam, 'up', .3); c.restore();
    c.strokeStyle = '#ff5d8f'; c.lineWidth = 3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(34, 86); c.quadraticCurveTo(52, 40, 70, 34); c.stroke(); c.setLineDash([]);
  },
  palette(c) {
    c.fillStyle = '#e8c48f'; c.beginPath(); c.ellipse(58, 60, 50, 40, -.2, 0, TAU); c.fill(); c.fillStyle = '#fff'; circ(c, 76, 80, 8); c.fill();
    for (const [x, y, col] of [[28, 50, '#e5484d'], [44, 32, '#ffd24a'], [66, 28, '#2bb35a'], [88, 40, '#3f8ee0'], [34, 74, '#2b2230'], [54, 86, '#ffffff']]) { c.fillStyle = col; circ(c, x, y, 8); c.fill(); c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = 1; c.stroke(); }
    c.save(); c.translate(98, 82); c.rotate(.7); c.fillStyle = '#8a5a3a'; c.fillRect(-3, -6, 6, 34); c.fillStyle = '#c9ced6'; c.fillRect(-3.5, -12, 7, 8); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(-3.5, -12); c.quadraticCurveTo(0, -24, 3.5, -12); c.fill(); c.restore();
  },
  col_red(c) { colorIcon(c, '#e5484d'); },
  col_blue(c) { colorIcon(c, '#3f8ee0'); },
  col_yellow(c) { colorIcon(c, '#ffd24a', '#c9a227'); },
  col_white(c) { colorIcon(c, '#ffffff', '#9aa2ad'); },
  col_black(c) { colorIcon(c, '#2b2b30', '#000'); },
  col_green(c) { colorIcon(c, '#2bb35a'); },
  tshirt(c) {
    c.fillStyle = 'rgba(0,0,0,.08)'; ell(c, 60, 104, 40, 6); c.fill();
    shirtShape(c, 60, 62, 1.1, '#7fd3ff');
    c.fillStyle = '#fff'; star(c, 60, 62, 12, 5, '#fff');
  }
});

// ───── nhà phố và đồ vật (gốc toạ độ = chân giữa) ─────
function awningStripes(c, x, y, w, h, a, b) {
  const n = Math.max(4, Math.round(w / 22)), sw = w / n;
  for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(x + i * sw, y, sw + .5, h); c.beginPath(); c.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI); c.fill(); }
}
function glassWall(c, x, y, w, h) {
  c.fillStyle = '#9fcfe6'; c.fillRect(x, y, w, h);
  c.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < w; k += 34) { c.beginPath(); c.moveTo(x + k + 6, y + h); c.lineTo(x + k + 18, y); c.lineTo(x + k + 26, y); c.lineTo(x + k + 14, y + h); c.closePath(); c.fill(); }
  c.strokeStyle = 'rgba(60,80,100,.45)'; c.lineWidth = 2; for (let k = 0; k <= w; k += w / Math.max(1, Math.round(w / 40))) { c.beginPath(); c.moveTo(x + k, y); c.lineTo(x + k, y + h); c.stroke(); }
}
Object.assign(ART, {
  bankHall(c) {
    const w = 270, h = 200;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    c.fillStyle = '#e9e2d4'; c.fillRect(-w / 2, -h, w, h); c.fillStyle = '#d6cdbb'; c.fillRect(-w / 2, -h, w, 10); c.fillRect(-w / 2, -14, w, 14);
    c.fillStyle = '#2f5d9e'; c.beginPath(); c.moveTo(-w / 2 - 10, -h); c.lineTo(0, -h - 40); c.lineTo(w / 2 + 10, -h); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 0, -h - 16, 9); c.fill(); c.fillStyle = '#2f5d9e'; c.font = `bold 11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 0, -h - 15);
    koSign(c, 0, -h + 34, 170, 32, '#2f5d9e', '#fff', '명동 은행', 20);
    for (const x of [-110, -66, 66, 110]) { c.fillStyle = '#f7f3ea'; c.fillRect(x - 9, -h + 58, 18, h - 72); c.fillStyle = '#d6cdbb'; c.fillRect(x - 12, -h + 54, 24, 6); c.fillRect(x - 12, -18, 24, 6); c.fillStyle = 'rgba(0,0,0,.06)'; c.fillRect(x + 4, -h + 60, 5, h - 76); }
    c.fillStyle = '#9fd0ea'; for (const x of [-88, 88]) c.fillRect(x - 12, -h + 70, 24, 70);
    c.fillStyle = '#2b2b30'; c.fillRect(-42, -96, 84, 82); glassWall(c, -38, -92, 76, 78);
    c.fillStyle = '#c9a227'; c.fillRect(-2, -60, 4, 16);
    // máy ATM ở góc
    c.fillStyle = '#6b7685'; rr(c, w / 2 - 44, -70, 34, 56, 4); c.fill(); c.fillStyle = '#2b2b30'; c.fillRect(w / 2 - 40, -64, 26, 16); c.fillStyle = '#7fd3ff'; c.fillRect(w / 2 - 38, -62, 22, 12);
    c.fillStyle = '#fff'; c.font = 'bold 8px "Be Vietnam Pro",sans-serif'; c.fillText('ATM', w / 2 - 27, -40); c.fillStyle = '#e9eef5'; for (let i = 0; i < 3; i++) c.fillRect(w / 2 - 38 + i * 8, -34, 6, 5);
  },
  exchangeBooth(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 54, 8); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-46, -110, 92, 110); c.fillStyle = '#2bb35a'; c.fillRect(-52, -124, 104, 18);
    koSign(c, 0, -136, 76, 24, '#ffd24a', '#2b2230', '환전', 16);
    c.fillStyle = '#2b2b30'; rr(c, -38, -98, 76, 50, 4); c.fill();
    c.font = 'bold 9px "Be Vietnam Pro",sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    for (const [i, cur, v] of [[0, 'USD', '1,350'], [1, 'JPY', '9.1'], [2, 'VND', '0.054']]) { c.fillStyle = '#ffd24a'; c.fillText(cur, -32, -88 + i * 14); c.fillStyle = '#7fd3ff'; c.textAlign = 'right'; c.fillText(v, 32, -88 + i * 14); c.textAlign = 'left'; }
    c.fillStyle = '#9fd0ea'; c.fillRect(-30, -42, 60, 24); c.fillStyle = '#c9ced6'; c.fillRect(-36, -20, 72, 6);
  },
  policeBox(c) {
    const w = 170, h = 130;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    c.fillStyle = '#f4f6f8'; c.fillRect(-w / 2, -h, w, h); c.fillStyle = '#2f4a73'; c.fillRect(-w / 2, -h, w, 14); c.fillRect(-w / 2, -28, w, 6);
    c.fillStyle = '#1f2b45'; c.fillRect(-w / 2 - 6, -h - 8, w + 12, 10);
    koSign(c, -10, -h + 34, 110, 28, '#2f4a73', '#fff', '파출소', 18);
    star(c, 56, -h + 34, 12, 5, '#ffd24a');
    c.fillStyle = '#9fd0ea'; c.fillRect(-72, -84, 40, 48); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-68, -80, 8, 40);
    c.fillStyle = '#2b2b30'; c.fillRect(-14, -84, 56, 84); glassWall(c, -10, -80, 48, 78);
    c.fillStyle = '#e5484d'; rr(c, -22, -h - 20, 18, 12, 3); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, 4, -h - 20, 18, 12, 3); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(52, -78, 26, 30); c.fillStyle = '#2b2230'; c.font = `9px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('112', 65, -63);
  },
  clothesShop(c) {
    const w = 240, h = 170;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    c.fillStyle = '#fde6ee'; c.fillRect(-w / 2, -h, w, h); c.fillStyle = '#f7c9da'; c.fillRect(-w / 2, -h, w, 8);
    koSign(c, 0, -h + 30, 150, 32, '#ff5d8f', '#fff', '옷 가게', 20);
    awningStripes(c, -w / 2 + 4, -h + 52, w - 8, 14, '#ff5d8f', '#fff');
    c.fillStyle = '#2b2b30'; c.fillRect(-w / 2 + 12, -96, w - 24, 92); glassWall(c, -w / 2 + 16, -92, w - 32, 88);
    // ma-nơ-canh mặc đồ màu
    for (const [x, col, dress] of [[-84, '#e5484d', 1], [-44, '#ffd24a', 0], [44, '#2bb35a', 1], [84, '#3f8ee0', 0]]) {
      c.fillStyle = '#f2e6d0'; circ(c, x, -76, 6); c.fill(); c.fillRect(x - 1, -70, 2, 6);
      c.fillStyle = col; if (dress) { c.beginPath(); c.moveTo(x - 7, -64); c.lineTo(x + 7, -64); c.lineTo(x + 12, -30); c.lineTo(x - 12, -30); c.closePath(); c.fill(); } else { rr(c, x - 9, -64, 18, 22, 4); c.fill(); c.fillStyle = '#3a3f4b'; c.fillRect(x - 7, -42, 6, 14); c.fillRect(x + 1, -42, 6, 14); }
      c.fillStyle = '#8a929c'; c.fillRect(x - 1, -28, 2, 20); c.fillRect(x - 8, -10, 16, 3);
    }
    c.fillStyle = '#fff'; rr(c, -18, -60, 36, 54, 3); c.fill(); c.fillStyle = '#e5484d'; c.font = `bold 12px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SALE', 0, -44); c.fillStyle = '#2b2230'; c.font = `11px ${KFONT}`; c.fillText('세일', 0, -28);
  },
  clothesRack(c, o) {
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 0, 2, 40, 6); c.fill();
    c.fillStyle = '#8a929c'; c.fillRect(-36, -64, 3, 62); c.fillRect(33, -64, 3, 62); c.fillRect(-38, -66, 76, 3); c.fillRect(-40, -3, 14, 3); c.fillRect(26, -3, 14, 3);
    o.cols.forEach((col, i) => { const x = -28 + i * (56 / (o.cols.length - 1)); c.strokeStyle = '#6b7685'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, -64); c.lineTo(x, -60); c.stroke(); shirtShape(c, x, -44, .32, col); });
  },
  deptStore(c) {
    const w = 380, h = 270;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    c.fillStyle = '#d8d2c6'; c.fillRect(-w / 2, -h, w, h); c.fillStyle = '#c9c1b2'; c.fillRect(w / 2 - 28, -h, 28, h);
    for (let y = -h + 60; y < -110; y += 34) { glassWall(c, -w / 2 + 14, y, w - 56, 24); c.fillStyle = '#b8b0a2'; c.fillRect(-w / 2 + 10, y + 24, w - 48, 6); }
    c.fillStyle = '#2b2230'; c.fillRect(-w / 2 - 6, -h - 10, w + 12, 50);
    c.fillStyle = '#fff'; c.font = `30px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('명동 백화점', -14, -h + 15);
    for (const [x, col] of [[-150, '#e5484d'], [124, '#3f8ee0']]) { c.fillStyle = col; c.fillRect(x, -h + 50, 26, 120); c.beginPath(); c.moveTo(x, -h + 170); c.lineTo(x + 13, -h + 160); c.lineTo(x + 26, -h + 170); c.fill(); c.fillStyle = '#fff'; c.font = `bold 12px "Be Vietnam Pro",sans-serif`; [...'SALE'].forEach((ch, i) => c.fillText(ch, x + 13, -h + 70 + i * 18)); c.fillStyle = col; }
    c.fillStyle = '#2b2230'; c.fillRect(-w / 2, -108, w - 28, 10);
    c.fillStyle = '#2b2b30'; c.fillRect(-120, -96, 212, 96); glassWall(c, -116, -92, 204, 92);
    c.fillStyle = '#c9a227'; c.beginPath(); c.arc(-14, -40, 34, Math.PI, 0); c.lineTo(20, 0); c.lineTo(-48, 0); c.closePath(); c.fill();
    c.fillStyle = '#9fcfe6'; c.beginPath(); c.arc(-14, -40, 30, Math.PI, 0); c.lineTo(16, 0); c.lineTo(-44, 0); c.closePath(); c.fill();
    c.strokeStyle = '#c9a227'; c.lineWidth = 2; c.beginPath(); c.moveTo(-14, -70); c.lineTo(-14, 0); c.moveTo(-40, -30); c.lineTo(12, -30); c.stroke();
    for (const x of [-170, 140]) { c.fillStyle = '#8a5a3a'; rr(c, x - 14, -24, 28, 24, 3); c.fill(); c.fillStyle = '#4f9a3f'; circ(c, x, -34, 15); c.fill(); circ(c, x - 9, -26, 10); c.fill(); circ(c, x + 9, -26, 10); c.fill(); }
  },
  foodCart(c, o) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 4, 62, 9); c.fill();
    c.fillStyle = '#2b2b30'; circ(c, -36, -4, 7); c.fill(); circ(c, 36, -4, 7); c.fill(); c.fillStyle = '#9aa2ad'; circ(c, -36, -4, 3); c.fill(); circ(c, 36, -4, 3); c.fill();
    c.fillStyle = '#c9ced6'; c.fillRect(-54, -50, 108, 44); c.fillStyle = '#b8c0ca'; c.fillRect(-54, -14, 108, 8);
    c.fillStyle = '#e5484d'; c.fillRect(-54, -50, 108, 6);
    for (const x of [-50, 46]) { c.fillStyle = '#8a929c'; c.fillRect(x, -112, 4, 64); }
    c.fillStyle = o.roof; c.beginPath(); c.moveTo(-62, -104); c.lineTo(62, -104); c.lineTo(56, -122); c.lineTo(-56, -122); c.closePath(); c.fill();
    awningStripes(c, -60, -106, 120, 8, o.roof, '#fff');
    koSign(c, 0, -32, 70, 22, '#fff', '#e5484d', o.sign, 14);
    if (o.kind === 'tteok') { c.fillStyle = '#5d6068'; c.fillRect(-48, -58, 96, 8); c.fillStyle = '#e5484d'; ell(c, 0, -58, 46, 6); c.fill(); for (let i = 0; i < 12; i++) { c.fillStyle = '#ffd9b8'; c.save(); c.translate(-36 + i * 6.5, -59 + (i % 3) - 1); c.rotate(i * .7); rr(c, -4, -1.6, 8, 3.2, 1.5); c.fill(); c.restore(); } }
    else { c.fillStyle = '#9aa2ad'; c.fillRect(-48, -60, 96, 10); c.fillStyle = '#d9b98c'; c.fillRect(-46, -60, 92, 3); for (let i = 0; i < 9; i++) { const x = -40 + i * 10; c.fillStyle = '#c9b48a'; c.fillRect(x - .7, -80, 1.4, 22); c.fillStyle = '#e8c48f'; rr(c, x - 3.5, -78, 7, 14, 2); c.fill(); c.fillStyle = 'rgba(160,110,60,.35)'; c.fillRect(x - 3.5, -73, 7, 1.5); c.fillRect(x - 3.5, -68, 7, 1.5); } }
  },
  subwayEntrance(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-74, -4, 148, 8);
    c.fillStyle = '#5d6068'; c.fillRect(-64, -60, 128, 60);
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#8a929c' : '#9aa2ad'; c.fillRect(-56 + i * 3, -56 + i * 9, 112 - i * 6, 9); }
    c.fillStyle = '#3a3f4b'; c.fillRect(-56 + 18, -2, 76, 2);
    c.fillStyle = '#b8c0ca'; c.fillRect(-68, -62, 6, 62); c.fillRect(62, -62, 6, 62);
    c.fillStyle = 'rgba(159,207,230,.5)'; c.beginPath(); c.moveTo(-72, -100); c.lineTo(72, -100); c.lineTo(72, -62); c.lineTo(-72, -62); c.closePath(); c.fill();
    c.fillStyle = '#4a5260'; c.fillRect(-76, -106, 152, 8); c.fillRect(-72, -64, 144, 4);
    c.fillStyle = '#4a5260'; c.fillRect(-4, -150, 8, 46);
    c.fillStyle = '#2f3a55'; rr(c, -56, -150, 112, 34, 6); c.fill();
    c.fillStyle = '#2aa9e0'; circ(c, -38, -133, 11); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 13px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('4', -38, -132);
    c.fillStyle = '#fff'; c.font = `17px ${KFONT}`; c.fillText('명동역', 8, -133);
    c.fillStyle = '#ffd24a'; rr(c, 40, -126, 14, 14, 3); c.fill(); c.fillStyle = '#2b2230'; c.font = 'bold 10px "Be Vietnam Pro",sans-serif'; c.fillText('6', 47, -118.5);
  },
  statue(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 44, 10); c.fill();
    c.fillStyle = '#b8b0a2'; c.fillRect(-36, -26, 72, 26); c.fillStyle = '#d0c8b8'; c.fillRect(-40, -32, 80, 8); c.fillStyle = '#a39b8c'; c.fillRect(-36, -6, 72, 6);
    c.fillStyle = '#7a6a4a'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('꿈', 0, -14);
    c.save(); c.translate(0, -32); c.scale(1.9, 1.9);
    const L = { skin: '#8f7a52', hair: '#7a6844', style: 'pony', top: '#8a744c', bot: '#7d6a46', dress: true };
    drawChibi(c, L, 'down', 0, false);
    c.fillStyle = '#8f7a52'; c.fillRect(9, -44, 2.4, 12); c.fillStyle = '#9c875c'; c.beginPath(); c.moveTo(10, -46); c.lineTo(17, -52); c.lineTo(14, -44); c.closePath(); c.fill();
    c.restore();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-14, -110, 4, 60);
  },
  easel(c) {
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 0, 2, 30, 6); c.fill();
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-18, 0); c.lineTo(-4, -84); c.moveTo(18, 0); c.lineTo(4, -84); c.moveTo(0, -80); c.lineTo(6, 0); c.moveTo(-16, -30); c.lineTo(16, -30); c.stroke();
    c.fillStyle = '#fffaf0'; c.fillRect(-26, -82, 52, 46); c.strokeStyle = '#c9a227'; c.lineWidth = 2; c.strokeRect(-26, -82, 52, 46);
    c.fillStyle = '#bfe0f2'; c.fillRect(-23, -79, 46, 22); c.fillStyle = '#7fb069'; c.beginPath(); c.moveTo(-23, -57); c.lineTo(-6, -72); c.lineTo(8, -62); c.lineTo(23, -70); c.lineTo(23, -39); c.lineTo(-23, -39); c.closePath(); c.fill();
    c.fillStyle = '#e8eef3'; c.fillRect(8, -78, 3, 14); c.fillRect(6.5, -80, 6, 3); c.fillStyle = '#e5484d'; circ(c, 9.5, -82, 2); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, -14, -72, 4); c.fill();
    c.fillStyle = '#6b4a2e'; c.fillRect(-28, -38, 56, 4);
  },
  sparrows(c, t, moving) {
    for (const [dx, dy, ph] of [[-10, 0, 0], [8, 4, 1.7], [0, -8, 3.1]]) {
      const hop = moving ? Math.abs(Math.sin(t * 12 + ph)) * 3 : Math.max(0, Math.sin(t * 3 + ph * 2)) * 1.5;
      c.save(); c.translate(dx, dy - hop);
      c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, hop + 1, 5, 1.5); c.fill();
      c.fillStyle = '#8a5a3a'; ell(c, 0, -5, 6, 4); c.fill(); c.fillStyle = '#c9a27a'; ell(c, 1, -3.5, 4, 2.4); c.fill();
      c.fillStyle = '#6b4a2e'; circ(c, 5, -8, 3.2); c.fill(); c.fillStyle = '#e8d3b0'; circ(c, 6, -7, 1.6); c.fill();
      c.fillStyle = '#2b2128'; circ(c, 6, -8.6, .7); c.fill(); c.fillStyle = '#3a3f4b'; c.beginPath(); c.moveTo(8, -8); c.lineTo(10.5, -7.5); c.lineTo(8, -7); c.fill();
      c.fillStyle = '#5b3a24'; c.beginPath(); c.moveTo(-5, -6); c.lineTo(-10, -9); c.lineTo(-9, -4); c.closePath(); c.fill();
      c.fillStyle = '#6b4a2e'; ell(c, -1, -6, 4, 2); c.fill();
      c.restore();
    }
  }
});

// cửa hàng mỹ phẩm (thêm vào mặt tiền cửa hàng chung)
const _shopBase3 = ART.shopFront;
ART.shopFront = function (c, o) {
  _shopBase3(c, o);
  if (o.kind !== 'beauty') return;
  const w = o.w, h = o.h || 150, gy = -h + 106, L = -w / 2 + 16, R = 21, LW = w / 2 - 38;
  for (const x0 of [L, R]) for (let s = 0; s < 2; s++) {
    c.fillStyle = '#fff'; c.fillRect(x0, gy + 24 + s * 18, LW, 3);
    for (let i = 0; i * 7 < LW - 6; i++) { c.fillStyle = ['#ff9ac1', '#fff', '#b38cf0', '#7fd3ff', '#ffd24a'][(i + s) % 5]; rr(c, x0 + 2 + i * 7, gy + 12 + s * 18 + (i % 2) * 3, 5, 12 - (i % 2) * 3, 1.5); c.fill(); }
  }
};

// hơi nóng bốc lên từ xe đồ ăn (vẽ động)
ART.steam = function (c, x, y, t) {
  for (let i = 0; i < 4; i++) {
    const p = (t * .5 + i / 4) % 1, a = (1 - p) * .55;
    c.fillStyle = `rgba(255,255,255,${a})`; circ(c, x + Math.sin(t * 2 + i * 1.7) * 6 + (i - 1.5) * 8, y - p * 40, 5 + p * 8); c.fill();
  }
};
