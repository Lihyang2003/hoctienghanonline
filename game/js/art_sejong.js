// Hình vẽ cho Vùng 29 (thành phố hành chính Sejong đầu thu): chị Seoyeon công chức đeo thẻ cầm tập hồ sơ, anh Minjae luật sư thắt cà vạt cầm giấy tờ,
// chị Jiyoung đang nghỉ phép nuôi con đứng cạnh xe đẩy, cô Hyejin nghiên cứu tiếng Hàn đeo kính ôm sách, ông Taesik thợ sửa xe đạp công cộng đeo tạp dề cầm cờ lê;
// khu chính phủ dài thấp có vườn trên mái, văn phòng tư vấn pháp luật có biểu tượng cán cân, thư viện mái cong như trang sách, trạm xe đạp 어울링,
// trạm xe buýt nhanh, biển đại lộ, luống hoa cánh bướm, bụi hoa mugunghwa, sân chơi trẻ em, xe đẩy em bé, hồ công viên, cầu tròn Ieung trên sông Geum, nhím gai
Object.assign(LOOK, {
  officerhan: { skin: '#f8d5bd', hair: '#2b2020', style: 'bob', top: '#2f3f5f', bot: '#2f3f5f', lanyard: '#2b6cb0', folder: '#2b6cb0' },
  lawyernam: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#3a4250', bot: '#2b2f36', tie: '#8a2b3a', glasses: true, badge: true, papers: true },
  momyoon: { skin: '#f9d8c2', hair: '#4a2e24', style: 'pony', top: '#e8913a', bot: '#4a6a9a', bag: '#c9a888' },
  linguistkang: { skin: '#f6d3bb', hair: '#3a2420', style: 'bun', top: '#6a4a8a', bot: '#3a3440', glasses: true, book: true },
  bikejeon: { skin: '#d9a27a', hair: '#dcd6ce', style: 'short', top: '#2bb35a', bot: '#3a4250', cap: '#2f6b4f', apron: '#3a4a3a', wrench: true },
  sjc1: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#ffffff', bot: '#2f3f5f', lanyard: '#e5484d' },
  sjc2: { skin: '#e2b08c', hair: '#231c1c', style: 'short', top: '#7a8a9a', bot: '#2b2f36', tie: '#2b6cb0', lanyard: '#2b6cb0' },
  sjc3: { skin: '#f9d8c2', hair: '#4a2e24', style: 'pony', top: '#ffd24a', bot: '#3a4250', helmetc: '#2bb35a' },
  sjc4: { skin: '#e2b08c', hair: '#dcd6ce', style: 'bun', top: '#b38cf0', bot: '#5a4a3a', cane: true },
  sjc5: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#3f8ee0', bot: '#f4efe4', pack: '#e5484d' },
  sjc6: { skin: '#f6d3bb', hair: '#2b2020', style: 'curly', top: '#c94a3a', bot: '#3a4250', bag: '#3a4250' },
  sjc7: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#7ac0e8', bot: '#3a4250', kid: true, cap: '#ffd24a' },
  sjs1: { skin: '#f8d5bd', hair: '#4a2e24', style: 'bob', top: '#f4efe4', bot: '#8a6242', phone: true },
  sjk1: { skin: '#f9d8c2', hair: '#2b2020', style: 'pig', top: '#ff9ac1', bot: '#ffd24a', kid: true },
  sjk2: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#2bb35a', bot: '#3f8ee0', kid: true, cap: '#e5484d' }
});

// thêm đồ: cờ lê bạc cầm ở tay phải
const _chibiBaseSJ = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBaseSJ(c, L, dir, t, walk);
  if (!L.wrench || dir === 'up') return;
  const side = dir === 'left' || dir === 'right';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob;
  const sw = walk ? Math.sin(t * 10) : 0;
  c.save(); if (dir === 'left') c.scale(-1, 1);
  const hx = side ? .5 - sw * 2.5 : 10, hy = by - 15 - (side ? 0 : sw * 1.5);
  c.translate(hx, hy); c.rotate(side ? .5 : .25);
  c.fillStyle = '#9aa3ad'; rr(c, -1.3, -1, 2.6, 12, 1); c.fill();
  c.beginPath(); c.arc(0, 12.5, 3.4, 0, TAU); c.fill(); c.fillStyle = '#5a6470'; c.fillRect(-1, 11.5, 2, 4.5);
  c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-.6, 0, 1, 10);
  c.restore();
};

// ───── hàm vẽ dùng chung ─────
// xe đạp công cộng nhìn ngang: khung xanh lá, giỏ trước, hai bánh
function sjBike(c, x, y, col) {
  c.save(); c.translate(x, y);
  c.strokeStyle = '#2b2f36'; c.lineWidth = 2.2; circ(c, -13, -9, 9); c.stroke(); circ(c, 13, -9, 9); c.stroke();
  c.strokeStyle = '#c9ced6'; c.lineWidth = .8; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; for (const wx of [-13, 13]) { c.beginPath(); c.moveTo(wx - Math.cos(a) * 8, -9 - Math.sin(a) * 8); c.lineTo(wx + Math.cos(a) * 8, -9 + Math.sin(a) * 8); c.stroke(); } }
  c.strokeStyle = col; c.lineWidth = 2.6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-13, -9); c.lineTo(-3, -9); c.lineTo(-7, -24); c.moveTo(-3, -9); c.lineTo(9, -22); c.lineTo(13, -9); c.moveTo(-7, -24); c.lineTo(9, -22); c.stroke();
  c.strokeStyle = '#2b2f36'; c.lineWidth = 2; c.beginPath(); c.moveTo(9, -22); c.lineTo(8, -28); c.lineTo(13, -29); c.stroke();
  c.fillStyle = '#2b2f36'; rr(c, -11, -27, 9, 3, 1.4); c.fill();
  c.fillStyle = '#ffffff'; rr(c, 11, -30, 10, 8, 1.5); c.fill(); c.strokeStyle = col; c.lineWidth = 1; c.strokeRect(11.5, -29.5, 9, 7);
  c.restore();
}
// cây đầu thu: tán xanh đã lấm tấm vàng cam
function sjCanopyTree(c) {
  c.fillStyle = 'rgba(30,50,30,.2)'; ell(c, 0, 2, 36, 7); c.fill();
  c.fillStyle = '#6b4a30'; c.fillRect(-6, -60, 12, 60); c.fillStyle = '#8a6242'; c.fillRect(-6, -60, 4, 60);
  c.strokeStyle = '#6b4a30'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -52); c.lineTo(-20, -80); c.moveTo(0, -56); c.lineTo(18, -86); c.stroke();
  for (const [x, y, r, col] of [[-28, -94, 26, '#5a8a3a'], [26, -98, 26, '#6a9a3a'], [0, -120, 31, '#7aa444'], [-16, -110, 22, '#a8b04a'], [18, -124, 21, '#8ab04a'], [-4, -136, 18, '#c8b84a']]) { c.fillStyle = col; circ(c, x, y, r); c.fill(); }
  for (const [x, y, r, col] of [[-34, -90, 8, '#e8b03a'], [30, -108, 9, '#f2c14e'], [6, -142, 7, '#e8913a'], [-14, -126, 7, '#f2c14e'], [20, -88, 6, '#e8913a']]) { c.fillStyle = col; circ(c, x, y, r); c.fill(); }
  c.fillStyle = 'rgba(255,255,220,.22)'; for (const [x, y] of [[-14, -126], [8, -140], [26, -110], [-30, -98]]) { ell(c, x, y, 6, 3); c.fill(); }
}
// bông hoa cánh bướm tám cánh, nhụy vàng
function sjCosmosFlower(c, x, y, r, col) {
  c.fillStyle = col; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.save(); c.translate(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .42); c.rotate(a); ell(c, 0, 0, r * .5, r * .26); c.fill(); c.restore(); }
  c.fillStyle = '#f2c14e'; circ(c, x, y, r * .26); c.fill();
}

// vịt trời bơi trên hồ: thân nâu, đầu xanh, gợn sóng phía sau
function sjDuck(c, x, y, t, dir) {
  c.save(); c.translate(x, y + Math.sin(t * 2) * .8); if (dir < 0) c.scale(-1, 1);
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.2; for (const k of [0, 1]) { c.beginPath(); c.moveTo(-12 - k * 8, 1 + k); c.quadraticCurveTo(-18 - k * 8, 3 + k * 2, -24 - k * 8, 1 + k); c.stroke(); }
  c.fillStyle = '#8a6a4a'; ell(c, 0, -3, 11, 5); c.fill(); c.fillStyle = '#6b4a30'; c.beginPath(); c.moveTo(-10, -4); c.lineTo(-15, -8); c.lineTo(-8, -6); c.closePath(); c.fill();
  c.fillStyle = '#c9a888'; ell(c, -1, -5, 6, 2.4); c.fill();
  c.fillStyle = '#2f6b4f'; circ(c, 8, -10, 4.4); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(5, -7, 6, 1.2);
  c.fillStyle = '#e8c030'; c.beginPath(); c.moveTo(12, -11); c.lineTo(17, -9.5); c.lineTo(12, -8.4); c.closePath(); c.fill();
  c.fillStyle = '#1f1a1d'; circ(c, 9.4, -11, .9); c.fill();
  c.restore();
}

