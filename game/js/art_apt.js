// Hình vẽ cho Vùng 11 (Khu chung cư Ilsan): người chuyển nhà ôm thùng, đồ chuyển nhà, đồ hỏng cần sửa, tiếng ồn giữa các tầng, hàng giao; toà chung cư, xe thang, phòng bảo vệ, văn phòng ban quản lý, nhà người cao tuổi, sân chơi, xe giao hàng, mèo hoang
Object.assign(LOOK, {
  seokjin: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#2f5d9e', bot: '#2b2f38', cap: '#ff9f43', vest: '#ff9f43', bigbox: true },
  bora: { skin: '#f8d5bd', hair: '#3a2420', style: 'bob', top: '#e9eef3', bot: '#2f3a55', vest: '#3f6fb5', lanyard: '#2bb35a' },
  chagran: { skin: '#f1cdb3', hair: '#cfc8c2', style: 'bun', top: '#b38cf0', bot: '#5d4d6b', apron: '#fff3c4' },
  taeyang: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#2bb35a', bot: '#2b2f38', cap: '#1f8a45', parcel: true },
  na: { skin: '#f3cbb0', hair: '#2b2128', style: 'long', top: '#3f6fb5', bot: '#2b2f38', glasses: true, lanyard: '#ffd24a' },
  mv1: { skin: '#e8bd9c', hair: '#2b2020', style: 'short', top: '#2f5d9e', bot: '#2b2f38', cap: '#ff9f43', vest: '#ff9f43', bigbox: true },
  wk17: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#ff9ac1', bot: '#3a3f4b', bag: '#ffd24a' },
  wk18: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#e5484d', bot: '#2b2f38', cap: '#2b2f38' },
  wk19: { skin: '#efc8ab', hair: '#d6d1cc', style: 'short', top: '#8a6a4a', bot: '#4d4d6b' },
  kd3: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#ffd24a', bot: '#3e6db5', kid: true },
  kd4: { skin: '#f9d8c2', hair: '#3a2420', style: 'pig', top: '#ff7ab0', bot: '#b38cf0', kid: true },
  kd5: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#2bb35a', bot: '#2f3a55', kid: true },
  rider: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#e5484d', bot: '#2b2f38', helmetc: '#ffd24a' }
});

// thùng các-tông to ôm trước bụng
function cbox(c, x, y, w, h) {
  c.fillStyle = '#c9925a'; c.fillRect(x, y, w, h);
  c.fillStyle = '#b07b46'; c.fillRect(x, y, w, h * .18);
  c.fillStyle = '#e8c48f'; c.fillRect(x + w / 2 - w * .08, y, w * .16, h);
  c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x + w - w * .12, y, w * .12, h);
}
const _chibiBase8 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase8(c, L, dir, t, walk);
  if (!L.bigbox || dir === 'up') return;
  const side = dir === 'left' || dir === 'right';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (side) { cbox(c, 2, by - 30, 20, 18); c.fillStyle = L.skin; circ(c, 4, by - 13, 2.4); c.fill(); }
  else { cbox(c, -12, by - 31, 24, 19); c.fillStyle = L.skin; circ(c, -12, by - 16, 2.4); c.fill(); circ(c, 12, by - 16, 2.4); c.fill(); }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
