// Hình vẽ cho Vùng 24 (Sokcho và núi Seorak mùa thu): kiểm lâm Minjae đội mũ rộng vành cầm ống nhòm, chị Hana nghiên cứu viên cầm máy tính bảng, chú Taeho công nhân môi trường mặc áo phản quang cầm kẹp rác, cô Sunhee chủ nhà nghỉ cầm chìa khóa phòng, bà Bokja bưng đĩa dồi; cổng núi Seorak, biển cẩn thận cháy rừng, tảng đá rung, trạm quan trắc khí hậu có chong chóng đo gió, cổng chợ hải sản, tiệm gà sốt, giàn phơi mực, nhà nghỉ lợp pin mặt trời, điểm thu gom rác, nhà làng Abai, phà kéo dây, đình Yeonggeumjeong trên ghềnh đá, sơn dương
Object.assign(LOOK, {
  rangerchoi: { skin: '#e8b996', hair: '#231c1c', style: 'short', top: '#6f7f45', bot: '#4a4a3a', sunhat: '#7a6a40', bino: true, nametag: true },
  climateyoon: { skin: '#f6d3bb', hair: '#3a2420', style: 'pony', top: '#9fc3e8', bot: '#2f3a55', labcoat: true, tablet: true, glasses: true },
  cleanerjo: { skin: '#e2b08c', hair: '#2b2128', style: 'short', top: '#ff8a1f', bot: '#3a4250', vest: '#c6f24a', cap: '#ff8a1f', tongs: true },
  pensionlee: { skin: '#f1cdb3', hair: '#4a2e24', style: 'curly', top: '#f4b860', bot: '#6b5a48', apron: '#ffffff', keys: true },
  abaigran: { skin: '#ecc3a3', hair: '#dcd6ce', style: 'bun', top: '#c96a6a', bot: '#5d4a3a', apron: '#f4efe4', plate: true, iconS: 1.8 },
  skc1: { skin: '#e8b996', hair: '#1f1a1d', style: 'short', top: '#e5484d', bot: '#3a4250', cap: '#2f3a55', pack: '#f2b33d', poles: true },
  skc2: { skin: '#f8d5bd', hair: '#3a2420', style: 'long', top: '#f4efe4', bot: '#8a6a4a', muffler: '#e5484d', selfie: true },
  skc3: { skin: '#f9d8c2', hair: '#2b2020', style: 'pony', top: '#ffd24a', bot: '#3f8ee0', kid: true, cup: true, beanie: '#e5484d' },
  skc4: { skin: '#f1cdb3', hair: '#5a4a4a', style: 'curly', top: '#b38cf0', bot: '#3a4250', sunhat: '#ffffff', pack: '#2bb35a', poles: true },
  skc5: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#2f3a55', bot: '#8fa0b0', beanie: '#ff9f43', bag: '#d9b38a' },
  skc6: { skin: '#e2b08c', hair: '#cfc9c2', style: 'short', top: '#3f8ee0', bot: '#3a4250', captHat: true },
  skc7: { skin: '#f6d3bb', hair: '#2b2128', style: 'bun', top: '#e5484d', bot: '#3a3a40', apron: '#ffffff' }
});

// ───── hàm vẽ dùng chung ─────
// lá phong đỏ năm cánh
function skLeaf(c, x, y, r, col, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col; c.beginPath();
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * TAU / 5, b = a + TAU / 10; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(b) * r * .45, Math.sin(b) * r * .45); }
  c.closePath(); c.fill(); c.strokeStyle = shade(col, -.3); c.lineWidth = Math.max(.8, r * .1); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, r * 1.1); c.stroke(); c.restore();
}
// bình nhựa (chai PET)
function skBottle(c, x, y, h, col = '#bfe3f7') {
  const w = h * .36;
  c.fillStyle = col; rr(c, x - w / 2, y - h * .78, w, h * .78, w * .25); c.fill();
  c.beginPath(); c.moveTo(x - w / 2, y - h * .7); c.quadraticCurveTo(x - w / 2, y - h * .86, x - w * .18, y - h * .9); c.lineTo(x + w * .18, y - h * .9); c.quadraticCurveTo(x + w / 2, y - h * .86, x + w / 2, y - h * .7); c.fill();
  c.fillStyle = '#3f8ee0'; rr(c, x - w * .2, y - h, w * .4, h * .12, 2); c.fill();
  c.fillStyle = 'rgba(255,255,255,.5)'; rr(c, x - w * .34, y - h * .66, w * .14, h * .5, 2); c.fill();
}
// núi đá xám có lá đỏ
function skPeaks(c, x, y, s) {
  c.fillStyle = '#b8bcc4'; c.beginPath(); c.moveTo(x - 46 * s, y); c.lineTo(x - 18 * s, y - 44 * s); c.lineTo(x - 6 * s, y - 30 * s); c.lineTo(x + 10 * s, y - 52 * s); c.lineTo(x + 46 * s, y); c.closePath(); c.fill();
  c.fillStyle = '#e8ecf0'; c.beginPath(); c.moveTo(x + 10 * s, y - 52 * s); c.lineTo(x + 2 * s, y - 38 * s); c.lineTo(x + 10 * s, y - 40 * s); c.lineTo(x + 18 * s, y - 36 * s); c.closePath(); c.fill();
  c.fillStyle = '#e5484d'; ell(c, x - 26 * s, y - 6 * s, 16 * s, 8 * s); c.fill(); c.fillStyle = '#ff9f43'; ell(c, x + 4 * s, y - 5 * s, 18 * s, 8 * s); c.fill(); c.fillStyle = '#ffd24a'; ell(c, x + 30 * s, y - 4 * s, 13 * s, 6 * s); c.fill();
}
// mặt trời nhỏ có tia
function skBolt(c, x, y, s, col = '#ffd24a') {
  c.fillStyle = col; c.beginPath(); c.moveTo(x + 4 * s, y - 14 * s); c.lineTo(x - 7 * s, y + 2 * s); c.lineTo(x, y + 2 * s); c.lineTo(x - 4 * s, y + 14 * s); c.lineTo(x + 8 * s, y - 3 * s); c.lineTo(x + 1 * s, y - 3 * s); c.closePath(); c.fill();
}
// thùng rác có nắp
function skBin(c, x, y, w, h, col, mark) {
  c.fillStyle = shade(col, -.25); rr(c, x - w / 2 - 2, y - h - 6, w + 4, 9, 3); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, y - h + 2); c.lineTo(x + w / 2, y - h + 2); c.lineTo(x + w / 2 - 3, y); c.lineTo(x - w / 2 + 3, y); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x - w / 2 + 4, y - h + 6, 4, h - 10);
  c.fillStyle = '#ffffff'; circ(c, x, y - h * .5, w * .26); c.fill();
  c.save(); c.translate(x, y - h * .5); const k = w * .26;
  if (mark === 'paper') { c.fillStyle = '#3f8ee0'; c.fillRect(-k * .5, -k * .6, k, k * 1.2); c.fillStyle = '#ffffff'; for (const yy of [-.3, 0, .3]) c.fillRect(-k * .35, yy * k, k * .7, k * .1); }
  else if (mark === 'glass') { c.fillStyle = '#2bb35a'; rr(c, -k * .3, -k * .3, k * .6, k * .9, 2); c.fill(); c.fillRect(-k * .12, -k * .7, k * .24, k * .45); }
  else if (mark === 'plastic') { skBottle(c, 0, k * .7, k * 1.4, '#ffd24a'); }
  else if (mark === 'can') { c.fillStyle = '#8a96a3'; rr(c, -k * .4, -k * .55, k * .8, k * 1.1, 2); c.fill(); c.fillStyle = '#c9d2dc'; c.fillRect(-k * .4, -k * .2, k * .8, k * .3); }
  else if (mark === 'food') { c.fillStyle = '#e5484d'; circ(c, 0, k * .1, k * .45); c.fill(); c.fillStyle = '#4f9a52'; ell(c, k * .2, -k * .45, k * .22, k * .12); c.fill(); }
  c.restore();
}
// người nhỏ trên phà, kéo dây bằng móc sắt; hx là chỗ sợi dây
function skPuller(c, x, y, s, shirt, hair, hx, pull) {
  const d = hx > x ? 1 : -1, hy = y - 30 * s + pull * 3 * s;
  dgPerson(c, x, y - 26 * s, s, shirt, hair);
  c.strokeStyle = '#5d4a3a'; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(x + d * 7 * s, y - 14 * s); c.lineTo(hx - d * 2 * s, hy + 2 * s); c.stroke();
  c.strokeStyle = '#3a4250'; c.lineWidth = 1.6 * s; c.beginPath(); c.arc(hx, hy, 2.6 * s, Math.PI, TAU); c.stroke();
}

