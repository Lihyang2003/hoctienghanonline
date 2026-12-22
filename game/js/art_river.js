// Hình vẽ cho Vùng 4 (Công viên sông Hàn): nhân vật, biểu tượng thời tiết, sở thích, cơ thể, đồ vật bờ sông, thuyền, cầu, vịt
Object.assign(LOOK, {
  oh: { skin: '#efc8ab', hair: '#e3ded8', style: 'bald', top: '#d9604f', bot: '#4a4a52', mustache: true, vest: '#8a5a3a' },
  hyun: { skin: '#f3cbb0', hair: '#3a2a20', style: 'spiky', top: '#2b2b30', bot: '#3e5f8f', guitar: true },
  nurse: { skin: '#f8d3bc', hair: '#2a1d1d', style: 'bun', top: '#e9f4f8', bot: '#7fb2dd', steth: true },
  sora: { skin: '#f9d8c2', hair: '#5a3a2a', style: 'pony', top: '#9ad0f5', bot: '#f2f2f2', dress: true, pack: '#ffd24a', phone: true },
  min: { skin: '#f6d0b5', hair: '#2a1d1d', style: 'bob', top: '#2bb35a', bot: '#3a3f4b', vest: '#ffd24a' }
});

// đồ cầm tay: đàn ghi-ta, điện thoại
const _chibiBase = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase(c, L, dir, t, walk);
  if (dir === 'up' || !(L.guitar || L.phone)) return;
  c.save();
  if (dir === 'left') c.scale(-1, 1);
  if (L.kid) c.scale(.84, .84);
  const by = walk ? -Math.abs(Math.sin(t * 10)) * 1.6 : -Math.sin(t * 2.2) * .5;
  if (L.guitar) {
    const strum = Math.sin(t * 9) * .06;
    c.save(); c.translate(1, by - 17); c.rotate(-.55 + strum);
    c.fillStyle = '#c9873f'; ell(c, -5, 0, 7.5, 6); c.fill(); ell(c, 3, 0, 5.5, 4.8); c.fill();
    c.fillStyle = '#3a2418'; circ(c, -2, 0, 2); c.fill();
    c.fillStyle = '#5b3a24'; c.fillRect(7, -1.2, 13, 2.4); c.fillRect(19, -2, 4, 4);
    c.restore();
  }
  if (L.phone) { c.fillStyle = L.top; rr(c, 8, by - 33, 5, 10, 2.5); c.fill(); c.fillStyle = L.skin; circ(c, 11, by - 34, 2.3); c.fill(); c.fillStyle = '#2b2b30'; rr(c, 10.5, by - 43, 4.5, 9, 1.2); c.fill(); c.fillStyle = '#ff8fb0'; c.fillRect(11.3, by - 42, 2.9, 1.5); }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
