// Hình vẽ cho Vùng 23 (Daegu giữa mùa hè): bác sĩ Mina mặc áo blouse đeo ống nghe, anh Junseo huấn luyện viên cầm tạ tay, chị Seoyeon chuyên viên tư vấn ôm cuốn sổ, chú Dongsu nhân viên phường cầm quạt giấy, ông Jeongman bán dược liệu ôm bó thảo dược; trung tâm khám sức khỏe, cổng chợ thuốc Bắc, tiệm dược liệu mái ngói có tủ thuốc nhiều ngăn, trung tâm tư vấn tâm lý, trung tâm phường có điểm tránh nóng, ô che nắng ở chỗ qua đường, cột phun sương, dụng cụ tập ngoài trời, gác chuông Dalgubeol, quầy bánh bao dẹt, suối Sincheon có cầu đá, vịt, cò trắng và cò xám
Object.assign(LOOK, {
  drseo: { skin: '#f6d3bb', hair: '#2b2128', style: 'bob', top: '#9fd6c9', bot: '#5d6b7a', labcoat: true, steth: true, clipboard: true },
  trainerbae: { skin: '#e8b996', hair: '#1f1a1d', style: 'spiky', top: '#e5484d', bot: '#2f3a55', headband: '#ffffff', dumbbell: true },
  counselmin: { skin: '#f8d5bd', hair: '#5a3a2a', style: 'long', top: '#c9b8e8', bot: '#f4efe4', book: true, glasses: true },
  shelterkang: { skin: '#e8b996', hair: '#3a3030', style: 'short', top: '#f4efe4', bot: '#5d6b7a', vest: '#2f5d9e', fan: true, nametag: true },
  herbmaster: { skin: '#ecc3a3', hair: '#e8e4de', style: 'short', top: '#d9c8a8', bot: '#6b5a48', beard: true, herbBundle: true, iconS: 1.8 },
  dg1: { skin: '#f8d5bd', hair: '#3a2420', style: 'long', top: '#ffffff', bot: '#8fb8e8', parasol: '#ff9ac1', bag: '#d9b38a' },
  dg2: { skin: '#e8b996', hair: '#231c1c', style: 'short', top: '#7ab8f0', bot: '#c9b8a0', fan: true },
  dg3: { skin: '#f9d8c2', hair: '#2b2020', style: 'pony', top: '#ffd24a', bot: '#ff9ac1', kid: true, icecream: true },
  dg4: { skin: '#f1cdb3', hair: '#3a2a2a', style: 'curly', top: '#b38cf0', bot: '#2f3a55', sunhat: '#ffffff' },
  dg5: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#3f8ee0', bot: '#1f2430', cap: '#ffffff' },
  dg6: { skin: '#e8c0a0', hair: '#cfc9c2', style: 'short', top: '#f4efe4', bot: '#6b5a48', cane: true, cap: '#9a8a60' },
  dg7: { skin: '#f6d3bb', hair: '#2b2128', style: 'bun', top: '#2bb35a', bot: '#f4efe4', apron: '#ffffff' }
});

// ───── hàm vẽ dùng chung ─────
function dgHeart(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x, y + r * .9);
  c.bezierCurveTo(x - r * 1.5, y - r * .1, x - r * .8, y - r * 1.2, x, y - r * .45);
  c.bezierCurveTo(x + r * .8, y - r * 1.2, x + r * 1.5, y - r * .1, x, y + r * .9); c.fill();
}
// mái ngói kiểu Hàn: dải ngói cong, hai đầu hất lên
function dgRoof(c, x, y, w, h, col = '#4a5562') {
  c.fillStyle = shade(col, -.25); c.beginPath(); c.moveTo(x - w / 2 - 10, y - 4); c.quadraticCurveTo(x - w / 2 + 6, y + 2, x - w / 2 + 20, y + 2); c.lineTo(x + w / 2 - 20, y + 2); c.quadraticCurveTo(x + w / 2 - 6, y + 2, x + w / 2 + 10, y - 4); c.lineTo(x + w / 2 - 12, y - h); c.lineTo(x - w / 2 + 12, y - h); c.closePath(); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2 - 8, y - 6); c.quadraticCurveTo(x - w / 2 + 8, y - 2, x - w / 2 + 22, y - 2); c.lineTo(x + w / 2 - 22, y - 2); c.quadraticCurveTo(x + w / 2 - 8, y - 2, x + w / 2 + 8, y - 6); c.lineTo(x + w / 2 - 14, y - h + 2); c.lineTo(x - w / 2 + 14, y - h + 2); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 1.4;
  for (let xx = x - w / 2 + 16; xx < x + w / 2 - 12; xx += 7) { c.beginPath(); c.moveTo(xx, y - 3); c.lineTo(xx + (xx - x) * .06, y - h + 4); c.stroke(); }
  c.fillStyle = shade(col, -.4); rr(c, x - w / 2 + 10, y - h - 4, w - 20, 7, 3); c.fill();
  c.fillStyle = '#f4efe4'; for (let xx = x - w / 2 + 2; xx <= x + w / 2 - 2; xx += 7) { circ(c, xx, y - 1, 2.2); c.fill(); }
}
// tủ thuốc Bắc nhiều ngăn kéo nhỏ
function dgDrawers(c, x, y, w, h, cols, rows) {
  c.fillStyle = '#6b4226'; rr(c, x, y, w, h, 2); c.fill();
  const dw = (w - 4) / cols, dh = (h - 4) / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    c.fillStyle = (i + j) % 3 ? '#a0683c' : '#8f5a32'; c.fillRect(x + 2 + i * dw + .6, y + 2 + j * dh + .6, dw - 1.2, dh - 1.2);
    c.fillStyle = '#f4efe4'; c.fillRect(x + 2 + i * dw + dw * .3, y + 2 + j * dh + dh * .22, dw * .4, dh * .22);
    c.fillStyle = '#d6a650'; circ(c, x + 2 + i * dw + dw / 2, y + 2 + j * dh + dh * .68, Math.max(.8, dw * .08)); c.fill();
  }
}
// nia (mẹt tre) phơi dược liệu
function dgBasket(c, x, y, r, seed) {
  const rn = rng(seed);
  c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, x, y + 3, r + 2, r * .3); c.fill();
  c.fillStyle = '#b98a50'; ell(c, x, y, r, r * .34); c.fill();
  c.strokeStyle = '#8a6234'; c.lineWidth = 1.4; ell(c, x, y, r, r * .34); c.stroke();
  const cols = [['#8a5a32', '#a8703f'], ['#c9a23a', '#e0bf5a'], ['#6b8a3a', '#86a84a'], ['#e8dcc0', '#d1c0a0'], ['#9a3a2a', '#b8503a']][seed % 5];
  for (let i = 0; i < r * 2.4; i++) { const a = rn() * TAU, d = rn() * r * .8; c.fillStyle = cols[i % 2]; ell(c, x + Math.cos(a) * d, y + Math.sin(a) * d * .3, 2.6 + rn() * 2, 1.2 + rn()); c.fill(); }
}
// người đứng nhìn thẳng thu nhỏ (dùng cho icon)
function dgPerson(c, x, y, s, shirt, hair = '#2b2020', skin = '#f1cdb3') {
  c.fillStyle = shirt; rr(c, x - 10 * s, y, 20 * s, 26 * s, 7 * s); c.fill();
  c.fillStyle = skin; circ(c, x, y - 9 * s, 9 * s); c.fill();
  c.fillStyle = hair; c.beginPath(); c.arc(x, y - 10 * s, 9.4 * s, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
  c.fillStyle = '#2b2128'; circ(c, x - 3 * s, y - 8 * s, 1.1 * s); c.fill(); circ(c, x + 3 * s, y - 8 * s, 1.1 * s); c.fill();
}
// nhiệt kế
function dgThermo(c, x, y, h, lv, col = '#e5484d') {
  c.fillStyle = '#ffffff'; rr(c, x - 6, y - h, 12, h, 6); c.fill(); circ(c, x, y, 10); c.fill();
  c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; rr(c, x - 6, y - h, 12, h, 6); c.stroke();
  c.fillStyle = col; circ(c, x, y, 7); c.fill(); rr(c, x - 2.6, y - h * lv, 5.2, h * lv, 2.6); c.fill();
  c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.2; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(x + 6, y - h * k / 5); c.lineTo(x + 10, y - h * k / 5); c.stroke(); }
}
function dgSun(c, x, y, r, col = '#ff9f43') {
  c.strokeStyle = col; c.lineWidth = Math.max(2, r * .16); c.lineCap = 'round';
  for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3); c.lineTo(x + Math.cos(a) * r * 1.65, y + Math.sin(a) * r * 1.65); c.stroke(); }
  c.fillStyle = col; circ(c, x, y, r); c.fill();
  c.fillStyle = 'rgba(255,255,255,.3)'; circ(c, x - r * .3, y - r * .3, r * .4); c.fill();
}
function dgMoon(c, x, y, r, col = '#ffd24a', bg = '#2f3a55') {
  c.fillStyle = col; circ(c, x, y, r); c.fill(); c.fillStyle = bg; circ(c, x + r * .45, y - r * .25, r * .85); c.fill();
}
function dgDrop(c, x, y, r, col = '#3f8ee0') {
  c.fillStyle = col; c.beginPath(); c.moveTo(x, y - r * 1.6); c.quadraticCurveTo(x + r, y - r * .2, x + r, y + r * .2); c.arc(x, y + r * .2, r, 0, Math.PI); c.quadraticCurveTo(x - r, y - r * .2, x, y - r * 1.6); c.fill();
  c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, x - r * .35, y, r * .22, r * .4); c.fill();
}
function dgPlate(c, x, y, r) {
  c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, x, y + r * .42, r, r * .3); c.fill();
  c.fillStyle = '#ffffff'; ell(c, x, y, r, r * .55); c.fill(); c.strokeStyle = '#d5dce4'; c.lineWidth = 2; ell(c, x, y, r * .78, r * .42); c.stroke();
}