Object.assign(ICONS, {
  // ── Chính sách và hành chính ──
  sjadmin(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#d8d2c6'; c.beginPath(); c.moveTo(12, 40); c.lineTo(60, 14); c.lineTo(108, 40); c.closePath(); c.fill();
    c.fillStyle = '#b8b0a0'; c.fillRect(16, 40, 88, 7); c.fillRect(14, 92, 92, 10);
    c.fillStyle = '#f4efe4'; for (const x of [24, 44, 64, 84]) c.fillRect(x - 4, 48, 10, 44);
    c.fillStyle = '#2b6cb0'; circ(c, 60, 29, 7); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.arc(60, 29, 7, Math.PI, 0); c.fill();
    c.fillStyle = '#ffffff'; c.save(); c.translate(86, 80); c.rotate(.2); rr(c, -14, -18, 28, 36, 3); c.fill(); c.fillStyle = '#9aa7b5'; for (let k = 0; k < 4; k++) c.fillRect(-9, -12 + k * 7, 18, 2.4); c.restore();
    c.fillStyle = '#e5484d'; circ(c, 92, 94, 8); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; circ(c, 92, 94, 5); c.stroke();
  },
  sjpolicy(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#ffffff'; rr(c, 24, 10, 64, 88, 5); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, 24, 10, 64, 88, 5); c.stroke();
    c.fillStyle = '#2b6cb0'; rr(c, 24, 10, 64, 16, 5); c.fill(); c.fillRect(24, 20, 64, 6);
    for (let k = 0; k < 4; k++) { c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(32, 40 + k * 14); c.lineTo(36, 44 + k * 14); c.lineTo(43, 35 + k * 14); c.stroke(); c.fillStyle = '#9aa7b5'; c.fillRect(48, 38 + k * 14, 32, 3); }
    c.save(); c.translate(94, 74); c.rotate(.5); c.fillStyle = '#ffd24a'; c.fillRect(-4, -30, 8, 40); c.fillStyle = '#f4c890'; c.beginPath(); c.moveTo(-4, 10); c.lineTo(4, 10); c.lineTo(0, 20); c.closePath(); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(-4, -34, 8, 5); c.restore();
  },
  sjbalance(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#8a6242'; c.beginPath(); c.moveTo(50, 104); c.lineTo(60, 80); c.lineTo(70, 104); c.closePath(); c.fill();
    c.fillStyle = '#c9a888'; c.fillRect(10, 74, 100, 7);
    c.fillStyle = '#7a96a6'; c.fillRect(16, 38, 12, 36); c.fillRect(30, 26, 14, 48); c.fillStyle = '#9cc8e8'; for (let y = 32; y < 72; y += 8) { c.fillRect(33, y, 3, 4); c.fillRect(38, y, 3, 4); } for (let y = 44; y < 72; y += 8) c.fillRect(19, y, 6, 3);
    c.fillStyle = '#f4efe4'; c.fillRect(76, 54, 26, 20); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(72, 56); c.lineTo(89, 40); c.lineTo(106, 56); c.closePath(); c.fill();
    c.fillStyle = '#8a6242'; c.fillRect(85, 62, 8, 12); c.fillStyle = '#3f8a3a'; circ(c, 70, 66, 6); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(48, 20); c.lineTo(72, 20); c.stroke(); c.beginPath(); c.moveTo(52, 14); c.lineTo(46, 20); c.lineTo(52, 26); c.moveTo(68, 14); c.lineTo(74, 20); c.lineTo(68, 26); c.stroke();
  },
  sjenforce(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; rr(c, 14, 50, 74, 54, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, 14, 50, 74, 54, 4); c.stroke();
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 3; k++) c.fillRect(22, 60 + k * 9, 40, 3);
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; circ(c, 66, 86, 12); c.stroke(); c.fillStyle = '#e5484d'; circ(c, 66, 86, 5); c.fill();
    c.fillStyle = '#8a5a3a'; rr(c, 72, 18, 18, 30, 6); c.fill(); c.fillStyle = '#6b4226'; ell(c, 81, 16, 12, 6); c.fill();
    c.fillStyle = '#c94a3a'; c.fillRect(66, 46, 30, 10);
    c.strokeStyle = '#3a4250'; c.lineWidth = 2; for (const [x0, y0, x1, y1] of [[100, 60, 108, 66], [98, 70, 108, 72], [56, 60, 50, 54]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  },
  sjhearing(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#8a6242'; c.beginPath(); c.moveTo(38, 54); c.lineTo(82, 54); c.lineTo(76, 92); c.lineTo(44, 92); c.closePath(); c.fill(); c.fillStyle = '#2b6cb0'; c.fillRect(46, 62, 28, 8);
    c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(60, 54); c.lineTo(60, 36); c.stroke(); c.fillStyle = '#3a4250'; rr(c, 55, 26, 10, 14, 5); c.fill();
    for (const [x, col] of [[18, '#e5484d'], [40, '#ffd24a'], [80, '#2bb35a'], [102, '#3f8ee0']]) { c.fillStyle = col; c.beginPath(); c.arc(x, 112, 10, Math.PI, 0); c.fill(); c.fillStyle = '#f0c8a8'; circ(c, x, 96, 7); c.fill(); }
    c.fillStyle = '#ffffff'; rr(c, 6, 18, 34, 22, 8); c.fill(); c.beginPath(); c.moveTo(18, 40); c.lineTo(24, 40); c.lineTo(16, 48); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 82, 12, 34, 22, 8); c.fill(); c.beginPath(); c.moveTo(96, 34); c.lineTo(102, 34); c.lineTo(104, 42); c.closePath(); c.fill();
    c.fillStyle = '#9aa7b5'; for (const x of [14, 22, 30]) { circ(c, x, 29, 2.4); c.fill(); } for (const x of [90, 98, 106]) { circ(c, x, 23, 2.4); c.fill(); }
  },
  sjbudget(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(48, 54); c.arc(48, 54, 36, 0, TAU); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(48, 54); c.arc(48, 54, 36, -Math.PI / 2, .3); c.closePath(); c.fill();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(48, 54); c.arc(48, 54, 36, .3, 1.6); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(52, 50); c.arc(52, 50, 38, -2.4, -Math.PI / 2); c.closePath(); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; circ(c, 48, 54, 36); c.stroke();
    for (let k = 0; k < 4; k++) { c.fillStyle = '#c9a230'; ell(c, 92, 100 - k * 9, 16, 6); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 92, 98 - k * 9, 16, 6); c.fill(); }
    c.fillStyle = '#8a6a1a'; c.font = 'bold 9px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 92, 72);
  },
  sjtax(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#d8d2c6'; c.beginPath(); c.moveTo(16, 50); c.lineTo(60, 26); c.lineTo(104, 50); c.closePath(); c.fill();
    c.fillStyle = '#efe9dd'; c.fillRect(22, 50, 76, 54); c.fillStyle = '#b8b0a0'; c.fillRect(18, 100, 84, 8);
    c.fillStyle = '#3a4250'; rr(c, 40, 62, 40, 8, 3); c.fill();
    c.fillStyle = '#2b6cb0'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 60, 88);
    c.fillStyle = '#ffd24a'; circ(c, 60, 14, 11); c.fill(); c.strokeStyle = '#c9a230'; c.lineWidth = 2; circ(c, 60, 14, 7); c.stroke();
    c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(60, 30); c.lineTo(60, 52); c.stroke(); c.beginPath(); c.moveTo(54, 46); c.lineTo(60, 54); c.lineTo(66, 46); c.stroke();
  },
  sjsubsidy(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#ffffff'; rr(c, 30, 22, 60, 40, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, 30, 22, 60, 40, 4); c.stroke();
    c.strokeStyle = '#c9ced6'; c.beginPath(); c.moveTo(30, 24); c.lineTo(60, 46); c.lineTo(90, 24); c.stroke();
    c.fillStyle = '#2bb35a'; circ(c, 60, 46, 11); c.fill(); c.fillStyle = '#ffffff'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 60, 47);
    c.fillStyle = '#f0c8a8'; c.beginPath(); c.moveTo(10, 84); c.quadraticCurveTo(30, 70, 52, 74); c.lineTo(62, 82); c.quadraticCurveTo(60, 88, 50, 86); c.lineTo(40, 86); c.lineTo(24, 98); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(110, 84); c.quadraticCurveTo(90, 70, 68, 74); c.lineTo(58, 82); c.quadraticCurveTo(60, 88, 70, 86); c.lineTo(80, 86); c.lineTo(96, 98); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(0, 88, 20, 16); c.fillRect(100, 88, 20, 16);
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(60, 18); c.bezierCurveTo(50, 8, 54, 0, 60, 6); c.bezierCurveTo(66, 0, 70, 8, 60, 18); c.fill();
  },
  sjside(c) {
    shadow(c, 44, 110);
    c.save(); c.translate(42, 66); c.rotate(-.6); c.fillStyle = '#ffffff'; rr(c, -26, -11, 52, 22, 11); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(-15, 0, 11, Math.PI / 2, Math.PI * 1.5); c.lineTo(0, -11); c.lineTo(0, 11); c.closePath(); c.fill(); c.restore();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(84, 30); c.lineTo(112, 82); c.lineTo(56, 82); c.closePath(); c.fill(); c.strokeStyle = '#c9a230'; c.lineWidth = 2.4; c.lineJoin = 'round'; c.stroke();
    c.fillStyle = '#3a4250'; rr(c, 81, 46, 6, 20, 3); c.fill(); circ(c, 84, 73, 3.4); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(20, 96); c.lineTo(36, 104); c.lineTo(48, 96); c.lineTo(62, 106); c.lineTo(78, 98); c.stroke();
  },
  // ── Pháp luật và quyền lợi ──
  sjlaw(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#6b2a2a'; rr(c, 26, 16, 66, 88, 5); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(86, 20, 8, 80); c.fillStyle = '#8a3a3a'; rr(c, 26, 16, 12, 88, 4); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(62, 34); c.lineTo(62, 78); c.moveTo(44, 44); c.lineTo(80, 44); c.moveTo(52, 82); c.lineTo(72, 82); c.stroke();
    c.beginPath(); c.moveTo(44, 44); c.lineTo(38, 60); c.moveTo(44, 44); c.lineTo(50, 60); c.moveTo(80, 44); c.lineTo(74, 60); c.moveTo(80, 44); c.lineTo(86, 60); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(44, 60, 7, 0, Math.PI); c.fill(); c.beginPath(); c.arc(80, 60, 7, 0, Math.PI); c.fill(); circ(c, 62, 32, 3); c.fill();
  },
  sjright(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#2b6cb0'; c.beginPath(); c.moveTo(60, 12); c.lineTo(100, 26); c.quadraticCurveTo(100, 82, 60, 104); c.quadraticCurveTo(20, 82, 20, 26); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(60, 20); c.lineTo(92, 31); c.quadraticCurveTo(92, 78, 60, 96); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 60, 44, 10); c.fill(); c.beginPath(); c.arc(60, 80, 20, Math.PI, 0); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 92, 90, 13); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(86, 90); c.lineTo(91, 95); c.lineTo(99, 85); c.stroke();
  },
  sjduty(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#8a6242'; rr(c, 24, 16, 64, 90, 5); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(30, 26, 52, 74);
    c.fillStyle = '#9aa7b5'; rr(c, 44, 10, 24, 12, 3); c.fill();
    for (let k = 0; k < 4; k++) { c.strokeStyle = '#3a4250'; c.lineWidth = 1.6; c.strokeRect(36, 36 + k * 15, 9, 9); c.fillStyle = '#9aa7b5'; c.fillRect(50, 39 + k * 15, 26, 3); if (k < 3) { c.strokeStyle = '#2bb35a'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(37, 40 + k * 15); c.lineTo(40, 43 + k * 15); c.lineTo(46, 34 + k * 15); c.stroke(); } }
    c.fillStyle = '#e5484d'; circ(c, 96, 30, 13); c.fill(); c.fillStyle = '#ffffff'; rr(c, 94, 20, 4, 13, 2); c.fill(); circ(c, 96, 37, 2.2); c.fill();
  },
  sjviolate(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; rr(c, 22, 16, 60, 78, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, 22, 16, 60, 78, 4); c.stroke();
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 5; k++) c.fillRect(30, 28 + k * 11, 44, 3);
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; circ(c, 80, 80, 22); c.stroke(); c.beginPath(); c.moveTo(65, 65); c.lineTo(95, 95); c.stroke();
    c.fillStyle = '#3a4250'; c.save(); c.translate(80, 80); c.rotate(-.3); ell(c, -2, 2, 6, 9); c.fill(); circ(c, -2, -10, 2.4); c.fill(); circ(c, 3, -9, 2); c.fill(); c.restore();
  },
  sjcontract(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; rr(c, 18, 12, 66, 90, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, 18, 12, 66, 90, 4); c.stroke();
    c.fillStyle = '#3a4250'; c.fillRect(30, 22, 42, 5); c.fillStyle = '#9aa7b5'; for (let k = 0; k < 4; k++) c.fillRect(26, 36 + k * 10, 50, 3);
    c.strokeStyle = '#3a4250'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(26, 88); c.lineTo(76, 88); c.stroke();
    c.strokeStyle = '#2b6cb0'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(30, 84); c.bezierCurveTo(36, 72, 40, 90, 46, 80); c.bezierCurveTo(50, 74, 54, 88, 62, 80); c.stroke();
    c.save(); c.translate(90, 70); c.rotate(.7); c.fillStyle = '#1f2a3a'; rr(c, -5, -34, 10, 40, 3); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(-5, -22, 10, 3); c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(-5, 6); c.lineTo(5, 6); c.lineTo(0, 18); c.closePath(); c.fill(); c.restore();
  },
  sjvictim(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#7ac0e8'; c.beginPath(); c.arc(60, 112, 32, Math.PI, 0); c.fill();
    c.fillStyle = '#f0c8a8'; circ(c, 60, 56, 30); c.fill();
    c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 50, 31, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.strokeStyle = '#2b2020'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(44, 58); c.lineTo(52, 60); c.moveTo(76, 58); c.lineTo(68, 60); c.stroke();
    c.beginPath(); c.arc(60, 78, 7, Math.PI + .3, -.3); c.stroke();
    c.fillStyle = '#5ab8e8'; ell(c, 47, 70, 2.4, 4); c.fill();
    c.save(); c.translate(76, 42); c.rotate(-.6); c.fillStyle = '#f4d6a8'; rr(c, -14, -5, 28, 10, 4); c.fill(); c.fillStyle = '#e8c090'; c.fillRect(-4, -5, 8, 10); c.restore();
  },
  sjpunish(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#6b4226'; rr(c, 20, 88, 70, 14, 3); c.fill(); c.fillStyle = '#8a5a3a'; rr(c, 20, 86, 70, 6, 3); c.fill();
    c.save(); c.translate(64, 50); c.rotate(-.6);
    c.fillStyle = '#8a5a3a'; rr(c, -26, -12, 52, 24, 6); c.fill(); c.fillStyle = '#a8744a'; c.fillRect(-26, -12, 10, 24); c.fillRect(16, -12, 10, 24); c.fillStyle = '#ffd24a'; c.fillRect(-16, -12, 3, 24); c.fillRect(13, -12, 3, 24);
    c.fillStyle = '#6b4226'; rr(c, -4, 12, 8, 46, 3); c.fill();
    c.restore();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.6; for (const [x0, y0, x1, y1] of [[22, 74, 12, 66], [30, 70, 26, 58], [92, 78, 104, 72]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  },
  sjevidence(c) {
    shadow(c, 44, 110);
    c.strokeStyle = '#8a6242'; c.lineWidth = 2; for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(48, 52, 6 + k * 5, 8 + k * 6, 0, Math.PI * .1, Math.PI * 1.85); c.stroke(); }
    c.strokeStyle = '#3a4250'; c.lineWidth = 6; circ(c, 52, 50, 28); c.stroke();
    c.fillStyle = 'rgba(160,210,240,.35)'; circ(c, 52, 50, 25); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(74, 72); c.lineTo(100, 98); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, 42, 38, 8, 4); c.fill();
  },
  sjlawsuit(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#8a5a3a'; c.fillRect(30, 40, 60, 30); c.fillStyle = '#6b4226'; c.fillRect(26, 36, 68, 7);
    c.fillStyle = '#ffd24a'; circ(c, 60, 55, 8); c.fill(); c.strokeStyle = '#8a6a1a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(60, 49); c.lineTo(60, 61); c.moveTo(54, 52); c.lineTo(66, 52); c.stroke();
    c.fillStyle = '#3a3440'; c.beginPath(); c.arc(60, 36, 12, Math.PI, 0); c.fill(); c.fillStyle = '#f0c8a8'; circ(c, 60, 20, 8); c.fill();
    for (const [x, col] of [[18, '#e5484d'], [102, '#3f8ee0']]) { c.fillStyle = col; c.beginPath(); c.arc(x, 106, 14, Math.PI, 0); c.fill(); c.fillStyle = '#f0c8a8'; circ(c, x, 84, 9); c.fill(); }
    c.fillStyle = '#ffffff'; rr(c, 26, 76, 16, 20, 2); c.fill(); rr(c, 78, 76, 16, 20, 2); c.fill(); c.fillStyle = '#9aa7b5'; for (let k = 0; k < 3; k++) { c.fillRect(29, 80 + k * 5, 10, 2); c.fillRect(81, 80 + k * 5, 10, 2); }
  },
  // ── Dân số và gia đình ──
  sjparental(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(50, 112, 30, Math.PI, 0); c.fill();
    c.fillStyle = '#f0c8a8'; circ(c, 50, 48, 18); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(50, 44, 19, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 44, 50, 2); c.fill(); circ(c, 56, 50, 2); c.fill(); c.strokeStyle = '#8a4a3a'; c.lineWidth = 2; c.beginPath(); c.arc(50, 54, 5, .3, Math.PI - .3); c.stroke();
    c.fillStyle = '#fff6c8'; ell(c, 64, 84, 20, 13); c.fill(); c.fillStyle = '#f9d8c2'; circ(c, 76, 78, 10); c.fill(); c.fillStyle = '#2b2020'; circ(c, 79, 77, 1.4); c.fill();
    c.fillStyle = '#f0c8a8'; ell(c, 48, 90, 9, 6); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 88, 16, 26, 28, 3); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(88, 16, 26, 8); c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(101, 40); c.bezierCurveTo(92, 34, 94, 26, 101, 31); c.bezierCurveTo(108, 26, 110, 34, 101, 40); c.fill();
  },
  sjdualincome(c) {
    shadow(c, 48, 110);
    for (const [x, hair, top] of [[34, '#2b2020', '#2f3f5f'], [86, '#4a2e24', '#c94a3a']]) {
      c.fillStyle = top; c.beginPath(); c.arc(x, 104, 20, Math.PI, 0); c.fill();
      c.fillStyle = '#f0c8a8'; circ(c, x, 62, 14); c.fill(); c.fillStyle = hair; c.beginPath(); c.arc(x, 58, 15, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    }
    c.fillStyle = '#4a2e24'; ell(c, 98, 66, 5, 12); c.fill();
    c.fillStyle = '#6b4226'; rr(c, 4, 82, 22, 18, 3); c.fill(); rr(c, 94, 82, 22, 18, 3); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(13, 88, 4, 3); c.fillRect(103, 88, 4, 3);
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(60, 40); c.bezierCurveTo(48, 30, 52, 18, 60, 25); c.bezierCurveTo(68, 18, 72, 30, 60, 40); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 60, 72, 9); c.fill(); c.fillStyle = '#8a6a1a'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 60, 73);
  },
  sjbirthrate(c) {
    shadow(c, 44, 110);
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, 50); c.lineTo(14, 104); c.lineTo(108, 104); c.stroke();
    for (const [x, h, col] of [[30, 40, '#ff9ac1'], [52, 30, '#ff9ac1'], [74, 22, '#ff9ac1'], [96, 16, '#e5484d']]) { c.fillStyle = col; c.fillRect(x - 8, 104 - h, 16, h); }
    c.fillStyle = '#fff6c8'; circ(c, 60, 28, 20); c.fill(); c.fillStyle = '#f9d8c2'; circ(c, 60, 30, 15); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 55, 30, 1.8); c.fill(); circ(c, 65, 30, 1.8); c.fill(); c.fillStyle = '#ff9ac1'; ell(c, 51, 35, 3, 2); c.fill(); ell(c, 69, 35, 3, 2); c.fill();
    c.strokeStyle = '#8a4a3a'; c.lineWidth = 1.6; c.beginPath(); c.arc(60, 34, 3, .3, Math.PI - .3); c.stroke();
    c.fillStyle = '#4a2e24'; c.beginPath(); c.moveTo(58, 15); c.quadraticCurveTo(62, 10, 64, 16); c.fill();
  },
  sjlowbirth(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; rr(c, 26, 34, 34, 64, 10); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.6; rr(c, 26, 34, 34, 64, 10); c.stroke();
    c.fillStyle = '#ff9ac1'; c.fillRect(24, 28, 38, 10); c.fillStyle = '#f4c890'; c.beginPath(); c.moveTo(34, 28); c.quadraticCurveTo(43, 6, 52, 28); c.closePath(); c.fill();
    c.fillStyle = '#fff6c8'; c.fillRect(30, 74, 26, 20);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(28, 48 + k * 10); c.lineTo(36, 48 + k * 10); c.stroke(); }
    ulArrow(c, 84, 20, 92, 98, '#e5484d', 6);
  },
  sjcare(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#ffd24a'; c.fillRect(20, 50, 80, 52); c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(12, 54); c.lineTo(60, 18); c.lineTo(108, 54); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 50, 70, 20, 32, 8); c.fill(); c.fillStyle = '#7ac0e8'; circ(c, 34, 68, 8); c.fill(); circ(c, 86, 68, 8); c.fill();
    for (const [x, y, col] of [[14, 98, '#e5484d'], [26, 92, '#2bb35a'], [94, 98, '#b38cf0']]) { c.fillStyle = col; c.fillRect(x - 6, y - 6, 12, 12); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.beginPath(); c.arc(60, 44, 10, Math.PI, 0); c.stroke(); c.strokeStyle = '#ffd24a'; c.beginPath(); c.arc(60, 44, 7, Math.PI, 0); c.stroke(); c.strokeStyle = '#2bb35a'; c.beginPath(); c.arc(60, 44, 4, Math.PI, 0); c.stroke();
  },
  sjsingle(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#f4efe4'; c.fillRect(26, 52, 68, 50); c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(18, 56); c.lineTo(60, 22); c.lineTo(102, 56); c.closePath(); c.fill();
    c.fillStyle = '#9cc8e8'; c.fillRect(36, 62, 48, 32);
    c.fillStyle = '#c94a3a'; c.beginPath(); c.arc(60, 96, 11, Math.PI, 0); c.fill(); c.fillStyle = '#f0c8a8'; circ(c, 60, 76, 7); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 74, 7.4, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 98, 26, 14); c.fill(); c.fillStyle = '#8a6a1a'; c.font = 'bold 17px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1', 98, 27);
  },
  sjlifespan(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#b38cf0'; c.beginPath(); c.arc(50, 110, 22, Math.PI, 0); c.fill();
    c.fillStyle = '#f0c8a8'; circ(c, 50, 66, 16); c.fill(); c.fillStyle = '#dcd6ce'; c.beginPath(); c.arc(50, 62, 17, Math.PI * 1.05, Math.PI * 1.95); c.fill(); circ(c, 50, 44, 7); c.fill();
    c.strokeStyle = '#2b2020'; c.lineWidth = 1.6; c.beginPath(); c.arc(44, 68, 3, Math.PI + .4, -.4); c.stroke(); c.beginPath(); c.arc(56, 68, 3, Math.PI + .4, -.4); c.stroke(); c.beginPath(); c.arc(50, 74, 4, .3, Math.PI - .3); c.stroke();
    c.strokeStyle = '#8a6242'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(78, 110); c.lineTo(78, 76); c.quadraticCurveTo(78, 68, 70, 70); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(92, 14); c.lineTo(112, 14); c.lineTo(102, 30); c.closePath(); c.fill(); c.beginPath(); c.moveTo(92, 46); c.lineTo(112, 46); c.lineTo(102, 30); c.closePath(); c.fill();
    c.strokeStyle = '#8a6242'; c.lineWidth = 3; c.beginPath(); c.moveTo(90, 12); c.lineTo(114, 12); c.moveTo(90, 48); c.lineTo(114, 48); c.stroke();
  },
  sjsupport(c) {
    shadow(c, 48, 110);
    for (const [x, hair, top] of [[46, '#dcd6ce', '#8a6242'], [74, '#dcd6ce', '#b38cf0']]) {
      c.fillStyle = top; c.beginPath(); c.arc(x, 74, 13, Math.PI, 0); c.fill();
      c.fillStyle = '#f0c8a8'; circ(c, x, 50, 10); c.fill(); c.fillStyle = hair; c.beginPath(); c.arc(x, 47, 11, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    }
    c.fillStyle = '#f0c8a8';
    c.beginPath(); c.moveTo(6, 92); c.quadraticCurveTo(24, 74, 58, 78); c.lineTo(58, 92); c.quadraticCurveTo(34, 92, 20, 106); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(114, 92); c.quadraticCurveTo(96, 74, 62, 78); c.lineTo(62, 92); c.quadraticCurveTo(86, 92, 100, 106); c.closePath(); c.fill();
    c.fillStyle = '#2bb35a'; c.fillRect(0, 96, 22, 14); c.fillRect(98, 96, 22, 14);
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(60, 32); c.bezierCurveTo(52, 24, 54, 16, 60, 21); c.bezierCurveTo(66, 16, 68, 24, 60, 32); c.fill();
  },
  sjnomarry(c) {
    shadow(c, 46, 110);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 5; circ(c, 30, 40, 14); c.stroke(); circ(c, 50, 40, 14); c.stroke();
    c.fillStyle = '#9cdcf4'; c.beginPath(); c.moveTo(46, 24); c.lineTo(54, 24); c.lineTo(50, 18); c.closePath(); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 4; c.beginPath(); c.moveTo(16, 62); c.lineTo(64, 18); c.stroke();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.arc(84, 110, 22, Math.PI, 0); c.fill();
    c.fillStyle = '#f0c8a8'; circ(c, 84, 68, 16); c.fill(); c.fillStyle = '#4a2e24'; c.beginPath(); c.arc(84, 64, 17, Math.PI * 1.05, Math.PI * 1.95); c.fill(); ell(c, 99, 70, 5, 13); c.fill();
    c.strokeStyle = '#2b2020'; c.lineWidth = 1.8; c.beginPath(); c.arc(78, 70, 3, Math.PI + .4, -.4); c.stroke(); c.beginPath(); c.arc(90, 70, 3, Math.PI + .4, -.4); c.stroke(); c.beginPath(); c.arc(84, 76, 5, .3, Math.PI - .3); c.stroke();
    c.fillStyle = '#ffd24a'; star(c, 106, 34, 9, 4, '#ffd24a');
  },
  // ── Chữ Hangeul và tiếng Hàn ──
  sjhunmin(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#c9a868'; rr(c, 22, 14, 70, 92, 3); c.fill(); c.fillStyle = '#e8d4a4'; rr(c, 26, 14, 66, 92, 3); c.fill();
    c.strokeStyle = '#c94a3a'; c.lineWidth = 2; for (const y of [24, 46, 74, 96]) { c.beginPath(); c.moveTo(22, y); c.lineTo(30, y); c.stroke(); }
    c.fillStyle = '#f4ead0'; c.fillRect(64, 22, 20, 52);
    c.strokeStyle = '#3a3030'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(69, 28); c.lineTo(79, 28); c.moveTo(74, 28); c.lineTo(74, 34); c.moveTo(68, 36); c.lineTo(80, 36); c.stroke(); circ(c, 74, 42, 4); c.stroke();
    c.strokeRect(69, 52, 10, 9); c.beginPath(); c.moveTo(74, 64); c.lineTo(74, 70); c.stroke();
    c.save(); c.translate(98, 76); c.rotate(.5); c.fillStyle = '#6b4226'; rr(c, -3, -36, 6, 34, 2); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.moveTo(-4, -2); c.quadraticCurveTo(0, 14, 4, -2); c.closePath(); c.fill(); c.restore();
  },
  sjproclaim(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#f4ead0'; c.fillRect(22, 30, 76, 62);
    c.fillStyle = '#c9a868'; for (const y of [30, 92]) { rr(c, 14, y - 7, 92, 14, 7); c.fill(); } c.fillStyle = '#8a5a3a'; for (const y of [30, 92]) { circ(c, 14, y, 6); c.fill(); circ(c, 106, y, 6); c.fill(); }
    c.strokeStyle = '#3a3030'; c.lineWidth = 2.2; for (const x of [34, 48, 62]) { c.beginPath(); c.moveTo(x, 42); c.lineTo(x, 80); c.stroke(); for (let y = 46; y < 80; y += 10) { c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x + 3, y); c.stroke(); } }
    c.fillStyle = '#c94a3a'; rr(c, 74, 62, 16, 16, 2); c.fill(); c.fillStyle = '#f4ead0'; c.fillRect(78, 66, 3, 8); c.fillRect(83, 66, 3, 8);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; for (const [x0, y0, x1, y1] of [[60, 16, 60, 6], [38, 18, 32, 8], [82, 18, 88, 8], [112, 60, 118, 56], [8, 60, 2, 56]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  },
  sjconsonant(c) {
    shadow(c, 48, 110);
    for (const [x, y, col, ch] of [[30, 34, '#3f8ee0', 'ㄱ'], [74, 30, '#e5484d', 'ㄴ'], [46, 78, '#2bb35a', 'ㄷ'], [90, 76, '#ff9f43', 'ㅁ']]) {
      c.fillStyle = shade(col, -.25); rr(c, x - 20, y - 18, 40, 40, 8); c.fill(); c.fillStyle = col; rr(c, x - 20, y - 20, 40, 38, 8); c.fill();
      c.fillStyle = '#ffffff'; c.font = `bold 26px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ch, x, y);
    }
  },
  sjvowel(c) {
    shadow(c, 48, 110);
    for (const [x, y, col, ch] of [[30, 34, '#b38cf0', 'ㅏ'], [74, 30, '#ffd24a', 'ㅓ'], [46, 78, '#5ab8c8', 'ㅗ'], [90, 76, '#ff6b8a', 'ㅜ']]) {
      c.fillStyle = shade(col, -.25); rr(c, x - 20, y - 18, 40, 40, 20); c.fill(); c.fillStyle = col; rr(c, x - 20, y - 20, 40, 38, 19); c.fill();
      c.fillStyle = '#ffffff'; c.font = `bold 26px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ch, x, y);
    }
  },
  sjspelling(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; rr(c, 14, 16, 78, 88, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, 14, 16, 78, 88, 4); c.stroke();
    c.strokeStyle = '#cfe0f0'; c.lineWidth = 1.2; for (let y = 30; y < 100; y += 12) { c.beginPath(); c.moveTo(18, y); c.lineTo(88, y); c.stroke(); }
    c.fillStyle = '#3a4250'; c.fillRect(22, 36, 24, 5); c.fillRect(50, 36, 30, 5); c.fillRect(22, 60, 40, 5); c.fillRect(22, 84, 30, 5);
    c.strokeStyle = '#e5484d'; c.lineWidth = 2; c.beginPath(); for (let k = 0; k <= 10; k++) { const x = 50 + k * 3, y = 46 + (k % 2 ? 2 : -1); if (!k) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(66, 62); c.lineTo(70, 67); c.lineTo(78, 56); c.stroke();
    c.save(); c.translate(96, 80); c.rotate(.6); c.fillStyle = '#e5484d'; rr(c, -5, -34, 10, 40, 3); c.fill(); c.fillStyle = '#f4c890'; c.beginPath(); c.moveTo(-5, 6); c.lineTo(5, 6); c.lineTo(0, 16); c.closePath(); c.fill(); c.restore();
  },
  sjstandard(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#2b6cb0'; rr(c, 18, 20, 72, 84, 5); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(84, 24, 8, 76); c.fillStyle = '#1f5090'; rr(c, 18, 20, 12, 84, 4); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 38, 34, 42, 24, 3); c.fill(); c.fillStyle = '#2b6cb0'; c.font = `bold 15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('가나', 59, 47);
    c.fillStyle = '#ffd24a'; circ(c, 92, 84, 16); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(84, 96); c.lineTo(80, 114); c.lineTo(88, 108); c.lineTo(92, 116); c.lineTo(96, 98); c.closePath(); c.fill(); c.beginPath(); c.moveTo(98, 96); c.lineTo(104, 112); c.lineTo(96, 108); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 92, 84, 14); c.fill(); star(c, 92, 84, 8, 3.6, '#ffffff');
  },
  sjloanword(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#5ab8e8'; circ(c, 34, 40, 26); c.fill(); c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(18, 26); c.quadraticCurveTo(30, 18, 36, 28); c.quadraticCurveTo(30, 40, 20, 40); c.closePath(); c.fill(); c.beginPath(); c.moveTo(38, 46); c.quadraticCurveTo(52, 44, 54, 56); c.quadraticCurveTo(44, 64, 38, 58); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.4; circ(c, 34, 40, 26); c.stroke(); ell(c, 34, 40, 12, 26); c.stroke();
    ulArrow(c, 52, 62, 66, 74, '#ff9f43', 4);
    c.fillStyle = '#ffffff'; rr(c, 58, 64, 56, 40, 10); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, 58, 64, 56, 40, 10); c.stroke();
    c.fillStyle = '#2bb35a'; rr(c, 66, 72, 40, 20, 4); c.fill(); c.fillStyle = '#cfe6f4'; for (const x of [70, 80, 90]) c.fillRect(x, 75, 8, 7); c.fillRect(100, 75, 4, 12);
    c.fillStyle = '#2b2f36'; circ(c, 74, 93, 4); c.fill(); circ(c, 98, 93, 4); c.fill();
  },
  sjnewword(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#2b2f36'; rr(c, 30, 30, 44, 78, 8); c.fill(); c.fillStyle = '#5ad1ff'; c.fillRect(34, 38, 36, 60);
    c.fillStyle = '#ffffff'; rr(c, 38, 44, 24, 12, 5); c.fill(); c.fillStyle = '#ffd24a'; rr(c, 44, 62, 22, 12, 5); c.fill(); c.fillStyle = '#ffffff'; rr(c, 38, 80, 18, 10, 5); c.fill();
    c.fillStyle = '#ff6b8a'; rr(c, 60, 8, 54, 34, 12); c.fill(); c.beginPath(); c.moveTo(70, 40); c.lineTo(78, 40); c.lineTo(66, 50); c.closePath(); c.fill();
    star(c, 74, 25, 7, 3, '#ffffff'); star(c, 92, 25, 7, 3, '#ffd24a'); star(c, 108, 22, 5, 2.2, '#ffffff');
    star(c, 18, 26, 8, 3.4, '#ffd24a'); star(c, 98, 70, 7, 3, '#ffd24a');
  },
  sjnative(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; rr(c, 14, 14, 92, 66, 16); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.6; rr(c, 14, 14, 92, 66, 16); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(36, 78); c.lineTo(50, 78); c.lineTo(30, 96); c.closePath(); c.fill();
    c.fillStyle = '#8a6242'; c.fillRect(57, 50, 6, 22); c.fillStyle = '#6b4a30'; ell(c, 60, 72, 18, 4); c.fill();
    c.fillStyle = '#4fbf5a'; c.beginPath(); c.moveTo(60, 52); c.quadraticCurveTo(36, 50, 34, 28); c.quadraticCurveTo(56, 28, 60, 52); c.fill();
    c.fillStyle = '#6ad06a'; c.beginPath(); c.moveTo(60, 46); c.quadraticCurveTo(84, 44, 88, 22); c.quadraticCurveTo(64, 22, 60, 46); c.fill();
    c.strokeStyle = '#3a9a44'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(58, 50); c.lineTo(42, 34); c.moveTo(62, 44); c.lineTo(80, 28); c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 96, 96, 10); c.fill(); c.fillStyle = '#2b6cb0'; c.beginPath(); c.arc(96, 96, 10, 0, Math.PI); c.fill();
  }
});