function sunShape(c, x, y, r) {
  c.fillStyle = '#ffb21a'; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; c.save(); c.translate(x + Math.cos(a) * (r + 9), y + Math.sin(a) * (r + 9)); c.rotate(a); rr(c, -6, -2.5, 12, 5, 2.5); c.fill(); c.restore(); }
  c.fillStyle = '#ffd24a'; circ(c, x, y, r); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; circ(c, x - r * .3, y - r * .3, r * .35); c.fill();
}
function cloudShape(c, x, y, s, col = '#fff', edge = '#c9d6e3') {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = edge; for (const [dx, dy, r] of [[-22, 6, 16], [0, -6, 22], [22, 4, 17], [0, 10, 18]]) { circ(c, dx, dy + 2, r); c.fill(); }
  c.fillStyle = col; for (const [dx, dy, r] of [[-22, 6, 16], [0, -6, 22], [22, 4, 17], [0, 10, 18]]) { circ(c, dx, dy, r); c.fill(); }
  c.restore();
}
function faceIcon(c, part) {
  // khuôn mặt to, khoanh tròn bộ phận cần học
  c.fillStyle = '#2b2128'; c.beginPath(); c.arc(60, 58, 42, Math.PI, 0); c.fill();
  c.fillStyle = '#f6d0b5'; circ(c, 18, 66, 9); c.fill(); circ(c, 102, 66, 9); c.fill();
  c.fillStyle = '#f6d0b5'; ell(c, 60, 66, 38, 40); c.fill();
  c.fillStyle = '#2b2128'; c.beginPath(); c.arc(60, 54, 39, Math.PI, 0); c.fill(); for (const x of [32, 46, 60, 74, 88]) { circ(c, x, 40, 9); c.fill(); }
  c.fillStyle = '#2b2128'; ell(c, 46, 64, 4, 5.5); c.fill(); ell(c, 74, 64, 4, 5.5); c.fill();
  c.fillStyle = '#fff'; circ(c, 47.5, 62, 1.5); c.fill(); circ(c, 75.5, 62, 1.5); c.fill();
  c.fillStyle = '#e8b393'; c.beginPath(); c.moveTo(60, 70); c.quadraticCurveTo(56, 80, 62, 81); c.fill();
  c.strokeStyle = '#b8524f'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(60, 88, 8, .3, Math.PI - .3); c.stroke();
  c.fillStyle = 'rgba(255,130,150,.4)'; ell(c, 36, 78, 6, 3.5); c.fill(); ell(c, 84, 78, 6, 3.5); c.fill();
  const spot = { head: [60, 34, 30, 18], eye: [60, 64, 26, 12], nose: [60, 76, 10, 10], mouth: [60, 90, 14, 9], ear: [102, 66, 13, 15] }[part];
  c.strokeStyle = '#ff3d7f'; c.lineWidth = 4; c.setLineDash([7, 5]); ell(c, spot[0], spot[1], spot[2], spot[3]); c.stroke(); c.setLineDash([]);
}
Object.assign(ICONS, {
  weather(c) { sunShape(c, 46, 46, 18); cloudShape(c, 70, 74, 1.05); c.fillStyle = '#3f8ee0'; for (const x of [56, 72, 88]) { c.beginPath(); c.moveTo(x, 98); c.quadraticCurveTo(x - 4, 106, x, 110); c.quadraticCurveTo(x + 4, 106, x, 98); c.fill(); } },
  sun(c) { sunShape(c, 60, 60, 26); c.fillStyle = '#b8742a'; circ(c, 52, 58, 2.6); c.fill(); circ(c, 68, 58, 2.6); c.fill(); c.strokeStyle = '#b8742a'; c.lineWidth = 2.5; c.beginPath(); c.arc(60, 64, 7, .3, Math.PI - .3); c.stroke(); },
  cloud(c) { cloudShape(c, 48, 48, .8, '#dfe5ec', '#b8c3cf'); cloudShape(c, 66, 70, 1.15, '#c9d1db', '#a3afbd'); },
  rain(c) { cloudShape(c, 60, 44, 1.1, '#c9d1db', '#a3afbd'); c.strokeStyle = '#3f8ee0'; c.lineWidth = 4; c.lineCap = 'round'; for (const [x, y] of [[34, 76], [52, 84], [70, 76], [88, 84], [44, 98], [78, 100]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5, y + 12); c.stroke(); } },
  snow(c) {
    cloudShape(c, 60, 40, 1.05, '#eef2f6', '#c9d6e3');
    c.strokeStyle = '#7fb2dd'; c.lineWidth = 2.6; c.lineCap = 'round';
    for (const [x, y, s] of [[36, 84, 9], [62, 96, 11], [88, 82, 9]]) for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI; c.beginPath(); c.moveTo(x - Math.cos(a) * s, y - Math.sin(a) * s); c.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); c.stroke(); }
  },
  wind(c) {
    c.strokeStyle = '#7fb2dd'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(14, 48); c.lineTo(74, 48); c.arc(74, 36, 12, Math.PI / 2, -Math.PI * .9, true); c.stroke();
    c.beginPath(); c.moveTo(22, 70); c.lineTo(90, 70); c.arc(90, 82, 12, -Math.PI / 2, Math.PI * .9); c.stroke();
    c.beginPath(); c.moveTo(14, 92); c.lineTo(58, 92); c.stroke();
    c.fillStyle = '#ff9aa8'; for (const [x, y, a] of [[96, 46, .4], [104, 100, -.6]]) { c.save(); c.translate(x, y); c.rotate(a); ell(c, 0, 0, 6, 3.5); c.fill(); c.restore(); }
  },
  spring(c) {
    c.fillStyle = '#a6d27a'; ell(c, 60, 98, 52, 12); c.fill();
    c.strokeStyle = '#7a5a40'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 98); c.lineTo(60, 56); c.moveTo(60, 70); c.lineTo(40, 52); c.stroke();
    for (const [x, y, r] of [[60, 42, 24], [36, 46, 18], [82, 50, 18]]) { c.fillStyle = '#ffc4d4'; circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#ff8fb0'; for (let i = 0; i < 9; i++) { circ(c, 34 + (i * 13) % 54, 34 + (i * 7) % 26, 3.5); c.fill(); }
  },
  summer(c) { sunShape(c, 88, 30, 14); c.fillStyle = '#4aa3df'; c.fillRect(6, 70, 108, 40); c.fillStyle = '#8ed0ec'; for (let x = 6; x < 114; x += 18) { c.beginPath(); c.arc(x + 9, 70, 9, Math.PI, 0); c.fill(); } c.fillStyle = '#f2d3a8'; c.beginPath(); c.moveTo(6, 110); c.quadraticCurveTo(60, 86, 114, 110); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(30, 62); c.quadraticCurveTo(46, 34, 62, 62); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(46, 40); c.lineTo(42, 62); c.lineTo(50, 62); c.closePath(); c.fill(); c.fillStyle = '#8a5a3a'; c.fillRect(45, 58, 2.5, 36); },
  autumn(c) {
    const leafM = (x, y, a, col, s) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 9 : 22, an = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); c.strokeStyle = shade(col, -.3); c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 26); c.stroke(); c.restore(); };
    leafM(46, 50, -.3, '#e5602e', 1.3); leafM(80, 70, .4, '#f2c230', 1.1); leafM(44, 90, .9, '#c9402a', .8);
  },
  winter(c) {
    c.fillStyle = '#eef2f6'; c.fillRect(6, 92, 108, 20);
    c.fillStyle = '#fff'; circ(c, 60, 82, 24); c.fill(); circ(c, 60, 46, 17); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 2; circ(c, 60, 82, 24); c.stroke(); circ(c, 60, 46, 17); c.stroke();
    c.fillStyle = '#2b2128'; circ(c, 54, 43, 2.2); c.fill(); circ(c, 66, 43, 2.2); c.fill(); for (const y of [74, 84, 94]) { circ(c, 60, y, 2.2); c.fill(); }
    c.fillStyle = '#f28a2e'; c.beginPath(); c.moveTo(60, 48); c.lineTo(72, 51); c.lineTo(60, 53); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 42, 58, 36, 7, 3); c.fill(); c.fillRect(66, 60, 7, 16);
    c.fillStyle = '#2f4a73'; rr(c, 46, 22, 28, 14, 3); c.fill(); c.fillRect(40, 33, 40, 5);
  },
  umbrella(c) {
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(12, 60); c.quadraticCurveTo(60, -2, 108, 60); c.closePath(); c.fill();
    c.fillStyle = '#ff7a8a'; c.beginPath(); c.moveTo(44, 60); c.quadraticCurveTo(60, 8, 76, 60); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (const x of [28, 60, 92]) { c.beginPath(); c.arc(x, 60, 16, Math.PI, 0); c.fill(); }
    c.strokeStyle = '#3a3f4b'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 50); c.lineTo(60, 100); c.arc(52, 100, 8, 0, Math.PI); c.stroke();
    c.fillStyle = '#3f8ee0'; for (const [x, y] of [[20, 86], [94, 92], [30, 106]]) { c.beginPath(); c.moveTo(x, y - 6); c.quadraticCurveTo(x - 4, y + 2, x, y + 4); c.quadraticCurveTo(x + 4, y + 2, x, y - 6); c.fill(); }
  },
  sing(c) {
    c.fillStyle = '#3a3f4b'; c.save(); c.translate(54, 70); c.rotate(.5); rr(c, -6, -6, 12, 46, 5); c.fill(); c.restore();
    c.fillStyle = '#9aa2ad'; circ(c, 46, 54, 16); c.fill(); c.strokeStyle = '#6b7380'; c.lineWidth = 1.5; for (let i = -12; i <= 12; i += 6) { c.beginPath(); c.moveTo(34, 54 + i); c.lineTo(58, 54 + i); c.stroke(); }
    c.fillStyle = '#ff5d8f'; for (const [x, y, s] of [[84, 34, 1], [100, 58, .8]]) { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, 14, 7, 5); c.fill(); c.fillRect(5, -14, 3, 28); c.beginPath(); c.moveTo(5, -14); c.quadraticCurveTo(18, -8, 14, 4); c.quadraticCurveTo(14, -4, 8, -6); c.fill(); c.restore(); }
  },
  dance(c) {
    c.translate(60, 112);
    c.save(); c.scale(2, 2); c.rotate(-.12); drawChibi(c, LOOK.sora, 'down', .3); c.restore();
    c.strokeStyle = '#ff5d8f'; c.lineWidth = 3; c.lineCap = 'round'; for (const [x, y] of [[-38, -70], [38, -62]]) { c.beginPath(); c.arc(x, y, 8, -1, 1.4); c.stroke(); }
  },
  music(c) {
    c.fillStyle = '#7a5ea8'; ell(c, 40, 88, 13, 10); c.fill(); ell(c, 86, 78, 13, 10); c.fill();
    c.fillRect(48, 30, 6, 58); c.fillRect(94, 20, 6, 58);
    c.beginPath(); c.moveTo(48, 30); c.lineTo(100, 20); c.lineTo(100, 34); c.lineTo(48, 44); c.closePath(); c.fill();
  },
  guitar(c) {
    c.save(); c.translate(60, 62); c.rotate(-.7);
    c.fillStyle = '#5b3a24'; c.fillRect(-4, -54, 8, 50); c.fillStyle = '#3a2418'; rr(c, -7, -64, 14, 14, 3); c.fill();
    c.fillStyle = '#c9873f'; ell(c, 0, 12, 24, 20); c.fill(); ell(c, 0, -10, 18, 15); c.fill();
    c.fillStyle = '#e0a85a'; ell(c, -4, 10, 14, 10); c.fill();
    c.fillStyle = '#3a2418'; circ(c, 0, 2, 7); c.fill(); c.fillRect(-8, 20, 16, 4);
    c.strokeStyle = '#f2ead9'; c.lineWidth = 1; for (const x of [-2, 0, 2]) { c.beginPath(); c.moveTo(x, -54); c.lineTo(x, 22); c.stroke(); }
    c.restore();
  },
  piano(c) {
    c.fillStyle = '#2b2b30'; rr(c, 10, 30, 100, 64, 6); c.fill();
    c.fillStyle = '#fff'; for (let i = 0; i < 8; i++) { rr(c, 16 + i * 11.4, 54, 10.4, 34, 2); c.fill(); }
    c.fillStyle = '#2b2b30'; for (const i of [0, 1, 3, 4, 5]) c.fillRect(24 + i * 11.4, 54, 6, 20);
    c.fillStyle = '#ffd24a'; c.fillRect(16, 38, 88, 4);
  },
  paint(c) {
    c.fillStyle = '#f2ead9'; c.beginPath(); c.moveTo(14, 70); c.quadraticCurveTo(10, 24, 62, 24); c.quadraticCurveTo(112, 26, 106, 66); c.quadraticCurveTo(100, 100, 60, 100); c.quadraticCurveTo(44, 100, 46, 88); c.quadraticCurveTo(48, 76, 30, 80); c.quadraticCurveTo(16, 82, 14, 70); c.fill();
    c.fillStyle = '#c9b89a'; circ(c, 74, 80, 7); c.fill();
    for (const [x, y, col] of [[36, 50, '#e5484d'], [56, 40, '#ffd24a'], [78, 44, '#3f8ee0'], [92, 62, '#2bb35a']]) { c.fillStyle = col; circ(c, x, y, 8); c.fill(); }
    c.save(); c.translate(84, 96); c.rotate(-.9); c.fillStyle = '#8a5a3a'; c.fillRect(-3, -40, 6, 40); c.fillStyle = '#c9ced6'; c.fillRect(-3.5, -46, 7, 8); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(-4, -46); c.quadraticCurveTo(0, -60, 4, -46); c.fill(); c.restore();
  },
  camera(c) {
    c.fillStyle = '#3a3f4b'; rr(c, 14, 38, 92, 62, 10); c.fill(); rr(c, 40, 28, 30, 14, 4); c.fill();
    c.fillStyle = '#9aa2ad'; circ(c, 60, 70, 22); c.fill(); c.fillStyle = '#2b3445'; circ(c, 60, 70, 15); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, 55, 64, 4); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 92, 48, 4); c.fill(); c.fillStyle = '#ffd24a'; rr(c, 20, 44, 14, 8, 2); c.fill();
  },
  soccer(c) {
    c.fillStyle = 'rgba(0,0,0,.12)'; ell(c, 62, 104, 30, 6); c.fill();
    c.fillStyle = '#fff'; circ(c, 60, 60, 38); c.fill(); c.strokeStyle = '#2b2b30'; c.lineWidth = 2.5; circ(c, 60, 60, 38); c.stroke();
    const pent = (x, y, r, rot) => { c.beginPath(); for (let i = 0; i < 5; i++) { const a = rot + i / 5 * TAU; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fillStyle = '#2b2b30'; c.fill(); };
    pent(60, 60, 12, -Math.PI / 2);
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i / 5 * TAU; c.beginPath(); c.moveTo(60 + Math.cos(a) * 12, 60 + Math.sin(a) * 12); c.lineTo(60 + Math.cos(a) * 26, 60 + Math.sin(a) * 26); c.stroke(); c.save(); c.beginPath(); circ(c, 60, 60, 37); c.clip(); pent(60 + Math.cos(a) * 36, 60 + Math.sin(a) * 36, 10, a + Math.PI / 2); c.restore(); }
  },
  swim(c) {
    c.fillStyle = '#4aa3df'; c.fillRect(4, 56, 112, 56);
    c.fillStyle = '#f6d0b5'; circ(c, 40, 54, 12); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.arc(40, 52, 12.5, Math.PI, 0); c.fill();
    c.fillStyle = '#2b3445'; rr(c, 30, 50, 20, 6, 3); c.fill(); c.fillStyle = '#8ed0ec'; circ(c, 35, 53, 3); c.fill(); circ(c, 45, 53, 3); c.fill();
    c.strokeStyle = '#f6d0b5'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(54, 60); c.quadraticCurveTo(72, 34, 92, 46); c.stroke();
    c.fillStyle = '#8ed0ec'; for (let x = 4; x < 116; x += 20) { c.beginPath(); c.arc(x + 10, 66, 10, Math.PI, 0); c.fill(); }
    c.fillStyle = '#fff'; for (const [x, y] of [[96, 60], [104, 54], [100, 66]]) { circ(c, x, y, 3); c.fill(); }
  },
  hiking(c) {
    c.fillStyle = '#86aeb3'; c.beginPath(); c.moveTo(0, 104); c.lineTo(46, 30); c.lineTo(92, 104); c.closePath(); c.fill();
    c.fillStyle = '#5f8f5e'; c.beginPath(); c.moveTo(30, 104); c.lineTo(78, 46); c.lineTo(120, 104); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(46, 30); c.lineTo(56, 46); c.lineTo(50, 44); c.lineTo(44, 50); c.lineTo(38, 43); c.closePath(); c.fill();
    c.fillStyle = '#5b3a24'; c.fillRect(77, 22, 3, 26); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(80, 22); c.lineTo(96, 28); c.lineTo(80, 34); c.closePath(); c.fill();
    c.fillStyle = '#f2b33d'; rr(c, 16, 70, 22, 26, 6); c.fill(); c.fillStyle = '#c98a1a'; rr(c, 19, 76, 16, 8, 3); c.fill();
  },
  cooking(c) {
    c.fillStyle = '#3a3f4b'; ell(c, 54, 76, 40, 16); c.fill(); c.fillStyle = '#4b5663'; ell(c, 54, 72, 36, 12); c.fill();
    c.fillStyle = '#3a3f4b'; rr(c, 90, 68, 28, 8, 4); c.fill();
    c.fillStyle = '#fff'; ell(c, 46, 70, 12, 7); c.fill(); c.fillStyle = '#ffb21a'; circ(c, 46, 70, 4.5); c.fill();
    c.fillStyle = '#4f9a3f'; c.fillRect(62, 66, 10, 4); c.fillStyle = '#e5484d'; circ(c, 70, 74, 4); c.fill();
    c.strokeStyle = 'rgba(160,170,180,.8)'; c.lineWidth = 3; c.lineCap = 'round'; for (const x of [40, 56, 72]) { c.beginPath(); c.moveTo(x, 54); c.quadraticCurveTo(x - 6, 44, x, 34); c.quadraticCurveTo(x + 6, 26, x, 18); c.stroke(); }
  },
  head(c) { faceIcon(c, 'head'); },
  eye(c) { faceIcon(c, 'eye'); },
  nose(c) { faceIcon(c, 'nose'); },
  mouth(c) { faceIcon(c, 'mouth'); },
  ear(c) { faceIcon(c, 'ear'); },
  hand(c) {
    c.fillStyle = '#f6d0b5'; rr(c, 32, 52, 50, 50, 18); c.fill();
    for (const [x, h] of [[36, 34], [48, 42], [60, 44], [72, 38]]) { rr(c, x, 58 - h, 11, h + 8, 5.5); c.fill(); }
    c.save(); c.translate(84, 72); c.rotate(-.7); rr(c, -6, -26, 12, 30, 6); c.fill(); c.restore();
    c.fillStyle = '#e8b393'; c.fillRect(46, 74, 24, 2.5); c.fillRect(48, 84, 20, 2.5);
    c.fillStyle = '#3f8ee0'; rr(c, 34, 98, 46, 12, 4); c.fill();
  },
  foot(c) {
    c.fillStyle = '#f6d0b5'; rr(c, 40, 14, 26, 56, 12); c.fill();
    c.beginPath(); c.moveTo(40, 60); c.quadraticCurveTo(36, 96, 54, 100); c.lineTo(96, 100); c.quadraticCurveTo(110, 98, 106, 84); c.quadraticCurveTo(96, 72, 66, 62); c.closePath(); c.fill();
    c.fillStyle = '#ffd1dc'; for (const [x, y, r] of [[102, 80, 6], [92, 76, 5], [84, 73, 4.5], [77, 71, 4], [71, 69, 3.5]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#3f8ee0'; rr(c, 36, 14, 34, 16, 6); c.fill();
  },
  belly(c) {
    c.translate(60, 116); c.save(); c.scale(2.2, 2.2); drawChibi(c, LOOK.nam, 'down', .3); c.restore();
    c.fillStyle = 'rgba(255,61,127,.28)'; ell(c, 0, -42, 22, 14); c.fill();
    c.strokeStyle = '#ff3d7f'; c.lineWidth = 4; c.setLineDash([7, 5]); ell(c, 0, -42, 22, 14); c.stroke(); c.setLineDash([]);
  },
  sick(c) {
    c.translate(60, 116); c.save(); c.scale(2.2, 2.2); drawChibi(c, { ...LOOK.nam, top: '#9aa7b5' }, 'down', .3); c.restore();
    c.fillStyle = '#fff'; rr(c, -15, -78, 30, 14, 5); c.fill(); c.strokeStyle = '#c9d1db'; c.lineWidth = 1.5; rr(c, -15, -78, 30, 14, 5); c.stroke(); c.beginPath(); c.moveTo(-15, -74); c.lineTo(-27, -80); c.moveTo(15, -74); c.lineTo(27, -80); c.stroke();
    c.fillStyle = 'rgba(120,150,200,.35)'; ell(c, -16, -92, 8, 3); c.fill(); ell(c, 16, -92, 8, 3); c.fill();
    c.fillStyle = '#8ec6e6'; c.beginPath(); c.moveTo(30, -94); c.quadraticCurveTo(26, -84, 30, -82); c.quadraticCurveTo(34, -84, 30, -94); c.fill();
  },
  fever(c) {
    c.fillStyle = '#fff'; rr(c, 50, 10, 20, 80, 10); c.fill(); c.strokeStyle = '#c9d6e3'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 60, 92, 16); c.fill(); c.fillRect(55, 34, 10, 58);
    c.fillStyle = '#9aa2ad'; for (let y = 20; y < 84; y += 10) c.fillRect(70, y, 8, 2);
    c.fillStyle = '#ff9f43'; for (const [x, y] of [[26, 40], [94, 30], [98, 66]]) { c.beginPath(); c.moveTo(x, y - 10); c.quadraticCurveTo(x + 8, y, x, y + 8); c.quadraticCurveTo(x - 8, y, x, y - 10); c.fill(); }
  },
  medicine(c) {
    c.fillStyle = '#fff'; rr(c, 14, 34, 52, 70, 8); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#2bb35a'; rr(c, 18, 22, 44, 14, 4); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(34, 56, 12, 32); c.fillRect(24, 66, 32, 12);
    c.save(); c.translate(88, 76); c.rotate(.6); c.fillStyle = '#ff7a8a'; rr(c, -10, -22, 20, 22, 10); c.fill(); c.fillStyle = '#fff'; rr(c, -10, 0, 20, 22, 10); c.fill(); c.strokeStyle = '#d8dde3'; c.stroke(); c.restore();
  },
  hospital(c) {
    c.fillStyle = '#f4f6f8'; c.fillRect(16, 30, 88, 74); c.fillStyle = '#d8dde3'; c.fillRect(16, 30, 88, 6);
    c.fillStyle = '#e5484d'; c.fillRect(54, 40, 12, 32); c.fillRect(44, 50, 32, 12);
    c.fillStyle = '#9fd0ea'; for (const x of [22, 84]) for (const y of [44, 66]) c.fillRect(x, y, 14, 12);
    c.fillStyle = '#7fb2dd'; c.fillRect(48, 80, 24, 24); c.fillStyle = '#c9ced6'; c.fillRect(10, 102, 100, 5);
  },
  phone(c) {
    c.fillStyle = '#2b2b30'; rr(c, 34, 10, 52, 100, 10); c.fill();
    c.fillStyle = '#8ec6e6'; rr(c, 38, 20, 44, 78, 4); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 60, 82, 9); c.fill(); c.fillStyle = '#fff'; c.save(); c.translate(60, 82); c.rotate(-.6); rr(c, -5, -2, 10, 4, 2); c.fill(); c.restore();
    c.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { circ(c, 47 + (i % 3) * 13, 32 + Math.floor(i / 3) * 13, 4); c.fill(); }
    c.fillStyle = '#9aa2ad'; rr(c, 52, 13, 16, 3, 1.5); c.fill();
  },
  calendar(c) {
    c.fillStyle = '#fff'; rr(c, 14, 22, 92, 84, 8); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#e5484d'; rr(c, 14, 22, 92, 22, 8); c.fill(); c.fillRect(14, 36, 92, 8);
    c.fillStyle = '#5d6b7a'; for (const x of [34, 86]) rr(c, x - 3, 14, 6, 16, 3), c.fill();
    c.fillStyle = '#c9ced6'; for (let i = 0; i < 15; i++) { rr(c, 22 + (i % 5) * 16.5, 52 + Math.floor(i / 5) * 16, 11, 10, 2); c.fill(); }
    c.strokeStyle = '#ff3d7f'; c.lineWidth = 3.5; circ(c, 77, 73, 10); c.stroke();
    c.fillStyle = '#ff5d8f'; c.beginPath(); const hx = 98, hy = 98; c.moveTo(hx, hy + 6); c.bezierCurveTo(hx - 12, hy - 4, hx - 6, hy - 14, hx, hy - 6); c.bezierCurveTo(hx + 6, hy - 14, hx + 12, hy - 4, hx, hy + 6); c.fill();
  },
  chicken(c) {
    c.fillStyle = '#e8eef3'; ell(c, 60, 84, 50, 18); c.fill();
    c.fillStyle = '#c87a2a'; for (const [x, y, a] of [[40, 72, -.4], [62, 66, .2], [80, 76, .7], [52, 84, .1]]) { c.save(); c.translate(x, y); c.rotate(a); ell(c, 0, 0, 16, 11); c.fill(); c.fillStyle = '#e09a45'; for (let i = 0; i < 6; i++) { circ(c, -10 + i * 4, -4 + (i % 2) * 5, 3); c.fill(); } c.fillStyle = '#f2ead9'; rr(c, 12, -3, 12, 6, 3); c.fill(); c.fillStyle = '#c87a2a'; c.restore(); }
  }
});

