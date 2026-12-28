// Hình vẽ cho Vùng 27 (thành phố sách Paju mùa mưa): chị Haeun biên tập viên đeo kính cầm tập bản thảo, anh Seungmin vẽ webtoon cầm máy tính bảng,
// chị Daeun chủ quán cà phê sách đeo tạp dề cầm cốc cà phê, ông Youngsoo học sinh 70 tuổi đeo ba lô cầm sách, chú Taeho chủ xưởng in;
// người đi đường che ô, trẻ con mặc áo mưa; nhà xuất bản bê tông và gỗ, hiệu sách cũ, quán cà phê sách mái hiên sâu, xưởng vẽ webtoon, xưởng in có máy in quay,
// tủ kính chữ in kim loại, tượng sách mở, kệ sách tranh, cây ướt mưa, lau sậy, nhái bén
Object.assign(LOOK, {
  editoryoo: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#e8d8c0', bot: '#3a4250', glasses: true, papers: true },
  authorbaek: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#3a4250', bot: '#2b2b30', tablet: true },
  bookcafeshin: { skin: '#f6d3bb', hair: '#4a2e24', style: 'bun', top: '#ffffff', bot: '#5a4a3a', apron: '#7a4a2a', coffee: true },
  latebloomer: { skin: '#e2b08c', hair: '#dcd6ce', style: 'short', top: '#7ac0e8', bot: '#4a5562', glasses: true, pack: '#2bb35a', book: true },
  printerjung: { skin: '#e8b996', hair: '#2b2020', style: 'short', top: '#8a9aa8', bot: '#3a4250', apron: '#3a4250', mustache: true, papers: true },
  pjc1: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#ffffff', bot: '#3f8ee0', umbrella: '#e5484d' },
  pjc2: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#3a4250', bot: '#2b2b30', umbrella: 'clear' },
  pjc3: { skin: '#f9d8c2', hair: '#4a2e24', style: 'pony', top: '#ff9ac1', bot: '#f4efe4', umbrella: '#ffd24a' },
  pjc4: { skin: '#e2b08c', hair: '#dcd6ce', style: 'short', top: '#8a6a4a', bot: '#3a3a40', umbrella: '#2b2f36' },
  pjc5: { skin: '#e8b996', hair: '#231c1c', style: 'short', top: '#2bb35a', bot: '#3a4250', pack: '#3a4250', umbrella: '#3f8ee0' },
  pjc6: { skin: '#f6d3bb', hair: '#2b2020', style: 'curly', top: '#b38cf0', bot: '#f4efe4', umbrella: '#2bb35a' },
  pjc7: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#ffd24a', bot: '#3f8ee0', kid: true, raincoat: '#2bb5e0' },
  pjk1: { skin: '#f9d8c2', hair: '#2b2020', style: 'pony', top: '#ffd24a', bot: '#ff9ac1', kid: true, raincoat: '#ffd24a' },
  pjk2: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#ff9ac1', bot: '#3f8ee0', kid: true, raincoat: '#ff6b8a' },
  pjs1: { skin: '#f8d5bd', hair: '#4a2e24', style: 'long', top: '#7ac0e8', bot: '#f4efe4', coffee: true },
  pjs2: { skin: '#e8b996', hair: '#2b2020', style: 'short', top: '#f4efe4', bot: '#4a5562', glasses: true, book: true },
  pjs3: { skin: '#f9d8c2', hair: '#2b2020', style: 'pony', top: '#b6e36a', bot: '#3f8ee0', kid: true },
  pjs4: { skin: '#efc39f', hair: '#2b2020', style: 'bun', top: '#e5484d', bot: '#3a4250', umbrella: '#f4efe4' }
});

// thêm đồ: ô che mưa (cán vẽ sau lưng khi nhìn nghiêng), áo mưa có mũ trùm, tập bản thảo, cốc cà phê bốc khói
const _chibiBasePJ = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  if (!(L.umbrella || L.raincoat || L.papers || L.coffee)) return _chibiBasePJ(c, L, dir, t, walk);
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const ph = t * 10, bob = walk ? Math.abs(Math.sin(ph)) * 1.6 : Math.sin(t * 2.2) * .5, sw = walk ? Math.sin(ph) : 0;
  const hy = -38 - bob, by = -bob, armY = by - 26, a1 = sw * 1.8;
  const hx = side ? .5 - sw * 2.5 : 10, hh = side ? armY + 11 : armY + 11 - a1;
  const fr = () => { if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84); };
  const ux = side ? 3 : 12, uy = hy - 15;
  // cán ô nhìn nghiêng và nhìn sau lưng: vẽ trước để thân che
  if (L.umbrella && (side || back)) { c.save(); fr(); c.strokeStyle = '#3a3a40'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(hx, hh); c.lineTo(ux, uy - 14); c.stroke(); c.restore(); }
  _chibiBasePJ(c, L, dir, t, walk);
  c.save(); fr();
  if (L.raincoat) {
    const rc = L.raincoat, dk = shade(rc, -.18);
    c.fillStyle = rc; rr(c, -10, by - 28.5, 20, 21, 6); c.fill();
    if (side) { rr(c, -2.6 - sw * 2.5, armY - .5, 6.2, 11.5, 3); c.fill(); c.fillStyle = L.skin; circ(c, .5 - sw * 2.5, armY + 11, 2.3); c.fill(); }
    else { rr(c, -13, armY + a1 - .5, 6, 11.5, 3); c.fill(); rr(c, 7, armY - a1 - .5, 6, 11.5, 3); c.fill(); c.fillStyle = L.skin; circ(c, -10, armY + 11 + a1, 2.3); c.fill(); circ(c, 10, armY + 11 - a1, 2.3); c.fill(); }
    if (!back && !side) { c.fillStyle = dk; c.fillRect(-.6, by - 27, 1.2, 18); for (const yy of [-24, -18, -12]) { circ(c, 2.8, by + yy, 1); c.fill(); } }
    c.fillStyle = 'rgba(255,255,255,.25)'; rr(c, -8, by - 27, 4, 14, 2); c.fill();
    if (back) { c.fillStyle = rc; circ(c, 0, hy - 1, 14.8); c.fill(); c.fillStyle = dk; ell(c, 0, hy + 11, 9, 3); c.fill(); }
    else { c.strokeStyle = rc; c.lineWidth = 4.6; c.beginPath(); if (side) c.arc(-1.5, hy, 15.4, Math.PI * .6, Math.PI * 1.92); else c.arc(0, hy, 15.4, Math.PI * .8, Math.PI * 2.2); c.stroke(); }
  }
  if (L.papers && !back) {
    const x = side ? 4 : 10, y = side ? armY + 9 : armY + 9 - a1;
    c.save(); c.translate(x, y); c.rotate(side ? -.1 : .12);
    c.fillStyle = '#e8e4da'; rr(c, -5, -12, 11, 14, 1); c.fill();
    c.fillStyle = '#ffffff'; rr(c, -6, -13, 11, 14, 1); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = .8; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-4, -9.5 + k * 2.6); c.lineTo(3, -9.5 + k * 2.6); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = .9; c.beginPath(); c.moveTo(-3.6, -3.6); c.lineTo(1, -4.4); c.stroke();
    c.fillStyle = '#3a4250'; c.fillRect(-2.5, -14, 4, 2.4);
    c.restore();
    c.fillStyle = L.skin; circ(c, hx, hh, 2.3); c.fill();
  }
  if (L.coffee && !back) {
    const x = side ? 3 : 10, y = (side ? armY + 9 : armY + 9 - a1);
    c.fillStyle = '#ffffff'; rr(c, x - 3.6, y - 7, 7.2, 8, 1.6); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(x - 3.6, y - 4.6, 7.2, 2.4);
    c.strokeStyle = '#ffffff'; c.lineWidth = 1.4; c.beginPath(); c.arc(x + 4, y - 3, 2, -Math.PI / 2, Math.PI / 2); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1;
    for (let k = 0; k < 2; k++) { const p = (t * .6 + k * .5) % 1; c.globalAlpha = 1 - p; c.beginPath(); c.moveTo(x - 1 + k * 2, y - 8 - p * 6); c.quadraticCurveTo(x - 3 + k * 2, y - 11 - p * 6, x - 1 + k * 2, y - 14 - p * 6); c.stroke(); }
    c.globalAlpha = 1;
    c.fillStyle = L.skin; circ(c, hx, hh, 2.3); c.fill();
  }
  if (L.umbrella) {
    if (!side && !back) { c.strokeStyle = '#3a3a40'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(hx, hh); c.lineTo(ux, uy - 14); c.stroke(); }
    pjCanopy(c, ux, uy, 25, 17, L.umbrella);
    if (!back) { c.fillStyle = L.skin; circ(c, hx, hh, 2.3); c.fill(); }
  }
  c.restore();
};

