// Hình vẽ cho Vùng 31 (Cheongju quê hương sách in Jikji đầu đông): anh Minho bác sĩ cấp cứu mặc áo blouse đeo ống nghe cầm bảng hồ sơ,
// chị Yeji chuyên viên tư vấn tâm lý quàng khăn cầm cốc trà, anh Junseo nhà nghiên cứu sinh học đeo kính bảo hộ cầm máy tính bảng,
// bà Okhee hướng dẫn viên bảo tàng in cổ đeo thẻ, chú Haksu công nhân vệ sinh môi trường mặc áo phản quang cầm chổi;
// khu khoa học sự sống Osong có tượng chuỗi ADN, bệnh viện chữ thập xanh có xe cấp cứu, phòng tư vấn ấm cúng, bảo tàng in cổ mái ngói,
// xe bánh trứng, tường bích họa Suamgol trên dốc, biển phố 성안길, tượng sách mở Jikji, cây thông Noel, tủ hấp bánh bao, người tuyết,
// cây tiêu huyền trơ cành phủ tuyết, cây thông phủ tuyết, cỏ lau khô đóng băng, đống tuyết, chim uyên ương
Object.assign(LOOK, {
  doctorseong: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#ffffff', bot: '#3f7a8a', labcoat: true, steth: true, clipboard: true },
  counselorna: { skin: '#f8d5bd', hair: '#4a2e24', style: 'long', top: '#d9a0a8', bot: '#5a5048', muffler: '#f4efe4', cup: true },
  researcherpyo: { skin: '#f1cdb3', hair: '#231c1c', style: 'short', top: '#ffffff', bot: '#3a4250', labcoat: true, labgoggles: true, tablet: true },
  guidejin: { skin: '#e8b996', hair: '#dcd6ce', style: 'bun', top: '#6a4a7a', bot: '#3a3440', muffler: '#c9a888', lanyard: '#3f8ee0' },
  sweeperguk: { skin: '#d9a27a', hair: '#3a3030', style: 'short', top: '#2f4a6a', bot: '#2b3a55', vest: '#ff7a1a', hivis: true, beanie: '#2b2f36', broom: true },
  cjc1: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#f4efe4', bot: '#3a3440', puffer: true, muffler: '#c94a3a', earmuff: '#ff9ac1' },
  cjc2: { skin: '#e2b08c', hair: '#231c1c', style: 'short', top: '#2b2f36', bot: '#3a4250', puffer: true, beanie: '#c9a888', phone: true },
  cjc3: { skin: '#f9d8c2', hair: '#4a2e24', style: 'pony', top: '#3f6fb0', bot: '#2b2f36', puffer: true, pack: '#e8913a' },
  cjc4: { skin: '#e2b08c', hair: '#dcd6ce', style: 'short', top: '#6b5a4a', bot: '#3a3440', cane: true, beanie: '#3a4a6a', muffler: '#c9a888' },
  cjc5: { skin: '#efc39f', hair: '#1f1a1d', style: 'bob', top: '#c94a5a', bot: '#2b2f36', puffer: true, earmuff: '#ffffff', bag: '#6b4a30' },
  cjc6: { skin: '#f6d3bb', hair: '#2b2020', style: 'short', top: '#4a6a3a', bot: '#c9a888', muffler: '#ffd24a', book: true },
  cjc7: { skin: '#f9d8c2', hair: '#2b2020', style: 'pig', top: '#ffd24a', bot: '#3a4250', kid: true, puffer: true, beanie: '#ff9ac1' },
  cjs1: { skin: '#e8b996', hair: '#3a3030', style: 'short', top: '#8a3a3a', bot: '#3a3440', apron: '#f4efe4', beanie: '#5a606c', tongs: true },
  cjs2: { skin: '#f1cdb3', hair: '#4a2e24', style: 'bun', top: '#3f8ee0', bot: '#3a3440', apron: '#ffffff', muffler: '#e5484d' },
  cjk1: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#e5484d', bot: '#3a4250', kid: true, puffer: true, beanie: '#ffffff', snowball: true },
  cjk2: { skin: '#f6d3bb', hair: '#3a2420', style: 'pig', top: '#b38cf0', bot: '#3a4250', kid: true, puffer: true, earmuff: '#ff9ac1', snowball: true }
});

// thêm đồ: bịt tai lông, nắm tuyết trên tay
const _chibiBaseCJ = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBaseCJ(c, L, dir, t, walk);
  if (!(L.earmuff || L.snowball)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  const sw = walk ? Math.sin(t * 10) : 0, armY = by - 26;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.earmuff) {
    c.strokeStyle = '#5a606c'; c.lineWidth = 2.4; c.lineCap = 'round';
    const muffs = side ? [[-2.4, hy + 2]] : [[-13.6, hy + 1.5], [13.6, hy + 1.5]];
    c.beginPath();
    if (side) { c.moveTo(-2.4, hy - 2); c.quadraticCurveTo(-4.4, hy - 12, -1, hy - 14.6); }
    else c.arc(0, hy, 14.6, Math.PI + .25, -.25);
    c.stroke(); c.lineCap = 'butt';
    for (const [x, y] of muffs) {
      c.fillStyle = shade(L.earmuff, -.18); circ(c, x, y, 5.6); c.fill();
      c.fillStyle = L.earmuff; circ(c, x - .5, y - .5, 4.6); c.fill();
      c.fillStyle = 'rgba(255,255,255,.55)'; circ(c, x - 1.6, y - 1.8, 1.4); c.fill();
    }
  }
  if (L.snowball && !back) {
    const x = side ? .5 - sw * 2.5 : 10, y = armY + 11 - (side ? 0 : sw * 1.8);
    c.fillStyle = '#d8e2ee'; circ(c, x, y - 1, 4.4); c.fill(); c.fillStyle = '#ffffff'; circ(c, x - .6, y - 1.6, 3.6); c.fill();
  }
  c.restore();
};

// ───── hàm vẽ dùng chung ─────
// cây tiêu huyền đầu đông: thân loang lổ trắng xanh, cành trơ trụi đọng tuyết, vài quả tròn lủng lẳng
function cjPlaneTree(c) {
  c.fillStyle = 'rgba(40,50,70,.16)'; ell(c, 0, 2, 40, 7); c.fill();
  c.fillStyle = '#f7fafd'; ell(c, 0, 1, 30, 5); c.fill();
  c.fillStyle = '#b8b098'; c.beginPath(); c.moveTo(-9, 0); c.quadraticCurveTo(-6, -40, -5, -70); c.lineTo(5, -70); c.quadraticCurveTo(6, -40, 9, 0); c.closePath(); c.fill();
  for (const [x, y, w, h, col] of [[-4, -12, 4, 7, '#ece6d2'], [3, -26, 3.4, 8, '#8a9a7a'], [-3, -40, 4, 6, '#ece6d2'], [2, -54, 3, 6, '#9aa88a'], [-4, -62, 2.6, 4, '#d8d0b8'], [4, -8, 3, 5, '#8a9a7a']]) { c.fillStyle = col; ell(c, x, y, w, h); c.fill(); }
  const br = [[0, -66, -40, -110, 5], [0, -66, 38, -116, 5], [0, -68, -4, -150, 4.6], [-40, -110, -62, -130, 3], [-40, -110, -34, -150, 2.6], [38, -116, 62, -134, 3], [38, -116, 30, -156, 2.6], [-4, -150, -20, -172, 2], [-4, -150, 12, -174, 2], [-62, -130, -76, -138, 1.6], [62, -134, 74, -146, 1.6], [-34, -150, -42, -166, 1.6], [30, -156, 38, -170, 1.6]];
  c.lineCap = 'round';
  for (const [x0, y0, x1, y1, w] of br) { c.strokeStyle = '#a8a088'; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + (x1 - x0) * .15, (y0 + y1) / 2 + 6, x1, y1); c.stroke(); }
  for (const [x0, y0, x1, y1, w] of br) { c.strokeStyle = '#ffffff'; c.lineWidth = Math.max(1.2, w * .55); c.beginPath(); c.moveTo(x0, y0 - w * .5); c.quadraticCurveTo((x0 + x1) / 2 + (x1 - x0) * .15, (y0 + y1) / 2 + 6 - w * .6, x1, y1 - w * .4); c.stroke(); }
  c.lineCap = 'butt';
  for (const [x, y] of [[-56, -122], [-30, -140], [48, -126], [22, -150], [-12, -160], [66, -138]]) { c.strokeStyle = '#6b5a40'; c.lineWidth = .8; c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x, y - 1); c.stroke(); c.fillStyle = '#8a6a40'; circ(c, x, y + 2, 3.4); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y + 1.4, 3.4, Math.PI, 0); c.fill(); }
}
// cây thông phủ tuyết bốn tầng
function cjPineTree(c) {
  c.fillStyle = 'rgba(40,50,70,.16)'; ell(c, 0, 2, 30, 6); c.fill();
  c.fillStyle = '#5a3a26'; c.fillRect(-4, -16, 8, 18);
  for (let k = 0; k < 4; k++) {
    const y = -12 - k * 28, w = 34 - k * 7, h = 40;
    c.fillStyle = k % 2 ? '#2f5a44' : '#285040'; c.beginPath(); c.moveTo(-w, y); c.lineTo(0, y - h); c.lineTo(w, y); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.moveTo(0, y - h); c.lineTo(w, y); c.lineTo(w * .3, y); c.closePath(); c.fill();
    c.fillStyle = '#f7fafd'; c.beginPath(); c.moveTo(-w * .62, y - h * .4); c.lineTo(0, y - h); c.lineTo(w * .62, y - h * .4);
    c.quadraticCurveTo(w * .4, y - h * .3, w * .25, y - h * .42); c.quadraticCurveTo(0, y - h * .3, -w * .25, y - h * .42); c.quadraticCurveTo(-w * .4, y - h * .3, -w * .62, y - h * .4); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; for (const s of [-1, 1]) { ell(c, s * w * .8, y - 2, 5, 2); c.fill(); }
  }
}
// người nhỏ dùng trong biểu tượng
function cjMan(c, x, y, col, skin, hair, s = 1) {
  c.fillStyle = col; c.beginPath(); c.arc(x, y + 22 * s, 11 * s, Math.PI, 0); c.fill(); rr(c, x - 9 * s, y + 10 * s, 18 * s, 13 * s, 4 * s); c.fill();
  c.fillStyle = skin || '#f8d5bd'; circ(c, x, y, 8 * s); c.fill();
  c.fillStyle = hair || '#2b2020'; c.beginPath(); c.arc(x, y - 1 * s, 8.4 * s, Math.PI, 0); c.fill();
}
// chuỗi xoắn ADN dọc
function cjHelix(c, x, y0, y1, amp, n, colA, colB, lw) {
  const len = y1 - y0;
  for (let k = 0; k <= n; k++) { const y = y0 + len * k / n, s = Math.sin(k / n * Math.PI * 3); c.strokeStyle = 'rgba(150,160,175,.85)'; c.lineWidth = lw * .45; c.beginPath(); c.moveTo(x + s * amp, y); c.lineTo(x - s * amp, y); c.stroke(); }
  for (const [col, sg] of [[colA, 1], [colB, -1]]) {
    c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath();
    for (let k = 0; k <= 60; k++) { const y = y0 + len * k / 60, s = Math.sin(k / 60 * Math.PI * 3) * sg; k ? c.lineTo(x + s * amp, y) : c.moveTo(x + s * amp, y); }
    c.stroke(); c.lineCap = 'butt';
  }
}
// trang sách cổ in dọc: các cột ô chữ nhỏ
function cjPageCols(c, x0, y0, w, h, col, n) {
  c.fillStyle = col; const cw = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < h / 5 - 1; j++) if ((i * 7 + j * 3) % 9) c.fillRect(x0 + i * cw + cw * .25, y0 + j * 5 + 1, cw * .5, 3);
}

