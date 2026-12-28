// Hình vẽ cho Vùng 22 (Phố Seongsu và rừng Seoul, đầu hè): chị Hayoon chủ công ty khởi nghiệp cầm máy tính bảng, anh Seungmin thiết kế web ôm laptop, chị Sora bán hàng ở chợ đồ cũ, anh Jiho huấn luyện chó dắt một chú chó nhỏ, bác Gilsu thợ đóng giày cầm chiếc giày da; văn phòng chia sẻ, tiệm giày thủ công, quán cà phê xưởng gạch đỏ, cửa hàng pop-up, ga Seongsu trên cao có tàu chạy, trạm xe đạp Ttareungi, chợ đồ cũ, đài phun nước dưới sàn, sân chơi cho chó, vườn bướm, cầu Seongsu, du thuyền sông Hàn; hươu sao
Object.assign(LOOK, {
  founderyoon: { skin: '#f6d3bb', hair: '#2b2128', style: 'pony', top: '#2f3a55', bot: '#c9b8a0', shirt: true, tablet: true },
  remotekim: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#7ab8f0', bot: '#5d6b7a', glasses: true, laptop: true },
  secondpark: { skin: '#f8d5bd', hair: '#5a3a2a', style: 'long', top: '#ffd24a', bot: '#3f8ee0', cap: '#e5484d', bag: '#2bb35a' },
  dogjung: { skin: '#e8b996', hair: '#2b2020', style: 'short', top: '#2bb35a', bot: '#2f3a55', cap: '#1f2430', whistle: true, leash: '#e8a04a' },
  shoemakeroh: { skin: '#ecc3a3', hair: '#cfc9c2', style: 'short', top: '#f4efe4', bot: '#4a3a30', apron: '#8a5a3a', glasses: true, shoe: true, iconS: 1.8 },
  ss1: { skin: '#f8d5bd', hair: '#3a2420', style: 'bob', top: '#ffffff', bot: '#8a5ea8', cup: true, bag: '#d9b38a' },
  ss2: { skin: '#efc39f', hair: '#231c1c', style: 'short', top: '#1f2430', bot: '#c9b8a0', phone: true, cap: '#ffffff' },
  ss3: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#ff9f43', bot: '#3f8ee0', kid: true, cap: '#2bb35a' },
  ss4: { skin: '#f6d3bb', hair: '#5a3a2a', style: 'long', top: '#b38cf0', bot: '#f4efe4', bag: '#e5484d' },
  ss5: { skin: '#f8d5bd', hair: '#2b2128', style: 'pony', top: '#ff9ac1', bot: '#1f2430', phone: true },
  ss6: { skin: '#e8b996', hair: '#1f1a1d', style: 'short', top: '#f4efe4', bot: '#2f3a55', shades: true },
  ss7: { skin: '#f9d8c2', hair: '#3a2420', style: 'pony', top: '#7ae0d0', bot: '#ff9ac1', kid: true }
});

