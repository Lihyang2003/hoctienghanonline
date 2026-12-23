// Hình vẽ cho Vùng 15 (Thành phố sân bay Incheon): anh Jang ở Cục xuất nhập cảnh, bác sĩ Lim áo blouse trắng, chị Sohee mặc áo tình nguyện, chị Minji nhân viên hãng bay; hành khách kéo vali; cục xuất nhập cảnh, bệnh viện đa khoa có phòng cấp cứu, trung tâm đa văn hoá, lối xuống tàu sân bay, nhà ga sân bay, tháp điều khiển, máy bay, xe buýt limousine, taxi nước trên kênh, hải cẩu đốm
Object.assign(LOOK, {
  jangofc: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#2f3a55', bot: '#2b2f38', tie: '#3f6fb5', badge: true, folder: '#3f8ee0' },
  drlim: { skin: '#f3cbb0', hair: '#2b2128', style: 'short', top: '#ffffff', bot: '#5a6a8a', steth: true, glasses: true },
  soheevol: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#ffffff', bot: '#3a3f4b', vest: '#ff9f43', lanyard: '#2bb35a' },
  minjiair: { skin: '#f9d8c2', hair: '#2b2128', style: 'bun', top: '#3f6fb0', bot: '#2f3a55', lanyard: '#ffd24a', badge: true },
  kwonjang: { skin: '#ecc3a3', hair: '#9a948e', style: 'short', top: '#5a6a7a', bot: '#2b2f38', tie: '#d9483b', glasses: true },
  ic1: { skin: '#f8d5bd', hair: '#2b2128', style: 'long', top: '#ff9f43', bot: '#3a3f4b', suitcase: '#e5484d' },
  ic2: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#5ad1c8', bot: '#2f3a55', pack: '#3f8ee0', suitcase: '#3d4652' },
  ic3: { skin: '#f9d8c2', hair: '#4a2f2a', style: 'bob', top: '#b38cf0', bot: '#3a3f4b', suitcase: '#ffd24a', phone: true },
  ic4: { skin: '#eec5a8', hair: '#231c1c', style: 'short', top: '#2b2f38', bot: '#2b2f38', captHat: true, tie: '#ffd24a', suitcase: '#2b2f38' },
  ic5: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#f2b3c6', bot: '#5a6a8a', suitcase: '#2bb35a' }
});

// vali kéo có bánh xe
function icSuitcase(c, x, y, col, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, 0, 1, 9, 2.4); c.fill();
  c.fillStyle = shade(col, -.25); rr(c, -7, -19, 14, 18, 3); c.fill();
  c.fillStyle = col; rr(c, -7, -20, 13, 18, 3); c.fill();
  c.strokeStyle = shade(col, -.3); c.lineWidth = 1; for (const xx of [-3, 1]) { c.beginPath(); c.moveTo(xx, -18); c.lineTo(xx, -4); c.stroke(); }
  c.fillStyle = '#2b2f38'; circ(c, -5, 0, 1.6); c.fill(); circ(c, 4, 0, 1.6); c.fill();
  c.restore();
}
// máy bay nhìn ngang, mũi quay phải
function icPlane(c, x, y, s, flip = 1) {
  c.save(); c.translate(x, y); c.scale(s * flip, s);
  c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(-14, -14); c.lineTo(30, -14); c.lineTo(4, 22); c.lineTo(-10, 22); c.closePath(); c.fill();
  c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(-118, -26); c.quadraticCurveTo(-120, -36, -108, -36); c.lineTo(96, -36); c.quadraticCurveTo(128, -34, 132, -20); c.quadraticCurveTo(128, -6, 100, -4); c.lineTo(-104, -4); c.quadraticCurveTo(-118, -8, -118, -26); c.closePath(); c.fill();
  c.fillStyle = '#3f6fb0'; c.beginPath(); c.moveTo(-104, -36); c.lineTo(-84, -36); c.lineTo(-104, -80); c.lineTo(-124, -80); c.closePath(); c.fill();
  c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-108, -66); c.lineTo(-114, -78); c.lineTo(-106, -78); c.closePath(); c.fill();
  c.fillStyle = '#3f6fb0'; c.fillRect(-104, -16, 210, 4);
  c.fillStyle = '#5a7fa6'; for (let xx = -86; xx < 84; xx += 9) { rr(c, xx, -28, 5, 6, 2); c.fill(); }
  c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(112, -30); c.lineTo(124, -28); c.lineTo(126, -22); c.lineTo(112, -24); c.closePath(); c.fill();
  c.fillStyle = '#dfe3e8'; c.beginPath(); c.moveTo(-20, -12); c.lineTo(28, -12); c.lineTo(-6, 10); c.lineTo(-24, 10); c.closePath(); c.fill();
  c.fillStyle = '#9aa7b5'; rr(c, -6, -4, 30, 12, 6); c.fill(); c.fillStyle = '#5d6b7a'; ell(c, 24, 2, 2, 5); c.fill();
  c.restore();
}
// taxi nước trên kênh
function icWaterTaxi(c, x, y, s, flip = 1, t = 0) {
  c.save(); c.translate(x, y + Math.sin(t * 2) * 1); c.scale(s * flip, s);
  c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -40, 2, 14, 3); c.fill();
  c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-36, -12); c.lineTo(36, -12); c.lineTo(26, 0); c.lineTo(-30, 0); c.closePath(); c.fill();
  c.fillStyle = '#2b2f38'; c.fillRect(-32, -7, 62, 3);
  c.fillStyle = '#f4f6f8'; rr(c, -22, -30, 38, 18, 4); c.fill(); c.fillStyle = '#9fd0ea'; for (let xx = -18; xx < 12; xx += 10) c.fillRect(xx, -26, 7, 8);
  c.fillStyle = '#e5484d'; rr(c, -24, -33, 42, 5, 2); c.fill();
  c.restore();
}