Object.assign(ART, {
  sjTree(c) { sjCanopyTree(c); },
  // khu tổ hợp chính phủ: các khối thấp nối nhau dài, tầng trệt cột trống, dải kính xanh xám, vườn trên mái, biển 정부세종청사
  sjCheongsa(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 176, 12); c.fill();
    const block = (x0, x1, h) => {
      c.fillStyle = '#e8e4dc'; c.fillRect(x0, -h, x1 - x0, h - 26); c.fillStyle = '#d6d0c4'; c.fillRect(x1 - 8, -h, 8, h - 26);
      c.fillStyle = '#6f8aa0'; for (let y = -h + 12; y < -34; y += 16) c.fillRect(x0 + 6, y, x1 - x0 - 16, 8);
      c.fillStyle = 'rgba(255,255,255,.25)'; for (let y = -h + 12; y < -34; y += 16) c.fillRect(x0 + 6, y, (x1 - x0 - 16) * .3, 3);
      c.fillStyle = '#5a7a3a'; c.fillRect(x0 - 2, -h - 6, x1 - x0 + 4, 7);
      for (let x = x0 + 8; x < x1 - 4; x += 15) { c.fillStyle = (x / 15 | 0) % 2 ? '#6aaa44' : '#8ab84a'; circ(c, x, -h - 7, 6); c.fill(); }
    };
    block(-172, -60, 112); block(-60, 74, 128); block(74, 172, 100);
    // vườn mái: cây nhỏ lá đã ngả vàng, lối đi
    for (const [x, y, col] of [[-130, -122, '#e8b03a'], [-90, -120, '#7aa444'], [-20, -140, '#f2c14e'], [30, -138, '#7aa444'], [110, -110, '#e8913a'], [150, -108, '#8ab04a']]) { c.fillStyle = '#6b4a30'; c.fillRect(x - 1.5, y, 3, 10); c.fillStyle = col; circ(c, x, y - 2, 8); c.fill(); }
    c.strokeStyle = '#cfc4a8'; c.lineWidth = 2; c.beginPath(); c.moveTo(-172, -114); c.lineTo(-60, -114); c.lineTo(-60, -130); c.lineTo(74, -130); c.lineTo(74, -102); c.lineTo(172, -102); c.stroke();
    // tầng trệt cột trống
    c.fillStyle = '#4a5562'; c.fillRect(-172, -26, 344, 26); c.fillStyle = '#5f6b78'; c.fillRect(-172, -26, 344, 4);
    c.fillStyle = '#f4f1ea'; for (let x = -160; x < 172; x += 32) c.fillRect(x, -26, 7, 26);
    c.fillStyle = 'rgba(255,226,170,.5)'; c.fillRect(-34, -22, 60, 22);
    c.fillStyle = '#2f4a6a'; c.fillRect(-90, -54, 128, 22);
    koSign(c, -26, -43, 120, 18, '#2f4a6a', '#ffffff', '정부세종청사', 13);
    // bồn cây trước sảnh
    c.fillStyle = '#8a8f96'; for (const x of [-140, 60, 140]) { rr(c, x - 14, -12, 28, 12, 2); c.fill(); c.fillStyle = '#e8913a'; circ(c, x - 5, -14, 6); c.fill(); c.fillStyle = '#6aaa44'; circ(c, x + 5, -15, 6); c.fill(); c.fillStyle = '#8a8f96'; }
  },
  // văn phòng tư vấn pháp luật: mặt đá, bốn cột, trán tường tam giác có biểu tượng cán cân, bậc thềm
  sjLawCenter(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 106, 10); c.fill();
    c.fillStyle = '#d8d2c6'; c.fillRect(-96, -118, 192, 118); c.fillStyle = '#c4bcac'; c.fillRect(-96, -118, 192, 5);
    c.fillStyle = '#e8e2d6'; c.beginPath(); c.moveTo(-104, -112); c.lineTo(0, -154); c.lineTo(104, -112); c.closePath(); c.fill();
    c.fillStyle = '#c4bcac'; c.fillRect(-106, -114, 212, 6);
    c.strokeStyle = '#8a6a1a'; c.fillStyle = '#c9a230'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -146); c.lineTo(0, -120); c.moveTo(-16, -138); c.lineTo(16, -138); c.stroke();
    c.beginPath(); c.arc(-16, -128, 6, 0, Math.PI); c.fill(); c.beginPath(); c.arc(16, -128, 6, 0, Math.PI); c.fill();
    c.beginPath(); c.moveTo(-16, -138); c.lineTo(-21, -128); c.moveTo(-16, -138); c.lineTo(-11, -128); c.moveTo(16, -138); c.lineTo(11, -128); c.moveTo(16, -138); c.lineTo(21, -128); c.stroke();
    c.fillStyle = '#f4f1ea'; for (const x of [-72, -26, 26, 72]) { c.fillRect(x - 7, -104, 14, 86); c.fillStyle = '#ddd6c8'; c.fillRect(x - 10, -108, 20, 5); c.fillRect(x - 10, -20, 20, 4); c.fillStyle = '#f4f1ea'; }
    c.fillStyle = '#5a4a3a'; c.fillRect(-16, -74, 32, 56); c.fillStyle = 'rgba(255,226,170,.45)'; c.fillRect(-13, -70, 12, 52); c.fillRect(1, -70, 12, 52);
    c.fillStyle = '#7a96a6'; for (const x of [-49, 49]) { c.fillRect(x - 10, -84, 20, 26); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x - 10, -84, 6, 26); c.fillStyle = '#7a96a6'; }
    c.fillStyle = '#bdb5a5'; c.fillRect(-60, -16, 120, 6); c.fillStyle = '#cfc8bb'; c.fillRect(-70, -10, 140, 10);
    c.fillStyle = '#e8913a'; circ(c, -88, -8, 8); c.fill(); circ(c, 88, -8, 8); c.fill(); c.fillStyle = '#8a8f96'; c.fillRect(-96, -6, 16, 6); c.fillRect(80, -6, 16, 6);
  },
  // thư viện quốc gia Sejong: hộp kính thấp, mái trắng dày cong vút lên như trang sách đang lật, biển 국립세종도서관
  sjLibrary(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 140, 11); c.fill();
    c.fillStyle = '#5f8fb0'; c.fillRect(-128, -70, 256, 70); c.fillStyle = 'rgba(190,225,245,.4)'; for (let x = -124; x < 126; x += 20) c.fillRect(x, -66, 16, 62);
    c.fillStyle = 'rgba(255,240,200,.35)'; c.fillRect(-60, -66, 70, 62);
    c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.moveTo(-128, -70); c.lineTo(-96, -70); c.lineTo(-128, -24); c.closePath(); c.fill();
    // mặt kính dốc dưới phần mái vút lên
    c.fillStyle = '#6f9cbc'; c.beginPath(); c.moveTo(-30, -70); c.quadraticCurveTo(40, -82, 104, -134); c.lineTo(104, -70); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(200,230,250,.45)'; c.lineWidth = 1.2; for (let x = -10; x < 104; x += 16) { const t = (x + 30) / 134, yy = -70 - t * t * 64 - t * 8; c.beginPath(); c.moveTo(x, -70); c.lineTo(x, yy); c.stroke(); }
    c.fillStyle = 'rgba(255,240,200,.3)'; c.beginPath(); c.moveTo(20, -70); c.lineTo(20, -84); c.lineTo(60, -100); c.lineTo(60, -70); c.closePath(); c.fill();
    // mái cong
    c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(-138, -68); c.quadraticCurveTo(20, -84, 104, -150); c.quadraticCurveTo(122, -166, 140, -176); c.lineTo(140, -160); c.quadraticCurveTo(118, -146, 104, -134); c.quadraticCurveTo(24, -70, -138, -60); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-140, -74); c.quadraticCurveTo(20, -90, 104, -156); c.quadraticCurveTo(122, -172, 142, -182); c.lineTo(140, -176); c.quadraticCurveTo(122, -166, 104, -150); c.quadraticCurveTo(20, -84, -138, -68); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,160,175,.55)'; c.lineWidth = 1; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(-136 + k * 30, -72 - k * 1.2); c.quadraticCurveTo(30 + k * 6, -88 - k * 2, 108 + k * 8, -150 - k * 5); c.stroke(); }
    c.fillStyle = '#e8ecf0'; c.fillRect(100, -134, 8, 64); c.fillRect(-120, -64, 6, 64);
    koSign(c, -30, -48, 128, 18, '#ffffff', '#2f4a6a', '국립세종도서관', 12);
    c.fillStyle = '#3a4a56'; c.fillRect(40, -40, 40, 40); c.fillStyle = 'rgba(255,226,170,.55)'; c.fillRect(43, -37, 16, 37); c.fillRect(61, -37, 16, 37);
    c.fillStyle = '#cfc8bb'; c.fillRect(30, -4, 60, 4);
  },
  // trạm xe đạp công cộng: cột máy thuê xe xanh có màn hình, giá đỡ dài với năm xe, biển 어울링
  sjBikeStation(c) {
    c.fillStyle = 'rgba(30,40,50,.18)'; ell(c, 0, 4, 100, 9); c.fill();
    c.fillStyle = '#9aa3ad'; c.fillRect(-70, -6, 160, 6); c.fillStyle = '#7a8692'; c.fillRect(-70, -2, 160, 2);
    for (let k = 0; k < 4; k++) { const x = -48 + k * 38; c.fillStyle = '#5a6470'; c.fillRect(x - 2, -22, 4, 18); sjBike(c, x + 2, 0, k === 2 ? '#e8913a' : '#2bb35a'); }
    c.fillStyle = '#2b8a4a'; rr(c, -96, -94, 26, 94, 4); c.fill(); c.fillStyle = '#3fae5e'; c.fillRect(-96, -94, 8, 94);
    c.fillStyle = '#1f2a3a'; c.fillRect(-92, -78, 18, 16); c.fillStyle = '#5ad1ff'; c.fillRect(-90, -76, 14, 12);
    c.fillStyle = '#ffd24a'; circ(c, -83, -52, 3); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(-90, -42, 14, 3);
    koSign(c, -83, -106, 64, 20, '#2b8a4a', '#ffffff', '어울링', 14);
  },
  // trạm xe buýt nhanh: mái kính, vách kính, ghế, bảng tuyến; cột biển xanh 버스 전용 차로
  sjBusStop(c) {
    c.fillStyle = 'rgba(30,40,50,.18)'; ell(c, 0, 4, 84, 8); c.fill();
    c.fillStyle = '#5f6b78'; for (const x of [-64, 54]) c.fillRect(x, -100, 6, 100);
    c.fillStyle = 'rgba(170,210,235,.45)'; c.fillRect(-60, -92, 116, 80); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.2; c.strokeRect(-60, -92, 116, 80);
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(-60, -92); c.lineTo(-36, -92); c.lineTo(-60, -50); c.closePath(); c.fill();
    c.fillStyle = '#3a4250'; c.fillRect(-72, -108, 140, 10); c.fillStyle = '#2b6cb0'; c.fillRect(-72, -100, 140, 3);
    c.fillStyle = '#ffffff'; rr(c, -48, -84, 36, 46, 3); c.fill(); c.strokeStyle = '#2b6cb0'; c.lineWidth = 2; c.beginPath(); c.moveTo(-42, -74); c.lineTo(-30, -66); c.lineTo(-38, -56); c.lineTo(-22, -46); c.stroke();
    c.fillStyle = '#e5484d'; for (const [x, y] of [[-42, -74], [-30, -66], [-38, -56], [-22, -46]]) { circ(c, x, y, 2); c.fill(); }
    c.fillStyle = '#8a5a3a'; rr(c, -2, -30, 50, 6, 2); c.fill(); c.fillStyle = '#5f6b78'; c.fillRect(2, -24, 3, 24); c.fillRect(40, -24, 3, 24);
    c.fillStyle = '#5f6b78'; c.fillRect(74, -134, 5, 134);
    koSign(c, 76, -130, 104, 20, '#2b6cb0', '#ffffff', '버스 전용 차로', 12);
  },
  // biển đại lộ: tấm biển xanh viền trắng trên cột, dưới là mũi tên chỉ đường
  sjRoadSign(c) {
    c.fillStyle = 'rgba(30,40,50,.18)'; ell(c, 0, 3, 14, 4); c.fill();
    c.fillStyle = '#7a8692'; c.fillRect(-3, -112, 6, 112); c.fillStyle = '#9aa3ad'; c.fillRect(-3, -112, 2, 112);
    c.fillStyle = '#ffffff'; rr(c, -64, -142, 128, 34, 5); c.fill();
    koSign(c, 0, -125, 120, 28, '#2b6cb0', '#ffffff', '한누리대로', 16);
    c.fillStyle = '#2b6cb0'; rr(c, -26, -104, 52, 22, 3); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 1.4; rr(c, -24, -102, 48, 18, 2); c.stroke();
    ulArrow(c, -14, -93, 16, -93, '#ffffff', 3);
  },
  // luống hoa cánh bướm: hồng, trắng, đỏ tím trên thân mảnh
  sjCosmos(c) {
    c.fillStyle = 'rgba(30,50,30,.18)'; ell(c, 0, 2, 64, 9); c.fill();
    c.fillStyle = '#6a9a3a'; ell(c, 0, -2, 60, 12); c.fill();
    const cols = ['#f08cc0', '#ffffff', '#c8307a', '#f6b6d4', '#e0559a'];
    for (let k = 0; k < 26; k++) {
      const x = -54 + (k * 37) % 108, h = 30 + (k * 13) % 26, lean = ((k * 7) % 5 - 2) * 2.4, y0 = -2 + ((k * 5) % 7) - 3;
      c.strokeStyle = '#4f8a3a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x + lean * .3, y0 - h * .5, x + lean, y0 - h); c.stroke();
      c.strokeStyle = '#6aaa44'; c.lineWidth = .8; c.beginPath(); c.moveTo(x + lean * .2, y0 - h * .4); c.lineTo(x + lean * .2 - 6, y0 - h * .5); c.moveTo(x + lean * .3, y0 - h * .55); c.lineTo(x + lean * .3 + 6, y0 - h * .62); c.stroke();
    }
    for (let k = 0; k < 26; k++) {
      const x = -54 + (k * 37) % 108, h = 30 + (k * 13) % 26, lean = ((k * 7) % 5 - 2) * 2.4, y0 = -2 + ((k * 5) % 7) - 3;
      sjCosmosFlower(c, x + lean, y0 - h, 6 + (k % 3), cols[k % 5]);
    }
  },
  // bụi hoa mugunghwa: tán xanh đậm, hoa năm cánh hồng nhụy đỏ thẫm
  sjMugunghwa(c) {
    c.fillStyle = 'rgba(30,50,30,.2)'; ell(c, 0, 2, 38, 7); c.fill();
    c.fillStyle = '#6b4a30'; c.fillRect(-3, -24, 6, 24);
    for (const [x, y, r, col] of [[-20, -44, 20, '#3f7a34'], [20, -46, 20, '#3f7a34'], [0, -66, 24, '#4a8a3a'], [-12, -78, 16, '#5a9a42'], [12, -82, 16, '#5a9a42'], [0, -92, 12, '#6aaa4a']]) { c.fillStyle = col; circ(c, x, y, r); c.fill(); }
    for (const [x, y] of [[-24, -46], [22, -40], [-4, -62], [14, -74], [-16, -80], [4, -94], [26, -58], [-30, -60]]) {
      c.fillStyle = '#f6b6d4'; for (let k = 0; k < 5; k++) { const a = k * TAU / 5 - .3; ell(c, x + Math.cos(a) * 3.6, y + Math.sin(a) * 3.6, 4, 4); c.fill(); }
      c.fillStyle = '#b8204a'; circ(c, x, y, 2.4); c.fill(); c.fillStyle = '#ffe08a'; circ(c, x, y, .9); c.fill();
    }
  },
  // sân chơi trẻ em: tháp có mái, cầu trượt cong, thang leo, xích đu bên trái
  sjPlayground(c) {
    c.fillStyle = 'rgba(30,40,50,.16)'; ell(c, 0, 4, 110, 9); c.fill();
    // xích đu
    c.strokeStyle = '#e5484d'; c.lineWidth = 4; c.beginPath(); c.moveTo(-106, 0); c.lineTo(-92, -76); c.lineTo(-78, 0); c.moveTo(-60, 0); c.lineTo(-46, -76); c.lineTo(-32, 0); c.stroke();
    c.strokeStyle = '#3a4250'; c.lineWidth = 4; c.beginPath(); c.moveTo(-94, -76); c.lineTo(-44, -76); c.stroke();
    c.strokeStyle = '#7a8692'; c.lineWidth = 1.2; for (const x of [-82, -68, -64, -50]) { c.beginPath(); c.moveTo(x, -76); c.lineTo(x, -24); c.stroke(); }
    c.fillStyle = '#ffd24a'; c.fillRect(-84, -26, 18, 4); c.fillStyle = '#3f8ee0'; c.fillRect(-66, -26, 18, 4);
    // tháp
    c.fillStyle = '#3f8ee0'; for (const x of [-14, 30]) c.fillRect(x - 3, -92, 6, 92);
    c.fillStyle = '#ff9f43'; c.fillRect(-18, -52, 52, 8);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(-24, -90); c.lineTo(8, -118); c.lineTo(40, -90); c.closePath(); c.fill(); c.fillStyle = '#1f9a4a'; c.fillRect(-24, -92, 64, 4);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; for (let y = -44; y < -4; y += 10) { c.beginPath(); c.moveTo(-14, y); c.lineTo(30, y); c.stroke(); }
    c.strokeStyle = '#ff9f43'; c.lineWidth = 2; for (const x of [-6, 4, 14, 22]) { c.beginPath(); c.moveTo(x, -52); c.lineTo(x, -72); c.stroke(); } c.beginPath(); c.moveTo(-14, -72); c.lineTo(30, -72); c.stroke();
    // cầu trượt
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(30, -52); c.quadraticCurveTo(56, -46, 70, -20); c.quadraticCurveTo(80, -4, 100, -4); c.lineTo(100, 4); c.quadraticCurveTo(74, 4, 64, -16); c.quadraticCurveTo(52, -38, 30, -42); c.closePath(); c.fill();
    c.strokeStyle = '#e8a020'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(30, -52); c.quadraticCurveTo(56, -46, 70, -20); c.quadraticCurveTo(80, -4, 100, -4); c.stroke();
  },
  // xe đẩy em bé: mui màu xanh bạc hà, giỏ dưới, tay đẩy, bốn bánh
  sjStroller(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 2, 24, 5); c.fill();
    c.strokeStyle = '#5a6470'; c.lineWidth = 2; c.beginPath(); c.moveTo(-14, -6); c.lineTo(-4, -22); c.lineTo(10, -6); c.moveTo(-4, -22); c.lineTo(-20, -42); c.stroke();
    c.fillStyle = '#2b2f36'; rr(c, -24, -45, 8, 4, 2); c.fill();
    c.fillStyle = '#5ac8b0'; c.beginPath(); c.moveTo(-14, -24); c.lineTo(18, -24); c.quadraticCurveTo(20, -36, 12, -40); c.lineTo(-12, -40); c.closePath(); c.fill();
    c.fillStyle = '#3fae96'; c.beginPath(); c.moveTo(-14, -38); c.quadraticCurveTo(-14, -56, 4, -54); c.quadraticCurveTo(16, -52, 18, -38); c.closePath(); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 1; for (const a of [-.7, -.2, .3]) { c.beginPath(); c.moveTo(-4, -38); c.lineTo(-4 + Math.cos(a - 1.2) * 18, -38 + Math.sin(a - 1.2) * 16); c.stroke(); }
    c.fillStyle = '#f9d8c2'; circ(c, 8, -37, 4); c.fill(); c.fillStyle = '#fff6c8'; c.fillRect(-8, -36, 22, 6);
    c.fillStyle = '#5a6470'; c.fillRect(-10, -16, 20, 6);
    c.fillStyle = '#2b2f36'; for (const x of [-14, 10]) { circ(c, x, -5, 5); c.fill(); } c.fillStyle = '#c9ced6'; for (const x of [-14, 10]) { circ(c, x, -5, 1.8); c.fill(); }
  },
  // nhím gai: lưng nâu đầy gai, mặt kem mõm nhọn; đi thì chân lạch bạch, đứng yên thì hít hít và thỉnh thoảng cuộn tròn
  sjhedgehog(c, t, moving) {
    const curl = !moving && Math.sin(t * .6) > .72, step = moving ? Math.sin(t * 14) : 0, sniff = !moving && !curl ? Math.sin(t * 9) * .8 : 0;
    c.fillStyle = 'rgba(30,50,30,.2)'; ell(c, 0, 1, 13, 3); c.fill();
    if (curl) {
      c.fillStyle = '#6b4a30'; for (let k = 0; k < 18; k++) { const a = k * TAU / 18; c.beginPath(); c.moveTo(Math.cos(a) * 8, -9 + Math.sin(a) * 8); c.lineTo(Math.cos(a + .17) * 13, -9 + Math.sin(a + .17) * 13); c.lineTo(Math.cos(a + .34) * 8, -9 + Math.sin(a + .34) * 8); c.closePath(); c.fill(); }
      c.fillStyle = '#8a6242'; circ(c, 0, -9, 9); c.fill(); c.fillStyle = '#e8d4b0'; circ(c, 2, -6, 3); c.fill();
      return;
    }
    const bob = moving ? Math.abs(step) * .8 : 0;
    c.fillStyle = '#4a3020'; c.fillRect(-7 + step * 2, -3, 3, 3); c.fillRect(4 - step * 2, -3, 3, 3);
    c.save(); c.translate(0, -bob);
    c.fillStyle = '#e8d4b0'; ell(c, 2, -5, 11, 4); c.fill();
    c.fillStyle = '#6b4a30'; for (let k = 0; k < 11; k++) { const a = Math.PI + k * Math.PI / 10 - .1, bx = -2 + Math.cos(a) * 11, byy = -5 + Math.sin(a) * 9; c.beginPath(); c.moveTo(bx - 2.4, byy + 1); c.lineTo(-2 + Math.cos(a - .1) * 16, -5 + Math.sin(a - .1) * 13); c.lineTo(bx + 2.4, byy + 1); c.closePath(); c.fill(); }
    c.fillStyle = '#8a6242'; c.beginPath(); c.ellipse(-2, -6, 11, 8, 0, Math.PI, 0); c.fill(); c.fillRect(-13, -6, 22, 2);
    c.fillStyle = 'rgba(240,220,180,.5)'; for (let k = 0; k < 6; k++) { circ(c, -10 + k * 3.4, -10 - (k % 2) * 2, .8); c.fill(); }
    c.fillStyle = '#e8d4b0'; c.beginPath(); c.moveTo(6, -10); c.quadraticCurveTo(14, -9, 17 + sniff, -4); c.quadraticCurveTo(12, -1, 5, -2); c.closePath(); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 17.4 + sniff, -4.2, 1.4); c.fill(); circ(c, 10, -7, 1.2); c.fill();
    c.fillStyle = '#c9a888'; circ(c, 6, -10, 1.8); c.fill();
    c.restore();
  }
});