// thêm đồ cầm tay: ô che nắng, kem ốc quế, tạ tay, băng đô
const _chibiBase20 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase20(c, L, dir, t, walk);
  if (!(L.parasol || L.icecream || L.dumbbell || L.headband)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.headband && !back) {
    c.fillStyle = L.headband; rr(c, side ? -10 : -12, hy - 7, side ? 21 : 24, 3.6, 1.6); c.fill();
    if (side) { c.fillRect(-12, hy - 6, 3, 6); }
  }
  if (L.dumbbell && !back) {
    const curl = walk ? 0 : Math.max(0, Math.sin(t * 2.6)) * 7, x = side ? 6 : 9, y = by - 15 - curl;
    c.fillStyle = '#3a4250'; c.fillRect(x - 5, y - 1, 10, 2.4);
    c.fillStyle = '#1f2430'; rr(c, x - 7, y - 4, 3.4, 8.4, 1); c.fill(); rr(c, x + 3.6, y - 4, 3.4, 8.4, 1); c.fill();
    c.fillStyle = L.skin; circ(c, x, y, 2.3); c.fill();
  }
  if (L.icecream && !back) {
    const x = side ? 6 : 9, y = by - 16;
    c.fillStyle = '#e0a860'; c.beginPath(); c.moveTo(x - 3, y - 4); c.lineTo(x + 3, y - 4); c.lineTo(x, y + 4); c.closePath(); c.fill();
    c.strokeStyle = '#b8803a'; c.lineWidth = .6; c.beginPath(); c.moveTo(x - 2, y - 2); c.lineTo(x + 1, y + 1); c.moveTo(x + 2, y - 2); c.lineTo(x - 1, y + 1); c.stroke();
    c.fillStyle = '#ff9ac1'; circ(c, x, y - 6, 3.6); c.fill(); c.fillStyle = '#ffffff'; circ(c, x - 1.2, y - 7.2, 1.1); c.fill();
    c.fillStyle = L.skin; circ(c, x, y + 1, 2); c.fill();
  }
  if (L.parasol) {
    const x = back ? -8 : (side ? 5 : 9), y = by - 16, tilt = back ? .2 : -.18;
    c.save(); c.translate(x, y); c.rotate(tilt);
    c.strokeStyle = '#5d4a3a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, 2); c.lineTo(0, -32); c.stroke();
    c.fillStyle = L.parasol; c.beginPath(); c.moveTo(-17, -28); c.quadraticCurveTo(-15, -44, 0, -46); c.quadraticCurveTo(15, -44, 17, -28);
    for (let k = 4; k > 0; k--) { const a = -17 + k * 8.5; c.quadraticCurveTo(a - 4.25, -31, a - 8.5, -28); }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-12, -32); c.quadraticCurveTo(-9, -42, 0, -44); c.quadraticCurveTo(-6, -40, -6, -30); c.closePath(); c.fill();
    c.strokeStyle = shade(L.parasol, -.25); c.lineWidth = .8; for (const a of [-8.5, 0, 8.5]) { c.beginPath(); c.moveTo(0, -46); c.quadraticCurveTo(a * .7, -38, a, -29); c.stroke(); }
    c.fillStyle = '#5d4a3a'; circ(c, 0, -46.5, 1.4); c.fill();
    c.restore();
    if (!back) { c.fillStyle = L.skin; circ(c, x, y, 2.2); c.fill(); }
  }
  c.restore();
};

// ───── cảnh động ─────
// sương mát phun từ đầu cột
function dgMist(c, x, y, t) {
  for (let k = 0; k < 9; k++) {
    const p = (t * .45 + k / 9) % 1, s = k % 2 ? 1 : -1;
    const px = x + s * (4 + p * 30) + Math.sin(t * 2 + k) * 3, py = y - 96 + p * 70 + p * p * 10;
    c.fillStyle = `rgba(255,255,255,${.38 * (1 - p)})`; circ(c, px, py, 4 + p * 13); c.fill();
  }
}
// hơi nước bốc lên từ chảo
function dgSteam(c, x, y, t) {
  for (let k = 0; k < 5; k++) {
    const p = (t * .35 + k / 5) % 1;
    c.fillStyle = `rgba(255,255,255,${.5 * (1 - p)})`; circ(c, x + Math.sin(t * 1.6 + k * 2) * 6 + (k - 2) * 7, y - p * 42, 4 + p * 7); c.fill();
  }
}
// mặt suối: gợn nước, ánh nắng lấp lánh, đá cuội dưới nước
function dgStream(c, x0, x1, y, t) {
  for (let x = x0; x < x1; x += 46) {
    for (let j = 0; j < 4; j++) {
      const yy = y + 20 + j * 46 + ((x * 7) % 23), ph = (t * .6 + x * .013 + j) % 1;
      c.strokeStyle = `rgba(255,255,255,${.32 * Math.sin(ph * Math.PI)})`; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(x + ph * 30, yy); c.quadraticCurveTo(x + 9 + ph * 30, yy - 3, x + 18 + ph * 30, yy); c.stroke();
    }
    const sp = Math.sin(t * 3 + x * .07);
    if (sp > .7) { c.fillStyle = `rgba(255,255,230,${(sp - .7) * 2.4})`; star(c, x + 20, y + 40 + ((x * 3) % 90), 4, 1.2, 'rgba(255,255,235,.9)'); }
  }
}
// vịt mẹ và ba vịt con bơi qua lại
function dgDucksX(t) { return 1200 + Math.sin(t * .05) * 900; }
function dgDucks(c, t) {
  const x = dgDucksX(t), d = Math.cos(t * .05) >= 0 ? 1 : -1, y = 1156;
  for (let k = 3; k >= 0; k--) {
    const dx = x - d * k * (k ? 16 : 0) - (k ? d * 8 : 0), s = k ? .55 : 1, bob = Math.sin(t * 3 + k) * .8;
    c.save(); c.translate(dx, y + bob + k * 2); c.scale(d * s, s);
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.2; ell(c, -2, 2, 16, 3.4); c.stroke();
    c.fillStyle = k ? '#d9c07a' : '#8a6a4a'; ell(c, 0, -3, 12, 6); c.fill();
    c.fillStyle = k ? '#c9ac62' : '#6b5038'; ell(c, -3, -4, 6, 3); c.fill();
    c.fillStyle = k ? '#d9c07a' : '#2f6a4a'; circ(c, 9, -10, 4.6); c.fill();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(12.5, -10.5); c.lineTo(17.5, -9); c.lineTo(12.5, -8); c.closePath(); c.fill();
    c.fillStyle = '#1f2430'; circ(c, 10.4, -11, 1); c.fill();
    if (!k) { c.fillStyle = '#ffffff'; c.fillRect(5.5, -7.2, 5, 1.2); }
    c.restore();
  }
}
// cò trắng đứng trên đá, thỉnh thoảng cúi mổ cá
function dgHeron(c, x, y, t) {
  const dip = Math.max(0, Math.sin(t * .6)) > .92 ? 1 : 0;
  c.save(); c.translate(x, y);
  c.fillStyle = 'rgba(0,0,0,.12)'; ell(c, 0, 1, 9, 2); c.fill();
  c.strokeStyle = '#2b2f38'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(-2, 0); c.lineTo(-1, -16); c.moveTo(2, 0); c.lineTo(1, -16); c.stroke();
  c.fillStyle = '#f4f6f8'; ell(c, 0, -21, 10, 6); c.fill();
  c.fillStyle = '#dfe5ea'; c.beginPath(); c.moveTo(-10, -22); c.quadraticCurveTo(-2, -16, 8, -19); c.lineTo(-14, -14); c.closePath(); c.fill();
  c.strokeStyle = '#ffffff'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath();
  if (dip) { c.moveTo(6, -22); c.quadraticCurveTo(14, -20, 15, -8); } else { c.moveTo(6, -23); c.quadraticCurveTo(12, -30, 7, -38); }
  c.stroke();
  const hx = dip ? 15 : 7, hy = dip ? -7 : -40;
  c.fillStyle = '#ffffff'; circ(c, hx, hy, 3.4); c.fill();
  c.fillStyle = '#ffc93a'; c.beginPath(); if (dip) { c.moveTo(hx + 1, hy + 2); c.lineTo(hx + 3, hy + 11); c.lineTo(hx - 1, hy + 3); } else { c.moveTo(hx + 2.4, hy - .6); c.lineTo(hx + 12, hy + .6); c.lineTo(hx + 2.4, hy + 1.6); } c.closePath(); c.fill();
  c.fillStyle = '#1f2430'; circ(c, hx + 1, hy - .6, .9); c.fill();
  c.restore();
}
// chuông Dalgubeol: chày gỗ đánh chuông, vòng sóng âm lan ra
function dgBell(c, x, y, t) {
  const cyc = t % 14, hit = cyc < 1.4 ? cyc / 1.4 : 0, back = cyc < .7 ? cyc / .7 : cyc < 1.4 ? 1 - (cyc - .7) / .7 : 0;
  const sway = cyc > 1.1 && cyc < 6 ? Math.sin((cyc - 1.1) * 6) * .03 * (1 - (cyc - 1.1) / 4.9) : 0;
  c.save(); c.translate(x, y); c.scale(.72, .72); c.translate(-x, -y);
  const bx = x, by = y - 150;
  c.save(); c.translate(bx, by); c.rotate(sway);
  c.strokeStyle = '#3a2a20'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -12); c.lineTo(0, 0); c.stroke();
  const g = c.createLinearGradient(-26, 0, 26, 0); g.addColorStop(0, '#3e5a4a'); g.addColorStop(.45, '#6f9a7a'); g.addColorStop(1, '#2f4a3a');
  c.fillStyle = g; c.beginPath(); c.moveTo(-15, 0); c.quadraticCurveTo(-18, 6, -19, 30); c.quadraticCurveTo(-24, 60, -28, 66); c.lineTo(28, 66); c.quadraticCurveTo(24, 60, 19, 30); c.quadraticCurveTo(18, 6, 15, 0); c.closePath(); c.fill();
  c.fillStyle = '#4f7a5f'; rr(c, -12, -6, 24, 7, 3); c.fill();
  c.fillStyle = 'rgba(210,180,90,.55)'; for (const yy of [14, 50]) c.fillRect(-21, yy, 42, 2.4);
  c.fillStyle = 'rgba(210,180,90,.45)'; for (const xx of [-12, 0, 12]) { circ(c, xx, 24, 2.4); c.fill(); }
  c.fillStyle = 'rgba(210,180,90,.5)'; circ(c, 0, 40, 6); c.fill(); c.fillStyle = '#3e5a4a'; circ(c, 0, 40, 3.4); c.fill();
  c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(-8, 2); c.quadraticCurveTo(-12, 30, -16, 64); c.lineTo(-10, 64); c.quadraticCurveTo(-6, 30, -4, 2); c.closePath(); c.fill();
  c.restore();
  // chày gỗ treo bằng dây, kéo lùi rồi đánh vào chuông
  const sx = bx + 46 + back * 26, sy = by + 34;
  c.strokeStyle = '#8a6a4a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(sx - 4, by - 14); c.lineTo(sx - 4, sy - 4); c.moveTo(sx + 30, by - 14); c.lineTo(sx + 30, sy - 4); c.stroke();
  c.fillStyle = '#8a5a32'; rr(c, sx - 8, sy - 5, 44, 10, 5); c.fill(); c.fillStyle = '#a8703f'; rr(c, sx - 8, sy - 5, 44, 4, 3); c.fill();
  if (cyc > .7 && cyc < 4) {
    const p = (cyc - .7) / 3.3;
    for (let k = 0; k < 3; k++) { const q = p - k * .18; if (q <= 0) continue; c.strokeStyle = `rgba(255,236,170,${.55 * (1 - q)})`; c.lineWidth = 2.4; c.beginPath(); c.arc(bx, by + 34, 30 + q * 90, -Math.PI * .45, Math.PI * .45); c.stroke(); c.beginPath(); c.arc(bx, by + 34, 30 + q * 90, Math.PI * .55, Math.PI * 1.45); c.stroke(); }
  }
  c.restore();
}
// máy đi bộ trên không ngoài trời, cô Kim đang tập
function dgWalker(c, x, y, t) {
  const sw = Math.sin(t * 3.2);
  c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, x, y + 2, 26, 5); c.fill();
  c.fillStyle = '#ffd24a'; rr(c, x - 22, y - 4, 44, 6, 3); c.fill();
  c.fillStyle = '#3f8ee0'; c.fillRect(x - 3, y - 62, 6, 60); rr(c, x - 16, y - 66, 32, 6, 3); c.fill();
  c.fillStyle = '#2f6fb0'; circ(c, x, y - 40, 5); c.fill();
  for (const s of [-1, 1]) {
    const a = sw * s * .38;
    c.save(); c.translate(x, y - 40); c.rotate(a);
    c.fillStyle = s > 0 ? '#2f6fb0' : '#3f8ee0'; c.fillRect(-2, 0, 4, 32); rr(c, -9, 30, 18, 5, 2); c.fill();
    c.restore();
  }
  c.save(); c.translate(x - 1 + sw * 2, y - 8); drawChibi(c, LOOK.dg4, 'right', t, true); c.restore();
  c.fillStyle = '#3f8ee0'; rr(c, x - 16, y - 66, 32, 6, 3); c.fill();
}

