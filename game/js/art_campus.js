// Hình vẽ cho Vùng 9 (Phố đại học Sinchon): nhân vật, đồ trong phòng trọ, điện thoại, thư viện, tiệm tóc, giảng đường, tháp đồng hồ, cây ngân hạnh, con sóc
Object.assign(LOOK, {
  jang: { skin: '#eec5a8', hair: '#5a5048', style: 'short', top: '#8a6a4a', bot: '#3a3f4b', shirt: true, tie: '#2f5d9e', glasses: true, keys: true },
  yuri: { skin: '#f8d5bd', hair: '#2b2128', style: 'pony', top: '#3f8ee0', bot: '#2f3a55', shirt: true, lanyard: '#ffd24a', phone: true },
  song: { skin: '#f3cbb0', hair: '#3a2420', style: 'bob', top: '#d9b98a', bot: '#5d7fa3', glasses: true, lanyard: '#2bb35a', bookstack: true },
  ryu: { skin: '#f0c8ab', hair: '#c96a3a', style: 'spiky', top: '#2b2b30', bot: '#3a3f4b', apron: '#3a3f4b', scissors: true },
  gyosu: { skin: '#e8bd9c', hair: '#d6d0c8', style: 'short', top: '#2f3a55', bot: '#2f3a55', shirt: true, tie: '#b8352a', glasses: true, bookstack: true },
  wk11: { skin: '#f3cbb0', hair: '#231c1c', style: 'short', top: '#ff9f43', bot: '#2f3a55', pack: '#3f8ee0' },
  wk12: { skin: '#f8d5bd', hair: '#3a2420', style: 'long', top: '#ffffff', bot: '#5d7fa3', bookstack: true },
  wk13: { skin: '#f9d8c2', hair: '#2b2128', style: 'bob', top: '#b38cf0', bot: '#f4f6f8', dress: true, pack: '#ff7ab0' },
  st1: { skin: '#f0c8ab', hair: '#1f1a1d', style: 'spiky', top: '#2bb35a', bot: '#38404d', pack: '#e5484d' },
  st2: { skin: '#f8d5bd', hair: '#5a3a2a', style: 'pony', top: '#ff7ab0', bot: '#3a3f4b', bookstack: true }
});

// chùm chìa khoá, dây thẻ nhân viên, chồng sách, kéo
const _chibiBase6 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase6(c, L, dir, t, walk);
  if (dir === 'up' || !(L.keys || L.lanyard || L.bookstack || L.scissors)) return;
  c.save();
  if (dir === 'left') c.scale(-1, 1);
  if (L.kid) c.scale(.84, .84);
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5;
  const by = -bob, side = dir === 'left' || dir === 'right';
  const hx = side ? .5 : 10, hyy = by - 15;
  if (L.lanyard && !side) {
    c.strokeStyle = L.lanyard; c.lineWidth = 1.1; c.beginPath(); c.moveTo(-4.5, by - 28); c.lineTo(0, by - 21); c.lineTo(4.5, by - 28); c.stroke();
    c.fillStyle = '#fff'; rr(c, -3.2, by - 22, 6.4, 7.5, 1.2); c.fill(); c.fillStyle = L.lanyard; c.fillRect(-2.4, by - 21, 4.8, 2);
    c.fillStyle = '#9aa7b5'; c.fillRect(-2, by - 18, 4, 1); c.fillRect(-2, by - 16.5, 3, 1);
  }
  if (L.bookstack) {
    const x = side ? 3 : 0, y = by - 18;
    for (const [k, col] of [[0, '#3f8ee0'], [1, '#e5484d'], [2, '#ffd24a']]) { c.fillStyle = col; rr(c, x - 6 + k * .6, y - k * 3.2, 12, 3.4, .8); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(x + 4 + k * .6, y - k * 3.2 + .6, 1.6, 2.2); }
    c.fillStyle = L.skin; circ(c, x - 6.5, y - 1, 2.2); c.fill(); if (!side) { circ(c, x + 6.5, y - 1, 2.2); c.fill(); }
  }
  if (L.keys) {
    c.save(); c.translate(hx, hyy + 3);
    c.strokeStyle = '#c9a43a'; c.lineWidth = 1; circ(c, 0, 0, 2.6); c.stroke();
    c.fillStyle = '#d9c36b'; rr(c, -1, 2, 2, 6, .6); c.fill(); c.fillRect(1, 6, 1.6, 1); c.fillRect(1, 4.4, 1.2, 1);
    c.fillStyle = '#b8c0ca'; c.save(); c.rotate(.5); rr(c, -1, 2, 2, 5.5, .6); c.fill(); c.restore();
    c.restore();
  }
  if (L.scissors) {
    c.save(); c.translate(hx + 1, hyy + 1); c.rotate(-.5);
    c.fillStyle = '#c9d2dc'; c.beginPath(); c.moveTo(-.8, 0); c.lineTo(-1.6, -12); c.lineTo(.6, 0); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(.8, 0); c.lineTo(2.6, -11.5); c.lineTo(-.4, 0); c.closePath(); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 1.3; circ(c, -1.8, 3, 2.1); c.stroke(); circ(c, 2, 3, 2.1); c.stroke();
    c.restore();
  }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
