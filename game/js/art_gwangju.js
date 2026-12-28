// Hình vẽ cho Vùng 30 (thành phố nghệ thuật Gwangju cuối thu): chị Soyoon người giám tuyển mặc áo đen cầm máy tính bảng, cô Daeun nhà thơ đội mũ nồi ôm sách,
// bà Bokrye danh ca pansori mặc hanbok cầm quạt, thầy Dohyun giáo sư triết đeo kính quàng khăn, ông Manseok bán khoai lang nướng đội mũ len cầm kẹp;
// tòa triển lãm Biennale mái xiên có băng rôn màu, Trung tâm Văn hóa châu Á mái cỏ với hộp kính lấy sáng, ngôi nhà gạch đỏ cũ phủ dây thường xuân,
// bức tường làng Chim cánh cụt treo đồng hồ cũ, xe khoai nướng thùng phuy, biển phố 충장로, giá vẽ, kệ hoa cúc, sân diễn pansori có bình phong và người đánh trống,
// góc muối kimchi với chậu đỏ, cây phong đỏ, cây bạch quả vàng, cây hồng còn chừa quả cho chim ác là, cỏ lau bạc, con sóc xám
Object.assign(LOOK, {
  curatorbaek: { skin: '#f8d5bd', hair: '#1f1a1d', style: 'bob', top: '#2b2f36', bot: '#c9a888', lanyard: '#e5484d', tablet: true },
  poetmoon: { skin: '#f6d3bb', hair: '#3a2420', style: 'long', top: '#8a3a3a', bot: '#3a3440', beret: '#6b4a30', muffler: '#e8c896', book: true },
  singerim: { skin: '#efc8a8', hair: '#dcd6ce', style: 'bun', top: '#f4efe4', bot: '#6a4a9a', hanbok: true, fan: true },
  profkwon: { skin: '#e8b996', hair: '#9a948e', style: 'short', top: '#6b5a4a', bot: '#3a3440', glasses: true, muffler: '#2f4a6a', book: true },
  gogumaoh: { skin: '#d9a27a', hair: '#dcd6ce', style: 'short', top: '#3a4a6a', bot: '#3a3440', beanie: '#c94a3a', apron: '#8a6242', tongs: true },
  gwc1: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#c9a888', bot: '#3a3440', muffler: '#e5484d', bag: '#6b4a30' },
  gwc2: { skin: '#e2b08c', hair: '#231c1c', style: 'short', top: '#4a5a3a', bot: '#2b2f36', beanie: '#3a4250' },
  gwc3: { skin: '#f9d8c2', hair: '#4a2e24', style: 'pony', top: '#e8913a', bot: '#3a4250', pack: '#2f6b4f' },
  gwc4: { skin: '#e2b08c', hair: '#dcd6ce', style: 'bun', top: '#8a3a5a', bot: '#5a4a3a', cane: true, muffler: '#c9a888' },
  gwc5: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#2f4a6a', bot: '#c9a888', phone: true },
  gwc6: { skin: '#f6d3bb', hair: '#2b2020', style: 'curly', top: '#d9b44a', bot: '#3a4250', beret: '#8a2b3a' },
  gwc7: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#7ac0e8', bot: '#3a4250', kid: true, beanie: '#ffd24a' },
  gws1: { skin: '#f8d5bd', hair: '#4a2e24', style: 'bob', top: '#f4efe4', bot: '#4a6a9a', beret: '#2f4a6a', apron: '#c9a888', palette: true, brush: true },
  gwa1: { skin: '#efc39f', hair: '#2b2020', style: 'curly', top: '#c94a3a', bot: '#5a4a3a', apron: '#3f8ee0', rgloves: true },
  gwa2: { skin: '#f1cdb3', hair: '#4a2e24', style: 'bun', top: '#7aa444', bot: '#3a3440', apron: '#ff9ac1', rgloves: true },
  gwk1: { skin: '#f9d8c2', hair: '#2b2020', style: 'pig', top: '#ff9ac1', bot: '#3a4250', kid: true, muffler: '#ffffff' },
  gwk2: { skin: '#e2b08c', hair: '#dcd6ce', style: 'short', top: '#3a5fa0', bot: '#3a3440', cap: '#6b4a30' }
});

// thêm đồ: găng tay cao su đỏ (muối kimchi), cây cọ vẽ ở tay trái
const _chibiBaseGW = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBaseGW(c, L, dir, t, walk);
  if (!(L.rgloves || L.brush) || dir === 'up') return;
  const side = dir === 'left' || dir === 'right';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob;
  const sw = walk ? Math.sin(t * 10) : 0, armY = by - 26;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.rgloves) {
    const pts = side ? [[.5 - sw * 2.5, armY + 11]] : [[-10, armY + 11 + sw * 1.8], [10, armY + 11 - sw * 1.8]];
    c.fillStyle = '#e5484d'; for (const [x, y] of pts) { circ(c, x, y, 3.2); c.fill(); rr(c, x - 2.8, y - 6.5, 5.6, 5, 1.5); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.4)'; for (const [x, y] of pts) { circ(c, x - 1, y - 1, 1); c.fill(); }
  }
  if (L.brush) {
    const hx = side ? .5 - sw * 2.5 : -10, hy = armY + 11 + (side ? 0 : sw * 1.8);
    c.translate(hx, hy); c.rotate(side ? -.9 : .5);
    c.fillStyle = '#c9a050'; c.fillRect(-.9, -12, 1.8, 13); c.fillStyle = '#9aa3ad'; c.fillRect(-1.2, -14.4, 2.4, 2.6);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(-1.2, -14.4); c.lineTo(0, -18.5); c.lineTo(1.2, -14.4); c.closePath(); c.fill();
  }
  c.restore();
};

// ───── hàm vẽ dùng chung ─────
// lá phong nhỏ năm cánh
function gwLeaf(c, x, y, s, col, rot) {
  c.save(); c.translate(x, y); c.rotate(rot || 0); star(c, 0, 0, s, s * .5, col);
  c.strokeStyle = shade(col, -.3); c.lineWidth = .6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, s * 1.1); c.stroke(); c.restore();
}
// quả hồng chín: tròn cam, đáy sẫm, tai xanh
function gwKaki(c, x, y, r) {
  c.fillStyle = '#e8601a'; circ(c, x, y, r); c.fill();
  c.fillStyle = '#f59a3a'; circ(c, x - r * .3, y - r * .3, r * .45); c.fill();
  c.fillStyle = '#4a6a2a'; c.beginPath(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; c.moveTo(x, y - r * .85); c.lineTo(x + Math.cos(a) * r * .6, y - r * .85 + Math.sin(a) * r * .25); } c.lineWidth = 1.4; c.strokeStyle = '#4a6a2a'; c.stroke();
}
// chim ác là: đen trắng, đuôi dài ánh xanh
function gwMagpie(c, x, y, flip) {
  c.save(); c.translate(x, y); if (flip) c.scale(-1, 1);
  c.fillStyle = '#2b3a5a'; c.beginPath(); c.moveTo(-6, -4); c.lineTo(-22, 2); c.lineTo(-21, 5); c.lineTo(-5, -1); c.closePath(); c.fill();
  c.fillStyle = '#1f1a1d'; ell(c, 0, -6, 8, 5); c.fill(); circ(c, 7, -11, 4); c.fill();
  c.fillStyle = '#ffffff'; ell(c, 1, -4, 4.6, 3); c.fill(); c.fillStyle = '#e8eef4'; ell(c, -2, -8, 4, 1.6); c.fill();
  c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(10, -12); c.lineTo(15, -10.5); c.lineTo(10, -9.5); c.closePath(); c.fill();
  c.fillStyle = '#ffffff'; circ(c, 8.4, -12, .9); c.fill();
  c.strokeStyle = '#3a3030'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, -1); c.lineTo(-1, 3); c.moveTo(3, -1); c.lineTo(3, 3); c.stroke();
  c.restore();
}
// cây phong cuối thu: tán đỏ cam đã thưa, cành trơ lộ ra, lá rụng dưới gốc
function gwMaple(c) {
  c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 38, 7); c.fill();
  for (let k = 0; k < 16; k++) { const a = k * 2.4, d = 10 + (k * 7) % 26; c.fillStyle = ['#c9452f', '#e8913a', '#b8322a', '#d9a03a'][k % 4]; ell(c, Math.cos(a) * d * 1.3, 2 + Math.sin(a) * d * .3, 3, 1.6); c.fill(); }
  c.fillStyle = '#4a3020'; c.fillRect(-6, -60, 12, 60); c.fillStyle = '#6b4a30'; c.fillRect(-6, -60, 4, 60);
  c.strokeStyle = '#4a3020'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -52); c.lineTo(-22, -82); c.moveTo(0, -56); c.lineTo(20, -88); c.moveTo(0, -60); c.lineTo(2, -110); c.stroke();
  c.lineWidth = 2; c.beginPath(); c.moveTo(-22, -82); c.lineTo(-38, -112); c.moveTo(20, -88); c.lineTo(36, -124); c.moveTo(2, -110); c.lineTo(-8, -150); c.moveTo(2, -112); c.lineTo(16, -146); c.stroke(); c.lineCap = 'butt';
  for (const [x, y, r, col] of [[-30, -96, 22, '#b8322a'], [26, -102, 22, '#c9452f'], [-4, -118, 26, '#d9542f'], [-18, -128, 16, '#e8763a'], [18, -130, 15, '#e8913a'], [6, -98, 14, '#a82a26']]) { c.fillStyle = col; circ(c, x, y, r); c.fill(); }
  for (const [x, y, r] of [[-8, -112, 7], [24, -114, 5], [-30, -112, 5]]) { c.fillStyle = 'rgba(120,150,190,.35)'; circ(c, x, y, r); c.fill(); }
  for (let k = 0; k < 14; k++) gwLeaf(c, -40 + (k * 23) % 80, -86 - (k * 17) % 56, 4, ['#f2a03a', '#ffd24a', '#e8601a'][k % 3], k);
}
// cây bạch quả (ginkgo): tán vàng rực hình bầu dục cao, thảm lá vàng dưới gốc
function gwGinkgoTree(c) {
  c.fillStyle = 'rgba(242,193,78,.55)'; ell(c, 0, 3, 44, 9); c.fill();
  c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, 2, 26, 5); c.fill();
  c.fillStyle = '#6b4a30'; c.fillRect(-5, -70, 10, 70); c.fillStyle = '#8a6242'; c.fillRect(-5, -70, 3, 70);
  for (const [x, y, r, col] of [[0, -88, 24, '#e8b030'], [-18, -104, 20, '#f2c14e'], [18, -108, 20, '#e8b030'], [0, -126, 22, '#f6d35a'], [-12, -146, 15, '#f2c14e'], [12, -148, 14, '#ffe07a'], [0, -162, 10, '#f6d35a']]) { c.fillStyle = col; circ(c, x, y, r); c.fill(); }
  c.fillStyle = 'rgba(255,250,210,.35)'; for (const [x, y] of [[-14, -120], [8, -140], [-20, -100], [14, -96]]) { ell(c, x, y, 6, 3); c.fill(); }
  c.fillStyle = '#ffd24a'; for (let k = 0; k < 18; k++) { c.save(); c.translate(-38 + (k * 29) % 76, (k * 7) % 8 - 2); c.rotate(k); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 3.4, -.9, .9); c.closePath(); c.fill(); c.restore(); }
}