// ───── hàm vẽ dùng chung ─────
// tán ô: vòm tròn, mép lượn sóng, nan ô, vệt sáng; 'clear' là ô trong suốt
function pjCanopy(c, cx, y0, R, H, col) {
  const clear = col === 'clear', fill = clear ? 'rgba(230,242,255,.5)' : col, rib = clear ? 'rgba(255,255,255,.85)' : shade(col, -.22);
  c.fillStyle = fill; c.beginPath(); c.moveTo(cx - R, y0);
  c.bezierCurveTo(cx - R, y0 - H * 1.25, cx + R, y0 - H * 1.25, cx + R, y0);
  for (let k = 3; k >= 0; k--) { const xa = cx - R + k * R / 2; c.quadraticCurveTo(xa + R / 4, y0 - 4, xa, y0); }
  c.closePath(); c.fill();
  if (clear) { c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1; c.stroke(); }
  c.strokeStyle = rib; c.lineWidth = 1; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(cx, y0 - H * .94); c.lineTo(cx - R + k * R / 2, y0 - 1); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.28)'; ell(c, cx - R * .42, y0 - H * .55, R * .26, H * .2); c.fill();
  c.fillStyle = '#3a3a40'; circ(c, cx, y0 - H * .94 - 2, 1.6); c.fill();
}
// giọt nước
function pjDrop(c, x, y, s, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x, y - s * 1.6);
  c.quadraticCurveTo(x + s, y - s * .2, x + s, y + s * .3); c.arc(x, y + s * .3, s, 0, Math.PI); c.quadraticCurveTo(x - s, y - s * .2, x, y - s * 1.6); c.fill();
  c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, x - s * .35, y, s * .22, s * .4); c.fill();
}
// vòng gợn mưa rơi trên vũng nước
function pjRipples(c, x, y, rx, ry, t) {
  for (let k = 0; k < 7; k++) {
    const q = t * .8 + k / 7, p = q % 1, s = Math.floor(q) * 7.3 + k * 3.1;
    const px = x + Math.sin(s * 12.9898) * rx * .7, py = y + Math.cos(s * 78.233) * ry * .55, w = 2 + p * 13;
    c.strokeStyle = 'rgba(255,255,255,' + (.75 * (1 - p)).toFixed(3) + ')'; c.lineWidth = 1.2; ell(c, px, py, w, w * .34); c.stroke();
  }
}
// nước mưa nhỏ giọt từ mép mái hiên xuống đất
function pjDrips(c, x0, x1, y0, y1, t) {
  const n = Math.round((x1 - x0) / 22);
  for (let k = 0; k < n; k++) {
    const p = (t * 1.3 + k * .37) % 1, x = x0 + (k + .5) * (x1 - x0) / n;
    c.fillStyle = 'rgba(210,230,248,.8)'; circ(c, x, y0 + 1.5, 1.6); c.fill();
    ell(c, x, y0 + p * (y1 - y0), 1.4, 3.4); c.fill();
    if (p > .82) { const q = (p - .82) / .18; c.strokeStyle = 'rgba(225,238,250,' + (.8 * (1 - q)).toFixed(3) + ')'; c.lineWidth = 1; ell(c, x, y1 + 2, 2 + q * 8, .8 + q * 2.4); c.stroke(); }
  }
}
// máy in đang chạy: ba trục mực quay, tờ giấy in trượt ra khay
function pjPress(c, x, y, t) {
  for (let k = 0; k < 3; k++) {
    const rx = x + k * 22; c.fillStyle = '#8a95a3'; circ(c, rx, y, 9); c.fill(); c.fillStyle = '#5a6470'; circ(c, rx, y, 3); c.fill();
    const a = t * 4 * (k % 2 ? -1 : 1); c.strokeStyle = ['#2bb5e0', '#e0408a', '#ffd24a'][k]; c.lineWidth = 2.4; c.beginPath(); c.arc(rx, y, 6.6, a, a + 1.8); c.stroke();
  }
  const p = (t * .45) % 1, sx = x + 56 + p * 26, sy = y + 4 + p * 34;
  c.globalAlpha = p > .85 ? (1 - p) / .15 : 1;
  c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(sx - 11, sy); c.lineTo(sx + 9, sy); c.lineTo(sx + 13, sy + 5); c.lineTo(sx - 7, sy + 5); c.closePath(); c.fill();
  c.fillStyle = '#e0408a'; c.fillRect(sx - 6, sy + 1.4, 6, 1.6); c.fillStyle = '#2bb5e0'; c.fillRect(sx + 1, sy + 1.4, 6, 1.6);
  c.globalAlpha = 1;
}
// gáy sách nhiều màu xếp trên kệ
function pjSpines(c, x0, y, w, h, seed) {
  const cols = ['#e5484d', '#ffd24a', '#3f8ee0', '#2bb35a', '#f4efe4', '#b38cf0', '#ff9ac1', '#8a6242', '#5a6470'];
  let x = x0, k = 0;
  while (x < x0 + w - 3) { const bw = 3 + ((seed + k * 7) % 4), bh = h * (.68 + ((seed * 3 + k * 5) % 5) * .08); c.fillStyle = cols[(seed + k * 4) % cols.length]; c.fillRect(x, y - bh, Math.min(bw, x0 + w - x), bh); x += bw + .6; k++; }
}
// cây lá rậm ướt mưa
function pjCanopyTree(c) {
  c.fillStyle = 'rgba(30,40,50,.22)'; ell(c, 0, 2, 34, 7); c.fill();
  c.fillStyle = '#4a3a2c'; c.fillRect(-6, -64, 12, 64); c.fillStyle = '#5e4a38'; c.fillRect(-6, -64, 4, 64);
  c.strokeStyle = '#4a3a2c'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -56); c.lineTo(-18, -84); c.moveTo(0, -60); c.lineTo(16, -90); c.stroke();
  for (const [x, y, r, col] of [[-26, -96, 26, '#2f5a3a'], [24, -100, 26, '#2f5a3a'], [0, -120, 30, '#3a6a44'], [-16, -110, 22, '#3f7a4a'], [18, -124, 20, '#4f8a52'], [-4, -136, 18, '#4f8a52']]) { c.fillStyle = col; circ(c, x, y, r); c.fill(); }
  c.fillStyle = 'rgba(200,225,240,.35)'; for (const [x, y] of [[-30, -104], [-8, -132], [20, -112], [6, -96], [-20, -86], [30, -92]]) { ell(c, x, y, 3, 1.6); c.fill(); }
}