// đồ cầm tay: vali kéo đứng bên phải
const _chibiBase12 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase12(c, L, dir, t, walk);
  if (!L.suitcase) return;
  const by = walk ? -Math.abs(Math.sin(t * 10)) * 1.6 : -Math.sin(t * 2.2) * .5;
  c.save(); if (dir === 'left') c.scale(-1, 1);
  const cx = walk ? 20 : 17;
  c.strokeStyle = '#5d6b7a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(11, by - 21); c.lineTo(cx - 2, -20); c.moveTo(13, by - 22); c.lineTo(cx + 1, -20); c.stroke();
  icSuitcase(c, cx, 0, L.suitcase, .8);
  c.fillStyle = L.skin; circ(c, 11, by - 21, 2.3); c.fill();
  c.restore();
};

// ───── biểu tượng (120×120) ─────
Object.assign(ICONS, {
  visa(c) {
    shadow(c, 40);
    c.fillStyle = '#2f3a55'; rr(c, 22, 14, 66, 90, 6); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 55, 50, 14); c.fill(); c.fillStyle = '#2f3a55'; circ(c, 55, 50, 8); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(36, 78, 38, 4); c.fillRect(42, 86, 26, 3);
    c.save(); c.translate(78, 80); c.rotate(-.22); c.fillStyle = '#fff'; rr(c, -24, -15, 48, 30, 5); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 3.4; rr(c, -21, -12, 42, 24, 4); c.stroke(); c.fillStyle = '#e5484d'; c.font = `bold 14px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('VISA', 0, 1); c.restore();
  },
  extend(c) {
    shadow(c, 44);
    c.fillStyle = '#fff'; rr(c, 14, 30, 72, 64, 6); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(14, 30, 72, 14); c.fillStyle = '#c9ced6'; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) c.fillRect(20 + j * 16, 52 + i * 13, 10, 8);
    c.fillStyle = '#2bb35a'; c.fillRect(70, 62, 26, 10); c.beginPath(); c.moveTo(94, 54); c.lineTo(110, 67); c.lineTo(94, 80); c.closePath(); c.fill();
  },
  arc(c) {
    shadow(c, 46);
    c.fillStyle = '#e8eef3'; rr(c, 10, 30, 100, 64, 8); c.fill(); c.fillStyle = '#3f6fb0'; rr(c, 10, 30, 100, 16, 8); c.fill(); c.fillRect(10, 38, 100, 8);
    c.fillStyle = '#f3cbb0'; rr(c, 18, 52, 30, 34, 4); c.fill(); c.fillStyle = '#2b2128'; ell(c, 33, 60, 11, 7); c.fill(); c.fillStyle = '#5d6b7a'; ell(c, 33, 86, 13, 9); c.fill();
    c.fillStyle = '#9aa7b5'; for (const y of [56, 66, 76]) c.fillRect(56, y, 44, 5);
  },
  documents(c) {
    shadow(c, 40);
    for (const [x, y, r] of [[30, 26, -.12], [40, 22, .06]]) { c.save(); c.translate(x + 30, y + 40); c.rotate(r); c.fillStyle = r < 0 ? '#e8eef3' : '#fff'; c.fillRect(-30, -40, 60, 80); c.fillStyle = '#c9ced6'; for (let k = 0; k < 6; k++) c.fillRect(-22, -28 + k * 11, 44 - (k % 2) * 12, 4); c.restore(); }
    c.fillStyle = '#9aa7b5'; c.fillRect(64, 14, 8, 18); c.fillStyle = '#5d6b7a'; c.fillRect(62, 12, 12, 6);
  },
  appform(c) {
    shadow(c, 38);
    c.fillStyle = '#fff'; c.fillRect(28, 12, 64, 92); c.fillStyle = '#3f6fb0'; c.fillRect(28, 12, 64, 14);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; for (let k = 0; k < 5; k++) { c.strokeRect(36, 34 + k * 13, 8, 8); c.beginPath(); c.moveTo(50, 38 + k * 13); c.lineTo(84, 38 + k * 13); c.stroke(); }
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(37, 38); c.lineTo(40, 41); c.lineTo(45, 34); c.stroke();
  },
  fillform(c) {
    shadow(c, 40);
    c.fillStyle = '#fff'; c.fillRect(18, 20, 64, 84); c.fillStyle = '#c9ced6'; for (let k = 0; k < 5; k++) c.fillRect(26, 32 + k * 12, 48, 4);
    c.save(); c.translate(82, 64); c.rotate(.6); c.fillStyle = '#3f6fb0'; c.fillRect(-5, -40, 10, 56); c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(-5, 16); c.lineTo(5, 16); c.lineTo(0, 26); c.closePath(); c.fill(); c.fillStyle = '#2b2f38'; c.fillRect(-5, -44, 10, 6); c.restore();
    c.strokeStyle = '#2b2f38'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(28, 92); c.quadraticCurveTo(40, 80, 48, 92); c.quadraticCurveTo(56, 100, 64, 88); c.stroke();
  },
  expire(c) {
    shadow(c, 40);
    c.fillStyle = '#fff'; rr(c, 18, 22, 70, 70, 8); c.fill(); c.fillStyle = '#e5484d'; rr(c, 18, 22, 70, 18, 8); c.fill(); c.fillRect(18, 32, 70, 8);
    c.fillStyle = '#2b2f38'; c.font = `bold 30px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('31', 53, 68);
    c.fillStyle = '#ffd24a'; circ(c, 88, 88, 20); c.fill(); c.fillStyle = '#fff'; circ(c, 88, 88, 15); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.beginPath(); c.moveTo(88, 88); c.lineTo(88, 78); c.moveTo(88, 88); c.lineTo(96, 92); c.stroke();
  },
  period(c) {
    shadow(c, 46);
    c.fillStyle = '#fff'; rr(c, 10, 30, 100, 56, 6); c.fill(); c.fillStyle = '#c9ced6'; for (let i = 0; i < 2; i++) for (let j = 0; j < 7; j++) c.fillRect(16 + j * 13, 40 + i * 20, 10, 14);
    c.fillStyle = 'rgba(63,142,224,.55)'; c.fillRect(29, 40, 62, 14); c.fillRect(16, 60, 50, 14);
    c.strokeStyle = '#3f6fb0'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, 100); c.lineTo(100, 100); c.moveTo(20, 94); c.lineTo(20, 106); c.moveTo(100, 94); c.lineTo(100, 106); c.stroke();
  },
  queueticket(c) {
    shadow(c, 34);
    c.fillStyle = '#9aa7b5'; rr(c, 30, 14, 60, 40, 6); c.fill(); c.fillStyle = '#2b2f38'; c.fillRect(38, 46, 44, 6);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(40, 50); c.lineTo(80, 50); c.lineTo(80, 100); for (let x = 80; x > 40; x -= 8) c.lineTo(x - 4, 96), c.lineTo(x - 8, 100); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.font = `bold 24px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('27', 60, 72);
  },
  bighospital(c) {
    shadow(c, 50);
    c.fillStyle = '#f4f6f8'; c.fillRect(16, 30, 88, 74); c.fillStyle = '#e8eef3'; c.fillRect(38, 14, 44, 20);
    c.fillStyle = '#9fd0ea'; for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) c.fillRect(22 + j * 16, 40 + i * 16, 10, 10);
    c.fillStyle = '#e5484d'; c.fillRect(56, 16, 8, 16); c.fillRect(52, 20, 16, 8);
    c.fillStyle = '#5a7fa6'; c.fillRect(50, 86, 20, 18);
  },
  reception(c) {
    shadow(c, 48);
    c.fillStyle = '#f3cbb0'; circ(c, 60, 38, 13); c.fill(); c.fillStyle = '#2b2128'; ell(c, 60, 30, 13, 7); c.fill(); c.fillStyle = '#5ad1c8'; ell(c, 60, 66, 18, 14); c.fill();
    c.fillStyle = '#c9a77a'; c.fillRect(10, 66, 100, 36); c.fillStyle = '#a8784e'; c.fillRect(10, 62, 100, 8);
    c.fillStyle = '#fff'; rr(c, 36, 76, 48, 18, 3); c.fill(); c.fillStyle = '#3f6fb0'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('접수', 60, 85);
  },
  checkup(c) {
    shadow(c, 40);
    c.strokeStyle = '#3d4652'; c.lineWidth = 5; c.beginPath(); c.moveTo(36, 18); c.quadraticCurveTo(30, 66, 60, 70); c.quadraticCurveTo(90, 66, 84, 18); c.stroke();
    c.beginPath(); c.moveTo(60, 70); c.quadraticCurveTo(60, 96, 82, 96); c.stroke();
    c.fillStyle = '#9aa7b5'; circ(c, 88, 94, 12); c.fill(); c.fillStyle = '#c9ced6'; circ(c, 88, 94, 7); c.fill();
    c.fillStyle = '#3d4652'; circ(c, 36, 16, 4); c.fill(); circ(c, 84, 16, 4); c.fill();
  },
  pain(c) {
    shadow(c, 36);
    c.fillStyle = '#f3cbb0'; circ(c, 60, 58, 34); c.fill();
    c.strokeStyle = '#2b2f38'; c.lineWidth = 3; c.beginPath(); c.moveTo(42, 48); c.lineTo(52, 54); c.lineTo(42, 58); c.moveTo(78, 48); c.lineTo(68, 54); c.lineTo(78, 58); c.stroke();
    c.beginPath(); c.moveTo(46, 78); c.quadraticCurveTo(60, 68, 74, 78); c.stroke();
    c.fillStyle = '#5ab0e8'; c.beginPath(); c.moveTo(92, 30); c.quadraticCurveTo(100, 44, 92, 48); c.quadraticCurveTo(84, 44, 92, 30); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; for (const [x, y] of [[22, 30], [30, 22], [16, 42]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x - 8, y - 6); c.stroke(); }
  },
  medtest(c) {
    shadow(c, 36);
    for (const [x, col] of [[36, '#e5484d'], [58, '#ffd24a'], [80, '#5ab0e8']]) { c.fillStyle = 'rgba(230,240,245,.9)'; rr(c, x - 8, 26, 16, 70, 8); c.fill(); c.fillStyle = col; rr(c, x - 7, 60, 14, 35, 7); c.fill(); c.fillStyle = '#5d6b7a'; c.fillRect(x - 9, 22, 18, 8); }
    c.fillStyle = '#a8784e'; c.fillRect(20, 76, 80, 8);
  },
  result(c) {
    shadow(c, 38);
    c.fillStyle = '#fff'; c.fillRect(24, 14, 66, 90); c.fillStyle = '#c9ced6'; for (let k = 0; k < 4; k++) c.fillRect(32, 26 + k * 10, 48, 4);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 3; c.beginPath(); c.moveTo(32, 90); c.lineTo(44, 76); c.lineTo(54, 84); c.lineTo(66, 66); c.lineTo(80, 72); c.stroke();
    c.fillStyle = '#2bb35a'; circ(c, 88, 92, 16); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(80, 92); c.lineTo(86, 98); c.lineTo(96, 86); c.stroke();
  },
  hospitalbed(c) {
    shadow(c, 50);
    c.fillStyle = '#9aa7b5'; c.fillRect(14, 50, 6, 50); c.fillRect(100, 62, 6, 38);
    c.fillStyle = '#e8eef3'; c.fillRect(14, 66, 92, 16); c.fillStyle = '#5ab0e8'; c.fillRect(42, 58, 64, 12);
    c.fillStyle = '#fff'; rr(c, 20, 54, 24, 14, 6); c.fill(); c.fillStyle = '#f3cbb0'; circ(c, 32, 52, 8); c.fill(); c.fillStyle = '#2b2128'; ell(c, 30, 46, 8, 4); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; c.beginPath(); c.moveTo(96, 22); c.lineTo(96, 60); c.stroke(); c.fillStyle = 'rgba(150,210,240,.9)'; rr(c, 88, 14, 16, 20, 4); c.fill();
  },
  surgery(c) {
    shadow(c, 40);
    c.fillStyle = '#5ad1c8'; ell(c, 60, 70, 34, 30); c.fill(); c.fillStyle = '#f3cbb0'; circ(c, 60, 40, 18); c.fill();
    c.fillStyle = '#5ad1c8'; c.beginPath(); c.arc(60, 36, 19, Math.PI, 0); c.fill(); c.fillStyle = '#e8f6f5'; rr(c, 46, 42, 28, 14, 5); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, 53, 38, 2); c.fill(); circ(c, 67, 38, 2); c.fill();
    c.fillStyle = '#c9ced6'; c.save(); c.translate(92, 82); c.rotate(-.8); c.fillRect(-2, -18, 4, 24); c.fillStyle = '#9aa7b5'; c.beginPath(); c.moveTo(-2, -18); c.lineTo(2, -18); c.lineTo(0, -28); c.closePath(); c.fill(); c.restore();
  },
  insurance(c) {
    shadow(c, 40);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(60, 12); c.lineTo(98, 26); c.quadraticCurveTo(98, 80, 60, 104); c.quadraticCurveTo(22, 80, 22, 26); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.fillRect(54, 36, 12, 40); c.fillRect(40, 50, 40, 12);
  },
  volunteering(c) {
    shadow(c, 44);
    c.fillStyle = '#f3cbb0'; c.save(); c.translate(42, 62); c.rotate(.5); rr(c, -10, -26, 20, 50, 9); c.fill(); c.restore(); c.save(); c.translate(78, 62); c.rotate(-.5); rr(c, -10, -26, 20, 50, 9); c.fill(); c.restore();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 50); c.bezierCurveTo(44, 30, 26, 46, 60, 74); c.bezierCurveTo(94, 46, 76, 30, 60, 50); c.fill();
  },
  helper(c) {
    shadow(c, 34);
    c.fillStyle = '#f3cbb0'; circ(c, 60, 30, 16); c.fill(); c.fillStyle = '#3a2420'; ell(c, 60, 20, 16, 8); c.fill();
    c.fillStyle = '#ff9f43'; rr(c, 36, 46, 48, 52, 12); c.fill(); c.fillStyle = '#fff'; c.fillRect(40, 66, 40, 6);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 84); c.bezierCurveTo(52, 76, 46, 84, 60, 92); c.bezierCurveTo(74, 84, 68, 76, 60, 84); c.fill();
  },
  multicultural(c) {
    shadow(c, 46);
    for (const [x, sk, hair, top] of [[28, '#f6d0b5', '#2b2128', '#e5484d'], [60, '#c99a78', '#231c1c', '#ffd24a'], [92, '#f3cbb0', '#7a5236', '#3f8ee0']]) { c.fillStyle = top; rr(c, x - 15, 62, 30, 40, 10); c.fill(); c.fillStyle = sk; circ(c, x, 48, 13); c.fill(); c.fillStyle = hair; ell(c, x, 40, 13, 7); c.fill(); }
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 18); c.bezierCurveTo(54, 10, 46, 18, 60, 28); c.bezierCurveTo(74, 18, 66, 10, 60, 18); c.fill();
  },
  interpret(c) {
    shadow(c, 46);
    c.fillStyle = '#3f8ee0'; rr(c, 10, 16, 56, 38, 10); c.fill(); c.beginPath(); c.moveTo(22, 52); c.lineTo(20, 66); c.lineTo(34, 52); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 54, 52, 56, 38, 10); c.fill(); c.beginPath(); c.moveTo(98, 88); c.lineTo(100, 102); c.lineTo(86, 88); c.fill();
    c.fillStyle = '#fff'; c.font = `20px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('가', 38, 36); c.font = `bold 18px sans-serif`; c.fillText('Aa', 82, 72);
    c.fillStyle = '#ffd24a'; c.font = `bold 14px sans-serif`; c.fillText('★', 82, 60);
  },
  join(c) {
    shadow(c, 46);
    for (const [x, col] of [[24, '#3f8ee0'], [48, '#2bb35a'], [72, '#ffd24a'], [96, '#e5484d']]) { c.fillStyle = '#f3cbb0'; c.save(); c.translate(x, 60); c.rotate((x - 60) / 120); rr(c, -7, -40, 14, 38, 7); c.fill(); c.restore(); c.fillStyle = col; rr(c, x - 10, 64, 20, 40, 8); c.fill(); }
  },
  fulfil(c) {
    shadow(c, 40);
    star(c, 60, 56, 40, 18, '#ffd24a');
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 58); c.bezierCurveTo(52, 48, 42, 56, 60, 72); c.bezierCurveTo(78, 56, 68, 48, 60, 58); c.fill();
    c.fillStyle = '#fff'; for (const [x, y] of [[20, 24], [100, 26], [96, 96]]) { star(c, x, y, 7, 3, '#fff'); }
  },
  helpout(c) {
    shadow(c, 46);
    c.fillStyle = '#f3cbb0'; c.save(); c.translate(40, 70); c.rotate(-.4); rr(c, -26, -10, 52, 20, 10); c.fill(); c.restore();
    c.fillStyle = '#c99a78'; c.save(); c.translate(80, 52); c.rotate(-.4); rr(c, -26, -10, 52, 20, 10); c.fill(); c.restore();
    c.fillStyle = '#ffd24a'; star(c, 60, 28, 12, 5, '#ffd24a');
  },
  donate(c) {
    shadow(c, 42);
    c.fillStyle = '#c9a77a'; c.fillRect(22, 54, 76, 50); c.fillStyle = '#a8784e'; c.fillRect(22, 54, 76, 10);
    c.fillStyle = '#fff'; rr(c, 44, 72, 32, 20, 4); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 80); c.bezierCurveTo(55, 74, 50, 80, 60, 88); c.bezierCurveTo(70, 80, 65, 74, 60, 80); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(42, 16); c.lineTo(54, 12); c.lineTo(66, 12); c.lineTo(78, 16); c.lineTo(84, 30); c.lineTo(74, 32); c.lineTo(74, 56); c.lineTo(46, 56); c.lineTo(46, 32); c.lineTo(36, 30); c.closePath(); c.fill();
  },
  newcomer(c) {
    shadow(c, 44);
    c.fillStyle = '#e8eef3'; circ(c, 60, 58, 40); c.fill(); c.fillStyle = '#9fd0ea'; circ(c, 60, 58, 34); c.fill();
    c.fillStyle = '#7fc36a'; c.beginPath(); c.moveTo(36, 44); c.quadraticCurveTo(50, 32, 60, 46); c.quadraticCurveTo(52, 60, 40, 58); c.closePath(); c.fill(); c.beginPath(); c.moveTo(66, 66); c.quadraticCurveTo(84, 60, 86, 74); c.quadraticCurveTo(76, 88, 66, 82); c.closePath(); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(44, 52); c.quadraticCurveTo(60, 26, 78, 70); c.stroke(); c.setLineDash([]);
    icSuitcase(c, 96, 104, '#ffd24a', 1.3);
  },
  departure(c) {
    shadow(c, 46);
    c.fillStyle = '#3f6fb0'; rr(c, 10, 74, 100, 28, 6); c.fill(); c.fillStyle = '#fff'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('출국', 60, 89);
    c.save(); c.translate(60, 44); c.rotate(-.45); c.fillStyle = '#f4f6f8'; ell(c, 0, 0, 34, 7); c.fill(); c.fillStyle = '#3f6fb0'; c.beginPath(); c.moveTo(-6, 0); c.lineTo(10, 0); c.lineTo(-4, 24); c.lineTo(-12, 24); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-6, 0); c.lineTo(10, 0); c.lineTo(-4, -24); c.lineTo(-12, -24); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-34, 0); c.lineTo(-26, 0); c.lineTo(-34, -12); c.closePath(); c.fill(); c.restore();
  },
  boardingpass(c) {
    shadow(c, 48);
    c.save(); c.translate(60, 60); c.rotate(-.12);
    c.fillStyle = '#fff'; rr(c, -50, -28, 100, 56, 6); c.fill(); c.fillStyle = '#3f6fb0'; rr(c, -50, -28, 100, 16, 6); c.fill(); c.fillRect(-50, -18, 100, 6);
    c.strokeStyle = '#c9ced6'; c.setLineDash([3, 3]); c.lineWidth = 1.6; c.beginPath(); c.moveTo(22, -12); c.lineTo(22, 28); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#2b2f38'; c.font = `bold 12px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ICN → HAN', -14, 2);
    c.fillStyle = '#c9ced6'; c.fillRect(-42, 14, 54, 4); for (let k = 0; k < 6; k++) c.fillRect(28 + k * 3, 0, 1.6, 20);
    c.restore();
  },
  checkbag(c) {
    shadow(c, 46);
    c.fillStyle = '#5d6b7a'; c.fillRect(8, 86, 104, 14); c.fillStyle = '#2b2f38'; for (let x = 12; x < 112; x += 12) c.fillRect(x, 90, 6, 6);
    icSuitcase(c, 46, 86, '#e5484d', 2.6);
    c.fillStyle = '#ffd24a'; rr(c, 66, 46, 22, 14, 3); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.beginPath(); c.moveTo(58, 44); c.lineTo(66, 52); c.stroke();
  },
  weight(c) {
    shadow(c, 42);
    c.fillStyle = '#9aa7b5'; rr(c, 18, 70, 84, 32, 6); c.fill(); c.fillStyle = '#2b2f38'; rr(c, 40, 78, 40, 16, 3); c.fill();
    c.fillStyle = '#5ad1c8'; c.font = `bold 13px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('23kg', 60, 86);
    icSuitcase(c, 60, 70, '#3f8ee0', 2.4);
  },
  security(c) {
    shadow(c, 48);
    c.fillStyle = '#9aa7b5'; c.fillRect(22, 18, 12, 84); c.fillRect(86, 18, 12, 84); c.fillRect(22, 14, 76, 14);
    c.fillStyle = '#2bb35a'; circ(c, 60, 21, 4); c.fill();
    c.fillStyle = '#f3cbb0'; circ(c, 60, 46, 11); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, 48, 58, 24, 36, 8); c.fill();
    c.strokeStyle = 'rgba(229,72,77,.7)'; c.lineWidth = 2; for (let y = 36; y < 100; y += 10) { c.beginPath(); c.moveTo(36, y); c.lineTo(84, y); c.stroke(); }
  },
  dutyfree(c) {
    shadow(c, 40);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(26, 38); c.lineTo(94, 38); c.lineTo(88, 104); c.lineTo(32, 104); c.closePath(); c.fill();
    c.strokeStyle = '#2b2f38'; c.lineWidth = 4; c.beginPath(); c.moveTo(44, 46); c.quadraticCurveTo(44, 16, 60, 16); c.quadraticCurveTo(76, 16, 76, 46); c.stroke();
    c.fillStyle = '#fff'; rr(c, 34, 60, 52, 22, 4); c.fill(); c.fillStyle = '#e5484d'; c.font = `bold 12px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TAX 0%', 60, 71);
  },
  boardgate(c) {
    shadow(c, 46);
    c.fillStyle = '#2b2f38'; rr(c, 14, 14, 92, 44, 6); c.fill(); c.fillStyle = '#ffd24a'; c.font = `bold 30px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('23', 60, 37);
    c.fillStyle = '#9fd0ea'; c.fillRect(22, 64, 76, 40); c.fillStyle = '#5a7fa6'; c.fillRect(58, 64, 4, 40);
    icPlane(c, 60, 98, .26);
  },
  delay(c) {
    shadow(c, 40);
    c.fillStyle = '#fff'; circ(c, 52, 56, 38); c.fill(); c.strokeStyle = '#2b2f38'; c.lineWidth = 4; c.beginPath(); c.arc(52, 56, 38, 0, TAU); c.stroke();
    c.lineWidth = 5; c.beginPath(); c.moveTo(52, 56); c.lineTo(52, 30); c.moveTo(52, 56); c.lineTo(72, 64); c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 92, 88, 18); c.fill(); c.fillStyle = '#fff'; c.fillRect(89, 76, 6, 15); c.fillRect(89, 95, 6, 5);
  },
  layover(c) {
    shadow(c, 46);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(18, 90); c.quadraticCurveTo(40, 40, 60, 66); c.quadraticCurveTo(80, 92, 102, 30); c.stroke(); c.setLineDash([]);
    for (const [x, y, col] of [[18, 90, '#3f8ee0'], [60, 66, '#ffd24a'], [102, 30, '#e5484d']]) { c.fillStyle = col; circ(c, x, y, 9); c.fill(); c.fillStyle = '#fff'; circ(c, x, y, 3.6); c.fill(); }
    c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(102, 30); c.lineTo(92, 26); c.lineTo(98, 38); c.closePath(); c.fill();
  }
});

// ───── vật thể trên bản đồ ─────
Object.assign(ART, {
  immigration(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 6, 4, 154, 13); c.fill();
    c.fillStyle = '#d8dde3'; c.fillRect(-146, -150, 292, 150);
    c.fillStyle = '#c9ced6'; c.fillRect(-146, -150, 292, 12);
    const g = c.createLinearGradient(0, -136, 0, -40); g.addColorStop(0, '#a9d4ec'); g.addColorStop(1, '#6f9fc0');
    c.fillStyle = g; for (let i = 0; i < 3; i++) for (let j = 0; j < 8; j++) c.fillRect(-134 + j * 34, -132 + i * 30, 26, 22);
    c.fillStyle = '#3d4652'; c.fillRect(-150, -46, 300, 8);
    c.fillStyle = '#5a7fa6'; c.fillRect(-40, -38, 80, 38); c.fillStyle = '#9fd0ea'; c.fillRect(-36, -34, 34, 34); c.fillRect(2, -34, 34, 34);
    c.fillStyle = '#2f3a55'; rr(c, -96, -176, 192, 26, 4); c.fill();
    c.fillStyle = '#fff'; c.font = `16px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('인천출입국·외국인청', 0, -163);
    // cột cờ
    for (const [x, col] of [[-126, '#e5484d'], [126, '#3f6fb0']]) { c.fillStyle = '#9aa7b5'; c.fillRect(x - 1.5, -120, 3, 120); c.fillStyle = '#fff'; c.fillRect(x + 1, -120, 26, 17); c.fillStyle = col; circ(c, x + 14, -111.5, 4.6); c.fill(); }
  },
  bigHospital(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 8, 4, 150, 13); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-120, -180, 170, 180); c.fillStyle = '#e8eef3'; c.fillRect(50, -110, 90, 110);
    c.fillStyle = '#9fd0ea'; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) c.fillRect(-110 + j * 32, -168 + i * 26, 22, 16);
    c.fillStyle = '#3f8ee0'; c.fillRect(-120, -36, 170, 6);
    c.fillStyle = '#5a7fa6'; c.fillRect(-60, -30, 56, 30); c.fillStyle = '#9fd0ea'; c.fillRect(-56, -26, 23, 26); c.fillRect(-29, -26, 23, 26);
    c.fillStyle = '#e5484d'; c.fillRect(32, -176, 10, 28); c.fillRect(23, -167, 28, 10);
    c.fillStyle = '#fff'; rr(c, -110, -196, 130, 22, 4); c.fill(); c.fillStyle = '#3f6fb0'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('인천 종합병원', -45, -185);
    // phòng cấp cứu bên phải, xe cứu thương
    c.fillStyle = '#e5484d'; rr(c, 58, -100, 74, 22, 4); c.fill(); c.fillStyle = '#fff'; c.font = `14px ${KFONT}`; c.fillText('응급실', 95, -89);
    c.fillStyle = '#c9ced6'; c.fillRect(60, -70, 70, 6); c.fillStyle = '#5d6b7a'; c.fillRect(72, -64, 46, 64); c.fillStyle = '#9fd0ea'; c.fillRect(76, -60, 18, 60); c.fillRect(96, -60, 18, 60);
    c.fillStyle = '#fff'; rr(c, 100, -38, 52, 34, 5); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(100, -18, 52, 4); c.fillStyle = '#9fd0ea'; c.fillRect(138, -34, 12, 10);
    c.fillStyle = '#e5484d'; c.fillRect(120, -34, 4, 12); c.fillRect(116, -30, 12, 4); c.fillStyle = '#3f8ee0'; c.fillRect(112, -42, 10, 4);
    c.fillStyle = '#2b2f38'; circ(c, 112, -3, 5); c.fill(); circ(c, 142, -3, 5); c.fill();
  },
  multiCenter(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 4, 4, 136, 12); c.fill();
    c.fillStyle = '#fff4dc'; c.fillRect(-128, -128, 256, 128);
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(-138, -124); c.lineTo(0, -154); c.lineTo(138, -124); c.closePath(); c.fill();
    const cols = ['#e5484d', '#ffd24a', '#2bb35a', '#3f8ee0', '#b38cf0'];
    for (let j = 0; j < 6; j++) { c.fillStyle = '#9fd0ea'; c.fillRect(-116 + j * 40, -108, 28, 26); c.fillStyle = cols[j % 5]; c.fillRect(-116 + j * 40, -86, 28, 4); }
    // tranh vẽ của trẻ em trên cửa kính
    c.fillStyle = '#ffd24a'; circ(c, -98, -98, 5); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(30, -92); c.bezierCurveTo(26, -98, 20, -92, 30, -86); c.bezierCurveTo(40, -92, 34, -98, 30, -92); c.fill();
    c.fillStyle = '#a8784e'; c.fillRect(-26, -50, 52, 50); c.fillStyle = '#9fd0ea'; c.fillRect(-22, -46, 20, 46); c.fillRect(2, -46, 20, 46);
    c.fillStyle = '#9fd0ea'; for (const x of [-110, -70, 52, 92]) c.fillRect(x, -60, 28, 30);
    // dây cờ nhiều nước
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 1; c.beginPath(); c.moveTo(-128, -70); c.quadraticCurveTo(0, -56, 128, -70); c.stroke();
    for (let k = 0; k < 16; k++) { const x = -120 + k * 16, y = -69 + Math.sin((k / 15) * Math.PI) * 13 * .54; c.fillStyle = cols[k % 5]; c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x + 5, y); c.lineTo(x, y + 10); c.closePath(); c.fill(); }
    c.fillStyle = '#2bb35a'; rr(c, -112, -170, 224, 22, 5); c.fill(); c.fillStyle = '#fff'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('다문화 가족 지원 센터', 0, -159);
  },
  railEntrance(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 3, 72, 9); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-60, -10, 120, 10); c.fillStyle = '#3d4652'; c.beginPath(); c.moveTo(-50, 0); c.lineTo(50, 0); c.lineTo(36, -40); c.lineTo(-36, -40); c.closePath(); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.2; for (let k = 1; k < 8; k++) { const y = -k * 5; c.beginPath(); c.moveTo(-50 + k * 1.8, y); c.lineTo(50 - k * 1.8, y); c.stroke(); }
    c.fillStyle = 'rgba(170,215,240,.55)'; c.beginPath(); c.moveTo(-66, -74); c.quadraticCurveTo(0, -104, 66, -74); c.lineTo(62, -70); c.quadraticCurveTo(0, -96, -62, -70); c.closePath(); c.fill();
    c.fillStyle = '#9aa7b5'; for (const x of [-60, 58]) c.fillRect(x, -74, 4, 74);
    c.fillStyle = '#1f6fb5'; rr(c, -44, -66, 88, 20, 4); c.fill(); c.fillStyle = '#fff'; c.font = `13px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('공항철도 AREX', 0, -56);
  },
  terminal(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 270, 14); c.fill();
    const g = c.createLinearGradient(0, -130, 0, 0); g.addColorStop(0, '#bfe3f5'); g.addColorStop(1, '#7fb3d4');
    c.fillStyle = g; c.fillRect(-256, -118, 512, 118);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (let x = -256; x <= 256; x += 32) { c.beginPath(); c.moveTo(x, -118); c.lineTo(x, 0); c.stroke(); } for (const y of [-80, -40]) { c.beginPath(); c.moveTo(-256, y); c.lineTo(256, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(-200, -118); c.lineTo(-150, -118); c.lineTo(-230, 0); c.lineTo(-256, 0); c.closePath(); c.fill();
    // mái lượn sóng như cánh
    c.fillStyle = '#e8eef3'; c.beginPath(); c.moveTo(-276, -112); c.quadraticCurveTo(-140, -160, 0, -128); c.quadraticCurveTo(140, -160, 276, -112); c.lineTo(276, -102); c.quadraticCurveTo(140, -148, 0, -116); c.quadraticCurveTo(-140, -148, -276, -102); c.closePath(); c.fill();
    c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(-276, -102); c.quadraticCurveTo(-140, -148, 0, -116); c.quadraticCurveTo(140, -148, 276, -102); c.lineTo(276, -96); c.quadraticCurveTo(140, -140, 0, -110); c.quadraticCurveTo(-140, -140, -276, -96); c.closePath(); c.fill();
    // cửa vào và bảng giờ bay
    c.fillStyle = '#5a7fa6'; for (const x of [-150, 0, 150]) { c.fillRect(x - 30, -40, 60, 40); c.fillStyle = '#a9d4ec'; c.fillRect(x - 27, -37, 26, 37); c.fillRect(x + 1, -37, 26, 37); c.fillStyle = '#5a7fa6'; }
    c.fillStyle = '#2b2f38'; rr(c, -74, -100, 148, 40, 4); c.fill();
    c.fillStyle = '#ffd24a'; c.font = `12px ${KFONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('출발  하노이 13:50', -66, -88); c.fillStyle = '#5ad1c8'; c.fillText('출발  도쿄    14:20', -66, -72);
    c.fillStyle = '#fff'; rr(c, -120, -176, 240, 24, 5); c.fill(); c.fillStyle = '#1f6fb5'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.fillText('인천국제공항 제1여객터미널', 0, -164);
  },
  luggageCarts(c) {
    c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, 4, 2, 36, 5); c.fill();
    for (let k = 0; k < 4; k++) { const x = -24 + k * 10; c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 10, -30); c.lineTo(x - 6, -6); c.lineTo(x + 14, -6); c.moveTo(x - 12, -30); c.lineTo(x - 6, -30); c.stroke(); c.fillStyle = '#5d6b7a'; c.fillRect(x - 6, -14, 20, 8); c.fillStyle = '#2b2f38'; circ(c, x - 4, -2, 2.4); c.fill(); circ(c, x + 12, -2, 2.4); c.fill(); }
  },
  limoStop(c) {
    c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, 0, 2, 34, 5); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-2, -96, 4, 96);
    c.fillStyle = '#1f6fb5'; rr(c, -30, -104, 60, 34, 5); c.fill(); c.fillStyle = '#fff'; c.font = `10px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('공항 리무진', 0, -94); c.fillText('6001 · 6002', 0, -80);
    c.fillStyle = '#ffd24a'; rr(c, -24, -66, 48, 15, 3); c.fill(); c.fillStyle = '#2b2f38'; c.font = `bold 9px sans-serif`; c.fillText('AIRPORT', 0, -58.5);
  },
  limoBus(c) {
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 3, 82, 7); c.fill();
    c.fillStyle = '#f4f6f8'; rr(c, -78, -62, 156, 56, 8); c.fill();
    c.fillStyle = '#1f6fb5'; c.fillRect(-78, -26, 156, 10); c.fillStyle = '#ffd24a'; c.fillRect(-78, -16, 156, 3);
    c.fillStyle = '#3d4652'; for (let x = -70; x < 52; x += 22) { rr(c, x, -54, 18, 18, 3); c.fill(); } c.fillStyle = '#5a7fa6'; rr(c, 58, -54, 18, 30, 3); c.fill();
    c.fillStyle = '#fff'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('공항 리무진', -10, -21);
    c.fillStyle = '#2b2f38'; circ(c, -48, -4, 9); c.fill(); circ(c, 50, -4, 9); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, -48, -4, 4); c.fill(); circ(c, 50, -4, 4); c.fill();
  },
  controlTower(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 3, 34, 7); c.fill();
    c.fillStyle = '#e8eef3'; c.beginPath(); c.moveTo(-22, 0); c.lineTo(22, 0); c.lineTo(12, -140); c.lineTo(-12, -140); c.closePath(); c.fill();
    c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(4, 0); c.lineTo(22, 0); c.lineTo(12, -140); c.lineTo(4, -140); c.closePath(); c.fill();
    c.fillStyle = '#9aa7b5'; c.fillRect(-26, -150, 52, 10);
    c.fillStyle = '#2f4a78'; c.beginPath(); c.moveTo(-30, -150); c.lineTo(30, -150); c.lineTo(36, -176); c.lineTo(-36, -176); c.closePath(); c.fill();
    c.fillStyle = 'rgba(160,220,250,.6)'; for (let k = -3; k <= 2; k++) c.fillRect(k * 11 + 1, -172, 8, 18);
    c.fillStyle = '#e8eef3'; c.fillRect(-34, -184, 68, 8); c.fillStyle = '#9aa7b5'; c.fillRect(-1.5, -200, 3, 16); c.fillStyle = '#e5484d'; circ(c, 0, -200, 3); c.fill();
  },
  airplane(c) { c.fillStyle = 'rgba(30,40,60,.18)'; ell(c, 6, 2, 120, 8); c.fill(); c.fillStyle = '#5d6b7a'; c.fillRect(-82, -6, 4, 8); c.fillRect(-2, -6, 4, 8); c.fillRect(102, -6, 4, 8); icPlane(c, 0, -8, 1.02); c.fillStyle = '#2b2f38'; for (const x of [-80, 0, 104]) { circ(c, x, 2, 3.4); c.fill(); } }
});

// hải cẩu đốm: lạch bạch trườn đi, đứng yên thì ngẩng đầu
Object.assign(ART, {
  seal(c, t, moving) {
    const k = moving ? Math.sin(t * 7) : 0, up = moving ? 0 : Math.max(0, Math.sin(t * .8)) * 4;
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 1, 18, 4); c.fill();
    c.save(); c.scale(1 + k * .05, 1 - k * .05);
    c.fillStyle = '#9aa1a8'; c.beginPath(); c.moveTo(-18, -2); c.quadraticCurveTo(-20, -14, -6, -16); c.quadraticCurveTo(8, -18, 12, -10 - up); c.quadraticCurveTo(16, -2, 6, 0); c.lineTo(-14, 0); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-17, -4); c.lineTo(-26, -9 + k * 2); c.lineTo(-24, 0); c.closePath(); c.fill();
    c.fillStyle = '#7c848c'; c.beginPath(); c.moveTo(-2, -2); c.lineTo(4, 2 + k); c.lineTo(-6, 2); c.closePath(); c.fill();
    c.fillStyle = '#6a7178'; for (const [x, y, r] of [[-12, -10, 1.6], [-6, -13, 1.2], [-2, -8, 1.4], [-14, -5, 1.1], [4, -12, 1.2]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#aeb5bb'; circ(c, 11, -13 - up, 7); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, 13, -15 - up, 1.6); c.fill(); circ(c, 17.4, -12.6 - up, 1.2); c.fill();
    c.fillStyle = '#fff'; circ(c, 13.5, -15.6 - up, .5); c.fill();
    c.strokeStyle = 'rgba(60,60,60,.5)'; c.lineWidth = .6; c.beginPath(); c.moveTo(17, -11 - up); c.lineTo(22, -12 - up); c.moveTo(17, -10 - up); c.lineTo(22, -9 - up); c.stroke();
    c.restore();
  }
});