// ───── hàm vẽ dùng chung ─────
// tường gạch đỏ xếp so le, vài viên sẫm màu
function ssBricks(c, x, y, w, h, base) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = base; c.fillRect(x, y, w, h);
  const r = rng(Math.round(x * 3 + y * 7 + w));
  c.fillStyle = 'rgba(70,15,5,.2)';
  for (let i = 0; i < w * h / 260; i++) { const row = (r() * h / 7) | 0, xx = x + ((r() * w / 14) | 0) * 14 + (row % 2 ? 7 : 0), yy = y + row * 7; c.fillRect(xx + .5, yy + .5, 13, 6); }
  c.strokeStyle = 'rgba(255,230,210,.3)'; c.lineWidth = 1;
  for (let yy = y, row = 0; yy < y + h; yy += 7, row++) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); for (let xx = x + (row % 2 ? 7 : 0); xx < x + w; xx += 14) { c.moveTo(xx, yy); c.lineTo(xx, yy + 7); } c.stroke(); }
  c.restore();
}
// giày da nhìn ngang, mũi giày quay sang phải
function ssShoe(c, x, y, s, col, heel) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = shade(col, -.4); rr(c, -10, -2, 21, 3, 1.4); c.fill();
  if (heel) { c.fillRect(-10, -2, 4, 6); }
  c.fillStyle = col; c.beginPath(); c.moveTo(-10, -1.5); c.lineTo(-10, -9); c.quadraticCurveTo(-6, -10, -3, -6.5); c.quadraticCurveTo(4, -6.5, 9, -4.5); c.quadraticCurveTo(12.5, -2.5, 11, -1.5); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.32)'; ell(c, 4, -4.4, 3, 1); c.fill();
  c.strokeStyle = shade(col, -.3); c.lineWidth = .8; c.beginPath(); c.moveTo(-3, -6.5); c.lineTo(-1, -4); c.stroke();
  c.restore();
}
// chó nhỏ nhìn ngang, đầu quay sang phải
function ssPup(c, x, y, t, moving, col = '#e8a04a') {
  const b = moving ? Math.abs(Math.sin(t * 14)) * 1.4 : 0, lg = moving ? Math.sin(t * 14) * 2.2 : 0, wag = Math.sin(t * 12) * .5;
  c.save(); c.translate(x, y);
  c.fillStyle = 'rgba(0,0,0,.14)'; ell(c, 1, 1, 11, 2.6); c.fill();
  c.translate(0, -b);
  c.fillStyle = shade(col, -.18); for (const [lx, s] of [[-6, 1], [-3, -1], [4, 1], [7, -1]]) c.fillRect(lx - 1.2 + s * lg * .5, -6, 2.4, 6 + b);
  c.save(); c.translate(-9, -11); c.rotate(wag); c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(-1, -3, 3.2, Math.PI * .5, Math.PI * 1.9); c.stroke(); c.restore();
  c.fillStyle = col; ell(c, 0, -9, 10, 5); c.fill();
  c.fillStyle = '#fff4e6'; ell(c, 2, -6.4, 6, 2.2); c.fill();
  c.fillStyle = col; circ(c, 9, -14, 5.2); c.fill();
  c.beginPath(); c.moveTo(5.5, -17); c.lineTo(7, -22.5); c.lineTo(10, -18); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(10, -18.5); c.lineTo(13, -22); c.lineTo(13.4, -16.5); c.closePath(); c.fill();
  c.fillStyle = '#fff4e6'; ell(c, 12.2, -12.4, 3.2, 2.3); c.fill();
  c.fillStyle = '#2b2128'; circ(c, 15, -13.2, 1.1); c.fill(); circ(c, 10.6, -15.4, .9); c.fill();
  c.restore();
}
// mặt chó và mặt mèo nhìn thẳng (dùng cho icon)
function ssDogFace(c, x, y, r, col = '#e8a04a', mood = 'happy') {
  c.fillStyle = shade(col, -.25);
  for (const s of [-1, 1]) { c.save(); c.translate(x + s * r * .82, y - r * .05); c.rotate(s * .25); ell(c, 0, 0, r * .3, r * .62); c.fill(); c.restore(); }
  c.fillStyle = col; circ(c, x, y, r); c.fill();
  c.fillStyle = '#fff4e6'; ell(c, x, y + r * .4, r * .52, r * .4); c.fill();
  c.fillStyle = '#2b2128'; ell(c, x, y + r * .22, r * .17, r * .12); c.fill();
  c.strokeStyle = '#2b2128'; c.lineWidth = Math.max(1.2, r * .07); c.lineCap = 'round';
  if (mood === 'sad') { for (const s of [-1, 1]) { c.beginPath(); c.arc(x + s * r * .38, y - r * .1, r * .12, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); } c.beginPath(); c.arc(x, y + r * .68, r * .16, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); }
  else {
    for (const s of [-1, 1]) { circ(c, x + s * r * .38, y - r * .12, r * .1); c.fill(); }
    c.beginPath(); c.moveTo(x, y + r * .3); c.lineTo(x, y + r * .44); c.arc(x - r * .12, y + r * .44, r * .12, 0, Math.PI * .9); c.moveTo(x, y + r * .44); c.arc(x + r * .12, y + r * .44, r * .12, Math.PI, Math.PI * .1, true); c.stroke();
    if (mood === 'happy') { c.fillStyle = '#ff8aa8'; ell(c, x, y + r * .64, r * .1, r * .14); c.fill(); }
  }
}
function ssCatFace(c, x, y, r, col = '#9aa3ad') {
  c.fillStyle = col;
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * r * .9, y - r * .2); c.lineTo(x + s * r * .72, y - r * 1.15); c.lineTo(x + s * r * .2, y - r * .78); c.closePath(); c.fill(); }
  circ(c, x, y, r); c.fill();
  c.fillStyle = '#ffb3c6'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * r * .72, y - r * .45); c.lineTo(x + s * r * .66, y - r * .92); c.lineTo(x + s * r * .36, y - r * .7); c.closePath(); c.fill(); }
  c.fillStyle = '#2b2128'; for (const s of [-1, 1]) { ell(c, x + s * r * .38, y - r * .05, r * .09, r * .15); c.fill(); }
  c.fillStyle = '#ff8aa8'; c.beginPath(); c.moveTo(x - r * .1, y + r * .2); c.lineTo(x + r * .1, y + r * .2); c.lineTo(x, y + r * .32); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(40,40,50,.55)'; c.lineWidth = 1; for (const s of [-1, 1]) for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x + s * r * .3, y + r * .35); c.lineTo(x + s * r * 1.1, y + r * (.3 + k * .12)); c.stroke(); }
}
// đồng xu có ký hiệu won
function ssCoin(c, x, y, r) {
  c.fillStyle = '#e8a82a'; circ(c, x, y + r * .18, r); c.fill();
  c.fillStyle = '#ffd24a'; circ(c, x, y, r); c.fill();
  c.fillStyle = '#c98a1a'; c.font = `bold ${Math.round(r * 1.25)}px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', x, y + r * .06);
}
// người tí hon cho icon: thân, đầu, tóc
function ssPerson(c, x, y, s, shirt, hair = '#2b2020', skin = '#f1cdb3') {
  c.fillStyle = shirt; rr(c, x - 9 * s, y - 2 * s, 18 * s, 22 * s, 6 * s); c.fill();
  c.fillStyle = skin; circ(c, x, y - 10 * s, 8 * s); c.fill();
  c.fillStyle = hair; c.beginPath(); c.arc(x, y - 11 * s, 8.4 * s, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
}
function ssArrow(c, x0, y0, x1, y1, col, w = 5) {
  const a = Math.atan2(y1 - y0, x1 - x0);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - Math.cos(a) * w, y1 - Math.sin(a) * w); c.stroke();
  c.fillStyle = col; c.beginPath(); c.moveTo(x1 + Math.cos(a) * w * .6, y1 + Math.sin(a) * w * .6); c.lineTo(x1 - Math.cos(a - .55) * w * 3, y1 - Math.sin(a - .55) * w * 3); c.lineTo(x1 - Math.cos(a + .55) * w * 3, y1 - Math.sin(a + .55) * w * 3); c.closePath(); c.fill();
}

// laptop ôm trước ngực, chú chó nhỏ đi bên cạnh, chiếc giày da trên tay
const _chibiBase19 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase19(c, L, dir, t, walk);
  if (!(L.laptop || L.leash || L.shoe)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.laptop && !back) {
    c.save(); c.translate(side ? 5 : 0, by - 19);
    if (side) { c.fillStyle = '#9aa7b5'; rr(c, -1, -1, 13, 3, 1); c.fill(); c.fillStyle = '#5d6b7a'; c.save(); c.translate(1, -1); c.rotate(-1.1); rr(c, 0, -1, 12, 2.4, 1); c.fill(); c.restore(); }
    else {
      c.fillStyle = '#c9d2dc'; rr(c, -9, -10, 18, 11, 2); c.fill();
      c.fillStyle = '#ffffff'; circ(c, 0, -4.6, 1.8); c.fill();
      c.fillStyle = '#9aa7b5'; rr(c, -10, 0, 20, 3, 1.4); c.fill();
      c.fillStyle = L.skin; circ(c, -8, 1, 2.2); c.fill(); circ(c, 8, 1, 2.2); c.fill();
    }
    c.restore();
  }
  if (L.shoe && !back) {
    const x = side ? 7 : 9, y = by - 16;
    ssShoe(c, x + 2, y + 2, .62, '#7a4a2a');
    c.fillStyle = L.skin; circ(c, x - 1, y, 2.2); c.fill();
  }
  if (L.leash) {
    const t2 = t * (walk ? 1 : .4), dx = 19, hx = side ? 6 : 9, hy = by - 15;
    ssPup(c, dx, 2, t2, walk, L.leash);
    c.strokeStyle = '#e5484d'; c.lineWidth = 1; c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(hx + 8, by - 4, dx + 7, -11); c.stroke();
    c.fillStyle = '#e5484d'; c.fillRect(dx + 5.5, -12, 3, 2);
    if (!back) { c.fillStyle = L.skin; circ(c, hx, hy, 2.1); c.fill(); }
  }
  c.restore();
};

// ───── hiệu ứng động ─────
// tàu điện tuyến 2 (xanh lá, trắng): chạy từ phía đông vào ga, dừng, rồi chạy tiếp về phía tây
function ssTrain(c, t) {
  const u = t % 30; let x;
  if (u < 8) { const k = u / 8; x = 2020 + 720 * (1 - k) * (1 - k); }
  else if (u < 14) x = 2020;
  else if (u < 24) { const k = (u - 14) / 10; x = 2020 - 900 * k * k; }
  else return;
  const stop = u >= 8 && u < 14, y = 376;
  c.save(); c.beginPath(); c.rect(1470, 300, 930, 80); c.clip();
  for (let k = 0; k < 2; k++) {
    const x0 = x - 112 + k * 114;
    c.fillStyle = 'rgba(20,30,40,.25)'; c.fillRect(x0 + 2, y - 2, 108, 4);
    c.fillStyle = '#f4f6f8'; rr(c, x0, y - 38, 110, 36, k === 0 ? 10 : 4); c.fill();
    if (k === 0) { c.fillStyle = '#2b2f38'; rr(c, x0 + 2, y - 33, 14, 14, 4); c.fill(); c.fillStyle = '#ffe9a0'; c.fillRect(x0 + 3, y - 12, 5, 3); }
    c.fillStyle = '#2bb35a'; c.fillRect(x0 + (k === 0 ? 4 : 0), y - 16, 110 - (k === 0 ? 4 : 0), 6);
    c.fillStyle = '#9fd0ea'; for (let i = 0; i < 4; i++) { const wx = x0 + 22 + i * 22; rr(c, wx, y - 33, 14, 13, 2); c.fill(); }
    c.fillStyle = stop ? '#3a4250' : '#c9d2dc';
    for (const dx of [16, 60, 98]) if (dx < 106) { c.fillRect(x0 + dx - 1, y - 34, 2, 30); }
    c.fillStyle = '#5d6b7a'; c.fillRect(x0 + 4, y - 4, 102, 3);
    c.fillStyle = '#c9d2dc'; c.fillRect(x0 + 10, y - 40, 90, 3);
  }
  c.restore();
}
// mặt sông Hàn: vệt sáng trôi, gợn sóng nhỏ
function ssRiver(c, x0, x1, y, t) {
  const w = x1 - x0;
  c.fillStyle = 'rgba(255,255,255,.4)';
  for (let i = 0; i < 12; i++) { const xx = x0 + ((i * 89 + t * 10) % w), yy = y + 16 + (i * 41) % 200; c.fillRect(xx, yy, 14 + (i % 3) * 8, 1.6); }
  c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1.2;
  for (let i = 0; i < 5; i++) { const xx = x0 + ((i * 131 + t * 6) % w), yy = y + 40 + (i * 53) % 170; c.beginPath(); c.arc(xx, yy, 6, Math.PI * 1.1, Math.PI * 1.9); c.arc(xx + 12, yy, 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
}
// du thuyền sông Hàn chạy qua lại, quay đầu ở hai bên
function ssCruiseX(t) { const p = (t * .012) % 2, k = p < 1 ? p : 2 - p; return 380 + 1480 * (.5 - .5 * Math.cos(k * Math.PI)); }
function ssCruise(c, t) {
  const p = (t * .012) % 2, x = ssCruiseX(t), y = 1196 + Math.sin(t * 1.3) * 1.5, dir = p < 1 ? 1 : -1;
  c.save(); c.translate(x, y); c.scale(dir, 1);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-80, 6); c.lineTo(-130, 10); c.moveTo(-80, 9); c.lineTo(-120, 16); c.stroke();
  c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-78, -14); c.lineTo(66, -14); c.quadraticCurveTo(84, -12, 76, 4); c.lineTo(-72, 4); c.closePath(); c.fill();
  c.fillStyle = '#2f6fb0'; c.fillRect(-76, -6, 148, 4);
  c.fillStyle = '#f4f6f8'; rr(c, -56, -36, 96, 22, 4); c.fill();
  c.fillStyle = '#9fd0ea'; for (let i = 0; i < 7; i++) { rr(c, -50 + i * 13, -31, 9, 10, 2); c.fill(); }
  c.fillStyle = '#e9eef3'; rr(c, -36, -50, 56, 14, 3); c.fill();
  c.fillStyle = '#2f6fb0'; c.fillRect(-36, -52, 56, 3);
  c.strokeStyle = '#c9d2dc'; c.lineWidth = 1.2; c.beginPath(); for (let x2 = -54; x2 <= 38; x2 += 10) { c.moveTo(x2, -36); c.lineTo(x2, -42); } c.moveTo(-54, -42); c.lineTo(38, -42); c.stroke();
  c.fillStyle = '#e5484d'; c.fillRect(-6, -64, 2, 12); c.beginPath(); c.moveTo(-4, -64); c.lineTo(6, -61); c.lineTo(-4, -58); c.closePath(); c.fill();
  c.restore();
}
// xe chạy hai chiều trên cầu Seongsu
function ssBridgeCars(c, x, y0, y1, t) {
  c.save(); c.beginPath(); c.rect(x - 30, y0, 60, y1 - y0); c.clip();
  const cols = ['#e5484d', '#ffffff', '#2f6fb0', '#ffd24a', '#5d6b7a', '#2bb35a'];
  for (let k = 0; k < 6; k++) {
    const up = k % 2 === 0, u = (t * .06 + k * .17) % 1, yy = up ? y1 + 20 - u * (y1 - y0 + 40) : y0 - 20 + u * (y1 - y0 + 40), xx = x + (up ? 12 : -12);
    c.fillStyle = 'rgba(0,0,0,.2)'; rr(c, xx - 6, yy - 9, 13, 21, 4); c.fill();
    c.fillStyle = cols[k]; rr(c, xx - 7, yy - 11, 14, 22, 4); c.fill();
    c.fillStyle = '#2b2f38'; rr(c, xx - 5, yy + (up ? -7 : 2), 10, 5, 1.5); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(xx - 5, yy - 2, 10, 2);
  }
  c.restore();
}
// đài phun nước dưới sàn: các tia nước nhô lên hạ xuống theo làn sóng
function ssJets(c, cx, cy, t, j0 = 0, j1 = 2) {
  for (let j = j0; j <= j1; j++) for (let i = 0; i < 5; i++) {
    const x = cx - 96 + i * 48, y = cy - 36 + j * 36, h = Math.max(0, Math.sin(t * 1.8 - i * .8 - j * .5)) * 58;
    if (h < 3) { c.fillStyle = 'rgba(180,220,240,.5)'; ell(c, x, y, 5, 2); c.fill(); continue; }
    c.fillStyle = 'rgba(200,235,250,.35)'; ell(c, x, y, 9 + h * .1, 3); c.fill();
    c.fillStyle = 'rgba(225,245,255,.75)'; c.beginPath(); c.moveTo(x - 3.4, y); c.quadraticCurveTo(x - 2, y - h * .6, x - 4.4, y - h); c.lineTo(x + 4.4, y - h); c.quadraticCurveTo(x + 2, y - h * .6, x + 3.4, y); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(x - 1, y - h, 1.6, h);
    c.fillStyle = 'rgba(255,255,255,.92)'; circ(c, x, y - h, 4.6); c.fill(); circ(c, x - 3.4, y - h + 2, 2.6); c.fill(); circ(c, x + 3.4, y - h + 2, 2.6); c.fill();
    for (let d = 0; d < 4; d++) { const a = d * 1.6 + t * 3 + i, rr0 = 4 + ((t * 20 + d * 5) % 9); c.fillStyle = 'rgba(235,248,255,.8)'; circ(c, x + Math.cos(a) * rr0, y - h + 2 + Math.abs(Math.sin(a)) * rr0, 1.2); c.fill(); }
  }
}
// bóng bay buộc ở góc cửa hàng pop-up
function ssBalloons(c, x, y, t) {
  const cols = ['#ff5d8f', '#ffd24a', '#3f8ee0', '#ffffff', '#b38cf0'];
  for (let k = 0; k < 5; k++) {
    const bx = x - 22 + k * 11 + Math.sin(t * 1.4 + k) * 3, byy = y - 50 - (k % 2) * 14 - Math.sin(t * 1.1 + k * 2) * 2;
    c.strokeStyle = 'rgba(90,90,100,.6)'; c.lineWidth = .8; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + bx) / 2 + 3, (y + byy) / 2, bx, byy + 9); c.stroke();
    c.fillStyle = cols[k]; ell(c, bx, byy, 7, 8.6); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, bx - 2.4, byy - 3, 1.8, 2.6); c.fill();
    c.fillStyle = cols[k]; c.beginPath(); c.moveTo(bx - 1.6, byy + 9.4); c.lineTo(bx + 1.6, byy + 9.4); c.lineTo(bx, byy + 7.6); c.closePath(); c.fill();
  }
}

Object.assign(ICONS, {
  // ── Khởi nghiệp ──
  rocketlaunch(c) {
    c.fillStyle = '#e3e8ee'; for (const [x, y, r] of [[22, 100, 14], [42, 106, 12], [12, 86, 9], [36, 90, 10], [58, 108, 8]]) { circ(c, x, y, r); c.fill(); }
    c.save(); c.translate(66, 50); c.rotate(.62);
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(-9, 26); c.quadraticCurveTo(0, 56, 9, 26); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-5, 26); c.quadraticCurveTo(0, 44, 5, 26); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 11, 6); c.lineTo(s * 22, 28); c.lineTo(s * 9, 24); c.closePath(); c.fill(); }
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(0, -42); c.quadraticCurveTo(17, -22, 13, 26); c.lineTo(-13, 26); c.quadraticCurveTo(-17, -22, 0, -42); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(0, -42); c.quadraticCurveTo(11, -32, 13, -22); c.lineTo(-13, -22); c.quadraticCurveTo(-11, -32, 0, -42); c.fill();
    c.fillStyle = '#9aa7b5'; c.fillRect(-12, 20, 24, 6);
    c.fillStyle = '#3f8ee0'; circ(c, 0, -4, 7.5); c.fill(); c.fillStyle = '#bfe3f7'; circ(c, -2, -6, 3); c.fill();
    c.restore();
    star(c, 100, 90, 7, 3, '#ffd24a'); star(c, 22, 22, 6, 2.4, '#ffd24a'); star(c, 106, 20, 4, 1.6, '#ffd24a');
  },
  investcoin(c) {
    shadow(c, 34, 108);
    c.fillStyle = '#c26a3a'; c.beginPath(); c.moveTo(32, 74); c.lineTo(88, 74); c.lineTo(80, 106); c.lineTo(40, 106); c.closePath(); c.fill();
    c.fillStyle = '#a8552a'; rr(c, 28, 68, 64, 10, 3); c.fill();
    c.fillStyle = '#6b4a2e'; ell(c, 60, 70, 28, 4); c.fill();
    c.strokeStyle = '#3f8a4a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 70); c.quadraticCurveTo(57, 52, 61, 36); c.stroke();
    c.fillStyle = '#5fb36a'; c.beginPath(); c.moveTo(59, 54); c.quadraticCurveTo(38, 56, 30, 40); c.quadraticCurveTo(50, 34, 59, 54); c.fill();
    c.beginPath(); c.moveTo(61, 44); c.quadraticCurveTo(80, 44, 90, 28); c.quadraticCurveTo(70, 24, 61, 44); c.fill();
    ssCoin(c, 61, 24, 12);
    ssCoin(c, 100, 56, 8); ssArrow(c, 100, 70, 84, 86, '#2bb35a', 3);
    c.fillStyle = '#ffd24a'; for (const [x, y] of [[48, 70], [70, 69]]) { ell(c, x, y, 6, 2.4); c.fill(); }
  },
  bizplan(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#ffffff'; rr(c, 18, 8, 72, 96, 5); c.fill(); c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; rr(c, 18, 8, 72, 96, 5); c.stroke();
    c.fillStyle = '#2f4a7a'; c.fillRect(26, 16, 56, 8);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(44, 48); c.arc(44, 48, 14, -Math.PI / 2, Math.PI * .7); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(44, 48); c.arc(44, 48, 14, Math.PI * .7, Math.PI * 1.2); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(44, 48); c.arc(44, 48, 14, Math.PI * 1.2, Math.PI * 1.5); c.closePath(); c.fill();
    c.fillStyle = '#9aa7b5'; for (const y of [36, 44, 52]) c.fillRect(64, y, 18, 3);
    for (const [x, h] of [[30, 12], [42, 18], [54, 24], [66, 30]]) { c.fillStyle = '#2bb35a'; c.fillRect(x, 96 - h, 8, h); }
    c.save(); c.translate(98, 60); c.rotate(.45); c.fillStyle = '#ffd24a'; rr(c, -4, -34, 8, 48, 2); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(-4, -34, 8, 6); c.fillStyle = '#f1cdb3'; c.beginPath(); c.moveTo(-4, 14); c.lineTo(4, 14); c.lineTo(0, 24); c.closePath(); c.fill(); c.restore();
  },
  rivalrace(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#e8865a'; c.fillRect(4, 84, 112, 22); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(4, 95); c.lineTo(116, 95); c.stroke();
    c.fillStyle = '#9aa7b5'; c.fillRect(100, 30, 3, 60); c.fillRect(112, 30, 3, 60);
    c.fillStyle = '#fff'; for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? '#2b2f38' : '#fff'; c.fillRect(103, 32 + k * 7, 9, 7); }
    const run = (x, y, col, hair) => {
      c.strokeStyle = '#f1cdb3'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y + 14); c.lineTo(x + 12, y + 26); c.lineTo(x + 8, y + 36); c.moveTo(x, y + 14); c.lineTo(x - 10, y + 24); c.lineTo(x - 18, y + 22); c.stroke();
      c.beginPath(); c.moveTo(x + 2, y); c.lineTo(x + 14, y + 6); c.moveTo(x + 2, y); c.lineTo(x - 10, y + 4); c.stroke();
      c.fillStyle = col; c.save(); c.translate(x + 1, y + 6); c.rotate(.3); rr(c, -6, -10, 12, 20, 5); c.fill(); c.restore();
      ccFace(c, x + 6, y - 10, 8, '#f1cdb3', hair);
    };
    run(70, 44, '#3f8ee0', '#2b2020'); run(36, 52, '#e5484d', '#5a3a2a');
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; for (const [x, y] of [[4, 50], [8, 62], [2, 74]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
  },
  riskcliff(c) {
    c.fillStyle = '#bfe3f7'; c.fillRect(0, 0, 120, 120);
    c.fillStyle = '#8a6a4a'; c.beginPath(); c.moveTo(0, 70); c.lineTo(40, 70); c.lineTo(44, 120); c.lineTo(0, 120); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(80, 64); c.lineTo(120, 64); c.lineTo(120, 120); c.lineTo(76, 120); c.closePath(); c.fill();
    c.fillStyle = '#5fb36a'; c.fillRect(0, 66, 40, 6); c.fillRect(80, 60, 40, 6);
    c.fillStyle = '#6b4a2e'; c.fillRect(44, 104, 32, 16);
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2; c.setLineDash([4, 5]); c.beginPath(); c.moveTo(34, 62); c.quadraticCurveTo(60, 8, 88, 54); c.stroke(); c.setLineDash([]);
    c.save(); c.translate(60, 32); c.rotate(.2);
    c.strokeStyle = '#f1cdb3'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-4, -4); c.lineTo(-14, -16); c.moveTo(4, -4); c.lineTo(14, -16); c.moveTo(-2, 12); c.lineTo(-12, 20); c.moveTo(2, 12); c.lineTo(12, 18); c.stroke();
    c.fillStyle = '#ff9f43'; rr(c, -6, -6, 12, 20, 5); c.fill(); ccFace(c, 0, -14, 7, '#f1cdb3', '#2b2020');
    c.restore();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(100, 18); c.lineTo(114, 42); c.lineTo(86, 42); c.closePath(); c.fill(); c.fillStyle = '#2b2f38'; c.fillRect(98.5, 25, 3, 9); circ(c, 100, 38, 1.8); c.fill();
  },
  profitup(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#2b2f38'; rr(c, 10, 14, 80, 60, 6); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(16, 20, 68, 48);
    c.strokeStyle = '#e3eaf2'; c.lineWidth = 1; for (const y of [32, 44, 56]) { c.beginPath(); c.moveTo(16, y); c.lineTo(84, y); c.stroke(); }
    c.strokeStyle = '#2bb35a'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); c.moveTo(20, 62); c.lineTo(36, 52); c.lineTo(50, 56); c.lineTo(76, 28); c.stroke();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(82, 22); c.lineTo(68, 26); c.lineTo(78, 36); c.closePath(); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(46, 74, 8, 10); c.fillRect(34, 84, 32, 4);
    for (const y of [102, 94, 86]) { c.fillStyle = '#e8a82a'; ell(c, 96, y + 2.5, 15, 5); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 96, y, 15, 5); c.fill(); }
    c.fillStyle = '#2bb35a'; circ(c, 104, 64, 11); c.fill(); c.fillStyle = '#fff'; c.fillRect(98, 62.5, 12, 3); c.fillRect(102.5, 58, 3, 12);
  },
  shopclosed(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#d8d0c4'; c.fillRect(14, 36, 92, 70);
    c.fillStyle = '#8a96a6'; c.fillRect(22, 50, 76, 56);
    c.strokeStyle = '#6b7684'; c.lineWidth = 2; for (let y = 54; y < 106; y += 6) { c.beginPath(); c.moveTo(22, y); c.lineTo(98, y); c.stroke(); }
    c.fillStyle = '#9aa7b5'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(10 + i * 17, 36); c.lineTo(27 + i * 17, 36); c.lineTo(26 + i * 17, 46); c.quadraticCurveTo(18.5 + i * 17, 50, 11 + i * 17, 46); c.closePath(); c.fill(); }
    c.fillStyle = '#fff'; c.save(); c.translate(60, 74); c.rotate(-.12); rr(c, -18, -10, 36, 20, 3); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 4; c.beginPath(); c.moveTo(-8, -6); c.lineTo(8, 6); c.moveTo(8, -6); c.lineTo(-8, 6); c.stroke(); c.restore();
    c.fillStyle = '#9aa2b0'; ell(c, 60, 18, 26, 10); c.fill(); ell(c, 44, 22, 14, 8); c.fill(); ell(c, 78, 22, 14, 8); c.fill();
    c.strokeStyle = '#7ab8f0'; c.lineWidth = 2; for (const x of [42, 56, 70, 84]) { c.beginPath(); c.moveTo(x, 30); c.lineTo(x - 3, 38); c.stroke(); }
  },
  summitflag(c) {
    c.fillStyle = '#7a8fa6'; c.beginPath(); c.moveTo(0, 112); c.lineTo(48, 30); c.lineTo(70, 62); c.lineTo(84, 46); c.lineTo(120, 112); c.closePath(); c.fill();
    c.fillStyle = '#5d7088'; c.beginPath(); c.moveTo(48, 30); c.lineTo(64, 112); c.lineTo(0, 112); c.closePath(); c.fill();
    c.fillStyle = '#f7fbff'; c.beginPath(); c.moveTo(48, 30); c.lineTo(58, 46); c.lineTo(52, 44); c.lineTo(46, 50); c.lineTo(40, 44); c.closePath(); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(47, 6, 3, 26);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(50, 6); c.quadraticCurveTo(60, 4, 70, 10); c.lineTo(70, 22); c.quadraticCurveTo(60, 16, 50, 20); c.closePath(); c.fill();
    c.save(); c.translate(80, 76); c.rotate(-.5); c.fillStyle = '#ff9f43'; rr(c, -5, -6, 10, 16, 4); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, -9, -4, 5, 12, 2); c.fill(); ccFace(c, 0, -12, 6, '#f1cdb3', '#2b2020'); c.restore();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 1.6; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(76, 66); c.quadraticCurveTo(60, 50, 50, 32); c.stroke(); c.setLineDash([]);
  },
  marketsurvey(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#a8784a'; rr(c, 14, 14, 66, 90, 5); c.fill();
    c.fillStyle = '#fff'; c.fillRect(20, 22, 54, 76);
    c.fillStyle = '#9aa7b5'; rr(c, 36, 9, 22, 9, 2); c.fill();
    for (let k = 0; k < 4; k++) { const y = 32 + k * 16; c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; c.strokeRect(25, y, 9, 9); c.fillStyle = '#c9d6e4'; c.fillRect(38, y + 3, 30, 3); if (k !== 2) { c.strokeStyle = '#2bb35a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(26, y + 4); c.lineTo(29, y + 8); c.lineTo(35, y); c.stroke(); } }
    c.strokeStyle = '#3a4250'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(98, 98); c.lineTo(112, 112); c.stroke();
    c.fillStyle = 'rgba(220,240,255,.92)'; circ(c, 86, 84, 20); c.fill(); c.strokeStyle = '#3a4250'; c.lineWidth = 4; circ(c, 86, 84, 20); c.stroke();
    for (const [x, col] of [[78, '#e5484d'], [86, '#3f8ee0'], [94, '#ffd24a']]) { c.fillStyle = col; rr(c, x - 3.4, 84, 7, 9, 3); c.fill(); c.fillStyle = '#f1cdb3'; circ(c, x, 80, 3.2); c.fill(); }
  },

  // ── Cân bằng công việc và cuộc sống ──
  homeoffice(c) {
    shadow(c, 48, 108);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(4, 50); c.lineTo(60, 8); c.lineTo(116, 50); c.closePath(); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(14, 46, 92, 60);
    c.fillStyle = '#ffe9b8'; c.fillRect(22, 54, 76, 44);
    c.fillStyle = '#a8784a'; c.fillRect(22, 84, 76, 5);
    ssPerson(c, 50, 70, .9, '#7ab8f0');
    c.fillStyle = '#c9d2dc'; rr(c, 60, 68, 22, 15, 2); c.fill(); c.fillStyle = '#9fd0ea'; c.fillRect(62, 70, 18, 11); c.fillStyle = '#9aa7b5'; c.fillRect(58, 82, 26, 3);
    c.fillStyle = '#fff'; rr(c, 86, 76, 7, 8, 1.5); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.4; c.beginPath(); c.arc(93, 80, 2.4, -1.4, 1.4); c.stroke();
    c.strokeStyle = 'rgba(200,200,200,.8)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(89, 72); c.quadraticCurveTo(87, 68, 90, 64); c.stroke();
    c.fillStyle = '#4f9a52'; ell(c, 30, 80, 6, 8); c.fill(); c.fillStyle = '#c26a3a'; c.fillRect(26, 84, 8, 5);
  },
  commute(c) {
    shadow(c, 50, 108);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(4, 50); c.lineTo(24, 32); c.lineTo(44, 50); c.closePath(); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(9, 48, 30, 30); c.fillStyle = '#8a5a3a'; c.fillRect(20, 62, 9, 16);
    c.fillStyle = '#7fb3d6'; c.fillRect(80, 18, 34, 60); c.fillStyle = '#e9f6ff'; for (let y = 24; y < 72; y += 10) for (const x of [84, 96, 106]) c.fillRect(x, y, 6, 6);
    c.strokeStyle = '#ff9f43'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, 26); c.quadraticCurveTo(56, 6, 76, 24); c.stroke();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(80, 28); c.lineTo(66, 24); c.lineTo(76, 14); c.closePath(); c.fill();
    c.strokeStyle = '#3f8ee0'; c.beginPath(); c.moveTo(82, 86); c.quadraticCurveTo(62, 104, 40, 88); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(36, 84); c.lineTo(50, 86); c.lineTo(42, 98); c.closePath(); c.fill();
    c.fillStyle = '#2bb35a'; rr(c, 44, 52, 32, 20, 5); c.fill(); c.fillStyle = '#bfe3f7'; c.fillRect(48, 56, 10, 7); c.fillRect(62, 56, 10, 7); c.fillStyle = '#2b2f38'; circ(c, 50, 73, 3); c.fill(); circ(c, 70, 73, 3); c.fill();
  },
  ontimeclock(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#fff'; circ(c, 40, 42, 32); c.fill(); c.strokeStyle = '#3f8ee0'; c.lineWidth = 5; circ(c, 40, 42, 32); c.stroke();
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 12; k++) { const a = k * TAU / 12; circ(c, 40 + Math.cos(a) * 25, 42 + Math.sin(a) * 25, 1.6); c.fill(); }
    c.strokeStyle = '#2b2f38'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, 42); c.lineTo(40, 20); c.moveTo(40, 42); c.lineTo(40, 58); c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 40, 42, 3.4); c.fill();
    c.fillStyle = '#2bb35a'; rr(c, 92, 50, 24, 56, 3); c.fill(); c.fillStyle = '#e9f6ff'; c.fillRect(96, 54, 16, 22); c.fillStyle = '#ffd24a'; circ(c, 96, 82, 2); c.fill();
    c.save(); c.translate(76, 86);
    c.strokeStyle = '#f1cdb3'; c.lineWidth = 3.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 6); c.lineTo(8, 16); c.lineTo(6, 22); c.moveTo(0, 6); c.lineTo(-8, 14); c.lineTo(-14, 13); c.moveTo(1, -6); c.lineTo(10, -2); c.stroke();
    c.fillStyle = '#7ab8f0'; c.save(); c.rotate(.3); rr(c, -5, -9, 10, 17, 4); c.fill(); c.restore(); ccFace(c, 4, -15, 7, '#f1cdb3', '#2b2020');
    c.fillStyle = '#2f3a55'; rr(c, -16, -4, 10, 9, 2); c.fill();
    c.restore();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; for (const [x, y] of [[44, 84], [48, 94]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 12, y); c.stroke(); }
  },
  lifebalance(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#8a6a4a'; c.beginPath(); c.moveTo(60, 50); c.lineTo(76, 104); c.lineTo(44, 104); c.closePath(); c.fill();
    c.fillStyle = '#5d6b7a'; rr(c, 10, 46, 100, 6, 3); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 60, 49, 5); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; for (const x of [24, 96]) { c.beginPath(); c.moveTo(x, 52); c.lineTo(x - 14, 72); c.moveTo(x, 52); c.lineTo(x + 14, 72); c.stroke(); }
    c.fillStyle = '#c9d2dc'; ell(c, 24, 74, 18, 4); c.fill(); ell(c, 96, 74, 18, 4); c.fill();
    c.fillStyle = '#5d6b7a'; rr(c, 12, 54, 24, 16, 2); c.fill(); c.fillStyle = '#9fd0ea'; c.fillRect(14, 56, 20, 12); c.fillStyle = '#9aa7b5'; c.fillRect(10, 70, 28, 3);
    ccHeart(c, 96, 62, 1.1, '#ff5d8f');
    c.fillStyle = '#5fb36a'; c.beginPath(); c.moveTo(60, 8); c.quadraticCurveTo(76, 14, 72, 32); c.quadraticCurveTo(56, 28, 60, 8); c.fill();
    c.strokeStyle = '#3f8a4a'; c.lineWidth = 2; c.beginPath(); c.moveTo(62, 12); c.quadraticCurveTo(66, 24, 64, 40); c.stroke();
  },
  efficiency(c) {
    const gear = (x, y, r, col, a) => {
      c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col;
      for (let k = 0; k < 8; k++) { c.save(); c.rotate(k * TAU / 8); c.fillRect(-r * .2, -r * 1.22, r * .4, r * .5); c.restore(); }
      circ(c, 0, 0, r); c.fill(); c.fillStyle = '#fff'; circ(c, 0, 0, r * .38); c.fill(); c.restore();
    };
    shadow(c, 44, 108);
    gear(44, 66, 26, '#3f8ee0', .1); gear(86, 40, 18, '#ff9f43', .35);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(92, 66); c.lineTo(78, 92); c.lineTo(90, 92); c.lineTo(82, 116); c.lineTo(104, 84); c.lineTo(92, 84); c.lineTo(100, 66); c.closePath(); c.fill();
    c.strokeStyle = '#e8a82a'; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = '#2bb35a'; circ(c, 24, 22, 13); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(18, 22); c.lineTo(23, 27); c.lineTo(31, 17); c.stroke();
  },
  focustarget(c) {
    shadow(c, 40, 110);
    for (const [r, col] of [[44, '#e5484d'], [34, '#fff'], [24, '#e5484d'], [14, '#fff'], [6, '#e5484d']]) { c.fillStyle = col; circ(c, 56, 62, r); c.fill(); }
    c.save(); c.translate(56, 62); c.rotate(-.75);
    c.fillStyle = '#5d6b7a'; c.fillRect(0, -2, 46, 4);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(38, -2); c.lineTo(50, -10); c.lineTo(54, -10); c.lineTo(46, 0); c.lineTo(54, 10); c.lineTo(50, 10); c.lineTo(38, 2); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(0, -3); c.lineTo(-6, 0); c.lineTo(0, 3); c.closePath(); c.fill();
    c.restore();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; c.lineCap = 'round'; for (const [x0, y0, x1, y1] of [[4, 20, 14, 30], [8, 104, 18, 96], [108, 104, 100, 96]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  },
  burnout(c) {
    shadow(c, 44, 104);
    c.fillStyle = '#3a4250'; rr(c, 10, 46, 88, 44, 8); c.fill(); rr(c, 98, 58, 10, 20, 3); c.fill();
    c.fillStyle = '#e9eef3'; rr(c, 16, 52, 76, 32, 5); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 20, 56, 14, 24, 3); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(50, 64); c.lineTo(58, 66); c.moveTo(66, 66); c.lineTo(74, 64); c.stroke();
    c.beginPath(); c.arc(62, 78, 6, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.fillStyle = '#7ab8f0'; c.beginPath(); c.moveTo(82, 56); c.quadraticCurveTo(78, 64, 82, 66); c.quadraticCurveTo(86, 64, 82, 56); c.fill();
    c.strokeStyle = 'rgba(150,155,165,.8)'; c.lineWidth = 3; for (const x of [34, 54, 74]) { c.beginPath(); c.moveTo(x, 40); c.quadraticCurveTo(x - 8, 30, x, 22); c.quadraticCurveTo(x + 8, 14, x, 6); c.stroke(); }
  },
  selfdev(c) {
    shadow(c, 50, 110);
    const books = [['#e5484d', 14, 92, 92], ['#3f8ee0', 30, 78, 76], ['#2bb35a', 46, 64, 60], ['#ffd24a', 62, 50, 44]];
    for (const [col, x, y, w] of books) { c.fillStyle = col; rr(c, x, y, w, 14, 2); c.fill(); c.fillStyle = '#fff'; c.fillRect(x + w - 6, y + 2, 4, 10); c.fillStyle = shade(col, -.2); c.fillRect(x, y + 10, w, 4); }
    c.save(); c.translate(84, 34);
    c.strokeStyle = '#f1cdb3'; c.lineWidth = 3.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-2, 6); c.lineTo(-6, 16); c.moveTo(2, 6); c.lineTo(8, 14); c.moveTo(0, -4); c.lineTo(12, -14); c.stroke();
    c.fillStyle = '#8a5ea8'; rr(c, -6, -8, 12, 16, 4); c.fill(); ccFace(c, 0, -15, 7, '#f1cdb3', '#2b2020');
    c.restore();
    star(c, 104, 14, 11, 4.4, '#ffd24a');
  },
  flextime(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#fff'; c.strokeStyle = '#c9d6e4'; c.lineWidth = 2; rr(c, 14, 64, 60, 46, 5); c.fill(); c.stroke();
    c.fillStyle = '#e5484d'; c.fillRect(14, 64, 60, 11); c.fillStyle = '#5d6b7a'; c.fillRect(26, 60, 4, 8); c.fillRect(58, 60, 4, 8);
    for (let k = 0; k < 8; k++) { c.fillStyle = k === 5 ? '#2bb35a' : '#d8dee6'; c.fillRect(20 + (k % 4) * 13, 80 + ((k / 4) | 0) * 13, 9, 9); }
    c.fillStyle = '#fff'; circ(c, 76, 40, 28); c.fill(); c.strokeStyle = '#3f8ee0'; c.lineWidth = 4; circ(c, 76, 40, 28); c.stroke();
    c.strokeStyle = '#2b2f38'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(76, 40); c.lineTo(76, 22); c.moveTo(76, 40); c.lineTo(90, 46); c.stroke();
    c.strokeStyle = '#ff9f43'; c.lineWidth = 3.4; c.beginPath(); c.arc(76, 40, 38, -2.4, -1.2); c.stroke(); c.beginPath(); c.arc(76, 40, 38, .4, 1.4); c.stroke();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(76 + Math.cos(-1.2) * 38 + 6, 40 + Math.sin(-1.2) * 38 + 2); c.lineTo(76 + Math.cos(-1.2) * 38 - 4, 40 + Math.sin(-1.2) * 38 - 6); c.lineTo(76 + Math.cos(-1.2) * 38 - 3, 40 + Math.sin(-1.2) * 38 + 7); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(76 + Math.cos(1.4) * 38 - 7, 40 + Math.sin(1.4) * 38 - 1); c.lineTo(76 + Math.cos(1.4) * 38 + 4, 40 + Math.sin(1.4) * 38 - 7); c.lineTo(76 + Math.cos(1.4) * 38 + 4, 40 + Math.sin(1.4) * 38 + 6); c.closePath(); c.fill();
  },

  // ── Mua bán đồ cũ ──
  usedtag(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#4a72a8'; c.beginPath(); c.moveTo(30, 20); c.lineTo(46, 14); c.quadraticCurveTo(56, 24, 66, 14); c.lineTo(82, 20); c.lineTo(100, 48); c.lineTo(88, 56); c.lineTo(82, 46); c.lineTo(82, 104); c.lineTo(30, 104); c.lineTo(30, 46); c.lineTo(24, 56); c.lineTo(12, 48); c.closePath(); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 1.4; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(56, 22); c.lineTo(56, 102); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#6a8fc0'; rr(c, 36, 54, 14, 12, 2); c.fill(); rr(c, 62, 54, 14, 12, 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.25)'; ell(c, 44, 84, 8, 4); c.fill(); ell(c, 70, 92, 6, 3); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(82, 60); c.lineTo(96, 70); c.stroke();
    c.fillStyle = '#ffe9a0'; c.save(); c.translate(102, 82); c.rotate(.3); c.beginPath(); c.moveTo(-10, -14); c.lineTo(10, -14); c.lineTo(10, 16); c.lineTo(-10, 16); c.lineTo(-10, -8); c.closePath(); c.fill(); c.fillStyle = '#fff'; circ(c, 0, -9, 2); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 2.2; c.beginPath(); c.arc(0, 4, 6, -.6, 2.4); c.stroke(); c.beginPath(); c.arc(0, 4, 6, 2.6, 5.4); c.stroke(); c.restore();
  },
  tradedeal(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#c99a5a'; rr(c, 6, 50, 38, 34, 3); c.fill(); c.fillStyle = '#b5864a'; c.fillRect(6, 50, 38, 8); c.fillStyle = '#e9d6b0'; c.fillRect(22, 50, 6, 34);
    c.fillStyle = '#5fb36a'; rr(c, 74, 56, 40, 24, 3); c.fill(); c.fillStyle = '#3f8a4a'; circ(c, 94, 68, 7); c.fill(); c.fillStyle = '#e9f6e9'; c.fillRect(78, 60, 6, 3); c.fillRect(104, 74, 6, 3);
    c.strokeStyle = '#ff9f43'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(28, 40); c.quadraticCurveTo(58, 10, 88, 44); c.stroke();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(92, 50); c.lineTo(78, 42); c.lineTo(90, 34); c.closePath(); c.fill();
    c.strokeStyle = '#3f8ee0'; c.beginPath(); c.moveTo(92, 90); c.quadraticCurveTo(62, 116, 32, 94); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(27, 88); c.lineTo(42, 92); c.lineTo(32, 102); c.closePath(); c.fill();
  },
  meettrade(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(60, 24, 16, Math.PI, 0); c.quadraticCurveTo(76, 34, 60, 52); c.quadraticCurveTo(44, 34, 44, 24); c.fill(); c.fillStyle = '#fff'; circ(c, 60, 24, 6); c.fill();
    ssPerson(c, 28, 82, 1.1, '#3f8ee0', '#2b2020'); ssPerson(c, 92, 82, 1.1, '#ffd24a', '#5a3a2a', '#f8d5bd');
    c.strokeStyle = '#f1cdb3'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(36, 84); c.lineTo(50, 84); c.moveTo(84, 84); c.lineTo(70, 84); c.stroke();
    c.fillStyle = '#c99a5a'; rr(c, 49, 74, 22, 18, 2); c.fill(); c.fillStyle = '#e9d6b0'; c.fillRect(58, 74, 4, 18);
    c.fillStyle = '#c9d2dc'; ell(c, 60, 112, 50, 4); c.fill();
  },
  conditionok(c) {
    shadow(c, 42, 106);
    c.fillStyle = '#3a4250'; rr(c, 14, 40, 76, 52, 8); c.fill(); rr(c, 28, 32, 22, 12, 3); c.fill();
    c.fillStyle = '#9aa7b5'; circ(c, 52, 66, 20); c.fill(); c.fillStyle = '#2b2f38'; circ(c, 52, 66, 14); c.fill(); c.fillStyle = '#5a8ab8'; circ(c, 52, 66, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, 48, 62, 3); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 80, 48, 3.4); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 94, 28, 18); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(85, 28); c.lineTo(92, 35); c.lineTo(104, 21); c.stroke();
    star(c, 30, 104, 6, 2.4, '#ffd24a'); star(c, 48, 106, 6, 2.4, '#ffd24a'); star(c, 66, 104, 6, 2.4, '#ffd24a');
  },
  wornmark(c) {
    shadow(c, 48, 98);
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(10, 90); c.lineTo(10, 54); c.quadraticCurveTo(20, 44, 40, 46); c.lineTo(56, 60); c.quadraticCurveTo(84, 62, 104, 76); c.quadraticCurveTo(114, 84, 108, 90); c.closePath(); c.fill();
    c.fillStyle = '#d8dee6'; c.fillRect(8, 86, 104, 8); c.fillStyle = '#b9c2cc'; c.fillRect(8, 92, 104, 3);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(26, 78); c.quadraticCurveTo(56, 64, 86, 80); c.lineTo(80, 84); c.quadraticCurveTo(56, 72, 30, 84); c.closePath(); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(42 + k * 6, 54 + k * 2); c.lineTo(50 + k * 6, 52 + k * 2); c.stroke(); }
    c.fillStyle = 'rgba(120,100,80,.45)'; for (const [x, y, w] of [[92, 80, 8], [100, 84, 6], [16, 70, 6], [64, 66, 5]]) { ell(c, x, y, w, 2.6); c.fill(); }
    c.strokeStyle = 'rgba(110,120,130,.7)'; c.lineWidth = 1.2; for (const [x, y] of [[70, 70], [76, 73], [82, 76]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 2, y - 4, x + 4, y); c.stroke(); }
    c.save(); c.translate(98, 34); c.strokeStyle = '#3a4250'; c.lineWidth = 4; circ(c, 0, 0, 12); c.stroke(); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-9, 9); c.lineTo(-18, 18); c.stroke(); c.restore();
  },
  haggle(c) {
    c.fillStyle = '#fff'; c.strokeStyle = '#c9d6e4'; c.lineWidth = 2;
    rr(c, 6, 10, 62, 40, 10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(18, 48); c.lineTo(14, 62); c.lineTo(30, 49); c.fill();
    rr(c, 52, 58, 62, 40, 10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(102, 96); c.lineTo(106, 110); c.lineTo(90, 97); c.fill();
    c.font = `bold 22px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#9aa7b5'; c.fillText('₩₩₩', 37, 31); c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, 38); c.lineTo(60, 24); c.stroke();
    c.fillStyle = '#2bb35a'; c.fillText('₩₩', 76, 79);
    ssArrow(c, 104, 64, 104, 88, '#e5484d', 3);
  },
  scamhook(c) {
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 0); c.lineTo(60, 30); c.stroke();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 30); c.lineTo(60, 62); c.arc(48, 62, 12, 0, Math.PI * .95); c.stroke();
    c.fillStyle = '#9aa7b5'; c.beginPath(); c.moveTo(34, 62); c.lineTo(38, 52); c.lineTo(42, 62); c.closePath(); c.fill();
    c.fillStyle = '#c99a5a'; c.save(); c.translate(46, 88); c.rotate(-.15); rr(c, -20, -14, 40, 28, 3); c.fill(); c.fillStyle = '#e9d6b0'; c.fillRect(-3, -14, 6, 28); c.fillStyle = '#e5484d'; c.font = `bold 16px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', -11, 2); c.restore();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(94, 50); c.lineTo(114, 86); c.lineTo(74, 86); c.closePath(); c.fill(); c.strokeStyle = '#e8a82a'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#2b2f38'; c.fillRect(92, 62, 4, 13); circ(c, 94, 80, 2.4); c.fill();
  },
  likenew(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#e9d6b0'; c.beginPath(); c.moveTo(18, 70); c.lineTo(102, 70); c.lineTo(96, 104); c.lineTo(24, 104); c.closePath(); c.fill();
    c.fillStyle = '#d6bd8e'; c.beginPath(); c.moveTo(18, 70); c.lineTo(4, 56); c.lineTo(30, 56); c.lineTo(40, 70); c.closePath(); c.fill(); c.beginPath(); c.moveTo(102, 70); c.lineTo(116, 56); c.lineTo(90, 56); c.lineTo(80, 70); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; rr(c, 42, 20, 36, 62, 6); c.fill(); c.fillStyle = '#5ad1ff'; rr(c, 45, 25, 30, 50, 3); c.fill();
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(48, 28); c.lineTo(60, 28); c.lineTo(48, 50); c.closePath(); c.fill();
    star(c, 92, 24, 10, 3.4, '#ffd24a'); star(c, 26, 34, 7, 2.6, '#ffd24a'); star(c, 100, 50, 5, 2, '#fff7d0');
  },
  reuseloop(c) {
    shadow(c, 32, 106);
    c.fillStyle = 'rgba(180,225,245,.9)'; rr(c, 44, 40, 32, 62, 8); c.fill(); c.fillStyle = '#9aa7b5'; rr(c, 46, 32, 28, 10, 3); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(50, 48, 4, 44); c.fillStyle = '#5fb36a'; rr(c, 46, 64, 28, 18, 2); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.arc(60, 64, 46, -2.6, -.9); c.stroke(); c.beginPath(); c.arc(60, 64, 46, .5, 2.2); c.stroke();
    c.fillStyle = '#2bb35a';
    for (const a of [-.9, 2.2]) { const x = 60 + Math.cos(a) * 46, y = 64 + Math.sin(a) * 46, d = a + Math.PI / 2; c.beginPath(); c.moveTo(x + Math.cos(d) * 10, y + Math.sin(d) * 10); c.lineTo(x + Math.cos(d + 2.2) * 9, y + Math.sin(d + 2.2) * 9); c.lineTo(x + Math.cos(d - 2.2) * 9, y + Math.sin(d - 2.2) * 9); c.closePath(); c.fill(); }
  },

  // ── Nuôi thú cưng ──
  petpaw(c) {
    shadow(c, 46, 110);
    ssCatFace(c, 82, 72, 24, '#9aa3ad'); ssDogFace(c, 40, 70, 28, '#e8a04a');
    ccHeart(c, 62, 22, 1.2, '#ff5d8f');
    c.fillStyle = '#c99a6a'; ell(c, 100, 22, 6, 5); c.fill(); for (const [x, y] of [[92, 14], [98, 10], [104, 10], [110, 14]]) { circ(c, x, y, 2.6); c.fill(); }
  },
  adoptheart(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(8, 52); c.lineTo(60, 10); c.lineTo(112, 52); c.closePath(); c.fill();
    c.fillStyle = '#fff4e6'; c.fillRect(18, 48, 84, 58);
    c.fillStyle = '#8a5a3a'; rr(c, 40, 62, 40, 44, 18); c.fill();
    ccHeart(c, 60, 36, .9, '#ff5d8f');
    ssDogFace(c, 60, 86, 16, '#f4e0c4');
    c.fillStyle = '#e5484d'; rr(c, 50, 98, 20, 4, 2); c.fill();
  },
  straydog(c) {
    c.fillStyle = '#9aa2b0'; ell(c, 60, 16, 36, 12); c.fill(); ell(c, 34, 22, 18, 9); c.fill(); ell(c, 86, 22, 18, 9); c.fill();
    c.strokeStyle = '#7ab8f0'; c.lineWidth = 2; for (const x of [28, 46, 64, 82, 98]) { c.beginPath(); c.moveTo(x, 34); c.lineTo(x - 3, 44); c.stroke(); }
    c.fillStyle = '#b5864a'; c.beginPath(); c.moveTo(20, 80); c.lineTo(100, 80); c.lineTo(96, 112); c.lineTo(24, 112); c.closePath(); c.fill();
    c.fillStyle = '#c99a5a'; c.beginPath(); c.moveTo(20, 80); c.lineTo(8, 70); c.lineTo(36, 70); c.lineTo(42, 80); c.closePath(); c.fill(); c.beginPath(); c.moveTo(100, 80); c.lineTo(112, 70); c.lineTo(84, 70); c.lineTo(78, 80); c.closePath(); c.fill();
    ssDogFace(c, 60, 70, 20, '#d9c3a6', 'sad');
    c.fillStyle = '#7ab8f0'; c.beginPath(); c.moveTo(51, 70); c.quadraticCurveTo(48, 78, 51, 80); c.quadraticCurveTo(54, 78, 51, 70); c.fill();
  },
  dogwalk(c) {
    c.fillStyle = '#c9e6b0'; c.fillRect(0, 96, 120, 24); c.fillStyle = '#d9c7a2'; c.fillRect(0, 100, 120, 10);
    c.fillStyle = '#4f9a52'; circ(c, 104, 40, 16); c.fill(); circ(c, 94, 52, 12); c.fill(); c.fillStyle = '#8a5a3a'; c.fillRect(101, 52, 6, 46);
    c.save(); c.translate(36, 52);
    c.strokeStyle = '#2f3a55'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-2, 22); c.lineTo(-8, 48); c.moveTo(2, 22); c.lineTo(10, 48); c.stroke();
    c.fillStyle = '#2bb35a'; rr(c, -9, -6, 18, 30, 6); c.fill();
    c.strokeStyle = '#f1cdb3'; c.lineWidth = 4; c.beginPath(); c.moveTo(6, 2); c.lineTo(18, 14); c.stroke();
    ccFace(c, 0, -16, 10, '#f1cdb3', '#2b2020');
    c.restore();
    c.strokeStyle = '#e5484d'; c.lineWidth = 2; c.beginPath(); c.moveTo(54, 66); c.quadraticCurveTo(66, 76, 72, 80); c.stroke();
    c.save(); c.translate(80, 98); c.scale(1.9, 1.9); ssPup(c, 0, 0, .6, true, '#e8a04a'); c.restore();
  },
  leashrope(c) {
    shadow(c, 40, 108);
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.ellipse(36, 30, 16, 22, -.3, 0, TAU); c.stroke();
    c.beginPath(); c.moveTo(46, 48); c.bezierCurveTo(80, 60, 20, 80, 56, 90); c.stroke();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 9; c.beginPath(); c.ellipse(84, 82, 22, 14, 0, 0, TAU); c.stroke();
    c.fillStyle = '#c9d2dc'; circ(c, 62, 88, 5); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; circ(c, 62, 88, 5); c.stroke();
    c.fillStyle = '#ffd24a'; c.save(); c.translate(84, 102); c.beginPath(); c.moveTo(0, -6); c.lineTo(8, 2); c.lineTo(0, 10); c.lineTo(-8, 2); c.closePath(); c.fill(); c.restore();
    c.fillStyle = '#c9d2dc'; rr(c, 96, 74, 8, 14, 2); c.fill();
  },
  dutyhand(c) {
    shadow(c, 44, 112);
    c.fillStyle = '#f1cdb3'; c.beginPath(); c.moveTo(10, 78); c.quadraticCurveTo(30, 70, 50, 78); c.lineTo(98, 78); c.quadraticCurveTo(110, 80, 104, 88); c.lineTo(66, 92); c.quadraticCurveTo(50, 110, 20, 104); c.closePath(); c.fill();
    c.strokeStyle = '#d9a888'; c.lineWidth = 1.6; for (const y of [84, 88]) { c.beginPath(); c.moveTo(60, y); c.lineTo(96, y - 2); c.stroke(); }
    c.fillStyle = '#3f8ee0'; rr(c, 0, 92, 22, 22, 4); c.fill();
    ccHeart(c, 62, 54, 2.1, '#e5484d');
    c.fillStyle = '#fff'; ell(c, 62, 52, 7, 6); c.fill(); for (const [x, y] of [[53, 42], [59, 38], [65, 38], [71, 42]]) { circ(c, x, y, 2.6); c.fill(); }
  },
  petvaccine(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 8); c.lineTo(100, 22); c.quadraticCurveTo(100, 76, 60, 98); c.quadraticCurveTo(20, 76, 20, 22); c.closePath(); c.fill();
    c.fillStyle = '#e9f8ee'; c.beginPath(); c.moveTo(60, 16); c.lineTo(92, 27); c.quadraticCurveTo(92, 70, 60, 89); c.quadraticCurveTo(28, 70, 28, 27); c.closePath(); c.fill();
    c.fillStyle = '#c99a6a'; ell(c, 60, 60, 12, 10); c.fill(); for (const [x, y] of [[45, 44], [54, 38], [66, 38], [75, 44]]) { ell(c, x, y, 4.6, 5.4); c.fill(); }
    c.save(); c.translate(94, 92); c.rotate(-.8);
    c.fillStyle = 'rgba(200,235,250,.95)'; rr(c, -24, -6, 34, 12, 2); c.fill(); c.strokeStyle = '#7a8796'; c.lineWidth = 1.6; rr(c, -24, -6, 34, 12, 2); c.stroke();
    c.fillStyle = '#3f8ee0'; c.fillRect(-20, -4, 18, 8); c.fillStyle = '#7a8796'; c.fillRect(10, -2, 8, 4); c.fillRect(-32, -1.5, 8, 3); c.fillRect(-34, -7, 3, 14);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(18, 0); c.lineTo(28, 0); c.stroke();
    c.restore();
  },
  dogbark(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#e8a04a'; ell(c, 44, 82, 30, 20); c.fill();
    c.fillStyle = '#c98a3a'; c.beginPath(); c.moveTo(34, 26); c.lineTo(42, 4); c.lineTo(52, 26); c.closePath(); c.fill(); c.beginPath(); c.moveTo(56, 26); c.lineTo(68, 6); c.lineTo(72, 30); c.closePath(); c.fill();
    c.fillStyle = '#e8a04a'; circ(c, 54, 44, 24); c.fill();
    c.fillStyle = '#fff4e6'; c.beginPath(); c.moveTo(62, 44); c.lineTo(88, 40); c.quadraticCurveTo(94, 44, 88, 50); c.lineTo(64, 56); c.closePath(); c.fill();
    c.fillStyle = '#8a2a3a'; c.beginPath(); c.moveTo(64, 56); c.lineTo(88, 52); c.quadraticCurveTo(86, 66, 66, 66); c.closePath(); c.fill();
    c.fillStyle = '#ff8aa8'; ell(c, 74, 62, 6, 3); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 90, 43, 3.4); c.fill(); circ(c, 58, 36, 3); c.fill();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 3.4; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(92, 52, 12 + k * 9, -.7, .7); c.stroke(); }
  },
  shedding(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#f4f6f8'; for (let k = 0; k < 14; k++) { const a = k * TAU / 14; ell(c, 46 + Math.cos(a) * 26, 72 + Math.sin(a) * 22, 10, 8); c.fill(); }
    c.fillStyle = '#e9ecef'; ell(c, 46, 72, 26, 22); c.fill();
    ssCatFace(c, 46, 56, 18, '#f4f6f8');
    c.strokeStyle = '#c9ced4'; c.lineWidth = 1.6; c.lineCap = 'round';
    for (const [x, y] of [[84, 30], [96, 46], [88, 60], [12, 40], [20, 26], [104, 24]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 4, y - 3, x + 7, y + 1); c.moveTo(x + 1, y + 3); c.quadraticCurveTo(x + 5, y, x + 8, y + 4); c.stroke(); }
    c.save(); c.translate(98, 86); c.rotate(.5);
    c.fillStyle = '#ff9ac1'; rr(c, -14, -8, 28, 16, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-10, -6, 20, 3);
    c.fillStyle = '#5d6b7a'; c.fillRect(-1.5, 8, 3, 8); c.fillStyle = '#3f8ee0'; rr(c, -4, 14, 8, 16, 3); c.fill();
    c.restore();
  }
});

Object.assign(ART, {
  ssShareOffice(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 134, 10); c.fill();
    c.fillStyle = '#b9bec5'; rr(c, -126, -12, 252, 12, 3); c.fill();
    c.fillStyle = '#d5d9de'; c.fillRect(-118, -212, 236, 200);
    for (let k = 0; k < 2; k++) {
      const y = -200 + k * 64;
      c.fillStyle = '#8fc3e3'; c.fillRect(-108, y, 216, 50);
      c.save(); c.beginPath(); c.rect(-108, y, 216, 50); c.clip();
      for (const [px, hair, sh] of [[-80, '#2b2128', '#3f6f9a'], [-30, '#5a3a2a', '#e5484d'], [26, '#1f1a1d', '#2bb35a'], [76, '#3a2420', '#ffd24a']]) {
        if ((px + k * 40) % 3 === 0) continue;
        c.fillStyle = sh; rr(c, px - 9, y + 30, 18, 22, 5); c.fill();
        c.fillStyle = '#f1cdb3'; circ(c, px, y + 25, 6); c.fill(); c.fillStyle = hair; c.beginPath(); c.arc(px, y + 24, 6.4, Math.PI, 0); c.fill();
        c.fillStyle = '#e9f6ff'; rr(c, px + 7, y + 30, 13, 9, 1.5); c.fill(); c.fillStyle = '#9aa7b5'; c.fillRect(px + 5, y + 39, 17, 2);
      }
      c.fillStyle = '#f4efe4'; c.fillRect(-108, y + 41, 216, 4);
      c.fillStyle = 'rgba(255,255,255,.28)'; for (const x of [-96, -10, 70]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 22, y); c.lineTo(x - 4, y + 50); c.lineTo(x - 26, y + 50); c.closePath(); c.fill(); }
      c.fillStyle = '#4f9a52'; for (const x of [-104, 100]) { ell(c, x, y + 36, 7, 9); c.fill(); }
      c.restore();
      c.fillStyle = '#eef1f4'; for (let x = -108; x <= 108; x += 54) c.fillRect(x - 1.5, y, 3, 50);
      c.fillStyle = '#c4c9cf'; c.fillRect(-118, y + 50, 236, 6);
    }
    c.fillStyle = '#3a4250'; c.fillRect(-108, -72, 216, 60);
    c.fillStyle = '#a9d2ec'; c.fillRect(-104, -68, 136, 56);
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(-90, -68); c.lineTo(-70, -68); c.lineTo(-96, -12); c.lineTo(-104, -12); c.lineTo(-104, -40); c.closePath(); c.fill();
    c.fillStyle = '#f4efe4'; for (const x of [-80, -40]) { rr(c, x, -34, 26, 14, 2); c.fill(); }
    c.fillStyle = '#4f9a52'; ell(c, -10, -30, 10, 14); c.fill(); c.fillStyle = '#c4c9cf'; c.fillRect(-16, -22, 12, 10);
    c.fillStyle = '#5a6a80'; c.fillRect(40, -70, 62, 58); c.fillStyle = '#bfe3f7'; c.fillRect(44, -66, 26, 54); c.fillRect(72, -66, 26, 54);
    c.fillStyle = '#d8dee6'; c.fillRect(67, -44, 2, 12); c.fillRect(74, -44, 2, 12);
    c.fillStyle = '#4f9a52'; for (let x = -104; x <= 104; x += 26) { ell(c, x, -214, 13, 7); c.fill(); }
    c.fillStyle = '#5fb36a'; for (let x = -92; x <= 104; x += 26) { ell(c, x, -218, 8, 5); c.fill(); }
    c.fillStyle = '#9aa7b5'; c.fillRect(-120, -214, 240, 3);
    koSign(c, 0, -84, 132, 24, '#1f2430', '#fff', '공유 오피스', 15);
  },
  ssShoeShop(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 104, 9); c.fill();
    ssBricks(c, -90, -150, 180, 150, '#b5523a');
    c.fillStyle = '#f4efe4'; c.fillRect(-94, -156, 188, 8); c.fillRect(-94, -10, 188, 10);
    c.fillStyle = '#2a5a3a'; c.fillRect(-90, -116, 180, 10);
    for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#f4efe4' : '#2a5a3a'; c.beginPath(); c.moveTo(-90 + i * 20, -106); c.lineTo(-70 + i * 20, -106); c.lineTo(-71 + i * 20, -96); c.quadraticCurveTo(-80 + i * 20, -91, -89 + i * 20, -96); c.closePath(); c.fill(); }
    c.fillStyle = '#3a2a20'; c.fillRect(-80, -88, 112, 76);
    c.fillStyle = '#ffe9c4'; c.fillRect(-76, -84, 104, 68);
    c.fillStyle = '#a8784a'; c.fillRect(-76, -60, 104, 3); c.fillRect(-76, -36, 104, 3);
    const cols = ['#7a4a2a', '#2b2128', '#b8323f', '#a8784a', '#5a3a24', '#2b2128'];
    for (let k = 0; k < 6; k++) ssShoe(c, -62 + (k % 3) * 34, k < 3 ? -61 : -37, .95, cols[k], k === 2);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-70, -84); c.lineTo(-54, -84); c.lineTo(-74, -16); c.lineTo(-76, -16); c.lineTo(-76, -60); c.closePath(); c.fill();
    c.fillStyle = '#5a3a24'; c.fillRect(42, -92, 40, 82); c.fillStyle = '#ffe9c4'; c.fillRect(48, -86, 28, 34); c.fillStyle = '#ffd24a'; circ(c, 76, -46, 2.2); c.fill();
    c.fillStyle = '#2b2b30'; c.fillRect(84, -146, 3, 22); c.fillRect(84, -146, 18, 3);
    c.save(); c.translate(98, -126); c.rotate(Math.PI * .02); c.fillStyle = '#d6a650'; c.beginPath(); c.moveTo(-10, -6); c.quadraticCurveTo(0, -10, 8, -4); c.quadraticCurveTo(12, 6, 2, 12); c.lineTo(-10, 12); c.closePath(); c.fill(); c.restore();
    c.strokeStyle = '#2b2b30'; c.lineWidth = 1; c.beginPath(); c.moveTo(94, -143); c.lineTo(94, -134); c.moveTo(100, -143); c.lineTo(100, -134); c.stroke();
    koSign(c, -24, -132, 96, 26, '#2a5a3a', '#fff', '수제화', 17);
  },
  ssBrickCafe(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 162, 11); c.fill();
    for (let k = 0; k < 4; k++) {
      const x0 = -150 + k * 75;
      c.fillStyle = '#6b7684'; c.beginPath(); c.moveTo(x0, -140); c.lineTo(x0, -182); c.lineTo(x0 + 75, -140); c.closePath(); c.fill();
      c.fillStyle = '#bfe3f7'; c.fillRect(x0, -180, 7, 40);
      c.fillStyle = '#8a96a6'; c.beginPath(); c.moveTo(x0 + 7, -178); c.lineTo(x0 + 75, -140); c.lineTo(x0 + 66, -140); c.lineTo(x0 + 7, -173); c.closePath(); c.fill();
    }
    ssBricks(c, -150, -140, 300, 140, '#a9452f');
    c.fillStyle = '#8a3626'; c.fillRect(-150, -142, 300, 6);
    ssBricks(c, -134, -276, 24, 136, '#9a3e2a');
    c.fillStyle = '#7a2e1e'; c.fillRect(-138, -280, 32, 8); c.fillStyle = '#f4efe4'; for (const y of [-240, -200]) c.fillRect(-134, y, 24, 4);
    const win = (x, w) => {
      c.fillStyle = '#ffe2b0'; c.fillRect(x, -112, w, 84);
      c.fillStyle = 'rgba(150,90,40,.25)'; c.fillRect(x, -60, w, 32);
      for (let i = 0; i < 3; i++) { const lx = x + w * (i + .5) / 3; c.strokeStyle = '#2b2b30'; c.lineWidth = 1; c.beginPath(); c.moveTo(lx, -112); c.lineTo(lx, -96); c.stroke(); c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(lx, -92, 5, Math.PI, 0); c.fill(); }
      c.fillStyle = '#5a3a2a'; circ(c, x + w * .3, -52, 5); c.fill(); c.fillStyle = '#3f6f9a'; rr(c, x + w * .3 - 6, -47, 12, 16, 4); c.fill();
      c.fillStyle = '#2b2128'; circ(c, x + w * .7, -54, 5); c.fill(); c.fillStyle = '#e5c7a0'; rr(c, x + w * .7 - 6, -49, 12, 18, 4); c.fill();
      c.strokeStyle = '#26262b'; c.lineWidth = 3; c.strokeRect(x, -112, w, 84);
      c.lineWidth = 1.6; c.beginPath(); for (let gx = x + w / 4; gx < x + w - 1; gx += w / 4) { c.moveTo(gx, -112); c.lineTo(gx, -28); } for (let gy = -112 + 21; gy < -28; gy += 21) { c.moveTo(x, gy); c.lineTo(x + w, gy); } c.stroke();
    };
    win(-136, 96); win(-24, 96);
    c.fillStyle = '#26262b'; c.fillRect(88, -100, 50, 100); c.fillStyle = '#ffe2b0'; c.fillRect(93, -95, 18, 88); c.fillRect(115, -95, 18, 88);
    c.fillStyle = '#d6a650'; c.fillRect(108, -56, 2, 14); c.fillRect(116, -56, 2, 14);
    c.fillStyle = '#4f9a52'; for (let i = 0; i < 20; i++) { const yy = -138 + i * 6.5, xx = 142 + Math.sin(i * .9) * 5; ell(c, xx, yy, 6, 4); c.fill(); }
    c.fillStyle = '#5fb36a'; for (let i = 0; i < 12; i++) { ell(c, 146 + Math.sin(i * 1.3) * 4, -132 + i * 10, 4, 3); c.fill(); }
    for (const x of [-142, 80]) { c.fillStyle = '#8a8a8a'; rr(c, x - 8, -14, 16, 14, 2); c.fill(); c.fillStyle = '#3f8a4a'; ell(c, x, -22, 10, 12); c.fill(); c.fillStyle = '#5fb36a'; ell(c, x - 3, -26, 5, 6); c.fill(); }
  },
  ssPopup(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 124, 10); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(-110, -170, 220, 170);
    c.save(); c.beginPath(); c.rect(-110, -170, 220, 170); c.clip();
    c.fillStyle = '#ffd24a'; c.fillRect(-110, -170, 220, 26);
    c.fillStyle = '#ff5d8f'; circ(c, -58, -100, 46); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(40, -144); c.lineTo(110, -144); c.lineTo(110, -74); c.closePath(); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 96, -10, 26); c.fill();
    c.fillStyle = '#b38cf0'; rr(c, -110, -40, 36, 40, 4); c.fill();
    c.restore();
    c.fillStyle = '#fff'; circ(c, -72, -110, 7); c.fill(); circ(c, -44, -110, 7); c.fill();
    c.fillStyle = '#1f2430'; circ(c, -70, -109, 3.4); c.fill(); circ(c, -42, -109, 3.4); c.fill();
    c.strokeStyle = '#1f2430'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(-58, -92, 16, Math.PI * .15, Math.PI * .85); c.stroke();
    star(c, 20, -120, 10, 4, '#ffd24a'); star(c, -12, -62, 6, 2.4, '#3f8ee0');
    c.fillStyle = '#2b2f38'; c.fillRect(-4, -84, 88, 84); c.fillStyle = '#bfe3f7'; c.fillRect(0, -80, 39, 80); c.fillRect(41, -80, 39, 80);
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(6, -80); c.lineTo(18, -80); c.lineTo(4, -40); c.lineTo(0, -40); c.lineTo(0, -66); c.closePath(); c.fill();
    c.fillStyle = '#ff9ac1'; rr(c, 10, -40, 20, 26, 3); c.fill(); c.fillStyle = '#ffd24a'; rr(c, 52, -44, 20, 30, 3); c.fill();
    c.strokeStyle = '#ff5d8f'; c.lineWidth = 4; c.strokeRect(-108, -168, 216, 166);
    c.fillStyle = '#1f2430'; c.fillRect(-114, -176, 228, 8);
    c.fillStyle = '#c9a43a'; for (const x of [-96, -40]) { c.fillRect(x - 2, -26, 4, 26); circ(c, x, -27, 3); c.fill(); }
    c.strokeStyle = '#b8323f'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-96, -22); c.quadraticCurveTo(-68, -12, -40, -22); c.stroke();
    koSign(c, 0, -190, 140, 28, '#1f2430', '#ffd24a', '팝업 스토어', 17);
  },
  // một đoạn đường ray trên cao, có trụ ở giữa
  ssRail(c, o) {
    const h = o.len / 2;
    c.fillStyle = 'rgba(40,50,70,.16)'; c.fillRect(-h, -2, o.len, 8);
    c.fillStyle = '#bcc2c9'; c.fillRect(-8, -80, 16, 80); c.fillStyle = '#a3aab2'; c.fillRect(3, -80, 5, 80);
    c.fillStyle = '#c9ced4'; c.fillRect(-13, -84, 26, 6);
    c.fillStyle = '#c9ced4'; c.fillRect(-h, -96, o.len, 16);
    c.fillStyle = '#aeb5bd'; c.fillRect(-h, -84, o.len, 4);
    c.fillStyle = '#2bb35a'; c.fillRect(-h, -88, o.len, 2);
    c.fillStyle = '#7a8796'; c.fillRect(-h, -98, o.len, 3);
    if (o.end) { c.fillStyle = '#9aa3ad'; c.fillRect(-h, -100, 6, 22); }
  },
  ssStation(c) {
    c.fillStyle = '#e9ecef'; c.fillRect(-130, -170, 260, 74);
    c.fillStyle = '#bfe3f7'; c.fillRect(-122, -164, 244, 24);
    c.fillStyle = '#e9ecef'; for (let x = -122; x <= 122; x += 30.5) c.fillRect(x - 1, -164, 2, 24);
    c.fillStyle = '#2bb35a'; c.fillRect(-136, -178, 272, 10);
    c.fillStyle = '#5d6b7a'; c.beginPath(); c.moveTo(-142, -178); c.lineTo(142, -178); c.lineTo(128, -190); c.lineTo(-128, -190); c.closePath(); c.fill();
    c.fillStyle = '#d5d9de'; c.fillRect(-70, -80, 140, 80);
    c.fillStyle = '#2b3240'; c.fillRect(-58, -66, 116, 66);
    for (let k = 0; k < 7; k++) { const y = -8 - k * 7.4, w = 50 - k * 3; c.fillStyle = k % 2 ? '#aeb6c0' : '#c4cbd3'; c.fillRect(-w, y, w * 2, 7.4); c.fillStyle = '#ffd24a'; c.fillRect(-w, y, w * 2, 1.2); }
    c.fillStyle = '#ffe9a0'; c.fillRect(-30, -64, 60, 6);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; c.beginPath(); c.moveTo(-53, 0); c.lineTo(-33, -58); c.moveTo(53, 0); c.lineTo(33, -58); c.stroke();
    c.fillStyle = '#2bb35a'; c.fillRect(-58, -66, 116, 4);
    c.fillStyle = '#2bb35a'; circ(c, -86, -50, 12); c.fill(); c.fillStyle = '#fff'; c.font = `bold 14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('2', -86, -49);
    c.fillStyle = '#9aa7b5'; c.fillRect(-88, -38, 4, 38);
    koSign(c, 0, -152, 100, 26, '#2bb35a', '#fff', '성수역', 17);
  },
  ssBikeRack(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-70, -3, 140, 6);
    c.fillStyle = '#5d6370'; c.fillRect(-66, -6, 104, 4);
    for (let k = 0; k < 3; k++) {
      const x = -48 + k * 34;
      c.strokeStyle = '#2b2f38'; c.lineWidth = 2.4; circ(c, x - 10, -12, 9); c.stroke(); circ(c, x + 12, -12, 9); c.stroke();
      c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 10, -12); c.lineTo(x - 2, -28); c.lineTo(x + 10, -28); c.lineTo(x + 12, -12); c.moveTo(x - 2, -28); c.lineTo(x + 2, -12); c.moveTo(x + 10, -28); c.lineTo(x + 8, -34); c.stroke();
      c.fillStyle = '#c9d2dc'; c.beginPath(); c.arc(x + 12, -12, 10, Math.PI * 1.1, Math.PI * 1.6); c.lineTo(x + 12, -12); c.fill();
      c.fillStyle = '#2b2f38'; c.fillRect(x - 6, -32, 9, 3); c.fillStyle = '#c9d2dc'; rr(c, x + 10, -38, 8, 6, 1.5); c.fill();
    }
    c.fillStyle = '#2bb35a'; rr(c, 48, -60, 22, 60, 4); c.fill(); c.fillStyle = '#2b2f38'; rr(c, 51, -54, 16, 18, 2); c.fill(); c.fillStyle = '#7fe0a0'; c.fillRect(53, -52, 12, 8);
    c.fillStyle = '#fff'; rr(c, 53, -30, 12, 6, 2); c.fill();
    koSign(c, 59, -72, 58, 18, '#2bb35a', '#fff', '따릉이', 12);
  },
  ssFleaMarket(c) {
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 0, 4, 290, 12); c.fill();
    const tent = (x, col, kind) => {
      c.fillStyle = '#9aa7b5'; c.fillRect(x - 76, -100, 3, 100); c.fillRect(x + 73, -100, 3, 100);
      c.fillStyle = '#f4efe4'; rr(c, x - 64, -36, 128, 8, 2); c.fill();
      c.fillStyle = col; c.fillRect(x - 62, -28, 124, 26); c.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 6; i++) c.fillRect(x - 58 + i * 22, -28, 8, 26);
      if (kind === 'clothes') {
        c.fillStyle = '#5d6b7a'; c.fillRect(x - 50, -92, 100, 2.6); c.fillRect(x - 50, -92, 2.6, 56); c.fillRect(x + 48, -92, 2.6, 56);
        const sc = ['#e5484d', '#ffd24a', '#7ab8f0', '#2bb35a', '#ff9ac1', '#f4efe4'];
        for (let i = 0; i < 6; i++) { const sx = x - 40 + i * 16; c.fillStyle = sc[i]; c.beginPath(); c.moveTo(sx - 6, -86); c.lineTo(sx + 6, -86); c.lineTo(sx + 9, -80); c.lineTo(sx + 6, -78); c.lineTo(sx + 6, -60); c.lineTo(sx - 6, -60); c.lineTo(sx - 6, -78); c.lineTo(sx - 9, -80); c.closePath(); c.fill(); }
        c.fillStyle = '#4a72a8'; rr(c, x - 30, -46, 22, 10, 2); c.fill(); c.fillStyle = '#c99a5a'; rr(c, x + 6, -48, 26, 12, 3); c.fill();
      } else if (kind === 'vinyl') {
        for (let i = 0; i < 4; i++) { const vx = x - 44 + i * 22; c.fillStyle = ['#e5484d', '#3f8ee0', '#ffd24a', '#8a5ea8'][i]; c.fillRect(vx - 9, -58, 18, 22); c.fillStyle = '#1f1f24'; c.beginPath(); c.arc(vx, -58, 8, Math.PI, 0); c.fill(); }
        c.fillStyle = '#2b2f38'; rr(c, x + 40, -50, 18, 13, 2); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, x + 49, -43.5, 4); c.fill();
        c.fillStyle = '#a8784a'; c.fillRect(x - 54, -80, 2, 28); c.fillStyle = '#f4efe4'; rr(c, x - 60, -90, 14, 12, 2); c.fill();
      } else {
        for (let i = 0; i < 5; i++) { const px = x - 46 + i * 23, ph = 12 + (i % 3) * 5; c.fillStyle = ['#e9d6b0', '#9fc4e8', '#f4efe4', '#c26a3a', '#b9d8a0'][i]; c.beginPath(); c.moveTo(px - 6, -36); c.quadraticCurveTo(px - 10, -36 - ph * .6, px - 4, -36 - ph); c.lineTo(px + 4, -36 - ph); c.quadraticCurveTo(px + 10, -36 - ph * .6, px + 6, -36); c.closePath(); c.fill(); }
        c.fillStyle = '#4f9a52'; ell(c, x + 44, -56, 9, 12); c.fill(); c.fillStyle = '#c26a3a'; c.fillRect(x + 39, -48, 10, 10);
      }
      c.fillStyle = col; c.beginPath(); c.moveTo(x - 80, -98); c.lineTo(x - 60, -122); c.lineTo(x + 60, -122); c.lineTo(x + 80, -98); c.closePath(); c.fill();
      c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - 62 + i * 40, -122); c.lineTo(x - 42 + i * 40, -122); c.lineTo(x - 46 + i * 40, -98); c.lineTo(x - 70 + i * 40, -98); c.closePath(); c.fill(); }
      for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : col; c.beginPath(); c.moveTo(x - 80 + i * 20, -98); c.lineTo(x - 60 + i * 20, -98); c.quadraticCurveTo(x - 70 + i * 20, -88, x - 80 + i * 20, -98); c.fill(); }
    };
    tent(-190, '#ff9f43', 'clothes'); tent(0, '#3f8ee0', 'vinyl'); tent(190, '#2bb35a', 'ceramic');
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-114, -110); c.lineTo(-56, -148); c.moveTo(114, -110); c.lineTo(56, -148); c.stroke();
    const fl = ['#e5484d', '#ffd24a', '#3f8ee0', '#2bb35a', '#ff9ac1'];
    for (let i = 0; i < 6; i++) { for (const s of [-1, 1]) { const fx = s * (108 - i * 9), fy = -114 - i * 5.4; c.fillStyle = fl[(i + (s > 0 ? 2 : 0)) % 5]; c.beginPath(); c.moveTo(fx - 4, fy); c.lineTo(fx + 4, fy); c.lineTo(fx, fy + 8); c.closePath(); c.fill(); } }
    koSign(c, 0, -146, 110, 26, '#ff9f43', '#fff', '플리마켓', 16);
  },
  ssDogFence(c, o) {
    const len = o.len;
    if (o.v) {
      c.fillStyle = '#e9ecef'; c.fillRect(-1.5, -len - 18, 3, len); c.fillRect(-1.5, -len - 9, 3, len);
      for (let y = -len; y <= 0; y += 20) { c.fillStyle = 'rgba(40,40,30,.15)'; ell(c, 1, y + 1, 4, 1.6); c.fill(); c.fillStyle = '#ffffff'; rr(c, -2.5, y - 22, 5, 22, 1.5); c.fill(); c.fillStyle = '#c9ced4'; c.fillRect(.5, y - 22, 2, 22); }
    } else {
      c.fillStyle = 'rgba(40,40,30,.12)'; c.fillRect(-len / 2, -1, len, 3);
      c.fillStyle = '#ffffff'; c.fillRect(-len / 2, -18, len, 3); c.fillRect(-len / 2, -9, len, 3);
      for (let x = -len / 2; x <= len / 2; x += 20) { c.fillStyle = '#ffffff'; rr(c, x - 2.5, -24, 5, 24, 1.5); c.fill(); c.fillStyle = '#c9ced4'; c.fillRect(x + .5, -24, 2, 24); }
    }
  },
  ssHurdle(c) {
    c.fillStyle = 'rgba(40,40,30,.15)'; ell(c, 0, 1, 24, 3); c.fill();
    for (const x of [-20, 20]) { for (let k = 0; k < 5; k++) { c.fillStyle = k % 2 ? '#fff' : '#e5484d'; c.fillRect(x - 2, -30 + k * 6, 4, 6); } c.fillStyle = '#5d6b7a'; c.fillRect(x - 5, -2, 10, 3); }
    c.fillStyle = '#ffd24a'; c.fillRect(-20, -20, 40, 3.4);
  },
  ssDogTunnel(c) {
    c.fillStyle = 'rgba(40,40,30,.15)'; ell(c, 0, 1, 40, 5); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, -38, -26, 76, 26, 12); c.fill();
    c.strokeStyle = '#2f6fb0'; c.lineWidth = 2; for (let x = -30; x <= 30; x += 10) { c.beginPath(); c.moveTo(x, -26); c.quadraticCurveTo(x + 3, -13, x, 0); c.stroke(); }
    c.fillStyle = '#1f3a5a'; ell(c, 36, -13, 6, 12); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 3; ell(c, 36, -13, 6, 12); c.stroke();
  },
  ssNabiHouse(c) {
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 0, 4, 106, 9); c.fill();
    c.fillStyle = '#d8d0c4'; rr(c, -98, -14, 196, 14, 3); c.fill();
    c.fillStyle = 'rgba(190,232,245,.88)'; c.beginPath(); c.moveTo(-90, -14); c.lineTo(-90, -66); c.quadraticCurveTo(-90, -126, 0, -126); c.quadraticCurveTo(90, -126, 90, -66); c.lineTo(90, -14); c.closePath(); c.fill();
    c.save(); c.clip();
    const r = rng(23); for (let i = 0; i < 26; i++) { const x = (r() - .5) * 170, y = -16 - r() * 60; c.fillStyle = ['#3f8a4a', '#5fb36a', '#4f9a52'][i % 3]; ell(c, x, y, 10 + r() * 8, 8 + r() * 6); c.fill(); }
    for (let i = 0; i < 12; i++) { c.fillStyle = ['#ff5d8f', '#ffd24a', '#ffffff', '#ff9f43'][i % 4]; circ(c, (r() - .5) * 160, -20 - r() * 50, 2.6); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-70, -110); c.lineTo(-50, -118); c.lineTo(-80, -20); c.lineTo(-90, -20); c.closePath(); c.fill();
    c.restore();
    c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-90, -14); c.lineTo(-90, -66); c.quadraticCurveTo(-90, -126, 0, -126); c.quadraticCurveTo(90, -126, 90, -66); c.lineTo(90, -14); c.stroke();
    c.lineWidth = 1.6; for (const k of [-.66, -.33, 0, .33, .66]) { c.beginPath(); c.moveTo(k * 90, -14); c.quadraticCurveTo(k * 92, -126 + Math.abs(k) * 50, k * 60, -124 + Math.abs(k) * 24); c.stroke(); }
    c.beginPath(); c.moveTo(-90, -66); c.quadraticCurveTo(0, -78, 90, -66); c.stroke();
    c.fillStyle = '#f4f6f8'; c.fillRect(-26, -58, 52, 44); c.fillStyle = '#bfe3f7'; c.fillRect(-18, -50, 16, 36); c.fillRect(2, -50, 16, 36);
    const bf = (x, y, col, a) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; ell(c, -4, -2, 4, 5); c.fill(); ell(c, 4, -2, 4, 5); c.fill(); ell(c, -3, 3, 3, 3); c.fill(); ell(c, 3, 3, 3, 3); c.fill(); c.fillStyle = '#2b2128'; c.fillRect(-.6, -4, 1.2, 9); c.restore(); };
    bf(-56, -96, '#ff9f43', -.3); bf(52, -100, '#3f8ee0', .25); bf(70, -50, '#ffd24a', .1); bf(-70, -40, '#ff5d8f', -.2);
    koSign(c, 0, -76, 92, 22, '#2bb35a', '#fff', '나비정원', 13);
  },
  ssBridge(c) {
    c.fillStyle = 'rgba(20,40,60,.22)'; c.fillRect(-30, 6, 68, 236);
    for (const y of [70, 150, 226]) { c.fillStyle = 'rgba(70,90,110,.55)'; c.fillRect(-14, y, 28, 14); c.fillStyle = 'rgba(255,255,255,.3)'; ell(c, 0, y + 15, 24, 4); c.fill(); }
    c.fillStyle = '#7a8290'; c.fillRect(-32, -4, 64, 246);
    c.fillStyle = '#5d6470'; c.fillRect(-28, -4, 56, 246);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.setLineDash([10, 10]); c.beginPath(); c.moveTo(0, -4); c.lineTo(0, 242); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#4a72a8'; c.lineWidth = 3;
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 32, -4); c.lineTo(s * 32, 242); c.stroke(); }
    c.lineWidth = 2;
    for (const s of [-1, 1]) { c.beginPath(); for (let y = -4; y < 242; y += 24) { c.moveTo(s * 32, y); c.lineTo(s * 32 + s * 4, y + 12); c.lineTo(s * 32, y + 24); } c.stroke(); }
    c.strokeStyle = '#3a5a88'; c.lineWidth = 3;
    for (let y = 26; y < 242; y += 48) { c.lineWidth = 4.4; c.beginPath(); c.moveTo(-35, y - 18); c.lineTo(35, y - 18); c.stroke(); c.lineWidth = 2; c.beginPath(); c.moveTo(-32, y); c.lineTo(-35, y - 18); c.moveTo(32, y); c.lineTo(35, y - 18); c.stroke(); if (y + 48 < 250) { c.lineWidth = 1.6; c.beginPath(); c.moveTo(-34, y - 18); c.lineTo(34, y + 30); c.moveTo(34, y - 18); c.lineTo(-34, y + 30); c.stroke(); } }
    c.strokeStyle = '#5a82b8'; c.lineWidth = 2.4; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 35, -34); c.lineTo(s * 35, 246); c.stroke(); }
    c.fillStyle = '#4a72a8'; c.fillRect(-38, -34, 6, 32); c.fillRect(32, -34, 6, 32); c.fillRect(-40, -38, 80, 7);
    c.fillStyle = '#3a5a88'; c.fillRect(-40, -31, 80, 2);
  },
  // hươu sao: đi thong thả trên bãi cỏ, thỉnh thoảng cúi gặm cỏ
  kkotsasum(c, t, moving) {
    const st = moving ? Math.sin(t * 9) : 0, bob = moving ? Math.abs(st) * 1.2 : 0, graze = !moving && Math.sin(t * .9) > .3, tw = Math.sin(t * 8);
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 0, 1, 17, 3.4); c.fill();
    c.save(); c.translate(0, -bob);
    const leg = (x, ph, col) => { c.save(); c.translate(x, -15); c.rotate(st * .35 * ph); c.fillStyle = col; rr(c, -1.3, 0, 2.6, 15 + bob, 1); c.fill(); c.fillStyle = '#3a2a20'; c.fillRect(-1.4, 13.5 + bob, 2.8, 1.6); c.restore(); };
    leg(-6, 1, '#8a5a32'); leg(8, -1, '#8a5a32'); leg(-10, -1, '#a8703f'); leg(5, 1, '#a8703f');
    c.save(); c.translate(-13, -23); c.rotate(-.5 + tw * .15); c.fillStyle = '#fff6e8'; ell(c, -1.5, 0, 3, 2); c.fill(); c.fillStyle = '#5a3a22'; ell(c, -1.5, -1.2, 2.6, .9); c.fill(); c.restore();
    c.fillStyle = '#b97a45'; ell(c, 0, -20, 14, 7.4); c.fill();
    c.fillStyle = '#f4e8d8'; ell(c, 1, -14.8, 9, 2.6); c.fill();
    c.fillStyle = '#7a4a2a'; ell(c, -1, -26.4, 11, 1.4); c.fill();
    c.fillStyle = '#fff6e8'; for (const [x, y] of [[-9, -23], [-4, -24], [1, -24], [6, -23], [-7, -19.5], [-1.5, -20.5], [4, -20], [9.5, -21], [-11, -20], [11, -18]]) { circ(c, x, y, 1.15); c.fill(); }
    const hx = graze ? 16 : 13, hy = graze ? -9 : -36;
    c.fillStyle = '#b97a45'; c.beginPath(); c.moveTo(7, -25); c.quadraticCurveTo(hx - 3, (hy - 25) / 2 - 2, hx - 2, hy + 2); c.lineTo(hx + 3, hy + 3); c.quadraticCurveTo(hx + 1, -20, 13, -17); c.closePath(); c.fill();
    c.fillStyle = '#c98a55'; ell(c, hx - 2, hy - 3.6, 2.2, 3.4); c.fill();
    if (!graze) { c.strokeStyle = '#d9b38a'; c.lineWidth = 1.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(hx + 1, hy - 3); c.lineTo(hx, hy - 10); c.moveTo(hx + .5, hy - 7); c.lineTo(hx + 3.4, hy - 9.6); c.stroke(); }
    c.fillStyle = '#b97a45'; ell(c, hx + 2, hy, 4.6, 3.6); c.fill();
    c.fillStyle = '#c98a55'; ell(c, hx + 6, hy + 1.2, 2.8, 2.1); c.fill();
    c.fillStyle = '#2b2128'; circ(c, hx + 8.4, hy + .6, 1); c.fill(); circ(c, hx + 3.2, hy - 1.2, .9); c.fill();
    c.fillStyle = '#fff6e8'; ell(c, hx + 4, hy + 3, 2.2, .9); c.fill();
    c.restore();
  }
});