// ───── cảnh động ─────
// chong chóng đo gió quay trên cột trạm quan trắc
function skAnemo(c, x, y, t) {
  const a = t * 5;
  c.strokeStyle = '#8a96a3'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 8); c.stroke();
  for (let k = 0; k < 3; k++) {
    const b = a + k * TAU / 3, ex = Math.cos(b) * 14, ey = Math.sin(b) * 5;
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y - 9); c.lineTo(x + ex, y - 9 + ey); c.stroke();
    c.fillStyle = Math.sin(b) > 0 ? '#f4f6f8' : '#c9d2dc'; ell(c, x + ex, y - 9 + ey, 4.2, 3.4); c.fill();
  }
  c.fillStyle = '#e5484d'; circ(c, x, y - 9, 2.4); c.fill();
  // chong chóng chỉ hướng gió lắc nhẹ
  const vx = x + 26, vy = y + 6, sw = Math.sin(t * .8) * .35;
  c.strokeStyle = '#8a96a3'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(vx, vy + 14); c.lineTo(vx, vy); c.stroke();
  c.save(); c.translate(vx, vy); c.scale(Math.cos(sw), 1);
  c.fillStyle = '#3a4250'; c.beginPath(); c.moveTo(-14, 0); c.lineTo(-8, -3); c.lineTo(-8, 3); c.closePath(); c.fill(); c.fillRect(-8, -.8, 18, 1.6);
  c.fillStyle = '#ff8a1f'; c.beginPath(); c.moveTo(8, -5); c.lineTo(14, -5); c.lineTo(14, 5); c.lineTo(8, 5); c.closePath(); c.fill();
  c.restore();
}
// mực treo trên giàn, đung đưa trong gió biển
function skSquids(c, x, y, t) {
  for (const [ly, n, off] of [[y - 86, 7, 0], [y - 52, 7, 8]]) {
    for (let k = 0; k < n; k++) {
      const sx = x - 66 + off + k * 20, sw = Math.sin(t * 1.6 + k * .9 + ly) * .14;
      c.save(); c.translate(sx, ly); c.rotate(sw);
      c.strokeStyle = '#8a6a4a'; c.lineWidth = .8; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 3); c.stroke();
      c.fillStyle = '#f0d2a8'; c.beginPath(); c.moveTo(0, 2); c.lineTo(-5, 7); c.lineTo(-6, 20); c.quadraticCurveTo(0, 23, 6, 20); c.lineTo(5, 7); c.closePath(); c.fill();
      c.fillStyle = '#e0b07a'; c.beginPath(); c.moveTo(-3, 4); c.lineTo(0, 1); c.lineTo(3, 4); c.closePath(); c.fill();
      c.strokeStyle = '#d9a46a'; c.lineWidth = 1.2; for (let j = -2; j <= 2; j++) { c.beginPath(); c.moveTo(j * 2.2, 21); c.quadraticCurveTo(j * 2.6 + sw * 20, 26, j * 2 + sw * 30, 31); c.stroke(); }
      c.restore();
    }
  }
}
// phà kéo dây chạy qua lạch nước rồi chạy về
function skFerryY(t) { const p = (t % 24) / 24, u = p < .4 ? p / .4 : p < .5 ? 1 : p < .9 ? 1 - (p - .5) / .4 : 0; return 1116 + (1 - Math.cos(u * Math.PI)) / 2 * 120; }
function skFerry(c, x, t) {
  const y = skFerryY(t), moving = Math.abs(skFerryY(t + .1) - y) > .05, pull = moving ? Math.sin(t * 4) : 0;
  c.fillStyle = 'rgba(20,50,70,.25)'; ell(c, x, y + 4, 46, 8); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.4; if (moving) { c.beginPath(); c.arc(x, y + 2, 50, .2, Math.PI - .2); c.stroke(); }
  c.fillStyle = '#6b7f93'; rr(c, x - 42, y - 10, 84, 14, 3); c.fill(); c.fillStyle = '#8fa3b8'; rr(c, x - 42, y - 16, 84, 8, 3); c.fill();
  c.fillStyle = '#c9d2dc'; c.fillRect(x - 40, y - 26, 2, 12); c.fillRect(x + 38, y - 26, 2, 12); c.fillRect(x - 40, y - 26, 12, 2); c.fillRect(x + 28, y - 26, 12, 2);
  dgPerson(c, x - 30, y - 28, .5, '#9fc3e8', '#3a2420');
  skPuller(c, x - 13, y - 12, .55, '#e5484d', '#2b2020', x, pull);
  skPuller(c, x + 13, y - 12, .55, '#ffd24a', '#1f1a1d', x, -pull);
  dgPerson(c, x + 30, y - 28, .5, '#2bb35a', '#4a2e24');
  // sợi dây kéo chạy qua giữa phà
  c.strokeStyle = '#d6a650'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - 34); c.lineTo(x, y + 6); c.stroke();
}
// mòng biển bay lượn trên mặt nước
function skGullX(k, t) { return [600, 1100, 1800, 2200][k] + Math.sin(t * .23 + k * 2) * 160; }
function skGull(c, k, t) {
  const x = skGullX(k, t), y = 1110 + k * 14 + Math.sin(t * .5 + k) * 10, f = Math.sin(t * 6 + k) * 5, dir = Math.cos(t * .23 + k * 2) > 0 ? 1 : -1;
  c.save(); c.translate(x, y); c.scale(dir, 1);
  c.strokeStyle = '#ffffff'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-12, -2 - f); c.quadraticCurveTo(-6, -6 - f * .4, 0, 0); c.quadraticCurveTo(6, -6 - f * .4, 12, -2 - f); c.stroke();
  c.strokeStyle = '#3a4250'; c.lineWidth = 1; c.beginPath(); c.moveTo(-12, -2 - f); c.lineTo(-9, -3 - f * .8); c.moveTo(12, -2 - f); c.lineTo(9, -3 - f * .8); c.stroke();
  c.fillStyle = '#ffffff'; ell(c, 1, 0, 4, 2); c.fill(); c.fillStyle = '#ffb04a'; c.fillRect(4.6, -.6, 2.6, 1.2);
  c.restore();
}
// sóng vỗ vào hai mép ghềnh đá dưới đình, bọt trắng loang trên mặt nước
function skSplash(c, x, y, t) {
  for (let k = 0; k < 4; k++) {
    const p = ((t * .4 + k / 4) % 1), side = k % 2 ? 1 : -1, sx = x + side * (k < 2 ? 96 : 60), sy = y + (k < 2 ? 0 : 10);
    c.strokeStyle = `rgba(255,255,255,${.8 * (1 - p)})`; c.lineWidth = 2.2; ell(c, sx, sy + 4, 10 + p * 30, 3 + p * 8); c.stroke();
    if (k < 2 && p < .4) { c.fillStyle = `rgba(255,255,255,${.9 * (1 - p / .4)})`; for (let jj = 0; jj < 4; jj++) { circ(c, sx + side * (jj * 4), sy - 6 - p * 46 - (jj % 2) * 7, 2.2); c.fill(); } }
  }
}
// tia nắng lướt qua mái pin mặt trời
function skGlint(c, x, y, t) {
  const p = (t % 7) / 7; if (p > .45) return;
  const gx = x - 130 + p / .45 * 260;
  c.save(); c.beginPath(); c.moveTo(x - 112, y - 120); c.lineTo(x + 112, y - 120); c.lineTo(x + 96, y - 172); c.lineTo(x - 96, y - 172); c.closePath(); c.clip();
  c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(gx, y - 120); c.lineTo(gx + 14, y - 120); c.lineTo(gx + 30, y - 172); c.lineTo(gx + 16, y - 172); c.closePath(); c.fill();
  c.restore();
}