function bookShape(c, x, y, w, h, col, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.fillStyle = shade(col, -.25); rr(c, -w / 2, -h / 2 + 3, w, h, 4); c.fill();
  c.fillStyle = '#fffaf0'; c.fillRect(-w / 2 + 4, -h / 2 + 2, w - 6, h - 2);
  c.fillStyle = col; rr(c, -w / 2, -h / 2, w - 4, h - 2, 4); c.fill();
  c.fillStyle = shade(col, -.15); c.fillRect(-w / 2 + 5, -h / 2, 3, h - 2);
  c.restore();
}
function phoneShape(c, x, y, w, h, scr = '#bfe3f7') {
  c.fillStyle = '#2b2f38'; rr(c, x - w / 2, y - h / 2, w, h, w * .16); c.fill();
  c.fillStyle = scr; rr(c, x - w / 2 + 4, y - h / 2 + 8, w - 8, h - 16, 3); c.fill();
  c.fillStyle = '#4a5160'; rr(c, x - 6, y - h / 2 + 3, 12, 2.4, 1.2); c.fill();
}
function headHair(c, x, y, r, hair, style) {
  if (style === 'long') { c.fillStyle = hair; rr(c, x - r - 4, y - 4, r * 2 + 8, r * 1.9, 10); c.fill(); }
  c.fillStyle = '#f6d0b5'; circ(c, x, y + 2, r); c.fill();
  c.fillStyle = hair; c.beginPath(); c.arc(x, y, r + 2, Math.PI * 1.02, Math.PI * 1.98); c.fill();
  if (style === 'short') { c.beginPath(); c.arc(x, y - 1, r + 2, Math.PI * .95, Math.PI * 2.05); c.lineTo(x + r, y - 4); c.lineTo(x - r, y - 4); c.fill(); }
  c.fillStyle = '#3a2a20'; circ(c, x - r * .35, y + 4, 2.8); c.fill(); circ(c, x + r * .35, y + 4, 2.8); c.fill();
  c.strokeStyle = '#3a2a20'; c.lineWidth = 2; c.beginPath(); c.arc(x, y + r * .45, 5, .3, Math.PI - .3); c.stroke();
}
Object.assign(ICONS, {
  realty(c) {
    shadow(c, 46);
    c.fillStyle = '#f2e6c9'; c.fillRect(14, 50, 58, 52); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(6, 54); c.lineTo(43, 18); c.lineTo(80, 54); c.closePath(); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(36, 72, 16, 30); c.fillStyle = '#9fd3f0'; c.fillRect(20, 60, 12, 12); c.fillRect(56, 60, 12, 12);
    c.fillStyle = '#8a5a3a'; c.fillRect(92, 40, 4, 64);
    c.fillStyle = '#fff'; rr(c, 76, 40, 38, 30, 4); c.fill(); c.strokeStyle = '#2f5d9e'; c.lineWidth = 2.5; rr(c, 76, 40, 38, 30, 4); c.stroke();
    c.fillStyle = '#2f5d9e'; c.beginPath(); c.moveTo(82, 56); c.lineTo(95, 46); c.lineTo(108, 56); c.closePath(); c.fill(); c.fillRect(86, 56, 18, 9);
    c.save(); c.translate(26, 100); c.rotate(-.4); c.strokeStyle = '#d9a520'; c.lineWidth = 4; circ(c, 0, 0, 7); c.stroke(); c.fillStyle = '#e8b83a'; c.fillRect(6, -2, 22, 4); c.fillRect(20, 2, 4, 6); c.fillRect(26, 2, 3, 5); c.restore();
  },
  oneroom(c) {
    c.fillStyle = '#e9dcc8'; rr(c, 8, 8, 104, 104, 8); c.fill(); c.strokeStyle = '#8a7a66'; c.lineWidth = 5; rr(c, 8, 8, 104, 104, 8); c.stroke();
    c.fillStyle = '#c9b496'; c.fillRect(56, 10, 6, 34);
    c.fillStyle = '#fff'; rr(c, 14, 14, 38, 56, 5); c.fill(); c.fillStyle = '#ff9ac1'; rr(c, 14, 36, 38, 34, 5); c.fill(); c.fillStyle = '#fff'; rr(c, 18, 18, 30, 12, 5); c.fill();
    c.fillStyle = '#b8c0ca'; c.fillRect(66, 14, 40, 24); c.fillStyle = '#e9eef3'; c.fillRect(70, 18, 14, 16); c.fillStyle = '#4a5160'; circ(c, 96, 22, 3); c.fill(); circ(c, 96, 31, 3); c.fill();
    c.fillStyle = '#a8784e'; c.fillRect(72, 72, 34, 22); c.fillStyle = '#2b2f38'; c.fillRect(80, 66, 16, 10);
    c.fillStyle = '#6b4a2e'; circ(c, 62, 92, 7); c.fill();
    c.fillStyle = '#7fb2dd'; c.fillRect(14, 104, 30, 6); c.fillStyle = '#3f8ee0'; c.font = 'bold 22px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(63,142,224,.85)'; circ(c, 34, 88, 13); c.fill(); c.fillStyle = '#fff'; c.fillText('1', 34, 89);
  },
  bright(c) {
    c.fillStyle = '#fff6d6'; rr(c, 8, 8, 104, 104, 16); c.fill();
    c.fillStyle = 'rgba(255,210,74,.45)'; c.beginPath(); c.moveTo(28, 24); c.lineTo(70, 24); c.lineTo(110, 108); c.lineTo(40, 108); c.closePath(); c.fill();
    c.fillStyle = '#9fd3f0'; c.fillRect(22, 18, 52, 46); c.strokeStyle = '#fff'; c.lineWidth = 5; c.strokeRect(22, 18, 52, 46); c.beginPath(); c.moveTo(48, 18); c.lineTo(48, 64); c.moveTo(22, 41); c.lineTo(74, 41); c.stroke();
    c.fillStyle = '#ffd24a'; circ(c, 36, 32, 8); c.fill();
    c.strokeStyle = '#f2b33d'; c.lineWidth = 3; c.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.beginPath(); c.moveTo(90 + Math.cos(a) * 12, 40 + Math.sin(a) * 12); c.lineTo(90 + Math.cos(a) * 18, 40 + Math.sin(a) * 18); c.stroke(); } c.lineCap = 'butt';
    c.fillStyle = '#ffd24a'; circ(c, 90, 40, 8); c.fill();
    sparkle(c, 64, 90, 8, '#fff');
  },
  dark(c) {
    c.fillStyle = '#2b3150'; rr(c, 8, 8, 104, 104, 16); c.fill();
    c.fillStyle = '#1a1f38'; c.fillRect(22, 18, 52, 46); c.strokeStyle = '#4a5578'; c.lineWidth = 5; c.strokeRect(22, 18, 52, 46); c.beginPath(); c.moveTo(48, 18); c.lineTo(48, 64); c.moveTo(22, 41); c.lineTo(74, 41); c.stroke();
    c.fillStyle = '#ffe680'; circ(c, 36, 32, 8); c.fill(); c.fillStyle = '#1a1f38'; circ(c, 40, 29, 7); c.fill();
    c.fillStyle = '#fff4b0'; for (const [x, y] of [[62, 28], [30, 54], [66, 54]]) { circ(c, x, y, 1.4); c.fill(); }
    c.fillStyle = '#3a4268'; rr(c, 20, 80, 50, 24, 4); c.fill(); c.fillStyle = '#4a5578'; rr(c, 24, 74, 20, 10, 4); c.fill();
    c.fillStyle = '#ffd24a'; c.font = 'bold 18px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.fillText('?', 96, 90);
  },
  narrow(c) {
    c.fillStyle = '#e9dcc8'; c.fillRect(30, 14, 60, 96);
    c.fillStyle = '#8a7a66'; c.fillRect(18, 10, 14, 102); c.fillRect(88, 10, 14, 102);
    c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(32, 10, 4, 102);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(4, 60); c.lineTo(16, 48); c.lineTo(16, 56); c.lineTo(16, 64); c.lineTo(16, 72); c.closePath(); c.fill(); c.beginPath(); c.moveTo(116, 60); c.lineTo(104, 48); c.lineTo(104, 72); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 50, 64, 20, 30, 6); c.fill(); c.fillStyle = '#f6d0b5'; circ(c, 60, 54, 11); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 52, 12, Math.PI, 0); c.fill();
    c.fillStyle = '#f6d0b5'; c.fillRect(38, 68, 12, 6); c.fillRect(70, 68, 12, 6);
    c.fillStyle = '#5bb5f0'; c.beginPath(); c.moveTo(78, 40); c.quadraticCurveTo(84, 50, 78, 52); c.quadraticCurveTo(72, 50, 78, 40); c.fill();
  },
  moving(c) {
    shadow(c, 50);
    const box = (x, y, w, h) => { c.fillStyle = '#d9a86a'; c.fillRect(x, y, w, h); c.fillStyle = '#c4904f'; c.fillRect(x, y, w, 5); c.fillStyle = '#e8c28e'; c.fillRect(x + w / 2 - 5, y, 10, h); c.strokeStyle = '#a8763c'; c.lineWidth = 1.5; c.strokeRect(x, y, w, h); };
    box(10, 64, 42, 40); box(14, 30, 34, 34); box(54, 76, 30, 28);
    c.fillStyle = '#3f8ee0'; rr(c, 84, 60, 30, 34, 4); c.fill(); c.fillStyle = '#9fd3f0'; c.fillRect(98, 66, 12, 12);
    c.fillStyle = '#2b2f38'; circ(c, 96, 100, 7); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, 96, 100, 3); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(70, 30); c.lineTo(96, 30); c.lineTo(96, 22); c.lineTo(110, 36); c.lineTo(96, 50); c.lineTo(96, 42); c.lineTo(70, 42); c.closePath(); c.fill();
  },
  washer(c) {
    shadow(c, 40);
    c.fillStyle = '#f4f6f8'; rr(c, 22, 10, 76, 96, 8); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 22, 10, 76, 96, 8); c.stroke();
    c.fillStyle = '#e9eef3'; c.fillRect(24, 12, 72, 20); c.fillStyle = '#3f8ee0'; rr(c, 30, 17, 26, 10, 3); c.fill(); c.fillStyle = '#9fd3f0'; c.font = 'bold 9px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('0:45', 43, 22.5);
    c.fillStyle = '#9aa7b5'; circ(c, 80, 22, 6); c.fill(); c.fillStyle = '#e9eef3'; circ(c, 80, 22, 3); c.fill();
    c.fillStyle = '#c9d2dc'; circ(c, 60, 68, 30); c.fill(); c.fillStyle = '#3a4250'; circ(c, 60, 68, 24); c.fill();
    c.save(); circ(c, 60, 68, 22); c.clip(); c.fillStyle = '#5fb3e0'; c.fillRect(30, 66, 60, 30); c.fillStyle = 'rgba(255,255,255,.85)'; for (const [x, y, r] of [[48, 66, 5], [62, 64, 4], [72, 68, 6], [54, 70, 3]]) { circ(c, x, y, r); c.fill(); } c.restore();
    c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, 50, 56, 8, 4); c.fill();
  },
  fridge(c) {
    shadow(c, 38);
    c.fillStyle = '#e9eef3'; rr(c, 30, 6, 60, 100, 8); c.fill(); c.strokeStyle = '#b8c0ca'; c.lineWidth = 2; rr(c, 30, 6, 60, 100, 8); c.stroke();
    c.fillStyle = '#b8c0ca'; c.fillRect(30, 40, 60, 3);
    c.fillStyle = '#9aa7b5'; rr(c, 78, 16, 5, 16, 2); c.fill(); rr(c, 78, 50, 5, 24, 2); c.fill();
    c.fillStyle = '#dff1fb'; rr(c, 36, 12, 34, 24, 3); c.fill(); for (let i = 0; i < 4; i++) { c.save(); c.translate(53, 24); c.rotate(i * Math.PI / 4); c.fillStyle = '#7fb2dd'; c.fillRect(-1, -9, 2, 18); c.restore(); }
    c.fillStyle = '#ff9f43'; rr(c, 6, 74, 16, 30, 4); c.fill(); c.fillStyle = '#fff'; c.fillRect(10, 70, 8, 6);
    c.fillStyle = '#2bb35a'; ell(c, 104, 96, 10, 9); c.fill(); c.fillStyle = '#e5484d'; circ(c, 100, 72, 9); c.fill(); c.fillStyle = '#2bb35a'; c.fillRect(99, 60, 3, 6);
  },
  aircon(c) {
    c.fillStyle = '#f4f6f8'; rr(c, 10, 18, 100, 40, 10); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 10, 18, 100, 40, 10); c.stroke();
    c.fillStyle = '#c9d2dc'; c.fillRect(18, 46, 84, 4); c.fillStyle = '#2bb35a'; circ(c, 96, 28, 3); c.fill();
    c.strokeStyle = '#7fd3ff'; c.lineWidth = 4; c.lineCap = 'round';
    for (const x of [30, 52, 74, 96]) { c.beginPath(); c.moveTo(x - 6, 62); c.quadraticCurveTo(x + 2, 74, x - 4, 86); c.quadraticCurveTo(x - 10, 96, x - 2, 106); c.stroke(); }
    c.lineCap = 'butt';
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 2.5; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; c.beginPath(); c.moveTo(14 + Math.cos(a) * 9, 96 + Math.sin(a) * 9); c.lineTo(14 - Math.cos(a) * 9, 96 - Math.sin(a) * 9); c.stroke(); }
  },
  message(c) {
    phoneShape(c, 60, 60, 64, 104, '#f4f6f8');
    c.fillStyle = '#e9eef3'; rr(c, 34, 22, 40, 16, 7); c.fill(); c.fillStyle = '#ffd24a'; rr(c, 46, 44, 40, 16, 7); c.fill(); c.fillStyle = '#e9eef3'; rr(c, 34, 66, 32, 16, 7); c.fill();
    c.fillStyle = '#9aa7b5'; for (const [x, y, w] of [[38, 28, 28], [50, 50, 30], [38, 72, 22]]) c.fillRect(x, y, w, 3);
    c.fillStyle = '#e5484d'; circ(c, 92, 14, 11); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 13px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1', 92, 15);
  },
  dial(c) {
    phoneShape(c, 52, 60, 64, 104, '#f4f6f8');
    c.fillStyle = '#c9d2dc'; for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { circ(c, 38 + i * 14, 30 + j * 13, 5); c.fill(); }
    c.fillStyle = '#2bb35a'; circ(c, 52, 90, 8); c.fill();
    c.save(); c.translate(52, 90); c.rotate(-.7); c.fillStyle = '#fff'; rr(c, -5, -1.5, 10, 3, 1.5); c.fill(); c.fillRect(-5, -3, 2.5, 6); c.fillRect(2.5, -3, 2.5, 6); c.restore();
    c.fillStyle = '#f6d0b5'; c.save(); c.translate(80, 98); c.rotate(-.5); rr(c, -6, -26, 12, 34, 6); c.fill(); c.restore(); c.fillStyle = '#efc2a3'; rr(c, 76, 92, 34, 26, 10); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.lineCap = 'round'; for (const r of [14, 22]) { c.beginPath(); c.arc(98, 26, r, -Math.PI * .5, 0); c.stroke(); } c.lineCap = 'butt';
  },
  hangup(c) {
    phoneShape(c, 52, 60, 64, 104, '#f4f6f8');
    c.fillStyle = '#9aa7b5'; c.font = 'bold 11px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.fillText('03:12', 52, 34);
    c.fillStyle = '#e5484d'; circ(c, 52, 82, 13); c.fill();
    c.save(); c.translate(52, 83); c.rotate(Math.PI * .75); c.fillStyle = '#fff'; rr(c, -8, -2, 16, 4, 2); c.fill(); c.fillRect(-8, -4, 4, 8); c.fillRect(4, -4, 4, 8); c.restore();
    c.strokeStyle = '#e5484d'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(90, 24); c.lineTo(110, 44); c.moveTo(110, 24); c.lineTo(90, 44); c.stroke(); c.lineCap = 'butt';
  },
  charge(c) {
    phoneShape(c, 44, 52, 56, 92, '#dff6e4');
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(48, 28); c.lineTo(34, 54); c.lineTo(44, 54); c.lineTo(40, 76); c.lineTo(56, 46); c.lineTo(46, 46); c.closePath(); c.fill();
    c.strokeStyle = '#4a5160'; c.lineWidth = 4; c.beginPath(); c.moveTo(44, 98); c.quadraticCurveTo(46, 112, 70, 110); c.quadraticCurveTo(96, 108, 98, 88); c.stroke();
    c.fillStyle = '#f4f6f8'; rr(c, 86, 62, 24, 28, 4); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 86, 62, 24, 28, 4); c.stroke();
    c.fillStyle = '#9aa7b5'; c.fillRect(92, 52, 3, 10); c.fillRect(101, 52, 3, 10);
  },
  battery(c) {
    c.fillStyle = '#2b2f38'; rr(c, 10, 34, 88, 52, 8); c.fill(); rr(c, 98, 48, 10, 24, 3); c.fill();
    c.fillStyle = '#f4f6f8'; rr(c, 16, 40, 76, 40, 5); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 20, 44, 14, 32, 3); c.fill();
    c.fillStyle = '#e5484d'; c.font = 'bold 18px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('5%', 62, 61);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(60, 94); c.lineTo(52, 108); c.lineTo(58, 108); c.lineTo(54, 118); c.lineTo(66, 102); c.lineTo(60, 102); c.lineTo(64, 94); c.closePath(); c.fill();
  },
  borrow(c) {
    c.fillStyle = '#c99a5f'; c.fillRect(6, 10, 40, 100); c.fillStyle = '#e8c07a'; c.fillRect(10, 14, 32, 92);
    c.fillStyle = '#b8874c'; c.fillRect(6, 40, 40, 4); c.fillRect(6, 72, 40, 4);
    const cols = ['#e5484d', '#3f8ee0', '#2bb35a', '#ffd24a'];
    for (let i = 0; i < 4; i++) { c.fillStyle = cols[i]; c.fillRect(12 + i * 7, 18, 6, 22); c.fillStyle = cols[3 - i]; c.fillRect(12 + i * 7, 50, 6, 22); }
    c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(33, 50, 7, 22);
    bookShape(c, 82, 62, 34, 44, '#3f8ee0', .15);
    c.fillStyle = '#f6d0b5'; rr(c, 70, 84, 30, 14, 7); c.fill();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(48, 30); c.lineTo(70, 30); c.lineTo(70, 22); c.lineTo(84, 34); c.lineTo(70, 46); c.lineTo(70, 38); c.lineTo(48, 38); c.closePath(); c.fill();
  },
  giveback(c) {
    shadow(c, 46);
    c.fillStyle = '#5d6b7a'; rr(c, 18, 52, 84, 54, 6); c.fill(); c.fillStyle = '#4a5663'; c.fillRect(18, 52, 84, 8);
    c.fillStyle = '#2b2f38'; rr(c, 34, 64, 52, 10, 4); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 40, 84, 40, 12, 3); c.fill(); c.fillStyle = '#5d6b7a'; c.font = 'bold 9px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BOOK', 60, 90.5);
    bookShape(c, 60, 34, 34, 40, '#e5484d', 0);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(98, 10); c.lineTo(108, 10); c.lineTo(108, 36); c.lineTo(114, 36); c.lineTo(103, 50); c.lineTo(92, 36); c.lineTo(98, 36); c.closePath(); c.fill();
  },
  idcard(c) {
    c.fillStyle = '#3f8ee0'; rr(c, 8, 22, 104, 76, 8); c.fill(); c.fillStyle = '#fff'; rr(c, 12, 34, 96, 60, 5); c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 10px "Be Vietnam Pro",sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('STUDENT ID', 16, 28.5);
    c.fillStyle = '#dfe8f2'; c.fillRect(18, 40, 32, 42); headHair(c, 34, 56, 10, '#2b2020', 'short');
    c.fillStyle = '#3f8ee0'; c.fillRect(22, 74, 24, 8);
    c.fillStyle = '#9aa7b5'; for (const [y, w] of [[46, 46], [56, 38], [66, 42]]) c.fillRect(58, y, w, 4);
    c.fillStyle = '#2b2f38'; for (let i = 0; i < 12; i++) c.fillRect(58 + i * 3.6, 76, i % 3 ? 1.6 : 2.6, 12);
  },
  novel(c) {
    shadow(c, 40);
    c.fillStyle = '#e9e2d4'; c.fillRect(30, 20, 64, 84); c.fillStyle = '#d0c6b4'; for (let i = 0; i < 6; i++) c.fillRect(92, 24 + i * 13, 4, 8);
    c.fillStyle = '#2f3a55'; rr(c, 22, 14, 68, 88, 5); c.fill(); c.fillStyle = '#26304a'; c.fillRect(22, 14, 8, 88);
    c.fillStyle = '#ffe680'; circ(c, 66, 40, 11); c.fill(); c.fillStyle = '#2f3a55'; circ(c, 71, 36, 9); c.fill();
    c.fillStyle = '#5d6b9a'; c.beginPath(); c.moveTo(34, 86); c.lineTo(50, 66); c.lineTo(62, 78); c.lineTo(72, 70); c.lineTo(86, 86); c.closePath(); c.fill();
    c.fillStyle = '#fff4b0'; for (const [x, y] of [[44, 30], [80, 58], [40, 52]]) { circ(c, x, y, 1.6); c.fill(); }
    c.fillStyle = '#e5484d'; c.fillRect(70, 96, 8, 16); c.beginPath(); c.moveTo(70, 112); c.lineTo(74, 107); c.lineTo(78, 112); c.fill();
  },
  magazine(c) {
    c.save(); c.translate(64, 60); c.rotate(.08);
    c.fillStyle = 'rgba(0,0,0,.12)'; rr(c, -38, -48, 80, 104, 4); c.fill();
    c.fillStyle = '#ff9ac1'; rr(c, -42, -52, 80, 104, 4); c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 18px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('STYLE', -2, -38);
    c.fillStyle = '#2b2020'; c.beginPath(); c.arc(-2, -4, 20, Math.PI, 0); c.fill(); rr(c, -22, -6, 40, 30, 8); c.fill();
    c.fillStyle = '#f6d0b5'; circ(c, -2, 0, 15); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(-2, -4, 17, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#3a2a20'; circ(c, -8, 2, 2); c.fill(); circ(c, 4, 2, 2); c.fill(); c.fillStyle = '#e5484d'; ell(c, -2, 9, 3.5, 2); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, -38, 30, 44, 8, 3); c.fill(); c.fillStyle = '#fff'; rr(c, -38, 42, 30, 5, 2.5); c.fill(); rr(c, 12, 28, 22, 20, 3); c.fill();
    c.restore();
  },
  copy(c) {
    shadow(c, 50);
    c.fillStyle = '#e9eef3'; rr(c, 12, 44, 96, 60, 6); c.fill(); c.strokeStyle = '#b8c0ca'; c.lineWidth = 2; rr(c, 12, 44, 96, 60, 6); c.stroke();
    c.fillStyle = '#5d6b7a'; rr(c, 10, 34, 100, 14, 4); c.fill(); c.fillStyle = '#7fd3ff'; c.fillRect(18, 46, 84, 3);
    c.fillStyle = '#c9d2dc'; c.fillRect(20, 60, 60, 6); c.fillRect(20, 74, 60, 6); c.fillStyle = '#2bb35a'; circ(c, 96, 62, 4); c.fill(); c.fillStyle = '#9aa7b5'; rr(c, 88, 72, 14, 6, 3); c.fill();
    c.fillStyle = '#fff'; c.save(); c.translate(36, 28); c.rotate(-.12); c.fillRect(-18, -22, 36, 30); c.fillStyle = '#9aa7b5'; for (let i = 0; i < 4; i++) c.fillRect(-13, -16 + i * 6, 24, 2.4); c.restore();
    c.fillStyle = '#fff'; c.save(); c.translate(84, 24); c.rotate(.12); c.fillRect(-18, -20, 36, 30); c.fillStyle = '#9aa7b5'; for (let i = 0; i < 4; i++) c.fillRect(-13, -14 + i * 6, 24, 2.4); c.restore();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(54, 20); c.lineTo(66, 20); c.lineTo(66, 14); c.lineTo(74, 24); c.lineTo(66, 34); c.lineTo(66, 28); c.lineTo(54, 28); c.closePath(); c.fill();
  },
  salon(c) {
    shadow(c, 48);
    c.fillStyle = '#c9d2dc'; rr(c, 18, 8, 22, 8, 4); c.fill(); rr(c, 18, 96, 22, 8, 4); c.fill();
    c.save(); rr(c, 20, 16, 18, 80, 4); c.clip(); c.fillStyle = '#fff'; c.fillRect(20, 16, 18, 80);
    for (let i = -2; i < 10; i++) { c.fillStyle = i % 2 ? '#e5484d' : '#3f8ee0'; c.beginPath(); c.moveTo(20, 16 + i * 12); c.lineTo(38, 4 + i * 12); c.lineTo(38, 10 + i * 12); c.lineTo(20, 22 + i * 12); c.closePath(); c.fill(); }
    c.restore(); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(23, 18, 3, 76);
    c.fillStyle = '#e9eef3'; ell(c, 82, 44, 24, 30); c.fill(); c.strokeStyle = '#c9a43a'; c.lineWidth = 5; ell(c, 82, 44, 24, 30); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(70, 30); c.lineTo(78, 24); c.lineTo(72, 50); c.lineTo(66, 54); c.closePath(); c.fill();
    c.fillStyle = '#3a3f4b'; rr(c, 60, 82, 44, 10, 4); c.fill(); c.fillRect(80, 92, 4, 12); c.fillRect(70, 102, 24, 4);
  },
  scissors(c) {
    c.fillStyle = '#5a3a2a'; for (let i = 0; i < 9; i++) { c.save(); c.translate(84 + (i % 3) * 6, 70 + i * 4); c.rotate(.5 + i * .1); rr(c, -1.4, -8, 2.8, 16, 1.4); c.fill(); c.restore(); }
    c.save(); c.translate(52, 58); c.rotate(-.6);
    c.fillStyle = '#c9d2dc'; c.beginPath(); c.moveTo(-3, 0); c.lineTo(-6, -46); c.quadraticCurveTo(-2, -48, 4, 0); c.closePath(); c.fill();
    c.fillStyle = '#e9eef3'; c.beginPath(); c.moveTo(3, 0); c.lineTo(14, -44); c.quadraticCurveTo(10, -46, -3, 0); c.closePath(); c.fill();
    c.fillStyle = '#5d6b7a'; circ(c, 0, 0, 3.5); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; ell(c, -10, 22, 9, 13); c.stroke(); ell(c, 12, 22, 9, 13); c.stroke();
    c.restore();
  },
  shorthair(c) {
    c.fillStyle = '#e8f3fb'; rr(c, 8, 8, 104, 104, 20); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(22, 120); c.quadraticCurveTo(30, 92, 56, 90); c.quadraticCurveTo(82, 92, 90, 120); c.closePath(); c.fill();
    c.fillStyle = '#f6d0b5'; c.fillRect(48, 80, 16, 14); headHair(c, 56, 56, 26, '#2b2020', 'short');
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(24, 50); c.lineTo(88, 50); c.stroke(); c.setLineDash([]);
    arrowUD(c, 100, 44, true, '#2bb35a');
  },
  longhair(c) {
    c.fillStyle = '#fdeef3'; rr(c, 8, 8, 104, 104, 20); c.fill();
    c.fillStyle = '#ff7ab0'; c.beginPath(); c.moveTo(20, 120); c.quadraticCurveTo(28, 94, 54, 92); c.quadraticCurveTo(80, 94, 88, 120); c.closePath(); c.fill();
    c.fillStyle = '#5a3a2a'; rr(c, 22, 36, 64, 74, 18); c.fill();
    c.fillStyle = '#f6d0b5'; c.fillRect(46, 80, 16, 12); headHair(c, 54, 52, 24, '#5a3a2a', '');
    arrowUD(c, 100, 76, false, '#e5484d');
  },
  bangs(c) {
    c.fillStyle = '#fff6e0'; rr(c, 8, 8, 104, 104, 20); c.fill();
    c.fillStyle = '#2b2020'; c.beginPath(); c.arc(54, 62, 40, Math.PI, 0); c.fill(); rr(c, 14, 60, 80, 40, 12); c.fill();
    c.fillStyle = '#f6d0b5'; circ(c, 54, 68, 32); c.fill();
    c.fillStyle = '#5a3a2a'; c.beginPath(); c.moveTo(22, 58); c.quadraticCurveTo(54, 30, 86, 58); for (let x = 86; x >= 22; x -= 8) c.lineTo(x - 4, x % 16 ? 62 : 56); c.closePath(); c.fill();
    c.fillStyle = '#3a2a20'; circ(c, 42, 74, 3.4); c.fill(); circ(c, 66, 74, 3.4); c.fill();
    c.strokeStyle = '#3a2a20'; c.lineWidth = 2.5; c.beginPath(); c.arc(54, 84, 7, .3, Math.PI - .3); c.stroke();
    c.save(); c.translate(98, 58); c.rotate(-1.4); c.fillStyle = '#c9d2dc'; c.beginPath(); c.moveTo(-2, 0); c.lineTo(-4, -22); c.lineTo(2, 0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(2, 0); c.lineTo(8, -20); c.lineTo(-2, 0); c.closePath(); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 3; circ(c, -4, 8, 5); c.stroke(); circ(c, 6, 8, 5); c.stroke(); c.restore();
  },
  perm(c) {
    c.fillStyle = '#f3eaff'; rr(c, 8, 8, 104, 104, 20); c.fill();
    c.fillStyle = '#7a4a2a'; for (let i = 0; i < 14; i++) { const a = Math.PI * .9 + i / 13 * Math.PI * 1.2; circ(c, 60 + Math.cos(a) * 34, 60 + Math.sin(a) * 30, 11); c.fill(); }
    for (const [x, y] of [[26, 74], [94, 74], [28, 92], [92, 92]]) { circ(c, x, y, 10); c.fill(); }
    c.fillStyle = '#f6d0b5'; circ(c, 60, 66, 25); c.fill();
    c.fillStyle = '#7a4a2a'; for (let i = 0; i < 6; i++) { circ(c, 40 + i * 8, 46 + (i % 2) * 3, 7); c.fill(); }
    c.fillStyle = '#3a2a20'; circ(c, 51, 70, 3); c.fill(); circ(c, 69, 70, 3); c.fill(); c.strokeStyle = '#3a2a20'; c.lineWidth = 2.5; c.beginPath(); c.arc(60, 78, 6, .3, Math.PI - .3); c.stroke();
    for (const [x, y, col] of [[22, 30, '#ff7ab0'], [98, 30, '#7fd3ff'], [60, 16, '#ffd24a']]) { c.fillStyle = col; rr(c, x - 9, y - 5, 18, 10, 5); c.fill(); }
  },
  dye(c) {
    shadow(c, 46);
    c.fillStyle = '#f4f6f8'; rr(c, 14, 34, 34, 70, 6); c.fill(); c.fillStyle = '#b38cf0'; c.fillRect(14, 58, 34, 26); c.fillStyle = '#2b2f38'; rr(c, 20, 20, 22, 16, 3); c.fill(); c.fillRect(27, 10, 8, 12);
    c.fillStyle = '#2b2f38'; rr(c, 56, 70, 50, 32, 6); c.fill(); c.fillStyle = '#b38cf0'; ell(c, 81, 74, 22, 6); c.fill();
    c.save(); c.translate(90, 52); c.rotate(.6); c.fillStyle = '#3a3f4b'; rr(c, -3, -34, 6, 40, 3); c.fill(); c.fillStyle = '#e9eef3'; rr(c, -7, 4, 14, 12, 3); c.fill(); c.fillStyle = '#b38cf0'; c.fillRect(-7, 12, 14, 4); c.restore();
    for (const [x, col] of [[22, '#e5484d'], [38, '#ffb21a'], [54, '#5a3a2a']]) { c.fillStyle = col; rr(c, x + 40, 8, 12, 22, 6); c.fill(); }
  },
  mirror(c) {
    shadow(c, 34);
    c.fillStyle = '#c9a43a'; ell(c, 60, 46, 34, 40); c.fill(); c.fillStyle = '#dff1fb'; ell(c, 60, 46, 27, 33); c.fill();
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(44, 30); c.lineTo(54, 20); c.lineTo(44, 58); c.lineTo(38, 62); c.closePath(); c.fill(); c.beginPath(); c.moveTo(66, 66); c.lineTo(76, 54); c.lineTo(76, 60); c.lineTo(70, 70); c.closePath(); c.fill();
    c.fillStyle = '#c9a43a'; rr(c, 54, 84, 12, 24, 5); c.fill(); c.fillStyle = '#b8924a'; c.fillRect(54, 90, 12, 3);
    sparkle(c, 98, 22, 9, '#ffd24a'); sparkle(c, 20, 78, 6, '#ffd24a');
  }
});