// Ảnh lớn trong lời thoại: dự báo thời tiết, màn hình điện thoại
const _picBase3 = picCanvas;
picCanvas = function (kind) {
  if (kind !== 'forecast' && kind !== 'phone') return _picBase3(kind);
  const w = 300, h = 190, d = Math.min(2, window.devicePixelRatio || 1);
  const cv = document.createElement('canvas'); cv.width = w * d; cv.height = h * d;
  const c = cv.getContext('2d'); c.scale(d, d);
  if (kind === 'forecast') {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2f5d9e'); g.addColorStop(1, '#3f8ee0');
    c.fillStyle = g; rr(c, 0, 0, w, h, 12); c.fill();
    c.fillStyle = '#fff'; c.font = `18px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('날씨', w / 2, 22);
    const days = [['월', 'sun', '20°'], ['화', 'cloud', '17°'], ['수', 'rain', '15°'], ['목', 'wind', '16°']];
    days.forEach(([dn, ic, tp], i) => {
      const x = 12 + i * 70;
      c.fillStyle = 'rgba(255,255,255,.16)'; rr(c, x, 40, 64, 138, 8); c.fill();
      c.fillStyle = '#fff'; c.font = `16px ${KFONT}`; c.fillText(dn, x + 32, 56);
      c.save(); c.translate(x + 4, 70); c.scale(.47, .47); ICONS[ic](c); c.restore();
      c.font = `700 16px "Be Vietnam Pro",sans-serif`; c.fillText(tp, x + 32, 158);
    });
  } else {
    c.fillStyle = '#ffe6ef'; rr(c, 0, 0, w, h, 12); c.fill();
    c.fillStyle = '#2b2b30'; rr(c, 92, 8, 116, 176, 16); c.fill();
    c.fillStyle = '#eef6fb'; rr(c, 99, 22, 102, 150, 8); c.fill();
    c.fillStyle = '#2b2230'; c.font = `700 15px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('010-1234-5678', 150, 44);
    c.fillStyle = '#9aa2ad'; c.font = `11px ${KFONT}`; c.fillText('전화번호', 150, 62);
    for (let i = 0; i < 12; i++) { const x = 118 + (i % 3) * 32, y = 84 + Math.floor(i / 3) * 22; c.fillStyle = '#fff'; circ(c, x, y, 9); c.fill(); c.fillStyle = '#2b2230'; c.font = `700 10px "Be Vietnam Pro",sans-serif`; c.fillText('123456789*0#'[i], x, y + .5); }
  }
  return cv;
};

