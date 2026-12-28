// Hình vẽ cho Vùng 26 (đồi chè Boseong mùa xuân): cô Jiyeon dạy trà đạo cầm ấm trà, anh Minho về quê làm nông cầm kéo tỉa chè, bà Sunja hái chè đội nón rộng vành đeo giỏ,
// chị Seoyun bán hàng trực tiếp cầm gậy điện thoại, anh Junho chủ quán kem cầm cây kem trà xanh;
// hàng tuyết tùng, quán trà mái ngói, bàn trà, lán sao chè có chảo gang, cổng lễ hội trà, cửa hàng sản phẩm trà và bộ phát trực tiếp, quán kem có cây kem khổng lồ trên mái,
// các luống chè xếp hàng, giỏ hái chè, cối xay nước, bụi đỗ quyên, chiếu rau rừng, hoẵng nước
Object.assign(LOOK, {
  teamaster: { skin: '#f8d5bd', hair: '#2b2020', style: 'bun', top: '#9fc9a0', bot: '#f4efe4', hanbok: true, teapot: true },
  farmerkang: { skin: '#e8b996', hair: '#1f1a1d', style: 'short', top: '#f4efe4', bot: '#4a5a6a', cap: '#2bb35a', vest: '#8a9a4a', pruner: true },
  grandmajeong: { skin: '#e2b08c', hair: '#dcd6ce', style: 'bun', top: '#ff9ac1', bot: '#8a5a9a', sunhat: '#f3e2c4', teaBasket: true },
  livepark: { skin: '#f8d5bd', hair: '#4a2e24', style: 'long', top: '#2bb35a', bot: '#f4efe4', liveStick: true },
  icecreamkim: { skin: '#efc39f', hair: '#231c1c', style: 'short', top: '#ffffff', bot: '#3a4250', apron: '#2bb35a', cap: '#2bb35a', icecream: true },
  bsc1: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#ffffff', bot: '#3f8ee0', sunhat: '#ffffff', selfie: true },
  bsc2: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#3f8ee0', bot: '#f4efe4', cap: '#f4efe4', phone: true },
  bsc3: { skin: '#f9d8c2', hair: '#2b2020', style: 'pony', top: '#ffd24a', bot: '#2bb35a', kid: true, icecream: true },
  bsc4: { skin: '#e2b08c', hair: '#dcd6ce', style: 'short', top: '#8a6a4a', bot: '#3a3a40', cane: true },
  bsc5: { skin: '#e8b996', hair: '#231c1c', style: 'short', top: '#e5484d', bot: '#3a4250', cap: '#3a4250', pack: '#ffd24a' },
  bsc6: { skin: '#f6d3bb', hair: '#4a2e24', style: 'curly', top: '#b38cf0', bot: '#f4efe4', camcorder: true },
  bsc7: { skin: '#f8d5bd', hair: '#2b2020', style: 'pony', top: '#ff9ac1', bot: '#ffffff', dress: true, sunhat: '#ffd24a' },
  bsp1: { skin: '#e2b08c', hair: '#8a8a8a', style: 'bun', top: '#ffd24a', bot: '#6b5a8a', sunhat: '#f3e2c4', teaBasket: true },
  bsp2: { skin: '#e8b996', hair: '#2b2020', style: 'bun', top: '#7ac0e8', bot: '#5a4a6a', sunhat: '#ffffff', teaBasket: true },
  bsp3: { skin: '#e2b08c', hair: '#dcd6ce', style: 'bun', top: '#e5484d', bot: '#3a5a8a', sunhat: '#f3e2c4', teaBasket: true },
  bsg1: { skin: '#e2b08c', hair: '#cfc8c2', style: 'bun', top: '#8bc4a0', bot: '#6a5a8a', apron: '#fff3c4' }
});

// thêm đồ: ấm trà, kéo tỉa chè, giỏ hái chè đeo hông, gậy điện thoại phát trực tiếp
const _chibiBaseBS = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBaseBS(c, L, dir, t, walk);
  if (!(L.teapot || L.pruner || L.teaBasket || L.liveStick)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.teaBasket) {
    const x = back ? 8 : (side ? -3 : -10), y = by - 9;
    if (!back && !side) { c.strokeStyle = '#8a6a3a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(6, by - 27); c.lineTo(x + 2, y - 6); c.stroke(); }
    c.fillStyle = '#c99a5a'; c.beginPath(); c.moveTo(x - 7, y - 6); c.lineTo(x + 7, y - 6); c.lineTo(x + 5.5, y + 5); c.lineTo(x - 5.5, y + 5); c.closePath(); c.fill();
    c.strokeStyle = '#a0763a'; c.lineWidth = .8; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x - 6.4 + k * .4, y - 3 + k * 3); c.lineTo(x + 6.4 - k * .4, y - 3 + k * 3); c.stroke(); }
    c.fillStyle = '#5aa83a'; ell(c, x, y - 6.5, 6.6, 2.4); c.fill(); c.fillStyle = '#8fd45a'; ell(c, x - 2, y - 7.5, 2.4, 1.4); c.fill(); ell(c, x + 2.6, y - 7.2, 2, 1.2); c.fill();
  }
  if (L.teapot && !back) {
    const x = side ? 5 : 10, y = by - 15;
    c.fillStyle = '#7fb8a0'; ell(c, x, y - 1, 6, 4.6); c.fill();
    c.fillStyle = '#9fd0b8'; ell(c, x - 1.6, y - 2.4, 2.4, 1.6); c.fill();
    c.strokeStyle = '#5f9a82'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x + 5, y); c.quadraticCurveTo(x + 9, y - 1, x + 10, y - 5); c.stroke();
    c.beginPath(); c.arc(x - 6, y - 1, 2.6, Math.PI * .5, Math.PI * 1.5); c.stroke();
    c.fillStyle = '#5f9a82'; ell(c, x, y - 5.4, 3.4, 1.2); c.fill(); circ(c, x, y - 6.6, 1.2); c.fill();
    c.fillStyle = L.skin; circ(c, x - 3, y + 3, 2.1); c.fill();
  }
  if (L.pruner && !back) {
    const x = side ? 4 : 9, y = by - 15;
    c.save(); c.translate(x, y); c.rotate(-.5);
    c.fillStyle = '#e5484d'; rr(c, -1.6, -2, 3.2, 12, 1.2); c.fill(); c.fillStyle = '#c9382e'; rr(c, 2.2, -2, 3.2, 12, 1.2); c.fill();
    c.fillStyle = '#c9d2dc'; c.beginPath(); c.moveTo(-1, -2); c.lineTo(1.4, -22); c.lineTo(3, -2); c.closePath(); c.fill();
    c.fillStyle = '#9aa7b5'; c.beginPath(); c.moveTo(1.6, -2); c.lineTo(5, -21); c.lineTo(5.4, -2); c.closePath(); c.fill();
    c.fillStyle = '#3a4250'; circ(c, 2.2, -2, 1.2); c.fill();
    c.restore(); c.fillStyle = L.skin; circ(c, x, y, 2.2); c.fill();
  }
  if (L.liveStick && !back) {
    const x = side ? 5 : 10, y = by - 15, tx = x + 6, ty = y - 30;
    c.strokeStyle = '#3a4250'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x, y); c.lineTo(tx, ty + 6); c.stroke();
    c.fillStyle = '#1f2a3a'; rr(c, tx - 5, ty - 9, 10, 16, 2); c.fill(); c.fillStyle = '#bfe3f7'; rr(c, tx - 4, ty - 7.6, 8, 12.4, 1.4); c.fill();
    const on = Math.sin(t * 5) > 0; c.fillStyle = on ? '#e5484d' : '#8a3a3a'; circ(c, tx - 1.6, ty - 5, 1.4); c.fill();
    c.fillStyle = L.skin; circ(c, x, y, 2.2); c.fill();
  }
  c.restore();
};

// ───── hàm vẽ dùng chung ─────
// một bụi chè tròn có búp non xanh vàng trên ngọn
function bsBush(c, x, y, rx, ry, seed) {
  c.fillStyle = '#2f7a3a'; ell(c, x, y, rx, ry); c.fill();
  c.fillStyle = '#3f9a45'; ell(c, x - rx * .1, y - ry * .25, rx * .86, ry * .7); c.fill();
  c.fillStyle = '#5ab84f'; ell(c, x - rx * .2, y - ry * .5, rx * .6, ry * .4); c.fill();
  c.fillStyle = '#b6e36a'; for (let k = 0; k < 5; k++) { const a = (seed * 1.7 + k * 1.3) % 1, xx = x - rx * .8 + rx * 1.6 * ((k + .5) / 5), yy = y - ry * (.62 + a * .28); ell(c, xx, yy, 2.6, 1.5); c.fill(); }
}
// luống chè dài: nhiều bụi tròn nối nhau, mép dưới sẫm, búp non trên ngọn
function bsTeaRowDraw(c, w) {
  c.fillStyle = 'rgba(30,60,30,.22)'; ell(c, 0, 2, w / 2 + 6, 7); c.fill();
  c.fillStyle = '#245f2e'; rr(c, -w / 2, -20, w, 20, 10); c.fill();
  const n = Math.round(w / 26);
  for (let k = 0; k < n; k++) bsBush(c, -w / 2 + 13 + k * (w - 26) / (n - 1), -18, 17, 14, k * .37 + w * .01);
  c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, -w / 2 + 8, -34, w - 16, 4, 2); c.fill();
}
// cánh hoa đỗ quyên năm cánh
function bsAzFlower(c, x, y, s, col) {
  c.fillStyle = col; for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; ell(c, x + Math.cos(a) * 2.4 * s, y + Math.sin(a) * 2.4 * s, 2.2 * s, 1.8 * s); c.fill(); }
  c.fillStyle = '#ffe36b'; circ(c, x, y, .9 * s); c.fill();
}

