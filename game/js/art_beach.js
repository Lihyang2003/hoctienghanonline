// Hình vẽ cho Vùng 5 (Bãi biển Haeundae): nhân vật, biểu tượng du lịch, vị trí, bưu điện, sinh nhật, đồ vật bãi biển, hải đăng, hải âu
Object.assign(LOOK, {
  yuna: { skin: '#f8d5bd', hair: '#4a2f2a', style: 'pony', top: '#ff9f43', bot: '#3a3f4b', flag: '#3f8ee0' },
  park: { skin: '#f3cbb0', hair: '#1f1a1d', style: 'short', top: '#2f3a55', bot: '#2f3a55', shirt: true, tie: '#c9402a' },
  jung: { skin: '#f0c8ab', hair: '#2b2020', style: 'short', top: '#e5484d', bot: '#3a3f4b', glasses: true, parcel: true },
  dami: { skin: '#f9d8c2', hair: '#2b2020', style: 'pig', top: '#ff9ac1', bot: '#ffd1e6', dress: true, kid: true, partyHat: true },
  captain: { skin: '#e9c0a0', hair: '#e3ded8', style: 'short', top: '#2f4a73', bot: '#f2f2f2', mustache: true, captHat: true }
});

// đồ cầm tay và mũ: cờ hướng dẫn viên, gói bưu kiện, mũ sinh nhật, mũ thuyền trưởng
const _chibiBase2 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase2(c, L, dir, t, walk);
  if (!(L.flag || L.parcel || L.partyHat || L.captHat)) return;
  c.save();
  if (dir === 'left') c.scale(-1, 1);
  if (L.kid) c.scale(.84, .84);
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5;
  const by = -bob, hy = -38 - bob, back = dir === 'up';
  if (L.flag && !back) {
    c.fillStyle = '#6b7685'; c.fillRect(10, by - 48, 2, 34);
    const w = Math.sin(t * 4) * 2;
    c.fillStyle = L.flag; c.beginPath(); c.moveTo(12, by - 48); c.quadraticCurveTo(20, by - 50 + w, 28, by - 46); c.lineTo(28, by - 36); c.quadraticCurveTo(20, by - 40 + w, 12, by - 37); c.closePath(); c.fill();
    c.fillStyle = '#fff'; circ(c, 19, by - 42, 2.4); c.fill();
  }
  if (L.parcel && !back) { c.fillStyle = '#c9925a'; rr(c, -9, by - 22, 18, 12, 2); c.fill(); c.fillStyle = '#e8c48f'; c.fillRect(-1.5, by - 22, 3, 12); c.fillStyle = L.skin; circ(c, -9, by - 16, 2.3); c.fill(); circ(c, 9, by - 16, 2.3); c.fill(); }
  if (L.partyHat) {
    c.fillStyle = '#7fd3ff'; c.beginPath(); c.moveTo(-6, hy - 11); c.lineTo(6, hy - 11); c.lineTo(1, hy - 27); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(-4.5, hy - 16, 9, 2.4); c.fillRect(-2.5, hy - 21, 6, 2);
    c.fillStyle = '#ff5d8f'; circ(c, 1, hy - 27, 2.6); c.fill();
  }
  if (L.captHat) {
    c.fillStyle = '#fff'; ell(c, 0, hy - 10, 14, 6); c.fill(); rr(c, -11, hy - 16, 22, 7, 3); c.fill();
    c.fillStyle = '#2b2b30'; c.fillRect(-11, hy - 10.5, 22, 3);
    if (!back) { c.fillStyle = '#2b2b30'; ell(c, 0, hy - 7, 10, 2.6); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 0, hy - 13, 2.2); c.fill(); }
  }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