function miniFloors(c, hi, arrow) {
  // mặt cắt toà nhà 3 tầng, tô sáng một tầng
  c.fillStyle = '#e9eef3'; c.fillRect(22, 10, 76, 100); c.fillStyle = '#9aa7b5'; c.fillRect(18, 6, 84, 6);
  for (let k = 0; k < 3; k++) {
    const y = 14 + k * 32;
    c.fillStyle = k === hi ? '#ffd24a' : '#cfd8e2'; c.fillRect(26, y, 68, 26);
    c.fillStyle = '#9fc6dc'; c.fillRect(32, y + 6, 18, 12); c.fillRect(70, y + 6, 18, 12);
    c.fillStyle = '#9aa7b5'; c.fillRect(22, y + 28, 76, 4);
  }
  c.fillStyle = '#e5484d'; c.beginPath();
  if (arrow < 0) { c.moveTo(108, 70); c.lineTo(118, 70); c.lineTo(113, 82); } else { c.moveTo(108, 50); c.lineTo(118, 50); c.lineTo(113, 38); }
  c.closePath(); c.fill(); c.fillRect(111, arrow < 0 ? 40 : 50, 4, 22);
}
function tinyPerson(c, x, y, col, s = 1, hair = '#2b2020') {
  c.fillStyle = col; rr(c, x - 12 * s, y - 34 * s, 24 * s, 34 * s, 10 * s); c.fill();
  c.fillStyle = '#f6d0b5'; circ(c, x, y - 44 * s, 11 * s); c.fill();
  c.fillStyle = hair; c.beginPath(); c.arc(x, y - 47 * s, 11.5 * s, Math.PI, 0); c.fill();
}
function aptDoor(c, x, y, w, h, col = '#8a6a4a') {
  c.fillStyle = shade(col, -.25); rr(c, x - 3, y - 3, w + 6, h + 3, 3); c.fill();
  c.fillStyle = col; rr(c, x, y, w, h, 2); c.fill();
  c.fillStyle = '#ffd24a'; circ(c, x + w - 8, y + h * .55, 3); c.fill();
  c.fillStyle = '#2b2f38'; rr(c, x + w / 2 - 6, y + 10, 12, 8, 2); c.fill();
}
Object.assign(ICONS, {
  movetruck(c) {
    shadow(c, 52);
    cbox(c, 46, 26, 26, 22); cbox(c, 74, 30, 24, 18); c.fillStyle = '#8a5a3a'; c.fillRect(54, 10, 6, 16); c.fillStyle = '#ff9ac1'; rr(c, 76, 14, 18, 16, 4); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 40, 48, 68, 36, 4); c.fill(); c.fillStyle = '#ff9f43'; c.fillRect(40, 60, 68, 6);
    c.fillStyle = '#ff9f43'; rr(c, 10, 56, 32, 28, 6); c.fill(); c.fillStyle = '#bfe3f7'; rr(c, 14, 60, 18, 12, 3); c.fill();
    wheel(c, 26, 88, 9); wheel(c, 88, 88, 9);
  },
  apbox(c) {
    shadow(c, 46);
    c.fillStyle = '#c9925a'; c.fillRect(20, 46, 80, 58); c.fillStyle = '#b07b46'; c.beginPath(); c.moveTo(20, 46); c.lineTo(36, 28); c.lineTo(116, 28); c.lineTo(100, 46); c.closePath(); c.fill();
    c.fillStyle = '#9a6a38'; c.beginPath(); c.moveTo(100, 46); c.lineTo(116, 28); c.lineTo(116, 86); c.lineTo(100, 104); c.closePath(); c.fill();
    c.fillStyle = '#e8c48f'; c.fillRect(54, 46, 12, 58); c.beginPath(); c.moveTo(54, 46); c.lineTo(70, 28); c.lineTo(82, 28); c.lineTo(66, 46); c.closePath(); c.fill();
    c.strokeStyle = '#6b4a2e'; c.lineWidth = 3; c.lineCap = 'round'; for (const x of [30, 84]) { c.beginPath(); c.moveTo(x, 70); c.lineTo(x, 58); c.moveTo(x - 5, 63); c.lineTo(x, 58); c.lineTo(x + 5, 63); c.stroke(); } c.lineCap = 'butt';
  },
  packbag(c) {
    shadow(c, 48);
    c.fillStyle = '#b07b46'; c.beginPath(); c.moveTo(14, 54); c.lineTo(4, 36); c.lineTo(36, 36); c.lineTo(40, 54); c.closePath(); c.fill(); c.beginPath(); c.moveTo(106, 54); c.lineTo(116, 36); c.lineTo(84, 36); c.lineTo(80, 54); c.closePath(); c.fill();
    c.fillStyle = '#ff9ac1'; rr(c, 26, 34, 30, 26, 4); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, 56, 28, 32, 30, 4); c.fill(); c.fillStyle = '#fff'; c.fillRect(70, 28, 4, 30);
    c.fillStyle = '#c9925a'; c.fillRect(14, 54, 92, 52); c.fillStyle = '#b07b46'; c.fillRect(14, 54, 92, 8);
    c.fillStyle = '#e8c48f'; circ(c, 96, 22, 14); c.fill(); c.fillStyle = '#fff'; circ(c, 96, 22, 6); c.fill(); c.fillStyle = '#e8c48f'; c.fillRect(82, 22, 12, 30);
  },
  carry(c) {
    shadow(c, 46);
    cbox(c, 28, 24, 64, 52);
    c.fillStyle = '#f6d0b5'; rr(c, 14, 62, 26, 14, 7); c.fill(); rr(c, 80, 62, 26, 14, 7); c.fill();
    c.fillStyle = '#2f5d9e'; c.fillRect(2, 64, 16, 12); c.fillRect(102, 64, 16, 12);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(24, 98); c.lineTo(96, 98); c.moveTo(84, 90); c.lineTo(96, 98); c.lineTo(84, 106); c.stroke(); c.lineCap = 'butt';
  },
  broken(c) {
    shadow(c, 48);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(14, 70); c.lineTo(50, 50); c.lineTo(58, 66); c.lineTo(46, 92); c.lineTo(20, 96); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(64, 46); c.lineTo(102, 60); c.lineTo(106, 94); c.lineTo(70, 98); c.lineTo(62, 74); c.closePath(); c.fill();
    c.strokeStyle = '#9fc6dc'; c.lineWidth = 3; c.beginPath(); c.moveTo(22, 82); c.lineTo(44, 74); c.moveTo(72, 84); c.lineTo(98, 78); c.stroke();
    c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; c.beginPath(); c.moveTo(14, 70); c.lineTo(50, 50); c.lineTo(58, 66); c.lineTo(46, 92); c.lineTo(20, 96); c.closePath(); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(56, 24); c.lineTo(64, 30); c.lineTo(58, 36); c.closePath(); c.fill(); c.beginPath(); c.moveTo(82, 26); c.lineTo(90, 22); c.lineTo(88, 32); c.closePath(); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, 30); c.lineTo(34, 22); c.moveTo(76, 18); c.lineTo(76, 8); c.moveTo(100, 36); c.lineTo(108, 30); c.stroke(); c.lineCap = 'butt';
  },
  bookshelf(c) {
    shadow(c, 44);
    c.fillStyle = '#a8784e'; rr(c, 22, 8, 76, 100, 4); c.fill(); c.fillStyle = '#7a5434'; for (const y of [8, 40, 72, 102]) c.fillRect(22, y, 76, 6);
    const cols = ['#e5484d', '#3f8ee0', '#ffd24a', '#2bb35a', '#b38cf0', '#ff9f43'];
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const h = 22 + ((k * 7 + r * 3) % 5) * 2; c.fillStyle = cols[(k + r * 2) % 6]; c.fillRect(28 + k * 11, 40 + r * 32 - h, 9, h); }
  },
  housewarm(c) {
    shadow(c, 50);
    c.fillStyle = '#f2ead9'; c.fillRect(22, 50, 60, 52); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(14, 54); c.lineTo(52, 20); c.lineTo(90, 54); c.closePath(); c.fill();
    c.fillStyle = '#8a6a4a'; c.fillRect(44, 72, 16, 30); c.fillStyle = '#ffe9a8'; c.fillRect(28, 62, 12, 12); c.fillRect(64, 62, 12, 12);
    // quà tân gia: cuộn giấy vệ sinh
    for (const [x, y] of [[90, 92], [106, 92], [98, 74]]) { c.fillStyle = '#fff'; rr(c, x - 8, y - 9, 16, 18, 4); c.fill(); c.fillStyle = '#d6dde5'; ell(c, x, y - 9, 8, 3); c.fill(); c.fillStyle = '#9fc6dc'; ell(c, x, y - 9, 3, 1.4); c.fill(); }
    for (const [x, y, col] of [[18, 20, '#ffd24a'], [96, 16, '#3f8ee0'], [30, 8, '#ff7ab0'], [106, 40, '#2bb35a']]) { c.fillStyle = col; c.save(); c.translate(x, y); c.rotate(x); c.fillRect(-4, -2, 8, 4); c.restore(); }
  },
  outoforder(c) {
    shadow(c, 42);
    c.fillStyle = '#e9eef3'; rr(c, 22, 20, 76, 86, 8); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; rr(c, 22, 20, 76, 86, 8); c.stroke();
    c.fillStyle = '#5d6b7a'; circ(c, 60, 68, 24); c.fill(); c.fillStyle = '#9fc6dc'; circ(c, 60, 68, 17); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, 53, 64, 2.5); c.fill(); circ(c, 67, 64, 2.5); c.fill(); c.strokeStyle = '#2b2f38'; c.lineWidth = 2; c.beginPath(); c.arc(60, 78, 6, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.fillStyle = 'rgba(120,130,145,.6)'; circ(c, 92, 14, 8); c.fill(); circ(c, 104, 8, 6); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 30, 28, 12); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 18px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', 30, 29);
  },
  boiler(c) {
    c.fillStyle = '#e6dccb'; c.fillRect(0, 0, 120, 120);
    c.fillStyle = '#9aa7b5'; c.fillRect(42, 92, 6, 28); c.fillRect(58, 92, 6, 28); c.fillRect(74, 92, 6, 28);
    c.fillStyle = '#fff'; rr(c, 24, 10, 72, 86, 8); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 3; rr(c, 24, 10, 72, 86, 8); c.stroke();
    c.fillStyle = '#2b2f38'; rr(c, 36, 22, 48, 22, 4); c.fill(); c.fillStyle = '#7fe0a0'; c.font = 'bold 14px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('45°', 60, 34);
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(60, 56); c.quadraticCurveTo(74, 70, 66, 82); c.quadraticCurveTo(60, 88, 54, 82); c.quadraticCurveTo(46, 70, 60, 56); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 60, 76, 5, 7); c.fill();
  },
  poweroff(c) {
    c.fillStyle = '#2b3a66'; rr(c, 8, 8, 104, 104, 16); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(60, 64, 30, -Math.PI * .3, Math.PI * 1.3); c.stroke(); c.beginPath(); c.moveTo(60, 26); c.lineTo(60, 60); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#fff4b0'; for (const [x, y] of [[22, 22], [98, 26], [94, 98]]) { circ(c, x, y, 2); c.fill(); }
  },
  ceilinglight(c) {
    c.fillStyle = '#efe6d6'; c.fillRect(0, 0, 120, 120); c.fillStyle = '#d9cbb3'; c.fillRect(0, 0, 120, 14);
    c.fillStyle = 'rgba(255,230,140,.45)'; c.beginPath(); c.moveTo(34, 40); c.lineTo(86, 40); c.lineTo(116, 118); c.lineTo(4, 118); c.closePath(); c.fill();
    c.fillStyle = '#9aa7b5'; c.fillRect(58, 14, 4, 12); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(30, 44); c.quadraticCurveTo(60, 14, 90, 44); c.closePath(); c.fill();
    c.fillStyle = '#ffe36b'; ell(c, 60, 46, 18, 7); c.fill();
  },
  leak(c) {
    c.fillStyle = '#e9eef3'; c.fillRect(0, 0, 120, 120); c.fillStyle = '#cfd8e2'; c.fillRect(0, 0, 120, 26);
    c.fillStyle = 'rgba(120,150,180,.35)'; ell(c, 56, 24, 26, 6); c.fill();
    c.fillStyle = '#3f8ee0'; for (const [x, y, s] of [[56, 40, 1], [50, 62, .8], [60, 78, .9]]) { c.beginPath(); c.moveTo(x, y - 9 * s); c.quadraticCurveTo(x + 7 * s, y + 2 * s, x, y + 5 * s); c.quadraticCurveTo(x - 7 * s, y + 2 * s, x, y - 9 * s); c.fill(); }
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(34, 88); c.lineTo(86, 88); c.lineTo(80, 114); c.lineTo(40, 114); c.closePath(); c.fill(); c.fillStyle = '#7fbde8'; ell(c, 60, 90, 24, 5); c.fill();
  },
  clogged(c) {
    c.fillStyle = '#d6dde5'; rr(c, 8, 40, 104, 70, 10); c.fill(); c.fillStyle = '#fff'; rr(c, 16, 46, 88, 50, 20); c.fill();
    c.fillStyle = '#9fc6dc'; ell(c, 60, 66, 38, 16); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; for (const [x, y, r] of [[44, 62, 4], [70, 68, 3], [58, 58, 2.5]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#9aa7b5'; c.fillRect(54, 10, 12, 30); rr(c, 46, 8, 34, 8, 4); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(86, 14); c.lineTo(108, 36); c.moveTo(108, 14); c.lineTo(86, 36); c.stroke(); c.lineCap = 'butt';
  },
  fixit(c) {
    shadow(c, 40);
    c.save(); c.translate(60, 60); c.rotate(-Math.PI / 4);
    c.fillStyle = '#9aa7b5'; rr(c, -7, -36, 14, 72, 6); c.fill(); c.beginPath(); c.arc(0, -40, 15, 0, TAU); c.fill(); c.fillStyle = '#eef3f7'; c.fillRect(-6, -58, 12, 18);
    c.restore();
    c.save(); c.translate(60, 60); c.rotate(Math.PI / 4);
    c.fillStyle = '#e5484d'; rr(c, -9, 6, 18, 40, 7); c.fill(); c.fillStyle = '#c9d2dc'; c.fillRect(-3, -44, 6, 52); c.fillStyle = '#5d6b7a'; c.fillRect(-4, -50, 8, 8);
    c.restore();
  },
  technician(c) {
    shadow(c, 44);
    tinyPerson(c, 46, 104, '#3f6fb5', 1.25);
    c.fillStyle = '#ff9f43'; c.beginPath(); c.arc(46, 46, 15, Math.PI, 0); c.fill(); c.fillRect(30, 44, 34, 5);
    c.fillStyle = '#e5484d'; rr(c, 70, 70, 40, 30, 4); c.fill(); c.fillStyle = '#b8352a'; c.fillRect(70, 80, 40, 4); c.strokeStyle = '#2b2f38'; c.lineWidth = 3; c.beginPath(); c.moveTo(80, 70); c.lineTo(80, 62); c.lineTo(100, 62); c.lineTo(100, 70); c.stroke();
    c.save(); c.translate(94, 30); c.rotate(.6); c.fillStyle = '#9aa7b5'; rr(c, -4, -18, 8, 34, 4); c.fill(); c.beginPath(); c.arc(0, -20, 9, 0, TAU); c.fill(); c.restore();
  },
  visit(c) {
    c.fillStyle = '#e9e2d4'; c.fillRect(0, 0, 120, 120);
    aptDoor(c, 50, 16, 50, 94);
    c.fillStyle = '#fff'; rr(c, 106, 50, 10, 14, 3); c.fill(); c.fillStyle = '#3f8ee0'; circ(c, 111, 57, 3); c.fill();
    tinyPerson(c, 26, 112, '#2bb35a', 1.1);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(111, 57, 8 + k * 6, -Math.PI * .4, Math.PI * .4); c.stroke(); } c.lineCap = 'butt';
  },
  inspect(c) {
    shadow(c, 44);
    c.fillStyle = '#a8784e'; rr(c, 18, 14, 70, 94, 6); c.fill(); c.fillStyle = '#fff'; c.fillRect(24, 26, 58, 76); c.fillStyle = '#5d6b7a'; rr(c, 38, 8, 30, 12, 3); c.fill();
    for (let k = 0; k < 4; k++) { const y = 36 + k * 16; c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(30, y); c.lineTo(34, y + 4); c.lineTo(40, y - 3); c.stroke(); c.fillStyle = '#9aa7b5'; c.fillRect(46, y - 2, 28, 4); }
    c.strokeStyle = '#2b2f38'; c.lineWidth = 6; circ(c, 86, 80, 16); c.stroke(); c.fillStyle = 'rgba(159,211,240,.5)'; circ(c, 86, 80, 13); c.fill(); c.lineCap = 'round'; c.beginPath(); c.moveTo(98, 92); c.lineTo(110, 106); c.stroke(); c.lineCap = 'butt';
  },
  neighbor(c) {
    c.fillStyle = '#e9e2d4'; c.fillRect(0, 0, 120, 120); c.fillStyle = '#d9cfbf'; c.fillRect(0, 100, 120, 20);
    aptDoor(c, 8, 22, 40, 78, '#6b8fb5'); aptDoor(c, 72, 22, 40, 78, '#b5836b');
    tinyPerson(c, 46, 112, '#ff9ac1', .95); tinyPerson(c, 76, 112, '#3f8ee0', .95, '#cfc8c2');
    c.fillStyle = '#f6d0b5'; circ(c, 30, 58, 5); c.fill(); circ(c, 92, 58, 5); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 26); c.bezierCurveTo(52, 16, 40, 26, 60, 40); c.bezierCurveTo(80, 26, 68, 16, 60, 26); c.fill();
  },
  downstairs(c) { miniFloors(c, 2, -1); },
  upstairs(c) { miniFloors(c, 0, 1); },
  noise(c) {
    c.fillStyle = '#e9eef3'; c.fillRect(0, 0, 120, 120);
    c.fillStyle = '#9aa7b5'; c.fillRect(0, 56, 120, 10);
    tinyPerson(c, 44, 56, '#e5484d', .9); tinyPerson(c, 70, 118, '#b38cf0', .9, '#cfc8c2');
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.lineCap = 'round';
    for (const [x, a] of [[30, -1], [58, 1]]) { c.beginPath(); c.moveTo(x, 70); c.lineTo(x + a * 6, 78); c.moveTo(x + 6, 70); c.lineTo(x + 6 + a * 4, 82); c.stroke(); }
    c.fillStyle = '#ffd24a'; star(c, 98, 76, 10, 4, '#ffd24a'); star(c, 20, 86, 7, 3, '#ffd24a');
    c.lineCap = 'butt';
  },
  footsteps(c) {
    c.fillStyle = '#efe6d6'; c.fillRect(0, 0, 120, 120);
    const foot = (x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#5d6b7a'; ell(c, 0, 0, 8, 13); c.fill(); for (let k = 0; k < 4; k++) { circ(c, -6 + k * 4, -16 - (k === 0 ? 1 : 0), 2.4 - k * .2); c.fill(); } c.restore(); };
    foot(30, 96, -.2); foot(52, 72, .2); foot(64, 48, -.2); foot(86, 24, .2);
  },
  loud(c) {
    c.fillStyle = '#fff2f2'; rr(c, 6, 6, 108, 108, 16); c.fill();
    c.fillStyle = '#f6d0b5'; circ(c, 60, 64, 26); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 58, 27, Math.PI, 0); c.fill();
    c.fillStyle = '#f6d0b5'; rr(c, 28, 56, 12, 20, 6); c.fill(); rr(c, 80, 56, 12, 20, 6); c.fill();
    c.strokeStyle = '#2b2020'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(48, 64); c.lineTo(54, 68); c.lineTo(48, 72); c.moveTo(72, 64); c.lineTo(66, 68); c.lineTo(72, 72); c.stroke();
    c.beginPath(); c.arc(60, 82, 5, Math.PI, 0); c.stroke();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.lineCap = 'round'; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(60 + s * (36 + k * 7), 40 - k * 6); c.lineTo(60 + s * (44 + k * 7), 34 - k * 6); c.stroke(); } c.lineCap = 'butt';
  },
  slippers(c) {
    shadow(c, 46);
    for (const [x, a] of [[40, -.12], [80, .12]]) {
      c.save(); c.translate(x, 64); c.rotate(a);
      c.fillStyle = '#fff3c4'; ell(c, 0, 4, 17, 38); c.fill();
      c.fillStyle = '#ff9ac1'; c.beginPath(); c.moveTo(-17, -18); c.quadraticCurveTo(0, -34, 17, -18); c.lineTo(15, 2); c.quadraticCurveTo(0, -6, -15, 2); c.closePath(); c.fill();
      c.fillStyle = '#fff'; circ(c, 0, -14, 5); c.fill();
      c.restore();
    }
  },
  floormat(c) {
    const cols = ['#ff9ac1', '#7fd3ff', '#ffd24a', '#8fe0a0'];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { c.fillStyle = cols[(i + j) % 4]; rr(c, 10 + i * 34, 16 + j * 30, 32, 28, 3); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.45)'; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { c.fillRect(14 + i * 34, 20 + j * 30, 10, 3); }
    c.fillStyle = '#c9b9a5'; rr(c, 10, 106, 100, 8, 4); c.fill();
  },
  understand(c) {
    c.fillStyle = '#fff'; rr(c, 6, 14, 58, 40, 14); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 6, 14, 58, 40, 14); c.stroke();
    c.fillStyle = '#ffd24a'; rr(c, 54, 56, 60, 40, 14); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(35, 30); c.bezierCurveTo(28, 20, 16, 30, 35, 44); c.bezierCurveTo(54, 30, 42, 20, 35, 30); c.fill();
    c.strokeStyle = '#2b8a4a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(72, 76); c.lineTo(80, 84); c.lineTo(96, 66); c.stroke(); c.lineCap = 'butt';
  },
  parcelbox(c) {
    shadow(c, 48);
    c.fillStyle = '#c9925a'; c.fillRect(16, 36, 88, 68); c.fillStyle = '#b07b46'; c.fillRect(16, 36, 88, 10);
    c.fillStyle = '#e8c48f'; c.fillRect(54, 36, 12, 68);
    c.fillStyle = '#fff'; rr(c, 24, 58, 40, 32, 3); c.fill(); c.fillStyle = '#2b2f38'; for (let k = 0; k < 9; k++) c.fillRect(28 + k * 4, 76, k % 3 ? 2 : 3, 10); c.fillStyle = '#9aa7b5'; c.fillRect(28, 64, 30, 3); c.fillRect(28, 70, 22, 3);
    c.fillStyle = '#2bb35a'; circ(c, 88, 72, 9); c.fill();
  },
  delivery(c) {
    shadow(c, 50);
    c.fillStyle = '#e5484d'; rr(c, 64, 30, 40, 34, 5); c.fill(); c.fillStyle = '#fff'; c.font = `bold 12px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('배달', 84, 47);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(24, 88); c.lineTo(34, 62); c.lineTo(60, 62); c.lineTo(70, 74); c.lineTo(98, 74); c.lineTo(100, 88); c.closePath(); c.fill();
    c.strokeStyle = '#2b2f38'; c.lineWidth = 4; c.beginPath(); c.moveTo(34, 62); c.lineTo(28, 40); c.lineTo(18, 40); c.stroke();
    wheel(c, 30, 92, 11); wheel(c, 94, 92, 11);
    c.strokeStyle = 'rgba(63,142,224,.5)'; c.lineWidth = 3; for (const y of [56, 70, 84]) { c.beginPath(); c.moveTo(2, y); c.lineTo(14, y); c.stroke(); }
  },
  guardroom(c) {
    shadow(c, 48);
    c.fillStyle = '#e9eef3'; c.fillRect(18, 34, 84, 74); c.fillStyle = '#5d6b7a'; c.fillRect(12, 26, 96, 12);
    c.fillStyle = '#9fc6dc'; c.fillRect(28, 46, 64, 32);
    c.fillStyle = '#2f4a73'; rr(c, 48, 60, 24, 18, 6); c.fill(); c.fillStyle = '#f6d0b5'; circ(c, 60, 56, 8); c.fill(); c.fillStyle = '#2f4a73'; c.beginPath(); c.arc(60, 53, 9, Math.PI, 0); c.fill(); c.fillRect(50, 52, 20, 3);
    koSign(c, 60, 92, 60, 18, '#2f4a73', '#fff', '경비실', 12);
  },
  away(c) {
    c.fillStyle = '#e9e2d4'; c.fillRect(0, 0, 120, 120);
    aptDoor(c, 30, 12, 60, 100, '#7a8aa0');
    c.fillStyle = '#fff'; rr(c, 38, 42, 44, 28, 3); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 2; rr(c, 38, 42, 44, 28, 3); c.stroke();
    c.fillStyle = '#e5484d'; c.font = `bold 11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('부재중', 60, 56);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(46, 42); c.lineTo(60, 30); c.lineTo(74, 42); c.stroke();
  },
  entrust(c) {
    shadow(c, 46);
    cbox(c, 40, 34, 40, 32);
    c.fillStyle = '#f6d0b5'; rr(c, 14, 62, 34, 14, 7); c.fill(); c.fillStyle = '#2bb35a'; c.fillRect(2, 62, 16, 14);
    c.fillStyle = '#efc8ab'; rr(c, 72, 62, 34, 14, 7); c.fill(); c.fillStyle = '#2f4a73'; c.fillRect(102, 62, 16, 14);
    c.strokeStyle = '#ff9f43'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, 98); c.lineTo(86, 98); c.moveTo(76, 90); c.lineTo(86, 98); c.lineTo(76, 106); c.stroke(); c.lineCap = 'butt';
  },
  doorstep(c) {
    c.fillStyle = '#e9e2d4'; c.fillRect(0, 0, 120, 120); c.fillStyle = '#c9bca8'; c.fillRect(0, 96, 120, 24);
    aptDoor(c, 36, 8, 52, 88, '#6b8fb5');
    c.fillStyle = '#9a8f7c'; rr(c, 30, 96, 64, 8, 3); c.fill();
    cbox(c, 70, 74, 34, 26);
  },
  shipping(c) {
    c.fillStyle = '#eef4fa'; rr(c, 4, 4, 112, 112, 14); c.fill();
    c.strokeStyle = '#9aa7b5'; c.setLineDash([6, 6]); c.lineWidth = 3; c.beginPath(); c.moveTo(16, 92); c.quadraticCurveTo(50, 50, 96, 34); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(96, 26, 11, Math.PI, 0); c.lineTo(96, 46); c.closePath(); c.fill(); c.fillStyle = '#fff'; circ(c, 96, 26, 4); c.fill();
    c.fillStyle = '#2bb35a'; rr(c, 20, 66, 46, 26, 3); c.fill(); c.fillStyle = '#ffd24a'; rr(c, 66, 74, 20, 18, 3); c.fill(); c.fillStyle = '#bfe3f7'; c.fillRect(72, 77, 10, 7);
    wheel(c, 32, 96, 7); wheel(c, 74, 96, 7);
  },
  returnbox(c) {
    shadow(c, 44);
    cbox(c, 36, 46, 56, 50);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(56, 40, 26, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(22, 46); c.lineTo(42, 40); c.lineTo(26, 26); c.closePath(); c.fill();
  }
});