// ───── cảnh động ─────
// hơi nóng bốc lên từ chảo gang
function bsSteam(c, x, y, t) {
  for (let k = 0; k < 5; k++) {
    const p = (t * .3 + k / 5) % 1;
    c.fillStyle = 'rgba(255,255,255,' + (.6 * (1 - p)).toFixed(3) + ')'; circ(c, x + Math.sin(t * 1.2 + k * 1.7) * 6 + (k - 2) * 5, y - p * 44, 4 + p * 8); c.fill();
  }
}
// bộ phát trực tiếp: chấm đỏ nhấp nháy và trái tim bay lên từ màn hình điện thoại
function bsLiveRec(c, x, y, t) {
  const on = Math.sin(t * 4) > -.2;
  c.fillStyle = on ? '#e5484d' : '#7a2a2a'; rr(c, x - 13, y - 5, 26, 10, 3); c.fill();
  c.fillStyle = '#ffffff'; c.font = 'bold 7px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LIVE', x, y + .5);
  for (let k = 0; k < 3; k++) {
    const p = (t * .45 + k / 3) % 1, hx = x + 18 + Math.sin(t * 2 + k * 2) * 4, hy = y + 20 - p * 46;
    c.globalAlpha = 1 - p; c.fillStyle = ['#ff6b8a', '#ffd24a', '#ff9ac1'][k];
    c.beginPath(); c.moveTo(hx, hy + 3); c.bezierCurveTo(hx - 5, hy - 1, hx - 3, hy - 5, hx, hy - 2); c.bezierCurveTo(hx + 3, hy - 5, hx + 5, hy - 1, hx, hy + 3); c.fill();
  }
  c.globalAlpha = 1;
}
// bánh xe cối xay nước quay chậm, nước rơi từ máng xuống
function bsWheel(c, x, y, t) {
  const R = 44, a0 = t * .6;
  c.save(); c.translate(x, y - R - 4);
  c.strokeStyle = '#7a5236'; c.lineWidth = 6; circ(c, 0, 0, R); c.stroke();
  c.strokeStyle = '#5a3a24'; c.lineWidth = 2; circ(c, 0, 0, R - 6); c.stroke();
  for (let k = 0; k < 8; k++) { const a = a0 + k / 8 * TAU; c.strokeStyle = '#8a6242'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (R - 4), Math.sin(a) * (R - 4)); c.stroke(); }
  for (let k = 0; k < 12; k++) { const a = a0 + k / 12 * TAU; c.save(); c.rotate(a); c.fillStyle = '#9a7048'; c.fillRect(R - 2, -4, 10, 8); c.restore(); }
  c.fillStyle = '#5a3a24'; circ(c, 0, 0, 7); c.fill(); c.fillStyle = '#3a2618'; circ(c, 0, 0, 3); c.fill();
  c.restore();
  // dòng nước rơi từ máng và bọt dưới chân
  for (let k = 0; k < 6; k++) { const p = (t * 1.6 + k / 6) % 1; c.fillStyle = 'rgba(200,235,255,' + (.8 - p * .5).toFixed(3) + ')'; ell(c, x - 30 + Math.sin(k) * 3, y - 100 + p * 52, 3, 5); c.fill(); }
  for (let k = 0; k < 5; k++) { const p = (t * .8 + k / 5) % 1; c.fillStyle = 'rgba(255,255,255,' + (.7 * (1 - p)).toFixed(3) + ')'; ell(c, x - 36 + k * 16 + p * 6, y + 2, 5 + p * 4, 2); c.fill(); }
}