// ───── đồ vật bên bờ sông (gốc toạ độ = chân giữa) ─────
Object.assign(ART, {
  infoCenter(c) {
    const w = 220;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    c.fillStyle = '#f4f6f8'; c.fillRect(-w / 2, -120, w, 120);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(-w / 2 - 16, -116); c.lineTo(-w / 2 + 10, -150); c.lineTo(w / 2 - 10, -150); c.lineTo(w / 2 + 16, -116); c.closePath(); c.fill();
    c.fillStyle = '#1f8a45'; c.fillRect(-w / 2 - 16, -120, w + 32, 6);
    koSign(c, 0, -94, 100, 26, '#2f5d9e', '#fff', '안내소', 18);
    c.fillStyle = '#fff'; circ(c, w / 2 - 28, -94, 12); c.fill(); c.fillStyle = '#2f5d9e'; c.font = `bold 17px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('i', w / 2 - 28, -93);
    c.fillStyle = '#9fd0ea'; c.fillRect(-w / 2 + 12, -72, w - 24, 46);
    c.fillStyle = '#c9b89a'; c.fillRect(-w / 2 + 8, -30, w - 16, 30); c.fillStyle = '#b4a384'; c.fillRect(-w / 2 + 8, -30, w - 16, 5);
    c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { rr(c, -w / 2 + 22 + i * 18, -24, 12, 16, 1); c.fill(); }
  },
  aidTent(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 84, 11); c.fill();
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(-78, 0); c.lineTo(-78, -64); c.lineTo(0, -104); c.lineTo(78, -64); c.lineTo(78, 0); c.closePath(); c.fill();
    c.fillStyle = '#e3e8ee'; c.beginPath(); c.moveTo(-78, -64); c.lineTo(0, -104); c.lineTo(78, -64); c.lineTo(0, -88); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(-7, -86, 14, 34); c.fillRect(-17, -76, 34, 14);
    c.fillStyle = '#cfe6f5'; c.beginPath(); c.moveTo(-30, 0); c.lineTo(-30, -40); c.quadraticCurveTo(0, -56, 30, -40); c.lineTo(30, 0); c.closePath(); c.fill();
    c.fillStyle = '#fff'; rr(c, -24, -26, 48, 14, 3); c.fill(); c.fillStyle = '#7fb2dd'; c.fillRect(-20, -18, 40, 6);
    c.strokeStyle = '#9aa2ad'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-78, -64); c.lineTo(-92, 0); c.moveTo(78, -64); c.lineTo(92, 0); c.stroke();
  },
  fountainBase(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 4, 104, 26); c.fill();
    c.fillStyle = '#c9c2b4'; ell(c, 0, -10, 100, 28); c.fill(); c.fillStyle = '#b4ad9e'; c.fillRect(-100, -10, 200, 12); ell(c, 0, 2, 100, 28); c.fill();
    c.fillStyle = '#c9c2b4'; ell(c, 0, -10, 100, 28); c.fill();
    const g = c.createRadialGradient(-20, -16, 10, 0, -10, 90); g.addColorStop(0, '#8ed0ec'); g.addColorStop(1, '#4a93c0');
    c.fillStyle = g; ell(c, 0, -12, 88, 22); c.fill();
    c.fillStyle = '#b4ad9e'; c.fillRect(-10, -52, 20, 42); c.fillStyle = '#c9c2b4'; ell(c, 0, -52, 26, 8); c.fill(); c.fillStyle = '#6fb3d6'; ell(c, 0, -53, 20, 5); c.fill();
  },
  railing(c, o) {
    const len = o.len;
    c.fillStyle = '#8a95a3'; c.fillRect(-len / 2, -26, len, 3); c.fillRect(-len / 2, -12, len, 2);
    for (let x = -len / 2; x <= len / 2; x += 34) { c.fillStyle = '#6b7685'; c.fillRect(x - 2, -28, 4, 28); }
  },
  pier(c) {
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-56, -4, 116, 160);
    c.fillStyle = '#b07a4f'; c.fillRect(-60, -6, 120, 150);
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 2; for (let y = 4; y < 144; y += 11) { c.beginPath(); c.moveTo(-60, y); c.lineTo(60, y); c.stroke(); }
    c.fillStyle = '#6b4a2e'; for (const x of [-62, 56]) for (let y = 10; y < 150; y += 44) { c.fillRect(x, y - 6, 8, 16); }
    c.fillStyle = '#ffd24a'; c.fillRect(-60, 138, 120, 4);
  },
  bridge(c, o) {
    // cầu lớn bắc qua sông, nhìn từ trên xuống; gốc ở mép dưới bản đồ, cầu kéo dài lên tới bờ
    const L = o.len;
    c.translate(0, -L);
    for (let y = 40; y < L - 20; y += 90) { c.fillStyle = 'rgba(0,30,60,.25)'; ell(c, 8, y + 30, 84, 10); c.fill(); c.fillStyle = '#9aa2ad'; rr(c, -74, y, 164, 26, 8); c.fill(); c.fillStyle = '#7d8590'; rr(c, -74, y + 14, 164, 12, 6); c.fill(); }
    c.fillStyle = 'rgba(0,30,60,.22)'; c.fillRect(-50, 8, 128, L);
    c.fillStyle = '#c9ced6'; c.fillRect(-56, 0, 128, L); c.fillStyle = '#b8c0ca'; c.fillRect(-56, 0, 8, L); c.fillRect(64, 0, 8, L);
    c.fillStyle = '#5d6068'; c.fillRect(-44, 0, 104, L);
    c.fillStyle = '#f2c230'; c.fillRect(6, 0, 3, L);
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let y = 10; y < L; y += 36) { c.fillRect(-18, y, 3, 18); c.fillRect(32, y, 3, 18); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; for (const x of [-52, 68]) { c.beginPath(); for (let y = 0; y <= L; y += 4) c.lineTo(x + Math.sin(y / L * Math.PI * 3) * 3, y); c.stroke(); }
    // xe trên cầu
    for (const [x, y, col] of [[-26, 30, '#e5484d'], [-26, 120, '#f4f6f8'], [40, 70, '#3f8ee0'], [40, 170, '#ff9f43']]) { c.fillStyle = 'rgba(0,0,0,.2)'; rr(c, x - 9, y + 2, 20, 32, 5); c.fill(); c.fillStyle = col; rr(c, x - 10, y, 20, 32, 5); c.fill(); c.fillStyle = 'rgba(40,60,90,.6)'; rr(c, x - 7, y + (x < 0 ? 22 : 4), 14, 7, 2); c.fill(); }
  },
  domeTent(c, o) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 46, 9); c.fill();
    c.fillStyle = o.mat; c.save(); c.transform(1, 0, -.3, 1, 0, 0); c.fillRect(30, -20, 60, 26); c.restore();
    c.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 4; i++) { c.save(); c.transform(1, 0, -.3, 1, 0, 0); c.fillRect(36 + i * 14, -20, 6, 26); c.restore(); }
    c.fillStyle = o.col; c.beginPath(); c.moveTo(-42, 0); c.quadraticCurveTo(-40, -58, 0, -60); c.quadraticCurveTo(40, -58, 42, 0); c.closePath(); c.fill();
    c.fillStyle = shade(o.col, -.18); c.beginPath(); c.moveTo(0, -60); c.quadraticCurveTo(40, -58, 42, 0); c.lineTo(20, 0); c.quadraticCurveTo(22, -40, 0, -60); c.fill();
    c.fillStyle = shade(o.col, -.35); c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(-14, -34, 0, -36); c.quadraticCurveTo(14, -34, 16, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-40, -14); c.quadraticCurveTo(0, -70, 40, -14); c.stroke();
  },
  busk(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 6, 2, 30, 6); c.fill();
    c.fillStyle = '#2b2b30'; rr(c, 6, -28, 26, 28, 3); c.fill(); c.fillStyle = '#4b5663'; circ(c, 19, -16, 8); c.fill(); c.fillStyle = '#2b2b30'; circ(c, 19, -16, 4); c.fill(); c.fillStyle = '#e5484d'; circ(c, 28, -24, 1.6); c.fill();
    c.fillStyle = '#3a3f4b'; c.fillRect(-20, -66, 3, 66); c.fillRect(-26, -2, 15, 3); c.fillRect(-19, -66, 12, 3); c.fillStyle = '#9aa2ad'; ell(c, -6, -66, 4, 5); c.fill();
    c.fillStyle = '#8a5a3a'; c.beginPath(); c.moveTo(-6, 0); c.lineTo(-4, -8); c.lineTo(10, -8); c.lineTo(12, 0); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; for (const [x, y] of [[0, -6], [5, -7]]) { circ(c, x, y, 2); c.fill(); }
  },
  trashBin(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 16, 4); c.fill();
    c.fillStyle = '#2bb35a'; rr(c, -13, -30, 12, 30, 2); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, 1, -30, 12, 30, 2); c.fill();
    c.fillStyle = '#5d6b7a'; rr(c, -15, -34, 30, 6, 2); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-10, -20, 6, 6); circ(c, 7, -17, 3); c.fill();
  },
  warnSign(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 22, 5); c.fill();
    c.fillStyle = '#6b7685'; c.fillRect(-2.5, -50, 5, 50);
    c.fillStyle = '#fff'; rr(c, -42, -84, 84, 40, 5); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 3; rr(c, -40, -82, 80, 36, 4); c.stroke();
    c.fillStyle = '#e5484d'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('수영 금지', 0, -64);
  },
  boat(c, o) {
    const w = o.w || 120;
    c.save(); if (o.flip) c.scale(-1, 1);
    c.fillStyle = 'rgba(0,40,80,.25)'; ell(c, 0, 4, w / 2 + 6, 9); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-w / 2, -24); c.lineTo(w / 2 + 12, -24); c.lineTo(w / 2 - 6, 0); c.lineTo(-w / 2 + 6, 0); c.closePath(); c.fill();
    c.fillStyle = o.col; c.fillRect(-w / 2 + 4, -12, w, 5);
    c.fillStyle = '#f4f6f8'; rr(c, -w / 2 + 12, -48, w - 30, 26, 5); c.fill();
    c.fillStyle = '#9fd0ea'; for (let x = -w / 2 + 18; x < w / 2 - 22; x += 16) { rr(c, x, -42, 11, 12, 2); c.fill(); }
    c.fillStyle = o.col; rr(c, -w / 2 + 10, -54, w - 26, 7, 3); c.fill();
    if (o.big) { c.fillStyle = '#f4f6f8'; rr(c, -w / 2 + 28, -70, w - 70, 18, 4); c.fill(); c.fillStyle = '#9fd0ea'; for (let x = -w / 2 + 34; x < w / 2 - 46; x += 14) { c.fillRect(x, -66, 9, 9); } c.fillStyle = '#e5484d'; c.fillRect(w / 2 - 40, -84, 8, 16); }
    c.restore();
  },
  kioskBench(c) {
    c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, 2, 40, 8); c.fill();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(-34, -54); c.quadraticCurveTo(0, -70, 34, -54); c.lineTo(0, -58); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-1.5, -60, 3, 40);
    c.fillStyle = '#e8eef3'; ell(c, 0, -20, 24, 8); c.fill(); c.fillStyle = '#c9ced6'; c.fillRect(-2, -20, 4, 18);
    c.fillStyle = '#c87a2a'; ell(c, -6, -23, 7, 4); c.fill(); c.fillStyle = '#ffd24a'; rr(c, 6, -30, 6, 9, 2); c.fill();
    for (const x of [-24, 24]) { c.fillStyle = '#3f8ee0'; c.fillRect(x - 6, -12, 3, 12); c.fillRect(x + 3, -12, 3, 12); ell(c, x, -12, 8, 3.5); c.fill(); }
  },
  ducks(c, t, moving) {
    const one = (x, y, ph, s) => {
      const bob = moving ? Math.abs(Math.sin(t * 12 + ph)) * 1.5 : Math.sin(t * 2 + ph) * .6;
      c.save(); c.translate(x, y - bob); c.scale(s, s);
      c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, bob + 1, 9, 2.6); c.fill();
      c.fillStyle = '#f2b33d'; c.fillRect(-3, -3, 2, 4); c.fillRect(2, -3, 2, 4);
      c.fillStyle = '#fffaf0'; ell(c, 0, -8, 9, 6); c.fill();
      c.beginPath(); c.moveTo(-8, -9); c.lineTo(-13, -13); c.lineTo(-9, -5); c.fill();
      c.fillStyle = '#efe6d6'; ell(c, -1, -8, 5, 3.4); c.fill();
      c.fillStyle = '#fffaf0'; circ(c, 6, -15, 4.6); c.fill();
      c.fillStyle = '#f28a2e'; ell(c, 11, -14.5, 3.4, 1.6); c.fill();
      c.fillStyle = '#2b2128'; circ(c, 7.5, -16, 1); c.fill();
      c.restore();
    };
    c.save(); c.scale(1.3, 1.3);
    one(-12, 2, 0, 1); one(8, 0, 1.5, .8); one(18, 4, 3, .7);
    c.restore();
  }
});

// diều (vẽ động theo gió) và nước đài phun
ART.kiteFly = function (c, hx, hy, t) {
  const kx = hx + 70 + Math.sin(t * .7) * 16, ky = hy - 210 + Math.cos(t * .9) * 12;
  c.strokeStyle = 'rgba(60,60,60,.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(hx + 50, hy - 80, kx, ky + 22); c.stroke();
  c.save(); c.translate(kx, ky); c.rotate(Math.sin(t * 1.3) * .15);
  c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(0, -24); c.lineTo(18, 0); c.lineTo(0, 24); c.lineTo(-18, 0); c.closePath(); c.fill();
  c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(0, -24); c.lineTo(18, 0); c.lineTo(0, 0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0, 24); c.lineTo(-18, 0); c.lineTo(0, 0); c.closePath(); c.fill();
  c.fillStyle = '#3f8ee0'; circ(c, 0, 0, 5); c.fill();
  c.strokeStyle = '#ff7ab0'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 24); for (let i = 1; i < 6; i++) c.lineTo(Math.sin(t * 4 + i) * 6, 24 + i * 9); c.stroke();
  c.restore();
};
ART.fountainWater = function (c, x, y, t) {
  // các vòi nước cong rơi xuống bể, nét đứt chạy để thấy nước chảy
  c.save(); c.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU + .2, ex = x + Math.cos(a) * 66, ey = y - 12 + Math.sin(a) * 15;
    const back = Math.sin(a) < 0;
    c.strokeStyle = back ? 'rgba(200,232,250,.55)' : 'rgba(235,248,255,.85)'; c.lineWidth = 3;
    c.setLineDash([9, 5]); c.lineDashOffset = -t * 40;
    c.beginPath(); c.moveTo(x, y - 60); c.quadraticCurveTo(x + Math.cos(a) * 40, y - 104 + Math.sin(a) * 8, ex, ey); c.stroke();
  }
  c.setLineDash([]);
  const h = 70 + Math.sin(t * 3) * 6;
  const g = c.createLinearGradient(0, y - 56 - h, 0, y - 56); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(170,220,245,.9)');
  c.fillStyle = g; c.beginPath(); c.moveTo(x - 5, y - 56); c.quadraticCurveTo(x - 3, y - 56 - h * .6, x, y - 56 - h); c.quadraticCurveTo(x + 3, y - 56 - h * .6, x + 5, y - 56); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 7; i++) { const ph = (t * 1.4 + i / 7) % 1, a = i * 2.4; circ(c, x + Math.cos(a) * ph * 18, y - 56 - h + ph * 22, 3 - ph * 2); c.fill(); }
  // bọt quanh bể
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .2, ph = (t * 2 + i * .3) % 1; c.globalAlpha = 1 - ph; ell(c, x + Math.cos(a) * 66, y - 12 + Math.sin(a) * 15, 4 + ph * 6, 1.5 + ph * 2); c.fill(); }
  c.restore();
};