Object.assign(ICONS, {
  // ── Khám sức khỏe tổng quát ──
  healthcheck(c) {
    shadow(c, 38, 108);
    c.fillStyle = '#c98a55'; rr(c, 24, 14, 64, 88, 6); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 30, 22, 52, 74, 3); c.fill();
    c.fillStyle = '#9aa7b5'; rr(c, 44, 8, 24, 12, 4); c.fill();
    dgHeart(c, 56, 44, 12, '#e5484d');
    c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(44, 44); c.lineTo(50, 44); c.lineTo(54, 36); c.lineTo(58, 50); c.lineTo(62, 44); c.lineTo(68, 44); c.stroke();
    c.fillStyle = '#c9d6e4'; for (const y of [66, 76, 86]) { rr(c, 36, y, 30, 4, 2); c.fill(); }
    c.fillStyle = '#2bb35a'; for (const y of [64, 74, 84]) { c.beginPath(); c.moveTo(70, y + 3); c.lineTo(73, y + 6); c.lineTo(78, y); c.lineWidth = 2.4; c.strokeStyle = '#2bb35a'; c.stroke(); }
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(92, 30); c.quadraticCurveTo(108, 40, 100, 70); c.quadraticCurveTo(96, 86, 84, 90); c.stroke();
    c.fillStyle = '#9aa7b5'; circ(c, 84, 92, 6); c.fill(); c.fillStyle = '#d5dce4'; circ(c, 84, 92, 3.4); c.fill();
  },
  bloodpressure(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#3f6fb0'; rr(c, 12, 44, 58, 40, 10); c.fill();
    c.fillStyle = '#2f5d9e'; for (let x = 18; x < 66; x += 8) c.fillRect(x, 46, 3, 36);
    c.fillStyle = '#f1cdb3'; rr(c, 4, 52, 76, 24, 12); c.fill(); c.fillStyle = '#3f6fb0'; rr(c, 14, 46, 52, 36, 9); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.beginPath(); c.moveTo(66, 64); c.quadraticCurveTo(84, 70, 84, 88); c.stroke();
    c.fillStyle = '#2b2b30'; ell(c, 84, 96, 9, 11); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 86, 36, 24); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 4; circ(c, 86, 36, 24); c.stroke();
    c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; for (let k = 0; k <= 8; k++) { const a = Math.PI * (.8 + k * .175); c.beginPath(); c.moveTo(86 + Math.cos(a) * 16, 36 + Math.sin(a) * 16); c.lineTo(86 + Math.cos(a) * 20, 36 + Math.sin(a) * 20); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.beginPath(); c.moveTo(86, 36); c.lineTo(98, 24); c.stroke(); c.fillStyle = '#3a4250'; circ(c, 86, 36, 3.4); c.fill();
  },
  dailyhabit(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#ffffff'; rr(c, 16, 22, 80, 80, 8); c.fill(); c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; rr(c, 16, 22, 80, 80, 8); c.stroke();
    c.fillStyle = '#2bb35a'; rr(c, 16, 22, 80, 20, 8); c.fill(); c.fillRect(16, 34, 80, 8);
    c.fillStyle = '#9aa7b5'; for (const x of [34, 78]) rr(c, x - 3, 14, 6, 16, 3), c.fill();
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      const x = 26 + i * 18, y = 50 + j * 16;
      c.fillStyle = '#eef3f8'; rr(c, x, y, 14, 12, 3); c.fill();
      if ((i + j * 4) < 9) { c.strokeStyle = '#2bb35a'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 3, y + 6); c.lineTo(x + 6, y + 9); c.lineTo(x + 11, y + 3); c.stroke(); }
    }
    c.save(); c.translate(98, 72); c.rotate(.5); c.fillStyle = '#3f8ee0'; rr(c, -4, -30, 8, 44, 4); c.fill(); c.fillStyle = '#ffffff'; rr(c, -5, -38, 10, 10, 2); c.fill(); c.fillStyle = '#7ae0d0'; for (let k = 0; k < 4; k++) c.fillRect(-4 + k * 2.4, -42, 1.6, 6); c.restore();
  },
  fastnofood(c) {
    shadow(c, 44, 108);
    dgPlate(c, 54, 72, 36);
    c.fillStyle = '#9aa7b5'; rr(c, 6, 42, 5, 56, 2); c.fill(); for (let k = 0; k < 3; k++) c.fillRect(4 + k * 3, 36, 2, 14);
    rr(c, 98, 40, 6, 58, 3); c.fill(); c.beginPath(); c.moveTo(98, 40); c.quadraticCurveTo(110, 52, 104, 66); c.lineTo(98, 66); c.closePath(); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 7; circ(c, 54, 66, 30); c.stroke(); c.beginPath(); c.moveTo(33, 87); c.lineTo(75, 45); c.stroke();
    c.fillStyle = '#ffffff'; circ(c, 92, 22, 16); c.fill(); c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; circ(c, 92, 22, 16); c.stroke();
    c.beginPath(); c.moveTo(92, 22); c.lineTo(92, 12); c.moveTo(92, 22); c.lineTo(84, 22); c.stroke();
  },
  endoscope(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#ff9a8a'; c.beginPath(); c.moveTo(52, 44); c.quadraticCurveTo(30, 44, 30, 66); c.quadraticCurveTo(30, 96, 62, 98); c.quadraticCurveTo(96, 98, 96, 72); c.quadraticCurveTo(96, 56, 82, 56); c.quadraticCurveTo(66, 56, 66, 46); c.closePath(); c.fill();
    c.fillStyle = '#ffb8ac'; ell(c, 62, 76, 20, 12); c.fill();
    c.strokeStyle = '#1f2430'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(20, 6); c.quadraticCurveTo(58, 12, 58, 40); c.quadraticCurveTo(58, 62, 66, 70); c.stroke();
    c.fillStyle = '#3a4250'; circ(c, 67, 71, 6); c.fill(); c.fillStyle = '#8fd3ee'; circ(c, 67, 71, 3); c.fill();
    c.fillStyle = 'rgba(255,240,170,.6)'; c.beginPath(); c.moveTo(70, 74); c.lineTo(88, 86); c.lineTo(80, 92); c.closePath(); c.fill();
    c.fillStyle = '#5d6b7a'; rr(c, 8, 2, 20, 10, 3); c.fill();
  },
  levelgauge(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#ffffff'; rr(c, 12, 18, 96, 84, 8); c.fill(); c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; rr(c, 12, 18, 96, 84, 8); c.stroke();
    const hs = [26, 38, 32, 58], cols = ['#7ab8f0', '#7ab8f0', '#7ab8f0', '#e5484d'];
    hs.forEach((h, i) => { c.fillStyle = cols[i]; rr(c, 24 + i * 20, 92 - h, 14, h, 3); c.fill(); });
    c.strokeStyle = '#2bb35a'; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(18, 52); c.lineTo(102, 52); c.stroke(); c.setLineDash([]);
    ssArrow(c, 96, 74, 96, 30, '#e5484d', 3);
  },
  normalcheck(c) {
    shadow(c, 38, 108);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 10); c.lineTo(96, 24); c.quadraticCurveTo(96, 80, 60, 102); c.quadraticCurveTo(24, 80, 24, 24); c.closePath(); c.fill();
    c.fillStyle = '#5fcf7f'; c.beginPath(); c.moveTo(60, 18); c.lineTo(88, 29); c.quadraticCurveTo(88, 76, 60, 93); c.closePath(); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(42, 56); c.lineTo(55, 70); c.lineTo(80, 42); c.stroke();
  },
  retest(c) {
    shadow(c, 38, 108);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(60, 60, 42, Math.PI * 1.15, Math.PI * .85); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(14, 66); c.lineTo(26, 80); c.lineTo(32, 62); c.closePath(); c.fill();
    c.save(); c.translate(60, 60); c.rotate(.3);
    c.fillStyle = '#eef3f8'; rr(c, -10, -36, 20, 66, 10); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; rr(c, -10, -36, 20, 66, 10); c.stroke();
    c.fillStyle = '#e5484d'; rr(c, -8, -4, 16, 32, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-5, -2, 3, 24);
    c.fillStyle = '#5d6b7a'; rr(c, -12, -42, 24, 9, 3); c.fill();
    c.restore();
  },
  earlyfind(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#f1cdb3'; ell(c, 48, 66, 36, 30); c.fill();
    c.fillStyle = '#e8a04a'; circ(c, 52, 62, 4); c.fill();
    c.fillStyle = 'rgba(143,211,238,.35)'; circ(c, 54, 58, 24); c.fill();
    c.strokeStyle = '#3a4250'; c.lineWidth = 7; circ(c, 54, 58, 24); c.stroke();
    c.lineCap = 'round'; c.lineWidth = 11; c.beginPath(); c.moveTo(72, 76); c.lineTo(96, 100); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, 46, 48, 7, 4); c.fill();
    star(c, 92, 24, 9, 3.6, '#ffd24a'); star(c, 104, 46, 5, 2, '#ffd24a');
  },
  // ── Tập luyện và ăn uống ──
  weightscale(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#d5dce4'; rr(c, 14, 30, 92, 74, 14); c.fill(); c.fillStyle = '#eef3f8'; rr(c, 18, 34, 84, 66, 12); c.fill();
    c.fillStyle = '#1f2430'; rr(c, 38, 42, 44, 20, 4); c.fill();
    c.fillStyle = '#7ae0d0'; c.font = `bold 15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('62.5', 60, 53);
    c.fillStyle = '#c9d6e4'; for (const x of [40, 80]) { ell(c, x, 82, 13, 8); c.fill(); }
    ssArrow(c, 104, 18, 104, 44, '#2bb35a', 3);
  },
  mealplan(c) {
    shadow(c, 44, 108);
    dgPlate(c, 60, 62, 46);
    c.fillStyle = '#ffffff'; ell(c, 44, 58, 15, 9); c.fill(); c.fillStyle = '#f4efe4'; for (let k = 0; k < 9; k++) { ell(c, 36 + (k % 3) * 8, 54 + ((k / 3) | 0) * 4, 3, 1.6); c.fill(); }
    c.fillStyle = '#5fb36a'; for (const [x, y] of [[72, 48], [80, 54], [70, 56], [78, 46]]) { circ(c, x, y, 6); c.fill(); }
    c.fillStyle = '#e8a04a'; ell(c, 62, 74, 15, 6); c.fill(); c.fillStyle = '#c9783a'; for (let k = 0; k < 3; k++) c.fillRect(54 + k * 7, 70, 2, 8);
    c.fillStyle = '#e5484d'; circ(c, 44, 74, 5); c.fill(); circ(c, 38, 70, 4); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 92, 14, 22, 30, 3); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.4; rr(c, 92, 14, 22, 30, 3); c.stroke();
    c.fillStyle = '#c9d6e4'; for (const y of [21, 28, 35]) c.fillRect(96, y, 14, 2.4);
  },
  overeat(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#e8dcc8'; for (let k = 0; k < 4; k++) { ell(c, 92, 96 - k * 12, 16, 6); c.fill(); c.fillStyle = k % 2 ? '#e8dcc8' : '#d5c8b0'; }
    c.fillStyle = '#ff9f43'; rr(c, 14, 46, 64, 58, 26); c.fill();
    c.fillStyle = '#f1cdb3'; circ(c, 46, 34, 20); c.fill();
    c.fillStyle = '#2b2128'; c.beginPath(); c.arc(46, 32, 20.6, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 2.4; c.lineCap = 'round'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(46 + s * 9, 37); c.lineTo(46 + s * 5, 37); c.stroke(); }
    c.fillStyle = '#2b2128'; ell(c, 46, 45, 4, 2.4); c.fill();
    c.fillStyle = '#ffd24a'; ell(c, 46, 80, 22, 18); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; c.beginPath(); c.arc(46, 80, 14, Math.PI * .2, Math.PI * .8); c.stroke();
    c.fillStyle = '#7ab8f0'; for (const [x, y] of [[74, 22], [80, 32]]) dgDrop(c, x, y, 3.4, '#7ab8f0');
  },
  latesnack(c) {
    c.fillStyle = '#2f3a55'; rr(c, 6, 6, 108, 108, 18); c.fill();
    dgMoon(c, 88, 28, 13, '#ffd24a', '#2f3a55');
    c.fillStyle = '#ffffff'; for (const [x, y] of [[24, 22], [50, 14], [66, 30]]) { circ(c, x, y, 1.6); c.fill(); }
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(22, 60); c.lineTo(98, 60); c.lineTo(90, 104); c.lineTo(30, 104); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(28, 76, 64, 8);
    c.fillStyle = '#c9783a'; for (const [x, y, r] of [[40, 56, 11], [60, 52, 12], [80, 56, 11], [50, 48, 9], [70, 47, 9]]) { ell(c, x, y, r, r * .8); c.fill(); }
    c.fillStyle = '#e0a060'; for (const [x, y] of [[38, 52], [58, 48], [78, 52]]) { ell(c, x, y, 4, 2); c.fill(); }
  },
  muscle(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#e8b996'; c.beginPath(); c.moveTo(20, 104); c.lineTo(34, 66); c.quadraticCurveTo(40, 54, 56, 56); c.lineTo(72, 58); c.quadraticCurveTo(70, 40, 76, 24); c.quadraticCurveTo(84, 10, 96, 18); c.quadraticCurveTo(104, 26, 96, 36); c.quadraticCurveTo(92, 50, 94, 66); c.quadraticCurveTo(94, 86, 70, 88); c.lineTo(52, 88); c.lineTo(46, 104); c.closePath(); c.fill();
    c.fillStyle = '#d9a37e'; c.beginPath(); c.moveTo(48, 60); c.quadraticCurveTo(62, 38, 80, 60); c.quadraticCurveTo(64, 70, 48, 60); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, 60, 54, 9, 4); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 14, 92, 40, 14, 4); c.fill();
    star(c, 28, 36, 7, 2.8, '#ffd24a'); star(c, 108, 54, 5, 2, '#ffd24a');
  },
  cardio(c) {
    shadow(c, 44, 108);
    dgHeart(c, 70, 40, 22, '#e5484d');
    c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(48, 40); c.lineTo(60, 40); c.lineTo(66, 28); c.lineTo(74, 52); c.lineTo(80, 40); c.lineTo(92, 40); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(12, 96); c.lineTo(12, 76); c.quadraticCurveTo(24, 72, 30, 80); c.quadraticCurveTo(54, 84, 66, 92); c.quadraticCurveTo(72, 100, 62, 102); c.lineTo(12, 102); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 10, 98, 58, 6, 3); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(30 + k * 7, 80); c.lineTo(34 + k * 7, 86); c.stroke(); }
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; c.lineCap = 'round'; for (const y of [80, 90]) { c.beginPath(); c.moveTo(80, y); c.lineTo(104, y); c.stroke(); }
  },
  nutrients(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#ffffff'; ell(c, 36, 78, 18, 22); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 36, 82, 9); c.fill();
    c.fillStyle = '#5fb36a'; c.beginPath(); c.moveTo(80, 100); c.quadraticCurveTo(62, 70, 80, 46); c.quadraticCurveTo(98, 70, 80, 100); c.fill();
    c.strokeStyle = '#3f8a4a'; c.lineWidth = 2; c.beginPath(); c.moveTo(80, 98); c.lineTo(80, 52); c.stroke();
    c.fillStyle = '#7ab8f0'; c.beginPath(); c.moveTo(22, 34); c.quadraticCurveTo(44, 18, 64, 34); c.lineTo(74, 26); c.lineTo(72, 42); c.lineTo(64, 36); c.quadraticCurveTo(44, 50, 22, 34); c.fill();
    c.fillStyle = '#1f2430'; circ(c, 30, 32, 2); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 84, 14, 26, 12, 6); c.fill(); c.fillStyle = '#ffffff'; rr(c, 97, 14, 13, 12, 6); c.fill(); c.fillRect(97, 14, 6, 12);
  },
  steadysteps(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#c9d6e4'; for (let k = 0; k < 4; k++) { c.fillRect(10 + k * 24, 90 - k * 20, 100 - k * 24, 20); }
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 4; k++) c.fillRect(10 + k * 24, 90 - k * 20, 100 - k * 24, 4);
    c.fillStyle = '#3f8ee0'; for (let k = 0; k < 4; k++) { ell(c, 22 + k * 24, 82 - k * 20, 6, 3.4); c.fill(); ell(c, 26 + k * 24, 78 - k * 20, 2, 1.4); c.fill(); }
    c.fillStyle = '#e5484d'; c.fillRect(96, 8, 3, 26); c.beginPath(); c.moveTo(99, 8); c.lineTo(114, 14); c.lineTo(99, 20); c.closePath(); c.fill();
  },
  stretch(c) {
    shadow(c, 36, 108);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(42, 102); c.lineTo(58, 70); c.lineTo(80, 102); c.stroke();
    c.beginPath(); c.moveTo(58, 70); c.lineTo(58, 40); c.stroke();
    c.strokeStyle = '#e8b996'; c.lineWidth = 7; c.beginPath(); c.moveTo(58, 44); c.quadraticCurveTo(40, 28, 30, 10); c.moveTo(58, 44); c.quadraticCurveTo(76, 28, 86, 10); c.stroke();
    c.fillStyle = '#e8b996'; circ(c, 58, 26, 11); c.fill();
    c.fillStyle = '#1f1a1d'; c.beginPath(); c.arc(58, 24, 11.4, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    c.strokeStyle = '#7ab8f0'; c.lineWidth = 2.4; for (const [x, y, a] of [[18, 22, -1], [98, 22, 1]]) { c.beginPath(); c.arc(x, y, 8, a > 0 ? -1.2 : Math.PI + 1.2 - Math.PI * .6, a > 0 ? -.2 : Math.PI + 1.2); c.stroke(); }
  },
  // ── Sức khỏe tinh thần ──
  stressrelief(c) {
    shadow(c, 40, 108);
    ccFace(c, 46, 72, 26, '#f1cdb3', '#3a2420', 'smile');
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; c.beginPath(); c.moveTo(46, 46); c.bezierCurveTo(34, 34, 60, 30, 48, 20); c.bezierCurveTo(40, 12, 60, 8, 54, 0); c.stroke();
    for (const [x, y, col] of [[80, 30, '#ff9ac1'], [96, 18, '#7ab8f0'], [100, 46, '#ffd24a']]) {
      c.fillStyle = col; ell(c, x, y, 9, 11); c.fill(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + 11); c.quadraticCurveTo(x - 4, y + 22, x - 14, y + 30); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, x - 3, y - 4, 2.4, 3.4); c.fill();
    }
  },
  anxious(c) {
    shadow(c, 38, 108);
    c.fillStyle = '#f1cdb3'; circ(c, 58, 62, 34); c.fill();
    c.fillStyle = '#3a2420'; c.beginPath(); c.arc(58, 58, 35, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 2.6; c.lineCap = 'round';
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(58 + s * 8, 52); c.lineTo(58 + s * 20, 48 + (s > 0 ? -2 : 2) * 0); c.stroke(); c.fillStyle = '#2b2128'; circ(c, 58 + s * 13, 62, 3.4); c.fill(); }
    c.beginPath(); c.moveTo(46, 82); c.quadraticCurveTo(52, 76, 58, 82); c.quadraticCurveTo(64, 88, 70, 82); c.stroke();
    dgDrop(c, 92, 44, 6, '#7ab8f0');
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; for (const [x, y] of [[16, 30], [100, 84]]) { c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x - 2, y - 4); c.lineTo(x + 2, y); c.lineTo(x + 6, y - 4); c.stroke(); }
  },
  insomnia(c) {
    c.fillStyle = '#2f3a55'; rr(c, 6, 6, 108, 108, 18); c.fill();
    dgMoon(c, 92, 26, 11, '#ffd24a', '#2f3a55');
    c.fillStyle = '#7a5a8a'; rr(c, 12, 70, 96, 30, 6); c.fill(); c.fillStyle = '#ffffff'; rr(c, 16, 60, 34, 16, 7); c.fill();
    c.fillStyle = '#c9b8e8'; rr(c, 40, 62, 66, 22, 8); c.fill();
    c.fillStyle = '#f1cdb3'; circ(c, 34, 58, 13); c.fill();
    c.fillStyle = '#ffffff'; for (const x of [29, 40]) { circ(c, x, 56, 4.4); c.fill(); }
    c.fillStyle = '#1f2430'; for (const x of [29, 40]) { circ(c, x + 1, 56, 2.2); c.fill(); }
    c.fillStyle = '#ffffff'; circ(c, 64, 30, 14); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 2.4; circ(c, 64, 30, 14); c.stroke();
    c.strokeStyle = '#1f2430'; c.beginPath(); c.moveTo(64, 30); c.lineTo(64, 21); c.moveTo(64, 30); c.lineTo(70, 34); c.stroke();
  },
  deepsleep(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#ffffff'; rr(c, 10, 60, 100, 42, 16); c.fill(); c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; rr(c, 10, 60, 100, 42, 16); c.stroke();
    ccFace(c, 56, 64, 24, '#f1cdb3', '#2b2128', 'sleep');
    c.fillStyle = '#3f8ee0'; c.font = `bold 16px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Z', 88, 34); c.font = `bold 12px ${KFONT}`; c.fillText('z', 100, 20); c.font = `bold 9px ${KFONT}`; c.fillText('z', 108, 10);
    star(c, 20, 22, 6, 2.4, '#ffd24a');
  },
  raincloud(c) {
    shadow(c, 38, 108);
    c.fillStyle = '#9aa7b5'; for (const [x, y, r] of [[40, 44, 18], [62, 36, 22], [84, 46, 16], [56, 52, 18]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#2b2128'; circ(c, 52, 46, 2.4); c.fill(); circ(c, 70, 46, 2.4); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 2; c.beginPath(); c.arc(61, 58, 6, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    for (const [x, y] of [[40, 80], [58, 92], [76, 82], [48, 100], [86, 98]]) dgDrop(c, x, y, 4, '#7ab8f0');
  },
  sunnysmile(c) {
    shadow(c, 38, 108);
    dgSun(c, 60, 56, 28, '#ffc93a');
    c.fillStyle = '#2b2128'; circ(c, 50, 52, 3); c.fill(); circ(c, 70, 52, 3); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(60, 60, 10, Math.PI * .15, Math.PI * .85); c.stroke();
    c.fillStyle = 'rgba(255,120,140,.5)'; ell(c, 42, 64, 5, 3); c.fill(); ell(c, 78, 64, 5, 3); c.fill();
  },
  meditate(c) {
    shadow(c, 44, 108);
    c.strokeStyle = 'rgba(179,140,240,.4)'; c.lineWidth = 3; for (const r of [36, 46]) { c.beginPath(); c.arc(60, 56, r, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); }
    c.fillStyle = '#b38cf0'; c.beginPath(); c.moveTo(20, 98); c.quadraticCurveTo(60, 74, 100, 98); c.quadraticCurveTo(60, 108, 20, 98); c.fill();
    c.fillStyle = '#c9b8e8'; rr(c, 44, 56, 32, 34, 12); c.fill();
    c.strokeStyle = '#f1cdb3'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(46, 66); c.quadraticCurveTo(30, 80, 32, 88); c.moveTo(74, 66); c.quadraticCurveTo(90, 80, 88, 88); c.stroke();
    c.fillStyle = '#f1cdb3'; circ(c, 32, 88, 4); c.fill(); circ(c, 88, 88, 4); c.fill();
    ccFace(c, 60, 42, 14, '#f1cdb3', '#5a3a2a', 'sleep');
  },
  counseltalk(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#7ab8f0'; rr(c, 8, 16, 64, 42, 14); c.fill(); c.beginPath(); c.moveTo(22, 54); c.lineTo(18, 70); c.lineTo(36, 56); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; for (const x of [26, 40, 54]) { circ(c, x, 37, 4); c.fill(); }
    c.fillStyle = '#ff9ac1'; rr(c, 48, 52, 64, 42, 14); c.fill(); c.beginPath(); c.moveTo(98, 90); c.lineTo(102, 106); c.lineTo(84, 92); c.closePath(); c.fill();
    dgHeart(c, 80, 72, 10, '#ffffff');
  },
  overcome(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#9aa7b5'; c.beginPath(); c.moveTo(4, 104); c.lineTo(52, 30); c.lineTo(100, 104); c.closePath(); c.fill();
    c.fillStyle = '#eef3f8'; c.beginPath(); c.moveTo(40, 48); c.lineTo(52, 30); c.lineTo(64, 48); c.lineTo(58, 44); c.lineTo(52, 50); c.lineTo(46, 44); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(51, 8, 3, 24); c.beginPath(); c.moveTo(54, 8); c.lineTo(70, 14); c.lineTo(54, 20); c.closePath(); c.fill();
    dgPerson(c, 86, 66, .8, '#2bb35a', '#2b2128');
    c.strokeStyle = '#f1cdb3'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, 70); c.lineTo(72, 56); c.moveTo(92, 70); c.lineTo(100, 56); c.stroke();
    star(c, 106, 30, 6, 2.4, '#ffd24a');
  },
  // ── Nắng nóng mùa hè ──
  heatsun(c) {
    shadow(c, 40, 108);
    dgSun(c, 50, 48, 26, '#ff7a3a');
    c.strokeStyle = 'rgba(255,122,58,.4)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(14 + k * 22, 104); c.quadraticCurveTo(20 + k * 22, 96, 14 + k * 22, 88); c.quadraticCurveTo(8 + k * 22, 80, 14 + k * 22, 72); c.stroke(); }
    dgThermo(c, 96, 96, 70, .9);
  },
  hotnight(c) {
    c.fillStyle = '#2f3a55'; rr(c, 6, 6, 108, 108, 18); c.fill();
    dgMoon(c, 40, 36, 18, '#ffd24a', '#2f3a55');
    c.fillStyle = '#ffffff'; for (const [x, y] of [[74, 20], [96, 40], [20, 70]]) { circ(c, x, y, 1.6); c.fill(); }
    dgThermo(c, 88, 96, 62, .82);
    c.fillStyle = '#ff9f43'; c.font = `bold 15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('25°', 44, 88);
  },
  heatdizzy(c) {
    shadow(c, 38, 108);
    dgSun(c, 94, 22, 12, '#ff7a3a');
    c.fillStyle = '#f1cdb3'; circ(c, 52, 66, 32); c.fill();
    c.fillStyle = '#2b2128'; c.beginPath(); c.arc(52, 62, 33, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 2; for (const x of [40, 64]) { c.beginPath(); for (let a = 0; a < TAU * 2; a += .3) { const r = a * 1.1; c.lineTo(x + Math.cos(a) * r, 66 + Math.sin(a) * r); } c.stroke(); }
    c.fillStyle = '#e5484d'; ell(c, 52, 86, 6, 4); c.fill();
    c.fillStyle = 'rgba(229,72,77,.35)'; ell(c, 30, 78, 7, 4); c.fill(); ell(c, 74, 78, 7, 4); c.fill();
    star(c, 20, 30, 6, 2.4, '#ffd24a'); star(c, 30, 16, 4, 1.6, '#ffd24a');
  },
  dehydrate(c) {
    shadow(c, 38, 108);
    dgDrop(c, 58, 64, 30, '#7ab8f0');
    c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(50, 30); c.lineTo(58, 50); c.lineTo(48, 62); c.lineTo(60, 80); c.lineTo(54, 96); c.stroke();
    c.fillStyle = '#c9783a'; c.beginPath(); c.moveTo(6, 106); c.lineTo(114, 106); c.lineTo(114, 112); c.lineTo(6, 112); c.closePath(); c.fill();
    c.strokeStyle = '#8a5a32'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(20, 106); c.lineTo(28, 112); c.moveTo(90, 106); c.lineTo(84, 112); c.stroke();
    c.fillStyle = '#ff7a3a'; ssArrow(c, 100, 30, 100, 62, '#e5484d', 3);
  },
  waterdrop(c) {
    shadow(c, 38, 108);
    c.fillStyle = 'rgba(143,211,238,.6)'; rr(c, 28, 30, 40, 74, 12); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 28, 60, 40, 44, 12); c.fill(); c.fillRect(28, 60, 40, 14);
    c.fillStyle = '#ffffff'; rr(c, 34, 16, 28, 16, 4); c.fill(); c.fillStyle = '#2bb35a'; rr(c, 36, 8, 24, 10, 3); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(34, 40, 5, 56);
    dgDrop(c, 92, 50, 12, '#3f8ee0'); dgDrop(c, 100, 86, 7, '#7ab8f0');
  },
  uvrays(c) {
    shadow(c, 40, 108);
    dgSun(c, 38, 36, 20, '#ffb02a');
    c.fillStyle = '#7a3ab0'; c.font = `bold 15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('UV', 38, 37);
    c.save(); c.translate(80, 74); c.rotate(.35);
    c.fillStyle = '#ffffff'; rr(c, -14, -30, 28, 54, 8); c.fill(); c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; rr(c, -14, -30, 28, 54, 8); c.stroke();
    c.fillStyle = '#ff9f43'; rr(c, -14, -6, 28, 14, 2); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, -8, 24, 16, 10, 3); c.fill();
    c.fillStyle = '#ffffff'; c.font = `bold 9px ${KFONT}`; c.fillText('SPF50', 0, 1);
    c.restore();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.lineCap = 'round'; for (const [x, y] of [[58, 50], [66, 40]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6, y + 6); c.stroke(); }
  },
  acsick(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#ffffff'; rr(c, 14, 12, 92, 30, 8); c.fill(); c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; rr(c, 14, 12, 92, 30, 8); c.stroke();
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 5; k++) c.fillRect(22 + k * 16, 34, 12, 2.4);
    c.strokeStyle = '#8fd3ee'; c.lineWidth = 3; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(34 + k * 24, 46); c.quadraticCurveTo(28 + k * 24, 56, 34 + k * 24, 66); c.stroke(); }
    ccFace(c, 62, 86, 18, '#f1cdb3', '#2b2128', 'sad');
    c.fillStyle = '#e5484d'; ell(c, 62, 92, 4, 2.4); c.fill();
    c.fillStyle = '#5d6b7a'; rr(c, 72, 90, 22, 12, 4); c.fill(); c.fillStyle = '#ffffff'; rr(c, 76, 92, 14, 8, 3); c.fill();
    for (const [x, y] of [[20, 80], [100, 72]]) { c.fillStyle = '#c9e8f6'; star(c, x, y, 7, 2.4, '#c9e8f6'); }
  },
  foodpoison(c) {
    shadow(c, 40, 108);
    dgPlate(c, 46, 82, 32);
    c.fillStyle = '#8a9a5a'; ell(c, 46, 76, 18, 8); c.fill(); c.fillStyle = '#6b7a3a'; for (const [x, y] of [[38, 74], [50, 72], [56, 78]]) { circ(c, x, y, 2.4); c.fill(); }
    c.strokeStyle = '#6fbf4a'; c.lineWidth = 3; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(34 + k * 12, 62); c.quadraticCurveTo(28 + k * 12, 52, 34 + k * 12, 42); c.quadraticCurveTo(40 + k * 12, 34, 34 + k * 12, 24); c.stroke(); }
    c.fillStyle = '#f1cdb3'; circ(c, 92, 52, 18); c.fill(); c.fillStyle = '#2b2128'; c.beginPath(); c.arc(92, 50, 18.4, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    c.fillStyle = '#9fd67a'; ell(c, 92, 58, 12, 8); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 2; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(92 + s * 9, 50); c.lineTo(92 + s * 4, 52); c.stroke(); }
    c.strokeStyle = '#3a4250'; c.beginPath(); c.moveTo(86, 62); c.quadraticCurveTo(92, 58, 98, 62); c.stroke();
  },
  stayindoor(c) {
    shadow(c, 44, 108);
    dgSun(c, 98, 20, 10, '#ff7a3a');
    c.fillStyle = '#e8dcc8'; c.fillRect(20, 50, 72, 54);
    c.fillStyle = '#c26a3a'; c.beginPath(); c.moveTo(12, 54); c.lineTo(56, 18); c.lineTo(100, 54); c.closePath(); c.fill();
    c.fillStyle = '#bfe3f7'; rr(c, 30, 60, 52, 34, 4); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(34, 62); c.lineTo(46, 62); c.lineTo(36, 92); c.lineTo(32, 92); c.closePath(); c.fill();
    dgPerson(c, 56, 76, .7, '#3f8ee0', '#2b2128');
    c.fillStyle = '#8fd3ee'; rr(c, 66, 64, 14, 8, 2); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(30, 76, 52, 2);
  }
});