Object.assign(ICONS, {
  // ── Mỹ thuật đương đại ──
  gwmodern(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#efe9dd'; c.fillRect(8, 10, 104, 74);
    c.fillStyle = '#2b2f36'; c.fillRect(20, 20, 58, 52); c.fillStyle = '#ffffff'; c.fillRect(23, 23, 52, 46);
    c.fillStyle = '#e5484d'; c.fillRect(23, 23, 26, 22); c.fillStyle = '#3f8ee0'; c.fillRect(54, 50, 21, 19); c.fillStyle = '#ffd24a'; c.fillRect(23, 58, 14, 11);
    c.fillStyle = '#2b2f36'; c.fillRect(49, 23, 4, 46); c.fillRect(23, 45, 52, 4); c.fillRect(37, 49, 3, 20); c.fillRect(53, 47, 22, 3);
    c.fillStyle = '#d8d2c6'; c.fillRect(84, 70, 22, 34); c.fillStyle = '#c4bcae'; c.fillRect(84, 70, 22, 4);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(95, 30); c.quadraticCurveTo(112, 48, 98, 70); c.quadraticCurveTo(84, 52, 95, 30); c.fill(); c.fillStyle = '#ff9f43'; circ(c, 95, 44, 6); c.fill();
    c.fillStyle = '#b8b0a0'; c.fillRect(4, 84, 112, 6);
  },
  gwinstall(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#3a3f4b'; c.fillRect(10, 10, 100, 92); c.fillStyle = '#4a505e'; c.beginPath(); c.moveTo(10, 102); c.lineTo(110, 102); c.lineTo(96, 84); c.lineTo(24, 84); c.closePath(); c.fill();
    const cols = ['#ff6b8a', '#ffd24a', '#5ad1ff', '#2bb35a', '#b38cf0', '#ff9f43'];
    for (let k = 0; k < 11; k++) { const x = 20 + k * 8.4, y = 30 + (k * 23) % 44; c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = .8; c.beginPath(); c.moveTo(x, 10); c.lineTo(x, y); c.stroke(); c.fillStyle = cols[k % 6]; circ(c, x, y, 4 + (k % 3)); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; circ(c, x - 1.4, y - 1.4, 1.4); c.fill(); }
    c.fillStyle = '#1f1a1d'; circ(c, 60, 78, 5); c.fill(); rr(c, 54, 82, 12, 18, 4); c.fill();
  },
  gwabstract(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#8a6242'; rr(c, 16, 10, 88, 88, 3); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(22, 16, 76, 76);
    c.fillStyle = '#3f8ee0'; circ(c, 46, 44, 16); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 82); c.bezierCurveTo(48, 60, 66, 92, 90, 58); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(70, 22); c.lineTo(92, 30); c.lineTo(74, 46); c.closePath(); c.fill();
    c.strokeStyle = '#2b2f36'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(60, 24); c.lineTo(84, 84); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#2bb35a'; for (const [x, y] of [[32, 26], [88, 72], [56, 70]]) { circ(c, x, y, 3); c.fill(); }
  },
  gwcurator(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#efe9dd'; c.fillRect(8, 10, 104, 80);
    c.fillStyle = '#c9a230'; rr(c, 50, 20, 52, 40, 2); c.fill(); c.fillStyle = '#9cc8e8'; c.fillRect(55, 25, 42, 30); c.fillStyle = '#6aaa44'; c.beginPath(); c.moveTo(55, 55); c.lineTo(70, 36); c.lineTo(82, 48); c.lineTo(90, 40); c.lineTo(97, 55); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(64, 66, 24, 8); c.fillStyle = '#9aa7b5'; c.fillRect(66, 68, 20, 2);
    c.fillStyle = '#2b2f36'; c.beginPath(); c.arc(30, 112, 20, Math.PI, 0); c.fill(); rr(c, 14, 74, 32, 34, 8); c.fill();
    c.fillStyle = '#f8d5bd'; circ(c, 30, 56, 12); c.fill(); c.fillStyle = '#1f1a1d'; c.beginPath(); c.arc(30, 54, 13, Math.PI, 0); c.fill(); c.fillRect(17, 54, 5, 10); c.fillRect(38, 54, 5, 10);
    c.strokeStyle = '#2b2f36'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, 82); c.lineTo(52, 66); c.stroke(); c.lineCap = 'butt'; c.fillStyle = '#f8d5bd'; circ(c, 53, 64, 4); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(24, 70); c.lineTo(30, 86); c.lineTo(36, 70); c.stroke(); c.fillStyle = '#ffffff'; c.fillRect(26, 86, 8, 10);
  },
  gwinterpret(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#8a6242'; rr(c, 10, 22, 64, 54, 2); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(15, 27, 54, 44);
    c.fillStyle = '#3f8ee0'; circ(c, 34, 46, 10); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(46, 38, 16, 22);
    c.strokeStyle = '#3a4250'; c.lineWidth = 6; circ(c, 62, 66, 18); c.stroke(); c.fillStyle = 'rgba(200,230,250,.45)'; circ(c, 62, 66, 15); c.fill();
    c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(75, 79); c.lineTo(92, 98); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#ffffff'; rr(c, 80, 8, 32, 26, 8); c.fill(); c.beginPath(); c.moveTo(88, 34); c.lineTo(94, 34); c.lineTo(84, 42); c.closePath(); c.fill();
    c.fillStyle = '#ff9f43'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 90, 22); c.fillStyle = '#2bb35a'; c.fillText('!', 104, 22);
  },
  gwinspire(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#ffe07a'; circ(c, 56, 44, 28); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 56, 44, 20); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, 46, 34, 7, 4); c.fill();
    c.fillStyle = '#9aa3ad'; rr(c, 44, 70, 24, 16, 3); c.fill(); c.fillStyle = '#7a8692'; c.fillRect(44, 75, 24, 2); c.fillRect(44, 80, 24, 2); c.fillStyle = '#5a6470'; rr(c, 50, 86, 12, 6, 3); c.fill();
    c.strokeStyle = '#ffb020'; c.lineWidth = 3; c.lineCap = 'round'; for (let k = 0; k < 7; k++) { const a = -Math.PI + k * Math.PI / 6; c.beginPath(); c.moveTo(56 + Math.cos(a) * 34, 44 + Math.sin(a) * 34); c.lineTo(56 + Math.cos(a) * 44, 44 + Math.sin(a) * 44); c.stroke(); } c.lineCap = 'butt';
    c.save(); c.translate(94, 84); c.rotate(.7); c.fillStyle = '#c9a050'; c.fillRect(-3, -30, 6, 30); c.fillStyle = '#9aa3ad'; c.fillRect(-3.4, -36, 6.8, 7); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(-3.4, -36); c.quadraticCurveTo(0, -48, 3.4, -36); c.fill(); c.restore();
    star(c, 20, 24, 7, 3, '#ff9ac1'); star(c, 100, 22, 6, 2.6, '#5ad1ff');
  },
  gwcritique(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#f4efe4'; rr(c, 12, 14, 80, 86, 3); c.fill(); c.strokeStyle = '#c9c2b4'; c.lineWidth = 1.4; rr(c, 12, 14, 80, 86, 3); c.stroke();
    c.fillStyle = '#2b2f36'; c.fillRect(20, 22, 64, 9); c.fillStyle = '#9cc8e8'; c.fillRect(20, 36, 28, 22); c.fillStyle = '#e5484d'; circ(c, 34, 47, 6); c.fill();
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 4; k++) c.fillRect(52, 38 + k * 6, 32, 2.4); for (let k = 0; k < 4; k++) c.fillRect(20, 64 + k * 7, 64, 2.4);
    for (let k = 0; k < 5; k++) star(c, 24 + k * 13, 94, 5, 2.2, k < 3 ? '#ffb020' : '#d8d2c6');
    c.save(); c.translate(100, 70); c.rotate(.5); c.fillStyle = '#e5484d'; rr(c, -4, -34, 8, 36, 2); c.fill(); c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(-4, 2); c.lineTo(4, 2); c.lineTo(0, 12); c.closePath(); c.fill(); c.restore();
  },
  gwcollection(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#c9a888'; c.fillRect(10, 10, 100, 92); c.fillStyle = '#8a6242'; for (const y of [48, 98]) c.fillRect(10, y, 100, 5);
    c.fillStyle = '#6b4a30'; rr(c, 16, 16, 30, 32, 2); c.fill(); c.fillStyle = '#7ac0e8'; c.fillRect(20, 20, 22, 24); c.fillStyle = '#e8913a'; circ(c, 31, 30, 6); c.fill();
    c.fillStyle = '#c9a230'; rr(c, 52, 22, 26, 26, 2); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(56, 26, 18, 18); c.fillStyle = '#b8322a'; c.fillRect(60, 30, 10, 10);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(90, 48); c.quadraticCurveTo(80, 36, 88, 24); c.lineTo(96, 24); c.quadraticCurveTo(104, 36, 94, 48); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(86, 32, 12, 2);
    c.fillStyle = '#e8d4b0'; c.fillRect(20, 60, 22, 38); c.fillRect(48, 64, 26, 34); c.fillStyle = '#d0b890'; c.fillRect(80, 58, 24, 40);
    c.fillStyle = '#ffffff'; rr(c, 82, 72, 18, 10, 2); c.fill(); c.fillStyle = '#e5484d'; circ(c, 85, 77, 1.6); c.fill();
  },
  gwsymbol(c) {
    shadow(c, 48, 110);
    c.save(); c.translate(32, 58);
    c.fillStyle = '#ffffff'; ell(c, 0, 0, 20, 12); c.fill(); circ(c, 16, -8, 8); c.fill();
    c.fillStyle = '#e6ecf2'; c.beginPath(); c.moveTo(-6, -4); c.quadraticCurveTo(-4, -30, 14, -32); c.quadraticCurveTo(8, -12, 6, -2); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(23, -9); c.lineTo(30, -7); c.lineTo(23, -5); c.closePath(); c.fill(); c.fillStyle = '#2b2f36'; circ(c, 18, -10, 1.6); c.fill();
    c.strokeStyle = '#4f8a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(28, -6); c.lineTo(38, 4); c.stroke(); c.fillStyle = '#6aaa44'; for (const [x, y] of [[32, -2], [35, 2]]) { ell(c, x, y, 3, 1.6); c.fill(); }
    c.restore();
    c.fillStyle = '#3a4250'; c.fillRect(64, 50, 12, 4); c.fillRect(64, 60, 12, 4);
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(98, 76); c.bezierCurveTo(78, 62, 82, 40, 98, 50); c.bezierCurveTo(114, 40, 118, 62, 98, 76); c.fill();
  },
  // ── Văn học và nhà văn ──
  gwliterature(c) {
    shadow(c, 46, 110);
    for (const [y, col, w] of [[86, '#3f6fa0', 80], [72, '#c94a3a', 74], [58, '#2f8a5a', 78], [44, '#d9b44a', 70]]) { c.fillStyle = col; rr(c, 60 - w / 2, y, w, 14, 2); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(60 + w / 2 - 6, y + 2, 4, 10); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(60 - w / 2 + 6, y + 4, w - 20, 2); }
    c.save(); c.translate(86, 30); c.rotate(.6); c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(14, -10, 2, 10); c.lineTo(-2, 10); c.quadraticCurveTo(-8, -10, 0, -30); c.fill();
    c.strokeStyle = '#9a8f80'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, -26); c.lineTo(0, 16); c.stroke(); c.fillStyle = '#2b2f36'; c.beginPath(); c.moveTo(-1.6, 12); c.lineTo(1.6, 12); c.lineTo(0, 20); c.closePath(); c.fill(); c.restore();
  },
  gwnovelist(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#fffaf0'; c.save(); c.translate(40, 34); c.rotate(-.12); c.fillRect(-16, -22, 34, 44); c.fillStyle = '#9aa7b5'; for (let k = 0; k < 6; k++) c.fillRect(-12, -16 + k * 6, 26, 2); c.restore();
    c.fillStyle = '#3a4250'; rr(c, 16, 62, 76, 34, 6); c.fill(); c.fillStyle = '#2b2f36'; rr(c, 24, 48, 60, 18, 3); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(30, 40, 48, 12);
    c.fillStyle = '#c9ced6'; for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) { circ(c, 26 + k * 9 + r * 2, 72 + r * 8, 3); c.fill(); }
    c.fillStyle = '#ffffff'; rr(c, 92, 66, 18, 22, 4); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.beginPath(); c.arc(110, 76, 5, -1.2, 1.2); c.stroke(); c.fillStyle = '#6b4226'; c.fillRect(94, 68, 14, 5);
    c.strokeStyle = 'rgba(160,160,160,.6)'; c.lineWidth = 1.6; for (const x of [98, 104]) { c.beginPath(); c.moveTo(x, 62); c.quadraticCurveTo(x + 4, 54, x, 46); c.stroke(); }
  },
  gwcharacter(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#c94a3a'; c.beginPath(); c.moveTo(6, 84); c.lineTo(60, 92); c.lineTo(114, 84); c.lineTo(114, 92); c.lineTo(60, 100); c.lineTo(6, 92); c.closePath(); c.fill();
    c.fillStyle = '#fffaf0'; c.beginPath(); c.moveTo(10, 80); c.quadraticCurveTo(36, 72, 60, 86); c.lineTo(60, 94); c.quadraticCurveTo(36, 82, 10, 88); c.closePath(); c.fill(); c.beginPath(); c.moveTo(110, 80); c.quadraticCurveTo(84, 72, 60, 86); c.lineTo(60, 94); c.quadraticCurveTo(84, 82, 110, 88); c.closePath(); c.fill();
    for (const [x, h, col, hair] of [[34, 46, '#3f8ee0', '#2b2020'], [60, 54, '#e8913a', '#4a2e24'], [86, 44, '#2bb35a', '#1f1a1d']]) {
      c.fillStyle = col; rr(c, x - 9, 80 - h + 20, 18, h - 22, 6); c.fill();
      c.fillStyle = '#f8d5bd'; circ(c, x, 80 - h + 12, 10); c.fill(); c.fillStyle = hair; c.beginPath(); c.arc(x, 80 - h + 10, 10.5, Math.PI, 0); c.fill();
      c.fillStyle = '#2b2020'; circ(c, x - 3.4, 80 - h + 14, 1.3); c.fill(); circ(c, x + 3.4, 80 - h + 14, 1.3); c.fill();
    }
    star(c, 16, 26, 6, 2.6, '#ffd24a'); star(c, 104, 30, 5, 2.2, '#ff9ac1');
  },
  gwending(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#6b4a30'; rr(c, 18, 20, 84, 80, 4); c.fill();
    c.fillStyle = '#fffaf0'; c.fillRect(24, 24, 72, 70);
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 4; k++) c.fillRect(32, 32 + k * 8, 56, 2.4);
    c.fillStyle = '#e8913a'; c.beginPath(); c.arc(60, 82, 18, Math.PI, 0); c.fill(); c.fillStyle = '#5a8ab0'; c.fillRect(30, 82, 60, 10);
    c.fillStyle = '#2b2f36'; c.font = `bold 15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('끝', 60, 72);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(84, 18); c.lineTo(94, 18); c.lineTo(94, 46); c.lineTo(89, 40); c.lineTo(84, 46); c.closePath(); c.fill();
  },
  gwmetaphor(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(28, 82); c.bezierCurveTo(4, 64, 10, 36, 28, 48); c.bezierCurveTo(46, 36, 52, 64, 28, 82); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, 20, 52, 4, 2.6); c.fill();
    c.fillStyle = '#3a4250'; c.fillRect(54, 54, 12, 4); c.fillRect(54, 64, 12, 4);
    gwLeaf(c, 92, 56, 22, '#d9542f', .3);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.4; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(92, 82); c.quadraticCurveTo(104, 94, 96, 104); c.stroke(); c.setLineDash([]);
  },
  gwstyle(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#fffaf0'; rr(c, 10, 24, 100, 70, 4); c.fill(); c.strokeStyle = '#d8d0c0'; c.lineWidth = 1.2; rr(c, 10, 24, 100, 70, 4); c.stroke();
    c.strokeStyle = '#2b4a7a'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(20, 50); for (let x = 20; x < 80; x += 10) c.bezierCurveTo(x + 3, 38, x + 7, 62, x + 10, 50); c.stroke();
    c.beginPath(); c.moveTo(20, 74); for (let x = 20; x < 64; x += 11) c.bezierCurveTo(x + 2, 64, x + 9, 82, x + 11, 74); c.stroke(); c.lineCap = 'butt';
    c.save(); c.translate(84, 76); c.rotate(-.8); c.fillStyle = '#1f2a3a'; rr(c, -5, -46, 10, 36, 4); c.fill(); c.fillStyle = '#c9a230'; c.fillRect(-5, -16, 10, 4);
    c.fillStyle = '#c9a230'; c.beginPath(); c.moveTo(-5, -12); c.lineTo(5, -12); c.lineTo(0, 4); c.closePath(); c.fill(); c.strokeStyle = '#1f2a3a'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, -8); c.lineTo(0, 2); c.stroke(); c.restore();
  },
  gwpoet(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#2b3a5a'; rr(c, 10, 10, 100, 92, 6); c.fill();
    c.fillStyle = '#fff2c0'; circ(c, 88, 30, 13); c.fill(); c.fillStyle = '#2b3a5a'; circ(c, 94, 26, 11); c.fill();
    c.fillStyle = '#ffffff'; for (const [x, y] of [[24, 22], [60, 18], [40, 34], [104, 56]]) { circ(c, x, y, 1.4); c.fill(); }
    c.fillStyle = '#fffaf0'; c.save(); c.translate(48, 70); c.rotate(-.06); c.fillRect(-28, -24, 56, 46);
    c.fillStyle = '#6a5a8a'; c.fillRect(-20, -16, 30, 2.4); c.fillRect(-20, -8, 38, 2.4); c.fillRect(-20, 4, 26, 2.4); c.fillRect(-20, 12, 34, 2.4); c.restore();
    c.save(); c.translate(88, 74); c.rotate(.5); c.fillStyle = '#e8d4b0'; c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(12, -10, 2, 8); c.lineTo(-2, 8); c.quadraticCurveTo(-8, -10, 0, -30); c.fill(); c.fillStyle = '#2b2f36'; c.beginPath(); c.moveTo(-1.6, 8); c.lineTo(1.6, 8); c.lineTo(0, 16); c.closePath(); c.fill(); c.restore();
  },
  gwessay(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#e8d4b0'; rr(c, 10, 22, 64, 80, 3); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(16, 26, 56, 72);
    c.fillStyle = '#c94a3a'; c.fillRect(10, 22, 6, 80);
    c.strokeStyle = '#c9c2b4'; c.lineWidth = 1; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(20, 36 + k * 8); c.lineTo(68, 36 + k * 8); c.stroke(); }
    c.fillStyle = '#6b5a4a'; for (let k = 0; k < 6; k++) c.fillRect(22, 33 + k * 8, 18 + (k * 13) % 26, 2);
    c.fillStyle = '#ffffff'; rr(c, 80, 62, 28, 32, 6); c.fill(); c.fillStyle = '#c9a060'; c.fillRect(82, 64, 24, 8); c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.beginPath(); c.arc(108, 78, 6, -1.2, 1.2); c.stroke();
    c.fillStyle = '#e8d4b0'; ell(c, 94, 96, 18, 4); c.fill();
    c.strokeStyle = 'rgba(170,170,170,.6)'; c.lineWidth = 1.6; for (const x of [88, 98]) { c.beginPath(); c.moveTo(x, 58); c.quadraticCurveTo(x + 4, 50, x, 42); c.stroke(); }
  },
  gwclassic(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#c9a060'; rr(c, 22, 14, 70, 90, 2); c.fill(); c.fillStyle = '#b08a4a'; c.fillRect(22, 14, 70, 4);
    c.fillStyle = '#fff6dc'; c.fillRect(56, 24, 22, 52); c.strokeStyle = '#8a6a3a'; c.lineWidth = 1; c.strokeRect(56, 24, 22, 52);
    c.fillStyle = '#5a4a3a'; for (let k = 0; k < 5; k++) c.fillRect(64, 30 + k * 9, 6, 5);
    c.strokeStyle = '#b8322a'; c.lineWidth = 1.6; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(22, 22 + k * 19); c.lineTo(32, 22 + k * 19); c.stroke(); } c.beginPath(); c.moveTo(30, 14); c.lineTo(30, 104); c.stroke();
    c.strokeStyle = '#6aaa44'; c.lineWidth = 2.4; c.beginPath(); c.arc(60, 70, 46, 2.3, 2.9); c.stroke(); c.beginPath(); c.arc(60, 70, 46, .25, .85); c.stroke();
    c.fillStyle = '#7aa444'; for (const a of [2.4, 2.6, 2.8, .35, .55, .75]) { ell(c, 60 + Math.cos(a) * 46, 70 + Math.sin(a) * 46, 5, 2.4); c.fill(); }
  },
  // ── Pansori và quốc nhạc ──
  gwpansori(c) {
    shadow(c, 48, 110);
    c.save(); c.translate(42, 70); c.rotate(-.3);
    c.fillStyle = '#f7f1df'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 40, -Math.PI * .92, -Math.PI * .08); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(0, -22, 10, Math.PI, 0); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(0, -22, 10, 0, Math.PI); c.fill();
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 1.2; for (let i = 0; i <= 8; i++) { const a = -Math.PI * .92 + i * Math.PI * .84 / 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 40, Math.sin(a) * 40); c.stroke(); }
    c.fillStyle = '#6b4a2e'; c.fillRect(-2, 0, 4, 10); c.restore();
    c.fillStyle = '#b8322a'; ell(c, 86, 82, 24, 16); c.fill(); c.fillStyle = '#f4e8cc'; ell(c, 86, 76, 22, 8); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 2; ell(c, 86, 76, 22, 8); c.stroke();
    c.fillStyle = '#ffd24a'; for (let k = 0; k < 6; k++) { circ(c, 66 + k * 8, 86, 1.6); c.fill(); }
  },
  gwdrummer(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#b8322a'; ell(c, 56, 70, 36, 28); c.fill(); c.fillStyle = '#8a2420'; ell(c, 56, 78, 34, 20); c.fill();
    c.fillStyle = '#f4e8cc'; ell(c, 44, 66, 14, 26); c.fill(); c.strokeStyle = '#3a2a20'; c.lineWidth = 2; ell(c, 44, 66, 14, 26); c.stroke();
    c.fillStyle = '#ffd24a'; for (let k = 0; k < 9; k++) { circ(c, 64 + Math.cos(-1.2 + k * .3) * 22, 70 + Math.sin(-1.2 + k * .3) * 24, 2); c.fill(); }
    c.save(); c.translate(90, 40); c.rotate(-.7); c.fillStyle = '#c9a060'; rr(c, -3, -28, 6, 40, 3); c.fill(); c.restore();
    c.strokeStyle = '#ff9f43'; c.lineWidth = 2.4; c.lineCap = 'round'; for (const [x0, y0, x1, y1] of [[28, 30, 20, 20], [40, 26, 38, 14], [16, 44, 6, 40]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } c.lineCap = 'butt';
  },
  gwsinger(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#6a4a9a'; c.beginPath(); c.moveTo(38, 108); c.quadraticCurveTo(44, 70, 60, 64); c.quadraticCurveTo(76, 70, 82, 108); c.closePath(); c.fill();
    c.fillStyle = '#f4efe4'; rr(c, 44, 54, 32, 24, 8); c.fill(); c.fillStyle = '#b8322a'; c.beginPath(); c.moveTo(60, 60); c.lineTo(54, 76); c.lineTo(60, 72); c.lineTo(64, 78); c.closePath(); c.fill();
    c.fillStyle = '#efc8a8'; circ(c, 60, 40, 14); c.fill(); c.fillStyle = '#dcd6ce'; c.beginPath(); c.arc(60, 37, 15, Math.PI, 0); c.fill(); circ(c, 60, 22, 6); c.fill();
    c.fillStyle = '#3a2a20'; circ(c, 55, 42, 1.4); c.fill(); circ(c, 65, 42, 1.4); c.fill(); c.fillStyle = '#b8322a'; ell(c, 60, 48, 3.4, 2.6); c.fill();
    c.save(); c.translate(86, 58); c.rotate(.4); c.fillStyle = '#f7f1df'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 20, -Math.PI * .92, -Math.PI * .08); c.closePath(); c.fill(); c.strokeStyle = '#8a5a3a'; c.lineWidth = 1; for (let i = 0; i <= 5; i++) { const a = -Math.PI * .92 + i * Math.PI * .84 / 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 20, Math.sin(a) * 20); c.stroke(); } c.restore();
    c.fillStyle = '#3f8ee0'; for (const [x, y] of [[22, 30], [30, 18]]) { circ(c, x, y, 4); c.fill(); c.fillRect(x + 2.6, y - 14, 1.8, 14); }
  },
  gwcheer(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#ffd24a'; rr(c, 10, 12, 92, 40, 16); c.fill(); c.beginPath(); c.moveTo(30, 50); c.lineTo(42, 50); c.lineTo(26, 64); c.closePath(); c.fill();
    c.fillStyle = '#b8322a'; c.font = `22px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('얼씨구!', 56, 33);
    c.fillStyle = '#f0c8a8'; for (const [x, r] of [[66, -.4], [92, .4]]) { c.save(); c.translate(x, 86); c.rotate(r); rr(c, -9, -16, 18, 26, 8); c.fill(); for (let k = 0; k < 4; k++) { rr(c, -9 + k * 4.6, -24, 4.4, 12, 2); c.fill(); } c.restore(); }
    c.strokeStyle = '#ff9f43'; c.lineWidth = 2.4; c.lineCap = 'round'; for (const [x0, y0, x1, y1] of [[79, 62, 79, 54], [70, 64, 66, 58], [88, 64, 92, 58]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } c.lineCap = 'butt';
  },
  gwmaster(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(42, 8); c.lineTo(54, 8); c.lineTo(62, 46); c.lineTo(50, 46); c.closePath(); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(78, 8); c.lineTo(66, 8); c.lineTo(58, 46); c.lineTo(70, 46); c.closePath(); c.fill();
    c.fillStyle = '#c9a230'; circ(c, 60, 70, 30); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 60, 70, 24); c.fill();
    star(c, 60, 70, 15, 6.4, '#fff2a8'); c.strokeStyle = '#c9a230'; c.lineWidth = 1.6; circ(c, 60, 70, 20); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, 48, 58, 6, 3); c.fill();
  },
  gwfull(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; circ(c, 56, 56, 40); c.fill(); c.strokeStyle = '#3a4250'; c.lineWidth = 5; circ(c, 56, 56, 40); c.stroke();
    c.fillStyle = 'rgba(232,145,58,.45)'; c.beginPath(); c.moveTo(56, 56); c.arc(56, 56, 35, -Math.PI / 2 + Math.PI / 3, -Math.PI / 2 + Math.PI * 2 * 6 / 12); c.closePath(); c.fill();
    c.fillStyle = '#3a4250'; for (let k = 0; k < 12; k++) { const a = k * TAU / 12; circ(c, 56 + Math.cos(a) * 32, 56 + Math.sin(a) * 32, k % 3 ? 1.4 : 2.6); c.fill(); }
    c.strokeStyle = '#3a4250'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(56, 56); c.lineTo(56, 32); c.moveTo(56, 56); c.lineTo(42, 66); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#3f8ee0'; for (const [x, y] of [[96, 92], [108, 80]]) { circ(c, x, y, 5); c.fill(); c.fillRect(x + 3.4, y - 18, 2, 18); } c.fillRect(98, 74, 12, 2.4);
  },
  gwgugak(c) {
    shadow(c, 50, 110);
    c.save(); c.translate(60, 64); c.rotate(-.32);
    c.fillStyle = '#8a5a2a'; rr(c, -52, -14, 104, 28, 10); c.fill(); c.fillStyle = '#b07a3a'; rr(c, -50, -12, 100, 20, 8); c.fill();
    c.strokeStyle = '#f4efe4'; c.lineWidth = .9; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(-46, -9 + k * 2.6); c.lineTo(46, -9 + k * 2.6); c.stroke(); }
    c.fillStyle = '#f4e8cc'; for (let k = 0; k < 8; k++) { const x = -26 + k * 7 + (k % 2) * 3; c.beginPath(); c.moveTo(x - 2.4, -9 + k * 2.6 + 3); c.lineTo(x, -9 + k * 2.6 - 3); c.lineTo(x + 2.4, -9 + k * 2.6 + 3); c.closePath(); c.fill(); }
    c.fillStyle = '#5a3a1a'; c.fillRect(42, -12, 6, 22); c.strokeStyle = '#b8322a'; c.lineWidth = 2; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(48, -6 + k * 4); c.quadraticCurveTo(58, -4 + k * 4, 54, 6 + k * 4); c.stroke(); }
    c.restore();
    c.fillStyle = '#3f8ee0'; circ(c, 24, 28, 4.6); c.fill(); c.fillRect(27.4, 12, 2, 16);
  },
  gwmelody(c) {
    shadow(c, 48, 110);
    c.strokeStyle = '#b8322a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(8, 70); c.bezierCurveTo(30, 30, 50, 100, 70, 60); c.bezierCurveTo(86, 28, 100, 64, 112, 44); c.stroke();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 2; c.beginPath(); c.moveTo(8, 82); c.bezierCurveTo(30, 52, 50, 112, 70, 74); c.bezierCurveTo(86, 44, 100, 80, 112, 60); c.stroke(); c.lineCap = 'butt';
    for (const [x, y, col] of [[26, 46, '#ffb020'], [58, 74, '#2bb35a'], [90, 38, '#ff6b8a']]) { c.fillStyle = col; ell(c, x, y, 6, 4.6); c.fill(); c.fillRect(x + 4, y - 22, 2.4, 22); c.beginPath(); c.moveTo(x + 6.4, y - 22); c.quadraticCurveTo(x + 14, y - 16, x + 12, y - 8); c.lineTo(x + 6.4, y - 14); c.fill(); }
  },
  gwhandon(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#6a4a9a'; c.beginPath(); c.arc(32, 112, 22, Math.PI, 0); c.fill(); c.fillStyle = '#efc8a8'; circ(c, 32, 70, 14); c.fill(); c.fillStyle = '#dcd6ce'; c.beginPath(); c.arc(32, 67, 15, Math.PI, 0); c.fill(); circ(c, 32, 52, 5); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(90, 112, 17, Math.PI, 0); c.fill(); c.fillStyle = '#f9d8c2'; circ(c, 90, 80, 11); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(90, 77, 12, Math.PI, 0); c.fill();
    c.save(); c.translate(60, 46); c.rotate(-.1); c.fillStyle = '#f7f1df'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 18, -Math.PI * .92, -Math.PI * .08); c.closePath(); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.arc(0, -10, 4.6, Math.PI, 0); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(0, -10, 4.6, 0, Math.PI); c.fill(); c.restore();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(40, 26); c.quadraticCurveTo(60, 10, 82, 28); c.stroke(); c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(86, 32); c.lineTo(78, 22); c.lineTo(88, 22); c.closePath(); c.fill();
  },
  // ── Triết học và đạo đức ──
  gwphilosophy(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#8a8f96'; rr(c, 20, 90, 80, 14, 2); c.fill(); c.fillStyle = '#a8adb4'; c.fillRect(20, 90, 80, 4);
    c.fillStyle = '#b8bec6'; c.beginPath(); c.moveTo(40, 90); c.quadraticCurveTo(34, 60, 52, 50); c.lineTo(70, 52); c.quadraticCurveTo(82, 70, 80, 90); c.closePath(); c.fill();
    c.fillStyle = '#a0a6ae'; rr(c, 52, 70, 34, 10, 5); c.fill(); rr(c, 76, 74, 10, 16, 4); c.fill();
    c.fillStyle = '#b8bec6'; c.save(); c.translate(64, 56); c.rotate(.5); rr(c, -5, -4, 10, 26, 5); c.fill(); c.restore();
    c.fillStyle = '#c8ced6'; circ(c, 58, 34, 14); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, 52, 28, 5, 3); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 92, 22, 9); c.fill(); circ(c, 82, 34, 4); c.fill(); circ(c, 76, 42, 2.4); c.fill();
    c.fillStyle = '#6a5a8a'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 92, 23);
  },
  gwethics(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#6b4a30'; c.beginPath(); c.moveTo(48, 104); c.lineTo(60, 84); c.lineTo(72, 104); c.closePath(); c.fill(); c.fillRect(57, 30, 6, 56);
    c.fillStyle = '#c9a230'; c.fillRect(16, 32, 88, 5); circ(c, 60, 28, 5); c.fill();
    c.strokeStyle = '#c9a230'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(22, 36); c.lineTo(14, 60); c.moveTo(22, 36); c.lineTo(30, 60); c.moveTo(98, 36); c.lineTo(90, 60); c.moveTo(98, 36); c.lineTo(106, 60); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(22, 60, 10, 0, Math.PI); c.fill(); c.beginPath(); c.arc(98, 60, 10, 0, Math.PI); c.fill();
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(22, 58); c.bezierCurveTo(12, 50, 15, 40, 22, 46); c.bezierCurveTo(29, 40, 32, 50, 22, 58); c.fill();
    c.fillStyle = '#3f6fa0'; rr(c, 90, 44, 16, 14, 2); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(97, 45, 1.6, 12);
  },
  gwmoral(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 10); c.lineTo(100, 24); c.quadraticCurveTo(100, 80, 60, 104); c.quadraticCurveTo(20, 80, 20, 24); c.closePath(); c.fill();
    c.fillStyle = '#3fc46a'; c.beginPath(); c.moveTo(60, 18); c.lineTo(92, 29); c.quadraticCurveTo(92, 76, 60, 96); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 78); c.bezierCurveTo(34, 60, 40, 32, 60, 46); c.bezierCurveTo(80, 32, 86, 60, 60, 78); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(50, 56); c.lineTo(58, 64); c.lineTo(72, 48); c.stroke(); c.lineCap = 'butt';
  },
  gwconscience(c) {
    shadow(c, 40, 110);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 4; ell(c, 60, 18, 22, 6); c.stroke();
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(60, 100); c.bezierCurveTo(10, 70, 18, 22, 60, 42); c.bezierCurveTo(102, 22, 110, 70, 60, 100); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, 40, 46, 8, 5); c.fill();
    c.strokeStyle = '#7a2a3a'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.arc(48, 60, 5, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.beginPath(); c.arc(72, 60, 5, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    c.beginPath(); c.arc(60, 70, 8, .3, Math.PI - .3); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#ffb0c0'; ell(c, 42, 70, 5, 3); c.fill(); ell(c, 78, 70, 5, 3); c.fill();
  },
  gwbelief(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#7a8a9a'; c.beginPath(); c.moveTo(8, 104); c.lineTo(52, 40); c.lineTo(70, 60); c.lineTo(84, 48); c.lineTo(114, 104); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(42, 54); c.lineTo(52, 40); c.lineTo(62, 52); c.lineTo(56, 50); c.lineTo(50, 56); c.closePath(); c.fill();
    c.fillStyle = '#5a6a7a'; c.beginPath(); c.moveTo(52, 40); c.lineTo(70, 60); c.lineTo(84, 48); c.lineTo(114, 104); c.lineTo(80, 104); c.closePath(); c.fill();
    c.fillStyle = '#3a3030'; c.fillRect(51, 8, 3, 34);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(54, 8); c.quadraticCurveTo(68, 4, 80, 12); c.quadraticCurveTo(68, 18, 54, 24); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; star(c, 66, 14, 4, 1.8, '#ffd24a');
  },
  gwdilemma(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#c9b89a'; c.beginPath(); c.moveTo(50, 110); c.lineTo(58, 70); c.lineTo(20, 30); c.lineTo(34, 26); c.lineTo(60, 58); c.lineTo(86, 26); c.lineTo(100, 30); c.lineTo(62, 70); c.lineTo(70, 110); c.closePath(); c.fill();
    c.fillStyle = '#6b4a30'; c.fillRect(57, 18, 6, 50);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(56, 22); c.lineTo(26, 22); c.lineTo(18, 30); c.lineTo(26, 38); c.lineTo(56, 38); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(64, 30); c.lineTo(94, 30); c.lineTo(102, 38); c.lineTo(94, 46); c.lineTo(64, 46); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(30, 29, 20, 2.4); c.fillRect(70, 37, 20, 2.4);
    c.fillStyle = '#ffd24a'; circ(c, 60, 94, 10); c.fill(); c.fillStyle = '#b8322a'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 60, 95);
  },
  gwjustice(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#2b4a7a'; c.beginPath(); c.moveTo(42, 106); c.lineTo(60, 92); c.lineTo(78, 106); c.closePath(); c.fill(); c.fillRect(57, 26, 6, 70);
    c.fillStyle = '#c9ced6'; c.save(); c.translate(60, 52); c.fillRect(-46, -3, 92, 6); c.restore(); circ(c, 60, 24, 6); c.fill();
    c.strokeStyle = '#9aa3ad'; c.lineWidth = 1.6; for (const x of [18, 102]) { c.beginPath(); c.moveTo(x, 54); c.lineTo(x - 10, 78); c.moveTo(x, 54); c.lineTo(x + 10, 78); c.stroke(); }
    c.fillStyle = '#9aa3ad'; for (const x of [18, 102]) { c.beginPath(); c.arc(x, 78, 12, 0, Math.PI); c.fill(); }
    for (const x of [18, 102]) for (let k = 0; k < 3; k++) { c.fillStyle = '#c9a230'; ell(c, x, 76 - k * 4, 7, 2.6); c.fill(); c.fillStyle = '#ffd24a'; ell(c, x, 75 - k * 4, 7, 2.6); c.fill(); }
    c.fillStyle = '#ffffff'; c.fillRect(48, 64, 24, 3); c.fillRect(48, 70, 24, 3);
  },
  gwaltruism(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#f0c8a8'; c.beginPath(); c.moveTo(6, 92); c.quadraticCurveTo(26, 78, 48, 82); c.lineTo(58, 90); c.quadraticCurveTo(56, 96, 46, 94); c.lineTo(36, 94); c.lineTo(20, 104); c.closePath(); c.fill();
    c.fillStyle = '#c99a78'; c.beginPath(); c.moveTo(114, 60); c.quadraticCurveTo(96, 50, 76, 56); c.lineTo(66, 62); c.quadraticCurveTo(68, 68, 78, 66); c.lineTo(88, 66); c.lineTo(102, 74); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(0, 94, 16, 14); c.fillStyle = '#e8913a'; c.fillRect(104, 60, 16, 16);
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(56, 80); c.bezierCurveTo(32, 64, 38, 40, 56, 52); c.bezierCurveTo(74, 40, 80, 64, 56, 80); c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, 48, 54, 5, 3); c.fill();
    star(c, 30, 30, 6, 2.6, '#ffd24a'); star(c, 84, 28, 5, 2.2, '#ffd24a');
  },
  gwcommunity(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#c94a3a'; c.beginPath(); c.moveTo(38, 52); c.lineTo(60, 30); c.lineTo(82, 52); c.closePath(); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(44, 52, 32, 26); c.fillStyle = '#8a5a3a'; c.fillRect(56, 62, 9, 16); c.fillStyle = '#ffd24a'; c.fillRect(47, 56, 7, 6);
    const ppl = [[60, 100, '#3f8ee0'], [24, 90, '#2bb35a'], [96, 90, '#e8913a'], [14, 60, '#b38cf0'], [106, 60, '#ff6b8a']];
    c.strokeStyle = '#f0c8a8'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, 64); c.quadraticCurveTo(14, 84, 24, 92); c.quadraticCurveTo(40, 102, 60, 102); c.quadraticCurveTo(80, 102, 96, 92); c.quadraticCurveTo(106, 84, 106, 64); c.stroke();
    for (const [x, y, col] of ppl) { c.fillStyle = col; rr(c, x - 7, y - 6, 14, 16, 5); c.fill(); c.fillStyle = '#f0c8a8'; circ(c, x, y - 12, 7); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(x, y - 13, 7.4, Math.PI, 0); c.fill(); }
  }
});