Object.assign(ICONS, {
  // ── Xuất bản và biên tập ──
  pubhouse(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#b8b4ac'; c.fillRect(18, 34, 64, 72); c.fillStyle = '#8a6242'; c.fillRect(82, 50, 22, 56);
    c.strokeStyle = '#6b4a30'; c.lineWidth = 1.4; for (let x = 86; x < 104; x += 5) { c.beginPath(); c.moveTo(x, 52); c.lineTo(x, 104); c.stroke(); }
    c.fillStyle = '#6b6862'; c.fillRect(14, 30, 72, 6); c.fillRect(80, 46, 26, 5);
    c.fillStyle = '#7a96a6'; c.fillRect(24, 74, 52, 32); pjSpines(c, 26, 104, 48, 26, 3);
    c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.moveTo(24, 74); c.lineTo(40, 74); c.lineTo(24, 96); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(50, 66); c.quadraticCurveTo(40, 60, 30, 64); c.lineTo(30, 46); c.quadraticCurveTo(40, 42, 50, 48); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(50, 66); c.quadraticCurveTo(60, 60, 70, 64); c.lineTo(70, 46); c.quadraticCurveTo(60, 42, 50, 48); c.closePath(); c.fill();
    c.strokeStyle = '#8a8f96'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(50, 48); c.lineTo(50, 66); c.stroke();
  },
  pjeditor(c) {
    shadow(c, 44, 110);
    c.save(); c.translate(56, 58); c.rotate(-.08);
    c.fillStyle = '#ffffff'; rr(c, -34, -44, 68, 88, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.6; rr(c, -34, -44, 68, 88, 4); c.stroke();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(-24, -30 + k * 10); c.lineTo(k % 3 === 2 ? 4 : 24, -30 + k * 10); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 2.6; c.beginPath(); c.ellipse(-6, -20, 14, 6, 0, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(-24, 10); c.lineTo(10, 10); c.stroke();
    c.restore();
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; circ(c, 38, 92, 9); c.stroke(); circ(c, 62, 92, 9); c.stroke(); c.beginPath(); c.moveTo(47, 91); c.lineTo(53, 91); c.stroke();
    c.save(); c.translate(94, 62); c.rotate(.6); c.fillStyle = '#e5484d'; rr(c, -4, -34, 8, 50, 3); c.fill(); c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(-4, 16); c.lineTo(4, 16); c.lineTo(0, 26); c.closePath(); c.fill(); c.fillStyle = '#3a4250'; c.beginPath(); c.moveTo(-1.6, 22); c.lineTo(1.6, 22); c.lineTo(0, 26); c.closePath(); c.fill(); c.restore();
  },
  manuscript(c) {
    shadow(c, 44, 110);
    for (let k = 3; k >= 0; k--) { c.fillStyle = k ? '#ece6d8' : '#fffaf0'; c.save(); c.translate(58 + k * 3, 60 + k * 3); c.rotate((k - 1.5) * .04); rr(c, -32, -42, 64, 84, 3); c.fill(); c.restore(); }
    c.strokeStyle = '#5a6a80'; c.lineWidth = 2; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(34, 30 + k * 9); for (let x = 34; x < 82; x += 6) c.lineTo(x + 3, 30 + k * 9 + Math.sin(x * .7 + k) * 1.6); c.stroke(); }
    c.fillStyle = '#3a4250'; rr(c, 46, 12, 24, 10, 2); c.fill(); c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(50, 12); c.lineTo(50, 4); c.lineTo(66, 4); c.lineTo(66, 12); c.stroke();
  },
  proofread(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#ffffff'; rr(c, 16, 12, 64, 88, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.6; rr(c, 16, 12, 64, 88, 4); c.stroke();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(24, 24 + k * 10); c.lineTo(72, 24 + k * 10); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(26, 44); c.lineTo(54, 44); c.stroke(); c.beginPath(); c.moveTo(56, 60); c.lineTo(60, 52); c.lineTo(64, 60); c.stroke(); c.beginPath(); c.moveTo(66, 32); c.lineTo(78, 28); c.stroke();
    c.strokeStyle = '#5a3a24'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(92, 96); c.lineTo(106, 110); c.stroke();
    c.fillStyle = 'rgba(190,225,245,.6)'; circ(c, 80, 82, 18); c.fill(); c.strokeStyle = '#3a4250'; c.lineWidth = 4; circ(c, 80, 82, 18); c.stroke();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.beginPath(); c.moveTo(72, 82); c.lineTo(78, 88); c.lineTo(90, 74); c.stroke();
  },
  publishbook(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#2b6cb0'; rr(c, 30, 24, 56, 80, 4); c.fill(); c.fillStyle = '#1f5090'; c.fillRect(30, 24, 8, 80);
    c.fillStyle = '#f4efe4'; c.fillRect(86, 28, 5, 74);
    c.fillStyle = '#ffd24a'; rr(c, 44, 40, 34, 8, 2); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; rr(c, 46, 54, 30, 4, 2); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 61, 78, 10); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 61, 78, 6); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(70, 24); c.lineTo(78, 24); c.lineTo(78, 46); c.lineTo(74, 42); c.lineTo(70, 46); c.closePath(); c.fill();
    const star = (x, y, r) => { c.fillStyle = '#ffd24a'; c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? r * .35 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
    star(16, 32, 10); star(104, 18, 8); star(104, 70, 7);
  },
  pjreader(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#3f8ee0'; rr(c, 34, 66, 52, 42, 16); c.fill();
    c.fillStyle = '#f8d5bd'; circ(c, 60, 42, 20); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 40, 21, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 53, 46, 2); c.fill(); circ(c, 67, 46, 2); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 98); c.quadraticCurveTo(44, 90, 24, 94); c.lineTo(28, 68); c.quadraticCurveTo(46, 64, 60, 72); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(60, 98); c.quadraticCurveTo(76, 90, 96, 94); c.lineTo(92, 68); c.quadraticCurveTo(74, 64, 60, 72); c.closePath(); c.fill();
    c.strokeStyle = '#c9ced6'; c.lineWidth = 1.6; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(34, 76 + k * 6); c.lineTo(54, 78 + k * 6); c.moveTo(66, 78 + k * 6); c.lineTo(86, 76 + k * 6); c.stroke(); }
    c.fillStyle = '#e5484d'; c.fillRect(58.6, 72, 2.8, 26);
    c.fillStyle = '#f8d5bd'; circ(c, 26, 84, 6); c.fill(); circ(c, 94, 84, 6); c.fill();
  },
  bookcover(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#f4efe4'; rr(c, 30, 14, 60, 92, 4); c.fill(); c.fillStyle = '#d9d2c2'; c.fillRect(30, 14, 6, 92);
    c.fillStyle = '#7ac0e8'; c.fillRect(42, 24, 40, 46); c.fillStyle = '#ffd24a'; circ(c, 70, 36, 7); c.fill();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(42, 70); c.lineTo(56, 46); c.lineTo(65, 60); c.lineTo(71, 52); c.lineTo(82, 70); c.closePath(); c.fill();
    c.fillStyle = '#3a4250'; rr(c, 43, 78, 38, 7, 2); c.fill(); c.fillStyle = '#9aa7b5'; rr(c, 49, 90, 26, 4, 2); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 2; c.strokeRect(42, 24, 40, 46);
  },
  pjprint(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#ffffff'; c.fillRect(36, 12, 48, 32); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; c.strokeRect(36, 12, 48, 32);
    c.fillStyle = '#5a6470'; rr(c, 16, 38, 88, 42, 8); c.fill(); c.fillStyle = '#7a8692'; rr(c, 16, 38, 88, 12, 6); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 90, 62, 3.5); c.fill(); c.fillStyle = '#2b2f36'; c.fillRect(28, 70, 64, 6);
    c.fillStyle = '#ffffff'; c.fillRect(32, 74, 56, 32);
    const cols = ['#2bb5e0', '#e0408a', '#ffd24a', '#2b2b30']; for (let k = 0; k < 4; k++) { c.fillStyle = cols[k]; c.fillRect(38 + k * 12, 82, 10, 16); }
  },
  ebook(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#2b2f36'; rr(c, 28, 10, 64, 96, 8); c.fill(); c.fillStyle = '#eef0ea'; rr(c, 34, 18, 52, 74, 3); c.fill();
    c.strokeStyle = '#8a8f96'; c.lineWidth = 2.2; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(40, 28 + k * 9); c.lineTo(k === 6 ? 62 : 80, 28 + k * 9); c.stroke(); }
    c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(86, 80); c.lineTo(86, 92); c.lineTo(74, 92); c.closePath(); c.fill();
    c.fillStyle = '#5a6470'; circ(c, 60, 99, 3); c.fill();
  },
  // ── Bản quyền và đạo văn ──
  copyrightc(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#2b6cb0'; circ(c, 60, 56, 42); c.fill(); c.fillStyle = '#ffffff'; circ(c, 60, 56, 34); c.fill();
    c.strokeStyle = '#2b6cb0'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.arc(60, 56, 16, Math.PI * .28, Math.PI * 1.72); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(88, 84); c.lineTo(110, 84); c.lineTo(110, 112); c.lineTo(99, 104); c.lineTo(88, 112); c.closePath(); c.fill();
  },
  plagiarism(c) {
    shadow(c, 50, 110);
    const pic = (x, y, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = '#ffffff'; rr(c, -24, -30, 48, 60, 3); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, -24, -30, 48, 60, 3); c.stroke();
      c.fillStyle = '#ffb347'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? 7 : 16; c.lineTo(Math.cos(a) * q, -4 + Math.sin(a) * q); } c.closePath(); c.fill(); c.restore(); };
    pic(34, 60, -.08); pic(86, 64, .08);
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.beginPath(); c.moveTo(46, 24); c.quadraticCurveTo(60, 8, 72, 22); c.stroke(); c.fillStyle = '#3a4250'; c.beginPath(); c.moveTo(77, 18); c.lineTo(73, 29); c.lineTo(66, 21); c.closePath(); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(74, 80); c.lineTo(104, 108); c.moveTo(104, 80); c.lineTo(74, 108); c.stroke();
  },
  pjquote(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#ffffff'; rr(c, 14, 20, 92, 76, 10); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 2; rr(c, 14, 20, 92, 76, 10); c.stroke();
    const q = (x, y) => { c.fillStyle = '#2b6cb0'; circ(c, x, y, 8); c.fill(); c.beginPath(); c.moveTo(x + 7, y + 2); c.quadraticCurveTo(x + 5, y + 16, x - 6, y + 20); c.quadraticCurveTo(x + 2, y + 12, x - 2, y + 6); c.closePath(); c.fill(); };
    q(32, 36); q(52, 36);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(68, 32 + k * 10); c.lineTo(94, 32 + k * 10); c.stroke(); }
    c.beginPath(); c.moveTo(26, 70); c.lineTo(94, 70); c.moveTo(26, 82); c.lineTo(70, 82); c.stroke();
  },
  pjpermit(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; rr(c, 22, 12, 64, 88, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.6; rr(c, 22, 12, 64, 88, 4); c.stroke();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(30, 26 + k * 10); c.lineTo(78, 26 + k * 10); c.stroke(); }
    c.fillStyle = '#2bb35a'; circ(c, 82, 84, 22); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(72, 84); c.lineTo(80, 92); c.lineTo(94, 76); c.stroke();
  },
  infringe(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#c99a5a'; rr(c, 12, 22, 64, 56, 3); c.fill(); c.fillStyle = '#bfe3f7'; c.fillRect(20, 30, 48, 40);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(20, 70); c.lineTo(36, 46); c.lineTo(50, 60); c.lineTo(58, 52); c.lineTo(68, 70); c.closePath(); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 56, 40, 5); c.fill();
    c.fillStyle = '#3a4250'; rr(c, 98, 62, 22, 22, 4); c.fill();
    c.fillStyle = '#e8b996'; rr(c, 74, 60, 28, 24, 8); c.fill(); for (let k = 0; k < 4; k++) { rr(c, 64, 56 + k * 7, 16, 6, 3); c.fill(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; circ(c, 84, 74, 22); c.stroke(); c.beginPath(); c.moveTo(69, 59); c.lineTo(99, 89); c.stroke();
  },
  pjcreation(c) {
    shadow(c, 44, 110);
    c.strokeStyle = '#8a6242'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, 106); c.lineTo(54, 32); c.moveTo(82, 106); c.lineTo(66, 32); c.moveTo(61, 70); c.lineTo(61, 108); c.stroke();
    c.fillStyle = '#ffffff'; rr(c, 28, 30, 64, 50, 3); c.fill(); c.strokeStyle = '#d9d2c2'; c.lineWidth = 2; rr(c, 28, 30, 64, 50, 3); c.stroke();
    c.fillStyle = '#7ac0e8'; c.fillRect(60, 40, 24, 24); c.fillStyle = '#ff9ac1'; circ(c, 46, 50, 10); c.fill(); c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(36, 74); c.lineTo(50, 58); c.lineTo(64, 74); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 98, 22, 12); c.fill(); c.fillStyle = '#9aa7b5'; c.fillRect(93, 32, 10, 8);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; for (let k = 0; k < 5; k++) { const a = Math.PI * (1.05 + k * .225); c.beginPath(); c.moveTo(98 + Math.cos(a) * 16, 22 + Math.sin(a) * 16); c.lineTo(98 + Math.cos(a) * 21, 22 + Math.sin(a) * 21); c.stroke(); }
  },
  piracy(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#3a4250'; rr(c, 14, 14, 92, 66, 6); c.fill(); c.fillStyle = '#1f2a3a'; c.fillRect(20, 20, 80, 54);
    c.fillStyle = '#5a6470'; c.fillRect(52, 80, 16, 12); c.fillRect(38, 92, 44, 6);
    c.strokeStyle = '#f4efe4'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(36, 30); c.lineTo(84, 66); c.moveTo(84, 30); c.lineTo(36, 66); c.stroke();
    c.fillStyle = '#f4efe4'; circ(c, 60, 42, 14); c.fill(); rr(c, 51, 48, 18, 12, 3); c.fill();
    c.fillStyle = '#1f2a3a'; circ(c, 54, 42, 4); c.fill(); circ(c, 66, 42, 4); c.fill(); c.fillRect(58, 49, 4, 3); for (const x of [54, 58, 62, 66]) c.fillRect(x - .7, 55, 1.4, 5);
    c.fillStyle = '#e5484d'; rr(c, 84, 84, 26, 26, 5); c.fill(); c.fillStyle = '#ffffff'; rr(c, 89, 89, 11, 11, 2); c.fill(); rr(c, 94, 94, 11, 11, 2); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 1.4; rr(c, 94, 94, 11, 11, 2); c.stroke();
  },
  pjoriginal(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#2bb35a'; rr(c, 8, 30, 40, 56, 3); c.fill(); c.fillStyle = '#1f8a44'; c.fillRect(8, 30, 6, 56); c.fillStyle = '#ffffff'; rr(c, 20, 42, 22, 6, 2); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 30, 66, 7); c.fill();
    c.fillStyle = '#3a4250'; c.fillRect(52, 55, 12, 6); c.beginPath(); c.moveTo(62, 48); c.lineTo(72, 58); c.lineTo(62, 68); c.closePath(); c.fill();
    c.fillStyle = '#2b2f36'; rr(c, 76, 52, 38, 34, 3); c.fill();
    c.save(); c.translate(76, 50); c.rotate(-.3); c.fillStyle = '#2b2f36'; c.fillRect(0, -10, 38, 10); c.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(3 + k * 9.5, -10); c.lineTo(8 + k * 9.5, -10); c.lineTo(5 + k * 9.5, 0); c.lineTo(0 + k * 9.5, 0); c.closePath(); c.fill(); } c.restore();
    c.fillStyle = '#ffffff'; c.fillRect(82, 64, 26, 3); c.fillRect(82, 74, 18, 3);
  },
  fairpay(c) {
    shadow(c, 46, 110);
    c.save(); c.translate(40, 62); c.rotate(-.15); c.fillStyle = '#7ac07a'; rr(c, -30, -18, 60, 36, 4); c.fill(); c.fillStyle = '#5aa85a'; rr(c, -24, -12, 48, 24, 3); c.fill(); c.fillStyle = '#9ad89a'; circ(c, 0, 0, 9); c.fill(); c.restore();
    for (let k = 0; k < 5; k++) { c.fillStyle = '#d9a030'; ell(c, 84, 100 - k * 9, 20, 7); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 84, 97 - k * 9, 20, 7); c.fill(); }
    c.fillStyle = '#e8b030'; ell(c, 84, 61, 12, 4); c.fill();
    const hx = 96, hy = 26; c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(hx, hy + 12); c.bezierCurveTo(hx - 16, hy, hx - 8, hy - 12, hx, hy - 4); c.bezierCurveTo(hx + 8, hy - 12, hx + 16, hy, hx, hy + 12); c.fill();
  },
  // ── Mùa mưa và đời sống ──
  monsoon(c) {
    c.fillStyle = '#6b7685'; ell(c, 60, 40, 40, 18); c.fill(); circ(c, 44, 32, 18); c.fill(); circ(c, 70, 26, 22); c.fill(); c.fillStyle = '#8a95a3'; ell(c, 60, 24, 14, 8); c.fill();
    c.strokeStyle = '#4fa8e0'; c.lineWidth = 3.4; c.lineCap = 'round'; for (let k = 0; k < 9; k++) { const x = 30 + k * 8, y = 64 + (k % 3) * 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5, y + 13); c.stroke(); c.beginPath(); c.moveTo(x - 7, y + 22); c.lineTo(x - 11, y + 32); c.stroke(); }
  },
  humidity(c) {
    shadow(c, 44, 110);
    pjDrop(c, 26, 40, 12, '#7ac0e8'); pjDrop(c, 48, 20, 8, '#9fd4f0'); pjDrop(c, 22, 82, 9, '#9fd4f0');
    c.fillStyle = '#ffffff'; circ(c, 78, 68, 30); c.fill(); c.strokeStyle = '#5a6470'; c.lineWidth = 5; circ(c, 78, 68, 30); c.stroke();
    c.lineWidth = 6; c.lineCap = 'butt';
    c.strokeStyle = '#2bb35a'; c.beginPath(); c.arc(78, 68, 21, Math.PI * .8, Math.PI * 1.4); c.stroke();
    c.strokeStyle = '#ffd24a'; c.beginPath(); c.arc(78, 68, 21, Math.PI * 1.4, Math.PI * 1.8); c.stroke();
    c.strokeStyle = '#e5484d'; c.beginPath(); c.arc(78, 68, 21, Math.PI * 1.8, Math.PI * 2.2); c.stroke();
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(78, 68); c.lineTo(78 + Math.cos(Math.PI * 2.02) * 18, 68 + Math.sin(Math.PI * 2.02) * 18); c.stroke(); c.fillStyle = '#3a4250'; circ(c, 78, 68, 4); c.fill();
  },
  pjmold(c) {
    c.fillStyle = '#e8e2d4'; c.fillRect(10, 10, 100, 100); c.fillStyle = '#d4ccba'; c.beginPath(); c.moveTo(10, 10); c.lineTo(40, 30); c.lineTo(40, 110); c.lineTo(10, 110); c.closePath(); c.fill();
    c.strokeStyle = '#c4baa6'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 30); c.lineTo(110, 30); c.stroke();
    for (const [x, y, r] of [[46, 38, 10], [60, 44, 6], [48, 56, 8], [70, 36, 5], [34, 46, 6], [28, 62, 7], [62, 60, 4], [78, 46, 4], [42, 72, 5], [30, 80, 4], [86, 38, 3]]) {
      c.fillStyle = 'rgba(90,110,80,.45)'; circ(c, x, y, r + 3); c.fill(); c.fillStyle = '#3f4a3a'; circ(c, x, y, r); c.fill();
      c.fillStyle = '#2b3428'; circ(c, x + r * .3, y - r * .2, r * .45); c.fill();
    }
  },
  dehumid(c) {
    shadow(c, 36, 110);
    c.fillStyle = '#f4f6f8'; rr(c, 30, 14, 60, 92, 10); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 2; rr(c, 30, 14, 60, 92, 10); c.stroke();
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 5; k++) { rr(c, 38, 22 + k * 6, 44, 3, 1.5); c.fill(); }
    c.fillStyle = '#3a4250'; rr(c, 44, 56, 32, 10, 3); c.fill(); c.fillStyle = '#5ad4a0'; c.fillRect(48, 59, 12, 4);
    c.fillStyle = '#dbeaf2'; rr(c, 38, 72, 44, 28, 5); c.fill(); c.fillStyle = '#7ac0e8'; rr(c, 38, 86, 44, 14, 5); c.fill();
    pjDrop(c, 102, 30, 7, '#7ac0e8'); pjDrop(c, 16, 50, 5, '#9fd4f0');
  },
  pjdamp(c) {
    shadow(c, 44, 106);
    c.fillStyle = '#e8c27a'; c.beginPath(); c.moveTo(14, 76); c.quadraticCurveTo(60, 34, 106, 76); c.lineTo(98, 94); c.quadraticCurveTo(60, 58, 22, 94); c.closePath(); c.fill();
    c.fillStyle = '#c99a4a'; for (const [x, y] of [[34, 68], [52, 60], [72, 60], [90, 70], [44, 76], [62, 70], [80, 78]]) { circ(c, x, y, 2.4); c.fill(); }
    c.fillStyle = 'rgba(140,170,200,.35)'; c.beginPath(); c.moveTo(14, 76); c.quadraticCurveTo(60, 34, 106, 76); c.lineTo(102, 82); c.quadraticCurveTo(60, 44, 18, 82); c.closePath(); c.fill();
    pjDrop(c, 38, 26, 6, '#7ac0e8'); pjDrop(c, 66, 16, 7, '#7ac0e8'); pjDrop(c, 94, 32, 5, '#9fd4f0');
  },
  pjdownpour(c) {
    c.fillStyle = '#3f4a58'; ell(c, 60, 34, 48, 20); c.fill(); circ(c, 40, 26, 20); c.fill(); circ(c, 72, 20, 24); c.fill();
    c.strokeStyle = '#2f7ac0'; c.lineWidth = 5; c.lineCap = 'round'; for (let k = 0; k < 7; k++) { if (k === 3) continue; const x = 20 + k * 14; c.beginPath(); c.moveTo(x, 58); c.lineTo(x - 8, 110); c.stroke(); }
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(64, 40); c.lineTo(50, 68); c.lineTo(60, 68); c.lineTo(52, 94); c.lineTo(76, 58); c.lineTo(65, 58); c.lineTo(74, 40); c.closePath(); c.fill();
  },
  pjflood(c) {
    c.fillStyle = '#c9382e'; c.beginPath(); c.moveTo(36, 48); c.lineTo(46, 28); c.lineTo(76, 28); c.lineTo(86, 48); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 22, 44, 76, 30, 8); c.fill();
    c.fillStyle = '#bfe3f7'; c.beginPath(); c.moveTo(42, 44); c.lineTo(50, 32); c.lineTo(59, 32); c.lineTo(59, 44); c.closePath(); c.fill(); c.beginPath(); c.moveTo(63, 44); c.lineTo(63, 32); c.lineTo(72, 32); c.lineTo(80, 44); c.closePath(); c.fill();
    const wv = c.createLinearGradient(0, 58, 0, 120); wv.addColorStop(0, '#6aaed6'); wv.addColorStop(1, '#3f7aa8'); c.fillStyle = wv;
    c.beginPath(); c.moveTo(0, 64); for (let x = 0; x < 120; x += 10) c.quadraticCurveTo(x + 5, (x / 10) % 2 ? 58 : 70, x + 10, 64); c.lineTo(120, 120); c.lineTo(0, 120); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2.4; for (const [x, y] of [[16, 80], [68, 90], [38, 102], [94, 78]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 5, x + 16, y); c.stroke(); }
  },
  pjwet(c) {
    c.strokeStyle = '#8a8f96'; c.lineWidth = 2; c.beginPath(); c.moveTo(4, 14); c.lineTo(116, 14); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(42, 16); c.lineTo(18, 30); c.lineTo(26, 46); c.lineTo(36, 42); c.lineTo(36, 92); c.lineTo(84, 92); c.lineTo(84, 42); c.lineTo(94, 46); c.lineTo(102, 30); c.lineTo(78, 16); c.quadraticCurveTo(60, 28, 42, 16); c.fill();
    c.fillStyle = '#2f6eb8'; c.beginPath(); c.moveTo(36, 66); c.quadraticCurveTo(60, 78, 84, 62); c.lineTo(84, 92); c.lineTo(36, 92); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(40, 8, 6, 14); c.fillRect(74, 8, 6, 14);
    pjDrop(c, 44, 104, 4, '#7ac0e8'); pjDrop(c, 62, 110, 5, '#7ac0e8'); pjDrop(c, 78, 102, 4, '#9fd4f0');
  },
  ventilate(c) {
    c.fillStyle = '#e8e2d4'; c.fillRect(10, 14, 70, 92); c.fillStyle = '#bfe3f7'; c.fillRect(18, 22, 54, 76);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(72, 22); c.lineTo(92, 30); c.lineTo(92, 104); c.lineTo(72, 98); c.closePath(); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = '#4fa8e0'; c.lineWidth = 4; c.lineCap = 'round';
    for (let k = 0; k < 3; k++) { const y = 42 + k * 20; c.beginPath(); c.moveTo(24, y); c.quadraticCurveTo(64, y - 12, 102, y); c.stroke(); }
    c.beginPath(); c.arc(104, 48, 7, Math.PI * 1.3, Math.PI * .75); c.stroke();
  },
  // ── Học tập suốt đời ──
  lifelongedu(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#ffd24a'; rr(c, 12, 88, 24, 20, 8); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, 42, 84, 36, 24, 10); c.fill(); c.fillStyle = '#8a6a4a'; rr(c, 80, 86, 32, 22, 10); c.fill();
    const face = (x, y, r, hair) => { c.fillStyle = '#f2c9a8'; circ(c, x, y, r); c.fill(); c.fillStyle = hair; c.beginPath(); c.arc(x, y - r * .1, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); c.fill(); c.fillStyle = '#2b2020'; circ(c, x - r * .35, y + r * .1, r * .1); c.fill(); circ(c, x + r * .35, y + r * .1, r * .1); c.fill(); c.strokeStyle = '#c9382e'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y + r * .3, r * .3, .2, Math.PI - .2); c.stroke(); };
    face(24, 76, 12, '#2b2020'); face(60, 68, 16, '#4a2e24'); face(96, 72, 15, '#dcd6ce');
    c.fillStyle = '#2b2f36'; c.beginPath(); c.moveTo(60, 14); c.lineTo(96, 28); c.lineTo(60, 42); c.lineTo(24, 28); c.closePath(); c.fill(); rr(c, 46, 32, 28, 10, 3); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 28); c.lineTo(88, 34); c.lineTo(88, 46); c.stroke(); c.fillStyle = '#ffd24a'; circ(c, 88, 48, 3); c.fill();
  },
  latebloomer(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#3f8ee0'; rr(c, 28, 80, 64, 30, 14); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(52, 80); c.lineTo(60, 92); c.lineTo(68, 80); c.closePath(); c.fill();
    c.fillStyle = '#e2b08c'; circ(c, 60, 58, 24); c.fill();
    c.fillStyle = '#e8e4dc'; ell(c, 37, 56, 7, 10); c.fill(); ell(c, 83, 56, 7, 10); c.fill();
    c.strokeStyle = 'rgba(150,100,70,.55)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(50, 44); c.lineTo(70, 44); c.moveTo(52, 48); c.lineTo(68, 48); c.stroke();
    c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; circ(c, 51, 58, 6); c.stroke(); circ(c, 69, 58, 6); c.stroke(); c.beginPath(); c.moveTo(57, 58); c.lineTo(63, 58); c.stroke();
    c.fillStyle = '#2b2020'; circ(c, 51, 58, 1.8); c.fill(); circ(c, 69, 58, 1.8); c.fill();
    c.strokeStyle = '#a06a4a'; c.lineWidth = 2; c.beginPath(); c.arc(60, 66, 7, .3, Math.PI - .3); c.stroke();
    c.fillStyle = '#2b2f36'; c.beginPath(); c.moveTo(60, 12); c.lineTo(98, 28); c.lineTo(60, 42); c.lineTo(22, 28); c.closePath(); c.fill(); rr(c, 44, 30, 32, 10, 3); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 27); c.lineTo(92, 32); c.lineTo(92, 46); c.stroke(); c.fillStyle = '#ffd24a'; circ(c, 92, 48, 3); c.fill();
  },
  pjlearning(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 104); c.quadraticCurveTo(36, 94, 10, 100); c.lineTo(14, 70); c.quadraticCurveTo(38, 64, 60, 74); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(60, 104); c.quadraticCurveTo(84, 94, 110, 100); c.lineTo(106, 70); c.quadraticCurveTo(82, 64, 60, 74); c.closePath(); c.fill();
    c.strokeStyle = '#c9ced6'; c.lineWidth = 1.8; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(20, 78 + k * 7); c.lineTo(52, 81 + k * 7); c.moveTo(68, 81 + k * 7); c.lineTo(100, 78 + k * 7); c.stroke(); }
    c.strokeStyle = '#3f9a45'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 74); c.quadraticCurveTo(58, 54, 60, 34); c.stroke();
    c.fillStyle = '#5ab84f'; c.beginPath(); c.moveTo(60, 50); c.quadraticCurveTo(34, 50, 30, 28); c.quadraticCurveTo(54, 28, 60, 50); c.fill();
    c.fillStyle = '#8fd45a'; c.beginPath(); c.moveTo(60, 40); c.quadraticCurveTo(88, 38, 92, 14); c.quadraticCurveTo(66, 16, 60, 40); c.fill();
    c.fillStyle = '#ffd24a'; for (const [x, y] of [[22, 52], [98, 46], [82, 60]]) { circ(c, x, y, 2.6); c.fill(); }
  },
  qualexam(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; rr(c, 16, 12, 70, 94, 4); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 2; rr(c, 16, 12, 70, 94, 4); c.stroke();
    c.fillStyle = '#e5484d'; c.fillRect(16, 12, 70, 12);
    for (let r0 = 0; r0 < 6; r0++) for (let k = 0; k < 4; k++) { const x = 30 + k * 14, y = 36 + r0 * 11; c.strokeStyle = '#e5a0a0'; c.lineWidth = 1.2; ell(c, x, y, 4, 3); c.stroke(); if (k === (r0 * 7 + 1) % 4) { c.fillStyle = '#2b2f36'; ell(c, x, y, 4, 3); c.fill(); } }
    c.save(); c.translate(96, 72); c.rotate(.5); c.fillStyle = '#ffd24a'; c.fillRect(-4, -34, 8, 44); c.fillStyle = '#ff9ac1'; c.fillRect(-4, -42, 8, 8); c.fillStyle = '#9aa7b5'; c.fillRect(-4, -36, 8, 3);
    c.fillStyle = '#f4c9a0'; c.beginPath(); c.moveTo(-4, 10); c.lineTo(4, 10); c.lineTo(0, 20); c.closePath(); c.fill(); c.fillStyle = '#3a4250'; c.beginPath(); c.moveTo(-1.6, 16); c.lineTo(1.6, 16); c.lineTo(0, 20); c.closePath(); c.fill(); c.restore();
  },
  literacy(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#ffffff'; rr(c, 34, 50, 74, 56, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.6; rr(c, 34, 50, 74, 56, 4); c.stroke();
    c.strokeStyle = '#bfe3f7'; c.lineWidth = 1.4; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(40, 62 + k * 11); c.lineTo(102, 62 + k * 11); c.stroke(); }
    c.strokeStyle = '#3a4250'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(42, 70); for (let x = 42; x < 92; x += 3) c.lineTo(x, 70 - Math.abs(Math.sin(x * .35)) * 6); c.stroke();
    c.beginPath(); c.moveTo(42, 81); for (let x = 42; x < 70; x += 3) c.lineTo(x, 81 - Math.abs(Math.sin(x * .4 + 1)) * 6); c.stroke();
    c.save(); c.translate(98, 72); c.rotate(.7); c.fillStyle = '#ffd24a'; c.fillRect(-3, -30, 6, 30); c.fillStyle = '#f4c9a0'; c.beginPath(); c.moveTo(-3, 0); c.lineTo(3, 0); c.lineTo(0, 8); c.closePath(); c.fill(); c.restore();
    c.fillStyle = '#8a6a9a'; rr(c, 10, 58, 30, 34, 12); c.fill();
    c.fillStyle = '#e2b08c'; circ(c, 26, 40, 16); c.fill(); c.fillStyle = '#e8e4dc'; c.beginPath(); c.arc(26, 38, 17, Math.PI * 1.02, Math.PI * 1.98); c.fill(); circ(c, 26, 18, 7); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 21, 42, 1.8); c.fill(); circ(c, 31, 42, 1.8); c.fill(); c.strokeStyle = '#a06a4a'; c.lineWidth = 1.6; c.beginPath(); c.arc(26, 46, 5, .3, Math.PI - .3); c.stroke();
  },
  pjenroll(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#8a6242'; rr(c, 24, 14, 72, 94, 6); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(30, 24, 60, 78);
    c.fillStyle = '#9aa7b5'; rr(c, 46, 8, 28, 14, 4); c.fill();
    for (let k = 0; k < 4; k++) { const y = 34 + k * 16; c.strokeStyle = '#5a6470'; c.lineWidth = 2; c.strokeRect(36, y, 10, 10); c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; c.beginPath(); c.moveTo(52, y + 5); c.lineTo(84, y + 5); c.stroke(); if (k < 2) { c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(37, y + 5); c.lineTo(41, y + 9); c.lineTo(48, y - 2); c.stroke(); } }
  },
  talentshare(c) {
    shadow(c, 46, 110);
    const hx = 60, hy = 46; c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(hx, hy + 30); c.bezierCurveTo(hx - 40, hy, hx - 20, hy - 30, hx, hy - 10); c.bezierCurveTo(hx + 20, hy - 30, hx + 40, hy, hx, hy + 30); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? 5 : 12; c.lineTo(hx + Math.cos(a) * q, hy + 2 + Math.sin(a) * q); } c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(0, 84, 16, 18); c.fillRect(104, 84, 16, 18);
    c.fillStyle = '#f2c9a8'; ell(c, 36, 90, 24, 12); c.fill(); ell(c, 84, 90, 24, 12); c.fill();
    c.strokeStyle = '#d9a888'; c.lineWidth = 1.6; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(40 + k * 6, 82); c.lineTo(44 + k * 6, 92); c.moveTo(80 - k * 6, 82); c.lineTo(76 - k * 6, 92); c.stroke(); }
  },
  pjretire(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#ffffff'; rr(c, 10, 14, 62, 60, 4); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(10, 14, 62, 14); c.fillStyle = '#3a4250'; for (const x of [22, 60]) c.fillRect(x - 2, 8, 4, 12);
    c.fillStyle = '#c9ced6'; for (let r0 = 0; r0 < 3; r0++) for (let k = 0; k < 4; k++) { rr(c, 16 + k * 13.5, 34 + r0 * 12, 9, 8, 1.4); c.fill(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 2.6; circ(c, 47.5, 50, 7); c.stroke();
    c.fillStyle = '#7a4a2a'; rr(c, 54, 66, 58, 40, 6); c.fill(); c.fillStyle = '#5a3a24'; c.fillRect(54, 82, 58, 4); c.strokeStyle = '#5a3a24'; c.lineWidth = 4; rr(c, 72, 58, 22, 12, 4); c.stroke(); c.fillStyle = '#d6a650'; c.fillRect(80, 80, 6, 8);
    c.fillStyle = '#ffb347'; c.beginPath(); c.arc(100, 40, 14, Math.PI, 0); c.fill(); c.strokeStyle = '#ffb347'; c.lineWidth = 2.4; for (let k = 0; k < 4; k++) { const a = Math.PI * (1.15 + k * .23); c.beginPath(); c.moveTo(100 + Math.cos(a) * 18, 40 + Math.sin(a) * 18); c.lineTo(100 + Math.cos(a) * 23, 40 + Math.sin(a) * 23); c.stroke(); }
  },
  selfstudy(c) {
    shadow(c, 50, 112);
    c.fillStyle = '#b8865a'; c.fillRect(6, 98, 108, 8); c.fillStyle = '#8a6242'; c.fillRect(6, 104, 108, 4);
    c.fillStyle = 'rgba(255,230,140,.45)'; c.beginPath(); c.moveTo(60, 44); c.lineTo(78, 44); c.lineTo(106, 96); c.lineTo(40, 96); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(74, 98); c.quadraticCurveTo(62, 92, 48, 95); c.lineTo(50, 80); c.quadraticCurveTo(62, 77, 74, 82); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(74, 98); c.quadraticCurveTo(86, 92, 100, 95); c.lineTo(98, 80); c.quadraticCurveTo(86, 77, 74, 82); c.closePath(); c.fill();
    c.fillStyle = '#3a4250'; ell(c, 22, 96, 14, 4); c.fill(); c.strokeStyle = '#3a4250'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(22, 94); c.lineTo(32, 58); c.lineTo(58, 38); c.stroke();
    c.fillStyle = '#2bb35a'; c.save(); c.translate(68, 40); c.rotate(.45); c.beginPath(); c.moveTo(-10, -8); c.lineTo(10, -8); c.lineTo(18, 10); c.lineTo(-18, 10); c.closePath(); c.fill(); c.fillStyle = '#ffe38a'; ell(c, 0, 10, 16, 3); c.fill(); c.restore();
    c.fillStyle = '#ffd24a'; c.save(); c.translate(36, 92); c.rotate(-.2); c.fillRect(-12, -2, 24, 4); c.restore();
  }
});