function boxShape(c, x, y, w, h, open) {
  // hộp gỗ nhìn chéo
  c.fillStyle = '#b88554'; rr(c, x, y, w, h, 4); c.fill();
  c.fillStyle = '#d9a774'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 12, y - 12); c.lineTo(x + w + 12, y - 12); c.lineTo(x + w, y); c.closePath(); c.fill();
  c.fillStyle = '#a3744a'; c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w + 12, y - 12); c.lineTo(x + w + 12, y + h - 12); c.lineTo(x + w, y + h); c.closePath(); c.fill();
  if (open) { c.fillStyle = '#6b4a2e'; c.beginPath(); c.moveTo(x + 4, y - 2); c.lineTo(x + 13, y - 10); c.lineTo(x + w + 9, y - 10); c.lineTo(x + w - 2, y - 2); c.closePath(); c.fill(); }
  c.strokeStyle = 'rgba(90,60,30,.35)'; c.lineWidth = 1.5; for (let i = 1; i < 3; i++) { c.beginPath(); c.moveTo(x, y + h * i / 3); c.lineTo(x + w, y + h * i / 3); c.stroke(); }
}
function ballShape(c, x, y, r = 11) {
  c.fillStyle = '#e5484d'; circ(c, x, y, r); c.fill();
  c.fillStyle = 'rgba(255,255,255,.55)'; circ(c, x - r * .35, y - r * .35, r * .3); c.fill();
}
function posIcon(c, k) {
  c.fillStyle = 'rgba(0,0,0,.08)'; ell(c, 62, 104, 46, 7); c.fill();
  const bx = 34, bw = 46, bh = 40, by = k === 'arae' ? 38 : 58;
  let ball;
  if (k === 'dwi') { ball = [92, 48, 12]; ballShape(c, ...ball); boxShape(c, bx, by, bw, bh); }
  else if (k === 'an') { boxShape(c, bx, by, bw, bh, true); ball = [62, by - 4, 11]; c.save(); c.beginPath(); c.rect(bx, by - 30, bw + 12, 27); c.clip(); ballShape(c, ...ball); c.restore(); }
  else {
    if (k === 'arae') { c.fillStyle = '#8a6a4a'; for (const x of [bx + 2, bx + bw - 8]) c.fillRect(x, by + bh - 4, 6, 30); c.fillRect(bx + bw + 4, by + bh - 16, 6, 30); }
    boxShape(c, bx, by, bw, bh);
    ball = { wi: [62, by - 22, 12], arae: [60, 96, 11], ap: [50, 100, 12], yeop: [104, 88, 12], bak: [14, 88, 10] }[k];
    ballShape(c, ...ball);
  }
  c.strokeStyle = '#ff5d8f'; c.lineWidth = 3; c.setLineDash([5, 4]); circ(c, ball[0], ball[1], ball[2] + 6); c.stroke(); c.setLineDash([]);
}
function envelope(c, x, y, w, h, col = '#fff') {
  c.fillStyle = col; rr(c, x, y, w, h, 4); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 1.5; c.stroke();
  c.beginPath(); c.moveTo(x + 2, y + 3); c.lineTo(x + w / 2, y + h * .58); c.lineTo(x + w - 2, y + 3); c.stroke();
}
Object.assign(ICONS, {
  suitcase(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, 106, 40, 6); c.fill();
    c.strokeStyle = '#3a3f4b'; c.lineWidth = 5; rr(c, 46, 16, 28, 18, 6); c.stroke();
    c.fillStyle = '#3f8ee0'; rr(c, 22, 28, 76, 72, 10); c.fill(); c.fillStyle = '#2f6fb8'; for (const x of [40, 60, 80]) c.fillRect(x - 2, 28, 4, 72);
    c.fillStyle = '#ffd24a'; rr(c, 28, 44, 24, 16, 3); c.fill(); c.fillStyle = '#e5484d'; circ(c, 80, 74, 9); c.fill(); c.fillStyle = '#fff'; c.fillRect(76, 73, 8, 2);
    c.fillStyle = '#2b2b30'; for (const x of [32, 88]) { circ(c, x, 102, 4.5); c.fill(); }
  },
  sea(c) {
    sunShape(c, 86, 30, 13);
    c.fillStyle = '#4aa3df'; c.fillRect(6, 56, 108, 54); c.fillStyle = '#2f86c4'; c.fillRect(6, 56, 108, 6);
    c.strokeStyle = '#fff'; c.lineWidth = 3.5; c.lineCap = 'round'; for (const [y, o] of [[72, 0], [86, 12], [100, 4]]) { c.beginPath(); for (let x = 10 + o; x < 112; x += 20) { c.moveTo(x, y); c.quadraticCurveTo(x + 5, y - 6, x + 10, y); } c.stroke(); }
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(30, 54); c.lineTo(30, 30); c.lineTo(46, 52); c.closePath(); c.fill(); c.fillStyle = '#8a5a3a'; c.fillRect(22, 54, 30, 4);
  },
  mountain(c) {
    sunShape(c, 30, 30, 11);
    c.fillStyle = '#7fa36d'; c.beginPath(); c.moveTo(0, 104); c.lineTo(40, 46); c.lineTo(80, 104); c.closePath(); c.fill();
    c.fillStyle = '#5f8f5e'; c.beginPath(); c.moveTo(26, 104); c.lineTo(76, 24); c.lineTo(120, 104); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(76, 24); c.lineTo(88, 42); c.lineTo(80, 39); c.lineTo(74, 46); c.lineTo(66, 40); c.closePath(); c.fill();
    c.fillStyle = '#3f6e3f'; for (const [x, y] of [[46, 92], [56, 84], [96, 90], [106, 98]]) { c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x + 7, y); c.lineTo(x - 7, y); c.closePath(); c.fill(); }
  },
  island(c) {
    c.fillStyle = '#4aa3df'; c.fillRect(4, 70, 112, 40);
    c.fillStyle = '#f2d3a8'; ell(c, 60, 80, 44, 13); c.fill(); c.fillStyle = '#7fa36d'; c.beginPath(); c.moveTo(24, 78); c.quadraticCurveTo(50, 30, 70, 50); c.quadraticCurveTo(86, 40, 96, 78); c.closePath(); c.fill();
    c.fillStyle = '#5f8f5e'; c.beginPath(); c.moveTo(46, 78); c.quadraticCurveTo(58, 46, 72, 56); c.quadraticCurveTo(80, 60, 84, 78); c.closePath(); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); for (let x = 10; x < 110; x += 22) { c.moveTo(x, 100); c.quadraticCurveTo(x + 5, 95, x + 10, 100); } c.stroke();
    cloudShape(c, 30, 26, .5);
  },
  ticket(c) {
    c.save(); c.translate(60, 60); c.rotate(-.18);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-46, -26); c.lineTo(46, -26); c.lineTo(46, -8); c.arc(46, 0, 8, -Math.PI / 2, Math.PI / 2, true); c.lineTo(46, 26); c.lineTo(-46, 26); c.lineTo(-46, 8); c.arc(-46, 0, 8, Math.PI / 2, -Math.PI / 2, true); c.closePath(); c.fill();
    c.strokeStyle = '#c98a1a'; c.setLineDash([4, 4]); c.lineWidth = 2; c.beginPath(); c.moveTo(18, -24); c.lineTo(18, 24); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#e5484d'; rr(c, -36, -14, 44, 8, 3); c.fill(); c.fillStyle = '#c98a1a'; rr(c, -36, 2, 30, 5, 2); c.fill(); rr(c, -36, 12, 38, 5, 2); c.fill();
    star(c, 32, 0, 8, 3.5, '#e5484d'); c.restore();
  },
  passport(c) {
    c.fillStyle = 'rgba(0,0,0,.12)'; rr(c, 30, 18, 66, 90, 6); c.fill();
    c.fillStyle = '#2f4a73'; rr(c, 26, 14, 66, 90, 6); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.5; circ(c, 59, 54, 16); c.stroke(); c.beginPath(); c.moveTo(43, 54); c.lineTo(75, 54); c.moveTo(59, 38); c.lineTo(59, 70); c.stroke(); ell(c, 59, 54, 7, 16); c.stroke();
    c.fillStyle = '#ffd24a'; rr(c, 40, 82, 38, 5, 2); c.fill(); rr(c, 46, 22, 26, 5, 2); c.fill();
  },
  hotel(c) {
    c.fillStyle = '#c9ced6'; c.fillRect(6, 102, 108, 6);
    c.fillStyle = '#f4efe6'; c.fillRect(26, 22, 68, 82); c.fillStyle = '#e3dccd'; c.fillRect(80, 22, 14, 82);
    c.fillStyle = '#2f5d9e'; rr(c, 30, 8, 60, 16, 3); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 12px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HOTEL', 60, 16.5);
    c.fillStyle = '#9fd0ea'; for (let y = 30; y < 84; y += 13) for (let x = 32; x < 90; x += 14) c.fillRect(x, y, 9, 8);
    c.fillStyle = '#7fb2dd'; c.fillRect(50, 86, 20, 18); c.fillStyle = '#e5484d'; c.fillRect(46, 82, 28, 5);
  },
  key(c) {
    c.save(); c.translate(60, 60); c.rotate(-.7);
    c.fillStyle = '#f2b33d'; circ(c, -24, 0, 20); c.fill(); c.fillStyle = '#fff'; circ(c, -24, 0, 8); c.fill();
    c.fillStyle = '#f2b33d'; c.fillRect(-6, -5, 52, 10); c.fillRect(30, 5, 7, 10); c.fillRect(40, 5, 6, 7);
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-4, -4, 48, 3); c.restore();
    c.fillStyle = '#e5484d'; rr(c, 14, 78, 28, 20, 4); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 11px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('501', 28, 88.5);
  },
  elevator(c) {
    c.fillStyle = '#c9ced6'; rr(c, 18, 10, 84, 100, 6); c.fill();
    c.fillStyle = '#9aa2ad'; c.fillRect(26, 28, 68, 78); c.fillStyle = '#b8c0ca'; c.fillRect(26, 28, 33, 78); c.fillRect(61, 28, 33, 78);
    c.fillStyle = '#2b2b30'; rr(c, 44, 13, 32, 12, 3); c.fill(); c.fillStyle = '#ff9f43'; c.font = 'bold 10px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('5 ▲', 60, 19.5);
    c.fillStyle = '#fff'; circ(c, 104, 56, 7); c.fill(); circ(c, 104, 74, 7); c.fill(); c.fillStyle = '#5d6b7a';
    c.beginPath(); c.moveTo(104, 52); c.lineTo(108, 59); c.lineTo(100, 59); c.closePath(); c.fill(); c.beginPath(); c.moveTo(104, 78); c.lineTo(108, 71); c.lineTo(100, 71); c.closePath(); c.fill();
  },
  pos_wi(c) { posIcon(c, 'wi'); },
  pos_arae(c) { posIcon(c, 'arae'); },
  pos_ap(c) { posIcon(c, 'ap'); },
  pos_dwi(c) { posIcon(c, 'dwi'); },
  pos_yeop(c) { posIcon(c, 'yeop'); },
  pos_an(c) { posIcon(c, 'an'); },
  pos_bak(c) { posIcon(c, 'bak'); },
  postoffice(c) {
    c.fillStyle = '#c9ced6'; c.fillRect(6, 102, 108, 6);
    c.fillStyle = '#f7f3ea'; c.fillRect(16, 40, 88, 64); c.fillStyle = '#e5484d'; c.fillRect(12, 32, 96, 12);
    c.fillStyle = '#e5484d'; rr(c, 34, 50, 52, 16, 3); c.fill(); envelope(c, 50, 52, 20, 12);
    c.fillStyle = '#9fd0ea'; c.fillRect(22, 72, 18, 16); c.fillRect(80, 72, 18, 16); c.fillStyle = '#7fb2dd'; c.fillRect(50, 74, 20, 30);
    c.fillStyle = '#e5484d'; rr(c, 100, 74, 14, 30, 4); c.fill(); c.fillStyle = '#2b2b30'; c.fillRect(102, 82, 10, 2);
  },
  letter(c) { envelope(c, 16, 30, 88, 60, '#fffaf0'); c.fillStyle = '#e5484d'; rr(c, 82, 36, 14, 16, 2); c.fill(); c.fillStyle = '#ff9ac1'; const hx = 60, hy = 72; c.beginPath(); c.moveTo(hx, hy + 8); c.bezierCurveTo(hx - 14, hy - 2, hx - 7, hy - 14, hx, hy - 5); c.bezierCurveTo(hx + 7, hy - 14, hx + 14, hy - 2, hx, hy + 8); c.fill(); },
  parcel(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, 104, 44, 7); c.fill();
    c.fillStyle = '#c9925a'; c.fillRect(20, 46, 70, 56); c.fillStyle = '#e0ad74'; c.beginPath(); c.moveTo(20, 46); c.lineTo(36, 30); c.lineTo(106, 30); c.lineTo(90, 46); c.closePath(); c.fill(); c.fillStyle = '#a8763f'; c.beginPath(); c.moveTo(90, 46); c.lineTo(106, 30); c.lineTo(106, 86); c.lineTo(90, 102); c.closePath(); c.fill();
    c.fillStyle = '#e8d3a8'; c.fillRect(51, 46, 8, 56); c.beginPath(); c.moveTo(51, 46); c.lineTo(67, 30); c.lineTo(75, 30); c.lineTo(59, 46); c.fill();
    c.fillStyle = '#fff'; rr(c, 26, 70, 20, 14, 2); c.fill(); c.fillStyle = '#9aa2ad'; c.fillRect(29, 74, 14, 2); c.fillRect(29, 78, 10, 2);
  },
  stamp(c) {
    c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i <= 8; i++) { c.moveTo(22 + i * 9.5 + 4, 18); c.arc(22 + i * 9.5, 18, 4, 0, TAU); c.moveTo(22 + i * 9.5 + 4, 102); c.arc(22 + i * 9.5, 102, 4, 0, TAU); } for (let i = 0; i <= 9; i++) { c.moveTo(22 + 4, 18 + i * 9.33); c.arc(22, 18 + i * 9.33, 4, 0, TAU); c.moveTo(98 + 4, 18 + i * 9.33); c.arc(98, 18 + i * 9.33, 4, 0, TAU); } c.fill();
    c.fillStyle = '#fff'; c.fillRect(22, 18, 76, 84);
    c.fillStyle = '#9fd0ea'; c.fillRect(30, 26, 60, 50); c.fillStyle = '#ff9ac1'; circ(c, 60, 52, 14); c.fill(); c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ell(c, 60 + Math.cos(a) * 7, 52 + Math.sin(a) * 7, 5, 5); c.fill(); } c.fillStyle = '#ffd24a'; circ(c, 60, 52, 4); c.fill();
    c.fillStyle = '#e5484d'; c.font = 'bold 14px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('430', 60, 89);
  },
  postcard(c) {
    c.save(); c.translate(60, 60); c.rotate(-.1);
    c.fillStyle = '#fff'; rr(c, -48, -32, 96, 64, 4); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = '#6cb8de'; c.fillRect(-42, -26, 44, 52); c.fillStyle = '#f2d3a8'; c.fillRect(-42, 10, 44, 16); c.fillStyle = '#ffd24a'; circ(c, -14, -12, 6); c.fill();
    c.strokeStyle = '#9aa2ad'; c.lineWidth = 1.5; for (const y of [0, 10, 20]) { c.beginPath(); c.moveTo(8, y); c.lineTo(42, y); c.stroke(); }
    c.fillStyle = '#e5484d'; rr(c, 28, -26, 14, 16, 2); c.fill(); c.restore();
  },
  party(c) {
    for (const [x, y, col] of [[32, 40, '#ff5d8f'], [60, 30, '#ffd24a'], [88, 42, '#3f8ee0']]) { c.strokeStyle = 'rgba(80,80,80,.5)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y + 18); c.quadraticCurveTo(x + 4, y + 40, 60, 104); c.stroke(); c.fillStyle = col; ell(c, x, y, 14, 17); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, x - 5, y - 6, 4, 6); c.fill(); }
    for (let i = 0; i < 14; i++) { c.fillStyle = ['#ff5d8f', '#ffd24a', '#2bb35a', '#3f8ee0'][i % 4]; c.save(); c.translate(12 + (i * 37) % 96, 70 + (i * 23) % 36); c.rotate(i); c.fillRect(-3, -1.5, 6, 3); c.restore(); }
  },
  gift(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, 106, 42, 6); c.fill();
    c.fillStyle = '#ff5d8f'; rr(c, 22, 50, 76, 54, 4); c.fill(); c.fillStyle = '#e83e7a'; rr(c, 16, 38, 88, 16, 4); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(54, 38, 12, 66);
    c.beginPath(); c.ellipse(46, 30, 14, 9, -.5, 0, TAU); c.fill(); c.beginPath(); c.ellipse(74, 30, 14, 9, .5, 0, TAU); c.fill(); circ(c, 60, 36, 6); c.fill();
  },
  cake(c) {
    c.fillStyle = '#e8eef3'; ell(c, 60, 100, 50, 10); c.fill();
    c.fillStyle = '#f2c7a0'; c.fillRect(22, 62, 76, 36); ell(c, 60, 98, 38, 8); c.fill();
    c.fillStyle = '#fff'; ell(c, 60, 62, 38, 10); c.fill(); c.beginPath(); for (let x = 22; x <= 98; x += 10) { c.moveTo(x, 62); c.arc(x + 5, 64, 5, Math.PI, 0, true); } c.fill();
    c.fillStyle = '#e5484d'; for (const x of [36, 60, 84]) { circ(c, x, 60, 5); c.fill(); }
    for (const x of [46, 60, 74]) { c.fillStyle = ['#7fd3ff', '#ff9ac1', '#b38cf0'][(x / 14 | 0) % 3]; c.fillRect(x - 2, 34, 4, 22); c.fillStyle = '#ffb21a'; c.beginPath(); c.moveTo(x, 22); c.quadraticCurveTo(x + 5, 30, x, 33); c.quadraticCurveTo(x - 5, 30, x, 22); c.fill(); }
  },
  balloon(c) {
    for (const [x, y, s, col] of [[42, 44, 1, '#ff5d8f'], [76, 36, 1.1, '#3f8ee0'], [62, 58, .85, '#ffd24a']]) { c.strokeStyle = 'rgba(80,80,80,.5)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y + 22 * s); c.quadraticCurveTo(x - 6, y + 50, 58, 108); c.stroke(); c.fillStyle = col; ell(c, x, y, 17 * s, 21 * s); c.fill(); c.beginPath(); c.moveTo(x - 3, y + 21 * s); c.lineTo(x + 3, y + 21 * s); c.lineTo(x, y + 18 * s); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, x - 6 * s, y - 8 * s, 4 * s, 7 * s); c.fill(); }
  }
});