Object.assign(ICONS, {
  // ── Chế độ y tế và bảo hiểm ──
  cjmedsys(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(60, 10); c.lineTo(100, 24); c.quadraticCurveTo(100, 76, 60, 102); c.quadraticCurveTo(20, 76, 20, 24); c.closePath(); c.fill();
    c.fillStyle = '#5aa6f0'; c.beginPath(); c.moveTo(60, 18); c.lineTo(92, 29); c.quadraticCurveTo(92, 72, 60, 93); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(49, 30, 22, 44); c.fillRect(38, 41, 44, 22);
    c.fillStyle = '#2bb35a'; c.fillRect(52, 33, 16, 38); c.fillRect(41, 44, 38, 16);
    for (const [x, col] of [[30, '#e8913a'], [60, '#e5484d'], [90, '#2bb35a']]) { c.fillStyle = '#f8d5bd'; circ(c, x, 92, 6); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, 110, 9, Math.PI, 0); c.fill(); }
  },
  cjfee(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(18, 10); c.lineTo(78, 10); c.lineTo(78, 98);
    for (let k = 0; k < 6; k++) { c.lineTo(78 - k * 10 - 5, 92); c.lineTo(78 - (k + 1) * 10, 98); } c.closePath(); c.fill();
    c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#2bb35a'; c.fillRect(42, 16, 12, 4); c.fillRect(46, 12, 4, 12);
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 5; k++) { c.fillRect(26, 32 + k * 9, 26, 3); c.fillRect(58, 32 + k * 9, 12, 3); }
    c.fillStyle = '#3a4250'; c.fillRect(26, 80, 44, 3);
    for (const y of [100, 92, 84]) { c.fillStyle = '#d9a020'; ell(c, 94, y, 16, 6); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 94, y - 2.4, 16, 6); c.fill(); }
    c.fillStyle = '#b07a10'; c.font = 'bold 10px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 94, 82);
  },
  cjmedteam(c) {
    shadow(c, 50, 112);
    const p = (x, y, s, coat, skin, hair, cap) => {
      c.fillStyle = coat; c.beginPath(); c.arc(x, y + 34 * s, 20 * s, Math.PI, 0); c.fill(); rr(c, x - 16 * s, y + 14 * s, 32 * s, 22 * s, 8 * s); c.fill();
      c.fillStyle = skin; circ(c, x, y, 12 * s); c.fill();
      c.fillStyle = hair; c.beginPath(); c.arc(x, y - 2 * s, 12.5 * s, Math.PI, 0); c.fill();
      if (cap) { c.fillStyle = cap; rr(c, x - 9 * s, y - 17 * s, 18 * s, 7 * s, 2); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(x - 1.5, y - 16 * s, 3, 5 * s); }
      c.fillStyle = '#2b2020'; circ(c, x - 4 * s, y + 2 * s, 1.4 * s); c.fill(); circ(c, x + 4 * s, y + 2 * s, 1.4 * s); c.fill();
    };
    p(28, 66, .85, '#7ac0e8', '#f8d5bd', '#2b2020', '#ffffff');
    p(92, 66, .85, '#5ab08a', '#e2b08c', '#1f1a1d');
    p(60, 58, 1, '#ffffff', '#efc39f', '#231c1c');
    c.strokeStyle = '#3a4250'; c.lineWidth = 2; c.beginPath(); c.moveTo(53, 73); c.quadraticCurveTo(51, 86, 60, 88); c.quadraticCurveTo(69, 86, 67, 73); c.stroke(); c.fillStyle = '#9aa3ad'; circ(c, 60, 90, 3); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(55, 12, 10, 26); c.fillRect(47, 20, 26, 10);
  },
  cjremote(c) {
    shadow(c, 52, 106);
    c.fillStyle = '#3a4250'; rr(c, 18, 22, 84, 60, 5); c.fill(); c.fillStyle = '#bfe0f2'; c.fillRect(23, 27, 74, 50);
    c.save(); c.beginPath(); c.rect(23, 27, 74, 50); c.clip();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(60, 80, 22, Math.PI, 0); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(53, 61); c.quadraticCurveTo(52, 72, 60, 73); c.stroke();
    c.restore();
    c.fillStyle = '#efc39f'; circ(c, 60, 46, 10); c.fill(); c.fillStyle = '#231c1c'; c.beginPath(); c.arc(60, 44, 10.5, Math.PI, 0); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 56, 47, 1.2); c.fill(); circ(c, 64, 47, 1.2); c.fill();
    c.fillStyle = '#2bb35a'; c.fillRect(30, 32, 10, 3); c.fillRect(33.5, 28.5, 3, 10);
    c.fillStyle = '#9aa3ad'; c.beginPath(); c.moveTo(8, 86); c.lineTo(112, 86); c.lineTo(104, 96); c.lineTo(16, 96); c.closePath(); c.fill(); c.fillStyle = '#7a8692'; c.fillRect(48, 86, 24, 3);
    c.fillStyle = '#3a4250'; c.fillRect(18, 80, 84, 6);
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.lineCap = 'round'; for (const r of [6, 12, 18]) { c.beginPath(); c.arc(102, 26, r, -Math.PI * .75, -Math.PI * .25); c.stroke(); } c.lineCap = 'butt';
    c.fillStyle = '#2bb35a'; circ(c, 102, 26, 2.6); c.fill();
  },
  cjmedicine(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#e8913a'; rr(c, 18, 38, 40, 62, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(23, 42, 6, 54);
    c.fillStyle = '#ffffff'; rr(c, 14, 24, 48, 16, 3); c.fill(); c.fillStyle = '#d8dde4'; for (let x = 18; x < 60; x += 5) c.fillRect(x, 26, 2, 12);
    c.fillStyle = '#ffffff'; c.fillRect(22, 56, 32, 26); c.fillStyle = '#2bb35a'; c.fillRect(35, 59, 6, 20); c.fillRect(28, 66, 20, 6);
    c.save(); c.translate(88, 38); c.rotate(.6);
    c.fillStyle = '#ffffff'; rr(c, -18, -7, 36, 14, 7); c.fill();
    c.save(); c.beginPath(); c.rect(-18, -7, 18, 14); c.clip(); c.fillStyle = '#e5484d'; rr(c, -18, -7, 36, 14, 7); c.fill(); c.restore();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-12, -4, 22, 2.4); c.restore();
    c.fillStyle = '#c9ced6'; rr(c, 66, 64, 46, 34, 4); c.fill();
    for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { c.fillStyle = '#f4f6f8'; ell(c, 75 + k * 14, 74 + r * 14, 5.4, 4.4); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 75 + k * 14, 74 + r * 14, 3.4, 2.6); c.fill(); }
  },
  cjblindspot(c) {
    c.fillStyle = '#3a4250'; rr(c, 6, 8, 108, 104, 12); c.fill();
    c.fillStyle = 'rgba(255,224,122,.85)'; c.beginPath(); c.moveTo(32, 22); c.lineTo(50, 22); c.lineTo(82, 104); c.lineTo(8, 104); c.closePath(); c.fill();
    c.fillStyle = '#9aa3ad'; rr(c, 26, 12, 30, 12, 3); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(30, 22, 22, 3);
    cjMan(c, 28, 74, '#3f8ee0', '#f8d5bd', '#2b2020', .9); cjMan(c, 54, 76, '#2bb35a', '#e2b08c', '#1f1a1d', .9);
    cjMan(c, 96, 80, '#6b7280', '#b8a898', '#3a3a3a', .8);
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.6; c.setLineDash([4, 3]); circ(c, 96, 86, 17); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#ffffff'; c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 98, 54);
  },
  cjpremium(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#ffffff'; rr(c, 8, 34, 54, 58, 4); c.fill(); c.fillStyle = '#e5484d'; rr(c, 8, 34, 54, 14, 4); c.fill(); c.fillRect(8, 42, 54, 6);
    c.fillStyle = '#3a4250'; c.fillRect(18, 28, 4, 12); c.fillRect(48, 28, 4, 12);
    c.fillStyle = '#d8dde4'; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) c.fillRect(14 + k * 12, 54 + r * 12, 8, 8);
    c.fillStyle = '#2bb35a'; c.fillRect(38, 78, 8, 8);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(90, 44); c.lineTo(112, 52); c.quadraticCurveTo(112, 86, 90, 102); c.quadraticCurveTo(68, 86, 68, 52); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(90, 86); c.bezierCurveTo(74, 74, 78, 58, 90, 66); c.bezierCurveTo(102, 58, 106, 74, 90, 86); c.fill();
    c.fillStyle = '#d9a020'; circ(c, 90, 18, 11); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 90, 17, 9); c.fill();
    c.fillStyle = '#b07a10'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 90, 17);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(84, 32); c.lineTo(96, 32); c.lineTo(90, 40); c.closePath(); c.fill();
  },
  cjcopay(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(52, 60); c.arc(52, 60, 38, -Math.PI / 2 + 1.6, Math.PI * 1.5); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(52, 60); c.arc(52, 60, 38, Math.PI * .9, Math.PI * 1.3); c.closePath(); c.fill();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(60, 56); c.arc(60, 56, 38, -Math.PI / 2, -Math.PI / 2 + 1.6); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(40, 72); c.lineTo(52, 66); c.lineTo(64, 72); c.quadraticCurveTo(64, 88, 52, 94); c.quadraticCurveTo(40, 88, 40, 72); c.fill();
    c.fillStyle = '#2bb35a'; c.fillRect(50, 72, 4, 14); c.fillRect(45, 77, 14, 4);
    cjMan(c, 98, 70, '#e8913a', '#f8d5bd', '#2b2020', .9);
    c.fillStyle = '#ffd24a'; circ(c, 84, 98, 6); c.fill(); c.fillStyle = '#d9a020'; circ(c, 84, 98, 3.6); c.fill();
  },
  cjgap(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#3a4250'; c.fillRect(10, 102, 100, 4);
    c.fillStyle = '#ffd24a'; c.fillRect(18, 38, 32, 64); c.fillStyle = '#f0b820'; c.fillRect(42, 38, 8, 64);
    c.fillStyle = '#9aa3ad'; c.fillRect(72, 80, 32, 22); c.fillStyle = '#7a8692'; c.fillRect(96, 80, 8, 22);
    cjMan(c, 34, 18, '#2bb35a', '#f8d5bd', '#2b2020', .9); cjMan(c, 88, 60, '#6b7280', '#e2b08c', '#1f1a1d', .9);
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(61, 44); c.lineTo(61, 76); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(55, 46); c.lineTo(61, 36); c.lineTo(67, 46); c.closePath(); c.fill(); c.beginPath(); c.moveTo(55, 74); c.lineTo(61, 84); c.lineTo(67, 74); c.closePath(); c.fill();
  },
  // ── Tâm lý con người ──
  cjpsych(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#b38cf0'; c.beginPath(); c.moveTo(34, 106); c.lineTo(34, 86); c.quadraticCurveTo(14, 72, 16, 48); c.quadraticCurveTo(18, 14, 54, 12); c.quadraticCurveTo(92, 12, 94, 44); c.lineTo(104, 62); c.lineTo(94, 64); c.lineTo(94, 76); c.quadraticCurveTo(92, 84, 78, 82); c.lineTo(76, 106); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(24, 50); c.quadraticCurveTo(26, 22, 54, 20); c.lineTo(52, 30); c.quadraticCurveTo(34, 32, 32, 52); c.closePath(); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath();
    for (let a = 0; a < 13; a += .2) { const r = 1.5 + a * 1.7, x = 54 + Math.cos(a) * r, y = 46 + Math.sin(a) * r * .9; a ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(54, 52); c.bezierCurveTo(46, 46, 48, 38, 54, 42); c.bezierCurveTo(60, 38, 62, 46, 54, 52); c.fill();
  },
  cjunconscious(c) {
    c.fillStyle = '#cfe8f6'; rr(c, 8, 8, 104, 40, 10); c.fill();
    c.fillStyle = '#3f6fa0'; rr(c, 8, 44, 104, 66, 10); c.fill(); c.fillRect(8, 44, 104, 10);
    c.fillStyle = 'rgba(200,235,250,.75)'; c.beginPath(); c.moveTo(38, 46); c.lineTo(84, 46); c.lineTo(102, 70); c.lineTo(88, 100); c.lineTo(36, 104); c.lineTo(18, 76); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(42, 46); c.lineTo(56, 20); c.lineTo(63, 30); c.lineTo(70, 24); c.lineTo(82, 46); c.closePath(); c.fill();
    c.fillStyle = '#e0eef6'; c.beginPath(); c.moveTo(63, 30); c.lineTo(70, 24); c.lineTo(82, 46); c.lineTo(68, 46); c.closePath(); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); for (let x = 8; x <= 112; x += 2) { const y = 45 + Math.sin(x * .35) * 1.6; x > 8 ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    c.strokeStyle = '#3f6fa0'; c.lineWidth = 2.6; c.lineCap = 'round'; for (const x of [50, 70]) { c.beginPath(); c.arc(x, 72, 6, .2, Math.PI - .2); c.stroke(); } c.lineCap = 'butt';
    c.fillStyle = '#3f6fa0'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('z', 80, 62); c.font = 'bold 8px sans-serif'; c.fillText('z', 87, 56);
  },
  cjselfesteem(c) {
    shadow(c, 40, 110);
    c.fillStyle = 'rgba(255,154,193,.3)'; circ(c, 60, 52, 46); c.fill();
    c.fillStyle = '#ff9ac1'; c.beginPath(); c.moveTo(60, 60); c.bezierCurveTo(22, 34, 34, 2, 60, 22); c.bezierCurveTo(86, 2, 98, 34, 60, 60); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(60, 108, 26, Math.PI, 0); c.fill(); rr(c, 36, 78, 48, 32, 12); c.fill();
    c.fillStyle = '#f8d5bd'; circ(c, 60, 58, 15); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 55, 15.5, Math.PI, 0); c.fill();
    c.strokeStyle = '#2b2020'; c.lineWidth = 1.8; for (const x of [54, 66]) { c.beginPath(); c.arc(x, 60, 3, Math.PI + .3, -.3); c.stroke(); }
    c.beginPath(); c.arc(60, 64, 4, .3, Math.PI - .3); c.stroke();
    c.strokeStyle = '#2f6fc0'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, 86); c.quadraticCurveTo(56, 98, 74, 86); c.moveTo(80, 86); c.quadraticCurveTo(64, 98, 46, 86); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#f8d5bd'; circ(c, 74, 86, 4); c.fill(); circ(c, 46, 86, 4); c.fill();
    star(c, 20, 26, 7, 3, '#ffd24a'); star(c, 102, 30, 6, 2.6, '#ffd24a');
  },
  cjinferior(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#c9a230'; c.fillRect(64, 70, 40, 36); c.fillStyle = '#e8c048'; c.fillRect(64, 70, 40, 6);
    cjMan(c, 84, 36, '#e8913a', '#efc39f', '#231c1c', 1.3);
    star(c, 84, 12, 8, 3.4, '#ffd24a');
    c.save(); c.translate(34, 80); c.rotate(.25); cjMan(c, 0, 0, '#9aa3ad', '#e2b08c', '#4a4a4a', .85); c.restore();
    c.fillStyle = '#9aa7b5'; for (const [x, y, r] of [[22, 48, 8], [32, 44, 10], [42, 49, 7]]) { circ(c, x, y, r); c.fill(); } c.fillRect(22, 48, 20, 7);
    c.strokeStyle = '#5ad1ff'; c.lineWidth = 1.6; for (const x of [26, 34, 40]) { c.beginPath(); c.moveTo(x, 60); c.lineTo(x - 2, 66); c.stroke(); }
    c.fillStyle = '#5ad1ff'; c.beginPath(); c.moveTo(48, 68); c.quadraticCurveTo(52, 74, 48, 76); c.quadraticCurveTo(44, 74, 48, 68); c.fill();
  },
  cjbias(c) {
    shadow(c, 50, 110);
    cjMan(c, 36, 64, '#3f8ee0', '#f8d5bd', '#2b2020', 1.2); cjMan(c, 84, 64, '#2bb35a', '#e2b08c', '#1f1a1d', 1.2);
    c.fillStyle = 'rgba(229,72,77,.55)'; circ(c, 36, 60, 22); c.fill(); circ(c, 84, 60, 22); c.fill();
    c.strokeStyle = '#2b2f36'; c.lineWidth = 5; circ(c, 36, 60, 22); c.stroke(); circ(c, 84, 60, 22); c.stroke();
    c.beginPath(); c.moveTo(56, 56); c.quadraticCurveTo(60, 50, 64, 56); c.stroke();
    c.lineWidth = 4; c.beginPath(); c.moveTo(14, 56); c.lineTo(4, 50); c.moveTo(106, 56); c.lineTo(116, 50); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, 28, 50, 6, 3); c.fill(); ell(c, 76, 50, 6, 3); c.fill();
  },
  cjillusion(c) {
    shadow(c, 46, 110);
    c.lineWidth = 5; c.lineCap = 'round';
    c.strokeStyle = '#3f8ee0'; c.beginPath(); c.moveTo(32, 44); c.lineTo(88, 44); c.moveTo(32, 44); c.lineTo(20, 32); c.moveTo(32, 44); c.lineTo(20, 56); c.moveTo(88, 44); c.lineTo(100, 32); c.moveTo(88, 44); c.lineTo(100, 56); c.stroke();
    c.strokeStyle = '#e5484d'; c.beginPath(); c.moveTo(32, 84); c.lineTo(88, 84); c.moveTo(32, 84); c.lineTo(44, 72); c.moveTo(32, 84); c.lineTo(44, 96); c.moveTo(88, 84); c.lineTo(76, 72); c.moveTo(88, 84); c.lineTo(76, 96); c.stroke();
    c.lineCap = 'butt'; c.strokeStyle = 'rgba(58,66,80,.5)'; c.lineWidth = 1.4; c.setLineDash([3, 3]); for (const x of [32, 88]) { c.beginPath(); c.moveTo(x, 36); c.lineTo(x, 92); c.stroke(); } c.setLineDash([]);
    c.fillStyle = '#ff9f43'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 104, 16);
  },
  cjmotivate(c) {
    shadow(c, 50, 110);
    for (const [x, y, w] of [[14, 84, 30], [40, 64, 30], [66, 44, 30]]) { c.fillStyle = '#2bb35a'; c.fillRect(x, y, w, 106 - y); c.fillStyle = '#5ad18a'; c.fillRect(x, y, w, 5); }
    c.fillStyle = '#6b4a30'; c.fillRect(92, 16, 3, 30); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(95, 16); c.lineTo(112, 22); c.lineTo(95, 28); c.closePath(); c.fill();
    cjMan(c, 55, 40, '#ff9f43', '#f8d5bd', '#2b2020', .9);
    c.strokeStyle = '#ff9f43'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(62, 50); c.lineTo(70, 36); c.stroke(); c.lineCap = 'butt';
    star(c, 78, 26, 8, 3.4, '#ffd24a');
    c.strokeStyle = '#ffb020'; c.lineWidth = 3; c.beginPath(); c.moveTo(18, 70); c.quadraticCurveTo(26, 40, 50, 28); c.stroke();
    c.fillStyle = '#ffb020'; c.beginPath(); c.moveTo(44, 22); c.lineTo(56, 26); c.lineTo(46, 34); c.closePath(); c.fill();
  },
  cjintrovert(c) {
    shadow(c, 44, 110);
    c.fillStyle = 'rgba(179,140,240,.25)'; circ(c, 52, 64, 40); c.fill(); c.strokeStyle = 'rgba(179,140,240,.7)'; c.lineWidth = 2; circ(c, 52, 64, 40); c.stroke();
    c.fillStyle = '#c96a4a'; rr(c, 24, 70, 56, 30, 10); c.fill(); rr(c, 20, 56, 14, 40, 6); c.fill(); rr(c, 70, 56, 14, 40, 6); c.fill();
    cjMan(c, 52, 58, '#5a7a9a', '#f8d5bd', '#3a2420', 1.1);
    c.strokeStyle = '#2b2f36'; c.lineWidth = 3; c.beginPath(); c.arc(52, 57, 11, Math.PI * 1.05, -.05 * Math.PI); c.stroke(); c.fillStyle = '#e5484d'; rr(c, 39, 54, 5, 9, 2); c.fill(); rr(c, 60, 54, 5, 9, 2); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(52, 76); c.lineTo(38, 72); c.lineTo(38, 86); c.lineTo(52, 90); c.lineTo(66, 86); c.lineTo(66, 72); c.closePath(); c.fill(); c.fillStyle = '#e0a820'; c.fillRect(51, 76, 2, 14);
    for (const [x, y] of [[104, 26], [100, 96]]) { c.fillStyle = '#d8dde4'; rr(c, x - 10, y - 7, 20, 14, 5); c.fill(); c.fillStyle = '#9aa3ad'; for (let k = -1; k <= 1; k++) { circ(c, x + k * 5, y, 1.4); c.fill(); } }
  },
  cjresilience(c) {
    shadow(c, 40, 110);
    c.strokeStyle = '#7a8692'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, 104);
    for (let k = 0; k < 6; k++) { c.lineTo(80, 100 - k * 6 - 3); c.lineTo(40, 100 - k * 6 - 6); } c.stroke();
    c.fillStyle = '#5a6470'; rr(c, 34, 100, 52, 8, 3); c.fill(); rr(c, 34, 60, 52, 6, 3); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 60, 24, 13); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; circ(c, 55, 19, 4); c.fill();
    c.strokeStyle = 'rgba(58,66,80,.4)'; c.lineWidth = 2; for (const x of [44, 76]) { c.beginPath(); c.moveTo(x, 54); c.lineTo(x + (x < 60 ? -4 : 4), 42); c.stroke(); }
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(98, 90); c.lineTo(98, 30); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(90, 34); c.lineTo(98, 20); c.lineTo(106, 34); c.closePath(); c.fill();
    c.fillStyle = '#5ad18a'; c.beginPath(); c.moveTo(22, 100); c.quadraticCurveTo(14, 84, 22, 74); c.quadraticCurveTo(30, 84, 22, 100); c.fill(); c.fillStyle = '#2bb35a'; c.fillRect(21, 92, 2, 12);
  },
  // ── Công nghệ sinh học ──
  cjbiotech(c) {
    shadow(c, 44, 110);
    c.fillStyle = 'rgba(200,235,250,.7)'; c.beginPath(); c.moveTo(46, 14); c.lineTo(46, 46); c.lineTo(20, 94); c.quadraticCurveTo(16, 104, 28, 104); c.lineTo(84, 104); c.quadraticCurveTo(96, 104, 92, 94); c.lineTo(66, 46); c.lineTo(66, 14); c.closePath(); c.fill();
    c.fillStyle = '#5ad18a'; c.beginPath(); c.moveTo(34, 70); c.lineTo(78, 70); c.lineTo(92, 96); c.quadraticCurveTo(94, 102, 86, 102); c.lineTo(26, 102); c.quadraticCurveTo(18, 102, 20, 96); c.closePath(); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(46, 14); c.lineTo(46, 46); c.lineTo(20, 94); c.quadraticCurveTo(16, 104, 28, 104); c.lineTo(84, 104); c.quadraticCurveTo(96, 104, 92, 94); c.lineTo(66, 46); c.lineTo(66, 14); c.stroke();
    c.fillStyle = '#3a4250'; c.fillRect(42, 10, 28, 6);
    cjHelix(c, 56, 22, 96, 10, 9, '#3f8ee0', '#e5484d', 2.6);
    c.fillStyle = '#2bb35a'; c.save(); c.translate(98, 30); c.rotate(-.5); ell(c, 0, 0, 12, 6); c.fill(); c.restore(); c.strokeStyle = '#2bb35a'; c.lineWidth = 2; c.beginPath(); c.moveTo(88, 40); c.lineTo(106, 22); c.stroke();
  },
  cjgene(c) {
    shadow(c, 40, 112);
    cjHelix(c, 50, 8, 108, 18, 11, '#3f8ee0', '#e5484d', 4);
    c.strokeStyle = '#3a4250'; c.lineWidth = 6; circ(c, 76, 56, 22); c.stroke(); c.fillStyle = 'rgba(255,236,150,.3)'; circ(c, 76, 56, 19); c.fill();
    c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(92, 72); c.lineTo(108, 90); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#ffd24a'; for (const [x, y] of [[68, 50], [78, 58], [70, 64]]) { circ(c, x, y, 3); c.fill(); }
  },
  cjcell(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#c9f0d0'; ell(c, 60, 58, 48, 42); c.fill(); c.strokeStyle = '#5ab08a'; c.lineWidth = 4; ell(c, 60, 58, 48, 42); c.stroke();
    c.fillStyle = '#b38cf0'; circ(c, 58, 56, 16); c.fill(); c.fillStyle = '#8a5ad0'; circ(c, 60, 58, 6); c.fill();
    for (const [x, y, r] of [[30, 44, .5], [86, 72, -.4], [40, 82, .2]]) { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = '#ff9f43'; ell(c, 0, 0, 10, 5); c.fill(); c.strokeStyle = '#d0741a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-7, 0); for (let k = -6; k <= 6; k += 3) c.lineTo(k, k % 2 ? -2.4 : 2.4); c.stroke(); c.restore(); }
    c.fillStyle = '#5ab08a'; for (const [x, y] of [[80, 36], [88, 46], [34, 66], [70, 88], [24, 56], [94, 58]]) { circ(c, x, y, 2.4); c.fill(); }
  },
  cjstemcell(c) {
    shadow(c, 50, 112);
    c.fillStyle = '#c9f0d0'; circ(c, 60, 58, 20); c.fill(); c.strokeStyle = '#5ab08a'; c.lineWidth = 3; circ(c, 60, 58, 20); c.stroke(); c.fillStyle = '#b38cf0'; circ(c, 60, 58, 8); c.fill();
    c.strokeStyle = '#9aa3ad'; c.lineWidth = 3; c.lineCap = 'round';
    for (const [x0, y0, x1, y1] of [[46, 44, 30, 28], [74, 44, 90, 28], [60, 80, 60, 94]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
    c.lineCap = 'butt';
    c.fillStyle = '#e5484d'; ell(c, 20, 20, 14, 10); c.fill(); c.fillStyle = '#b8322a'; ell(c, 20, 20, 6, 3.6); c.fill();
    c.strokeStyle = '#ffb020'; c.lineWidth = 2.4; c.lineCap = 'round'; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; c.beginPath(); c.moveTo(100, 20); c.lineTo(100 + Math.cos(a) * 14, 20 + Math.sin(a) * 14); c.stroke(); } c.lineCap = 'butt';
    c.fillStyle = '#ffd24a'; circ(c, 100, 20, 7); c.fill();
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(60, 114); c.bezierCurveTo(42, 102, 46, 90, 60, 98); c.bezierCurveTo(74, 90, 78, 102, 60, 114); c.fill();
  },
  cjtrial(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#8a6242'; rr(c, 14, 14, 62, 90, 5); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(20, 24, 50, 74);
    c.fillStyle = '#9aa3ad'; rr(c, 34, 8, 22, 12, 3); c.fill();
    for (let k = 0; k < 4; k++) { const y = 32 + k * 16; c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; c.strokeRect(26, y, 9, 9); c.fillStyle = '#c9ced6'; c.fillRect(40, y + 3, 24, 3); if (k < 3) { c.strokeStyle = '#2bb35a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(27, y + 4); c.lineTo(30, y + 8); c.lineTo(36, y - 1); c.stroke(); } }
    c.save(); c.translate(94, 60); c.rotate(.7);
    c.fillStyle = 'rgba(200,235,250,.9)'; c.fillRect(-6, -26, 12, 36); c.strokeStyle = '#7a8692'; c.lineWidth = 1.6; c.strokeRect(-6, -26, 12, 36);
    c.fillStyle = '#3f8ee0'; c.fillRect(-5, -8, 10, 17); c.fillStyle = '#7a8692'; c.fillRect(-2, -38, 4, 12); c.fillRect(-9, -40, 18, 4); c.fillRect(-1, 10, 2, 16);
    c.restore();
  },
  cjnewdrug(c) {
    shadow(c, 44, 110);
    c.fillStyle = 'rgba(90,209,255,.25)'; circ(c, 58, 60, 40); c.fill();
    c.save(); c.translate(58, 60); c.rotate(-.7);
    c.fillStyle = '#ffffff'; rr(c, -32, -14, 64, 28, 14); c.fill();
    c.save(); c.beginPath(); c.rect(-32, -14, 32, 28); c.clip(); c.fillStyle = '#3f8ee0'; rr(c, -32, -14, 64, 28, 14); c.fill(); c.restore();
    c.strokeStyle = 'rgba(58,66,80,.3)'; c.lineWidth = 1.4; rr(c, -32, -14, 64, 28, 14); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.55)'; rr(c, -24, -9, 44, 5, 2.5); c.fill(); c.restore();
    star(c, 98, 22, 10, 4, '#ffd24a'); star(c, 20, 96, 7, 3, '#ffd24a'); star(c, 102, 92, 5, 2, '#ff9ac1');
    c.fillStyle = '#2bb35a'; c.fillRect(14, 22, 14, 5); c.fillRect(18.5, 17.5, 5, 14);
  },
  cjclone(c) {
    shadow(c, 52, 106);
    const sheep = x => {
      c.fillStyle = '#3a3440'; c.fillRect(x - 10, 82, 4, 18); c.fillRect(x + 6, 82, 4, 18);
      c.fillStyle = '#f4f0e8'; for (const [dx, dy, r] of [[-10, 70, 11], [0, 64, 12], [10, 70, 11], [-4, 78, 10], [6, 78, 10]]) { circ(c, x + dx, dy, r); c.fill(); }
      c.fillStyle = '#d8d0c0'; circ(c, x + 4, 72, 5); c.fill();
      c.fillStyle = '#3a3440'; ell(c, x + 14, 58, 7, 9); c.fill(); c.fillStyle = '#ffffff'; circ(c, x + 16, 56, 1.6); c.fill();
      c.fillStyle = '#3a3440'; ell(c, x + 8, 52, 4, 2); c.fill();
    };
    sheep(26); sheep(84);
    c.fillStyle = '#3f8ee0'; c.fillRect(50, 58, 16, 4); c.fillRect(50, 68, 16, 4);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 2.6; c.beginPath(); c.arc(58, 34, 22, Math.PI * 1.1, -.1 * Math.PI); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(74, 20); c.lineTo(84, 30); c.lineTo(72, 32); c.closePath(); c.fill();
  },
  cjbioethics(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#8a6242'; c.fillRect(57, 22, 6, 80); c.fillRect(38, 98, 44, 8); c.fillStyle = '#c9a050'; circ(c, 60, 20, 6); c.fill();
    c.strokeStyle = '#8a6242'; c.lineWidth = 4; c.beginPath(); c.moveTo(18, 30); c.lineTo(102, 30); c.stroke();
    c.lineWidth = 1.4; for (const x of [22, 98]) { c.beginPath(); c.moveTo(x, 30); c.lineTo(x - 14, 62); c.moveTo(x, 30); c.lineTo(x + 14, 62); c.stroke(); }
    c.fillStyle = '#c9a050'; for (const x of [22, 98]) { c.beginPath(); c.moveTo(x - 18, 62); c.lineTo(x + 18, 62); c.quadraticCurveTo(x, 76, x - 18, 62); c.fill(); }
    cjHelix(c, 22, 36, 60, 7, 4, '#3f8ee0', '#e5484d', 2.4);
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(98, 60); c.bezierCurveTo(84, 50, 88, 36, 98, 44); c.bezierCurveTo(108, 36, 112, 50, 98, 60); c.fill();
  },
  cjincurable(c) {
    shadow(c, 52, 108);
    c.fillStyle = '#9aa3ad'; c.fillRect(14, 70, 4, 34); c.fillRect(86, 76, 4, 28);
    c.fillStyle = '#e8eef4'; rr(c, 12, 68, 82, 14, 3); c.fill(); c.fillStyle = '#7ac0e8'; rr(c, 34, 62, 60, 14, 5); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 14, 58, 22, 12, 5); c.fill();
    c.fillStyle = '#e2b08c'; circ(c, 26, 54, 9); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(26, 52, 9.4, Math.PI * 1.1, Math.PI * 1.9); c.fill();
    c.strokeStyle = '#2b2020'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(24, 56); c.lineTo(28, 56); c.stroke();
    c.fillStyle = '#9aa3ad'; c.fillRect(102, 20, 3, 84); c.fillRect(96, 100, 15, 4); c.fillRect(96, 20, 14, 3);
    c.fillStyle = 'rgba(200,235,250,.9)'; rr(c, 96, 24, 14, 22, 4); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(98, 34, 10, 10);
    c.strokeStyle = '#9aa3ad'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(103, 46); c.quadraticCurveTo(100, 64, 70, 66); c.stroke();
    c.fillStyle = '#7a8692'; for (const [x, y, r] of [[40, 24, 10], [52, 18, 13], [66, 24, 10]]) { circ(c, x, y, r); c.fill(); } c.fillRect(40, 24, 26, 10);
    c.fillStyle = '#ffffff'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 53, 24);
  },
  // ── Ghi chép và nghề in ──
  cjmetaltype(c) {
    shadow(c, 50, 110);
    const blk = (x, y) => {
      c.fillStyle = '#6b7280'; c.fillRect(x, y + 10, 26, 26);
      c.fillStyle = '#9aa3ad'; c.beginPath(); c.moveTo(x, y + 10); c.lineTo(x + 8, y); c.lineTo(x + 34, y); c.lineTo(x + 26, y + 10); c.closePath(); c.fill();
      c.fillStyle = '#4a5260'; c.beginPath(); c.moveTo(x + 26, y + 10); c.lineTo(x + 34, y); c.lineTo(x + 34, y + 26); c.lineTo(x + 26, y + 36); c.closePath(); c.fill();
      c.fillStyle = '#2b2f36'; c.fillRect(x + 6, y + 15, 14, 2.4); c.fillRect(x + 12, y + 13, 2.4, 18); c.fillRect(x + 6, y + 23, 14, 2.4); c.fillRect(x + 7, y + 29, 12, 2.4);
    };
    blk(14, 64); blk(48, 64); blk(82, 64); blk(30, 30); blk(64, 30);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(16, 76, 3, 20);
  },
  cjprinting(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#5a3a26'; rr(c, 10, 60, 72, 40, 3); c.fill(); c.fillStyle = '#2b2f36'; c.fillRect(16, 66, 60, 28);
    c.fillStyle = '#4a5260'; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) c.fillRect(18 + i * 10, 68 + j * 9, 8, 7);
    c.fillStyle = '#f4ecd8'; c.beginPath(); c.moveTo(40, 64); c.quadraticCurveTo(52, 20, 100, 14); c.lineTo(108, 62); c.quadraticCurveTo(70, 60, 60, 66); c.closePath(); c.fill();
    c.strokeStyle = '#c9b89a'; c.lineWidth = 1.2; c.stroke();
    c.save(); c.translate(80, 40); c.rotate(-.18); cjPageCols(c, -16, -18, 32, 34, '#2b2f36', 5); c.restore();
    c.fillStyle = '#8a6242'; rr(c, 84, 82, 28, 14, 6); c.fill(); c.fillStyle = '#c9a888'; rr(c, 86, 76, 24, 8, 3); c.fill();
    c.fillStyle = '#2b2f36'; ell(c, 26, 108, 10, 4); c.fill();
  },
  cjwoodblock(c) {
    shadow(c, 52, 108);
    c.fillStyle = '#6b4226'; c.fillRect(8, 30, 12, 64); c.fillRect(100, 30, 12, 64);
    c.fillStyle = '#b8864a'; c.fillRect(18, 34, 84, 56); c.fillStyle = '#c99a5a'; c.fillRect(18, 34, 84, 6);
    c.strokeStyle = 'rgba(90,58,30,.35)'; c.lineWidth = 1; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(18, 44 + k * 10); c.quadraticCurveTo(60, 40 + k * 10 + (k % 2) * 6, 102, 44 + k * 10); c.stroke(); }
    cjPageCols(c, 24, 42, 72, 44, '#5a3a1a', 9);
    c.fillStyle = '#8a5a30'; c.fillRect(8, 30, 12, 4); c.fillRect(100, 30, 12, 4);
  },
  cjmonk(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#8a8f96'; c.beginPath(); c.moveTo(30, 108); c.quadraticCurveTo(28, 64, 60, 60); c.quadraticCurveTo(92, 64, 90, 108); c.closePath(); c.fill();
    c.fillStyle = '#a8522a'; c.beginPath(); c.moveTo(44, 62); c.lineTo(58, 62); c.lineTo(86, 108); c.lineTo(70, 108); c.closePath(); c.fill();
    c.fillStyle = '#efc39f'; circ(c, 60, 42, 18); c.fill(); c.fillStyle = 'rgba(90,80,70,.18)'; c.beginPath(); c.arc(60, 40, 18, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#efc39f'; circ(c, 42, 44, 4); c.fill(); circ(c, 78, 44, 4); c.fill();
    c.strokeStyle = '#2b2020'; c.lineWidth = 1.8; for (const x of [53, 67]) { c.beginPath(); c.arc(x, 44, 3, .2, Math.PI - .2); c.stroke(); }
    c.beginPath(); c.arc(60, 50, 3.4, .3, Math.PI - .3); c.stroke();
    c.fillStyle = '#efc39f'; c.beginPath(); c.moveTo(54, 92); c.lineTo(60, 70); c.lineTo(66, 92); c.closePath(); c.fill();
    c.fillStyle = '#6b3a1a'; for (let k = 0; k < 9; k++) { const a = Math.PI * .15 + k * Math.PI * .085; circ(c, 60 + Math.cos(a) * 16, 82 + Math.sin(a) * 12, 2.4); c.fill(); }
  },
  cjdamage(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#8a3a2a'; rr(c, 14, 30, 92, 70, 4); c.fill();
    c.fillStyle = '#f4ecd8'; c.beginPath(); c.moveTo(20, 34); c.lineTo(58, 38); c.lineTo(58, 94); c.lineTo(20, 90); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(62, 38); c.lineTo(100, 34); c.lineTo(100, 58); c.lineTo(92, 64); c.lineTo(96, 72); c.lineTo(86, 78); c.lineTo(90, 86); c.lineTo(80, 92); c.lineTo(62, 94); c.closePath(); c.fill();
    cjPageCols(c, 24, 42, 30, 44, '#5a5048', 5);
    c.fillStyle = '#3a2a20'; c.beginPath(); c.moveTo(100, 56); c.lineTo(92, 64); c.lineTo(96, 72); c.lineTo(86, 78); c.lineTo(90, 86); c.lineTo(80, 92); c.lineTo(84, 96); c.lineTo(96, 90); c.lineTo(92, 82); c.lineTo(102, 76); c.lineTo(98, 66); c.lineTo(104, 60); c.closePath(); c.fill();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(96, 46); c.quadraticCurveTo(88, 34, 98, 20); c.quadraticCurveTo(100, 30, 106, 32); c.quadraticCurveTo(112, 42, 104, 50); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(99, 46); c.quadraticCurveTo(95, 38, 100, 32); c.quadraticCurveTo(104, 40, 104, 46); c.closePath(); c.fill();
    c.fillStyle = 'rgba(90,160,220,.4)'; ell(c, 36, 76, 12, 8); c.fill(); c.fillStyle = '#5ad1ff'; c.beginPath(); c.moveTo(22, 12); c.quadraticCurveTo(30, 24, 22, 28); c.quadraticCurveTo(14, 24, 22, 12); c.fill();
  },
  cjcopy(c) {
    shadow(c, 50, 110);
    c.save(); c.translate(36, 58); c.rotate(-.08);
    c.fillStyle = '#d9c8a0'; c.fillRect(-24, -36, 48, 72); c.fillStyle = 'rgba(120,90,50,.25)'; c.fillRect(-24, 20, 48, 16);
    cjPageCols(c, -20, -30, 40, 56, '#3a2a1a', 6); c.restore();
    c.save(); c.translate(86, 62); c.rotate(.06);
    c.fillStyle = '#ffffff'; c.fillRect(-24, -36, 48, 72); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.2; c.strokeRect(-24, -36, 48, 72);
    cjPageCols(c, -20, -30, 40, 56, '#6b7280', 6);
    c.fillStyle = 'rgba(229,72,77,.8)'; rr(c, 6, 18, 14, 14, 2); c.fill(); c.restore();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(52, 16); c.lineTo(66, 16); c.lineTo(66, 10); c.lineTo(78, 20); c.lineTo(66, 30); c.lineTo(66, 24); c.lineTo(52, 24); c.closePath(); c.fill();
  },
  cjrecord(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#8a5a30'; rr(c, 10, 24, 12, 74, 5); c.fill(); rr(c, 98, 24, 12, 74, 5); c.fill();
    c.fillStyle = '#f4ecd8'; c.fillRect(20, 30, 80, 62); c.fillStyle = 'rgba(160,130,80,.25)'; c.fillRect(20, 30, 80, 6);
    cjPageCols(c, 26, 38, 50, 50, '#3a2a1a', 7);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(80, 76); c.lineTo(76, 108); c.lineTo(84, 102); c.lineTo(90, 110); c.lineTo(92, 78); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(92, 78); c.lineTo(96, 108); c.lineTo(102, 100); c.lineTo(108, 106); c.lineTo(100, 76); c.closePath(); c.fill();
    c.fillStyle = '#d9a020'; circ(c, 90, 70, 14); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 90, 70, 10); c.fill(); star(c, 90, 70, 7, 3, '#d9a020');
  },
  cjexist(c) {
    shadow(c, 48, 110);
    c.fillStyle = 'rgba(255,236,150,.4)'; c.beginPath(); c.moveTo(50, 4); c.lineTo(70, 4); c.lineTo(96, 70); c.lineTo(24, 70); c.closePath(); c.fill();
    c.fillStyle = '#6b4a30'; c.fillRect(30, 76, 60, 28); c.fillStyle = '#8a6242'; c.fillRect(26, 72, 68, 8);
    c.fillStyle = 'rgba(200,235,250,.45)'; c.fillRect(30, 30, 60, 42); c.strokeStyle = '#c9ced6'; c.lineWidth = 2; c.strokeRect(30, 30, 60, 42);
    c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(34, 34); c.lineTo(44, 34); c.lineTo(34, 50); c.closePath(); c.fill();
    c.fillStyle = '#8a6a3a'; c.beginPath(); c.moveTo(60, 70); c.quadraticCurveTo(48, 62, 38, 66); c.lineTo(40, 52); c.quadraticCurveTo(50, 48, 60, 56); c.quadraticCurveTo(70, 48, 80, 52); c.lineTo(82, 66); c.quadraticCurveTo(72, 62, 60, 70); c.fill();
    c.fillStyle = '#e8d8b0'; c.beginPath(); c.moveTo(60, 66); c.quadraticCurveTo(50, 58, 41, 62); c.lineTo(42, 54); c.quadraticCurveTo(51, 51, 60, 58); c.quadraticCurveTo(69, 51, 78, 54); c.lineTo(79, 62); c.quadraticCurveTo(70, 58, 60, 66); c.fill();
    star(c, 100, 24, 7, 3, '#ffd24a'); star(c, 18, 40, 5, 2, '#ffd24a');
  },
  cjreturn(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#c9a060'; c.fillRect(10, 64, 44, 38); c.fillStyle = '#b08a4a'; c.fillRect(10, 64, 44, 6); c.fillRect(30, 64, 4, 38);
    c.fillStyle = '#8a3a2a'; c.save(); c.translate(32, 56); c.rotate(-.12); rr(c, -16, -10, 32, 20, 2); c.fill(); c.fillStyle = '#f4ecd8'; c.fillRect(-14, -8, 28, 3); c.restore();
    c.fillStyle = '#4a4f5a'; c.beginPath(); c.moveTo(70, 66); c.quadraticCurveTo(78, 64, 82, 54); c.lineTo(104, 54); c.quadraticCurveTo(108, 64, 116, 66); c.closePath(); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(76, 66, 34, 36); c.fillStyle = '#8a5a3a'; c.fillRect(76, 66, 4, 36); c.fillRect(106, 66, 4, 36); c.fillStyle = '#6b4226'; c.fillRect(88, 80, 10, 22);
    c.strokeStyle = '#2bb35a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 40); c.quadraticCurveTo(54, 6, 88, 36); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(80, 40); c.lineTo(96, 44); c.lineTo(92, 28); c.closePath(); c.fill();
  }
});