// ───── đồ vật phố đại học (gốc toạ độ = chân giữa) ─────
const _treeBase4 = ART.tree;
ART.tree = function (c, kind, seed) {
  if (kind === 'gold') {
    const r = rng(seed);
    c.fillStyle = 'rgba(40,50,30,.2)'; ell(c, 2, 2, 30, 8); c.fill();
    c.fillStyle = '#6b4a3a'; c.fillRect(-3.5, -44, 7, 44); c.fillStyle = '#5a3c2e'; c.fillRect(1, -44, 2.5, 44);
    c.strokeStyle = '#6b4a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -40); c.lineTo(-12, -58); c.moveTo(0, -46); c.lineTo(12, -66); c.stroke();
    // tán hình bầu dục đứng: lớp tối phía sau, lớp sáng phía trước bên trái
    const blob = (cols, dx, dy, s) => { for (let i = 0; i < 16; i++) { const a = r() * TAU, d = Math.sqrt(r()); circ(c, dx + Math.cos(a) * d * 24 * s, dy - 82 + Math.sin(a) * d * 40 * s, (10 + r() * 5) * s); fillWith(c, cols[i % cols.length]); } };
    blob(['#d9961f', '#c98516'], 3, 3, 1);
    blob(['#f2b92a', '#e8a92a', '#f7c83a'], 0, 0, .92);
    blob(['#ffd84a', '#ffe680'], -5, -6, .6);
    for (let i = 0; i < 10; i++) { const x = (r() - .5) * 44, y = -84 + (r() - .5) * 70; c.fillStyle = 'rgba(255,250,210,.7)'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 3.4, Math.PI * 1.1, Math.PI * 1.9); c.closePath(); c.fill(); }
    return;
  }
  return _treeBase4(c, kind, seed);
};
const _shopBase2 = ART.shopFront;
ART.shopFront = function (c, o) {
  _shopBase2(c, o);
  const w = o.w, h = o.h || 150, gy = -h + 106, L = -w / 2 + 16, R = 21, LW = w / 2 - 38;
  if (o.kind === 'realty') {
    for (let i = 0; i < 4; i++) {
      const x = (i < 2 ? L : R) + 3 + (i % 2) * (LW / 2), y = gy + 5;
      c.fillStyle = '#fff'; c.fillRect(x, y, LW / 2 - 5, 30); c.fillStyle = ['#e5484d', '#3f8ee0', '#2bb35a', '#ff9f43'][i];
      c.beginPath(); c.moveTo(x + 3, y + 13); c.lineTo(x + (LW / 2 - 5) / 2, y + 4); c.lineTo(x + LW / 2 - 8, y + 13); c.closePath(); c.fill(); c.fillRect(x + 5, y + 13, LW / 2 - 15, 7);
      c.fillStyle = '#9aa7b5'; c.fillRect(x + 3, y + 23, LW / 2 - 11, 2); c.fillRect(x + 3, y + 27, LW / 2 - 15, 1.6);
    }
  } else if (o.kind === 'phone') {
    for (let i = 0; i < 6; i++) {
      const x = (i < 3 ? L : R) + 5 + (i % 3) * (LW / 3), y = gy + 12;
      c.fillStyle = '#c9a77a'; c.fillRect(x - 3, y + 22, 13, 3);
      c.fillStyle = '#2b2f38'; rr(c, x, y + 2, 8, 18, 2); c.fill(); c.fillStyle = ['#7fd3ff', '#ff9ac1', '#ffd24a'][i % 3]; c.fillRect(x + 1.2, y + 4.5, 5.6, 12);
    }
  } else if (o.kind === 'salon') {
    for (const x of [L + LW / 2, R + LW / 2]) {
      c.fillStyle = '#c9a43a'; ell(c, x, gy + 16, 11, 13); c.fill(); c.fillStyle = '#e8f6fb'; ell(c, x, gy + 16, 8, 10); c.fill();
      c.fillStyle = '#3a3f4b'; rr(c, x - 9, gy + 30, 18, 8, 3); c.fill();
    }
    const px = w / 2 - 16, py = -h + 92;
    c.fillStyle = '#c9d2dc'; rr(c, px - 6, py - 4, 12, 5, 2); c.fill(); rr(c, px - 6, py + 34, 12, 5, 2); c.fill();
    c.save(); c.beginPath(); c.rect(px - 4, py, 8, 34); c.clip(); c.fillStyle = '#fff'; c.fillRect(px - 4, py, 8, 34);
    for (let i = -2; i < 8; i++) { c.fillStyle = i % 2 ? '#e5484d' : '#3f8ee0'; c.beginPath(); c.moveTo(px - 4, py + i * 6); c.lineTo(px + 4, py - 5 + i * 6); c.lineTo(px + 4, py - 2 + i * 6); c.lineTo(px - 4, py + 3 + i * 6); c.closePath(); c.fill(); }
    c.restore();
  }
};
Object.assign(ART, {
  univ(c) {
    const w = 460, h = 210;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 10);
    // gạch đỏ
    c.fillStyle = '#b8614a'; c.fillRect(-w / 2, -h, w, h);
    c.strokeStyle = 'rgba(90,40,30,.25)'; c.lineWidth = 1;
    for (let y = -h + 8; y < 0; y += 8) { c.beginPath(); c.moveTo(-w / 2, y); c.lineTo(w / 2, y); c.stroke(); }
    c.fillStyle = '#e9e2d4'; c.fillRect(-w / 2, -h, w, 10); c.fillRect(-w / 2, -h + 96, w, 6); c.fillRect(-w / 2 - 4, -h - 8, w + 8, 10);
    // cửa sổ hai tầng
    for (let i = 0; i < 10; i++) {
      const x = -w / 2 + 18 + i * 44; if (Math.abs(x + 15) < 70) continue;
      for (const y of [-h + 26, -h + 118]) { c.fillStyle = '#e9e2d4'; c.fillRect(x - 3, y - 3, 34, 56); c.fillStyle = '#9fc6dc'; c.fillRect(x, y, 28, 50); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + 2, y + 2, 7, 46); c.strokeStyle = '#e9e2d4'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 14, y); c.lineTo(x + 14, y + 50); c.moveTo(x, y + 22); c.lineTo(x + 28, y + 22); c.stroke(); }
    }
    // mặt tiền giữa: cột và mái tam giác
    c.fillStyle = '#efe8da'; c.fillRect(-78, -h - 8, 156, h + 8);
    c.fillStyle = '#e2d9c6'; c.beginPath(); c.moveTo(-92, -h - 6); c.lineTo(0, -h - 62); c.lineTo(92, -h - 6); c.closePath(); c.fill();
    c.fillStyle = '#d0c6b0'; c.beginPath(); c.moveTo(-76, -h - 12); c.lineTo(0, -h - 52); c.lineTo(76, -h - 12); c.closePath(); c.fill();
    c.fillStyle = '#2f5d9e'; circ(c, 0, -h - 28, 13); c.fill(); c.fillStyle = '#ffd24a'; star(c, 0, -h - 28, 8, 3.4, '#ffd24a');
    for (const x of [-64, -32, 24, 56]) { c.fillStyle = '#fbf7ee'; c.fillRect(x, -h + 30, 12, h - 34); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x + 8, -h + 30, 4, h - 34); c.fillStyle = '#e2d9c6'; c.fillRect(x - 3, -h + 24, 18, 8); c.fillRect(x - 3, -8, 18, 6); }
    c.fillStyle = '#6b4a2e'; rr(c, -18, -74, 36, 70, 16); c.fill(); c.fillStyle = '#8fc0dc'; rr(c, -14, -70, 28, 30, 13); c.fill(); c.fillStyle = '#5a3a24'; c.fillRect(-1, -70, 2, 66);
    koSign(c, 0, -92, 128, 24, '#2f5d9e', '#fff', '한빛대학교', 16);
    // bậc thềm
    c.fillStyle = '#d6cfc2'; c.fillRect(-60, -6, 120, 6); c.fillStyle = '#c9c2b4'; c.fillRect(-48, -2, 96, 4);
  },
  clockTower(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 3, 34, 8); c.fill();
    c.fillStyle = '#9aa0a8'; rr(c, -28, -16, 56, 16, 3); c.fill();
    c.fillStyle = '#b8614a'; c.fillRect(-20, -150, 40, 136);
    c.strokeStyle = 'rgba(90,40,30,.25)'; c.lineWidth = 1; for (let y = -146; y < -16; y += 8) { c.beginPath(); c.moveTo(-20, y); c.lineTo(20, y); c.stroke(); }
    c.fillStyle = '#e9e2d4'; c.fillRect(-24, -156, 48, 8); c.fillRect(-22, -20, 44, 6);
    c.fillStyle = '#6b4a2e'; rr(c, -9, -50, 18, 34, 8); c.fill();
    c.fillStyle = '#2f5d9e'; c.beginPath(); c.moveTo(-26, -154); c.lineTo(0, -200); c.lineTo(26, -154); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(-26, -154); c.lineTo(0, -200); c.lineTo(-6, -154); c.closePath(); c.fill();
    c.fillStyle = '#e9e2d4'; circ(c, 0, -118, 17); c.fill(); c.fillStyle = '#fffaf0'; circ(c, 0, -118, 14); c.fill();
    c.fillStyle = '#3a3f4b'; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; circ(c, Math.sin(a) * 11, -118 - Math.cos(a) * 11, i % 3 ? .9 : 1.6); c.fill(); }
    c.strokeStyle = '#2b2f38'; c.lineCap = 'round'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -118); c.lineTo(-6, -122); c.stroke(); c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -118); c.lineTo(6, -127); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#e5484d'; circ(c, 0, -118, 1.6); c.fill();
    c.fillStyle = '#9fc6dc'; c.fillRect(-8, -90, 16, 24); c.strokeStyle = '#e9e2d4'; c.lineWidth = 2; c.strokeRect(-8, -90, 16, 24);
  },
  noticeBoard(c) {
    c.fillStyle = 'rgba(30,30,30,.18)'; ell(c, 0, 2, 44, 5); c.fill();
    c.fillStyle = '#6b4a2e'; c.fillRect(-40, -70, 6, 70); c.fillRect(34, -70, 6, 70);
    c.fillStyle = '#8a5a3a'; rr(c, -46, -84, 92, 58, 4); c.fill(); c.fillStyle = '#c99a5f'; c.fillRect(-41, -79, 82, 48);
    const P = [[-38, -76, 20, 24, '#fff4b0', -.08], [-14, -78, 22, 18, '#ffffff', .06], [12, -77, 24, 26, '#ffd1dc', -.05], [-34, -50, 24, 17, '#cfe6f5', .05], [-6, -56, 18, 22, '#dff6e4', -.06], [16, -48, 22, 16, '#fff', .04]];
    for (const [x, y, pw, ph, col, rot] of P) { c.save(); c.translate(x + pw / 2, y + ph / 2); c.rotate(rot); c.fillStyle = col; c.fillRect(-pw / 2, -ph / 2, pw, ph); c.fillStyle = 'rgba(80,90,110,.45)'; c.fillRect(-pw / 2 + 3, -ph / 2 + 4, pw - 6, 2.4); c.fillRect(-pw / 2 + 3, -ph / 2 + 9, pw - 9, 1.6); c.fillStyle = '#e5484d'; circ(c, 0, -ph / 2 + 1.5, 1.6); c.fill(); c.restore(); }
    c.fillStyle = '#5b3a24'; c.fillRect(-48, -88, 96, 6);
  },
  clubBooth(c, o) {
    const col = o.col || '#3f8ee0';
    c.fillStyle = 'rgba(30,30,30,.18)'; ell(c, 0, 3, 62, 7); c.fill();
    c.fillStyle = '#9aa7b5'; for (const x of [-54, 52]) c.fillRect(x, -96, 3, 96);
    c.fillStyle = col; c.beginPath(); c.moveTo(-62, -92); c.lineTo(62, -92); c.lineTo(56, -108); c.lineTo(-56, -108); c.closePath(); c.fill();
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : col; c.beginPath(); c.moveTo(-62 + i * 15.5, -92); c.lineTo(-46.5 + i * 15.5, -92); c.lineTo(-54 + i * 15.5, -84); c.closePath(); c.fill(); }
    c.fillStyle = '#fff'; c.fillRect(-50, -34, 100, 30); c.fillStyle = col; c.fillRect(-50, -34, 100, 6); c.fillStyle = shade(col, -.25); c.fillRect(-50, -6, 100, 4);
    c.fillStyle = '#5d6b7a'; c.fillRect(-46, -2, 4, 4); c.fillRect(42, -2, 4, 4);
    // biểu tượng câu lạc bộ trên bảng
    c.fillStyle = '#fff'; circ(c, 0, -62, 18); c.fill(); c.strokeStyle = col; c.lineWidth = 3; circ(c, 0, -62, 18); c.stroke();
    if (o.club === 'music') { c.fillStyle = '#2b2f38'; c.fillRect(2, -74, 3, 18); c.fillRect(2, -74, 10, 3); ell(c, -1, -55, 5, 4); c.fill(); }
    else if (o.club === 'photo') { c.fillStyle = '#2b2f38'; rr(c, -11, -70, 22, 15, 3); c.fill(); c.fillStyle = '#9fd3f0'; circ(c, 0, -62, 5); c.fill(); c.fillStyle = '#2b2f38'; c.fillRect(-6, -73, 7, 4); }
    else { soccerBall(c, 0, -62, 11); }
    // đồ trên bàn
    for (let i = 0; i < 4; i++) { c.fillStyle = ['#ffd24a', '#ff9ac1', '#9fd3f0', '#fff'][i]; c.fillRect(-40 + i * 22, -40, 14, 6); }
  },
  uniGate(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 4, 96, 9); c.fill();
    for (const x of [-70, 70]) {
      c.fillStyle = '#8a8f98'; c.fillRect(x - 14, -148, 28, 148); c.fillStyle = '#9aa0a8'; c.fillRect(x - 14, -148, 8, 148);
      c.strokeStyle = 'rgba(40,40,50,.25)'; c.lineWidth = 1; for (let y = -140; y < 0; y += 14) { c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x + 14, y); c.stroke(); }
      c.fillStyle = '#6b7079'; c.fillRect(x - 18, -8, 36, 8); c.fillRect(x - 18, -156, 36, 10);
      c.fillStyle = '#ffd24a'; circ(c, x, -164, 5); c.fill(); c.fillStyle = '#2b2f38'; c.fillRect(x - 2, -160, 4, 6);
    }
    c.fillStyle = '#5d6370'; rr(c, -96, -150, 192, 20, 4); c.fill();
    koSign(c, 0, -140, 86, 26, '#2f5d9e', '#fff', '정문', 18);
  },
  squirrel(c, t, moving) {
    const b = moving ? Math.abs(Math.sin(t * 14)) * 3 : 0, flick = Math.sin(t * (moving ? 10 : 3)) * .15;
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 1, 10, 3); c.fill();
    c.save(); c.translate(-7, -8 - b); c.rotate(-.3 + flick);
    c.fillStyle = '#b8743a'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-14, -6, -10, -22); c.quadraticCurveTo(-4, -30, 4, -22); c.quadraticCurveTo(0, -12, 4, -2); c.closePath(); c.fill();
    c.fillStyle = '#d99a5a'; c.beginPath(); c.moveTo(-2, -4); c.quadraticCurveTo(-10, -10, -7, -20); c.quadraticCurveTo(-3, -25, 1, -20); c.closePath(); c.fill();
    c.restore();
    c.fillStyle = '#b8743a'; ell(c, 1, -7 - b, 7, 6); c.fill();
    c.fillStyle = '#f2dcc0'; ell(c, 4, -6 - b, 3.5, 4); c.fill();
    c.fillStyle = '#3a2418'; c.fillRect(-4, -11 - b, 7, 1.4); c.fillRect(-4, -8 - b, 6, 1.2);
    c.fillStyle = '#b8743a'; circ(c, 7, -14 - b, 5); c.fill();
    c.beginPath(); c.moveTo(4, -17 - b); c.lineTo(5, -23 - b); c.lineTo(8, -18 - b); c.closePath(); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 9, -15 - b, 1.3); c.fill(); c.fillStyle = '#fff'; circ(c, 9.4, -15.5 - b, .45); c.fill();
    c.fillStyle = '#3a2418'; circ(c, 11.6, -13 - b, .9); c.fill();
    c.fillStyle = '#c98a3f'; ell(c, 8, -6 - b, 2.4, 2); c.fill();
    c.fillStyle = '#8a5a2a'; for (const x of [-3, 4]) { ell(c, x, -1, 2.4, 1.4); c.fill(); }
  }
});