Object.assign(ART, {
  pjTree(c) { pjCanopyTree(c); },
  // bia đá thép gỉ ở lối vào, khắc 출판도시
  pjCityMon(c) {
    c.fillStyle = 'rgba(30,40,50,.22)'; ell(c, 0, 3, 56, 7); c.fill();
    c.fillStyle = '#8a8f96'; rr(c, -52, -10, 104, 10, 2); c.fill(); c.fillStyle = '#a4a9b0'; c.fillRect(-52, -10, 104, 3);
    c.fillStyle = '#9a5236'; rr(c, -46, -72, 92, 62, 3); c.fill();
    c.fillStyle = '#7e3e26'; for (const x of [-38, -20, 8, 30]) c.fillRect(x, -70, 2.4, 58);
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-46, -72, 92, 4);
    koSign(c, 0, -44, 78, 22, '#6e3420', '#f4e6d0', '출판도시', 14);
    c.fillStyle = '#f4e6d0'; c.beginPath(); c.moveTo(0, -18); c.quadraticCurveTo(-8, -21, -16, -19); c.lineTo(-16, -27); c.quadraticCurveTo(-8, -29, 0, -26); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0, -18); c.quadraticCurveTo(8, -21, 16, -19); c.lineTo(16, -27); c.quadraticCurveTo(8, -29, 0, -26); c.closePath(); c.fill();
  },
  // nhà xuất bản: khối bê tông trần, tháp gỗ lam, tầng trệt kính đầy kệ sách sáng đèn ấm, biểu tượng sách mở
  pjPubHouse(c) {
    c.fillStyle = 'rgba(30,40,50,.22)'; ell(c, 0, 4, 134, 10); c.fill();
    c.fillStyle = '#b8b4ac'; c.fillRect(-124, -168, 164, 168);
    c.fillStyle = 'rgba(80,80,80,.08)'; for (let x = -118; x < 36; x += 26) c.fillRect(x, -168, 2, 168);
    c.fillStyle = 'rgba(60,60,70,.12)'; for (const x of [-100, -64, -20, 16]) c.fillRect(x, -164, 3, 40 + (x & 15));
    c.fillStyle = '#8a6242'; c.fillRect(40, -140, 84, 140); c.fillStyle = '#6b4a30'; for (let x = 44; x < 124; x += 7) c.fillRect(x, -138, 2.4, 136);
    c.fillStyle = '#6b6862'; c.fillRect(-128, -174, 172, 8); c.fillRect(36, -146, 92, 8);
    c.fillStyle = '#7a96a6'; c.fillRect(-112, -156, 140, 30); c.fillStyle = '#5a6a76'; for (const x of [-77, -42, -7]) c.fillRect(x, -156, 3, 30);
    c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-112, -156, 140, 5);
    c.fillStyle = '#5f7a8a'; c.fillRect(-114, -96, 144, 96);
    c.fillStyle = 'rgba(255,214,150,.4)'; c.fillRect(-114, -96, 144, 96);
    c.fillStyle = '#8a6242'; for (let r0 = 0; r0 < 3; r0++) c.fillRect(-110, -64 + r0 * 28, 98, 3);
    for (let r0 = 0; r0 < 3; r0++) pjSpines(c, -108, -64 + r0 * 28, 94, 22, r0 * 5 + 1);
    c.fillStyle = '#3a4a56'; c.fillRect(-6, -86, 32, 86); c.fillStyle = 'rgba(255,214,150,.45)'; c.fillRect(-2, -82, 24, 82);
    c.strokeStyle = '#4a5562'; c.lineWidth = 3; c.strokeRect(-114, -96, 144, 96);
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(-114, -96); c.lineTo(-84, -96); c.lineTo(-114, -50); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-60, -96); c.lineTo(-44, -96); c.lineTo(-100, 0); c.lineTo(-114, 0); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-42, -102); c.quadraticCurveTo(-54, -108, -66, -104); c.lineTo(-66, -120); c.quadraticCurveTo(-54, -124, -42, -118); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-42, -102); c.quadraticCurveTo(-30, -108, -18, -104); c.lineTo(-18, -120); c.quadraticCurveTo(-30, -124, -42, -118); c.closePath(); c.fill();
    c.fillStyle = 'rgba(80,140,80,.9)'; for (const x of [60, 108]) { ell(c, x, -6, 12, 8); c.fill(); }
  },
  // hiệu sách cũ: tường gạch, mái hiên sọc xanh, tủ kính chất sách cũ, hai xe sách phủ ni lông ngoài cửa, biển 헌책방
  pjUsedBooks(c) {
    c.fillStyle = 'rgba(30,40,50,.22)'; ell(c, 0, 4, 112, 10); c.fill();
    c.fillStyle = '#a8583e'; c.fillRect(-104, -150, 208, 150);
    c.strokeStyle = 'rgba(255,220,200,.22)'; c.lineWidth = 1; for (let y = -144; y < 0; y += 8) { c.beginPath(); c.moveTo(-104, y); c.lineTo(104, y); c.stroke(); }
    c.fillStyle = '#d8dee4'; for (const x of [-70, 30]) { c.fillRect(x, -142, 40, 22); c.fillStyle = '#5a3a24'; c.fillRect(x - 2, -120, 44, 3); c.fillStyle = '#d8dee4'; }
    c.fillStyle = '#5a3a24'; c.fillRect(-94, -96, 188, 96);
    c.fillStyle = '#e8c98a'; c.fillRect(-86, -88, 112, 82); c.fillStyle = 'rgba(255,210,140,.35)'; c.fillRect(-86, -88, 112, 82);
    c.fillStyle = '#7a5236'; for (let r0 = 0; r0 < 3; r0++) c.fillRect(-86, -62 + r0 * 26, 112, 3);
    const old = ['#8a6242', '#b8a07a', '#6b4a30', '#a8583e', '#d9c9a0', '#5a6a4a'];
    for (let r0 = 0; r0 < 3; r0++) { let x = -84; for (let k = 0; x < 22; k++) { const w = 4 + ((k * 3 + r0) % 3), h = 14 + ((k * 5 + r0 * 3) % 7); c.fillStyle = old[(k + r0 * 2) % old.length]; c.fillRect(x, -62 + r0 * 26 - h, w, h); x += w + .8; } }
    c.fillStyle = '#3a2a1e'; c.fillRect(38, -86, 46, 86); c.fillStyle = 'rgba(255,210,140,.3)'; c.fillRect(42, -82, 38, 78); c.fillStyle = '#d6a650'; circ(c, 76, -42, 2.4); c.fill();
    stripes(c, -112, -110, 224, 16, '#2f6a4a', '#e8e0cc', 12);
    c.fillStyle = 'rgba(200,225,245,.8)'; for (let x = -106; x < 110; x += 19) { ell(c, x, -92 + ((x * 7) & 3), 1.4, 2.6); c.fill(); }
    koSign(c, 0, -130, 96, 22, '#2f4a3a', '#f4e6c8', '헌책방', 15);
    for (const x0 of [-72, 44]) {
      c.fillStyle = '#7a5236'; c.fillRect(x0 - 26, -20, 52, 14); c.fillStyle = '#5a3a24'; c.fillRect(x0 - 24, -6, 4, 6); c.fillRect(x0 + 20, -6, 4, 6);
      for (let k = 0; k < 9; k++) { c.fillStyle = old[(k * 5 + (x0 > 0 ? 1 : 0)) % old.length]; c.fillRect(x0 - 24 + k * 5.4, -32 + (k % 3) * 2, 4.6, 12 - (k % 3) * 2); }
      c.fillStyle = 'rgba(220,235,245,.45)'; rr(c, x0 - 28, -36, 56, 18, 4); c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1; rr(c, x0 - 28, -36, 56, 18, 4); c.stroke();
    }
  },
  // quán cà phê sách: tường gỗ, cửa kính lớn sáng đèn với kệ sách cao, mái hiên sâu (처마) có giá đỡ, hai bàn nhỏ dưới hiên, ống cắm ô, biển 북카페
  pjBookCafe(c) {
    c.fillStyle = 'rgba(30,40,50,.22)'; ell(c, 0, 8, 152, 14); c.fill();
    c.fillStyle = '#c9a070'; c.fillRect(-130, -166, 260, 166);
    c.strokeStyle = 'rgba(120,80,40,.3)'; c.lineWidth = 1.2; for (let y = -160; y < 0; y += 10) { c.beginPath(); c.moveTo(-130, y); c.lineTo(130, y); c.stroke(); }
    c.fillStyle = '#4a4440'; c.fillRect(-136, -172, 272, 8);
    c.fillStyle = '#e8cfa0'; c.fillRect(-118, -156, 236, 24); c.fillStyle = '#7a5236'; for (const x of [-60, 0, 60]) c.fillRect(x - 1.5, -156, 3, 24);
    for (const x0 of [-120, 16]) {
      c.fillStyle = '#f2d9a8'; c.fillRect(x0, -96, 104, 92);
      c.fillStyle = '#6b4a30'; for (let r0 = 0; r0 < 4; r0++) c.fillRect(x0 + 4, -70 + r0 * 20, 96, 2.4);
      for (let r0 = 0; r0 < 4; r0++) pjSpines(c, x0 + 6, -70 + r0 * 20, 92, 15, r0 * 3 + (x0 > 0 ? 7 : 2));
      c.fillStyle = '#ffe38a'; for (const x of [x0 + 26, x0 + 78]) { c.fillRect(x - .6, -96, 1.2, 10); ell(c, x, -84, 6, 4); c.fill(); }
      c.strokeStyle = '#5a3a24'; c.lineWidth = 3; c.strokeRect(x0, -96, 104, 92); c.beginPath(); c.moveTo(x0 + 52, -96); c.lineTo(x0 + 52, -4); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.moveTo(x0, -96); c.lineTo(x0 + 26, -96); c.lineTo(x0, -56); c.closePath(); c.fill();
    }
    c.fillStyle = '#5a3a24'; c.fillRect(-14, -96, 30, 96); c.fillStyle = 'rgba(255,220,150,.55)'; c.fillRect(-10, -90, 22, 60); c.fillStyle = '#d6a650'; circ(c, 9, -46, 2); c.fill();
    // mái hiên sâu
    c.fillStyle = '#3f3a36'; c.beginPath(); c.moveTo(-148, -118); c.lineTo(148, -118); c.lineTo(160, -100); c.lineTo(-160, -100); c.closePath(); c.fill();
    c.fillStyle = '#2b2724'; c.fillRect(-160, -100, 320, 5); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-148, -118, 296, 3);
    c.fillStyle = '#3f3a36'; for (const x of [-124, 0, 124]) { c.beginPath(); c.moveTo(x - 6, -100); c.lineTo(x + 6, -100); c.lineTo(x, -88); c.closePath(); c.fill(); }
    koSign(c, 0, -142, 92, 22, '#3f3a36', '#ffe3a8', '북카페', 15);
    // bàn ngoài hiên, ống cắm ô
    for (const x of [-60, 60]) { c.fillStyle = '#4a4440'; c.fillRect(x - 1.6, 0, 3.2, 14); ell(c, x, 15, 8, 2.4); c.fill(); c.fillStyle = '#8a6242'; ell(c, x, 0, 16, 5); c.fill(); c.fillStyle = '#ffffff'; rr(c, x - 4, -7, 6, 7, 1.4); c.fill(); }
    c.fillStyle = '#5a6470'; rr(c, 22, -2, 12, 18, 3); c.fill();
    for (const [dx, col] of [[24, '#e5484d'], [28, '#3f8ee0'], [32, '#ffd24a']]) { c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); c.moveTo(dx, 0); c.lineTo(dx + (dx - 28) * .3, -18); c.stroke(); c.fillStyle = col; ell(c, dx + (dx - 28) * .3, -14, 2.4, 6); c.fill(); }
  },
  // xưởng vẽ webtoon: khối trắng, cửa sổ lớn thấy màn hình có các khung truyện, bóng thoại sơn trên tường, chậu cây
  pjStudio(c) {
    c.fillStyle = 'rgba(30,40,50,.22)'; ell(c, 0, 4, 94, 9); c.fill();
    c.fillStyle = '#e8eaec'; c.fillRect(-84, -142, 168, 142); c.fillStyle = 'rgba(0,0,0,.05)'; c.fillRect(40, -142, 44, 142);
    c.fillStyle = '#3a4250'; c.fillRect(-88, -148, 176, 10);
    c.fillStyle = '#2f3a48'; rr(c, -72, -110, 108, 90, 6); c.fill();
    c.fillStyle = 'rgba(255,236,180,.22)'; ell(c, 20, -40, 14, 8); c.fill(); c.strokeStyle = '#5a6470'; c.lineWidth = 2; c.beginPath(); c.moveTo(24, -36); c.lineTo(24, -58); c.lineTo(16, -66); c.stroke(); c.fillStyle = '#ffd24a'; ell(c, 14, -66, 5, 3); c.fill();
    c.fillStyle = '#1f2a3a'; rr(c, -52, -96, 64, 42, 3); c.fill(); c.fillStyle = '#f4f6f8'; c.fillRect(-48, -92, 56, 34);
    c.strokeStyle = '#2b2f36'; c.lineWidth = 1.2; for (const [x, y, w, h] of [[-46, -90, 24, 14], [-20, -90, 26, 14], [-46, -74, 52, 14]]) c.strokeRect(x, y, w, h);
    c.fillStyle = '#ffb3c6'; circ(c, -36, -84, 4); c.fill(); c.fillStyle = '#7ac0e8'; circ(c, -8, -84, 4); c.fill(); c.fillStyle = '#ffd24a'; circ(c, -30, -67, 4); c.fill(); circ(c, -4, -67, 4); c.fill();
    c.fillStyle = '#5a6470'; c.fillRect(-24, -54, 8, 10); c.fillRect(-36, -44, 32, 4);
    c.fillStyle = '#8a6242'; c.fillRect(-70, -36, 104, 6);
    c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-60, -110); c.lineTo(-72, -86); c.stroke();
    c.fillStyle = '#5f6b78'; c.fillRect(50, -92, 26, 92); c.fillStyle = '#d6a650'; circ(c, 54, -46, 2); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-4, -126, 22, 9, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-14, -119); c.lineTo(-22, -112); c.lineTo(-6, -118); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(-5.6, -132, 3.2, 8); circ(c, -4, -120.6, 1.8); c.fill();
    c.fillStyle = '#c99a5a'; rr(c, -82, -16, 18, 16, 3); c.fill(); c.fillStyle = '#3f7a4a'; for (const [x, y, r] of [[-73, -24, 10], [-80, -30, 7], [-66, -32, 7]]) { circ(c, x, y, r); c.fill(); }
  },
  // xưởng in: tường tôn sóng, dải màu CMYK, cửa cuốn mở thấy máy in, khay giấy, bình mực; giấy đóng kiện ngoài cửa; biển 인쇄소
  pjPrintShop(c) {
    c.fillStyle = 'rgba(30,40,50,.22)'; ell(c, 0, 4, 126, 10); c.fill();
    c.fillStyle = '#7a8a96'; c.fillRect(-116, -156, 232, 156);
    c.fillStyle = '#6a7a86'; for (let x = -112; x < 116; x += 8) c.fillRect(x, -156, 3, 156);
    const cm = ['#2bb5e0', '#e0408a', '#ffd24a', '#2b2b30']; for (let k = 0; k < 4; k++) { c.fillStyle = cm[k]; c.fillRect(-116 + k * 58, -150, 58, 6); }
    c.fillStyle = '#2b2f36'; c.fillRect(-86, -104, 128, 104);
    c.fillStyle = '#9aa8b4'; c.fillRect(-90, -114, 136, 12); c.strokeStyle = '#7a8692'; c.lineWidth = 1; for (let y = -112; y < -102; y += 3) { c.beginPath(); c.moveTo(-90, y); c.lineTo(46, y); c.stroke(); }
    c.fillStyle = 'rgba(255,230,170,.18)'; c.fillRect(-86, -104, 128, 104);
    c.fillStyle = '#4a5562'; rr(c, -80, -62, 86, 56, 4); c.fill(); c.fillStyle = '#5a6672'; rr(c, -80, -62, 86, 10, 4); c.fill();
    for (let k = 0; k < 4; k++) { c.fillStyle = cm[k]; rr(c, -72 + k * 14, -44, 10, 12, 2); c.fill(); }
    c.fillStyle = '#2bb35a'; circ(c, -6, -40, 2.6); c.fill(); c.fillStyle = '#e5484d'; circ(c, -6, -32, 2.6); c.fill();
    c.fillStyle = '#3a4250'; c.fillRect(-80, -6, 86, 6);
    c.fillStyle = '#ffffff'; rr(c, 10, -28, 26, 6, 1); c.fill(); rr(c, 10, -22, 26, 6, 1); c.fill(); c.fillStyle = '#8a95a3'; c.fillRect(8, -16, 30, 16);
    c.fillStyle = '#cfe0e8'; c.fillRect(58, -96, 46, 46); c.strokeStyle = '#4a5562'; c.lineWidth = 3; c.strokeRect(58, -96, 46, 46); c.beginPath(); c.moveTo(81, -96); c.lineTo(81, -50); c.stroke();
    koSign(c, 0, -132, 96, 22, '#1f2a3a', '#ffffff', '인쇄소', 15);
    for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? '#f4f6f8' : '#e8ecf0'; c.fillRect(56, -36 + k * 9, 44, 9); }
    c.fillStyle = 'rgba(220,235,245,.45)'; rr(c, 54, -38, 48, 38, 3); c.fill(); c.fillStyle = '#8a6242'; c.fillRect(52, -2, 52, 4);
    c.fillStyle = 'rgba(220,235,250,.75)'; for (let x = -112; x < 116; x += 17) { ell(c, x, -150 + 8 + ((x * 3) & 5), 1.2, 2.4); c.fill(); }
  },
  // tủ kính chữ in kim loại trên bệ đá, tấm biển 활자
  pjTypeCase(c) {
    c.fillStyle = 'rgba(30,40,50,.22)'; ell(c, 0, 3, 60, 7); c.fill();
    c.fillStyle = '#8a8f96'; rr(c, -54, -30, 108, 30, 3); c.fill(); c.fillStyle = '#a8adb4'; rr(c, -56, -34, 112, 6, 2); c.fill();
    c.fillStyle = '#5a6470'; c.fillRect(-50, -74, 100, 42);
    c.fillStyle = '#3a3a40'; c.fillRect(-46, -70, 92, 34);
    for (let r0 = 0; r0 < 4; r0++) for (let k = 0; k < 11; k++) { const x = -44 + k * 8.2, y = -68 + r0 * 8.2; c.fillStyle = (k + r0) % 3 ? '#b0905a' : '#c9a86a'; c.fillRect(x, y, 7, 7); c.fillStyle = '#6b5232'; c.fillRect(x + 1.6, y + 1.6, 3.8, 1.2); c.fillRect(x + 3, y + 2.6, 1.2, 3.2); }
    c.fillStyle = 'rgba(200,225,240,.3)'; c.fillRect(-50, -74, 100, 42); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-50, -74); c.lineTo(-30, -74); c.lineTo(-50, -48); c.closePath(); c.fill();
    c.strokeStyle = '#5a6470'; c.lineWidth = 2; c.strokeRect(-50, -74, 100, 42);
    koSign(c, 0, -16, 44, 14, '#3a4250', '#f4efe4', '활자', 10);
    c.fillStyle = 'rgba(220,235,250,.7)'; for (const x of [-40, -12, 22, 44]) { ell(c, x, -76, 1.2, 2.2); c.fill(); }
  },
  // tượng sách mở bằng đồng trên bệ đá
  pjBookSculpt(c) {
    c.fillStyle = 'rgba(30,40,50,.22)'; ell(c, 0, 3, 62, 8); c.fill();
    c.fillStyle = '#9aa0a8'; rr(c, -34, -26, 68, 26, 3); c.fill(); c.fillStyle = '#b4bac2'; rr(c, -38, -30, 76, 6, 2); c.fill();
    for (const s of [-1, 1]) {
      c.fillStyle = '#a8743a'; c.beginPath(); c.moveTo(0, -34); c.quadraticCurveTo(s * 32, -46, s * 64, -38); c.lineTo(s * 60, -106); c.quadraticCurveTo(s * 30, -116, 0, -102); c.closePath(); c.fill();
      c.fillStyle = '#c08a4a'; c.beginPath(); c.moveTo(0, -36); c.quadraticCurveTo(s * 30, -48, s * 58, -42); c.lineTo(s * 55, -104); c.quadraticCurveTo(s * 28, -112, 0, -100); c.closePath(); c.fill();
      c.strokeStyle = '#8a5a2a'; c.lineWidth = 1.6; for (let k = 0; k < 6; k++) { const y = -92 + k * 9; c.beginPath(); c.moveTo(s * 8, y + 2); c.quadraticCurveTo(s * 28, y - 6, s * 48, y - 2); c.stroke(); }
    }
    c.strokeStyle = '#d9a86a'; c.lineWidth = 1.4; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(0, -100); c.quadraticCurveTo(6 + k * 6, -122 - k * 4, 18 + k * 10, -108 - k * 2); c.stroke(); }
    c.strokeStyle = '#6b4a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -100); c.lineTo(0, -34); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.28)'; ell(c, -30, -90, 10, 3); c.fill(); ell(c, 34, -86, 8, 2.4); c.fill();
  },
  // kệ sách tranh có mái che sọc cam, sách bày quay bìa ra ngoài, biển 그림책
  pjPicStand(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 3, 60, 7); c.fill();
    c.fillStyle = '#8a6242'; for (const x of [-50, 50]) c.fillRect(x - 3, -98, 6, 98);
    stripes(c, -60, -110, 120, 14, '#ffb347', '#ffffff', 8);
    koSign(c, 0, -86, 62, 18, '#ffffff', '#e5484d', '그림책', 12);
    const covers = ['#7ac0e8', '#ffd24a', '#ff9ac1', '#b6e36a', '#b38cf0', '#ffb347'];
    for (let r0 = 0; r0 < 3; r0++) {
      const y = -54 + r0 * 20; c.fillStyle = '#b8865a'; c.fillRect(-48, y, 96, 4);
      for (let k = 0; k < 5; k++) { const x = -44 + k * 18.4; c.fillStyle = covers[(k + r0 * 2) % covers.length]; c.fillRect(x, y - 15, 15, 15); c.fillStyle = 'rgba(255,255,255,.85)';
        if ((k + r0) % 3 === 0) { circ(c, x + 7.5, y - 8, 3.4); c.fill(); } else if ((k + r0) % 3 === 1) { c.beginPath(); c.moveTo(x + 3, y - 3); c.lineTo(x + 7.5, y - 12); c.lineTo(x + 12, y - 3); c.closePath(); c.fill(); } else { ell(c, x + 7.5, y - 7, 5, 3); c.fill(); } }
    }
    c.fillStyle = '#b8865a'; c.fillRect(-48, 0, 96, 4);
  },
  // bụi lau sậy bên đầm: thân mảnh, lá dài, bông lau xám vàng
  pjReeds(c) {
    c.fillStyle = 'rgba(30,50,50,.18)'; ell(c, 0, 2, 28, 5); c.fill();
    for (let k = 0; k < 9; k++) {
      const x = -22 + k * 5.5, h = 46 + ((k * 13) % 5) * 5, lean = ((k * 7) % 5 - 2) * 2;
      c.strokeStyle = k % 2 ? '#8a8a5a' : '#a89a6a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + lean * .4, -h * .5, x + lean, -h); c.stroke();
      c.fillStyle = k % 3 ? '#d8cba0' : '#c9b88a'; c.beginPath(); c.ellipse(x + lean * 1.1, -h - 6, 2.6, 8, lean * .05, 0, TAU); c.fill();
    }
    c.strokeStyle = '#6a7a4a'; c.lineWidth = 2.4; for (const [x, d] of [[-14, -1], [-2, 1], [10, -1], [18, 1]]) { c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + d * 6, -18, x + d * 16, -26); c.stroke(); }
  },
  // nhái bén: thân xanh lá, mắt lồi, nhảy khi di chuyển, phồng túi kêu khi ngồi yên
  pjfrog(c, t, moving) {
    const hop = moving ? Math.abs(Math.sin(t * 7)) : 0, croak = !moving && Math.sin(t * 1.3) > .7;
    c.fillStyle = 'rgba(30,50,40,.22)'; ell(c, 0, 1, 11 - hop * 3, 3); c.fill();
    c.save(); c.translate(0, -hop * 12);
    c.fillStyle = '#3fa83a';
    if (moving && hop > .3) { c.strokeStyle = '#3fa83a'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-6, -4); c.lineTo(-14, 2); c.moveTo(-4, -3); c.lineTo(-10, 4); c.stroke(); }
    else { ell(c, -6, -3, 6, 3.4); c.fill(); }
    ell(c, 0, -7, 9, 6.4); c.fill();
    c.fillStyle = '#e8f0c0'; ell(c, 2, -4.4, 6, 3); c.fill();
    if (croak) { c.fillStyle = 'rgba(240,250,210,.95)'; ell(c, 7, -2.6, 4, 3.4); c.fill(); }
    c.fillStyle = '#3fa83a'; circ(c, 3, -12, 3.4); c.fill(); circ(c, 8, -11, 3.2); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 3.4, -12.4, 2.2); c.fill(); circ(c, 8.4, -11.4, 2); c.fill();
    c.fillStyle = '#1f1a1d'; circ(c, 4, -12.4, 1.2); c.fill(); circ(c, 9, -11.4, 1.1); c.fill();
    c.fillStyle = '#2f8a2e'; ell(c, 6, -1, 3.4, 1.6); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, -2, -10, 3, 1.4); c.fill();
    c.restore();
  }
});