Object.assign(ART, {
  gwTree(c) { gwMaple(c); },
  gwGinkgo(c) { gwGinkgoTree(c); },
  // cây hồng cuối thu: lá đã rụng gần hết, quả cam chín đầy cành, một chim ác là đậu trên cành; dưới gốc có thang và rổ hồng đã hái
  gwPersimmon(c) {
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 44, 8); c.fill();
    c.fillStyle = '#3a2a1a'; c.beginPath(); c.moveTo(-7, 0); c.quadraticCurveTo(-10, -30, -2, -56); c.lineTo(8, -56); c.quadraticCurveTo(2, -30, 7, 0); c.closePath(); c.fill();
    c.strokeStyle = '#3a2a1a'; c.lineCap = 'round'; c.lineWidth = 4.4; c.beginPath(); c.moveTo(2, -54); c.quadraticCurveTo(-24, -70, -46, -96); c.moveTo(3, -56); c.quadraticCurveTo(28, -76, 50, -98); c.moveTo(3, -56); c.lineTo(4, -120); c.stroke();
    c.lineWidth = 2.4; c.beginPath(); c.moveTo(-24, -72); c.lineTo(-30, -112); c.moveTo(-40, -90); c.lineTo(-62, -104); c.moveTo(26, -74); c.lineTo(28, -118); c.moveTo(44, -92); c.lineTo(66, -100); c.moveTo(4, -100); c.lineTo(-14, -140); c.moveTo(4, -110); c.lineTo(22, -146); c.stroke();
    c.lineWidth = 1.2; c.beginPath(); for (const [x0, y0, x1, y1] of [[-30, -112, -38, -130], [28, -118, 36, -136], [-14, -140, -20, -156], [22, -146, 30, -158], [-62, -104, -70, -112], [66, -100, 74, -108]]) { c.moveTo(x0, y0); c.lineTo(x1, y1); } c.stroke(); c.lineCap = 'butt';
    for (const [x, y, r] of [[-36, -96, 6], [30, -102, 7], [-8, -82, 5], [40, -122, 5], [-50, -110, 6]]) { c.fillStyle = ['#b8622a', '#c9852f', '#a8522a'][(x + 60) % 3]; ell(c, x, y, r + 2, r - 1); c.fill(); }
    for (const [x, y] of [[-46, -98], [-30, -116], [-18, -90], [-60, -106], [-24, -132], [20, -96], [36, -112], [52, -100], [26, -128], [10, -84], [0, -122], [-12, -146], [30, -150], [64, -106], [-38, -130], [14, -138]]) gwKaki(c, x, y + 6, 5.4);
    gwMagpie(c, 20, -146, true);
    // thang tre dựa vào thân, rổ hồng
    c.strokeStyle = '#c9a060'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(30, 0); c.lineTo(14, -62); c.moveTo(44, 0); c.lineTo(28, -62); c.stroke();
    c.lineWidth = 1.8; for (let k = 1; k < 6; k++) { const y = -k * 11; c.beginPath(); c.moveTo(30 - k * 2.8, y); c.lineTo(44 - k * 2.8, y); c.stroke(); }
    c.fillStyle = '#b8864a'; c.beginPath(); c.moveTo(-50, -14); c.lineTo(-22, -14); c.lineTo(-26, 0); c.lineTo(-46, 0); c.closePath(); c.fill();
    c.strokeStyle = '#8a5a2a'; c.lineWidth = 1; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-49 + k * .8, -10 + k * 3); c.lineTo(-23 - k * .8, -10 + k * 3); c.stroke(); }
    for (const [x, y] of [[-44, -16], [-36, -18], [-28, -16], [-40, -22], [-32, -23]]) gwKaki(c, x, y, 4.6);
  },
  // tòa triển lãm Biennale: khối trắng dài, mái xiên như cánh, băng rôn ba màu, sảnh kính sáng ấm, tượng đỏ trừu tượng trước cửa
  gwBiennale(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 172, 12); c.fill();
    c.fillStyle = '#f1eee8'; c.fillRect(-160, -122, 320, 122); c.fillStyle = '#e0dcd4'; c.fillRect(120, -126, 40, 126);
    c.fillStyle = '#d8d4cc'; for (let y = -112; y < -48; y += 10) c.fillRect(-150, y, 260, 3);
    c.fillStyle = '#3a3f4b'; c.beginPath(); c.moveTo(-172, -118); c.lineTo(172, -146); c.lineTo(172, -136); c.lineTo(-172, -108); c.closePath(); c.fill();
    c.fillStyle = '#5a606c'; c.beginPath(); c.moveTo(-172, -108); c.lineTo(172, -136); c.lineTo(172, -132); c.lineTo(-172, -104); c.closePath(); c.fill();
    // băng rôn
    for (const [x, col, mk] of [[-140, '#e5484d', '#ffd24a'], [-112, '#3f8ee0', '#ffffff'], [-84, '#ffd24a', '#e5484d']]) {
      c.fillStyle = col; c.fillRect(x, -104, 22, 70); c.fillStyle = mk; circ(c, x + 11, -84, 6); c.fill(); c.fillRect(x + 4, -62, 14, 4); c.fillRect(x + 8, -54, 6, 12);
      c.fillStyle = '#8a8f96'; c.fillRect(x - 2, -106, 26, 3);
    }
    // sảnh kính
    c.fillStyle = '#5f7a8f'; c.fillRect(-160, -40, 320, 40);
    c.fillStyle = 'rgba(255,226,170,.55)'; c.fillRect(-40, -36, 120, 36);
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.4; for (let x = -150; x < 160; x += 26) { c.beginPath(); c.moveTo(x, -40); c.lineTo(x, 0); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(-160, -40); c.lineTo(-110, -40); c.lineTo(-150, 0); c.lineTo(-160, 0); c.closePath(); c.fill();
    c.fillStyle = '#2b2f36'; c.fillRect(-160, -44, 320, 5);
    koSign(c, 20, -62, 150, 24, '#1f2a3a', '#ffffff', '광주비엔날레', 16);
    // tượng đỏ trừu tượng
    c.fillStyle = '#c9c2b4'; c.fillRect(118, -10, 34, 10);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(122, -10); c.quadraticCurveTo(118, -60, 138, -66); c.quadraticCurveTo(156, -58, 146, -34); c.quadraticCurveTo(136, -28, 148, -10); c.closePath(); c.fill();
    c.fillStyle = '#b8322a'; c.beginPath(); c.moveTo(138, -66); c.quadraticCurveTo(156, -58, 146, -34); c.quadraticCurveTo(140, -30, 142, -20); c.quadraticCurveTo(132, -40, 138, -66); c.fill();
    c.fillStyle = '#f1eee8'; circ(c, 134, -46, 6); c.fill();
  },
  // Trung tâm Văn hóa châu Á: phần lớn nằm dưới đất; nhìn từ phố thấy tường thép màu gỉ, mái cỏ có cây, các hộp kính lấy sáng, màn hình lớn bên trái
  gwACC(c) {
    c.fillStyle = 'rgba(30,40,50,.18)'; ell(c, 0, 4, 156, 10); c.fill();
    // màn hình lớn
    c.fillStyle = '#2b2f36'; c.fillRect(-150, -112, 96, 62); c.fillStyle = '#5a606c'; c.fillRect(-106, -50, 8, 10);
    const g = c.createLinearGradient(-146, 0, -58, 0); g.addColorStop(0, '#ff6b8a'); g.addColorStop(.5, '#b38cf0'); g.addColorStop(1, '#5ad1ff'); c.fillStyle = g; c.fillRect(-146, -108, 88, 54);
    c.fillStyle = 'rgba(255,255,255,.35)'; for (let x = -144; x < -58; x += 6) for (let y = -106; y < -54; y += 6) if (((x + y) / 6 | 0) % 3 === 0) c.fillRect(x, y, 3, 3);
    c.fillStyle = '#ffffff'; circ(c, -102, -82, 10); c.fill(); c.fillStyle = '#ffd24a'; circ(c, -102, -82, 6); c.fill();
    // mái cỏ và cây
    c.fillStyle = '#7a9a4a'; c.fillRect(-160, -56, 320, 10); c.fillStyle = '#8ab04a'; c.fillRect(-160, -56, 320, 3);
    for (const [x, col] of [[-30, '#d9542f'], [90, '#e8b030'], [140, '#c9452f']]) { c.fillStyle = '#5a3a26'; c.fillRect(x - 2, -76, 4, 22); c.fillStyle = col; circ(c, x, -82, 12); c.fill(); circ(c, x - 8, -74, 8); c.fill(); }
    // hộp kính lấy sáng
    for (const [x, w, h] of [[-4, 30, 30], [34, 22, 22], [60, 26, 36], [112, 20, 18]]) {
      c.fillStyle = 'rgba(190,225,245,.8)'; c.fillRect(x, -56 - h, w, h); c.fillStyle = 'rgba(255,240,200,.55)'; c.fillRect(x + 3, -56 - h + 3, w - 6, h - 6);
      c.strokeStyle = '#ffffff'; c.lineWidth = 1.2; c.strokeRect(x, -56 - h, w, h); c.beginPath(); c.moveTo(x + w / 2, -56 - h); c.lineTo(x + w / 2, -56); c.stroke();
    }
    // tường thép màu gỉ
    c.fillStyle = '#8a4a2a'; c.fillRect(-160, -46, 320, 46); c.fillStyle = '#a05a32'; for (let x = -160; x < 160; x += 40) c.fillRect(x, -46, 20, 46);
    c.fillStyle = 'rgba(0,0,0,.12)'; for (let x = -160; x < 160; x += 20) c.fillRect(x, -46, 1.2, 46);
    c.fillStyle = 'rgba(255,226,170,.7)'; c.fillRect(-150, -36, 40, 30); c.strokeStyle = '#5a3a26'; c.lineWidth = 1.4; c.strokeRect(-150, -36, 40, 30); c.beginPath(); c.moveTo(-130, -36); c.lineTo(-130, -6); c.stroke();
    koSign(c, 40, -24, 196, 22, '#3a2418', '#ffffff', '국립아시아문화전당', 13);
  },
  // ngôi nhà gạch đỏ cũ ở Yangnim-dong: hai tầng, mái ngói xám dốc, cửa sổ khung trắng, hiên vòm, ống khói, dây thường xuân đỏ bò trên tường trái
  gwBrickHouse(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 4, 112, 10); c.fill();
    c.fillStyle = '#7a3a2a'; c.fillRect(56, -176, 16, 44); c.fillStyle = '#5a2a1a'; c.fillRect(54, -180, 20, 6);
    c.fillStyle = '#4a4f5a'; c.beginPath(); c.moveTo(-112, -112); c.lineTo(-70, -168); c.lineTo(70, -168); c.lineTo(112, -112); c.closePath(); c.fill();
    c.fillStyle = '#5a606c'; for (let y = -160; y < -112; y += 8) { const k = (y + 168) / 56; c.fillRect(-70 - 42 * k, y, 140 + 84 * k, 2); }
    c.fillStyle = '#3a3f48'; c.fillRect(-114, -114, 228, 5);
    c.fillStyle = '#a8452f'; c.fillRect(-100, -110, 200, 110);
    c.strokeStyle = 'rgba(70,25,15,.35)'; c.lineWidth = 1; for (let y = -104; y < 0; y += 6) { c.beginPath(); c.moveTo(-100, y); c.lineTo(100, y); c.stroke(); }
    for (let y = -110, row = 0; y < 0; y += 6, row++) for (let x = -100 + (row % 2) * 6; x < 100; x += 12) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 6); c.stroke(); }
    c.fillStyle = '#c9c2b4'; c.fillRect(-100, -58, 200, 4); c.fillRect(-104, -6, 208, 6);
    const win = (x, y) => { c.fillStyle = '#f4efe4'; c.fillRect(x - 13, y - 18, 26, 34); c.fillStyle = '#3a4a5a'; c.fillRect(x - 10, y - 15, 20, 28); c.fillStyle = 'rgba(255,226,170,.55)'; c.fillRect(x - 10, y - 2, 20, 15); c.fillStyle = '#f4efe4'; c.fillRect(x - 1, y - 15, 2, 28); c.fillRect(x - 10, y - 2, 20, 2); c.fillRect(x - 15, y + 16, 30, 3); };
    win(-60, -84); win(60, -84); win(-60, -30); win(60, -30); win(0, -84);
    // hiên vòm và cửa gỗ
    c.fillStyle = '#c9c2b4'; c.beginPath(); c.moveTo(-24, 0); c.lineTo(-24, -34); c.arc(0, -34, 24, Math.PI, 0); c.lineTo(24, 0); c.closePath(); c.fill();
    c.fillStyle = '#6b4226'; c.beginPath(); c.moveTo(-16, 0); c.lineTo(-16, -32); c.arc(0, -32, 16, Math.PI, 0); c.lineTo(16, 0); c.closePath(); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(-14, -30, 12, 28); c.fillRect(2, -30, 12, 28); c.fillStyle = '#ffd24a'; circ(c, -3, -16, 1.4); c.fill(); circ(c, 3, -16, 1.4); c.fill();
    c.fillStyle = '#ffe9b0'; circ(c, 0, -60, 4); c.fill(); c.fillStyle = 'rgba(255,233,176,.3)'; circ(c, 0, -60, 9); c.fill();
    // dây thường xuân đỏ cuối thu
    for (let k = 0; k < 70; k++) { const x = -100 + (k * 37) % 50 - (k % 7) * 1.5, y = -4 - (k * 53) % 104; c.fillStyle = ['#b8322a', '#d9542f', '#e8913a', '#8a2a20'][k % 4]; gwLeaf(c, x, y, 3.6 + (k % 3), c.fillStyle, k); }
    for (let k = 0; k < 18; k++) { const x = 70 + (k * 13) % 30, y = -4 - (k * 23) % 40; gwLeaf(c, x, y, 3.4, ['#b8322a', '#d9542f', '#e8913a'][k % 3], k); }
    // bậc thềm
    c.fillStyle = '#9a948a'; c.fillRect(-28, -2, 56, 4); c.fillRect(-32, 1, 64, 3);
  },
  // tường làng Chim cánh cụt: tường xi măng cũ, mái ngói trên đỉnh, treo đầy đồng hồ cũ, nồi, khung cửa sổ gỗ; tượng chim cánh cụt bên phải; biển gỗ 펭귄마을
  gwPenguinWall(c) {
    c.fillStyle = 'rgba(30,30,30,.18)'; ell(c, 0, 3, 96, 8); c.fill();
    c.fillStyle = '#d8ccb4'; c.fillRect(-90, -96, 180, 96); c.fillStyle = 'rgba(120,100,80,.15)'; for (let k = 0; k < 30; k++) { c.fillRect(-88 + (k * 47) % 170, -92 + (k * 31) % 86, 8 + (k % 4) * 4, 2); }
    c.fillStyle = '#4a4f5a'; c.beginPath(); c.moveTo(-96, -96); c.lineTo(-86, -108); c.lineTo(86, -108); c.lineTo(96, -96); c.closePath(); c.fill();
    c.fillStyle = '#5a606c'; for (let x = -84; x < 86; x += 10) { c.beginPath(); c.arc(x + 5, -98, 5, Math.PI, 0); c.fill(); }
    // khung cửa sổ gỗ cũ
    c.fillStyle = '#6b4a30'; c.fillRect(-82, -80, 34, 30); c.fillStyle = '#9cc8e8'; c.fillRect(-79, -77, 13, 11); c.fillRect(-64, -77, 13, 11); c.fillRect(-79, -63, 13, 10); c.fillRect(-64, -63, 13, 10);
    // đồng hồ cũ
    for (const [x, y, r, col] of [[-30, -74, 12, '#c9a050'], [-4, -60, 9, '#8a5a3a'], [20, -80, 10, '#f4efe4'], [-34, -40, 8, '#6b8aa0'], [10, -34, 11, '#c94a3a'], [44, -56, 9, '#c9a050'], [-62, -28, 9, '#f4efe4']]) {
      c.fillStyle = col; circ(c, x, y, r + 2.4); c.fill(); c.fillStyle = '#fffaf0'; circ(c, x, y, r); c.fill();
      c.strokeStyle = '#2b2f36'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r * .1, y - r * .7); c.moveTo(x, y); c.lineTo(x + r * .55, y + r * .2); c.stroke();
      c.fillStyle = '#2b2f36'; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; circ(c, x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, .9); c.fill(); }
    }
    // nồi cũ, bánh xe đạp
    c.fillStyle = '#9aa3ad'; ell(c, 30, -16, 12, 5); c.fill(); c.fillRect(18, -16, 24, 12); c.fillStyle = '#7a8692'; ell(c, 30, -4, 12, 4); c.fill(); c.fillStyle = '#5a6470'; c.fillRect(16, -14, 3, 2); c.fillRect(41, -14, 3, 2);
    c.strokeStyle = '#3a3f48'; c.lineWidth = 2; circ(c, -10, -16, 12); c.stroke(); c.lineWidth = .8; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 6; c.beginPath(); c.moveTo(-10 - Math.cos(a) * 12, -16 - Math.sin(a) * 12); c.lineTo(-10 + Math.cos(a) * 12, -16 + Math.sin(a) * 12); c.stroke(); }
    // tượng chim cánh cụt
    c.fillStyle = '#2b2f36'; ell(c, 72, -24, 14, 24); c.fill(); circ(c, 72, -50, 10); c.fill();
    c.fillStyle = '#ffffff'; ell(c, 72, -20, 9, 18); c.fill(); circ(c, 69, -51, 2.4); c.fill(); circ(c, 76, -51, 2.4); c.fill();
    c.fillStyle = '#1f1a1d'; circ(c, 69, -51, 1.1); c.fill(); circ(c, 76, -51, 1.1); c.fill();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(69, -46); c.lineTo(76, -46); c.lineTo(72.5, -41); c.closePath(); c.fill(); ell(c, 66, 0, 5, 2); c.fill(); ell(c, 78, 0, 5, 2); c.fill();
    c.fillStyle = '#2b2f36'; c.save(); c.translate(59, -26); c.rotate(.3); ell(c, 0, 0, 3.4, 12); c.fill(); c.restore(); c.save(); c.translate(85, -26); c.rotate(-.3); ell(c, 0, 0, 3.4, 12); c.fill(); c.restore();
    c.fillStyle = '#e5484d'; c.fillRect(64, -60, 16, 4);
    // biển gỗ
    c.fillStyle = '#6b4a30'; c.fillRect(-36, -124, 3, 18); c.fillRect(33, -124, 3, 18);
    koSign(c, 0, -128, 92, 24, '#8a5a3a', '#fff6dc', '펭귄마을', 15);
  },
  // xe khoai lang nướng: thùng phuy đen có cửa lò, ống khói tỏa khói, khay khoai, bao giấy, bánh xe gỗ; biển bìa các tông 군고구마
  gwGogumaCart(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 3, 52, 7); c.fill();
    c.fillStyle = '#6b4a30'; c.fillRect(-46, -26, 92, 8); c.strokeStyle = '#4a3020'; c.lineWidth = 3; circ(c, -30, -8, 9); c.stroke(); circ(c, 30, -8, 9); c.stroke(); c.fillStyle = '#4a3020'; circ(c, -30, -8, 2); c.fill(); circ(c, 30, -8, 2); c.fill();
    c.fillStyle = '#6b4a30'; c.fillRect(42, -40, 4, 16); c.fillRect(42, -40, 18, 4);
    // thùng phuy nằm ngang
    c.fillStyle = '#2b2f36'; rr(c, -40, -70, 80, 46, 8); c.fill(); c.fillStyle = '#3a3f48'; c.fillRect(-40, -64, 80, 4); c.fillRect(-40, -36, 80, 4);
    c.fillStyle = '#5a606c'; for (const x of [-22, 6]) { rr(c, x, -58, 20, 18, 2); c.fill(); }
    c.fillStyle = '#e8601a'; c.fillRect(-19, -55, 14, 12); c.fillStyle = '#ffb020'; c.fillRect(-16, -52, 8, 6);
    c.fillStyle = '#9aa3ad'; circ(c, 14, -49, 2); c.fill();
    // khay khoai
    c.fillStyle = '#9aa3ad'; c.fillRect(-36, -76, 56, 6);
    for (const [x, r] of [[-28, -.3], [-16, .2], [-4, -.1], [8, .3]]) { c.save(); c.translate(x, -80); c.rotate(r); c.fillStyle = '#8a2a4a'; ell(c, 0, 0, 7, 4); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 3, -1, 3, 2.6); c.fill(); c.restore(); }
    c.fillStyle = '#c9a060'; c.fillRect(-46, -64, 10, 16); c.fillStyle = '#b08a4a'; c.fillRect(-46, -64, 10, 3);
    // ống khói và khói
    c.fillStyle = '#3a3f48'; c.fillRect(26, -112, 7, 44); c.fillRect(23, -116, 13, 6);
    c.fillStyle = 'rgba(230,230,230,.65)'; for (const [x, y, r] of [[32, -124, 7], [38, -134, 9], [48, -142, 8], [58, -146, 6]]) { circ(c, x, y, r); c.fill(); }
    koSign(c, -20, -98, 66, 22, '#c9a060', '#8a2420', '군고구마', 14);
  },
  // biển phố nâu kiểu biển du lịch, dưới là mũi tên chỉ đường
  gwStreetSign(c) {
    c.fillStyle = 'rgba(30,40,50,.18)'; ell(c, 0, 3, 14, 4); c.fill();
    c.fillStyle = '#5a4a3a'; c.fillRect(-3, -112, 6, 112); c.fillStyle = '#7a6a5a'; c.fillRect(-3, -112, 2, 112);
    c.fillStyle = '#ffffff'; rr(c, -60, -142, 120, 34, 5); c.fill();
    koSign(c, 0, -125, 112, 28, '#6b4226', '#ffffff', '충장로', 17);
    c.fillStyle = '#6b4226'; rr(c, -26, -104, 52, 22, 3); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 1.4; rr(c, -24, -102, 48, 18, 2); c.stroke();
    ulArrow(c, 14, -93, -16, -93, '#ffffff', 3);
  },
  // giá vẽ gỗ ba chân với bức tranh núi Mudeung mùa thu, hộp màu dưới chân
  gwEasel(c) {
    c.fillStyle = 'rgba(30,30,30,.18)'; ell(c, 0, 3, 26, 5); c.fill();
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-18, 0); c.lineTo(-4, -84); c.moveTo(18, 0); c.lineTo(4, -84); c.moveTo(0, -84); c.lineTo(0, 2); c.stroke();
    c.fillStyle = '#8a5a3a'; c.fillRect(-22, -30, 44, 4);
    c.fillStyle = '#fffaf0'; c.fillRect(-24, -72, 48, 42); c.strokeStyle = '#c9b89a'; c.lineWidth = 1.2; c.strokeRect(-24, -72, 48, 42);
    c.fillStyle = '#bfe0f2'; c.fillRect(-22, -70, 44, 22);
    c.fillStyle = '#8a6a7a'; c.beginPath(); c.moveTo(-22, -50); c.quadraticCurveTo(-6, -66, 6, -62); c.quadraticCurveTo(16, -60, 22, -52); c.lineTo(22, -48); c.lineTo(-22, -48); c.closePath(); c.fill();
    c.fillStyle = '#c9452f'; c.fillRect(-22, -48, 44, 16); c.fillStyle = '#e8b030'; for (const x of [-16, -4, 10]) { circ(c, x, -44, 5); c.fill(); }
    c.fillStyle = '#3a2a1a'; c.fillRect(-1, -14, 1, 1);
    c.fillStyle = '#6b4a30'; rr(c, 8, -8, 20, 8, 1.5); c.fill(); for (const [x, col] of [[12, '#e5484d'], [17, '#ffd24a'], [22, '#3f8ee0']]) { c.fillStyle = col; c.fillRect(x - 1.6, -12, 3.2, 5); }
  },
  // kệ hoa cúc ba tầng: chậu cúc vàng, trắng, tím, cam
  gwGukhwa(c) {
    c.fillStyle = 'rgba(30,40,30,.18)'; ell(c, 0, 3, 68, 8); c.fill();
    c.fillStyle = '#8a6242'; c.fillRect(-66, -14, 132, 6); c.fillRect(-48, -36, 96, 6); c.fillRect(-28, -58, 56, 6);
    c.fillStyle = '#6b4a30'; for (const [x, y] of [[-62, -14], [58, -14], [-44, -36], [40, -36], [-24, -58], [20, -58]]) c.fillRect(x, y, 4, -y);
    const cols = ['#ffd24a', '#ffffff', '#b38cf0', '#ff9f43', '#f6d35a', '#e0559a'];
    const pot = (x, y, k) => {
      c.fillStyle = '#a85a3a'; c.beginPath(); c.moveTo(x - 8, y - 12); c.lineTo(x + 8, y - 12); c.lineTo(x + 6, y); c.lineTo(x - 6, y); c.closePath(); c.fill();
      c.fillStyle = '#4f7a34'; ell(c, x, y - 15, 10, 5); c.fill();
      const col = cols[k % 6]; for (const [dx, dy] of [[-5, -20], [5, -21], [0, -25], [-2, -17], [4, -16]]) { c.fillStyle = col; circ(c, x + dx, y + dy, 4.4); c.fill(); c.fillStyle = shade(col, -.18); circ(c, x + dx, y + dy, 1.6); c.fill(); }
    };
    let k = 0; for (let x = -56; x <= 56; x += 16) pot(x, -14, k++); for (let x = -40; x <= 40; x += 16) pot(x, -36, k++); for (let x = -20; x <= 20; x += 20) pot(x, -58, k++);
  },
  // sân diễn pansori: bục gỗ thấp trải chiếu, bình phong tám tấm vẽ núi sông, trống có người đánh trống ngồi xếp bằng bên trái
  gwStage(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 4, 116, 10); c.fill();
    // bình phong
    c.fillStyle = '#5a3a26'; c.fillRect(-92, -116, 184, 82);
    for (let k = 0; k < 8; k++) { const x = -90 + k * 22.5; c.fillStyle = '#f4ecd8'; c.fillRect(x + 1.5, -112, 19.5, 74); }
    c.strokeStyle = 'rgba(60,60,70,.75)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-88, -62); c.quadraticCurveTo(-60, -98, -36, -70); c.quadraticCurveTo(-14, -104, 16, -66); c.quadraticCurveTo(40, -92, 62, -70); c.quadraticCurveTo(76, -84, 88, -64); c.stroke();
    c.fillStyle = 'rgba(70,90,110,.25)'; c.beginPath(); c.moveTo(-88, -62); c.quadraticCurveTo(-60, -98, -36, -70); c.quadraticCurveTo(-14, -104, 16, -66); c.quadraticCurveTo(40, -92, 62, -70); c.quadraticCurveTo(76, -84, 88, -64); c.lineTo(88, -40); c.lineTo(-88, -40); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 56, -98, 7); c.fill();
    c.strokeStyle = 'rgba(60,60,70,.5)'; c.lineWidth = 1; for (const y of [-52, -46]) { c.beginPath(); c.moveTo(-80, y); c.quadraticCurveTo(0, y - 4, 80, y); c.stroke(); }
    // bục gỗ và chiếu
    c.fillStyle = '#8a5a3a'; c.fillRect(-112, -34, 224, 34); c.fillStyle = '#a8703f'; c.fillRect(-112, -34, 224, 6);
    c.strokeStyle = 'rgba(60,35,20,.4)'; c.lineWidth = 1; for (let x = -112; x < 112; x += 28) { c.beginPath(); c.moveTo(x, -28); c.lineTo(x, 0); c.stroke(); }
    c.fillStyle = '#d8c48a'; c.beginPath(); c.moveTo(-90, -34); c.lineTo(90, -34); c.lineTo(84, -26); c.lineTo(-84, -26); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(140,110,60,.45)'; c.lineWidth = .8; for (let x = -86; x < 88; x += 6) { c.beginPath(); c.moveTo(x, -34); c.lineTo(x - 1, -26); c.stroke(); }
    // người đánh trống ngồi xếp bằng
    const gx = -62;
    c.fillStyle = '#f4efe4'; ell(c, gx, -32, 15, 6); c.fill();
    c.fillStyle = '#3a4a6a'; rr(c, gx - 9, -58, 18, 26, 6); c.fill(); c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(gx - 3, -58); c.lineTo(gx, -50); c.lineTo(gx + 3, -58); c.closePath(); c.fill();
    c.fillStyle = '#e8b996'; circ(c, gx, -66, 8); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(gx, -67, 8.4, Math.PI, 0); c.fill();
    c.fillStyle = '#2b2020'; circ(c, gx + 3, -66, .9); c.fill();
    // trống
    c.fillStyle = '#b8322a'; ell(c, gx + 22, -40, 12, 11); c.fill(); c.fillStyle = '#f4e8cc'; ell(c, gx + 14, -40, 5, 11); c.fill(); c.strokeStyle = '#3a2a20'; c.lineWidth = 1.2; ell(c, gx + 14, -40, 5, 11); c.stroke();
    c.fillStyle = '#ffd24a'; for (let k = 0; k < 5; k++) { circ(c, gx + 22 + Math.cos(-1 + k * .5) * 9, -40 + Math.sin(-1 + k * .5) * 10, 1.1); c.fill(); }
    c.strokeStyle = '#c9a060'; c.lineWidth = 2; c.beginPath(); c.moveTo(gx + 6, -50); c.lineTo(gx + 18, -60); c.stroke();
    c.fillStyle = '#3a4a6a'; c.save(); c.translate(gx + 6, -50); c.rotate(-.6); rr(c, -2.5, -2, 5, 9, 2.5); c.fill(); c.restore();
  },
  // góc muối kimchi: tấm bạt xanh, hai chậu cao su đỏ đầy cải thảo đã muối, thau gia vị ớt đỏ, chồng cải, vại sành
  gwGimjang(c) {
    c.fillStyle = '#4f8ac8'; c.beginPath(); c.moveTo(-88, -10); c.lineTo(78, -20); c.lineTo(88, 6); c.lineTo(-80, 12); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(-70, -6, 140, 2);
    const basin = (x, y) => {
      c.fillStyle = '#b8322a'; ell(c, x, y, 28, 9); c.fill(); c.fillRect(x - 26, y - 14, 52, 14); c.fillStyle = '#e5484d'; ell(c, x, y - 14, 28, 9); c.fill(); c.fillStyle = '#c94040'; ell(c, x, y - 14, 23, 6); c.fill();
      for (const [dx, dy] of [[-12, -16], [0, -18], [12, -16], [-6, -13], [8, -12]]) { c.fillStyle = '#f2ecb0'; ell(c, x + dx, y + dy, 7, 4); c.fill(); c.fillStyle = '#9ac24a'; ell(c, x + dx + 3, y + dy - 1, 4, 3); c.fill(); }
    };
    basin(-44, -4); basin(18, -6);
    // thau gia vị đỏ
    c.fillStyle = '#9aa3ad'; ell(c, 60, -10, 16, 6); c.fill(); c.fillStyle = '#c9302a'; ell(c, 60, -12, 13, 4.4); c.fill(); c.fillStyle = '#e8603a'; for (const [x, y] of [[56, -13], [63, -11], [60, -14]]) { circ(c, x, y, 1.4); c.fill(); }
    // chồng cải thảo
    for (const [x, y] of [[-78, -12], [-70, -20], [-62, -12]]) { c.fillStyle = '#e8f0c0'; ell(c, x, y, 7, 9); c.fill(); c.fillStyle = '#7aa444'; c.beginPath(); c.ellipse(x, y - 3, 7, 7, 0, Math.PI, 0); c.fill(); }
    // vại sành
    c.fillStyle = '#6b3a20'; c.beginPath(); c.moveTo(74, -22); c.quadraticCurveTo(94, -36, 88, -52); c.lineTo(68, -52); c.quadraticCurveTo(62, -36, 74, -22); c.closePath(); c.fill(); c.fillStyle = '#8a4a2a'; ell(c, 78, -52, 11, 3.6); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; ell(c, 72, -40, 3, 7); c.fill();
  },
  // cụm cỏ lau bạc cuối thu: thân mảnh, bông lau trắng bạc rũ xuống
  gwSilverGrass(c) {
    c.fillStyle = 'rgba(30,40,30,.15)'; ell(c, 0, 2, 40, 6); c.fill();
    for (let k = 0; k < 18; k++) {
      const x = -34 + (k * 23) % 68, h = 40 + (k * 13) % 26, lean = ((k * 7) % 5 - 2) * 4;
      c.strokeStyle = ['#b8a070', '#a89060', '#c8b080'][k % 3]; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + lean * .3, -h * .5, x + lean, -h); c.stroke();
      c.strokeStyle = '#8a9a5a'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, -4); c.quadraticCurveTo(x - 10, -20, x - 14 - lean, -26); c.stroke();
      c.fillStyle = k % 2 ? 'rgba(240,236,226,.95)' : 'rgba(220,210,196,.95)'; c.save(); c.translate(x + lean, -h); c.rotate(lean * .04 + .3); ell(c, 2, 4, 3.2, 9); c.fill(); c.restore();
    }
  },
  // sóc xám: lưng xám nâu, bụng trắng, tai có chùm lông, đuôi xù cong; chạy thì nhảy cóc, đứng yên thì ngồi dậy ôm quả sồi gặm
  gwsquirrel(c, t, moving) {
    const hop = moving ? Math.abs(Math.sin(t * 9)) : 0, nib = !moving ? Math.sin(t * 14) * .6 : 0, flick = Math.sin(t * 3) * .15;
    c.fillStyle = 'rgba(30,40,30,.2)'; ell(c, 0, 1, 12, 3); c.fill();
    c.save(); c.translate(0, -hop * 7);
    // đuôi
    c.fillStyle = '#6b5a52'; c.beginPath(); c.moveTo(-6, -4); c.bezierCurveTo(-20, -2, -24, -18 + flick * 10, -16, -30); c.bezierCurveTo(-10, -38, -2, -32, -6, -24); c.bezierCurveTo(-12, -18, -10, -10, -2, -8); c.closePath(); c.fill();
    c.fillStyle = 'rgba(200,190,180,.35)'; c.beginPath(); c.moveTo(-14, -26); c.bezierCurveTo(-10, -32, -4, -30, -6, -24); c.fill();
    if (moving) {
      c.fillStyle = '#6b5a52'; ell(c, 2, -8, 10, 6); c.fill(); c.fillStyle = '#f0e8e0'; ell(c, 4, -5, 6, 2.6); c.fill();
      c.fillStyle = '#5a4a44'; c.fillRect(-4, -4, 3, 4); c.fillRect(8, -4, 3, 4);
      c.fillStyle = '#6b5a52'; circ(c, 12, -13, 5.4); c.fill();
      c.beginPath(); c.moveTo(10, -17); c.lineTo(10, -24); c.lineTo(13, -18); c.closePath(); c.fill();
      c.fillStyle = '#1f1a1d'; circ(c, 14, -14, 1.2); c.fill(); circ(c, 17, -12, .9); c.fill();
    } else {
      c.fillStyle = '#6b5a52'; ell(c, 2, -10, 7, 10); c.fill(); c.fillStyle = '#f0e8e0'; ell(c, 4, -9, 4, 7); c.fill();
      c.fillStyle = '#5a4a44'; ell(c, 0, -1, 5, 2.4); c.fill(); ell(c, 6, -1, 4, 2); c.fill();
      c.fillStyle = '#8a6242'; ell(c, 7, -14 + nib, 3.4, 4); c.fill(); c.fillStyle = '#5a3a20'; c.beginPath(); c.ellipse(7, -17 + nib, 3.6, 2, 0, Math.PI, 0); c.fill();
      c.fillStyle = '#6b5a52'; circ(c, 4, -14, 2.2); c.fill(); circ(c, 9, -13, 2.2); c.fill();
      c.fillStyle = '#6b5a52'; circ(c, 5, -23, 5.6); c.fill(); ell(c, 9, -21 + nib * .5, 3, 2.4); c.fill();
      c.beginPath(); c.moveTo(2, -27); c.lineTo(1, -35); c.lineTo(5, -28); c.closePath(); c.fill(); c.beginPath(); c.moveTo(6, -28); c.lineTo(7, -35); c.lineTo(9, -27); c.closePath(); c.fill();
      c.fillStyle = '#1f1a1d'; circ(c, 7, -24, 1.2); c.fill(); circ(c, 11.4, -21 + nib * .5, .8); c.fill();
      c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, 7.4, -24.4, .4); c.fill();
    }
    c.restore();
  }
});