Object.assign(ICONS, {
  // ── Văn hóa trà ──
  teaceremony(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#8a5a3a'; rr(c, 10, 76, 100, 12, 4); c.fill(); c.fillStyle = '#6b4226'; c.fillRect(18, 88, 8, 16); c.fillRect(94, 88, 8, 16);
    c.fillStyle = '#7fb8a0'; ell(c, 46, 62, 18, 14); c.fill(); c.fillStyle = '#9fd0b8'; ell(c, 41, 57, 7, 4); c.fill();
    c.strokeStyle = '#5f9a82'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(62, 62); c.quadraticCurveTo(74, 60, 76, 48); c.stroke();
    c.beginPath(); c.arc(28, 62, 7, Math.PI * .5, Math.PI * 1.5); c.stroke();
    c.fillStyle = '#5f9a82'; ell(c, 46, 48, 9, 3); c.fill(); circ(c, 46, 44, 3); c.fill();
    for (const x of [86, 102]) { c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(x - 7, 66); c.lineTo(x + 7, 66); c.lineTo(x + 5, 76); c.lineTo(x - 5, 76); c.closePath(); c.fill(); c.fillStyle = '#b6d86a'; ell(c, x, 67, 6, 2); c.fill(); }
    c.strokeStyle = 'rgba(160,180,170,.8)'; c.lineWidth = 2.4; for (const x of [86, 102]) { c.beginPath(); c.moveTo(x, 60); c.quadraticCurveTo(x - 4, 52, x, 46); c.quadraticCurveTo(x + 4, 40, x, 34); c.stroke(); }
  },
  tealeaf(c) {
    shadow(c, 30, 108);
    c.strokeStyle = '#5a7a3a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 104); c.quadraticCurveTo(58, 70, 62, 30); c.stroke();
    c.fillStyle = '#3f9a45'; c.beginPath(); c.moveTo(60, 74); c.quadraticCurveTo(20, 70, 14, 40); c.quadraticCurveTo(44, 40, 60, 74); c.fill();
    c.fillStyle = '#4fb050'; c.beginPath(); c.moveTo(60, 58); c.quadraticCurveTo(100, 54, 106, 24); c.quadraticCurveTo(76, 24, 60, 58); c.fill();
    c.fillStyle = '#b6e36a'; c.beginPath(); c.moveTo(62, 34); c.quadraticCurveTo(52, 20, 62, 6); c.quadraticCurveTo(72, 20, 62, 34); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(58, 72); c.quadraticCurveTo(36, 62, 20, 44); c.moveTo(62, 56); c.quadraticCurveTo(84, 46, 100, 28); c.stroke();
  },
  steep(c) {
    shadow(c, 40, 108);
    c.fillStyle = 'rgba(191,227,247,.55)'; rr(c, 30, 46, 56, 56, 14); c.fill(); c.strokeStyle = '#8ab8d0'; c.lineWidth = 3; rr(c, 30, 46, 56, 56, 14); c.stroke();
    c.fillStyle = 'rgba(180,215,110,.75)'; rr(c, 33, 66, 50, 33, 11); c.fill();
    c.fillStyle = '#3f9a45'; for (const [x, y, a] of [[44, 76, .4], [58, 84, -.6], [70, 72, .9], [50, 90, -.2], [66, 92, .3]]) { c.save(); c.translate(x, y); c.rotate(a); ell(c, 0, 0, 6, 2.6); c.fill(); c.restore(); }
    c.strokeStyle = '#8ab8d0'; c.lineWidth = 4; c.beginPath(); c.arc(88, 72, 10, -Math.PI * .5, Math.PI * .5); c.stroke();
    c.fillStyle = '#6b7685'; c.save(); c.translate(42, 22); c.rotate(.5); rr(c, -16, -10, 32, 20, 6); c.fill(); c.fillRect(14, -3, 14, 5); c.restore();
    c.strokeStyle = 'rgba(122,190,230,.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(58, 32); c.quadraticCurveTo(62, 40, 58, 56); c.stroke();
  },
  astringent(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#ffd24a'; circ(c, 50, 54, 32); c.fill();
    c.strokeStyle = '#3a2a20'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(32, 44); c.lineTo(42, 50); c.lineTo(32, 54); c.moveTo(68, 44); c.lineTo(58, 50); c.lineTo(68, 54); c.stroke();
    c.beginPath(); c.moveTo(36, 70); for (let k = 0; k < 5; k++) c.lineTo(40 + k * 5, k % 2 ? 66 : 72); c.stroke();
    c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(82, 74); c.lineTo(108, 74); c.lineTo(104, 96); c.lineTo(86, 96); c.closePath(); c.fill(); c.fillStyle = '#8a9a3a'; ell(c, 95, 76, 12, 3); c.fill();
    c.strokeStyle = '#8a6a3a'; c.lineWidth = 2.4; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(84 + k * 8, 66); c.lineTo(88 + k * 8, 58); c.lineTo(84 + k * 8, 52); c.stroke(); }
  },
  panroast(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#a8553a'; c.fillRect(20, 78, 80, 28); c.strokeStyle = 'rgba(255,220,200,.3)'; c.lineWidth = 1.4; for (let y = 84; y < 106; y += 7) { c.beginPath(); c.moveTo(20, y); c.lineTo(100, y); c.stroke(); }
    c.fillStyle = '#2b2b30'; c.beginPath(); c.moveTo(14, 66); c.lineTo(106, 66); c.quadraticCurveTo(100, 86, 60, 88); c.quadraticCurveTo(20, 86, 14, 66); c.fill();
    c.fillStyle = '#44444c'; ell(c, 60, 66, 46, 8); c.fill();
    c.fillStyle = '#4f8a3a'; for (const [x, y] of [[40, 64], [52, 66], [64, 63], [76, 66], [46, 68], [70, 68], [58, 69]]) { ell(c, x, y, 6, 2.6); c.fill(); }
    c.fillStyle = '#ff6a2a'; for (const x of [40, 60, 80]) { c.beginPath(); c.moveTo(x - 6, 104); c.quadraticCurveTo(x, 86, x + 6, 104); c.fill(); }
    c.fillStyle = '#f1cdb3'; for (const [x, a] of [[44, -.4], [76, .4]]) { c.save(); c.translate(x, 50); c.rotate(a); rr(c, -7, -14, 14, 24, 6); c.fill(); c.restore(); }
    c.fillStyle = 'rgba(255,255,255,.7)'; circ(c, 30, 40, 6); c.fill(); circ(c, 90, 36, 7); c.fill(); circ(c, 60, 26, 5); c.fill();
  },
  firstflush(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#ffffff'; rr(c, 14, 18, 60, 72, 6); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 14, 18, 60, 72, 6); c.stroke();
    c.fillStyle = '#e5484d'; rr(c, 14, 18, 60, 18, 6); c.fill(); c.fillRect(14, 28, 60, 8);
    c.fillStyle = '#3a4250'; c.font = 'bold 26px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('4.20', 44, 64);
    c.strokeStyle = '#5a7a3a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(94, 104); c.lineTo(94, 62); c.stroke();
    c.fillStyle = '#b6e36a'; c.beginPath(); c.moveTo(94, 64); c.quadraticCurveTo(84, 48, 94, 30); c.quadraticCurveTo(104, 48, 94, 64); c.fill();
    c.fillStyle = '#4fb050'; c.beginPath(); c.moveTo(94, 84); c.quadraticCurveTo(76, 82, 72, 68); c.quadraticCurveTo(88, 70, 94, 84); c.fill();
    c.fillStyle = '#ffd24a'; for (const [x, y] of [[106, 30], [80, 26]]) { c.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, r = k % 2 ? 2 : 5; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fill(); }
  },
  softscent(c) {
    shadow(c, 36, 108);
    c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(30, 66); c.lineTo(90, 66); c.quadraticCurveTo(88, 98, 60, 100); c.quadraticCurveTo(32, 98, 30, 66); c.fill();
    c.fillStyle = '#b6d86a'; ell(c, 60, 67, 29, 6); c.fill();
    c.strokeStyle = '#c9c4b8'; c.lineWidth = 2; c.beginPath(); c.moveTo(30, 66); c.lineTo(90, 66); c.quadraticCurveTo(88, 98, 60, 100); c.quadraticCurveTo(32, 98, 30, 66); c.stroke();
    c.strokeStyle = 'rgba(150,200,160,.75)'; c.lineWidth = 3; c.lineCap = 'round';
    for (const x of [46, 60, 74]) { c.beginPath(); c.moveTo(x, 58); c.quadraticCurveTo(x - 8, 46, x, 36); c.quadraticCurveTo(x + 8, 26, x, 14); c.stroke(); }
    bsAzFlower(c, 26, 30, 2.4, '#ffb3c6'); bsAzFlower(c, 96, 40, 2, '#ffd1dc');
  },
  devotion(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#f1cdb3'; c.beginPath(); c.moveTo(14, 104); c.quadraticCurveTo(14, 74, 40, 70); c.lineTo(56, 84); c.lineTo(40, 104); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(106, 104); c.quadraticCurveTo(106, 74, 80, 70); c.lineTo(64, 84); c.lineTo(80, 104); c.closePath(); c.fill();
    c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(38, 60); c.lineTo(82, 60); c.quadraticCurveTo(80, 86, 60, 88); c.quadraticCurveTo(40, 86, 38, 60); c.fill();
    c.fillStyle = '#b6d86a'; ell(c, 60, 61, 21, 4.4); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 48); c.bezierCurveTo(44, 36, 50, 18, 60, 28); c.bezierCurveTo(70, 18, 76, 36, 60, 48); c.fill();
  },
  leisure(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#ffd24a'; circ(c, 96, 24, 12); c.fill();
    c.fillStyle = '#ffffff'; ell(c, 30, 26, 16, 6); c.fill(); ell(c, 40, 22, 10, 6); c.fill();
    c.fillStyle = '#c99a5a'; rr(c, 22, 86, 76, 8, 3); c.fill();
    c.fillStyle = '#5a8a6a'; rr(c, 38, 62, 36, 28, 10); c.fill(); c.fillStyle = '#4a5a6a'; ell(c, 56, 88, 26, 7); c.fill();
    c.fillStyle = '#f1cdb3'; circ(c, 56, 48, 13); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(56, 46, 13.4, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 1.8; c.beginPath(); c.arc(51, 49, 2.6, .2, Math.PI - .2); c.moveTo(64, 49); c.arc(61, 49, 2.6, .2, Math.PI - .2); c.stroke();
    c.fillStyle = '#f4efe4'; rr(c, 70, 66, 12, 10, 3); c.fill(); c.fillStyle = '#f1cdb3'; circ(c, 70, 72, 3.4); c.fill();
    c.strokeStyle = 'rgba(150,200,160,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(76, 62); c.quadraticCurveTo(72, 56, 76, 50); c.stroke();
  },
  // ── Về quê làm nông ──
  backtofarm(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#8a96a3'; c.fillRect(8, 30, 16, 60); c.fillRect(26, 44, 14, 46); c.fillStyle = '#bfe3f7'; for (let k = 0; k < 5; k++) { c.fillRect(11, 36 + k * 10, 4, 5); c.fillRect(17, 36 + k * 10, 4, 5); }
    ssArrow(c, 44, 60, 70, 60, '#2bb35a', 5);
    c.fillStyle = '#7ac04a'; c.fillRect(70, 84, 44, 8); c.fillStyle = '#3f9a45'; for (let k = 0; k < 4; k++) { ell(c, 76 + k * 11, 84, 5, 4); c.fill(); }
    c.fillStyle = '#f4efe4'; c.fillRect(76, 58, 32, 24); c.fillStyle = '#c96a3a'; c.beginPath(); c.moveTo(72, 60); c.lineTo(92, 42); c.lineTo(112, 60); c.closePath(); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(88, 68, 9, 14);
    c.fillStyle = '#c9a888'; c.fillRect(4, 90, 112, 4);
  },
  countryhome(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#8fc76a'; rr(c, 6, 80, 108, 24, 8); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(28, 52, 56, 34); c.fillStyle = '#4a5562'; c.beginPath(); c.moveTo(20, 54); c.lineTo(56, 26); c.lineTo(92, 54); c.closePath(); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(50, 66, 12, 20); c.fillStyle = '#bfe3f7'; c.fillRect(34, 60, 12, 10); c.fillRect(66, 60, 12, 10);
    c.fillStyle = '#a8553a'; c.fillRect(74, 30, 8, 16); c.fillStyle = 'rgba(200,200,210,.8)'; circ(c, 80, 24, 5); c.fill(); circ(c, 86, 16, 6); c.fill();
    c.strokeStyle = '#c99a5a'; c.lineWidth = 2.6; for (let x = 10; x < 112; x += 9) { c.beginPath(); c.moveTo(x, 104); c.lineTo(x, 88); c.stroke(); } c.beginPath(); c.moveTo(8, 94); c.lineTo(112, 94); c.stroke();
    bsAzFlower(c, 98, 80, 2, '#ff6b8a'); bsAzFlower(c, 18, 80, 2, '#ffd24a');
  },
  aging(c) {
    shadow(c, 46, 108);
    for (let k = 0; k < 6; k++) { const w = 18 + k * 8; c.fillStyle = k < 3 ? '#9aa7b5' : '#c9d2dc'; c.fillRect(64 - w / 2 + 16, 16 + k * 13, w, 10); }
    c.fillStyle = '#3a4250'; c.fillRect(79, 14, 2, 82);
    c.fillStyle = '#8a6a4a'; rr(c, 10, 72, 32, 34, 10); c.fill();
    c.fillStyle = '#e2b08c'; circ(c, 26, 58, 13); c.fill(); c.fillStyle = '#dcd6ce'; c.beginPath(); c.arc(26, 56, 13.4, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill(); circ(c, 26, 44, 5); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 22, 60, 1.6); c.fill(); circ(c, 30, 60, 1.6); c.fill();
    c.strokeStyle = '#6b4226'; c.lineWidth = 3; c.beginPath(); c.moveTo(44, 74); c.lineTo(48, 106); c.stroke(); c.beginPath(); c.arc(40, 74, 4, -Math.PI, 0); c.stroke();
  },
  popdown(c) {
    shadow(c, 46, 108);
    for (const [x, a] of [[24, 1], [52, .65], [80, .3]]) { c.globalAlpha = a; c.fillStyle = '#3f8ee0'; rr(c, x - 12, 58, 24, 32, 9); c.fill(); c.fillStyle = '#f1cdb3'; circ(c, x, 46, 11); c.fill(); }
    c.globalAlpha = 1;
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(14, 20); c.lineTo(50, 30); c.lineTo(70, 22); c.lineTo(104, 50); c.stroke();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(110, 56); c.lineTo(92, 54); c.lineTo(104, 40); c.closePath(); c.fill();
    c.fillStyle = '#c9a888'; c.fillRect(6, 94, 108, 6);
  },
  workhands(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#c99a5a'; c.beginPath(); c.moveTo(30, 66); c.lineTo(90, 66); c.lineTo(84, 104); c.lineTo(36, 104); c.closePath(); c.fill();
    c.strokeStyle = '#a0763a'; c.lineWidth = 1.6; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(32 + k * .6, 74 + k * 8); c.lineTo(88 - k * .6, 74 + k * 8); c.stroke(); }
    c.fillStyle = '#4fb050'; ell(c, 60, 66, 30, 8); c.fill(); c.fillStyle = '#b6e36a'; for (const x of [44, 58, 72]) { ell(c, x, 62, 5, 2.4); c.fill(); }
    for (const [x, a, col] of [[22, -.4, '#ffd24a'], [98, .4, '#ffd24a']]) { c.save(); c.translate(x, 46); c.rotate(a); c.fillStyle = col; rr(c, -10, -16, 20, 30, 7); c.fill(); for (let k = 0; k < 4; k++) { rr(c, -9 + k * 5, -28, 4, 14, 2); c.fill(); } c.fillStyle = '#e0b030'; c.fillRect(-10, 8, 20, 6); c.restore(); }
    c.fillStyle = '#e5484d'; circ(c, 60, 24, 13); c.fill(); c.fillStyle = '#ffffff'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 60, 25);
  },
  emptyhouse(c) {
    shadow(c, 48, 108);
    c.fillStyle = '#c9b89a'; c.fillRect(22, 50, 76, 50); c.fillStyle = '#6b5a4a'; c.beginPath(); c.moveTo(12, 54); c.lineTo(60, 20); c.lineTo(108, 54); c.closePath(); c.fill();
    c.fillStyle = '#5a4a3a'; c.beginPath(); c.moveTo(70, 32); c.lineTo(80, 40); c.lineTo(74, 44); c.closePath(); c.fill();
    c.fillStyle = '#3a3028'; c.fillRect(32, 62, 20, 18); c.fillRect(66, 62, 20, 38);
    c.strokeStyle = '#a07a50'; c.lineWidth = 4; c.beginPath(); c.moveTo(30, 64); c.lineTo(54, 78); c.moveTo(54, 64); c.lineTo(30, 78); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1; c.beginPath(); for (let k = 0; k < 4; k++) { c.moveTo(98, 50); c.lineTo(98 - 14 * Math.cos(k * .5), 50 + 14 * Math.sin(k * .5)); } c.stroke(); c.beginPath(); c.arc(98, 50, 8, Math.PI * .5, Math.PI); c.stroke();
    c.fillStyle = '#7ac04a'; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(14 + k * 11, 104); c.lineTo(18 + k * 11, 88 - (k % 3) * 4); c.lineTo(22 + k * 11, 104); c.closePath(); c.fill(); }
  },
  settle(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#8a6a4a'; c.fillRect(8, 80, 104, 26);
    c.strokeStyle = '#c9a070'; c.lineWidth = 2.6; c.lineCap = 'round'; for (const [x0, x1] of [[60, 34], [60, 86], [60, 50], [60, 72]]) { c.beginPath(); c.moveTo(60, 82); c.quadraticCurveTo((x0 + x1) / 2, 92, x1, 104); c.stroke(); }
    c.fillStyle = '#f4efe4'; c.fillRect(36, 50, 48, 32); c.fillStyle = '#c96a3a'; c.beginPath(); c.moveTo(30, 52); c.lineTo(60, 26); c.lineTo(90, 52); c.closePath(); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(54, 64, 12, 18); c.fillStyle = '#bfe3f7'; c.fillRect(40, 58, 10, 10); c.fillRect(70, 58, 10, 10);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(96, 50); c.lineTo(96, 20); c.lineTo(114, 28); c.lineTo(96, 36); c.fill(); c.strokeStyle = '#6b4226'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(96, 20); c.lineTo(96, 82); c.stroke();
  },
  trialerror(c) {
    shadow(c, 46, 108);
    c.strokeStyle = '#c9a888'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, 96); c.quadraticCurveTo(40, 40, 60, 70); c.quadraticCurveTo(80, 100, 104, 30); c.stroke();
    for (const [x, y] of [[26, 30], [62, 30]]) { c.fillStyle = '#e5484d'; circ(c, x, y, 12); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x - 5, y - 5); c.lineTo(x + 5, y + 5); c.moveTo(x + 5, y - 5); c.lineTo(x - 5, y + 5); c.stroke(); }
    c.fillStyle = '#2bb35a'; circ(c, 100, 20, 14); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 3.6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(93, 20); c.lineTo(98, 25); c.lineTo(107, 15); c.stroke();
    c.strokeStyle = '#8a96a3'; c.lineWidth = 2; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(30, 42); c.lineTo(38, 62); c.moveTo(62, 42); c.lineTo(60, 62); c.stroke(); c.setLineDash([]);
  },
  supportprog(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#ffffff'; rr(c, 12, 14, 56, 70, 4); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 12, 14, 56, 70, 4); c.stroke();
    c.fillStyle = '#2bb35a'; c.fillRect(18, 20, 44, 10); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 4; k++) c.fillRect(18, 38 + k * 8, 40, 3);
    c.fillStyle = '#f1cdb3'; c.beginPath(); c.moveTo(48, 104); c.quadraticCurveTo(52, 82, 76, 80); c.lineTo(112, 80); c.lineTo(112, 92); c.lineTo(80, 92); c.lineTo(70, 104); c.closePath(); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(78, 58, 26, 22); c.fillStyle = '#c96a3a'; c.beginPath(); c.moveTo(74, 60); c.lineTo(91, 44); c.lineTo(108, 60); c.closePath(); c.fill();
    for (let k = 0; k < 3; k++) { c.fillStyle = '#c98a2a'; ell(c, 30, 100 - k * 7, 14, 5); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 30, 98 - k * 7, 14, 5); c.fill(); }
  },
  // ── Khoảng cách thế hệ ──
  gengap(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#8a5a9a'; rr(c, 10, 64, 36, 40, 12); c.fill(); c.fillStyle = '#e2b08c'; circ(c, 28, 48, 14); c.fill();
    c.fillStyle = '#dcd6ce'; c.beginPath(); c.arc(28, 46, 14.4, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill(); circ(c, 28, 32, 5); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 74, 64, 36, 40, 12); c.fill(); c.fillStyle = '#f8d5bd'; circ(c, 92, 48, 14); c.fill();
    c.fillStyle = '#2b2020'; c.beginPath(); c.arc(92, 46, 14.4, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
    c.fillStyle = '#2b2128'; for (const x of [23, 33, 87, 97]) { circ(c, x, 50, 1.6); c.fill(); }
    c.strokeStyle = '#8a96a3'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); c.moveTo(60, 12); c.lineTo(54, 34); c.lineTo(64, 50); c.lineTo(55, 70); c.lineTo(64, 90); c.lineTo(58, 106); c.stroke();
  },
  values(c) {
    shadow(c, 48, 108);
    c.fillStyle = '#d6a650'; c.fillRect(44, 64, 32, 40); c.fillStyle = '#c9c4b8'; c.fillRect(12, 78, 32, 26); c.fillRect(76, 86, 32, 18);
    c.fillStyle = '#ffffff'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1', 60, 84); c.fillText('2', 28, 92); c.fillText('3', 92, 96);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 58); c.bezierCurveTo(42, 46, 48, 26, 60, 36); c.bezierCurveTo(72, 26, 78, 46, 60, 58); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(18, 58, 20, 16); c.fillStyle = '#c96a3a'; c.beginPath(); c.moveTo(14, 60); c.lineTo(28, 48); c.lineTo(42, 60); c.closePath(); c.fill();
    c.fillStyle = '#c98a2a'; ell(c, 92, 78, 13, 5); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 92, 75, 13, 5); c.fill(); ell(c, 92, 70, 13, 5); c.fill();
  },
  conflict(c) {
    shadow(c, 48, 108);
    c.fillStyle = '#3f8ee0'; rr(c, 6, 26, 50, 36, 10); c.fill(); c.beginPath(); c.moveTo(18, 62); c.lineTo(14, 74); c.lineTo(28, 62); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 64, 46, 50, 36, 10); c.fill(); c.beginPath(); c.moveTo(102, 82); c.lineTo(106, 94); c.lineTo(92, 82); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', 31, 44); c.fillText('!', 89, 64);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(62, 14); c.lineTo(48, 50); c.lineTo(60, 50); c.lineTo(54, 80); c.lineTo(74, 40); c.lineTo(62, 40); c.lineTo(70, 14); c.closePath(); c.fill();
  },
  talkboth(c) {
    shadow(c, 48, 108);
    c.fillStyle = '#2bb35a'; rr(c, 6, 18, 56, 34, 10); c.fill(); c.beginPath(); c.moveTo(18, 52); c.lineTo(14, 62); c.lineTo(28, 52); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 58, 64, 56, 34, 10); c.fill(); c.beginPath(); c.moveTo(102, 98); c.lineTo(106, 108); c.lineTo(92, 98); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; for (const [x, y] of [[22, 35], [34, 35], [46, 35], [74, 81], [86, 81], [98, 81]]) { circ(c, x, y, 3.4); c.fill(); }
    ssArrow(c, 70, 30, 100, 50, '#8a96a3', 4); ssArrow(c, 50, 90, 20, 72, '#8a96a3', 4);
  },
  respectbow(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#8a6a4a'; rr(c, 72, 56, 32, 48, 11); c.fill(); c.fillStyle = '#e2b08c'; circ(c, 88, 42, 13); c.fill();
    c.fillStyle = '#dcd6ce'; c.beginPath(); c.arc(88, 40, 13.4, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 83, 44, 1.6); c.fill(); circ(c, 93, 44, 1.6); c.fill();
    c.save(); c.translate(36, 96); c.rotate(.7);
    c.fillStyle = '#3f8ee0'; rr(c, -12, -46, 24, 46, 9); c.fill(); c.fillStyle = '#f8d5bd'; circ(c, 0, -56, 12); c.fill();
    c.fillStyle = '#2b2020'; c.beginPath(); c.arc(0, -58, 12.4, Math.PI * .9, Math.PI * 2.1); c.closePath(); c.fill();
    c.restore();
    c.fillStyle = '#3a4250'; c.fillRect(20, 96, 14, 10); c.fillRect(40, 96, 14, 10);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; c.lineCap = 'round'; for (const [x0, y0, x1, y1] of [[60, 24, 66, 16], [54, 20, 54, 10], [66, 30, 74, 26]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  },
  stereotype(c) {
    shadow(c, 48, 108);
    for (let k = 0; k < 4; k++) { const x = 18 + k * 26; c.fillStyle = '#9aa7b5'; rr(c, x - 9, 80, 18, 24, 7); c.fill(); circ(c, x, 72, 8); c.fill(); }
    c.fillStyle = '#8a5a3a'; rr(c, 44, 10, 32, 22, 6); c.fill(); c.fillRect(56, 30, 8, 16);
    c.fillStyle = '#3a4250'; rr(c, 36, 44, 48, 14, 3); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(30, 62); c.lineTo(30, 66); c.moveTo(90, 62); c.lineTo(90, 66); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#3a4250'; c.lineWidth = 2; for (let k = 0; k < 4; k++) { const x = 18 + k * 26; c.beginPath(); c.moveTo(x - 4, 72); c.lineTo(x + 4, 72); c.stroke(); }
  },
  nagging(c) {
    shadow(c, 48, 108);
    c.fillStyle = '#8a5a9a'; rr(c, 10, 62, 38, 44, 12); c.fill(); c.fillStyle = '#e2b08c'; circ(c, 29, 46, 14); c.fill();
    c.fillStyle = '#dcd6ce'; c.beginPath(); c.arc(29, 44, 14.4, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill(); circ(c, 29, 30, 5); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 25, 48, 1.6); c.fill(); circ(c, 33, 48, 1.6); c.fill(); c.fillStyle = '#c96a6a'; ell(c, 29, 55, 4, 2.6); c.fill();
    c.fillStyle = '#e2b08c'; c.save(); c.translate(52, 66); c.rotate(-.5); rr(c, 0, -4, 20, 8, 4); c.fill(); rr(c, 16, -2, 12, 4, 2); c.fill(); c.restore();
    for (const [x, y, w] of [[66, 20, 40], [80, 44, 32], [70, 68, 36]]) { c.fillStyle = '#ffffff'; rr(c, x, y, w, 18, 7); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 1.6; rr(c, x, y, w, 18, 7); c.stroke(); c.fillStyle = '#8a96a3'; for (let k = 0; k < 3; k++) { circ(c, x + w / 2 - 8 + k * 8, y + 9, 2); c.fill(); } }
  },
  inherit(c) {
    shadow(c, 48, 108);
    c.fillStyle = '#e2b08c'; c.beginPath(); c.moveTo(4, 50); c.quadraticCurveTo(30, 44, 50, 54); c.lineTo(50, 66); c.quadraticCurveTo(26, 62, 4, 66); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(120,80,60,.45)'; c.lineWidth = 1.4; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(14 + k * 9, 52); c.lineTo(16 + k * 9, 62); c.stroke(); }
    c.fillStyle = '#f8d5bd'; c.beginPath(); c.moveTo(116, 82); c.quadraticCurveTo(90, 76, 70, 86); c.lineTo(70, 98); c.quadraticCurveTo(94, 94, 116, 98); c.closePath(); c.fill();
    c.fillStyle = '#7fb8a0'; ell(c, 60, 70, 16, 12); c.fill(); c.fillStyle = '#9fd0b8'; ell(c, 55, 66, 6, 3.4); c.fill();
    c.strokeStyle = '#5f9a82'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(74, 70); c.quadraticCurveTo(84, 68, 86, 58); c.stroke();
    c.fillStyle = '#5f9a82'; ell(c, 60, 58, 8, 2.6); c.fill(); circ(c, 60, 55, 2.6); c.fill();
    ssArrow(c, 36, 30, 84, 30, '#d6a650', 4);
  },
  empathy(c) {
    shadow(c, 48, 108);
    for (const [x, col, hair] of [[30, '#ff9ac1', '#dcd6ce'], [90, '#3f8ee0', '#2b2020']]) {
      c.fillStyle = col; rr(c, x - 18, 70, 36, 36, 12); c.fill(); c.fillStyle = '#f1cdb3'; circ(c, x, 54, 14); c.fill();
      c.fillStyle = hair; c.beginPath(); c.arc(x, 52, 14.4, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
      c.strokeStyle = '#2b2128'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, 58, 4, .3, Math.PI - .3); c.stroke();
    }
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 44); c.bezierCurveTo(44, 32, 50, 12, 60, 22); c.bezierCurveTo(70, 12, 76, 32, 60, 44); c.fill();
    c.fillStyle = '#f1cdb3'; rr(c, 44, 76, 32, 9, 4); c.fill();
  },
  // ── Đặc sản và bán hàng trực tuyến ──
  localspecial(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#8fc76a'; c.beginPath(); c.moveTo(14, 70); c.lineTo(40, 58); c.lineTo(74, 66); c.lineTo(106, 54); c.lineTo(106, 100); c.lineTo(74, 108); c.lineTo(40, 100); c.lineTo(14, 108); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 58); c.lineTo(40, 100); c.moveTo(74, 66); c.lineTo(74, 108); c.stroke();
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(58, 34, 20, Math.PI * .82, Math.PI * 2.18); c.lineTo(58, 82); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 58, 34, 12); c.fill();
    c.fillStyle = '#3f9a45'; c.beginPath(); c.moveTo(58, 42); c.quadraticCurveTo(48, 36, 52, 26); c.quadraticCurveTo(62, 30, 58, 42); c.fill(); c.fillStyle = '#5ab84f'; c.beginPath(); c.moveTo(58, 42); c.quadraticCurveTo(68, 34, 66, 26); c.quadraticCurveTo(58, 30, 58, 42); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k / 10 * TAU, r = k % 2 ? 4 : 9; c.lineTo(96 + Math.cos(a) * r, 22 + Math.sin(a) * r); } c.closePath(); c.fill();
  },
  livestream(c) {
    shadow(c, 40, 108);
    phoneShape(c, 52, 60, 56, 92, '#bfe3f7');
    c.fillStyle = '#2bb35a'; rr(c, 34, 50, 36, 30, 6); c.fill(); c.fillStyle = '#b6e36a'; for (const x of [42, 52, 62]) { ell(c, x, 56, 4, 2); c.fill(); }
    c.fillStyle = '#e5484d'; rr(c, 30, 22, 34, 14, 4); c.fill(); c.fillStyle = '#ffffff'; c.font = 'bold 10px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LIVE', 47, 29.5);
    for (const [x, y, s, col] of [[92, 70, 1.2, '#ff6b8a'], [100, 44, .9, '#ff9ac1'], [88, 22, .7, '#ffd24a']]) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y + 8 * s); c.bezierCurveTo(x - 12 * s, y - 2 * s, x - 6 * s, y - 12 * s, x, y - 4 * s); c.bezierCurveTo(x + 6 * s, y - 12 * s, x + 12 * s, y - 2 * s, x, y + 8 * s); c.fill(); }
  },
  processing(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#3f9a45'; for (const [x, y, a] of [[18, 56, .4], [28, 46, -.5], [24, 66, -.2]]) { c.save(); c.translate(x, y); c.rotate(a); ell(c, 0, 0, 11, 5); c.fill(); c.restore(); }
    ssArrow(c, 38, 56, 58, 56, '#8a96a3', 5);
    c.fillStyle = '#5ab84f'; rr(c, 62, 26, 24, 34, 4); c.fill(); c.fillStyle = '#ffffff'; rr(c, 66, 36, 16, 12, 2); c.fill(); c.fillStyle = '#3f9a45'; ell(c, 74, 42, 4, 2.4); c.fill();
    c.fillStyle = '#f4efe4'; rr(c, 90, 30, 22, 30, 6); c.fill(); c.fillStyle = '#2bb35a'; rr(c, 90, 26, 22, 8, 3); c.fill(); c.fillStyle = '#8fc76a'; c.fillRect(92, 40, 18, 16);
    c.fillStyle = '#d9b46a'; rr(c, 62, 68, 50, 16, 6); c.fill(); c.fillStyle = '#8fc76a'; for (let k = 0; k < 4; k++) { circ(c, 69 + k * 12, 76, 4); c.fill(); }
    c.fillStyle = '#b6e36a'; rr(c, 66, 88, 42, 16, 4); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(70, 92, 34, 8);
  },
  freshness(c) {
    shadow(c, 36, 108);
    c.fillStyle = '#4fb050'; c.beginPath(); c.moveTo(60, 104); c.quadraticCurveTo(14, 84, 26, 30); c.quadraticCurveTo(84, 30, 92, 76); c.quadraticCurveTo(88, 96, 60, 104); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(60, 100); c.quadraticCurveTo(44, 70, 30, 34); c.stroke();
    c.fillStyle = 'rgba(191,227,247,.95)'; for (const [x, y, s] of [[44, 56, 6], [64, 70, 5], [56, 44, 4]]) { c.beginPath(); c.moveTo(x, y - s * 1.6); c.quadraticCurveTo(x + s, y, x, y + s * .9); c.quadraticCurveTo(x - s, y, x, y - s * 1.6); c.fill(); }
    c.fillStyle = '#ffd24a'; for (const [x, y, r] of [[96, 24, 9], [106, 50, 6], [84, 12, 5]]) { c.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, rr0 = k % 2 ? r * .35 : r; c.lineTo(x + Math.cos(a) * rr0, y + Math.sin(a) * rr0); } c.closePath(); c.fill(); }
  },
  orderrush(c) {
    shadow(c, 50, 108);
    phoneShape(c, 30, 62, 40, 70, '#bfe3f7');
    c.fillStyle = '#2bb35a'; rr(c, 18, 42, 24, 10, 3); c.fill(); c.fillStyle = '#ffffff'; rr(c, 18, 56, 24, 6, 2); c.fill(); rr(c, 18, 66, 24, 6, 2); c.fill();
    for (const [x, y, a] of [[62, 30, -.2], [84, 20, .2], [78, 52, .1], [100, 44, -.3], [66, 76, .15], [92, 80, -.1], [106, 66, .3]]) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#d9b46a'; c.fillRect(-10, -8, 20, 16); c.fillStyle = '#b8924a'; c.fillRect(-10, -8, 20, 4); c.fillStyle = '#e5484d'; c.fillRect(-2, -8, 4, 16); c.restore(); }
    c.strokeStyle = '#8a96a3'; c.lineWidth = 2.4; c.lineCap = 'round'; for (const y of [26, 50, 74]) { c.beginPath(); c.moveTo(48, y + 10); c.lineTo(54, y + 6); c.stroke(); }
  },
  revenue(c) {
    shadow(c, 48, 108);
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.beginPath(); c.moveTo(12, 14); c.lineTo(12, 100); c.lineTo(112, 100); c.stroke();
    for (const [x, h, col] of [[22, 20, '#9aa7b5'], [44, 36, '#8fc76a'], [66, 54, '#5ab84f'], [88, 76, '#2bb35a']]) { c.fillStyle = col; c.fillRect(x, 98 - h, 16, h); }
    ssArrow(c, 22, 70, 100, 18, '#e5484d', 5);
    for (let k = 0; k < 3; k++) { c.fillStyle = '#c98a2a'; ell(c, 34, 46 - k * 6, 11, 4); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 34, 44 - k * 6, 11, 4); c.fill(); }
  },
  salesroute(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#8fc76a'; rr(c, 6, 66, 34, 30, 6); c.fill(); c.fillStyle = '#3f9a45'; for (let k = 0; k < 3; k++) { ell(c, 14 + k * 9, 74, 4, 3); c.fill(); ell(c, 14 + k * 9, 86, 4, 3); c.fill(); }
    c.strokeStyle = '#c9a888'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, 80); c.quadraticCurveTo(60, 100, 60, 64); c.quadraticCurveTo(60, 30, 88, 40); c.stroke();
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(34, 80); c.quadraticCurveTo(60, 100, 60, 64); c.quadraticCurveTo(60, 30, 88, 40); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#f4efe4'; c.fillRect(84, 26, 30, 26); c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(80, 28); c.lineTo(118, 28); c.lineTo(114, 16); c.lineTo(84, 16); c.closePath(); c.fill();
    c.fillStyle = '#bfe3f7'; c.fillRect(88, 32, 10, 10); c.fillStyle = '#8a5a3a'; c.fillRect(102, 34, 8, 18);
    c.fillStyle = '#ffd24a'; circ(c, 60, 64, 7); c.fill(); c.fillStyle = '#c98a2a'; circ(c, 60, 64, 3.6); c.fill();
  },
  distribution(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#3f8ee0'; rr(c, 8, 54, 60, 34, 4); c.fill(); c.fillStyle = '#ffffff'; for (let k = 0; k < 3; k++) { c.fillStyle = '#d9b46a'; c.fillRect(14 + k * 17, 60, 14, 12); }
    c.fillStyle = '#2f6fb0'; rr(c, 68, 64, 24, 24, 4); c.fill(); c.fillStyle = '#bfe3f7'; c.fillRect(74, 68, 14, 9);
    c.fillStyle = '#3a4250'; circ(c, 24, 92, 7); c.fill(); circ(c, 78, 92, 7); c.fill(); c.fillStyle = '#c9d2dc'; circ(c, 24, 92, 3); c.fill(); circ(c, 78, 92, 3); c.fill();
    for (const [x, y] of [[104, 22], [104, 50], [104, 78]]) { c.fillStyle = '#f4efe4'; c.fillRect(x - 10, y - 8, 20, 16); c.fillStyle = '#e5484d'; c.fillRect(x - 12, y - 12, 24, 5); }
    c.strokeStyle = '#8a96a3'; c.lineWidth = 2.4; c.lineCap = 'round'; for (const y of [22, 50]) { c.beginPath(); c.moveTo(70, 46); c.lineTo(90, y); c.stroke(); }
  },
  localecon(c) {
    shadow(c, 50, 108);
    for (const [x, w, h, col] of [[22, 22, 30, '#f4efe4'], [46, 26, 40, '#ffd9a8'], [74, 22, 28, '#e8ecf0'], [96, 18, 34, '#f4efe4']]) { c.fillStyle = col; c.fillRect(x - w / 2, 96 - h, w, h); c.fillStyle = '#c96a3a'; c.beginPath(); c.moveTo(x - w / 2 - 3, 98 - h); c.lineTo(x, 86 - h); c.lineTo(x + w / 2 + 3, 98 - h); c.closePath(); c.fill(); c.fillStyle = '#bfe3f7'; c.fillRect(x - 4, 102 - h, 8, 7); }
    c.fillStyle = '#8fc76a'; c.fillRect(6, 96, 108, 8);
    c.strokeStyle = '#2bb35a'; c.lineWidth = 4; c.beginPath(); c.arc(60, 36, 24, Math.PI * 1.1, Math.PI * 2.7); c.stroke();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(34, 26); c.lineTo(40, 40); c.lineTo(26, 38); c.closePath(); c.fill();
    c.fillStyle = '#c98a2a'; ell(c, 60, 38, 12, 12); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 60, 36, 11, 11); c.fill();
    c.fillStyle = '#c98a2a'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 60, 37);
  }
});