Object.assign(ART, {
  // trung tâm khám sức khỏe: nhà trắng hiện đại, kính xanh, chữ thập xanh
  dgCheckupCenter(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 136, 10); c.fill();
    c.fillStyle = '#b9bec5'; rr(c, -128, -12, 256, 12, 3); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-120, -220, 240, 208);
    c.fillStyle = '#e1e6ec'; c.fillRect(-120, -220, 12, 208); c.fillRect(108, -220, 12, 208);
    for (let k = 0; k < 2; k++) {
      const y = -206 + k * 62;
      c.fillStyle = '#9fd6c9'; c.fillRect(-104, y, 208, 46);
      c.fillStyle = 'rgba(255,255,255,.3)'; for (const x of [-92, -10, 62]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 20, y); c.lineTo(x - 4, y + 46); c.lineTo(x - 24, y + 46); c.closePath(); c.fill(); }
      c.fillStyle = '#ffffff'; for (let x = -104; x <= 104; x += 52) c.fillRect(x - 1.5, y, 3, 46);
      c.fillStyle = '#ffffff'; for (const [x, w] of [[-80, 28], [24, 40]]) { c.fillRect(x, y + 30, w, 3); }
      c.fillStyle = '#d5dce4'; c.fillRect(-120, y + 46, 240, 6);
    }
    // chữ thập xanh trên nóc
    c.fillStyle = '#2bb35a'; rr(c, -14, -246, 28, 28, 4); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(-3.5, -242, 7, 20); c.fillRect(-10, -235.5, 20, 7);
    c.fillStyle = '#9aa7b5'; c.fillRect(-2, -220, 4, 4);
    // tầng trệt: cửa kính tự động, bồn cây
    c.fillStyle = '#3a4250'; c.fillRect(-104, -78, 208, 66);
    c.fillStyle = '#bfe3f7'; c.fillRect(-100, -74, 120, 62); c.fillStyle = '#9fd6c9'; c.fillRect(26, -74, 74, 62);
    c.fillStyle = '#ffffff'; c.fillRect(-41, -74, 2, 62);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-90, -74); c.lineTo(-74, -74); c.lineTo(-96, -12); c.lineTo(-100, -12); c.lineTo(-100, -50); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 40, -64, 46, 30, 3); c.fill(); c.fillStyle = '#ffffff'; dgHeart(c, 63, -50, 7, '#ffffff');
    c.fillStyle = '#f4efe4'; rr(c, 34, -30, 58, 12, 2); c.fill();
    for (const x of [-116, 116]) { c.fillStyle = '#8a96a3'; rr(c, x - 10, -24, 20, 14, 3); c.fill(); c.fillStyle = '#4f9a52'; ell(c, x, -28, 11, 10); c.fill(); c.fillStyle = '#6fb35e'; ell(c, x - 3, -32, 6, 5); c.fill(); }
    koSign(c, 0, -90, 150, 24, '#2b7a5a', '#fff', '건강검진센터', 15);
  },
  // cổng chợ thuốc Bắc: cột đỏ, mái ngói, biển gỗ
  dgHerbGate(c) {
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 0, 4, 106, 8); c.fill();
    for (const x of [-84, 84]) {
      c.fillStyle = '#8a96a3'; rr(c, x - 12, -10, 24, 12, 2); c.fill();
      c.fillStyle = '#b8323f'; c.fillRect(x - 7, -150, 14, 142); c.fillStyle = '#d24a55'; c.fillRect(x - 7, -150, 4, 142);
    }
    c.fillStyle = '#2f6a5a'; c.fillRect(-96, -160, 192, 12); c.fillStyle = '#3f8a6a'; c.fillRect(-96, -160, 192, 4);
    c.fillStyle = '#d6a650'; for (let x = -88; x <= 88; x += 16) { c.fillRect(x - 3, -158, 6, 8); }
    c.fillStyle = '#b8323f'; c.fillRect(-96, -128, 192, 8);
    dgRoof(c, 0, -160, 236, 34, '#3e4a56');
    c.fillStyle = '#5a3a24'; rr(c, -44, -150, 88, 30, 3); c.fill(); c.fillStyle = '#f4e6c8'; rr(c, -40, -146, 80, 22, 2); c.fill();
    c.fillStyle = '#3a2a20'; c.font = `bold 17px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('약령시', 0, -134);
    for (const x of [-60, 60]) { c.strokeStyle = '#3a2a20'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, -120); c.lineTo(x, -110); c.stroke(); c.fillStyle = '#e5484d'; ell(c, x, -102, 7, 9); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(x - 6, -95, 12, 2); c.fillStyle = 'rgba(255,255,255,.3)'; ell(c, x - 2, -105, 2, 3); c.fill(); }
  },
  // tiệm dược liệu mái ngói, tủ thuốc nhiều ngăn, mẹt phơi thảo dược
  dgHerbShop(c) { dgHerbShopDraw(c, 0); },
  dgHerbShop2(c) { dgHerbShopDraw(c, 1); },
  // trung tâm tư vấn tâm lý: nhà kem ấm áp, cửa sổ tròn, cây xanh
  dgCounselCenter(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 124, 9); c.fill();
    c.fillStyle = '#b9bec5'; rr(c, -116, -10, 232, 10, 3); c.fill();
    c.fillStyle = '#f6e7cf'; c.fillRect(-108, -196, 216, 186);
    c.fillStyle = '#e8d3b2'; c.fillRect(-108, -110, 216, 6);
    c.fillStyle = '#8a6a8a'; c.beginPath(); c.moveTo(-122, -192); c.lineTo(0, -232); c.lineTo(122, -192); c.closePath(); c.fill();
    c.fillStyle = '#a07aa0'; c.beginPath(); c.moveTo(-122, -192); c.lineTo(0, -232); c.lineTo(0, -222); c.lineTo(-110, -190); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 0, -170, 20); c.fill(); c.fillStyle = '#bfe3f7'; circ(c, 0, -170, 16); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(-1, -186, 2, 32); c.fillRect(-16, -171, 32, 2);
    for (const x of [-72, 72]) {
      c.fillStyle = '#ffffff'; rr(c, x - 24, -156, 48, 40, 4); c.fill(); c.fillStyle = '#ffe9c4'; rr(c, x - 20, -152, 40, 32, 3); c.fill();
      c.fillStyle = '#e8a04a'; c.fillRect(x - 20, -152, 40, 6);
      c.fillStyle = '#c26a3a'; rr(c, x - 22, -118, 44, 8, 2); c.fill(); c.fillStyle = '#5fb36a'; for (let k = -2; k <= 2; k++) { circ(c, x + k * 8, -120, 5); c.fill(); } c.fillStyle = '#ff9ac1'; for (const k of [-1, 1]) { circ(c, x + k * 10, -123, 2.4); c.fill(); }
    }
    // cửa gỗ và cửa sổ lớn tầng trệt
    c.fillStyle = '#7a4a2a'; rr(c, -24, -84, 48, 74, 4); c.fill(); c.fillStyle = '#ffe9c4'; rr(c, -18, -78, 36, 26, 3); c.fill(); c.fillStyle = '#d6a650'; circ(c, 14, -44, 2.4); c.fill();
    for (const x of [-72, 72]) { c.fillStyle = '#ffffff'; rr(c, x - 28, -88, 56, 52, 4); c.fill(); c.fillStyle = '#ffe9c4'; rr(c, x - 24, -84, 48, 44, 3); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(x - 1, -84, 2, 44); }
    c.fillStyle = '#c9b8e8'; ell(c, -84, -54, 6, 8); c.fill(); c.fillStyle = '#8a6a8a'; rr(c, -90, -48, 12, 8, 2); c.fill();
    c.fillStyle = '#b38c5a'; rr(c, 60, -62, 26, 20, 3); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(64, -58, 18, 2);
    for (const x of [-100, 100]) { c.fillStyle = '#c26a3a'; rr(c, x - 9, -26, 18, 16, 3); c.fill(); c.fillStyle = '#4f9a52'; ell(c, x, -36, 10, 14); c.fill(); c.fillStyle = '#6fb35e'; ell(c, x + 2, -42, 6, 7); c.fill(); }
    koSign(c, 0, -100, 132, 22, '#7a5a8a', '#fff', '심리 상담 센터', 14);
  },
  // trung tâm phường có điểm tránh nóng: băng rôn, cục nóng điều hòa, cột cờ Thái Cực
  dgShelter(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 152, 10); c.fill();
    c.fillStyle = '#b9bec5'; rr(c, -146, -12, 292, 12, 3); c.fill();
    c.fillStyle = '#e8e2d6'; c.fillRect(-136, -196, 272, 184);
    c.fillStyle = '#c9b8a0'; c.fillRect(-136, -204, 272, 10);
    for (let k = 0; k < 2; k++) {
      const y = -184 + k * 56;
      for (let i = 0; i < 5; i++) { const x = -124 + i * 52; c.fillStyle = '#5a6a80'; c.fillRect(x, y, 40, 38); c.fillStyle = '#bfe3f7'; c.fillRect(x + 3, y + 3, 16, 32); c.fillRect(x + 21, y + 3, 16, 32); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + 5, y + 5, 4, 24); }
    }
    // băng rôn điểm tránh nóng
    c.fillStyle = '#e5484d'; c.fillRect(-90, -120, 180, 30); c.fillStyle = '#ffffff'; c.fillRect(-86, -116, 2, 22); c.fillRect(84, -116, 2, 22);
    dgSun(c, -70, -105, 7, '#ffd24a');
    c.fillStyle = '#ffffff'; c.font = `bold 15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('무더위 쉼터', 6, -104);
    // lối vào kính, cục nóng điều hòa
    c.fillStyle = '#3a4250'; c.fillRect(-50, -82, 100, 70); c.fillStyle = '#bfe3f7'; c.fillRect(-46, -78, 44, 66); c.fillRect(2, -78, 44, 66);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-40, -78); c.lineTo(-28, -78); c.lineTo(-44, -12); c.lineTo(-46, -12); c.lineTo(-46, -50); c.closePath(); c.fill();
    c.fillStyle = '#c9e8f6'; for (let k = 0; k < 3; k++) { c.fillRect(-40 + k * 4, -60 + k * 6, 2, 2); }
    for (const x of [-110, 92]) { c.fillStyle = '#eef1f4'; rr(c, x, -50, 30, 26, 3); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.4; circ(c, x + 15, -37, 9); c.stroke(); c.beginPath(); c.moveTo(x + 6, -37); c.lineTo(x + 24, -37); c.moveTo(x + 15, -46); c.lineTo(x + 15, -28); c.stroke(); c.fillStyle = '#9aa7b5'; c.fillRect(x + 4, -24, 3, 12); c.fillRect(x + 23, -24, 3, 12); }
    // cột cờ Thái Cực
    c.fillStyle = '#d5dce4'; c.fillRect(128, -260, 3, 248);
    c.fillStyle = '#ffffff'; c.fillRect(131, -258, 40, 27);
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(151, -244.5, 7, Math.PI, 0); c.fill(); c.fillStyle = '#2f5d9e'; c.beginPath(); c.arc(151, -244.5, 7, 0, Math.PI); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 147.5, -244.5, 3.5); c.fill(); c.fillStyle = '#2f5d9e'; circ(c, 154.5, -244.5, 3.5); c.fill();
    c.fillStyle = '#1f2430'; for (const [x, y, a] of [[137, -252, .6], [165, -252, -.6], [137, -237, -.6], [165, -237, .6]]) { c.save(); c.translate(x, y); c.rotate(a); for (let k = -1; k <= 1; k++) c.fillRect(-3.5, k * 2 - .6, 7, 1.2); c.restore(); }
    c.fillStyle = '#ffd24a'; circ(c, 129.5, -262, 2.4); c.fill();
  },
  // ô che nắng lớn ở chỗ qua đường
  dgParasol(c) {
    c.fillStyle = 'rgba(0,0,0,.16)'; ell(c, 0, 2, 50, 9); c.fill();
    c.fillStyle = '#5d6b7a'; rr(c, -10, -6, 20, 8, 2); c.fill();
    c.fillStyle = '#9aa7b5'; c.fillRect(-2.5, -104, 5, 100);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(-58, -86);
    for (let k = 0; k <= 8; k++) { const x = -58 + k * 14.5; c.lineTo(x, -86); if (k < 8) c.quadraticCurveTo(x + 7.25, -80, x + 14.5, -86); }
    c.lineTo(0, -118); c.closePath(); c.fill();
    c.fillStyle = '#3cc46a'; c.beginPath(); c.moveTo(-58, -86); c.lineTo(0, -118); c.lineTo(-14, -86); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(-36, -94); c.lineTo(0, -116); c.lineTo(-20, -92); c.closePath(); c.fill();
    c.strokeStyle = '#1f8a4a'; c.lineWidth = 1; for (const x of [-29, 0, 29]) { c.beginPath(); c.moveTo(0, -118); c.lineTo(x, -86); c.stroke(); }
    c.fillStyle = '#ffffff'; rr(c, -18, -82, 36, 10, 2); c.fill(); c.fillStyle = '#2bb35a'; c.font = `bold 8px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('그늘막', 0, -76.6);
    c.fillStyle = '#9aa7b5'; circ(c, 0, -119, 3); c.fill();
  },
  // cột phun sương mát
  dgFogPole(c) {
    c.fillStyle = 'rgba(0,0,0,.14)'; ell(c, 0, 2, 9, 3); c.fill();
    c.fillStyle = '#5d6b7a'; rr(c, -6, -8, 12, 10, 2); c.fill();
    c.fillStyle = '#c9d2dc'; c.fillRect(-2.4, -100, 4.8, 92);
    c.fillStyle = '#9aa7b5'; c.fillRect(-14, -100, 28, 4);
    c.fillStyle = '#3f8ee0'; for (const x of [-12, -4, 4, 12]) { circ(c, x, -95, 1.6); c.fill(); }
    c.fillStyle = '#7ab8f0'; rr(c, -5, -60, 10, 18, 2); c.fill(); c.fillStyle = '#ffffff'; dgDrop(c, 0, -50, 2.6, '#ffffff');
  },
  // dụng cụ tập ngoài trời: máy xoay eo, xà đơn, ghế gập bụng
  dgTwister(c) {
    c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, 0, 2, 22, 5); c.fill();
    c.fillStyle = '#ffd24a'; ell(c, 0, -2, 16, 5); c.fill(); c.fillStyle = '#e8b830'; ell(c, 0, -3, 12, 3.6); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(-3, -60, 6, 58); c.fillRect(-18, -62, 36, 5);
    c.fillStyle = '#e5484d'; for (const x of [-18, 18]) { rr(c, x - 3, -66, 6, 12, 3); c.fill(); }
  },
  dgPullup(c) {
    c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, 0, 2, 38, 5); c.fill();
    c.fillStyle = '#3f8ee0'; for (const x of [-34, 0, 34]) c.fillRect(x - 3, x === 0 ? -66 : -82, 6, x === 0 ? 66 : 82);
    c.fillStyle = '#c9d2dc'; c.fillRect(-34, -82, 34, 4); c.fillRect(0, -66, 34, 4);
    c.fillStyle = '#2f6fb0'; for (const x of [-34, 0, 34]) { rr(c, x - 5, -4, 10, 6, 2); c.fill(); }
  },
  dgSitup(c) {
    c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, 0, 2, 32, 5); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(-26, -10, 4, 10); c.fillRect(22, -24, 4, 24);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(-30, -14); c.lineTo(28, -28); c.lineTo(30, -22); c.lineTo(-28, -8); c.closePath(); c.fill();
    c.fillStyle = '#c9d2dc'; rr(c, 18, -36, 14, 6, 3); c.fill();
  },
  // gác chuông Dalgubeol (chuông và chày được vẽ động)
  dgBellPavilion(c) {
    c.save(); c.scale(.72, .72);
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 0, 6, 120, 12); c.fill();
    c.fillStyle = '#c9c2b4'; rr(c, -112, -16, 224, 20, 3); c.fill(); c.fillStyle = '#ddd6c8'; rr(c, -112, -16, 224, 6, 3); c.fill();
    c.fillStyle = '#a8a094'; for (let x = -100; x <= 100; x += 25) c.fillRect(x, -10, 1.4, 14);
    for (const x of [-92, 92]) {
      c.fillStyle = '#b8323f'; c.fillRect(x - 6, -182, 12, 168); c.fillStyle = '#d24a55'; c.fillRect(x - 6, -182, 3, 168);
      c.fillStyle = '#8a96a3'; rr(c, x - 10, -20, 20, 8, 2); c.fill();
    }
    c.fillStyle = '#2f6a5a'; c.fillRect(-104, -192, 208, 14); c.fillStyle = '#3f8a6a'; c.fillRect(-104, -192, 208, 4);
    c.fillStyle = '#d6a650'; for (let x = -96; x <= 96; x += 16) c.fillRect(x - 3, -190, 6, 9);
    c.fillStyle = '#5a3a24'; c.fillRect(-60, -178, 120, 8);
    dgRoof(c, 0, -192, 260, 40, '#3e4a56');
    c.fillStyle = '#5a3a24'; rr(c, -46, -186, 92, 22, 3); c.fill(); c.fillStyle = '#f4e6c8'; rr(c, -42, -183, 84, 16, 2); c.fill();
    c.fillStyle = '#3a2a20'; c.font = `bold 12px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('달구벌대종', 0, -174.6);
    c.restore();
  },
  // quầy bánh bao dẹt: chảo gang, bánh xếp hàng, ghế nhựa
  dgManduStall(c) {
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 0, 4, 92, 8); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(-84, -132, 168, 12);
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#e5484d'; c.beginPath(); c.moveTo(-84 + i * 21, -120); c.lineTo(-63 + i * 21, -120); c.lineTo(-63 + i * 21, -110); c.quadraticCurveTo(-73.5 + i * 21, -104, -84 + i * 21, -110); c.closePath(); c.fill(); }
    c.fillStyle = '#9aa7b5'; for (const x of [-80, 80]) c.fillRect(x - 2, -120, 4, 120);
    c.fillStyle = '#c9b8a0'; rr(c, -76, -54, 152, 50, 4); c.fill(); c.fillStyle = '#b5a088'; c.fillRect(-76, -54, 152, 6);
    c.fillStyle = '#3a3a40'; rr(c, -60, -62, 84, 12, 3); c.fill(); c.fillStyle = '#5d5d66'; rr(c, -58, -64, 80, 6, 3); c.fill();
    for (let k = 0; k < 6; k++) { const x = -52 + k * 13; c.fillStyle = '#e8c48a'; c.beginPath(); c.moveTo(x - 5, -64); c.quadraticCurveTo(x, -70, x + 6, -64); c.closePath(); c.fill(); c.fillStyle = '#c98a40'; c.fillRect(x - 4, -65, 9, 1.4); }
    c.fillStyle = '#ffffff'; ell(c, 53, -60, 18, 6); c.fill(); c.fillStyle = '#e2ddd2'; ell(c, 53, -59, 13, 3.6); c.fill();
    for (let k = 0; k < 3; k++) { const x = 44 + k * 9; c.fillStyle = '#d9a55a'; c.beginPath(); c.moveTo(x - 5, -59); c.quadraticCurveTo(x, -66, x + 5, -59); c.closePath(); c.fill(); c.fillStyle = '#b9772f'; c.fillRect(x - 4, -60, 8, 1.2); }
    c.fillStyle = '#ffffff'; c.font = `bold 9px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const [x, col] of [[-100, '#3f8ee0'], [100, '#e5484d']]) { c.fillStyle = col; rr(c, x - 9, -16, 18, 4, 2); c.fill(); c.fillRect(x - 7, -12, 2, 12); c.fillRect(x + 5, -12, 2, 12); }
    koSign(c, 0, -142, 96, 24, '#ffd24a', '#7a2a1a', '납작만두', 15);
  },
  // cầu đá bước qua suối (vẽ xuống dưới mặt nước)
  dgStones(c) {
    const pts = [[0, 18], [16, 46], [6, 76], [22, 106], [10, 136], [26, 166]];
    for (const [x, y] of pts) {
      c.fillStyle = 'rgba(30,70,90,.3)'; ell(c, x, y + 6, 20, 7); c.fill();
      c.fillStyle = '#b9b2a4'; rr(c, x - 18, y - 9, 36, 16, 7); c.fill();
      c.fillStyle = '#d5cfc2'; rr(c, x - 16, y - 9, 32, 9, 6); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x - 22, y + 7); c.quadraticCurveTo(x - 26, y + 2, x - 20, y - 2); c.moveTo(x + 22, y + 7); c.quadraticCurveTo(x + 26, y + 2, x + 20, y - 2); c.stroke();
    }
  },
  // khóm sậy ven suối
  dgReeds(c) {
    c.strokeStyle = '#7a9a4a'; c.lineWidth = 1.6; c.lineCap = 'round';
    for (let k = 0; k < 9; k++) { const x = -14 + k * 3.5, h = 26 + ((k * 7) % 11); c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + (k % 2 ? 4 : -3), -h * .5, x + (k % 3 - 1) * 5, -h); c.stroke(); }
    c.fillStyle = '#a8784a'; for (const [x, y] of [[-8, -34], [3, -38], [12, -32]]) { ell(c, x, y, 2.2, 6); c.fill(); }
    c.strokeStyle = '#9ab85a'; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(-10 + k * 5, 0); c.lineTo(-16 + k * 7, -16); c.stroke(); }
  },
  // cò xám: lội chậm trên bãi cát, cổ gật theo bước; đứng lại thì rướn cổ ngó quanh hoặc cúi mổ
  waegari(c, t, moving) {
    const st = moving ? Math.sin(t * 6) : 0, peck = !moving && Math.sin(t * .7) > .75, crane = !moving && !peck && Math.sin(t * .7) < -.4;
    c.fillStyle = 'rgba(30,30,20,.16)'; ell(c, 0, 1, 12, 2.6); c.fill();
    c.strokeStyle = '#c9a03a'; c.lineWidth = 1.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-2, -18); c.lineTo(-2 + st * 4, -8); c.lineTo(-2 + st * 5, 0); c.moveTo(2, -18); c.lineTo(2 - st * 4, -8); c.lineTo(2 - st * 5, 0); c.stroke();
    c.fillStyle = '#9aa7b5'; c.beginPath(); c.moveTo(-14, -24); c.quadraticCurveTo(-4, -32, 8, -26); c.quadraticCurveTo(6, -18, -4, -17); c.quadraticCurveTo(-12, -17, -18, -14); c.closePath(); c.fill();
    c.fillStyle = '#6b7684'; c.beginPath(); c.moveTo(-12, -24); c.quadraticCurveTo(-2, -26, 6, -22); c.quadraticCurveTo(-4, -18, -18, -14); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(-17, -15); c.lineTo(-23, -12); c.lineTo(-15, -13); c.closePath(); c.fill();
    const nod = moving ? Math.sin(t * 6) * 2 : 0;
    let hx, hy;
    c.strokeStyle = '#d5dce4'; c.lineWidth = 3.6; c.beginPath(); c.moveTo(5, -27);
    if (peck) { hx = 18; hy = -6; c.quadraticCurveTo(14, -26, hx - 2, hy - 2); }
    else if (crane) { hx = 9; hy = -50; c.quadraticCurveTo(13, -36, hx, hy + 3); }
    else { hx = 12 + nod; hy = -42; c.quadraticCurveTo(4 + nod, -34, 8 + nod, -38); c.quadraticCurveTo(10 + nod, -41, hx - 1, hy + 1); }
    c.stroke();
    c.fillStyle = '#eef1f4'; circ(c, hx, hy, 3.6); c.fill();
    c.fillStyle = '#2b2f38'; c.fillRect(hx - 3.6, hy - 2.6, 7.2, 1.6);
    c.strokeStyle = '#2b2f38'; c.lineWidth = .9; c.beginPath(); c.moveTo(hx - 3, hy - 1.8); c.lineTo(hx - 9, hy - 3.6); c.stroke();
    c.fillStyle = '#e8a04a'; c.beginPath(); if (peck) { c.moveTo(hx + 1.6, hy + 2); c.lineTo(hx + 4, hy + 10); c.lineTo(hx - .6, hy + 3); } else { c.moveTo(hx + 2.6, hy - .8); c.lineTo(hx + 12, hy + .8); c.lineTo(hx + 2.6, hy + 1.8); } c.closePath(); c.fill();
    c.fillStyle = '#1f2430'; circ(c, hx + 1, hy - .4, .9); c.fill();
    if (peck) { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1; ell(c, hx + 3, hy + 11, 5, 1.4); c.stroke(); }
  }
});
function dgHerbShopDraw(c, v) {
  c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 112, 9); c.fill();
  c.fillStyle = '#a8a094'; rr(c, -108, -14, 216, 14, 2); c.fill(); c.fillStyle = '#c9c2b4'; rr(c, -108, -14, 216, 5, 2); c.fill();
  c.fillStyle = '#f2e8d4'; c.fillRect(-98, -132, 196, 118);
  for (const x of [-98, -34, 34, 98]) { c.fillStyle = '#7a4a2a'; c.fillRect(x - 4, -136, 8, 122); }
  c.fillStyle = '#7a4a2a'; c.fillRect(-100, -138, 200, 8);
  dgRoof(c, 0, -138, 236, 40, v ? '#4a5562' : '#3e4a56');
  // tủ thuốc nhiều ngăn bên trong, quầy gỗ
  c.fillStyle = '#5a3a24'; c.fillRect(-90, -122, 52, 96); dgDrawers(c, -88, -118, 48, 70, 4, 6);
  c.fillStyle = '#5a3a24'; c.fillRect(38, -122, 52, 96); dgDrawers(c, 40, -118, 48, 70, 4, 6);
  c.fillStyle = '#ffe9c4'; c.fillRect(-30, -126, 60, 70);
  c.fillStyle = '#e8d8b8'; for (let x = -26; x < 30; x += 12) c.fillRect(x, -126, 1.4, 70); for (let y = -120; y < -56; y += 12) c.fillRect(-30, y, 60, 1.4);
  c.fillStyle = '#8a5a32'; rr(c, -96, -46, 192, 12, 2); c.fill(); c.fillStyle = '#a8703f'; c.fillRect(-96, -46, 192, 4);
  // bó dược liệu treo dưới hiên
  c.strokeStyle = '#5a3a24'; c.lineWidth = 1;
  for (const [x, col] of [[-62, '#8a6a3a'], [-48, '#6b8a3a'], [52, '#a8703f'], [66, '#c9a23a']]) { c.beginPath(); c.moveTo(x, -130); c.lineTo(x, -122); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x - 5, -122); c.lineTo(x + 5, -122); c.lineTo(x + 3, -104); c.lineTo(x - 3, -104); c.closePath(); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(x - 5, -123, 10, 2.4); }
  // mẹt phơi dược liệu và sâm trong giỏ trước hiên
  dgBasket(c, -66, -22, 22, v * 3 + 1); dgBasket(c, -16, -18, 20, v * 3 + 2); dgBasket(c, 34, -22, 22, v * 3 + 3);
  c.fillStyle = '#b98a50'; rr(c, 66, -34, 30, 24, 4); c.fill(); c.fillStyle = '#d9c09a'; for (let k = 0; k < 5; k++) { c.save(); c.translate(70 + k * 5, -34); c.rotate(-.3 + k * .15); rr(c, -1.6, -14, 3.2, 16, 1.6); c.fill(); c.restore(); }
  if (!v) {
    c.strokeStyle = '#3a2a20'; c.lineWidth = 1; c.beginPath(); c.moveTo(-20, -130); c.lineTo(-20, -126); c.moveTo(20, -130); c.lineTo(20, -126); c.stroke();
    c.fillStyle = '#5a3a24'; rr(c, -30, -128, 60, 24, 3); c.fill(); c.fillStyle = '#f4e6c8'; rr(c, -27, -125, 54, 18, 2); c.fill();
    c.fillStyle = '#7a2a1a'; c.font = `bold 13px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('약재', 0, -115.4);
  } else {
    c.fillStyle = '#5a3a24'; rr(c, -24, -128, 48, 14, 3); c.fill(); c.fillStyle = '#d6a650'; for (let k = -1; k <= 1; k++) { circ(c, k * 12, -121, 3); c.fill(); }
  }
}