// ───── biểu tượng từ vựng (120×120) ─────
Object.assign(ICONS, {
  // ── Bảo vệ thiên nhiên ──
  natpark(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#2b7a5a'; circ(c, 60, 58, 46); c.fill(); c.fillStyle = '#e8f4ea'; circ(c, 60, 58, 39); c.fill();
    c.save(); circ(c, 60, 58, 39); c.clip();
    c.fillStyle = '#bfe3f7'; c.fillRect(20, 18, 80, 50);
    skPeaks(c, 60, 78, 1.1);
    c.fillStyle = '#6fae5c'; c.fillRect(20, 76, 80, 24);
    c.restore();
    c.fillStyle = '#6b4226'; c.fillRect(84, 66, 5, 18); c.fillStyle = '#2f7a3a'; c.beginPath(); c.moveTo(86, 44); c.lineTo(98, 70); c.lineTo(74, 70); c.closePath(); c.fill();
  },
  ecosystem(c) {
    shadow(c, 44, 108);
    c.strokeStyle = '#9fd6c9'; c.lineWidth = 5; circ(c, 60, 58, 40); c.stroke();
    ssArrow(c, 96, 46, 92, 64, '#2b7a5a', 4); ssArrow(c, 24, 70, 28, 52, '#2b7a5a', 4);
    c.fillStyle = '#6b4226'; c.fillRect(56, 56, 8, 26); c.fillStyle = '#4f9a52'; circ(c, 60, 48, 16); c.fill(); c.fillStyle = '#6fae5c'; circ(c, 54, 44, 9); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(52, 16); c.quadraticCurveTo(58, 12, 62, 18); c.quadraticCurveTo(66, 12, 72, 16); c.stroke();
    c.fillStyle = '#3f8ee0'; ell(c, 60, 100, 12, 6); c.fill(); c.beginPath(); c.moveTo(70, 100); c.lineTo(78, 94); c.lineTo(78, 106); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; circ(c, 54, 99, 1.6); c.fill();
    c.fillStyle = '#e5484d'; ell(c, 22, 92, 9, 5); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(20, 92, 4, 8); c.fillStyle = '#ffffff'; circ(c, 19, 90, 1.4); c.fill(); circ(c, 25, 91, 1.2); c.fill();
  },
  goralwarn(c) {
    shadow(c, 42, 108);
    // sơn dương nhìn nghiêng
    c.fillStyle = '#8a7a66'; ell(c, 54, 72, 30, 16); c.fill();
    c.fillStyle = '#5d4e40'; c.fillRect(30, 80, 6, 22); c.fillRect(42, 82, 6, 20); c.fillRect(62, 82, 6, 20); c.fillRect(74, 80, 6, 22);
    c.fillStyle = '#8a7a66'; c.beginPath(); c.moveTo(74, 66); c.lineTo(88, 44); c.lineTo(98, 50); c.lineTo(86, 72); c.closePath(); c.fill();
    c.fillStyle = '#9a8a76'; ell(c, 94, 48, 10, 8); c.fill(); c.fillStyle = '#f4efe4'; ell(c, 92, 56, 6, 4); c.fill();
    c.fillStyle = '#2b2128'; c.beginPath(); c.moveTo(90, 40); c.quadraticCurveTo(90, 28, 96, 30); c.lineTo(94, 42); c.closePath(); c.fill(); circ(c, 96, 46, 1.6); c.fill();
    c.strokeStyle = '#3a3028'; c.lineWidth = 3; c.beginPath(); c.moveTo(26, 68); c.quadraticCurveTo(18, 74, 20, 84); c.stroke();
    // tam giác cảnh báo
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(30, 12); c.lineTo(52, 50); c.lineTo(8, 50); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(28, 24, 4, 14); circ(c, 30, 44, 2.6); c.fill();
  },
  wildanimal(c) {
    shadow(c, 42, 108);
    // gấu ngực trắng
    c.fillStyle = '#2b2b30'; ell(c, 60, 78, 32, 26); c.fill();
    circ(c, 60, 44, 22); c.fill(); circ(c, 42, 26, 8); c.fill(); circ(c, 78, 26, 8); c.fill();
    c.fillStyle = '#4a4a52'; circ(c, 42, 26, 4); c.fill(); circ(c, 78, 26, 4); c.fill();
    c.fillStyle = '#c9a888'; ell(c, 60, 52, 10, 8); c.fill(); c.fillStyle = '#1f1a1d'; ell(c, 60, 48, 4, 3); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 51, 40, 2.6); c.fill(); circ(c, 69, 40, 2.6); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, 51, 40, 1.4); c.fill(); circ(c, 69, 40, 1.4); c.fill();
    c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(40, 70); c.quadraticCurveTo(60, 86, 80, 70); c.quadraticCurveTo(60, 80, 40, 70); c.fill();
    c.fillStyle = '#2b2b30'; ell(c, 40, 100, 10, 6); c.fill(); ell(c, 80, 100, 10, 6); c.fill();
  },
  habitat(c) {
    shadow(c, 44, 108);
    c.strokeStyle = '#6b4226'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(4, 70); c.quadraticCurveTo(60, 58, 112, 40); c.stroke();
    c.fillStyle = '#4f9a52'; for (const [x, y] of [[96, 34], [108, 42], [20, 62]]) { ell(c, x, y, 10, 6); c.fill(); }
    c.fillStyle = '#a0683c'; ell(c, 60, 62, 28, 14); c.fill(); c.fillStyle = '#c98a55'; ell(c, 60, 56, 24, 9); c.fill();
    c.strokeStyle = '#8a5a32'; c.lineWidth = 1.4; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(36 + k * 6, 66); c.lineTo(42 + k * 5, 52); c.stroke(); }
    c.fillStyle = '#bfe3f7'; ell(c, 52, 52, 6, 7); c.fill(); ell(c, 64, 51, 6, 7); c.fill(); c.fillStyle = '#9fd6e8'; ell(c, 58, 54, 5, 6); c.fill();
    c.fillStyle = '#e5a04a'; ell(c, 60, 28, 11, 9); c.fill(); c.fillStyle = '#c9783a'; ell(c, 54, 30, 6, 4); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, 64, 26, 1.6); c.fill();
    c.fillStyle = '#ffb04a'; c.beginPath(); c.moveTo(70, 27); c.lineTo(78, 29); c.lineTo(70, 31); c.closePath(); c.fill();
  },
  natdamage(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#8fbf6a'; rr(c, 4, 88, 112, 16, 6); c.fill();
    // hai bông hoa còn nguyên bên trái
    for (const [x, col] of [[16, '#ff9ac1'], [36, '#ffd24a']]) { c.strokeStyle = '#4f9a52'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 92); c.lineTo(x, 64); c.stroke(); c.fillStyle = col; for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; circ(c, x + Math.cos(a) * 6, 60 + Math.sin(a) * 6, 4.4); c.fill(); } c.fillStyle = '#ff8a1f'; circ(c, x, 60, 3.4); c.fill(); }
    // chiếc giày leo núi giẫm lên hoa
    c.fillStyle = '#b38cf0'; ell(c, 82, 92, 10, 3); c.fill(); c.strokeStyle = '#4f9a52'; c.lineWidth = 3; c.beginPath(); c.moveTo(66, 94); c.lineTo(96, 96); c.stroke();
    c.fillStyle = '#6b4226'; c.beginPath(); c.moveTo(56, 26); c.lineTo(84, 26); c.lineTo(86, 62); c.quadraticCurveTo(112, 64, 112, 80); c.lineTo(112, 86); c.lineTo(56, 86); c.closePath(); c.fill();
    c.fillStyle = '#2b2128'; rr(c, 54, 84, 60, 8, 3); c.fill();
    c.fillStyle = '#8a5a32'; c.fillRect(56, 26, 28, 8); c.strokeStyle = '#ffd24a'; c.lineWidth = 2; for (const y of [42, 52, 62]) { c.beginPath(); c.moveTo(62, y); c.lineTo(80, y + 3); c.stroke(); }
    c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; c.lineCap = 'round'; for (const [x0, y0, x1, y1] of [[48, 70, 40, 64], [46, 82, 36, 82], [116, 70, 118, 62]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.beginPath(); c.moveTo(14, 14); c.lineTo(42, 42); c.moveTo(42, 14); c.lineTo(14, 42); c.stroke();
  },
  trailpath(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#8fbf6a'; c.beginPath(); c.moveTo(4, 104); c.quadraticCurveTo(50, 40, 116, 20); c.lineTo(116, 104); c.closePath(); c.fill();
    c.fillStyle = '#d9b38a'; c.beginPath(); c.moveTo(24, 106); c.quadraticCurveTo(56, 60, 104, 30); c.lineTo(112, 38); c.quadraticCurveTo(66, 70, 46, 106); c.closePath(); c.fill();
    c.fillStyle = '#8a5a32'; for (let k = 0; k < 6; k++) { const p = k / 6, x = 32 + p * 74, y = 100 - p * 66; rr(c, x - 10 + p * 4, y - 3, 22 - p * 8, 5, 2); c.fill(); }
    c.strokeStyle = '#6b4226'; c.lineWidth = 3; for (const [x, y] of [[20, 90], [52, 62], [84, 40]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 18); c.stroke(); }
    c.strokeStyle = '#c9a060'; c.lineWidth = 2; c.beginPath(); c.moveTo(20, 74); c.quadraticCurveTo(36, 54, 52, 46); c.quadraticCurveTo(68, 36, 84, 24); c.stroke();
    skLeaf(c, 96, 76, 8, '#e5484d', .4); skLeaf(c, 74, 92, 6, '#ff9f43', -.3);
  },
  noentry(c) {
    shadow(c, 44, 108);
    c.strokeStyle = '#8a5a32'; c.lineWidth = 5; for (const x of [14, 106]) { c.beginPath(); c.moveTo(x, 104); c.lineTo(x, 66); c.stroke(); }
    c.strokeStyle = '#d6a650'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, 70); c.quadraticCurveTo(60, 86, 106, 70); c.stroke();
    c.fillStyle = '#9aa7b5'; c.fillRect(57, 60, 6, 44);
    c.fillStyle = '#ffffff'; circ(c, 60, 40, 30); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 8; circ(c, 60, 40, 26); c.stroke();
    c.beginPath(); c.moveTo(42, 22); c.lineTo(78, 58); c.stroke();
    dgPerson(c, 60, 34, .9, '#3a4250', '#3a4250', '#3a4250');
  },
  preserve(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#6b4226'; c.fillRect(56, 48, 8, 34); c.fillStyle = '#4f9a52'; circ(c, 60, 40, 20); c.fill(); c.fillStyle = '#6fae5c'; circ(c, 52, 34, 11); c.fill(); circ(c, 70, 38, 9); c.fill();
    c.fillStyle = '#f1cdb3';
    c.beginPath(); c.moveTo(14, 64); c.quadraticCurveTo(18, 92, 50, 98); c.lineTo(60, 98); c.lineTo(60, 86); c.quadraticCurveTo(36, 84, 30, 62); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(106, 64); c.quadraticCurveTo(102, 92, 70, 98); c.lineTo(60, 98); c.lineTo(60, 86); c.quadraticCurveTo(84, 84, 90, 62); c.closePath(); c.fill();
    c.fillStyle = '#e8b996'; for (const x of [18, 24, 96, 102]) { rr(c, x - 4, 56, 8, 14, 4); c.fill(); }
    c.fillStyle = '#ffd24a'; star(c, 98, 22, 9, 4, '#ffd24a'); star(c, 22, 30, 6, 2.6, '#ffd24a');
  },
  // ── Biến đổi khí hậu ──
  earthfever(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#3f8ee0'; circ(c, 52, 60, 38); c.fill();
    c.fillStyle = '#6fae5c'; c.beginPath(); c.moveTo(30, 40); c.quadraticCurveTo(44, 30, 52, 42); c.quadraticCurveTo(46, 54, 34, 56); c.closePath(); c.fill(); ell(c, 64, 74, 14, 10); c.fill(); ell(c, 70, 44, 7, 5); c.fill();
    c.fillStyle = 'rgba(229,72,77,.25)'; circ(c, 52, 60, 38); c.fill();
    dgThermo(c, 96, 86, 60, .9);
    dgDrop(c, 22, 30, 5, '#7ab8f0'); dgDrop(c, 82, 32, 4, '#7ab8f0');
    c.strokeStyle = '#1f2430'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.arc(44, 62, 4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.beginPath(); c.arc(60, 62, 4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.beginPath(); c.arc(52, 78, 7, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  },
  ghgas(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#9aa7b5'; c.fillRect(10, 70, 76, 34); c.fillStyle = '#8a96a3'; c.beginPath(); c.moveTo(10, 70); c.lineTo(30, 56); c.lineTo(30, 70); c.lineTo(50, 56); c.lineTo(50, 70); c.closePath(); c.fill();
    c.fillStyle = '#6b7684'; c.fillRect(62, 30, 14, 40); c.fillStyle = '#e5484d'; c.fillRect(62, 36, 14, 4);
    c.fillStyle = '#ffd24a'; for (const x of [18, 36, 54]) c.fillRect(x, 82, 10, 8);
    c.fillStyle = '#8a8f98'; circ(c, 72, 22, 10); c.fill(); circ(c, 86, 16, 13); c.fill(); circ(c, 102, 12, 11); c.fill();
    c.fillStyle = '#ffffff'; c.font = `bold 11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CO₂', 88, 17);
  },
  emission(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#e5484d'; rr(c, 30, 60, 76, 30, 10); c.fill(); c.beginPath(); c.moveTo(44, 60); c.lineTo(54, 42); c.lineTo(88, 42); c.lineTo(98, 60); c.closePath(); c.fill();
    c.fillStyle = '#bfe3f7'; c.beginPath(); c.moveTo(58, 46); c.lineTo(72, 46); c.lineTo(72, 58); c.lineTo(52, 58); c.closePath(); c.fill(); c.beginPath(); c.moveTo(76, 46); c.lineTo(86, 46); c.lineTo(92, 58); c.lineTo(76, 58); c.closePath(); c.fill();
    c.fillStyle = '#2b2b30'; circ(c, 48, 92, 10); c.fill(); circ(c, 90, 92, 10); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, 48, 92, 4); c.fill(); circ(c, 90, 92, 4); c.fill();
    c.fillStyle = '#6b7684'; c.fillRect(22, 80, 10, 5);
    c.fillStyle = 'rgba(110,118,130,.8)'; circ(c, 16, 76, 7); c.fill(); circ(c, 10, 64, 9); c.fill(); circ(c, 18, 50, 8); c.fill();
  },
  weirdweather(c) {
    shadow(c, 44, 108);
    dgSun(c, 38, 40, 16);
    c.fillStyle = '#8a96a3'; circ(c, 70, 52, 18); c.fill(); circ(c, 90, 58, 14); c.fill(); circ(c, 54, 62, 12); c.fill(); rr(c, 50, 58, 54, 16, 8); c.fill();
    skBolt(c, 78, 88, 1.1, '#ffd24a');
    c.strokeStyle = '#7ab8f0'; c.lineWidth = 2.4; for (const [x, y] of [[56, 86], [100, 84]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4, y + 12); c.stroke(); }
    c.strokeStyle = '#bfe3f7'; c.lineWidth = 2; const sx = 28, sy = 90; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; c.beginPath(); c.moveTo(sx - Math.cos(a) * 9, sy - Math.sin(a) * 9); c.lineTo(sx + Math.cos(a) * 9, sy + Math.sin(a) * 9); c.stroke(); }
  },
  wildfire(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#6b4226'; c.fillRect(30, 70, 8, 34); c.fillStyle = '#3a5a2a'; c.beginPath(); c.moveTo(34, 26); c.lineTo(54, 74); c.lineTo(14, 74); c.closePath(); c.fill();
    c.fillStyle = '#6b4226'; c.fillRect(80, 76, 7, 28); c.fillStyle = '#2f4a22'; c.beginPath(); c.moveTo(84, 40); c.lineTo(100, 80); c.lineTo(68, 80); c.closePath(); c.fill();
    c.fillStyle = '#ff6a2a'; c.beginPath(); c.moveTo(40, 104); c.quadraticCurveTo(30, 70, 50, 52); c.quadraticCurveTo(52, 66, 60, 64); c.quadraticCurveTo(58, 40, 74, 28); c.quadraticCurveTo(74, 52, 88, 58); c.quadraticCurveTo(100, 80, 86, 104); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(52, 104); c.quadraticCurveTo(48, 82, 60, 72); c.quadraticCurveTo(62, 82, 68, 80); c.quadraticCurveTo(70, 66, 76, 58); c.quadraticCurveTo(80, 76, 84, 84); c.quadraticCurveTo(86, 96, 78, 104); c.closePath(); c.fill();
    c.fillStyle = 'rgba(90,90,100,.5)'; circ(c, 78, 18, 8); c.fill(); circ(c, 92, 12, 6); c.fill();
  },
  sealevel(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#f4efe4'; c.fillRect(30, 46, 40, 40); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(24, 48); c.lineTo(50, 24); c.lineTo(76, 48); c.closePath(); c.fill();
    c.fillStyle = '#7ab8f0'; c.fillRect(38, 54, 10, 10); c.fillStyle = '#8a5a32'; c.fillRect(54, 60, 10, 26);
    c.fillStyle = 'rgba(63,142,224,.75)'; c.fillRect(6, 70, 108, 34);
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); for (let x = 6; x <= 114; x += 12) { c.moveTo(x, 70); c.quadraticCurveTo(x + 6, 66, x + 12, 70); } c.stroke();
    c.strokeStyle = '#e5484d'; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(6, 82); c.lineTo(114, 82); c.stroke(); c.setLineDash([]);
    ssArrow(c, 98, 64, 98, 30, '#e5484d', 5);
  },
  carbonzero(c) {
    shadow(c, 44, 108);
    c.strokeStyle = '#3a4250'; c.lineWidth = 4; c.beginPath(); c.moveTo(60, 30); c.lineTo(60, 96); c.moveTo(20, 42); c.lineTo(100, 42); c.stroke();
    c.fillStyle = '#3a4250'; c.beginPath(); c.moveTo(48, 100); c.lineTo(72, 100); c.lineTo(60, 92); c.closePath(); c.fill(); circ(c, 60, 28, 5); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; for (const x of [20, 100]) { c.beginPath(); c.moveTo(x, 42); c.lineTo(x - 14, 70); c.moveTo(x, 42); c.lineTo(x + 14, 70); c.stroke(); }
    c.fillStyle = '#c9d2dc'; ell(c, 20, 72, 18, 5); c.fill(); ell(c, 100, 72, 18, 5); c.fill();
    c.fillStyle = '#8a8f98'; circ(c, 14, 62, 7); c.fill(); circ(c, 24, 58, 8); c.fill(); c.fillStyle = '#ffffff'; c.font = `bold 8px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CO₂', 20, 61);
    c.fillStyle = '#6b4226'; c.fillRect(98, 56, 4, 14); c.fillStyle = '#4f9a52'; circ(c, 100, 54, 9); c.fill();
  },
  ripple(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#bfe3f7'; ell(c, 60, 82, 54, 20); c.fill();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 2.4; for (const r of [10, 22, 36, 50]) { ell(c, 60, 82, r, r * .36); c.stroke(); }
    dgDrop(c, 60, 34, 9);
    c.strokeStyle = '#7ab8f0'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 50); c.lineTo(60, 64); c.stroke();
    for (const [x, col] of [[14, '#e5484d'], [104, '#2bb35a']]) { c.fillStyle = col; c.beginPath(); c.moveTo(x - 9, 74); c.lineTo(x, 64); c.lineTo(x + 9, 74); c.closePath(); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(x - 7, 74, 14, 10); }
  },
  teamact(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#3f8ee0'; circ(c, 60, 44, 24); c.fill(); c.fillStyle = '#6fae5c'; ell(c, 52, 38, 10, 7); c.fill(); ell(c, 68, 52, 8, 6); c.fill();
    for (const [x, col] of [[22, '#e5484d'], [60, '#ffd24a'], [98, '#2bb35a']]) dgPerson(c, x, 82, .9, col);
    c.strokeStyle = '#f1cdb3'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 88); c.lineTo(52, 88); c.moveTo(68, 88); c.lineTo(90, 88); c.stroke();
    c.beginPath(); c.moveTo(14, 82); c.lineTo(36, 62); c.moveTo(106, 82); c.lineTo(84, 62); c.stroke();
  },
  // ── Rác thải và tái chế ──
  paybag(c) {
    shadow(c, 38, 108);
    c.fillStyle = '#ffffff'; c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(30, 40); c.quadraticCurveTo(18, 70, 28, 102); c.lineTo(92, 102); c.quadraticCurveTo(102, 70, 90, 40); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 54); c.quadraticCurveTo(36, 78, 42, 98); c.moveTo(80, 54); c.quadraticCurveTo(84, 78, 78, 98); c.stroke();
    c.fillStyle = '#ff8a1f'; c.fillRect(25, 64, 70, 18); c.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) c.fillRect(34 + k * 14, 70, 8, 6);
    c.fillStyle = '#ffffff'; c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(42, 41); c.lineTo(50, 22); c.lineTo(58, 36); c.lineTo(66, 20); c.lineTo(78, 41); c.stroke(); c.fill();
    c.fillStyle = '#ff8a1f'; rr(c, 44, 34, 32, 7, 3); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 98, 30, 14); c.fill(); c.strokeStyle = '#c98a10'; c.lineWidth = 2; circ(c, 98, 30, 14); c.stroke(); c.fillStyle = '#c98a10'; c.font = `bold 15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 98, 31);
  },
  foodwaste(c) {
    shadow(c, 40, 108);
    skBin(c, 60, 104, 54, 62, '#ffd24a', null);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(50, 30); c.quadraticCurveTo(40, 20, 46, 12); c.quadraticCurveTo(54, 8, 56, 18); c.quadraticCurveTo(52, 24, 56, 30); c.closePath(); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(48, 18, 6, 10);
    c.strokeStyle = '#f4efe4'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(64, 30); c.lineTo(88, 18); for (let k = 0; k < 4; k++) { c.moveTo(68 + k * 5, 28 - k * 2.5); c.lineTo(66 + k * 5, 20 - k * 2.5); c.moveTo(68 + k * 5, 28 - k * 2.5); c.lineTo(72 + k * 5, 34 - k * 2.5); } c.stroke();
    c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(88, 18); c.lineTo(96, 12); c.lineTo(96, 24); c.closePath(); c.fill();
    c.fillStyle = '#4f9a52'; ell(c, 34, 36, 8, 4); c.fill();
  },
  rinse(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#9aa7b5'; rr(c, 30, 8, 46, 12, 4); c.fill(); c.fillRect(64, 14, 12, 18); c.fillStyle = '#c9d2dc'; rr(c, 40, 2, 10, 8, 2); c.fill();
    c.strokeStyle = 'rgba(63,142,224,.8)'; c.lineWidth = 6; c.beginPath(); c.moveTo(70, 32); c.lineTo(70, 62); c.stroke();
    skBottle(c, 70, 104, 50, '#d5ecfa');
    c.fillStyle = '#7ab8f0'; for (const [x, y] of [[54, 76], [88, 72], [50, 96], [92, 94]]) { dgDrop(c, x, y, 4, '#7ab8f0'); }
    c.fillStyle = 'rgba(63,142,224,.3)'; ell(c, 70, 104, 34, 5); c.fill();
  },
  peellabel(c) {
    shadow(c, 40, 108);
    skBottle(c, 54, 104, 84, '#d5ecfa');
    c.fillStyle = '#2bb35a'; c.fillRect(39, 58, 30, 22);
    c.fillStyle = '#4fcf7a'; c.beginPath(); c.moveTo(69, 58); c.quadraticCurveTo(92, 52, 100, 64); c.quadraticCurveTo(96, 76, 78, 80); c.lineTo(69, 80); c.closePath(); c.fill();
    c.fillStyle = '#1f8a45'; c.beginPath(); c.moveTo(96, 62); c.quadraticCurveTo(104, 66, 100, 74); c.quadraticCurveTo(98, 68, 96, 62); c.fill();
    c.fillStyle = '#f1cdb3'; ell(c, 102, 66, 9, 7); c.fill(); rr(c, 100, 70, 14, 20, 6); c.fill();
  },
  dumping(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#2f3a55'; rr(c, 4, 6, 112, 60, 10); c.fill(); dgMoon(c, 24, 26, 10, '#ffd24a', '#2f3a55');
    c.fillStyle = '#ffffff'; for (const [x, y] of [[50, 16], [86, 30], [100, 14]]) { circ(c, x, y, 1.6); c.fill(); }
    for (const [x, y, col] of [[30, 98, '#3a4250'], [56, 92, '#5d6b7a'], [84, 98, '#3a4250']]) { c.fillStyle = col; ell(c, x, y, 16, 14); c.fill(); c.beginPath(); c.moveTo(x - 4, y - 12); c.lineTo(x, y - 20); c.lineTo(x + 4, y - 12); c.closePath(); c.fill(); }
    c.fillStyle = '#9aa7b5'; rr(c, 78, 44, 26, 12, 3); c.fill(); c.fillStyle = '#e5484d'; circ(c, 82, 50, 2.4); c.fill(); c.fillStyle = '#6b7684'; c.fillRect(100, 40, 4, 10);
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(18, 70); c.lineTo(46, 104); c.moveTo(46, 70); c.lineTo(18, 104); c.stroke();
  },
  overpack(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#d9b38a'; c.beginPath(); c.moveTo(12, 50); c.lineTo(108, 50); c.lineTo(104, 104); c.lineTo(16, 104); c.closePath(); c.fill();
    c.fillStyle = '#c99a6a'; c.beginPath(); c.moveTo(12, 50); c.lineTo(2, 30); c.lineTo(40, 30); c.lineTo(50, 50); c.closePath(); c.fill(); c.beginPath(); c.moveTo(108, 50); c.lineTo(118, 30); c.lineTo(80, 30); c.lineTo(70, 50); c.closePath(); c.fill();
    c.fillStyle = '#eef4fb'; for (let k = 0; k < 14; k++) { circ(c, 24 + (k % 7) * 12, 58 + Math.floor(k / 7) * 12, 6); c.fill(); }
    c.strokeStyle = '#c9d6e4'; c.lineWidth = 1; for (let k = 0; k < 14; k++) { circ(c, 24 + (k % 7) * 12, 58 + Math.floor(k / 7) * 12, 6); c.stroke(); }
    c.fillStyle = '#e5484d'; rr(c, 54, 56, 12, 12, 2); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(59, 56, 2, 12);
    ssArrow(c, 86, 24, 66, 50, '#3a4250', 3);
  },
  reusebox(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#c9d2dc'; rr(c, 18, 52, 84, 46, 10); c.fill(); c.fillStyle = '#e1e6ec'; rr(c, 18, 52, 84, 12, 6); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 14, 40, 92, 14, 6); c.fill(); c.fillStyle = '#2f6fb0'; for (const x of [22, 92]) { rr(c, x - 5, 44, 10, 14, 3); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.5)'; rr(c, 26, 68, 10, 22, 4); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 4; c.beginPath(); c.arc(60, 78, 12, Math.PI * .1, Math.PI * 1.6); c.stroke();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(58, 60); c.lineTo(68, 66); c.lineTo(58, 72); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; star(c, 96, 22, 9, 4, '#ffd24a');
  },
  upcycle(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#ff9ac1'; c.beginPath(); c.moveTo(6, 20); c.lineTo(46, 20); c.lineTo(46, 54); c.lineTo(6, 54); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 12, 30, 28, 4, 2); c.fill(); rr(c, 12, 40, 20, 4, 2); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; c.beginPath(); c.moveTo(6, 20); c.lineTo(2, 12); c.moveTo(46, 20); c.lineTo(50, 12); c.stroke();
    ssArrow(c, 40, 66, 64, 76, '#2bb35a', 5);
    c.fillStyle = '#ff9ac1'; c.beginPath(); c.moveTo(66, 60); c.lineTo(112, 60); c.lineTo(108, 106); c.lineTo(70, 106); c.closePath(); c.fill();
    c.strokeStyle = '#d0608a'; c.lineWidth = 4; c.beginPath(); c.arc(89, 60, 13, Math.PI, TAU); c.stroke();
    c.fillStyle = '#ffffff'; rr(c, 76, 76, 26, 4, 2); c.fill(); rr(c, 76, 86, 18, 4, 2); c.fill();
    c.fillStyle = '#ffd24a'; star(c, 104, 50, 7, 3, '#ffd24a');
  },
  resourceore(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#8a7a66'; c.beginPath(); c.moveTo(8, 104); c.lineTo(22, 70); c.lineTo(48, 62); c.lineTo(62, 80); c.lineTo(56, 104); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(26, 80); c.lineTo(34, 72); c.lineTo(42, 80); c.lineTo(34, 90); c.closePath(); c.fill();
    c.fillStyle = '#7ab8f0'; c.beginPath(); c.moveTo(44, 88); c.lineTo(50, 82); c.lineTo(56, 90); c.lineTo(50, 96); c.closePath(); c.fill();
    dgDrop(c, 86, 86, 13, '#2b2b30');
    c.fillStyle = '#6b4226'; c.fillRect(56, 30, 8, 30); c.fillStyle = '#4f9a52'; circ(c, 60, 24, 16); c.fill(); c.fillStyle = '#6fae5c'; circ(c, 54, 20, 8); c.fill();
    dgDrop(c, 98, 34, 8);
  },
  // ── Tiết kiệm năng lượng ──
  powersave(c) {
    shadow(c, 36, 108);
    c.fillStyle = '#fff6c4'; circ(c, 60, 46, 32); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 4; circ(c, 60, 46, 32); c.stroke();
    c.fillStyle = '#9aa7b5'; rr(c, 46, 78, 28, 8, 2); c.fill(); rr(c, 48, 88, 24, 6, 2); c.fill(); rr(c, 52, 96, 16, 6, 3); c.fill();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 70); c.quadraticCurveTo(38, 56, 50, 30); c.quadraticCurveTo(74, 30, 72, 56); c.quadraticCurveTo(68, 66, 60, 70); c.fill();
    c.strokeStyle = '#1f8a45'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 72); c.quadraticCurveTo(58, 50, 62, 36); c.stroke();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.lineCap = 'round'; for (const a of [-2.4, -1.57, -.75]) { c.beginPath(); c.moveTo(60 + Math.cos(a) * 40, 46 + Math.sin(a) * 40); c.lineTo(60 + Math.cos(a) * 50, 46 + Math.sin(a) * 50); c.stroke(); }
  },
  powerbill(c) {
    shadow(c, 38, 108);
    c.fillStyle = '#ffffff'; rr(c, 22, 10, 64, 92, 6); c.fill(); c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; rr(c, 22, 10, 64, 92, 6); c.stroke();
    c.fillStyle = '#3f8ee0'; rr(c, 22, 10, 64, 18, 6); c.fill(); c.fillRect(22, 20, 64, 8);
    skBolt(c, 54, 19, .55, '#ffd24a');
    c.fillStyle = '#c9d6e4'; for (const y of [40, 52, 64]) { rr(c, 30, y, 34, 5, 2); c.fill(); }
    c.fillStyle = '#e5484d'; c.font = `bold 16px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 40, 86); rr(c, 50, 82, 28, 8, 3); c.fill();
    ssArrow(c, 100, 44, 100, 92, '#2bb35a', 5);
  },
  standby(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#2b2b30'; rr(c, 10, 22, 76, 52, 5); c.fill(); c.fillStyle = '#3a4250'; c.fillRect(14, 26, 68, 44);
    c.fillStyle = '#9aa7b5'; c.fillRect(44, 74, 8, 10); rr(c, 32, 84, 32, 5, 2); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 80, 70, 3); c.fill(); c.fillStyle = 'rgba(229,72,77,.3)'; circ(c, 80, 70, 7); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.beginPath(); c.moveTo(48, 89); c.quadraticCurveTo(70, 104, 92, 92); c.stroke();
    c.fillStyle = '#f4f6f8'; rr(c, 94, 80, 20, 26, 4); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 1.6; rr(c, 94, 80, 20, 26, 4); c.stroke();
    c.fillStyle = '#5d6b7a'; rr(c, 88, 86, 10, 12, 2); c.fill();
    skBolt(c, 104, 64, .7, '#ffd24a');
  },
  unplug(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#f4f6f8'; rr(c, 8, 34, 40, 52, 6); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 8, 34, 40, 52, 6); c.stroke();
    c.fillStyle = '#3a4250'; circ(c, 22, 60, 3.4); c.fill(); circ(c, 34, 60, 3.4); c.fill();
    c.fillStyle = '#5d6b7a'; rr(c, 58, 48, 22, 24, 5); c.fill(); c.fillStyle = '#9aa7b5'; c.fillRect(50, 54, 9, 3); c.fillRect(50, 63, 9, 3);
    c.strokeStyle = '#3a4250'; c.lineWidth = 4; c.beginPath(); c.moveTo(80, 60); c.quadraticCurveTo(100, 62, 104, 90); c.stroke();
    c.fillStyle = '#f1cdb3'; ell(c, 70, 40, 12, 9); c.fill(); rr(c, 62, 22, 18, 22, 8); c.fill();
    ssArrow(c, 52, 96, 84, 96, '#e5484d', 4);
  },
  righttemp(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#f4f6f8'; rr(c, 22, 16, 76, 84, 14); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 3; rr(c, 22, 16, 76, 84, 14); c.stroke();
    c.fillStyle = '#2f3a55'; rr(c, 32, 28, 56, 36, 6); c.fill();
    c.fillStyle = '#7ef0b0'; c.font = `bold 22px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('20°', 60, 47);
    c.fillStyle = '#3f8ee0'; circ(c, 44, 82, 8); c.fill(); c.fillStyle = '#e5484d'; circ(c, 76, 82, 8); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(40, 81, 8, 2); c.fillRect(72, 81, 8, 2); c.fillRect(75, 78, 2, 8);
    c.fillStyle = '#2bb35a'; circ(c, 98, 20, 10); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(93, 20); c.lineTo(97, 24); c.lineTo(104, 15); c.stroke();
  },
  solarpanel(c) {
    shadow(c, 46, 108);
    dgSun(c, 92, 24, 12);
    c.fillStyle = '#9aa7b5'; c.fillRect(56, 80, 6, 22); rr(c, 40, 100, 38, 5, 2); c.fill();
    c.fillStyle = '#2f4f8a'; c.beginPath(); c.moveTo(14, 84); c.lineTo(100, 84); c.lineTo(88, 44); c.lineTo(26, 44); c.closePath(); c.fill();
    c.strokeStyle = '#7ab8f0'; c.lineWidth = 1.4; for (let k = 1; k < 4; k++) { const y = 44 + k * 10; c.beginPath(); c.moveTo(26 - (k * 10) * .3, y); c.lineTo(88 + (k * 10) * .3, y); c.stroke(); }
    for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(26 + k * 12.4, 44); c.lineTo(14 + k * 17.2, 84); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(40, 44); c.lineTo(50, 44); c.lineTo(36, 84); c.lineTo(26, 84); c.closePath(); c.fill();
  },
  renewable(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#c9d2dc'; c.beginPath(); c.moveTo(42, 104); c.lineTo(45, 40); c.lineTo(48, 40); c.lineTo(51, 104); c.closePath(); c.fill();
    for (let k = 0; k < 3; k++) { c.save(); c.translate(46, 38); c.rotate(k * TAU / 3 + .3); c.fillStyle = '#ffffff'; c.strokeStyle = '#8a96a3'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(7, -14, 3, -32); c.lineTo(-3, -31); c.quadraticCurveTo(-3, -14, 0, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle = '#6b7684'; circ(c, 46, 38, 4.4); c.fill();
    dgSun(c, 94, 28, 12);
    dgDrop(c, 92, 84, 12);
    c.fillStyle = '#6fae5c'; ell(c, 46, 104, 30, 5); c.fill();
  },
  powerconsume(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#dfe5ea'; rr(c, 22, 14, 76, 90, 10); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; rr(c, 22, 14, 76, 90, 10); c.stroke();
    c.fillStyle = '#ffffff'; circ(c, 60, 50, 26); c.fill(); c.strokeStyle = '#3a4250'; c.lineWidth = 2; circ(c, 60, 50, 26); c.stroke();
    c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; for (let k = 0; k < 9; k++) { const a = Math.PI * (.8 + k * .175); c.beginPath(); c.moveTo(60 + Math.cos(a) * 18, 50 + Math.sin(a) * 18); c.lineTo(60 + Math.cos(a) * 23, 50 + Math.sin(a) * 23); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 50); c.lineTo(76, 38); c.stroke(); c.fillStyle = '#3a4250'; circ(c, 60, 50, 3.4); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, 38, 82, 44, 12, 3); c.fill(); c.fillStyle = '#7ef0b0'; for (let k = 0; k < 5; k++) c.fillRect(42 + k * 8, 85, 5, 6);
    skBolt(c, 34, 30, .6, '#ffd24a');
  },
  insulate(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#ffd24a'; c.fillRect(20, 46, 80, 58); c.fillStyle = '#f4efe4'; c.fillRect(30, 54, 60, 50);
    c.fillStyle = '#ff9ac1'; for (let y = 50; y < 104; y += 8) { c.fillRect(20, y, 10, 4); c.fillRect(90, y, 10, 4); }
    c.fillStyle = '#8a5a32'; c.beginPath(); c.moveTo(12, 50); c.lineTo(60, 12); c.lineTo(108, 50); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(26, 50); c.lineTo(60, 24); c.lineTo(94, 50); c.closePath(); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.lineCap = 'round'; for (const y of [66, 84]) { c.beginPath(); c.moveTo(48, y); c.quadraticCurveTo(66, y - 6, 80, y); c.stroke(); c.beginPath(); c.moveTo(80, y); c.lineTo(74, y - 5); c.moveTo(80, y); c.lineTo(73, y + 3); c.stroke(); }
    c.strokeStyle = '#3f8ee0'; for (const y of [70, 92]) { c.beginPath(); c.moveTo(116, y); c.lineTo(104, y); c.stroke(); c.beginPath(); c.moveTo(104, y); c.lineTo(110, y - 5); c.moveTo(104, y); c.lineTo(110, y + 5); c.stroke(); }
  }
});

// ───── nhà cửa, đồ vật ─────
Object.assign(ART, {
  // cổng vào núi Seorak: cột gỗ, mái ngói, biển tên núi
  skSeorakGate(c) {
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 0, 4, 140, 10); c.fill();
    for (const x of [-118, -62, 62, 118]) {
      c.fillStyle = '#9aa0a8'; rr(c, x - 14, -14, 28, 16, 3); c.fill(); c.fillStyle = '#b8bec5'; rr(c, x - 14, -14, 28, 5, 3); c.fill();
      c.fillStyle = '#8a4a2a'; c.fillRect(x - 8, -170, 16, 158); c.fillStyle = '#a8603a'; c.fillRect(x - 8, -170, 5, 158);
    }
    c.fillStyle = '#2f6a5a'; c.fillRect(-132, -180, 264, 14); c.fillStyle = '#3f8a6a'; c.fillRect(-132, -180, 264, 4);
    c.fillStyle = '#d6a650'; for (let x = -124; x <= 124; x += 16) c.fillRect(x - 3, -178, 6, 9);
    c.fillStyle = '#8a4a2a'; c.fillRect(-132, -150, 264, 8);
    dgRoof(c, 0, -180, 300, 42, '#3e4a56');
    c.fillStyle = '#5a3a24'; rr(c, -58, -176, 116, 34, 4); c.fill();
    koSign(c, 0, -159, 104, 26, '#f4e6c8', '#3a2a20', '설악산', 19);
    // hàng rào gỗ thấp hai bên
    c.fillStyle = '#a8703f'; for (const s of [-1, 1]) { c.fillRect(s * 128 - (s > 0 ? 0 : 22), -40, 22, 5); c.fillRect(s * 128 - (s > 0 ? 0 : 22), -24, 22, 5); }
  },
  // biển cẩn thận cháy rừng
  skFireSign(c) {
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 0, 3, 34, 6); c.fill();
    c.fillStyle = '#8a96a3'; c.fillRect(-26, -64, 5, 64); c.fillRect(21, -64, 5, 64);
    c.fillStyle = '#ffffff'; rr(c, -36, -104, 72, 58, 5); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 3; rr(c, -36, -104, 72, 58, 5); c.stroke();
    koSign(c, 0, -92, 64, 18, '#e5484d', '#ffffff', '산불 조심', 12);
    c.fillStyle = '#ff6a2a'; c.beginPath(); c.moveTo(-10, -52); c.quadraticCurveTo(-14, -66, -4, -76); c.quadraticCurveTo(-2, -68, 2, -68); c.quadraticCurveTo(2, -74, 8, -78); c.quadraticCurveTo(14, -64, 10, -52); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-5, -52); c.quadraticCurveTo(-6, -60, 0, -66); c.quadraticCurveTo(6, -60, 5, -52); c.closePath(); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-20, -52); c.lineTo(20, -52); c.stroke();
  },
  // tảng đá rung trên ghềnh đá granite
  skRockingRock(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 88, 12); c.fill();
    c.fillStyle = '#a8adb5'; c.beginPath(); c.moveTo(-86, 2); c.quadraticCurveTo(-80, -30, -40, -36); c.lineTo(50, -38); c.quadraticCurveTo(84, -30, 88, 2); c.closePath(); c.fill();
    c.fillStyle = '#c4c9d0'; c.beginPath(); c.moveTo(-70, -26); c.quadraticCurveTo(-30, -40, 50, -38); c.quadraticCurveTo(74, -32, 78, -20); c.quadraticCurveTo(10, -28, -70, -26); c.fill();
    c.strokeStyle = 'rgba(80,90,100,.35)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-50, -10); c.lineTo(-30, -4); c.moveTo(30, -18); c.lineTo(46, -6); c.stroke();
    c.save(); c.translate(4, -38); c.rotate(-.06);
    c.fillStyle = 'rgba(40,50,70,.25)'; ell(c, 0, 0, 34, 6); c.fill();
    c.fillStyle = '#9aa0a8'; c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-48, -8, -46, -50); c.quadraticCurveTo(-40, -86, 0, -88); c.quadraticCurveTo(42, -86, 46, -48); c.quadraticCurveTo(46, -10, 8, 0); c.closePath(); c.fill();
    c.fillStyle = '#b8bec5'; c.beginPath(); c.moveTo(-34, -60); c.quadraticCurveTo(-26, -82, 2, -84); c.quadraticCurveTo(-18, -70, -22, -40); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(70,80,90,.4)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(12, -80); c.quadraticCurveTo(20, -50, 30, -30); c.moveTo(-30, -30); c.lineTo(-16, -18); c.stroke();
    c.fillStyle = '#7a8a5a'; ell(c, -30, -8, 8, 3); c.fill();
    c.restore();
    skLeaf(c, -62, -36, 6, '#e5484d', .5); skLeaf(c, 70, -34, 5, '#ff9f43', -.4);
  },
  // trạm quan trắc khí hậu: nhà trắng, mái vòm radar, hộp đo nhiệt, cột đo gió
  skWeatherStation(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 118, 10); c.fill();
    c.fillStyle = '#b9bec5'; rr(c, -112, -10, 200, 10, 3); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-104, -132, 184, 122); c.fillStyle = '#e1e6ec'; c.fillRect(-104, -132, 10, 122);
    c.fillStyle = '#3f6fb0'; c.fillRect(-104, -138, 184, 8);
    c.fillStyle = '#bfe3f7'; for (const x of [-84, -40]) { c.fillRect(x, -112, 32, 26); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x + 4, -112, 6, 26); c.fillStyle = '#bfe3f7'; }
    c.fillStyle = '#3a4250'; c.fillRect(10, -76, 40, 66); c.fillStyle = '#9fd6e8'; c.fillRect(14, -72, 32, 62); c.fillStyle = '#ffffff'; c.fillRect(29, -72, 2, 62);
    c.fillStyle = '#d5dce4'; c.fillRect(-60, -150, 44, 14); c.fillStyle = '#f4f6f8'; c.beginPath(); c.arc(-38, -150, 26, Math.PI, TAU); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 1.4; c.beginPath(); c.arc(-38, -150, 26, Math.PI, TAU); c.stroke();
    c.strokeStyle = '#d5dce4'; c.lineWidth = 1; for (const a of [1.3, 1.6, 1.9]) { c.beginPath(); c.moveTo(-38, -150); c.lineTo(-38 + Math.cos(Math.PI * a) * 26, -150 + Math.sin(Math.PI * a) * 26); c.stroke(); }
    // cột đo gió
    c.fillStyle = '#9aa7b5'; c.fillRect(82, -198, 4, 198); c.strokeStyle = '#c9d2dc'; c.lineWidth = 1; for (let y = -190; y < 0; y += 14) { c.beginPath(); c.moveTo(80, y); c.lineTo(88, y + 14); c.stroke(); }
    // hộp đo nhiệt độ có cửa chớp
    c.fillStyle = '#8a96a3'; c.fillRect(96, -44, 3, 44); c.fillRect(110, -44, 3, 44);
    c.fillStyle = '#ffffff'; rr(c, 90, -76, 28, 34, 2); c.fill(); c.strokeStyle = '#d5dce4'; c.lineWidth = 1.2; for (let y = -72; y < -44; y += 5) { c.beginPath(); c.moveTo(92, y); c.lineTo(116, y + 2); c.stroke(); }
    c.fillStyle = '#e1e6ec'; c.beginPath(); c.moveTo(86, -76); c.lineTo(104, -86); c.lineTo(122, -76); c.closePath(); c.fill();
    // tấm pin nhỏ
    c.fillStyle = '#2f4f8a'; c.beginPath(); c.moveTo(-100, -138); c.lineTo(-70, -138); c.lineTo(-76, -152); c.lineTo(-96, -152); c.closePath(); c.fill();
  },
  // cổng chợ du lịch hải sản: vòm xanh, cá và mực trang trí
  skMarketGate(c) {
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 0, 4, 136, 9); c.fill();
    for (const x of [-120, 120]) {
      c.fillStyle = '#8a96a3'; rr(c, x - 14, -12, 28, 14, 3); c.fill();
      c.fillStyle = '#2f6fb0'; c.fillRect(x - 9, -168, 18, 158); c.fillStyle = '#4f8fd0'; c.fillRect(x - 9, -168, 5, 158);
    }
    c.fillStyle = '#2f6fb0'; c.beginPath(); c.moveTo(-136, -150); c.quadraticCurveTo(0, -210, 136, -150); c.lineTo(136, -132); c.quadraticCurveTo(0, -190, -136, -132); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-130, -146); c.quadraticCurveTo(0, -202, 130, -146); c.lineTo(130, -142); c.quadraticCurveTo(0, -198, -130, -142); c.closePath(); c.fill();
    koSign(c, 0, -160, 150, 28, '#ffffff', '#1f4f8a', '관광수산시장', 16);
    // cá và mực trang trí hai bên
    c.fillStyle = '#ff9f43'; ell(c, -104, -172, 16, 8); c.fill(); c.beginPath(); c.moveTo(-90, -172); c.lineTo(-80, -180); c.lineTo(-80, -164); c.closePath(); c.fill(); c.fillStyle = '#1f2430'; circ(c, -112, -174, 1.8); c.fill();
    c.fillStyle = '#f0d2a8'; c.beginPath(); c.moveTo(104, -192); c.lineTo(96, -180); c.lineTo(96, -164); c.quadraticCurveTo(104, -160, 112, -164); c.lineTo(112, -180); c.closePath(); c.fill();
    c.strokeStyle = '#d9a46a'; c.lineWidth = 1.6; for (let j = -2; j <= 2; j++) { c.beginPath(); c.moveTo(104 + j * 3, -162); c.quadraticCurveTo(104 + j * 4, -154, 104 + j * 5, -148); c.stroke(); }
    // dây đèn lồng
    c.strokeStyle = '#3a4250'; c.lineWidth = 1; c.beginPath(); c.moveTo(-110, -128); c.quadraticCurveTo(0, -112, 110, -128); c.stroke();
    for (let k = 0; k < 7; k++) { const x = -90 + k * 30, y = -124 + Math.sin(k / 6 * Math.PI) * 10; c.fillStyle = k % 2 ? '#e5484d' : '#ffd24a'; ell(c, x, y + 6, 5, 7); c.fill(); }
  },
  // tiệm gà rán sốt cay ngọt: biển đỏ vàng, hộp giấy xếp chồng
  skChickenShop(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 116, 9); c.fill();
    c.fillStyle = '#efe6d8'; c.fillRect(-108, -172, 216, 162); c.fillStyle = '#e1d6c4'; c.fillRect(-108, -172, 10, 162);
    c.fillStyle = '#e5484d'; c.fillRect(-112, -180, 224, 10);
    koSign(c, 0, -150, 132, 34, '#ffd24a', '#b8261e', '닭강정', 22);
    c.fillStyle = '#e5484d'; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-108 + i * 24, -122); c.lineTo(-84 + i * 24, -122); c.lineTo(-84 + i * 24, -112); c.quadraticCurveTo(-96 + i * 24, -104, -108 + i * 24, -112); c.closePath(); c.fill(); }
    c.fillStyle = '#ffffff'; for (let i = 0; i < 9; i += 2) { c.beginPath(); c.moveTo(-108 + i * 24, -122); c.lineTo(-84 + i * 24, -122); c.lineTo(-84 + i * 24, -112); c.quadraticCurveTo(-96 + i * 24, -104, -108 + i * 24, -112); c.closePath(); c.fill(); }
    c.fillStyle = '#3a4250'; c.fillRect(-96, -104, 192, 60); c.fillStyle = '#ffe7b8'; c.fillRect(-92, -100, 184, 56);
    c.fillStyle = '#c9b8a0'; rr(c, -100, -48, 200, 38, 4); c.fill(); c.fillStyle = '#b5a088'; c.fillRect(-100, -48, 200, 6);
    // hộp gà sốt xếp chồng
    for (const [x, y] of [[-70, -48], [-40, -48], [-55, -64], [30, -48], [60, -48], [45, -64]]) {
      c.fillStyle = '#ffffff'; rr(c, x - 14, y - 14, 28, 14, 2); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(x - 14, y - 10, 28, 4);
    }
    c.fillStyle = '#c0392b'; for (let k = 0; k < 10; k++) { circ(c, -12 + (k % 5) * 7, -56 - Math.floor(k / 5) * 6, 4); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.4)'; for (let k = 0; k < 10; k++) { circ(c, -13 + (k % 5) * 7, -57 - Math.floor(k / 5) * 6, 1.4); c.fill(); }
    c.fillStyle = '#9aa7b5'; ell(c, 4, -50, 26, 6); c.fill();
  },
  // giàn phơi mực bằng gỗ (mực vẽ riêng để đung đưa)
  skSquidRack(c) {
    c.fillStyle = 'rgba(40,50,70,.16)'; ell(c, 0, 3, 84, 7); c.fill();
    c.fillStyle = '#8a5a32'; for (const x of [-80, 80]) { c.fillRect(x - 3, -100, 6, 100); }
    c.fillRect(-84, -104, 168, 6);
    c.strokeStyle = '#5d4a3a'; c.lineWidth = 1.4; for (const y of [-86, -52]) { c.beginPath(); c.moveTo(-80, y); c.lineTo(80, y); c.stroke(); }
    c.strokeStyle = '#a8703f'; c.lineWidth = 3; c.beginPath(); c.moveTo(-80, -10); c.lineTo(-100, 0); c.moveTo(80, -10); c.lineTo(100, 0); c.stroke();
  },
  // nhà nghỉ gỗ hai tầng, mái lợp pin mặt trời
  skPension(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 126, 10); c.fill();
    c.fillStyle = '#b9bec5'; rr(c, -122, -10, 244, 10, 3); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(-108, -122, 216, 112);
    c.fillStyle = '#b07a4a'; for (let y = -118; y < -10; y += 10) c.fillRect(-108, y, 216, 2);
    c.fillStyle = '#8a5a32'; c.fillRect(-108, -66, 216, 6);
    // ban công tầng hai
    c.fillStyle = '#ffffff'; for (let x = -100; x <= 100; x += 10) c.fillRect(x, -84, 2.4, 18); c.fillRect(-104, -86, 208, 3);
    c.fillStyle = '#bfe3f7'; for (const x of [-84, -20, 44]) { c.fillRect(x, -114, 40, 26); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x + 4, -114, 8, 26); c.fillStyle = '#bfe3f7'; }
    c.fillStyle = '#8a5a32'; c.fillRect(-18, -56, 36, 46); c.fillStyle = '#a8703f'; c.fillRect(-14, -52, 28, 42); c.fillStyle = '#ffd24a'; circ(c, 8, -32, 2); c.fill();
    c.fillStyle = '#bfe3f7'; for (const x of [-86, 46]) { c.fillRect(x, -54, 40, 28); }
    for (const x of [-100, 100]) { c.fillStyle = '#8a96a3'; rr(c, x - 9, -22, 18, 12, 3); c.fill(); c.fillStyle = '#e5484d'; circ(c, x - 4, -28, 5); c.fill(); c.fillStyle = '#ff9f43'; circ(c, x + 4, -27, 5); c.fill(); }
    // mái nghiêng phủ pin mặt trời
    c.fillStyle = '#5a3a24'; c.beginPath(); c.moveTo(-124, -118); c.lineTo(124, -118); c.lineTo(104, -176); c.lineTo(-104, -176); c.closePath(); c.fill();
    c.fillStyle = '#2f4f8a'; c.beginPath(); c.moveTo(-112, -120); c.lineTo(112, -120); c.lineTo(96, -172); c.lineTo(-96, -172); c.closePath(); c.fill();
    c.strokeStyle = '#7ab8f0'; c.lineWidth = 1.2;
    for (let k = 1; k < 4; k++) { const y = -120 - k * 13, w = 112 - k * 4; c.beginPath(); c.moveTo(-w, y); c.lineTo(w, y); c.stroke(); }
    for (let k = -5; k <= 5; k++) { c.beginPath(); c.moveTo(k * 20.4, -120); c.lineTo(k * 17.4, -172); c.stroke(); }
    c.fillStyle = '#8a5a32'; c.fillRect(-108, -180, 216, 6);
    c.fillStyle = '#9aa7b5'; c.fillRect(70, -206, 12, 28); c.fillStyle = '#6b7684'; c.fillRect(68, -208, 16, 4);
  },
  // điểm thu gom rác có mái: thùng giấy, thủy tinh, nhựa, lon, rác thức ăn
  skRecycleStation(c) {
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 0, 4, 108, 8); c.fill();
    c.fillStyle = '#c9c2b4'; rr(c, -106, -8, 212, 10, 3); c.fill();
    c.fillStyle = '#8a96a3'; for (const x of [-98, 98]) c.fillRect(x - 3, -122, 6, 116);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(-112, -116); c.lineTo(112, -116); c.lineTo(100, -138); c.lineTo(-100, -138); c.closePath(); c.fill();
    c.fillStyle = '#1f8a45'; c.fillRect(-112, -118, 224, 4);
    c.fillStyle = '#dfe5ea'; c.fillRect(-94, -110, 188, 6);
    skBin(c, -72, -6, 30, 52, '#3f8ee0', 'paper'); skBin(c, -36, -6, 30, 52, '#2bb35a', 'glass'); skBin(c, 0, -6, 30, 52, '#ffd24a', 'plastic'); skBin(c, 36, -6, 30, 52, '#8a96a3', 'can'); skBin(c, 72, -6, 30, 52, '#ff8a1f', 'food');
    // túi rác trả phí và thùng giấy đã gấp
    c.fillStyle = '#f4f6f8'; ell(c, 108, -14, 12, 14); c.fill(); c.fillStyle = '#ff8a1f'; c.fillRect(97, -18, 22, 5); c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(104, -26); c.lineTo(108, -34); c.lineTo(112, -26); c.closePath(); c.fill();
    c.fillStyle = '#d9b38a'; for (let k = 0; k < 3; k++) { c.fillRect(-124, -10 - k * 6, 22, 5); }
  },
  // nhà thấp làng Abai (hai kiểu)
  skAbaiHouse(c) { skAbaiHouseDraw(c, 0); },
  skAbaiHouse2(c) { skAbaiHouseDraw(c, 1); },
  // cổng gỗ làng Abai
  skAbaiArch(c) {
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 0, 3, 74, 6); c.fill();
    c.fillStyle = '#8a5a32'; for (const x of [-62, 62]) { c.fillRect(x - 6, -128, 12, 128); c.fillStyle = '#a8703f'; c.fillRect(x - 6, -128, 4, 128); c.fillStyle = '#8a5a32'; }
    c.fillStyle = '#6b4226'; c.fillRect(-76, -138, 152, 12); c.fillRect(-70, -110, 140, 6);
    c.fillStyle = '#5a3a24'; rr(c, -56, -134, 112, 26, 3); c.fill();
    koSign(c, 0, -121, 104, 20, '#f4e6c8', '#3a2a20', '아바이마을', 14);
  },
  // bến phà kéo dây: sàn gỗ, cột buộc dây, biển tên
  skFerryDock(c) {
    c.fillStyle = 'rgba(20,50,70,.2)'; ell(c, 0, 30, 56, 8); c.fill();
    c.fillStyle = '#8a5a32'; rr(c, -50, -6, 100, 34, 3); c.fill();
    c.fillStyle = '#a8703f'; for (let x = -48; x < 50; x += 12) c.fillRect(x, -4, 10, 30);
    c.fillStyle = '#6b4226'; for (const x of [-46, 46]) c.fillRect(x - 3, -6, 6, 42);
    c.fillStyle = '#5d4a3a'; c.fillRect(-4, -40, 8, 46); c.strokeStyle = '#d6a650'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -20); c.lineTo(0, 40); c.stroke();
    c.fillStyle = '#8a96a3'; c.fillRect(30, -70, 4, 64);
    koSign(c, 32, -76, 50, 22, '#1f4f8a', '#ffffff', '갯배', 14);
  },
  // đình Yeonggeumjeong trên ghềnh đá ngoài biển
  skYeonggeumjeong(c) {
    c.fillStyle = 'rgba(20,50,70,.25)'; ell(c, 0, 8, 104, 14); c.fill();
    c.fillStyle = '#5d6470'; c.beginPath(); c.moveTo(-100, 8); c.quadraticCurveTo(-96, -30, -60, -44); c.lineTo(-20, -52); c.lineTo(30, -50); c.quadraticCurveTo(84, -40, 100, 8); c.closePath(); c.fill();
    c.fillStyle = '#7a828e'; c.beginPath(); c.moveTo(-84, -26); c.quadraticCurveTo(-60, -46, -20, -50); c.lineTo(30, -48); c.quadraticCurveTo(70, -40, 82, -22); c.quadraticCurveTo(0, -36, -84, -26); c.fill();
    c.strokeStyle = 'rgba(40,46,56,.5)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-60, -10); c.lineTo(-40, 4); c.moveTo(40, -30); c.lineTo(56, -6); c.moveTo(-10, -40); c.lineTo(0, -20); c.stroke();
    // nền và cột đình
    c.fillStyle = '#c9c2b4'; rr(c, -48, -60, 96, 10, 2); c.fill();
    for (const x of [-38, -13, 13, 38]) { c.fillStyle = '#b8323f'; c.fillRect(x - 3, -128, 6, 70); }
    c.fillStyle = '#2f6a5a'; c.fillRect(-46, -134, 92, 9); c.fillStyle = '#d6a650'; for (let x = -40; x <= 40; x += 10) c.fillRect(x - 2, -133, 4, 6);
    c.fillStyle = '#b8323f'; c.fillRect(-44, -86, 88, 4);
    dgRoof(c, 0, -134, 130, 34, '#3e4a56');
    c.fillStyle = '#5a3a24'; rr(c, -30, -128, 60, 18, 2); c.fill();
    koSign(c, 0, -119, 54, 14, '#f4e6c8', '#3a2a20', '영금정', 10);
  },
  // hàng rào dây thừng dọc đường mòn
  skRopeFence(c) {
    c.fillStyle = '#6b4226'; for (const x of [-60, 0, 60]) { c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, x, 2, 6, 2); c.fill(); c.fillStyle = '#6b4226'; c.fillRect(x - 3, -30, 6, 31); c.fillStyle = '#8a5a32'; c.fillRect(x - 3, -30, 6, 4); }
    c.strokeStyle = '#d6a650'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-60, -24); c.quadraticCurveTo(-30, -14, 0, -24); c.quadraticCurveTo(30, -14, 60, -24); c.stroke();
  },
  // biển cấm vào (vòng đỏ gạch chéo, không chữ)
  skNoEntry(c) {
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 10, 3); c.fill();
    c.fillStyle = '#8a96a3'; c.fillRect(-2, -50, 4, 50);
    c.fillStyle = '#ffffff'; circ(c, 0, -60, 14); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 4; circ(c, 0, -60, 12); c.stroke();
    c.beginPath(); c.moveTo(-8, -68); c.lineTo(8, -52); c.stroke();
    dgPerson(c, 0, -62, .45, '#3a4250', '#3a4250', '#3a4250');
  },
  // sơn dương đuôi dài
  sanyang(c, t, moving) {
    const st = moving ? Math.sin(t * 8) : 0, graze = !moving && Math.sin(t * .6) > .5, look = !moving && !graze && Math.sin(t * .6) < -.6;
    c.fillStyle = 'rgba(30,30,20,.18)'; ell(c, 0, 1, 18, 3.4); c.fill();
    c.fillStyle = '#4a3e34';
    c.save(); c.translate(-11, -10); c.rotate(st * .35); c.fillRect(-1.6, 0, 3.4, 11); c.restore();
    c.save(); c.translate(-6, -10); c.rotate(-st * .35); c.fillRect(-1.6, 0, 3.4, 11); c.restore();
    c.save(); c.translate(8, -10); c.rotate(-st * .35); c.fillRect(-1.6, 0, 3.4, 11); c.restore();
    c.save(); c.translate(12, -10); c.rotate(st * .35); c.fillRect(-1.6, 0, 3.4, 11); c.restore();
    c.fillStyle = '#8a7a66'; ell(c, 0, -15, 16, 8); c.fill();
    c.fillStyle = '#5d4e40'; c.beginPath(); c.moveTo(-14, -21); c.quadraticCurveTo(0, -25, 14, -21); c.quadraticCurveTo(0, -22, -14, -19); c.fill();
    c.strokeStyle = '#3a3028'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-15, -16); c.quadraticCurveTo(-21, -12 + st, -20, -6); c.stroke();
    let hx = 17, hy = -26;
    if (graze) { hx = 20; hy = -8; } else if (look) { hx = 15; hy = -30; }
    c.strokeStyle = '#8a7a66'; c.lineWidth = 7; c.beginPath(); c.moveTo(10, -18); c.lineTo(hx - 2, hy + 3); c.stroke();
    c.fillStyle = '#9a8a76'; ell(c, hx, hy, 6.4, 5); c.fill();
    c.fillStyle = '#f4efe4'; ell(c, hx - 1, hy + 4, 4, 2.6); c.fill();
    c.fillStyle = '#5d4e40'; ell(c, hx + 4.4, hy + 1, 2.6, 2.2); c.fill();
    c.fillStyle = '#2b2128'; c.beginPath(); c.moveTo(hx - 3, hy - 4); c.quadraticCurveTo(hx - 4, hy - 12, hx, hy - 11); c.lineTo(hx - 1, hy - 4); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(hx + 1, hy - 4); c.quadraticCurveTo(hx + 1, hy - 12, hx + 4, hy - 10); c.lineTo(hx + 2.4, hy - 3.4); c.closePath(); c.fill();
    c.fillStyle = '#7a6a56'; ell(c, hx - 5, hy - 3, 2.6, 1.6); c.fill();
    c.fillStyle = '#1f1a1d'; circ(c, hx + 1.4, hy - 1, 1); c.fill();
    if (graze) { c.fillStyle = '#6fae5c'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(hx + 2 + k * 2, hy + 6); c.lineTo(hx + 3 + k * 2, hy + 1); c.lineTo(hx + 4 + k * 2, hy + 6); c.closePath(); c.fill(); } }
  }
});
function skAbaiHouseDraw(c, v) {
  c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 84, 8); c.fill();
  c.fillStyle = v ? '#e8dcc8' : '#dfe3e6'; c.fillRect(-74, -78, 148, 78);
  c.fillStyle = 'rgba(120,110,100,.18)'; for (let k = 0; k < 5; k++) c.fillRect(-74, -70 + k * 14, 148, 1.4);
  const roof = v ? '#e07a3a' : '#3f6fb0';
  c.fillStyle = shade(roof, -.25); c.beginPath(); c.moveTo(-86, -74); c.lineTo(86, -74); c.lineTo(70, -112); c.lineTo(-70, -112); c.closePath(); c.fill();
  c.fillStyle = roof; c.beginPath(); c.moveTo(-82, -78); c.lineTo(82, -78); c.lineTo(68, -110); c.lineTo(-68, -110); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1.4; for (let x = -76; x < 80; x += 9) { c.beginPath(); c.moveTo(x, -78); c.lineTo(x * .86, -110); c.stroke(); }
  c.fillStyle = '#6b4226'; c.fillRect(-20, -54, 40, 54); c.fillStyle = '#bfe3f7'; c.fillRect(-16, -50, 14, 20); c.fillRect(2, -50, 14, 20);
  c.fillStyle = '#9fd6e8'; c.fillRect(-60, -60, 28, 22); c.fillRect(34, -60, 28, 22); c.fillStyle = '#ffffff'; c.fillRect(-47, -60, 2, 22); c.fillRect(47, -60, 2, 22);
  if (v) {
    // nồi hấp dồi bốc hơi, bàn nhỏ, ghế nhựa
    c.fillStyle = '#c9d2dc'; rr(c, 40, -32, 34, 22, 4); c.fill(); c.fillStyle = '#e1e6ec'; ell(c, 57, -32, 18, 5); c.fill(); c.fillStyle = '#9aa7b5'; c.fillRect(54, -40, 6, 6);
    c.fillStyle = '#3a4250'; c.fillRect(42, -10, 4, 10); c.fillRect(68, -10, 4, 10);
    c.fillStyle = '#c9b8a0'; rr(c, -74, -30, 44, 8, 2); c.fill(); c.fillStyle = '#8a5a32'; c.fillRect(-70, -22, 3, 22); c.fillRect(-37, -22, 3, 22);
    c.fillStyle = '#ffffff'; ell(c, -52, -32, 12, 4); c.fill(); c.fillStyle = '#7a3a2a'; for (let k = 0; k < 4; k++) { ell(c, -58 + k * 4, -33, 2.2, 1.6); c.fill(); }
    for (const [x, col] of [[-86, '#3f8ee0'], [-18, '#e5484d']]) { c.fillStyle = col; rr(c, x - 8, -14, 16, 4, 2); c.fill(); c.fillRect(x - 6, -10, 2, 10); c.fillRect(x + 4, -10, 2, 10); }
  } else {
    // dây phơi đồ và chậu cây
    c.strokeStyle = '#5d4a3a'; c.lineWidth = 1; c.beginPath(); c.moveTo(-74, -66); c.lineTo(-96, -60); c.stroke();
    c.fillStyle = '#8a96a3'; rr(c, 56, -16, 22, 16, 3); c.fill(); c.fillStyle = '#4f9a52'; ell(c, 67, -20, 12, 9); c.fill();
    c.fillStyle = '#c96a3a'; rr(c, -84, -14, 16, 14, 3); c.fill(); c.fillStyle = '#e5484d'; circ(c, -76, -18, 6); c.fill();
  }
}