Object.assign(ART, {
  // cây tuyết tùng cao vút: thân nâu đỏ, tán hình nón xanh sẫm
  bsCedar(c) {
    c.fillStyle = 'rgba(30,60,30,.22)'; ell(c, 0, 2, 30, 7); c.fill();
    c.fillStyle = '#8a4a2a'; c.fillRect(-6, -60, 12, 60); c.fillStyle = '#a85a32'; c.fillRect(-6, -60, 4, 60);
    for (let k = 0; k < 6; k++) { const y = -52 - k * 28, w = 34 - k * 4.4; c.fillStyle = k % 2 ? '#2f5a3a' : '#28503a'; c.beginPath(); c.moveTo(-w, y + 10); c.quadraticCurveTo(0, y - 34, w, y + 10); c.quadraticCurveTo(0, y + 2, -w, y + 10); c.fill(); c.fillStyle = 'rgba(140,200,120,.22)'; c.beginPath(); c.moveTo(-w * .7, y + 4); c.quadraticCurveTo(-w * .2, y - 22, 0, y - 22); c.lineTo(-w * .1, y + 2); c.closePath(); c.fill(); }
    c.fillStyle = '#28503a'; c.beginPath(); c.moveTo(-8, -210); c.lineTo(0, -232); c.lineTo(8, -210); c.closePath(); c.fill();
  },
  // quán trà mái ngói: tường gỗ, cửa giấy, hiên gỗ, biển 찻집
  bsTeaHouse(c) {
    c.fillStyle = 'rgba(30,60,30,.2)'; ell(c, 0, 4, 120, 10); c.fill();
    c.fillStyle = '#d9c9a8'; c.fillRect(-112, -14, 224, 14); c.fillStyle = '#c9b48a'; c.fillRect(-112, -4, 224, 4);
    c.fillStyle = '#f4ead6'; c.fillRect(-96, -96, 192, 82);
    c.fillStyle = '#7a4a2a'; for (const x of [-96, -48, 0, 48, 96]) c.fillRect(x - 4, -100, 8, 86);
    c.fillStyle = '#7a4a2a'; c.fillRect(-100, -104, 200, 8); c.fillRect(-100, -24, 200, 6);
    for (const x0 of [-88, -40, 8, 56]) { c.fillStyle = '#fffaf0'; c.fillRect(x0, -90, 32, 62); c.strokeStyle = '#a07a50'; c.lineWidth = 1.2; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x0 + k * 8, -90); c.lineTo(x0 + k * 8, -28); c.stroke(); } for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(x0, -90 + k * 10.4); c.lineTo(x0 + 32, -90 + k * 10.4); c.stroke(); } }
    c.fillStyle = 'rgba(255,220,150,.35)'; c.fillRect(-40, -90, 80, 62);
    dgRoof(c, 0, -102, 250, 46, '#4a5562');
    koSign(c, 0, -80, 64, 22, '#5a3a24', '#f4ead6', '찻집', 15);
    c.fillStyle = '#e5484d'; for (const x of [-120, 120]) { ell(c, x, -88, 7, 9); c.fill(); c.fillStyle = '#d6a650'; c.fillRect(x - 3, -98, 6, 2); c.fillStyle = '#e5484d'; }
    c.fillStyle = '#ffb3c6'; for (let k = 0; k < 10; k++) { circ(c, -104 + k * 23, -2, 3); c.fill(); }
  },
  // bàn trà thấp ngoài hiên: ấm men ngọc, chén, bát nguội nước, khay gỗ, hai đệm ngồi
  bsTeaTable(c) {
    c.fillStyle = 'rgba(30,60,30,.2)'; ell(c, 0, 3, 46, 6); c.fill();
    for (const x of [-34, 34]) { c.fillStyle = '#c94a4a'; ell(c, x, -4, 12, 5); c.fill(); c.fillStyle = '#e06a6a'; ell(c, x, -6, 10, 3.4); c.fill(); }
    c.fillStyle = '#7a4a2a'; c.fillRect(-20, -16, 4, 14); c.fillRect(16, -16, 4, 14);
    c.fillStyle = '#9a6242'; rr(c, -26, -22, 52, 8, 3); c.fill(); c.fillStyle = '#b07a52'; rr(c, -26, -24, 52, 4, 2); c.fill();
    c.fillStyle = '#7fb8a0'; ell(c, -8, -30, 7, 6); c.fill(); c.fillStyle = '#5f9a82'; ell(c, -8, -36, 4, 1.6); c.fill(); circ(c, -8, -37.6, 1.4); c.fill();
    c.strokeStyle = '#5f9a82'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-2, -30); c.quadraticCurveTo(3, -31, 4, -35); c.stroke();
    c.fillStyle = '#f4efe4'; for (const x of [8, 16]) { c.fillRect(x - 3, -28, 6, 5); } c.fillStyle = '#b6d86a'; for (const x of [8, 16]) { c.fillRect(x - 2.4, -28, 4.8, 1.4); }
    c.fillStyle = '#e8e4da'; ell(c, -20, -26, 5, 2.4); c.fill();
  },
  // lán sao chè: mái ngói, cột gỗ, bếp gạch với chảo gang lớn, bao lá chè
  bsRoastShed(c) {
    c.fillStyle = 'rgba(30,60,30,.2)'; ell(c, 0, 4, 112, 10); c.fill();
    c.fillStyle = '#c9b89a'; c.fillRect(-104, -10, 208, 10);
    c.fillStyle = '#7a4a2a'; for (const x of [-96, 96]) c.fillRect(x - 5, -104, 10, 96);
    c.fillStyle = '#e8dcc0'; c.fillRect(-90, -100, 180, 40); c.strokeStyle = '#a07a50'; c.lineWidth = 1.4; for (let x = -90; x < 90; x += 20) { c.beginPath(); c.moveTo(x, -100); c.lineTo(x, -60); c.stroke(); }
    // bếp gạch và chảo gang
    c.fillStyle = '#a8553a'; c.fillRect(-56, -40, 112, 34); c.strokeStyle = 'rgba(255,220,200,.3)'; c.lineWidth = 1; for (let y = -34; y < -6; y += 7) { c.beginPath(); c.moveTo(-56, y); c.lineTo(56, y); c.stroke(); }
    c.fillStyle = '#3a2620'; for (const x of [-30, 30]) { c.beginPath(); c.arc(x, -6, 9, Math.PI, 0); c.fill(); } c.fillStyle = '#ff6a2a'; for (const x of [-30, 30]) { c.beginPath(); c.moveTo(x - 6, -6); c.quadraticCurveTo(x, -16, x + 6, -6); c.fill(); }
    for (const x of [-30, 30]) { c.fillStyle = '#2b2b30'; c.beginPath(); c.moveTo(x - 26, -42); c.lineTo(x + 26, -42); c.quadraticCurveTo(x + 22, -30, x, -30); c.quadraticCurveTo(x - 22, -30, x - 26, -42); c.fill(); c.fillStyle = '#44444c'; ell(c, x, -42, 26, 5); c.fill(); c.fillStyle = '#4f8a3a'; for (let k = 0; k < 5; k++) { ell(c, x - 14 + k * 7, -43, 4, 1.8); c.fill(); } }
    // bao lá chè
    c.fillStyle = '#d9c9a0'; rr(c, 66, -34, 26, 32, 8); c.fill(); c.fillStyle = '#5ab84f'; ell(c, 79, -34, 11, 4); c.fill();
    c.fillStyle = '#d9c9a0'; rr(c, -94, -30, 24, 28, 8); c.fill(); c.fillStyle = '#4f8a3a'; ell(c, -82, -30, 10, 3.6); c.fill();
    dgRoof(c, 0, -102, 236, 40, '#5a4a3a');
  },
  // cổng lễ hội trà: hai cột tre, băng rôn xanh 녹차 축제, cờ đuôi nheo
  bsFestArch(c) {
    c.fillStyle = 'rgba(30,60,30,.18)'; ell(c, 0, 3, 70, 6); c.fill();
    for (const x of [-60, 60]) { c.fillStyle = '#9ab84a'; c.fillRect(x - 4, -150, 8, 150); c.strokeStyle = '#6a8a2a'; c.lineWidth = 1.4; for (let y = -140; y < 0; y += 22) { c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x + 4, y); c.stroke(); } c.fillStyle = '#6a8a2a'; c.fillRect(x - 8, -6, 16, 6); }
    c.fillStyle = '#2b8a4a'; rr(c, -74, -150, 148, 34, 6); c.fill();
    koSign(c, 0, -133, 128, 24, '#ffffff', '#2b8a4a', '녹차 축제', 15);
    c.strokeStyle = '#6a8a2a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-60, -112); c.quadraticCurveTo(0, -98, 60, -112); c.stroke();
    for (let k = 0; k < 7; k++) { const x = -48 + k * 16, y = -112 + Math.sin(k / 6 * Math.PI) * 12; c.fillStyle = ['#ffd24a', '#ff9ac1', '#7ac0e8', '#b6e36a'][k % 4]; c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x + 5, y); c.lineTo(x, y + 10); c.closePath(); c.fill(); }
  },
  // cửa hàng sản phẩm trà: tủ kính, kệ hộp trà và lọ bột trà, mái hiên sọc xanh, biểu tượng lá
  bsGoodsShop(c) {
    c.fillStyle = 'rgba(30,60,30,.2)'; ell(c, 0, 4, 116, 10); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(-106, -150, 212, 150);
    c.fillStyle = '#e8e0cc'; c.fillRect(-106, -150, 212, 8);
    c.fillStyle = '#bfe3f7'; c.fillRect(-94, -96, 120, 90); c.strokeStyle = '#6b7685'; c.lineWidth = 3; c.strokeRect(-94, -96, 120, 90);
    for (let r0 = 0; r0 < 3; r0++) { c.fillStyle = '#c9a888'; c.fillRect(-92, -68 + r0 * 28, 116, 3); for (let k = 0; k < 6; k++) { const x = -88 + k * 19; c.fillStyle = (k + r0) % 3 === 0 ? '#2bb35a' : (k + r0) % 3 === 1 ? '#8fc76a' : '#f4efe4'; if ((k + r0) % 2) { rr(c, x, -86 + r0 * 28, 14, 18, 2); c.fill(); } else { rr(c, x + 2, -84 + r0 * 28, 10, 16, 4); c.fill(); c.fillStyle = '#245f2e'; c.fillRect(x + 2, -86 + r0 * 28, 10, 4); } } }
    c.fillStyle = '#bfe3f7'; c.fillRect(40, -96, 52, 96); c.strokeStyle = '#6b7685'; c.lineWidth = 3; c.strokeRect(40, -96, 52, 96); c.beginPath(); c.moveTo(66, -96); c.lineTo(66, 0); c.stroke();
    stripes(c, -116, -116, 232, 16, '#2bb35a', '#ffffff', 12);
    c.fillStyle = '#ffffff'; rr(c, -40, -146, 80, 24, 12); c.fill(); c.strokeStyle = '#2bb35a'; c.lineWidth = 2; rr(c, -40, -146, 80, 24, 12); c.stroke();
    c.fillStyle = '#3f9a45'; c.beginPath(); c.moveTo(-4, -126); c.quadraticCurveTo(-22, -132, -18, -142); c.quadraticCurveTo(-4, -140, -4, -126); c.fill(); c.fillStyle = '#5ab84f'; c.beginPath(); c.moveTo(0, -126); c.quadraticCurveTo(18, -134, 16, -144); c.quadraticCurveTo(2, -140, 0, -126); c.fill();
  },
  // bộ phát trực tiếp: chân máy, điện thoại, đèn vòng, bàn nhỏ bày sản phẩm (chấm LIVE vẽ ở cảnh động)
  bsLiveSet(c) {
    c.fillStyle = 'rgba(30,60,30,.18)'; ell(c, 0, 3, 36, 5); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = 2; for (const d of [-14, 0, 14]) { c.beginPath(); c.moveTo(-10, -60); c.lineTo(-10 + d, 0); c.stroke(); }
    c.strokeStyle = '#f4f6f8'; c.lineWidth = 5; circ(c, -10, -78, 16); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 9; circ(c, -10, -78, 16); c.stroke();
    c.fillStyle = '#1f2a3a'; rr(c, -17, -90, 14, 24, 2); c.fill(); c.fillStyle = '#bfe3f7'; rr(c, -15.6, -88, 11, 20, 1.4); c.fill();
    c.fillStyle = '#c9a888'; rr(c, 6, -28, 30, 6, 2); c.fill(); c.fillStyle = '#a0805a'; c.fillRect(10, -22, 3, 22); c.fillRect(29, -22, 3, 22);
    c.fillStyle = '#2bb35a'; rr(c, 9, -40, 9, 12, 2); c.fill(); c.fillStyle = '#f4efe4'; rr(c, 21, -38, 8, 10, 3); c.fill(); c.fillStyle = '#245f2e'; c.fillRect(21, -40, 8, 3);
  },
  // quán kem trà xanh: ki-ốt mái xanh, cây kem khổng lồ trên mái, biển 녹차 아이스크림
  bsIceShop(c) {
    c.fillStyle = 'rgba(30,60,30,.2)'; ell(c, 0, 4, 90, 9); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(-80, -100, 160, 100);
    c.fillStyle = '#bfe3f7'; c.fillRect(-68, -78, 96, 50); c.strokeStyle = '#6b7685'; c.lineWidth = 3; c.strokeRect(-68, -78, 96, 50);
    c.fillStyle = '#e8ecf0'; c.fillRect(-72, -28, 104, 10);
    for (let k = 0; k < 4; k++) { c.fillStyle = ['#8fc76a', '#f4efe4', '#b6e36a', '#ffd9a8'][k]; ell(c, -54 + k * 22, -40, 8, 5); c.fill(); }
    c.fillStyle = '#bfe3f7'; c.fillRect(40, -78, 30, 78); c.strokeStyle = '#6b7685'; c.strokeRect(40, -78, 30, 78);
    stripes(c, -88, -112, 176, 14, '#2bb35a', '#ffffff', 11);
    koSign(c, 0, -122, 140, 22, '#2bb35a', '#ffffff', '녹차 아이스크림', 13);
    // cây kem khổng lồ
    c.fillStyle = '#d9a35a'; c.beginPath(); c.moveTo(-18, -168); c.lineTo(18, -168); c.lineTo(0, -134); c.closePath(); c.fill();
    c.strokeStyle = '#b8823a'; c.lineWidth = 1.4; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(k * 7 - 6, -168); c.lineTo(k * 3.4 + 4, -146); c.stroke(); }
    c.fillStyle = '#9fd07a'; ell(c, 0, -172, 22, 9); c.fill(); ell(c, 0, -184, 17, 9); c.fill(); ell(c, 0, -195, 11, 7); c.fill();
    c.fillStyle = '#b6e36a'; ell(c, -6, -186, 6, 3); c.fill(); c.beginPath(); c.moveTo(-3, -200); c.quadraticCurveTo(2, -210, 4, -200); c.fill();
  },
  // luống chè ngắn và dài
  bsTeaRow(c) { bsTeaRowDraw(c, 260); },
  bsTeaRowL(c) { bsTeaRowDraw(c, 340); },
  // giỏ hái chè tre xếp chồng, một giỏ đầy lá
  bsBaskets(c) {
    c.fillStyle = 'rgba(30,60,30,.2)'; ell(c, 0, 3, 34, 5); c.fill();
    const bk = (x, y, s, full) => { c.fillStyle = '#c99a5a'; c.beginPath(); c.moveTo(x - 14 * s, y - 20 * s); c.lineTo(x + 14 * s, y - 20 * s); c.lineTo(x + 11 * s, y); c.lineTo(x - 11 * s, y); c.closePath(); c.fill(); c.strokeStyle = '#a0763a'; c.lineWidth = 1.2; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x - (13.4 - k * .7) * s, y - (16 - k * 5) * s); c.lineTo(x + (13.4 - k * .7) * s, y - (16 - k * 5) * s); c.stroke(); } c.fillStyle = '#b8864a'; ell(c, x, y - 20 * s, 14 * s, 3 * s); c.fill(); if (full) { c.fillStyle = '#4fb050'; ell(c, x, y - 21 * s, 13 * s, 4.4 * s); c.fill(); c.fillStyle = '#b6e36a'; for (const d of [-6, 0, 6]) { ell(c, x + d * s, y - 23 * s, 3 * s, 1.6 * s); c.fill(); } } };
    bk(-14, 0, 1, true); bk(14, 0, 1, false); bk(14, -20, .9, false); bk(14, -38, .8, true);
  },
  // cối xay nước: nhà gỗ nhỏ, máng dẫn nước (bánh xe quay vẽ ở cảnh động)
  bsWaterWheel(c) {
    c.fillStyle = 'rgba(30,60,30,.2)'; ell(c, 20, 4, 80, 8); c.fill();
    c.fillStyle = '#9a8a72'; c.fillRect(10, -14, 90, 14);
    c.fillStyle = '#c9a070'; c.fillRect(22, -78, 70, 64); c.strokeStyle = '#8a6242'; c.lineWidth = 1.6; for (let x = 22; x < 92; x += 10) { c.beginPath(); c.moveTo(x, -78); c.lineTo(x, -14); c.stroke(); }
    c.fillStyle = '#5a3a24'; c.fillRect(46, -46, 20, 32);
    c.fillStyle = '#c9b48a'; c.beginPath(); c.moveTo(14, -76); c.lineTo(57, -112); c.lineTo(100, -76); c.closePath(); c.fill();
    c.strokeStyle = '#a8905a'; c.lineWidth = 1.4; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(20 + k * 12, -78); c.lineTo(57, -110); c.stroke(); }
    // máng dẫn nước bằng gỗ trên cột
    c.fillStyle = '#7a5236'; c.fillRect(-84, -104, 4, 104); c.fillStyle = '#8a6242'; c.fillRect(-90, -108, 64, 8);
    c.fillStyle = 'rgba(160,215,240,.8)'; c.fillRect(-90, -108, 64, 3);
  },
  // bụi hoa đỗ quyên núi hồng tím
  bsAzalea(c) {
    c.fillStyle = 'rgba(30,60,30,.2)'; ell(c, 0, 2, 34, 6); c.fill();
    c.fillStyle = '#3f7a3a'; ell(c, 0, -14, 32, 16); c.fill(); ell(c, -14, -22, 18, 12); c.fill(); ell(c, 14, -24, 18, 12); c.fill();
    const pts = [[-22, -18], [-10, -30], [4, -34], [18, -28], [26, -16], [-26, -8], [-4, -20], [10, -16], [-14, -10], [20, -6], [0, -8], [-18, -28]];
    pts.forEach(([x, y], i) => bsAzFlower(c, x, y, 1.3, i % 3 ? '#e04a9a' : '#ff7ac0'));
  },
  // chiếu rơm bày rau rừng mùa xuân trong rổ, bát
  bsNamulMat(c) {
    c.fillStyle = '#d9c08a'; rr(c, -46, -20, 92, 22, 4); c.fill();
    c.strokeStyle = 'rgba(160,120,60,.45)'; c.lineWidth = 1; for (let x = -42; x < 46; x += 6) { c.beginPath(); c.moveTo(x, -20); c.lineTo(x, 2); c.stroke(); }
    const bowl = (x, col) => { c.fillStyle = '#c99a5a'; ell(c, x, -8, 13, 6); c.fill(); c.fillStyle = col; ell(c, x, -11, 11, 4.4); c.fill(); c.fillStyle = shade(col, .25); for (const d of [-4, 0, 4]) { ell(c, x + d, -13, 2.6, 1.4); c.fill(); } };
    bowl(-28, '#4f9a3a'); bowl(0, '#7ab84a'); bowl(28, '#3f7a3a');
    c.fillStyle = '#e8e4da'; ell(c, 40, -16, 5, 2.4); c.fill();
  },
  // hoẵng nước: lông nâu vàng, tai to, răng nanh nhỏ, nhảy khi chạy
  gorani(c, t, moving) {
    const hop = moving ? Math.abs(Math.sin(t * 9)) * 5 : 0, graze = !moving && Math.sin(t * .7) > .4;
    c.fillStyle = 'rgba(30,40,30,.2)'; ell(c, 0, 1, 18, 4); c.fill();
    c.save(); c.translate(0, -hop);
    const leg = moving ? Math.sin(t * 9) * 4 : 0;
    c.strokeStyle = '#6b4a2a'; c.lineWidth = 2.4; c.lineCap = 'round';
    for (const [x, d] of [[-10, 1], [-5, -1], [8, 1], [12, -1]]) { c.beginPath(); c.moveTo(x, -12); c.lineTo(x + leg * d * .5, 0); c.stroke(); }
    c.fillStyle = '#b8864a'; ell(c, 0, -16, 16, 8); c.fill();
    c.fillStyle = '#d9b07a'; ell(c, 0, -12, 12, 4); c.fill();
    c.fillStyle = '#a0723a'; ell(c, -14, -18, 4, 3); c.fill();
    const hx = graze ? 18 : 16, hy = graze ? -8 : -26;
    c.fillStyle = '#b8864a'; c.beginPath(); c.moveTo(10, -20); c.lineTo(hx - 2, hy + 2); c.lineTo(hx + 4, hy + 4); c.lineTo(14, -14); c.closePath(); c.fill();
    c.fillStyle = '#c0905a'; ell(c, hx, hy, 6, 5); c.fill(); ell(c, hx + 5, hy + 2, 3.6, 2.8); c.fill();
    c.fillStyle = '#2b2020'; circ(c, hx + 8, hy + 1.6, 1.2); c.fill(); circ(c, hx + 1.6, hy - 1, 1.1); c.fill();
    c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(hx + 4, hy + 4); c.lineTo(hx + 5, hy + 8); c.lineTo(hx + 6, hy + 4); c.closePath(); c.fill();
    c.fillStyle = '#a0723a'; c.beginPath(); c.ellipse(hx - 3, hy - 6, 2.6, 5, -.4, 0, TAU); c.fill(); c.beginPath(); c.ellipse(hx + 1, hy - 7, 2.6, 5, .2, 0, TAU); c.fill();
    c.fillStyle = '#e8c9a0'; c.beginPath(); c.ellipse(hx - 3, hy - 6, 1.2, 3, -.4, 0, TAU); c.fill();
    c.restore();
  }
});