// ───── đồ vật khu chung cư (gốc toạ độ = chân giữa) ─────
Object.assign(ART, {
  aptTower(c, o) {
    const w = o.w, h = o.h, col = o.col || '#f3efe6', acc = o.acc || '#3f8ee0', r = rng(w * 7 + h);
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 9);
    // mái, bồn nước trên nóc
    c.fillStyle = shade(col, -.14); c.fillRect(-34, -h - 28, 68, 24); c.fillStyle = shade(col, -.22); c.fillRect(-34, -h - 28, 68, 4);
    c.fillStyle = col; c.fillRect(-w / 2, -h, w, h);
    c.fillStyle = shade(col, -.07); c.fillRect(w / 2 - 24, -h, 24, h);
    c.fillStyle = shade(col, -.16); c.fillRect(-w / 2 - 4, -h - 6, w + 8, 8);
    c.fillStyle = acc; c.fillRect(-w / 2, -h + 6, w, 5);
    // tên khu và số toà
    c.fillStyle = shade(acc, -.1); c.font = `bold 13px ${KFONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('햇살마을', -w / 2 + 14, -h + 30);
    c.font = `900 30px "Be Vietnam Pro",sans-serif`; c.textAlign = 'right'; c.fillStyle = acc; c.fillText(o.no, w / 2 - 30, -h + 32);
    c.font = `bold 14px ${KFONT}`; c.fillText('동', w / 2 - 12 + 0, -h + 38 - 4 + 0);
    // các tầng: dải cửa kính ban công
    const fh = 22, top = -h + 56, bot = -56, unit = 58;
    for (let y = top; y + fh <= bot; y += fh) {
      for (let x = -w / 2 + 12; x + unit - 8 <= w / 2 - 28; x += unit) {
        const lit = r() < .22, kind = r();
        c.fillStyle = lit ? '#ffe9a8' : '#a9cbe0'; c.fillRect(x, y + 3, unit - 10, 12);
        c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + 2, y + 4, 8, 10);
        c.fillStyle = shade(col, -.2); c.fillRect(x + (unit - 10) / 2 - 1, y + 3, 2, 12);
        c.fillStyle = '#fff'; c.fillRect(x - 2, y + 15, unit - 6, 3);
        if (kind < .16) { c.fillStyle = '#4f9e4b'; circ(c, x + 8, y + 12, 4); c.fill(); circ(c, x + 14, y + 13, 3); c.fill(); }
        else if (kind < .28) { for (let k = 0; k < 3; k++) { c.fillStyle = ['#ff9ac1', '#7fd3ff', '#fff'][k]; c.fillRect(x + 20 + k * 6, y + 7, 4, 7); } }
        else if (kind < .36) { c.fillStyle = '#e9eef3'; c.fillRect(x + unit - 16, y + 7, 9, 8); c.fillStyle = '#9aa7b5'; circ(c, x + unit - 11.5, y + 11, 2.4); c.fill(); }
      }
    }
    if (o.open) { const x = o.open[0], y = top + o.open[1] * fh; c.fillStyle = '#4a4a55'; c.fillRect(x, y + 3, 48, 12); c.fillStyle = '#ffe9a8'; c.fillRect(x + 4, y + 6, 14, 9); }
    // tầng trệt: sảnh, mái che, đèn
    c.fillStyle = shade(col, -.1); c.fillRect(-w / 2, -56, w, 56);
    c.fillStyle = '#d8ecf5'; c.fillRect(-30, -44, 60, 44); c.fillStyle = '#5d6b7a'; c.fillRect(-1, -44, 2, 44);
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-26, -40, 8, 36); c.fillRect(4, -40, 8, 36);
    c.fillStyle = acc; rr(c, -42, -54, 84, 9, 3); c.fill();
    c.fillStyle = '#fff'; c.font = `bold 9px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.fillText(o.no + '동', 0, -49);
    for (const x of [-w / 2 + 30, w / 2 - 60]) { c.fillStyle = '#a9cbe0'; c.fillRect(x, -44, 30, 22); c.fillStyle = shade(col, -.2); c.fillRect(x, -22, 30, 3); }
    // bồn hoa chân toà
    c.fillStyle = '#9a8f7c'; c.fillRect(-w / 2 + 6, -10, w / 2 - 44, 10); c.fillRect(38, -10, w / 2 - 44, 10);
    for (let x = -w / 2 + 12; x < -38; x += 12) { circ(c, x, -12, 7); fillWith(c, r() < .5 ? '#5f9e4b' : '#6aab55'); if (r() < .4) { circ(c, x + 2, -15, 2.4); fillWith(c, ['#ff7ab0', '#b38cf0', '#fff'][Math.floor(r() * 3)]); } }
    for (let x = 44; x < w / 2 - 6; x += 12) { circ(c, x, -12, 7); fillWith(c, r() < .5 ? '#5f9e4b' : '#6aab55'); if (r() < .4) { circ(c, x + 2, -15, 2.4); fillWith(c, ['#ff7ab0', '#b38cf0', '#fff'][Math.floor(r() * 3)]); } }
  },
  ladderTruck(c, o) {
    const [tx, ty] = [o.tx, o.ty], px = 46, py = -46;
    c.fillStyle = 'rgba(40,40,30,.25)'; ell(c, 0, 2, 96, 8); c.fill();
    // chân chống
    c.fillStyle = '#5d6370'; for (const x of [-30, 70]) { c.fillRect(x - 3, -24, 6, 24); c.fillRect(x - 9, -3, 18, 4); }
    // thân xe, cabin bên trái
    c.fillStyle = '#ffd24a'; rr(c, -36, -46, 120, 30, 4); c.fill(); c.fillStyle = '#e0b020'; c.fillRect(-36, -24, 120, 6);
    koSign(c, 20, -34, 64, 16, '#2b2f38', '#ffd24a', '사다리차', 11);
    c.fillStyle = '#ffffff'; rr(c, -84, -62, 50, 46, 7); c.fill(); c.fillStyle = '#bfe3f7'; rr(c, -80, -58, 24, 18, 4); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(-84, -30, 50, 5);
    wheel(c, -60, -10, 10); wheel(c, 10, -10, 10); wheel(c, 60, -10, 10);
    // thang chéo lên cửa sổ
    const dx = tx - px, dy = ty - py, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy * 7, ny = ux * 7;
    c.strokeStyle = '#c99a1a'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(px + nx, py + ny); c.lineTo(tx + nx, ty + ny); c.moveTo(px - nx, py - ny); c.lineTo(tx - nx, ty - ny); c.stroke();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(px + nx, py + ny); c.lineTo(tx + nx, ty + ny); c.moveTo(px - nx, py - ny); c.lineTo(tx - nx, ty - ny); c.stroke();
    c.strokeStyle = '#8a6a1a'; c.lineWidth = 1.4; for (let s = 10; s < L - 4; s += 11) { const x = px + ux * s, y = py + uy * s; c.beginPath(); c.moveTo(x + nx, y + ny); c.lineTo(x - nx, y - ny); c.stroke(); }
    c.fillStyle = '#5d6370'; circ(c, px, py, 8); c.fill(); c.fillStyle = '#ffd24a'; circ(c, px, py, 4); c.fill();
  },
  ladderLift(c, o, u) {
    // giỏ nâng chạy trên thang, đi lên có thùng
    const px = 46, py = -46, x = px + (o.tx - px) * u, y = py + (o.ty - py) * u;
    c.fillStyle = '#5d6370'; c.fillRect(x - 13, y - 2, 26, 4);
    if (o.full) { cbox(c, x - 11, y - 16, 12, 14); cbox(c, x + 1, y - 12, 10, 10); }
    c.strokeStyle = '#5d6370'; c.lineWidth = 1.4; c.strokeRect(x - 13, y - 16, 26, 14);
  },
  guardBooth(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-60, -4, 120, 8);
    c.fillStyle = '#e9eef3'; c.fillRect(-52, -88, 104, 88); c.fillStyle = '#5d6b7a'; c.fillRect(-58, -96, 116, 10);
    c.fillStyle = '#9fc6dc'; c.fillRect(-42, -76, 56, 34); c.strokeStyle = '#5d6b7a'; c.lineWidth = 2; c.strokeRect(-42, -76, 56, 34);
    c.fillStyle = '#2f4a73'; rr(c, -24, -56, 22, 14, 5); c.fill(); c.fillStyle = '#efc8ab'; circ(c, -13, -60, 6); c.fill(); c.fillStyle = '#2f4a73'; c.beginPath(); c.arc(-13, -62, 7, Math.PI, 0); c.fill();
    c.fillStyle = '#8a6a4a'; rr(c, 22, -70, 24, 70, 2); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 40, -34, 2.4); c.fill();
    koSign(c, -14, -28, 62, 18, '#2f4a73', '#fff', '경비실', 12);
    // hàng giao chất bên ngoài
    cbox(c, -78, -22, 22, 20); cbox(c, -74, -38, 16, 16); cbox(c, -54, -14, 14, 13);
  },
  mailboxes(c) {
    c.fillStyle = 'rgba(40,40,30,.18)'; c.fillRect(-34, -3, 68, 6);
    c.fillStyle = '#9aa7b5'; c.fillRect(-32, -66, 64, 66);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = -28 + i * 15, y = -62 + j * 15; c.fillStyle = '#c9d2dc'; c.fillRect(x, y, 13, 13); c.fillStyle = '#5d6b7a'; c.fillRect(x + 3, y + 3, 7, 2); if ((i + j * 3) % 5 === 0) { c.fillStyle = '#fff'; c.fillRect(x + 2, y + 6, 9, 5); } }
  },
  mgmtOffice(c) {
    const w = 230, h = 130;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 9);
    c.fillStyle = '#eee7da'; c.fillRect(-w / 2, -h, w, h); c.fillStyle = '#b8a88e'; c.fillRect(-w / 2 - 6, -h - 8, w + 12, 10);
    koSign(c, 0, -h + 24, 140, 26, '#2f5d9e', '#fff', '관리사무소', 17);
    c.fillStyle = '#bfe3f7'; c.fillRect(-26, -84, 52, 84); c.fillStyle = '#5d6b7a'; c.fillRect(-1, -84, 2, 84); c.fillRect(-28, -86, 56, 3);
    for (const x of [-w / 2 + 14, w / 2 - 74]) { c.fillStyle = '#9fc6dc'; c.fillRect(x, -88, 60, 40); c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(x, -88, 60, 40); c.beginPath(); c.moveTo(x + 30, -88); c.lineTo(x + 30, -48); c.stroke(); }
    // bảng tin dán thông báo
    c.fillStyle = '#8a6a4a'; c.fillRect(-w / 2 + 14, -40, 60, 34); c.fillStyle = '#e9d8b8'; c.fillRect(-w / 2 + 17, -37, 54, 28);
    for (const [x, y, col] of [[0, 0, '#fff'], [18, 2, '#fff7c4'], [36, 0, '#ffe0e8'], [8, 14, '#e0f0ff'], [30, 14, '#fff']]) { c.fillStyle = col; c.fillRect(-w / 2 + 20 + x, -34 + y, 14, 12); c.fillStyle = '#e5484d'; circ(c, -w / 2 + 27 + x, -33 + y, 1.4); c.fill(); }
    c.fillStyle = '#5f9e4b'; for (const x of [w / 2 - 66, w / 2 - 22]) { c.fillStyle = '#9a8f7c'; c.fillRect(x - 10, -16, 20, 16); c.fillStyle = '#5f9e4b'; circ(c, x, -22, 12); c.fill(); }
  },
  seniorCenter(c) {
    const w = 200, h = 96;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 9);
    c.fillStyle = '#f2ead9'; c.fillRect(-w / 2, -h, w, h);
    c.fillStyle = '#4a6b5a'; c.beginPath(); c.moveTo(-w / 2 - 24, -h + 2); c.quadraticCurveTo(-w / 2 - 6, -h - 4, -w / 2 + 10, -h - 40); c.lineTo(w / 2 - 10, -h - 40); c.quadraticCurveTo(w / 2 + 6, -h - 4, w / 2 + 24, -h + 2); c.closePath(); c.fill();
    c.strokeStyle = '#38554a'; c.lineWidth = 2; for (let x = -w / 2; x < w / 2; x += 12) { c.beginPath(); c.moveTo(x, -h - 2); c.lineTo(x + 4, -h - 36); c.stroke(); }
    c.fillStyle = '#8a5a3a'; c.fillRect(-w / 2 - 20, -h, w + 40, 6);
    koSign(c, 0, -h + 22, 86, 24, '#8a5a3a', '#fff', '경로당', 16);
    c.fillStyle = '#c99a5f'; c.fillRect(-24, -62, 48, 62); c.strokeStyle = '#8a5a3a'; c.lineWidth = 2; for (let x = -20; x < 24; x += 8) { c.beginPath(); c.moveTo(x, -60); c.lineTo(x, -2); c.stroke(); }
    for (const x of [-w / 2 + 14, w / 2 - 64]) { c.fillStyle = '#fff3d6'; c.fillRect(x, -66, 50, 36); c.strokeStyle = '#8a5a3a'; c.lineWidth = 2; c.strokeRect(x, -66, 50, 36); c.beginPath(); c.moveTo(x + 25, -66); c.lineTo(x + 25, -30); c.moveTo(x, -48); c.lineTo(x + 50, -48); c.stroke(); }
    // giày dép xếp trước cửa
    for (const [x, col] of [[-16, '#2b2f38'], [-4, '#8a6a4a'], [8, '#b38cf0']]) { c.fillStyle = col; rr(c, x, -4, 9, 4, 2); c.fill(); }
  },
  slide(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 20, 2, 80, 8); c.fill();
    // tháp, mái, cầu thang
    c.fillStyle = '#3f8ee0'; c.fillRect(-46, -86, 6, 86); c.fillRect(-4, -86, 6, 86);
    c.fillStyle = '#ffd24a'; c.fillRect(-48, -76, 52, 8);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(-56, -86); c.lineTo(-22, -116); c.lineTo(12, -86); c.closePath(); c.fill();
    c.fillStyle = '#ff7a7f'; c.beginPath(); c.moveTo(-22, -116); c.lineTo(12, -86); c.lineTo(0, -86); c.closePath(); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-70, 0); c.lineTo(-48, -72); c.moveTo(-58, 0); c.lineTo(-38, -72); c.stroke();
    c.lineWidth = 2.5; for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(-70 + k * 4.4, -k * 13); c.lineTo(-58 + k * 4, -k * 13); c.stroke(); }
    // máng trượt
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(0, -76); c.quadraticCurveTo(40, -70, 60, -26); c.quadraticCurveTo(70, -6, 96, -6); c.lineTo(96, 4); c.quadraticCurveTo(62, 4, 52, -22); c.quadraticCurveTo(36, -60, 0, -64); c.closePath(); c.fill();
    c.strokeStyle = '#e07b20'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -76); c.quadraticCurveTo(40, -70, 60, -26); c.quadraticCurveTo(70, -6, 96, -6); c.stroke();
  },
  slidePos(u) {
    // vị trí em bé: leo thang (0 → .35), đứng trên tháp (→ .45), trượt (→ 1)
    if (u < .35) { const k = u / .35; return { x: -64 + k * 18, y: -k * 72 }; }
    if (u < .45) return { x: -20, y: -72 };
    const k = (u - .45) / .55, e = k * k;
    return { x: -6 + 100 * e, y: -70 + 66 * Math.sin(e * Math.PI / 2) + (k > .9 ? 0 : 0) };
  },
  seesawKids(c, t, A, B) {
    const a = Math.sin(t * 1.8) * .22;
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 70, 7); c.fill();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(-12, 0); c.lineTo(0, -24); c.lineTo(12, 0); c.closePath(); c.fill();
    c.save(); c.translate(0, -24); c.rotate(a);
    c.fillStyle = '#ffd24a'; rr(c, -66, -4, 132, 8, 4); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(-58, -16, 4, 14); c.fillRect(54, -16, 4, 14);
    for (const [x, L, d] of [[-52, A, 'right'], [52, B, 'left']]) { c.save(); c.translate(x, -2); c.rotate(-a); c.scale(.9, .9); drawChibi(c, L, d, t, false); c.restore(); }
    c.restore();
  },
  springHorse(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 1, 16, 4); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; c.beginPath(); for (let k = 0; k < 5; k++) { c.moveTo(-6, -2 - k * 4); c.lineTo(6, -4 - k * 4); } c.stroke();
    c.fillStyle = '#ff7ab0'; rr(c, -16, -38, 30, 16, 8); c.fill(); c.beginPath(); c.ellipse(14, -44, 7, 11, .4, 0, TAU); c.fill();
    c.fillStyle = '#fff'; circ(c, 17, -47, 2); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(-18, -40, 6, 4);
  },
  deliveryTruck(c) {
    c.fillStyle = 'rgba(40,40,30,.25)'; ell(c, 0, 2, 86, 7); c.fill();
    c.fillStyle = '#f7f7f2'; rr(c, -84, -88, 120, 78, 4); c.fill(); c.fillStyle = '#2bb35a'; c.fillRect(-84, -40, 120, 10);
    koSign(c, -24, -66, 96, 22, '#2bb35a', '#fff', '하늘택배', 14);
    c.fillStyle = '#2bb35a'; rr(c, 36, -62, 46, 52, 8); c.fill(); c.fillStyle = '#bfe3f7'; rr(c, 50, -56, 28, 20, 4); c.fill();
    c.fillStyle = '#2b2f38'; c.fillRect(36, -14, 48, 6);
    wheel(c, -56, -8, 10); wheel(c, 56, -8, 10);
    // thùng xếp sau xe
    cbox(c, -110, -22, 22, 20); cbox(c, -106, -38, 16, 16);
  },
  scooterShape(c, L, dir, t) {
    c.save(); if (dir < 0) c.scale(-1, 1);
    c.fillStyle = 'rgba(40,40,30,.25)'; ell(c, 0, 2, 26, 4); c.fill();
    c.fillStyle = '#e5484d'; rr(c, -26, -40, 22, 20, 3); c.fill(); c.fillStyle = '#fff'; c.font = `bold 7px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('배달', -15, -30);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(-22, -10); c.lineTo(-14, -20); c.lineTo(8, -20); c.lineTo(14, -10); c.closePath(); c.fill();
    c.strokeStyle = '#2b2f38'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, -10); c.lineTo(18, -34); c.lineTo(12, -36); c.stroke();
    wheel(c, -18, -5, 6); wheel(c, 16, -5, 6);
    c.save(); c.translate(-2, -14); c.scale(.82, .82); drawChibi(c, L, 'right', t, false); c.restore();
    c.restore();
  },
  moveBoxes(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 36, 5); c.fill();
    cbox(c, -32, -26, 30, 26); cbox(c, 0, -22, 26, 22); cbox(c, -26, -48, 24, 22); cbox(c, 2, -40, 20, 18);
    c.fillStyle = '#ff9ac1'; rr(c, 22, -16, 14, 16, 3); c.fill();
  },
  streetcat(c, t, moving) {
    const step = moving ? Math.sin(t * 12) * 2 : 0, tail = Math.sin(t * 3) * .5;
    c.fillStyle = 'rgba(40,40,30,.22)'; ell(c, 0, 1, 13, 3.5); c.fill();
    c.save(); c.translate(-12, -10); c.rotate(-.9 + tail); c.strokeStyle = '#f0a04a'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-4, -8, 2, -14); c.stroke(); c.lineCap = 'butt'; c.restore();
    c.fillStyle = '#f0a04a'; ell(c, -2, -9, 12, 7); c.fill();
    c.fillStyle = '#d98a34'; for (const x of [-8, -3, 2]) c.fillRect(x, -15, 2, 6);
    c.fillStyle = '#f0a04a'; c.fillRect(-10 + step, -4, 3.4, 5); c.fillRect(4 - step, -4, 3.4, 5);
    c.fillStyle = '#fff'; c.fillRect(-10 + step, 0, 3.4, 1.6); c.fillRect(4 - step, 0, 3.4, 1.6);
    c.fillStyle = '#f0a04a'; circ(c, 10, -15, 6.5); c.fill();
    c.beginPath(); c.moveTo(5, -19); c.lineTo(6, -26); c.lineTo(10, -21); c.closePath(); c.fill(); c.beginPath(); c.moveTo(11, -21); c.lineTo(15, -26); c.lineTo(16, -18); c.closePath(); c.fill();
    c.fillStyle = '#fff'; ell(c, 12, -13, 3.6, 2.4); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, 9, -16, 1); c.fill(); circ(c, 13.5, -16, 1); c.fill(); c.fillStyle = '#ff8fa0'; circ(c, 12, -13.6, .9); c.fill();
  }
});

// cây zelkova (느티나무) tán tròn xanh, hay trồng trong khu chung cư
const _treeBase6 = ART.tree;
ART.tree = function (c, kind, seed) {
  if (kind !== 'zelkova') return _treeBase6(c, kind, seed);
  const r = rng(seed + 31);
  c.fillStyle = 'rgba(40,60,30,.22)'; ell(c, 4, 2, 40, 9); c.fill();
  c.fillStyle = '#7a5a3e'; c.beginPath(); c.moveTo(-6, 0); c.lineTo(-4, -46); c.lineTo(-14, -70); c.lineTo(-8, -72); c.lineTo(0, -54); c.lineTo(10, -76); c.lineTo(15, -72); c.lineTo(5, -46); c.lineTo(6, 0); c.closePath(); c.fill();
  const blobs = [[0, -96, 38], [-30, -82, 26], [30, -82, 27], [-16, -116, 26], [18, -114, 25], [0, -70, 24]];
  for (const [x, y, s] of blobs) { c.fillStyle = '#4f8f45'; circ(c, x, y, s); c.fill(); }
  for (const [x, y, s] of blobs) { c.fillStyle = '#62a852'; circ(c, x - s * .2, y - s * .25, s * .72); c.fill(); }
  for (let k = 0; k < 14; k++) { c.fillStyle = r() < .5 ? 'rgba(150,210,110,.55)' : 'rgba(60,110,50,.35)'; circ(c, (r() - .5) * 70, -70 - r() * 60, 4 + r() * 6); c.fill(); }
};