Object.assign(ART, {
  cjPlane(c) { cjPlaneTree(c); },
  cjPine(c) { cjPineTree(c); },
  // khu khoa học sự sống Osong: khối kính xanh, tháp trắng, sảnh đèn ấm, tuyết trên mái có băng nhũ, tượng chuỗi ADN bên trái
  cjOsong(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 168, 12); c.fill();
    c.fillStyle = '#9aa3ad'; c.fillRect(-156, -6, 32, 6);
    cjHelix(c, -140, -150, -8, 12, 18, '#3f8ee0', '#2bb35a', 3.4);
    c.fillStyle = '#e6ecf2'; c.fillRect(-112, -124, 164, 124);
    const g = c.createLinearGradient(0, -118, 0, -38); g.addColorStop(0, '#8ab8d8'); g.addColorStop(1, '#cfe4f2'); c.fillStyle = g; c.fillRect(-106, -118, 152, 80);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.2;
    for (let x = -106; x <= 46; x += 19) { c.beginPath(); c.moveTo(x, -118); c.lineTo(x, -38); c.stroke(); }
    for (let y = -118; y <= -38; y += 20) { c.beginPath(); c.moveTo(-106, y); c.lineTo(46, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(-106, -118); c.lineTo(-60, -118); c.lineTo(-106, -60); c.closePath(); c.fill();
    c.fillStyle = '#f6f8fa'; c.fillRect(52, -164, 92, 164); c.fillStyle = '#dfe5ec'; c.fillRect(132, -164, 12, 164);
    for (let y = -152; y < -44; y += 16) { c.fillStyle = '#9cc3dd'; c.fillRect(60, y, 66, 8); c.fillStyle = 'rgba(255,226,170,.7)'; if ((y / 16 | 0) % 2) c.fillRect(82, y, 20, 8); }
    c.fillStyle = '#5f7a8f'; c.fillRect(-112, -38, 256, 38); c.fillStyle = 'rgba(255,226,170,.6)'; c.fillRect(-70, -34, 96, 34);
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.2; for (let x = -104; x < 140; x += 24) { c.beginPath(); c.moveTo(x, -38); c.lineTo(x, 0); c.stroke(); }
    c.fillStyle = '#2b2f36'; c.fillRect(-112, -42, 256, 5);
    c.fillStyle = '#ffffff'; rr(c, -116, -130, 172, 9, 4); c.fill(); rr(c, 48, -170, 100, 9, 4); c.fill();
    c.fillStyle = '#e8f2fa'; for (let x = -108; x < 52; x += 13) { c.beginPath(); c.moveTo(x, -122); c.lineTo(x + 3, -112 - (x * 7 % 5)); c.lineTo(x + 6, -122); c.fill(); }
    koSign(c, -22, -40, 176, 22, '#1f4a5a', '#ffffff', '오송생명과학단지', 13);
    c.fillStyle = '#ffffff'; for (const [x, y, w] of [[-150, 2, 18], [-60, 2, 30], [110, 2, 26]]) { ell(c, x, y, w, 4); c.fill(); }
  },
  // bệnh viện: tòa trắng nhiều cửa sổ, hộp chữ thập xanh trên mái, mái hiên đỏ ở lối cấp cứu; xe cấp cứu đỗ bên phải có chữ 구급차
  cjHospital(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 40, 4, 150, 12); c.fill();
    c.fillStyle = '#f2f4f6'; c.fillRect(-100, -150, 200, 150); c.fillStyle = '#d8dee6'; c.fillRect(86, -150, 14, 150);
    for (let y = -136; y < -56; y += 22) for (let x = -88; x < 80; x += 30) { c.fillStyle = (x * 3 + y) % 7 === 0 ? 'rgba(255,226,170,.95)' : '#9cc3dd'; c.fillRect(x, y, 20, 12); c.fillStyle = '#ffffff'; c.fillRect(x + 9, y, 2, 12); }
    c.fillStyle = '#ffffff'; rr(c, -22, -188, 44, 42, 6); c.fill(); c.strokeStyle = '#d8dee6'; c.lineWidth = 2; rr(c, -22, -188, 44, 42, 6); c.stroke();
    c.fillStyle = '#9aa3ad'; c.fillRect(-14, -148, 4, 6); c.fillRect(10, -148, 4, 6);
    c.fillStyle = '#2bb35a'; c.fillRect(-6, -182, 12, 30); c.fillRect(-15, -173, 30, 12);
    c.fillStyle = '#ffffff'; rr(c, -104, -156, 208, 8, 4); c.fill(); rr(c, -24, -192, 48, 6, 3); c.fill();
    c.fillStyle = '#5f7a8f'; c.fillRect(-100, -40, 200, 40);
    c.fillStyle = 'rgba(255,226,170,.6)'; c.fillRect(-60, -36, 60, 36); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-30, -36); c.lineTo(-30, 0); c.stroke();
    c.fillStyle = '#e5484d'; c.fillRect(20, -50, 84, 10); c.fillStyle = '#c93a3f'; c.fillRect(20, -40, 84, 3); c.fillStyle = '#9aa3ad'; c.fillRect(24, -40, 3, 40); c.fillRect(98, -40, 3, 40);
    c.fillStyle = '#ffffff'; rr(c, 18, -54, 88, 5, 2.5); c.fill();
    c.fillStyle = 'rgba(255,240,200,.7)'; c.fillRect(34, -34, 56, 34);
    // xe cấp cứu
    const ax = 140;
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, ax + 6, 2, 46, 5); c.fill();
    c.fillStyle = '#ffffff'; rr(c, ax - 34, -48, 62, 38, 4); c.fill(); rr(c, ax + 24, -36, 22, 26, 5); c.fill();
    c.fillStyle = '#9cc3dd'; c.beginPath(); c.moveTo(ax + 30, -34); c.lineTo(ax + 40, -34); c.lineTo(ax + 45, -24); c.lineTo(ax + 30, -24); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(ax - 34, -22, 80, 5); c.fillStyle = '#ff9f43'; c.fillRect(ax - 34, -17, 80, 2);
    c.fillStyle = '#e5484d'; rr(c, ax - 6, -54, 9, 6, 2); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, ax + 3, -54, 9, 6, 2); c.fill();
    c.fillStyle = '#ffffff'; rr(c, ax - 34, -51, 62, 4, 2); c.fill();
    c.fillStyle = '#e5484d'; c.font = `bold 12px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('구급차', ax - 4, -34);
    c.fillStyle = '#2b2f36'; for (const x of [ax - 20, ax + 30]) { circ(c, x, -9, 7); c.fill(); } c.fillStyle = '#9aa3ad'; for (const x of [ax - 20, ax + 30]) { circ(c, x, -9, 2.6); c.fill(); }
    c.fillStyle = '#ffffff'; for (const [x, w] of [[-80, 20], [60, 26]]) { ell(c, x, 2, w, 4); c.fill(); }
  },
  // phòng tư vấn tâm lý: ngôi nhà nhỏ tường kem, mái đầu hồi phủ tuyết, cửa sổ ấm có rèm, cửa gỗ treo vòng hoa, biển treo hình trái tim và chiếc lá
  cjCounsel(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 96, 10); c.fill();
    c.fillStyle = '#7a5a4a'; c.fillRect(46, -168, 14, 36); c.fillStyle = '#ffffff'; rr(c, 44, -172, 18, 6, 3); c.fill();
    c.fillStyle = 'rgba(230,230,230,.6)'; for (const [x, y, r] of [[56, -178, 5], [62, -186, 6]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#f4e8d4'; c.fillRect(-84, -108, 168, 108);
    c.fillStyle = '#3a5a6a'; c.beginPath(); c.moveTo(-98, -104); c.lineTo(0, -166); c.lineTo(98, -104); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-92, -108); c.lineTo(0, -166); c.lineTo(92, -108); c.quadraticCurveTo(70, -112, 56, -124); c.quadraticCurveTo(30, -130, 0, -140); c.quadraticCurveTo(-30, -130, -56, -124); c.quadraticCurveTo(-70, -112, -92, -108); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,226,170,.95)'; circ(c, 0, -122, 10); c.fill(); c.strokeStyle = '#6b4a30'; c.lineWidth = 2; circ(c, 0, -122, 10); c.stroke();
    const win = x => { c.fillStyle = '#6b4a30'; c.fillRect(x - 22, -86, 44, 40); c.fillStyle = 'rgba(255,220,160,.95)'; c.fillRect(x - 19, -83, 38, 34); c.fillStyle = '#e8a0a8'; c.fillRect(x - 19, -83, 9, 34); c.fillRect(x + 10, -83, 9, 34); c.fillStyle = '#6b4a30'; c.fillRect(x - 1, -83, 2, 34); c.fillStyle = '#ffffff'; rr(c, x - 24, -48, 48, 5, 2); c.fill(); };
    win(-48); win(48);
    c.fillStyle = '#8a5a3a'; c.fillRect(-14, -50, 28, 50); c.fillStyle = '#6b4226'; c.fillRect(-14, -50, 28, 4); c.fillStyle = '#ffd24a'; circ(c, 8, -24, 1.8); c.fill();
    c.strokeStyle = '#2f6b4f'; c.lineWidth = 4; circ(c, 0, -36, 7); c.stroke(); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(0, -29); c.lineTo(-4, -24); c.lineTo(4, -24); c.closePath(); c.fill(); circ(c, 0, -29, 2); c.fill();
    c.strokeStyle = '#6b4a30'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(24, -96); c.lineTo(24, -88); c.moveTo(44, -96); c.lineTo(44, -88); c.stroke();
    c.fillStyle = '#ffffff'; rr(c, 18, -108, 32, 14, 3); c.fill(); c.strokeStyle = '#6b4a30'; c.lineWidth = 1; rr(c, 18, -108, 32, 14, 3); c.stroke();
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(29, -96); c.bezierCurveTo(23, -100, 24, -106, 29, -103); c.bezierCurveTo(34, -106, 35, -100, 29, -96); c.fill(); c.fillStyle = '#2bb35a'; ell(c, 41, -101, 4, 2.4); c.fill();
    c.fillStyle = '#a85a3a'; c.beginPath(); c.moveTo(-74, -16); c.lineTo(-58, -16); c.lineTo(-60, 0); c.lineTo(-72, 0); c.closePath(); c.fill(); c.fillStyle = '#2f5a44'; circ(c, -66, -22, 9); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(-66, -24, 9, Math.PI, 0); c.fill();
    c.fillStyle = '#9a948a'; c.fillRect(-20, -2, 40, 4);
    c.fillStyle = '#ffffff'; for (const [x, w] of [[-60, 26], [64, 22]]) { ell(c, x, 2, w, 4); c.fill(); }
  },
  // bảo tàng in cổ: nền đá, tường trắng cột gỗ, cửa sổ chấn song giấy, mái ngói cong phủ tuyết, dải dancheong dưới mái, biển gỗ 고인쇄박물관
  cjMuseum(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 160, 12); c.fill();
    c.fillStyle = '#b8b0a4'; c.fillRect(-144, -20, 288, 20); c.strokeStyle = 'rgba(80,70,60,.3)'; c.lineWidth = 1; for (let x = -144; x < 144; x += 24) { c.beginPath(); c.moveTo(x, -20); c.lineTo(x, 0); c.stroke(); } c.beginPath(); c.moveTo(-144, -10); c.lineTo(144, -10); c.stroke();
    c.fillStyle = '#f4efe4'; c.fillRect(-128, -100, 256, 80);
    const lat = x => { c.fillStyle = '#8a5a3a'; c.fillRect(x - 20, -86, 40, 46); c.fillStyle = '#f8f0dc'; c.fillRect(x - 17, -83, 34, 40); c.strokeStyle = '#8a5a3a'; c.lineWidth = 1.2; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x - 17 + k * 8.5, -83); c.lineTo(x - 17 + k * 8.5, -43); c.stroke(); } for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(x - 17, -83 + k * 8); c.lineTo(x + 17, -83 + k * 8); c.stroke(); } };
    lat(-92); lat(92);
    c.fillStyle = '#5f7a8f'; c.fillRect(-46, -62, 92, 42); c.fillStyle = 'rgba(255,226,170,.7)'; c.fillRect(-40, -58, 80, 38); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -58); c.lineTo(0, -20); c.stroke();
    c.fillStyle = '#8a5a3a'; for (const x of [-128, -58, 52, 122]) c.fillRect(x, -100, 6, 80);
    c.fillStyle = '#2f6b4f'; c.fillRect(-134, -106, 268, 6); c.fillStyle = '#c94a3a'; for (let x = -130; x < 130; x += 14) c.fillRect(x, -106, 6, 3); c.fillStyle = '#ffd24a'; for (let x = -124; x < 130; x += 14) c.fillRect(x, -103, 3, 3);
    c.fillStyle = '#4a4f5a'; c.beginPath(); c.moveTo(-170, -98); c.quadraticCurveTo(-132, -106, -118, -140); c.lineTo(118, -140); c.quadraticCurveTo(132, -106, 170, -98); c.quadraticCurveTo(0, -116, -170, -98); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(30,30,40,.35)'; c.lineWidth = 1.2; for (let x = -110; x <= 110; x += 10) { c.beginPath(); c.moveTo(x, -140); c.lineTo(x * 1.25, -110); c.stroke(); }
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-122, -136); c.lineTo(122, -136); c.quadraticCurveTo(126, -126, 132, -120); c.quadraticCurveTo(80, -124, 60, -126); c.quadraticCurveTo(0, -122, -60, -126); c.quadraticCurveTo(-80, -124, -132, -120); c.quadraticCurveTo(-126, -126, -122, -136); c.closePath(); c.fill();
    c.fillStyle = '#3a3f48'; c.beginPath(); c.moveTo(-112, -140); c.lineTo(112, -140); c.lineTo(120, -152); c.lineTo(106, -148); c.lineTo(-106, -148); c.lineTo(-120, -152); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; rr(c, -108, -154, 216, 6, 3); c.fill();
    c.fillStyle = '#e8f2fa'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 168, -98); c.lineTo(s * 166, -88); c.lineTo(s * 163, -98); c.fill(); }
    koSign(c, 0, -120, 120, 22, '#5a3a26', '#fff6dc', '고인쇄박물관', 14);
    c.fillStyle = '#ffffff'; for (const [x, w] of [[-120, 26], [110, 30]]) { ell(c, x, 2, w, 4); c.fill(); }
  },
  // xe bánh trứng: mái bạt sọc cam trắng phủ tuyết, khuôn nướng gang có bánh vàng nhô quả trứng, tủ kính nhỏ, hơi nóng bốc lên; biển 계란빵
  cjEggCart(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 3, 54, 7); c.fill();
    c.fillStyle = '#6b4a30'; c.fillRect(-48, -28, 96, 8); c.strokeStyle = '#3a2a20'; c.lineWidth = 3; circ(c, -32, -9, 9); c.stroke(); circ(c, 32, -9, 9); c.stroke(); c.fillStyle = '#3a2a20'; circ(c, -32, -9, 2); c.fill(); circ(c, 32, -9, 2); c.fill();
    c.fillStyle = '#c9c2b4'; c.fillRect(-46, -56, 92, 28); c.fillStyle = '#b8b0a4'; c.fillRect(-46, -56, 92, 4);
    c.fillStyle = '#9aa3ad'; c.fillRect(-46, -98, 3, 44); c.fillRect(43, -98, 3, 44);
    c.fillStyle = '#2b2f36'; rr(c, -40, -64, 52, 10, 2); c.fill();
    for (let k = 0; k < 4; k++) { const x = -33 + k * 13; c.fillStyle = '#e0a040'; ell(c, x, -66, 5.6, 4); c.fill(); c.fillStyle = '#ffffff'; ell(c, x, -69, 3.6, 2.4); c.fill(); c.fillStyle = '#ffb020'; circ(c, x, -69.4, 1.6); c.fill(); }
    c.fillStyle = 'rgba(200,235,250,.6)'; c.fillRect(16, -76, 26, 20); c.strokeStyle = '#9aa3ad'; c.lineWidth = 1.4; c.strokeRect(16, -76, 26, 20);
    for (const [x, y] of [[22, -62], [32, -62], [27, -70]]) { c.fillStyle = '#e0a040'; ell(c, x, y, 4.4, 3); c.fill(); c.fillStyle = '#ffffff'; circ(c, x, y - 2, 1.8); c.fill(); }
    c.fillStyle = 'rgba(240,240,240,.6)'; for (const [x, y, r] of [[-28, -80, 5], [-20, -88, 6], [-10, -84, 5]]) { circ(c, x, y, r); c.fill(); }
    c.save(); c.beginPath(); c.moveTo(-56, -96); c.lineTo(56, -96); c.lineTo(50, -112); c.lineTo(-50, -112); c.closePath(); c.clip();
    for (let k = 0; k < 10; k++) { c.fillStyle = k % 2 ? '#ffffff' : '#ff8a3a'; c.fillRect(-56 + k * 11.2, -112, 11.2, 16); } c.restore();
    c.fillStyle = '#ffffff'; rr(c, -52, -118, 104, 8, 4); c.fill();
    koSign(c, -4, -126, 64, 20, '#ffd24a', '#8a2420', '계란빵', 13);
  },
  // làng bích họa Suamgol: sườn dốc phủ tuyết, nhà nhỏ mái màu trên đỉnh, tường chắn vẽ tranh hoa và cô bé thả bóng bay, bậc thang leo dốc; biển gỗ 수암골
  cjSuamgol(c) {
    c.fillStyle = 'rgba(30,40,60,.18)'; ell(c, 0, 4, 106, 10); c.fill();
    c.fillStyle = '#e8eef4'; c.beginPath(); c.moveTo(-104, 0); c.lineTo(-104, -96); c.quadraticCurveTo(-20, -142, 104, -126); c.lineTo(104, 0); c.closePath(); c.fill();
    c.fillStyle = 'rgba(150,160,175,.35)'; for (const [x, y, w] of [[-80, -84, 20], [-30, -90, 26], [20, -96, 22], [70, -104, 18], [-56, -100, 14], [40, -116, 14]]) { ell(c, x, y, w, 3); c.fill(); }
    for (const [x, y, r] of [[-92, -82, 7], [-48, -86, 8], [-4, -92, 6], [44, -98, 8], [92, -104, 7]]) { c.fillStyle = '#3a5a44'; circ(c, x, y, r); c.fill(); circ(c, x + r * .9, y + 1, r * .7); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y - 1, r, Math.PI * 1.05, Math.PI * 1.95); c.fill(); }
    c.strokeStyle = '#8a6242'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-104, -98); c.quadraticCurveTo(-20, -144, 104, -128); c.stroke(); for (let x = -98; x < 104; x += 12) { const tt = (x + 104) / 208, y = (1 - tt) * (1 - tt) * -98 + 2 * (1 - tt) * tt * -144 + tt * tt * -128; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 7); c.stroke(); }
    for (const [x, y, col] of [[-70, -112, '#3f8ee0'], [-24, -128, '#e8913a'], [30, -134, '#2bb35a'], [76, -130, '#c94a5a']]) {
      c.fillStyle = '#f4efe4'; c.fillRect(x - 14, y, 28, 20); c.fillStyle = 'rgba(255,226,170,.9)'; c.fillRect(x - 6, y + 6, 8, 7);
      c.fillStyle = col; c.beginPath(); c.moveTo(x - 18, y + 2); c.lineTo(x, y - 12); c.lineTo(x + 18, y + 2); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 14, y - 1); c.lineTo(x, y - 12); c.lineTo(x + 14, y - 1); c.quadraticCurveTo(x, y - 5, x - 14, y - 1); c.fill();
    }
    c.fillStyle = '#d8ccb4'; c.fillRect(-100, -74, 150, 74); c.fillStyle = '#c8bca4'; c.fillRect(-100, -74, 150, 4);
    c.fillStyle = '#bfe0f2'; c.fillRect(-94, -66, 138, 60);
    c.fillStyle = '#ffd24a'; circ(c, -78, -52, 8); c.fill();
    c.fillStyle = '#7ac06a'; c.fillRect(-94, -20, 138, 14);
    for (let k = 0; k < 9; k++) { const x = -88 + k * 16; c.fillStyle = '#2f8a3a'; c.fillRect(x, -26, 2, 10); c.fillStyle = ['#ff6b8a', '#ffd24a', '#ffffff', '#b38cf0'][k % 4]; circ(c, x + 1, -28, 4); c.fill(); }
    c.fillStyle = '#ff9ac1'; c.beginPath(); c.moveTo(-24, -24); c.lineTo(-16, -24); c.lineTo(-14, -38); c.lineTo(-26, -38); c.closePath(); c.fill();
    c.fillStyle = '#f8d5bd'; circ(c, -20, -44, 6); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(-20, -45, 6.4, Math.PI, 0); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = .8; c.beginPath(); c.moveTo(-14, -36); c.lineTo(6, -54); c.moveTo(-14, -36); c.lineTo(18, -48); c.stroke();
    for (const [x, y, col] of [[6, -58, '#e5484d'], [18, -52, '#3f8ee0'], [10, -64, '#ffd24a']]) { c.fillStyle = col; ell(c, x, y, 4.4, 5.4); c.fill(); }
    c.fillStyle = '#ffffff'; c.fillRect(-102, -78, 154, 5);
    c.fillStyle = '#9a948a'; for (let k = 0; k < 7; k++) { c.fillRect(56 + k * 6, -k * 13 - 10, 10, 10); } c.fillStyle = '#ffffff'; for (let k = 0; k < 7; k++) c.fillRect(56 + k * 6, -k * 13 - 12, 10, 3);
    c.fillStyle = '#6b4a30'; c.fillRect(-58, -100, 3, 24); c.fillRect(-14, -100, 3, 24);
    koSign(c, -35, -104, 64, 22, '#8a5a3a', '#fff6dc', '수암골', 14);
  },
  // biển phố xanh lá kiểu biển du lịch có tuyết đọng trên đỉnh, dưới là mũi tên chỉ đường
  cjStreetSign(c) {
    c.fillStyle = 'rgba(30,40,50,.18)'; ell(c, 0, 3, 14, 4); c.fill();
    c.fillStyle = '#5a4a3a'; c.fillRect(-3, -112, 6, 112); c.fillStyle = '#7a6a5a'; c.fillRect(-3, -112, 2, 112);
    c.fillStyle = '#ffffff'; rr(c, -60, -142, 120, 34, 5); c.fill();
    koSign(c, 0, -125, 112, 28, '#2f6b4f', '#ffffff', '성안길', 17);
    c.fillStyle = '#ffffff'; rr(c, -60, -147, 120, 7, 3.5); c.fill();
    c.fillStyle = '#2f6b4f'; rr(c, -26, -104, 52, 22, 3); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 1.4; rr(c, -24, -102, 48, 18, 2); c.stroke();
    ulArrow(c, -14, -93, 16, -93, '#ffffff', 3);
    c.fillStyle = '#ffffff'; ell(c, 0, 1, 14, 3); c.fill();
  },
  // tượng sách Jikji mở trên bệ đá: hai trang đồng in chữ theo cột dọc, tuyết rắc trên mép sách; bệ khắc 직지
  cjJikji(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 3, 64, 9); c.fill();
    c.fillStyle = '#9a948a'; c.fillRect(-46, -30, 92, 30); c.fillStyle = '#b8b0a4'; c.fillRect(-52, -36, 104, 8); c.fillStyle = '#ffffff'; rr(c, -52, -40, 104, 5, 2.5); c.fill();
    c.fillStyle = '#8a5a2a'; c.beginPath(); c.moveTo(0, -42); c.quadraticCurveTo(-26, -54, -58, -46); c.lineTo(-62, -102); c.quadraticCurveTo(-28, -110, 0, -96); c.quadraticCurveTo(28, -110, 62, -102); c.lineTo(58, -46); c.quadraticCurveTo(26, -54, 0, -42); c.fill();
    c.fillStyle = '#c99a5a'; c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(-24, -57, -53, -50); c.lineTo(-56, -98); c.quadraticCurveTo(-26, -105, 0, -92); c.closePath(); c.fill();
    c.fillStyle = '#d9aa6a'; c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(24, -57, 53, -50); c.lineTo(56, -98); c.quadraticCurveTo(26, -105, 0, -92); c.closePath(); c.fill();
    c.fillStyle = '#5a3a1a'; for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) if ((i * 5 + j * 3) % 7) { c.fillRect(-48 + i * 7, -90 + j * 6 + i * .4, 3.6, 3.6); c.fillRect(12 + i * 7, -90 + j * 6 + (5 - i) * .4, 3.6, 3.6); }
    c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(-1.5, -94, 3, 50);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-60, -102); c.quadraticCurveTo(-28, -112, 0, -97); c.quadraticCurveTo(28, -112, 60, -102); c.lineTo(60, -99); c.quadraticCurveTo(28, -107, 0, -93); c.quadraticCurveTo(-28, -107, -60, -99); c.closePath(); c.fill();
    koSign(c, 0, -16, 52, 22, '#3a3f48', '#ffffff', '직지', 15);
    c.fillStyle = '#ffffff'; ell(c, -34, 2, 18, 3.4); c.fill(); ell(c, 30, 2, 14, 3); c.fill();
  },
  // cây thông Noel lớn ở quảng trường: tán xanh ba tầng, dây đèn vàng, quả châu đỏ vàng xanh, ngôi sao đỉnh, hộp quà dưới gốc
  cjXmasTree(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 3, 56, 9); c.fill();
    c.fillStyle = '#5a3a26'; c.fillRect(-7, -20, 14, 20);
    for (let k = 0; k < 3; k++) { const y = -14 - k * 40, w = 56 - k * 14; c.fillStyle = k % 2 ? '#2f7a4a' : '#286a40'; c.beginPath(); c.moveTo(-w, y); c.quadraticCurveTo(0, y + 8, w, y); c.lineTo(0, y - 64); c.closePath(); c.fill(); c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.moveTo(0, y - 64); c.lineTo(w, y); c.quadraticCurveTo(w * .5, y + 6, w * .2, y + 5); c.closePath(); c.fill(); }
    c.fillStyle = '#ffffff'; for (const [x, y, w] of [[-30, -18, 12], [24, -20, 10], [-18, -58, 9], [16, -60, 8], [-6, -98, 7]]) { ell(c, x, y, w, 3); c.fill(); }
    c.strokeStyle = '#ffd24a'; c.lineWidth = 1.4; for (const [y0, w] of [[-30, 46], [-70, 34], [-110, 22]]) { c.beginPath(); c.moveTo(-w, y0 + 8); c.quadraticCurveTo(0, y0 - 4, w, y0 - 8); c.stroke(); }
    const balls = [[-36, -26, '#e5484d'], [-10, -36, '#ffd24a'], [20, -30, '#3f8ee0'], [38, -18, '#e5484d'], [-24, -66, '#3f8ee0'], [6, -74, '#e5484d'], [26, -62, '#ffd24a'], [-12, -108, '#ffd24a'], [12, -112, '#e5484d'], [-46, -14, '#ffd24a']];
    for (const [x, y, col] of balls) { c.fillStyle = col; circ(c, x, y, 4.4); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, x - 1.4, y - 1.4, 1.3); c.fill(); }
    c.fillStyle = '#fff6b0'; for (const [x, y] of [[-20, -44], [30, -46], [-4, -88], [18, -94], [-30, -82], [0, -54], [-6, -130]]) { circ(c, x, y, 1.8); c.fill(); }
    star(c, 0, -146, 12, 5, '#ffd24a'); star(c, 0, -146, 6, 2.6, '#fff6b0');
    for (const [x, w, h, col, rib] of [[-40, 20, 16, '#e5484d', '#ffd24a'], [-16, 16, 12, '#3f8ee0', '#ffffff'], [22, 22, 18, '#2bb35a', '#e5484d'], [44, 14, 10, '#ffd24a', '#e5484d']]) { c.fillStyle = col; c.fillRect(x - w / 2, -h, w, h); c.fillStyle = rib; c.fillRect(x - 1.5, -h, 3, h); c.fillRect(x - w / 2, -h * .6, w, 3); c.beginPath(); c.arc(x - 3, -h - 2, 3, 0, Math.PI * 2); c.arc(x + 3, -h - 2, 3, 0, Math.PI * 2); c.fill(); }
  },
  // tủ hấp bánh bao: tủ kính đỏ có hai tầng bánh bao trắng, hơi nước mờ kính, đặt trên bàn nhỏ; biển 호빵
  cjHoppang(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 3, 40, 6); c.fill();
    c.fillStyle = '#8a6242'; c.fillRect(-36, -36, 72, 6); c.fillRect(-32, -30, 4, 30); c.fillRect(28, -30, 4, 30);
    c.fillStyle = '#c93a3f'; rr(c, -28, -96, 56, 60, 6); c.fill(); c.fillStyle = '#e5484d'; rr(c, -28, -96, 56, 10, 5); c.fill();
    c.fillStyle = 'rgba(225,240,250,.9)'; c.fillRect(-22, -84, 44, 44);
    c.fillStyle = '#9aa3ad'; c.fillRect(-22, -63, 44, 2);
    for (const [x, y, col] of [[-12, -72, '#ffffff'], [0, -72, '#f4efe4'], [12, -72, '#ffffff'], [-12, -50, '#f6e8c8'], [0, -50, '#ffffff'], [12, -50, '#ffd8a0']]) { c.fillStyle = col; ell(c, x, y + 2, 6, 5); c.fill(); c.fillStyle = 'rgba(200,190,170,.6)'; ell(c, x, y + 5, 6, 1.6); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-22, -84, 44, 8); c.fillRect(-20, -60, 10, 6);
    c.fillStyle = 'rgba(240,240,240,.6)'; for (const [x, y, r] of [[-8, -104, 5], [2, -112, 6], [10, -106, 4]]) { circ(c, x, y, r); c.fill(); }
    koSign(c, 0, -92, 40, 16, '#ffd24a', '#c93a3f', '호빵', 11);
  },
  // người tuyết: ba khối tuyết, mắt than, mũi cà rốt, khăn đỏ, tay que, mũ xô
  cjSnowman(c) {
    c.fillStyle = 'rgba(40,50,70,.16)'; ell(c, 0, 2, 26, 6); c.fill();
    c.fillStyle = '#e8eef4'; circ(c, 0, -16, 18); c.fill(); c.fillStyle = '#ffffff'; circ(c, -3, -19, 15); c.fill();
    c.fillStyle = '#e8eef4'; circ(c, 0, -42, 13); c.fill(); c.fillStyle = '#ffffff'; circ(c, -2, -44, 11); c.fill();
    c.fillStyle = '#e8eef4'; circ(c, 0, -62, 10); c.fill(); c.fillStyle = '#ffffff'; circ(c, -2, -64, 8.4); c.fill();
    c.fillStyle = '#2b2f36'; circ(c, -4, -64, 1.6); c.fill(); circ(c, 4, -64, 1.6); c.fill(); for (const y of [-46, -38, -30]) { circ(c, 0, y, 1.6); c.fill(); }
    c.fillStyle = '#ff8a2a'; c.beginPath(); c.moveTo(0, -61); c.lineTo(12, -59); c.lineTo(0, -57); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; rr(c, -11, -55, 22, 5, 2.5); c.fill(); c.fillRect(5, -54, 5, 12);
    c.strokeStyle = '#6b4a30'; c.lineWidth = 2; c.beginPath(); c.moveTo(-12, -44); c.lineTo(-28, -54); c.moveTo(-22, -50); c.lineTo(-26, -58); c.moveTo(12, -44); c.lineTo(28, -52); c.moveTo(22, -49); c.lineTo(28, -44); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(-9, -70); c.lineTo(9, -70); c.lineTo(7, -82); c.lineTo(-7, -82); c.closePath(); c.fill(); c.fillStyle = '#2f6fc0'; c.fillRect(-10, -71, 20, 3);
  },
  // cụm cỏ lau khô đầu đông: thân vàng úa, bông lau rũ, gốc phủ tuyết, vài sợi băng
  cjReeds(c) {
    c.fillStyle = 'rgba(30,40,50,.14)'; ell(c, 0, 2, 40, 6); c.fill();
    for (let k = 0; k < 16; k++) {
      const x = -32 + (k * 23) % 64, h = 36 + (k * 13) % 24, lean = ((k * 7) % 5 - 2) * 4;
      c.strokeStyle = ['#b8a070', '#a89060', '#c8b48a'][k % 3]; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + lean * .3, -h * .5, x + lean, -h); c.stroke();
      c.fillStyle = k % 2 ? '#d8c8a8' : '#c8b490'; c.save(); c.translate(x + lean, -h); c.rotate(lean * .04 + .3); ell(c, 2, 4, 3, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, 1, 1, 2.2, 3); c.fill(); c.restore();
    }
    c.fillStyle = '#f7fafd'; c.beginPath(); c.moveTo(-40, 2); c.quadraticCurveTo(-30, -10, -14, -6); c.quadraticCurveTo(0, -12, 14, -6); c.quadraticCurveTo(30, -10, 40, 2); c.closePath(); c.fill();
  },
  // đống tuyết nhỏ ven đường
  cjSnowPile(c) {
    c.fillStyle = 'rgba(40,50,70,.12)'; ell(c, 0, 2, 30, 5); c.fill();
    c.fillStyle = '#e2eaf2'; c.beginPath(); c.moveTo(-30, 2); c.quadraticCurveTo(-24, -14, -8, -12); c.quadraticCurveTo(2, -22, 14, -12); c.quadraticCurveTo(28, -12, 30, 2); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-24, -2); c.quadraticCurveTo(-20, -12, -8, -10); c.quadraticCurveTo(2, -19, 12, -10); c.quadraticCurveTo(6, -6, -24, -2); c.fill();
  },
  // chim uyên ương trống: buồm lông cam trên lưng, ngực tím có sọc trắng, sọc trắng quanh mắt, má cam, mỏ đỏ; đi thì lạch bạch, đứng yên thì rỉa lông
  cjmandarin(c, t, moving) {
    const wad = moving ? Math.sin(t * 10) : 0, pre = !moving && Math.sin(t * 1.3) > .35;
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 1, 13, 3); c.fill();
    c.fillStyle = '#e8913a'; c.fillRect(-3 + wad * 1.5, -5, 2, 5); c.fillRect(2 - wad * 1.5, -5, 2, 5); ell(c, -1.4 + wad * 1.5, 0, 3, 1.2); c.fill(); ell(c, 3.6 - wad * 1.5, 0, 3, 1.2); c.fill();
    c.save(); c.translate(0, -4); c.rotate(wad * .1); c.translate(0, 4);
    c.fillStyle = '#3a3440'; c.beginPath(); c.moveTo(-9, -12); c.lineTo(-18, -14); c.lineTo(-10, -7); c.closePath(); c.fill();
    c.fillStyle = '#c9a070'; ell(c, -1, -10, 11.5, 6.6); c.fill();
    c.fillStyle = '#5a3a6a'; ell(c, 7, -10, 5, 6); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 1; for (const x of [4.6, 6.6]) { c.beginPath(); c.moveTo(x, -15); c.quadraticCurveTo(x - 1.6, -10, x, -5); c.stroke(); }
    c.fillStyle = '#3a4a3a'; ell(c, -5, -14.4, 7, 2.6); c.fill();
    c.fillStyle = '#e8762a'; c.beginPath(); c.moveTo(-3, -15); c.quadraticCurveTo(-2, -25, 3, -22); c.lineTo(2.4, -15); c.closePath(); c.fill();
    c.strokeStyle = '#3a2a20'; c.lineWidth = .6; c.beginPath(); c.moveTo(2.4, -15); c.lineTo(3, -22); c.stroke();
    const head = (hx, hy, f) => {
      c.save(); c.translate(hx, hy); c.scale(f, 1);
      c.fillStyle = '#2f5a4a'; c.beginPath(); c.moveTo(-2, -4); c.quadraticCurveTo(-9, -4, -10, 2); c.lineTo(-3, 2); c.closePath(); c.fill();
      c.fillStyle = '#e8a04a'; circ(c, 0, 0, 4.8); c.fill();
      c.fillStyle = '#2f5a4a'; c.beginPath(); c.arc(0, -.6, 4.9, Math.PI * 1.05, Math.PI * 1.95); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(1.4, -1.6); c.quadraticCurveTo(-3, -3.4, -9, 0); c.quadraticCurveTo(-3, -1.2, 1.4, .2); c.closePath(); c.fill();
      c.fillStyle = '#1f1a1d'; circ(c, 1.8, -.8, 1); c.fill();
      c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(4, -.6); c.lineTo(8, .6); c.lineTo(4, 1.6); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; circ(c, 7.4, .6, .5); c.fill();
      c.restore();
    };
    if (pre) { c.fillStyle = '#5a3a6a'; ell(c, 4, -16, 3, 4); c.fill(); head(-1, -18, -1); }
    else { c.fillStyle = '#5a3a6a'; ell(c, 8, -15, 3, 4); c.fill(); head(9, -20, 1); }
    c.restore();
  }
});