// ───── đồ vật bãi biển (gốc toạ độ = chân giữa) ─────
Object.assign(ART, {
  hotelTall(c) {
    const w = 260, h = 230;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    c.fillStyle = '#f4efe6'; c.fillRect(-w / 2, -h, w, h); c.fillStyle = '#e3dccd'; c.fillRect(w / 2 - 22, -h, 22, h);
    for (let y = -h + 26; y < -64; y += 30) for (let x = -w / 2 + 14; x < w / 2 - 34; x += 38) {
      c.fillStyle = '#9fd0ea'; c.fillRect(x, y, 26, 20); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(x + 2, y + 2, 8, 16);
      c.fillStyle = '#c9ced6'; c.fillRect(x - 3, y + 20, 32, 4); c.fillStyle = '#8a95a3'; for (let i = 0; i < 5; i++) c.fillRect(x - 2 + i * 7, y + 12, 1.5, 8);
    }
    c.fillStyle = '#2f5d9e'; rr(c, -84, -h - 34, 168, 36, 6); c.fill(); c.fillStyle = '#8a95a3'; c.fillRect(-60, -h - 2, 4, 6); c.fillRect(56, -h - 2, 4, 6);
    c.fillStyle = '#fff'; c.font = `24px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('바다 호텔', 0, -h - 15);
    c.fillStyle = '#2b2b30'; c.fillRect(-50, -66, 100, 66); c.fillStyle = '#7fb2dd'; c.fillRect(-46, -62, 44, 62); c.fillRect(2, -62, 44, 62); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-42, -60, 10, 58);
    c.fillStyle = '#c9402a'; c.beginPath(); c.moveTo(-64, -70); c.lineTo(64, -70); c.lineTo(72, -56); c.lineTo(-72, -56); c.closePath(); c.fill();
    for (const x of [-92, 92]) { c.fillStyle = '#8a5a3a'; rr(c, x - 12, -22, 24, 22, 3); c.fill(); c.fillStyle = '#4f9a3f'; circ(c, x, -30, 14); c.fill(); circ(c, x - 8, -24, 9); c.fill(); circ(c, x + 8, -24, 9); c.fill(); }
  },
  postOffice(c) {
    const w = 210, h = 140;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    c.fillStyle = '#f7f3ea'; c.fillRect(-w / 2, -h, w, h);
    c.fillStyle = '#e5484d'; c.fillRect(-w / 2 - 8, -h - 12, w + 16, 16); c.fillStyle = '#c9402a'; c.fillRect(-w / 2 - 8, -h + 2, w + 16, 4);
    koSign(c, -16, -h + 30, 100, 28, '#e5484d', '#fff', '우체국', 19);
    c.save(); c.translate(54, -h + 30); envelope(c, -14, -9, 28, 18); c.restore();
    c.fillStyle = '#9fd0ea'; for (const x of [-88, 52]) { c.fillRect(x, -88, 36, 40); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x + 3, -85, 8, 34); c.fillStyle = '#9fd0ea'; }
    c.fillStyle = '#2b2b30'; c.fillRect(-26, -76, 52, 76); c.fillStyle = '#7fb2dd'; c.fillRect(-23, -72, 22, 72); c.fillRect(1, -72, 22, 72);
    c.fillStyle = '#e5484d'; c.fillRect(-32, -82, 64, 8);
  },
  ticketBooth(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 62, 9); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-50, -96, 100, 96);
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff' : '#3f8ee0'; c.beginPath(); c.moveTo(-60 + i * 20, -96); c.lineTo(-40 + i * 20, -96); c.lineTo(-40 + i * 20, -84); c.quadraticCurveTo(-50 + i * 20, -78, -60 + i * 20, -84); c.closePath(); c.fill(); }
    c.fillStyle = '#2f5d9e'; c.fillRect(-60, -110, 120, 16);
    koSign(c, 0, -122, 84, 24, '#ffd24a', '#2b2230', '매표소', 16);
    c.fillStyle = '#9fd0ea'; rr(c, -38, -70, 76, 34, 4); c.fill(); c.fillStyle = '#c9ced6'; c.fillRect(-42, -36, 84, 6);
    c.fillStyle = '#fff'; rr(c, -30, -24, 60, 20, 3); c.fill(); c.fillStyle = '#3f8ee0'; c.font = `10px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('유람선 10:00', 0, -14);
  },
  parasol(c, o) {
    c.fillStyle = 'rgba(80,60,30,.18)'; ell(c, 6, 2, 48, 12); c.fill();
    for (const dx of [-26, 24]) { c.fillStyle = '#fff'; c.save(); c.translate(dx, -4); c.fillRect(-10, -6, 20, 26); c.fillStyle = o.col; for (let y = -4; y < 18; y += 6) c.fillRect(-10, y, 20, 3); c.restore(); }
    c.fillStyle = '#c9ced6'; c.fillRect(-2, -82, 4, 82);
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff' : o.col; c.beginPath(); c.moveTo(0, -96); c.lineTo(-54 + i * 18, -66); c.quadraticCurveTo(-45 + i * 18, -62, -36 + i * 18, -66); c.closePath(); c.fill(); }
    c.fillStyle = shade(o.col, -.2); circ(c, 0, -96, 4); c.fill();
  },
  lifeguard(c) {
    c.fillStyle = 'rgba(80,60,30,.2)'; ell(c, 0, 2, 40, 9); c.fill();
    c.strokeStyle = '#b07a4f'; c.lineWidth = 6; c.beginPath(); c.moveTo(-28, 0); c.lineTo(-20, -70); c.moveTo(28, 0); c.lineTo(20, -70); c.moveTo(-24, -34); c.lineTo(24, -34); c.stroke();
    c.lineWidth = 3; for (let y = -10; y > -64; y -= 12) { c.beginPath(); c.moveTo(-6, y); c.lineTo(6, y); c.stroke(); } c.beginPath(); c.moveTo(-6, 0); c.lineTo(-6, -66); c.moveTo(6, 0); c.lineTo(6, -66); c.stroke();
    c.fillStyle = '#8a5a3a'; c.fillRect(-34, -76, 68, 8);
    c.fillStyle = '#e5484d'; c.fillRect(-28, -118, 56, 44); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-34, -118); c.lineTo(0, -136); c.lineTo(34, -118); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('구조대', 0, -102);
    c.fillStyle = '#9fd0ea'; c.fillRect(-20, -92, 40, 12);
    c.fillStyle = '#6b7685'; c.fillRect(26, -160, 2.5, 44); c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(28.5, -160); c.lineTo(48, -153); c.lineTo(28.5, -146); c.fill();
  },
  sandcastle(c) {
    c.fillStyle = 'rgba(120,90,40,.2)'; ell(c, 0, 2, 40, 8); c.fill();
    c.fillStyle = '#e8c48f'; c.fillRect(-32, -20, 64, 20); c.fillStyle = '#dcb47a'; c.fillRect(-32, -4, 64, 4);
    for (const [x, w, h] of [[-26, 14, 36], [-6, 16, 50], [16, 14, 34]]) { c.fillStyle = '#e8c48f'; c.fillRect(x, -h, w, h - 18); for (let k = 0; k < 3; k++) c.fillRect(x + k * (w / 3), -h - 4, w / 3 - 1.5, 5); c.fillStyle = '#b48a52'; c.fillRect(x + w / 2 - 2, -h + 8, 4, 6); }
    c.fillStyle = '#6b7685'; c.fillRect(1, -78, 1.6, 24); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(2.6, -78); c.lineTo(14, -73); c.lineTo(2.6, -68); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 34, -12, 14, 12, 2); c.fill(); c.strokeStyle = '#3f8ee0'; c.lineWidth = 1.5; c.beginPath(); c.arc(41, -12, 6, Math.PI, 0); c.stroke();
  },
  lighthouse(c) {
    c.fillStyle = 'rgba(0,30,60,.22)'; ell(c, 6, 4, 44, 10); c.fill();
    c.fillStyle = '#9aa2ad'; ell(c, 0, -4, 40, 12); c.fill(); c.fillStyle = '#b8c0ca'; ell(c, 0, -8, 34, 9); c.fill();
    c.save(); c.beginPath(); c.moveTo(-20, -8); c.lineTo(-13, -150); c.lineTo(13, -150); c.lineTo(20, -8); c.closePath(); c.clip();
    for (let y = -8; y > -160; y -= 28) { c.fillStyle = '#e5484d'; c.fillRect(-22, y - 14, 44, 14); c.fillStyle = '#fff'; c.fillRect(-22, y - 28, 44, 14); }
    c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(6, -160, 20, 160); c.restore();
    c.fillStyle = '#3a3f4b'; c.fillRect(-18, -156, 36, 6);
    c.fillStyle = '#ffe9a8'; c.fillRect(-10, -176, 20, 20); c.strokeStyle = '#3a3f4b'; c.lineWidth = 2; c.strokeRect(-10, -176, 20, 20); c.beginPath(); c.moveTo(0, -176); c.lineTo(0, -156); c.stroke();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(-14, -176); c.lineTo(0, -192); c.lineTo(14, -176); c.closePath(); c.fill();
  },
  rockPile(c, o) {
    const r = rng(o.seed);
    for (let i = 0; i < 6; i++) { const x = (r() - .5) * 60, y = -r() * 10, s = 10 + r() * 10; c.fillStyle = ['#8a929c', '#9aa2ad', '#7d8590'][i % 3]; ell(c, x, y, s * 1.2, s * .8); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; ell(c, x - s * .3, y - s * .3, s * .4, s * .2); c.fill(); }
  },
  gull(c, t, moving) {
    const flap = moving ? Math.sin(t * 16) : .15 + Math.sin(t * 2) * .05;
    c.save(); c.scale(1.4, 1.4);
    c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, 1, 10, 2.6); c.fill();
    c.fillStyle = '#f2b33d'; c.fillRect(-2, -5, 1.6, 5); c.fillRect(1.5, -5, 1.6, 5);
    c.fillStyle = '#fff'; ell(c, 0, -10, 10, 5.5); c.fill(); circ(c, 8, -15, 4.2); c.fill();
    c.fillStyle = '#ffb21a'; c.beginPath(); c.moveTo(11.5, -15); c.lineTo(17, -14); c.lineTo(11.5, -13); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 9, -16, .9); c.fill();
    c.fillStyle = '#9aa2ad'; c.save(); c.translate(-2, -12); c.rotate(-flap * .9); ell(c, -4, 0, 8, 3.2); c.fill(); c.fillStyle = '#3a3f4b'; ell(c, -11, 0, 2.5, 2); c.fill(); c.restore();
    c.fillStyle = '#3a3f4b'; c.beginPath(); c.moveTo(-9, -12); c.lineTo(-14, -11); c.lineTo(-9, -8); c.fill();
    c.restore();
  }
});

// bóng bay buổi tiệc (vẽ động)
ART.balloons = function (c, x, y, t) {
  for (const [dx, col, ph] of [[-14, '#ff5d8f', 0], [0, '#ffd24a', 1.3], [14, '#3f8ee0', 2.6]]) {
    const bx = x + dx + Math.sin(t * 1.4 + ph) * 4, by = y - 64 + Math.cos(t * 1.1 + ph) * 3;
    c.strokeStyle = 'rgba(80,80,80,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * .5, y - 30, bx, by + 13); c.stroke();
    c.fillStyle = col; ell(c, bx, by, 10, 13); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, bx - 3, by - 4, 2.6, 4); c.fill();
  }
};
