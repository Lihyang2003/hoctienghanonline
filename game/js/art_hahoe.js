// Hình vẽ cho Vùng 20 (Làng Hahoe, Andong, chiều mùa thu dịp Chuseok): bà Okja bưng đĩa bánh songpyeon, ông Seongho đội mũ gat để râu dài, anh Minjae cầm mặt nạ quý tộc, bác sĩ Đông y Yunjeong cầm gói thuốc, ông lái đò Deoksu đội nón rơm cầm mái chèo; bảo tàng mặt nạ, nhà mái tranh tường đất, sân múa mặt nạ, cây zelkova thiêng, cặp trụ jangseung, tường đất lợp ngói, ruộng lúa chín, bến đò; chuồn chuồn ớt
Object.assign(LOOK, {
  grandokja: { skin: '#f0c9ad', hair: '#d8d3cd', style: 'bun', top: '#f6e7c8', bot: '#8a5ea8', hanbok: true, plate: true },
  elderryu: { skin: '#ecc3a3', hair: '#e6e1da', style: 'short', top: '#f4f1ea', bot: '#e6dfd2', hanbok: true, gat: true, beard: true, iconS: 1.75 },
  talminjae: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#f4efe4', bot: '#3c5a8a', holdMask: 'yangban' },
  hanuiheo: { skin: '#f6d3bb', hair: '#2b2128', style: 'bun', top: '#e9e0cc', bot: '#4a5f7a', glasses: true, herbBundle: true },
  ferryjang: { skin: '#d9a982', hair: '#cfc9c2', style: 'short', top: '#8a6a4a', bot: '#d9cbb0', mustache: true, strawHat: true, oar: true },
  hh1: { skin: '#f8d5bd', hair: '#3a2420', style: 'long', top: '#f7a8c0', bot: '#ffd24a', hanbok: true },
  hh2: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#9fd0ea', bot: '#e5484d', kid: true, holdMask: 'bune' },
  hh3: { skin: '#eec5a8', hair: '#d2cdc8', style: 'short', top: '#efe9dc', bot: '#d9d1c0', hanbok: true, gat: true, beard: true },
  hhyang: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#f4efe4', bot: '#4a6a8c', hanbok: true, tal: 'yangban', fan: true },
  hhbune: { skin: '#f6d3bb', hair: '#1f1a1d', style: 'bun', top: '#ffd24a', bot: '#e5484d', hanbok: true, tal: 'bune' },
  hhnoble: { skin: '#ecc3a3', hair: '#2b2128', style: 'short', top: '#f4f1ea', bot: '#e8e2d6', hanbok: true, gat: true, fan: true, mustache: true, iconS: 1.75 }
});

// mặt nạ Hahoe: quý tộc (cười híp mắt, cằm rời buộc dây), cô Bune (mặt trắng, má đỏ), mặt nạ nước ngoài nhiều màu
function hhMask(c, kind, x, y, s = 1, sx = 1) {
  c.save(); c.translate(x, y); c.scale(s * sx, s); c.lineCap = 'round';
  if (kind === 'yangban') {
    c.fillStyle = '#e2bf86'; c.beginPath(); c.ellipse(0, -2, 12.5, 11, 0, 0, TAU); c.fill();
    c.fillStyle = '#d2a96c'; c.beginPath(); c.ellipse(0, 10.5, 8.5, 4.6, 0, 0, TAU); c.fill();
    c.strokeStyle = '#6b4a2e'; c.lineWidth = .9; c.beginPath(); c.moveTo(-7.5, 7.2); c.quadraticCurveTo(0, 9.4, 7.5, 7.2); c.stroke();
    c.strokeStyle = '#5a3a24'; c.lineWidth = 1.1;
    for (const k of [-1, 1]) { c.beginPath(); c.arc(k * 5, -5.8, 3.4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    c.lineWidth = 1.6; for (const k of [-1, 1]) { c.beginPath(); c.arc(k * 5, -.4, 3, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    c.fillStyle = '#c99a5e'; ell(c, 0, 2, 2.2, 2.8); c.fill();
    c.lineWidth = 1.3; c.beginPath(); c.arc(0, 2.6, 6.5, .25, Math.PI - .25); c.stroke();
    c.strokeStyle = 'rgba(90,58,36,.45)'; c.lineWidth = .7; for (const yy of [-9.5, -11.2]) { c.beginPath(); c.moveTo(-5, yy); c.quadraticCurveTo(0, yy - 1.4, 5, yy); c.stroke(); }
    c.fillStyle = '#5a3a24'; circ(c, -8.4, 9.6, .9); c.fill(); circ(c, 8.4, 9.6, .9); c.fill();
  } else if (kind === 'bune') {
    c.fillStyle = '#f7efe4'; c.beginPath(); c.ellipse(0, 0, 12, 13.5, 0, 0, TAU); c.fill();
    c.fillStyle = '#2b2128'; c.beginPath(); c.ellipse(0, -7, 12.2, 7.4, 0, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 1.1;
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 7.2, -.6); c.quadraticCurveTo(k * 4.6, -2.2, k * 2, -.8); c.stroke(); }
    c.lineWidth = .7; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 7, -4.4); c.quadraticCurveTo(k * 4.6, -5.6, k * 2.2, -4.6); c.stroke(); }
    c.fillStyle = '#e5484d'; circ(c, -6.6, 4.4, 2.2); c.fill(); circ(c, 6.6, 4.4, 2.2); c.fill(); circ(c, 0, -3, 1.2); c.fill();
    c.strokeStyle = '#c9a88a'; c.lineWidth = .8; c.beginPath(); c.moveTo(0, 1); c.lineTo(0, 4.4); c.stroke();
    c.fillStyle = '#d9302a'; ell(c, 0, 8, 2.4, 1.5); c.fill();
  } else {
    c.fillStyle = '#2bb38a'; c.beginPath(); c.ellipse(0, 0, 11, 14, 0, 0, TAU); c.fill();
    c.fillStyle = '#ffd24a'; for (const yy of [-9, 9]) { c.beginPath(); c.moveTo(-8, yy); for (let k = 0; k <= 8; k++) c.lineTo(-8 + k * 2, yy + (k % 2 ? -2.4 : 0)); c.lineTo(8, yy + 1.6); c.lineTo(-8, yy + 1.6); c.closePath(); c.fill(); }
    c.fillStyle = '#fff'; ell(c, -4.4, -2, 3, 2.2); c.fill(); ell(c, 4.4, -2, 3, 2.2); c.fill();
    c.fillStyle = '#1f1a16'; circ(c, -4.4, -2, 1.2); c.fill(); circ(c, 4.4, -2, 1.2); c.fill();
    c.fillStyle = '#e5484d'; rr(c, -4, 4, 8, 3.4, 1.4); c.fill();
  }
  c.restore();
}

// mặt nạ trên mặt, mặt nạ cầm tay, nón rơm, mái chèo, râu dài, đĩa bánh songpyeon, gói thuốc Đông y
const _chibiBase17 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase17(c, L, dir, t, walk);
  if (!(L.tal || L.holdMask || L.strawHat || L.oar || L.beard || L.plate || L.herbBundle)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.beard && !back) {
    const bx = side ? 6 : 0;
    c.fillStyle = '#efeae4'; c.beginPath(); c.moveTo(bx - 4.5, hy + 9); c.quadraticCurveTo(bx - 3, hy + 19, bx + (side ? 2 : 0), hy + 23); c.quadraticCurveTo(bx + 3, hy + 19, bx + 4.5, hy + 9); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,140,130,.5)'; c.lineWidth = .6; c.beginPath(); c.moveTo(bx, hy + 11); c.lineTo(bx + (side ? 1.5 : 0), hy + 20); c.stroke();
  }
  if (L.tal && !back) hhMask(c, L.tal, side ? 5 : 0, hy + 1.5, .9, side ? .62 : 1);
  if (L.strawHat) {
    const sx = side ? 1.5 : 0;
    c.fillStyle = '#c9a24a'; ell(c, sx, hy - 7.5, 21.5, 5.4); c.fill();
    c.fillStyle = '#e6c46e'; c.beginPath(); c.moveTo(sx - 12.5, hy - 9); c.quadraticCurveTo(sx, hy - 27, sx + 12.5, hy - 9); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(140,100,40,.55)'; c.lineWidth = .8; for (const k of [-8, -4, 0, 4, 8]) { c.beginPath(); c.moveTo(sx + k, hy - 9.5); c.lineTo(sx + k * .2, hy - 21); c.stroke(); }
    c.fillStyle = '#8a6a3a'; c.fillRect(sx - 11.5, hy - 11.6, 23, 2.2);
    c.fillStyle = 'rgba(255,255,255,.22)'; ell(c, sx - 8, hy - 9, 7, 1.3); c.fill();
  }
  if (L.oar) {
    const ox = back ? -12 : side ? -4 : 13;
    c.save(); c.translate(ox, by - 20); c.rotate(side ? .18 : .08);
    c.fillStyle = '#9a6a45'; rr(c, -1.4, -36, 2.8, 44, 1.4); c.fill();
    c.fillStyle = '#b07a4f'; rr(c, -3.8, 4, 7.6, 14, 3.4); c.fill();
    c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-2.4, 6, 1.4, 10);
    c.restore();
  }
  if (L.plate && !back) {
    const px = side ? 7 : 0, py = by - 14;
    c.fillStyle = '#8a5a3a'; ell(c, px, py, side ? 8 : 12, 3.6); c.fill();
    c.fillStyle = '#b07a4a'; ell(c, px, py - .8, side ? 7 : 10.5, 2.6); c.fill();
    const cols = ['#f4efe4', '#f7b6c8', '#bfe0a8', '#f4efe4', '#f7b6c8'], n = side ? 3 : 5;
    for (let i = 0; i < n; i++) { const x = px + (i - (n - 1) / 2) * 4.2; c.fillStyle = cols[i]; c.beginPath(); c.arc(x, py - 1.4, 2.4, Math.PI, 0); c.closePath(); c.fill(); }
    c.fillStyle = L.skin; circ(c, px - (side ? 7 : 11), py, 2.2); c.fill(); if (!side) { circ(c, px + 11, py, 2.2); c.fill(); }
  }
  if (L.herbBundle && !back) {
    const hx = side ? 1 : 10, yy = by - 15;
    c.fillStyle = '#f3e2c4'; c.beginPath(); c.moveTo(hx - 4, yy - 2); c.lineTo(hx + 4, yy - 2); c.lineTo(hx + 3, yy + 6); c.lineTo(hx - 3, yy + 6); c.closePath(); c.fill();
    c.strokeStyle = '#c9402a'; c.lineWidth = .9; c.beginPath(); c.moveTo(hx - 4, yy + 1); c.lineTo(hx + 4, yy + 1); c.stroke();
    c.strokeStyle = '#6a8a3a'; c.lineWidth = 1; for (const d of [-2, 0, 2]) { c.beginPath(); c.moveTo(hx + d * .6, yy - 2); c.lineTo(hx + d, yy - 7); c.stroke(); }
  }
  if (L.holdMask && !back) hhMask(c, L.holdMask, side ? 2 : 11, by - 19, .42);
  c.restore();
};

// ───── hiệu ứng động ─────
// hai vũ công mặt nạ trên sân diễn: quý tộc phe phẩy quạt, cô Bune xoay người; tiếng trống lan thành vòng và nốt nhạc
function hhDance(c, x, y, t) {
  const beat = t * 2.2, d1x = x - 34 + Math.sin(t * .9) * 14, d2x = x + 26 - Math.sin(t * .9 + 1) * 12;
  const dirs = ['down', 'right', 'up', 'left'];
  c.save(); c.translate(d1x, y - 6 - Math.abs(Math.sin(beat * Math.PI)) * 3); c.rotate(Math.sin(beat * Math.PI) * .08); drawChibi(c, LOOK.hhyang, Math.cos(t * .9) > 0 ? 'right' : 'down', t, false); c.restore();
  c.save(); c.translate(d2x, y - 2 - Math.abs(Math.sin(beat * Math.PI + .5)) * 2.4); drawChibi(c, LOOK.hhbune, dirs[Math.floor(t * 1.1) % 4], t, false); c.restore();
  const u = (t * 1.1) % 1;
  c.strokeStyle = `rgba(229,72,77,${.6 * (1 - u)})`; c.lineWidth = 1.6; c.beginPath(); c.ellipse(x + 82, y - 36, 8 + u * 22, 6 + u * 14, 0, 0, TAU); c.stroke();
  if (typeof glNotes === 'function') glNotes(c, x + 64, y + 14, t);
}
// dây rơm quấn quanh gốc cây thiêng, giấy ước nguyện bay trong gió
function hhWish(c, x, y, t) {
  const ry = y - 34;
  c.strokeStyle = '#d9b45a'; c.lineWidth = 2.4; c.beginPath(); c.ellipse(x, ry, 30, 7, 0, 0, Math.PI); c.stroke();
  c.strokeStyle = 'rgba(150,110,50,.6)'; c.lineWidth = .8; for (let k = 0; k < 8; k++) { const a = .2 + k / 7 * (Math.PI - .4); c.beginPath(); c.moveTo(x + Math.cos(a) * 30 - 2, ry + Math.sin(a) * 7 - 1); c.lineTo(x + Math.cos(a) * 30 + 2, ry + Math.sin(a) * 7 + 1); c.stroke(); }
  for (let i = 0; i < 11; i++) {
    const a = .15 + i / 10 * (Math.PI - .3), px = x + Math.cos(a) * 30, py = ry + Math.sin(a) * 7;
    c.save(); c.translate(px, py); c.rotate(Math.sin(t * 3 + i * 1.3) * .35);
    c.fillStyle = i % 4 === 1 ? '#ffd9e2' : i % 4 === 3 ? '#fff3b8' : '#fffdf7'; c.fillRect(-2.6, 0, 5.2, 11);
    c.strokeStyle = 'rgba(120,100,80,.35)'; c.lineWidth = .5; c.beginPath(); c.moveTo(-1.6, 3); c.lineTo(1.6, 3); c.moveTo(-1.6, 6); c.lineTo(1.2, 6); c.stroke();
    c.restore();
  }
}
// sóng lăn tăn trên sông Nakdong và mép nước vỗ bãi cát
function hhRiver(c, x0, x1, y, t) {
  c.save(); c.lineCap = 'round';
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.8; const off = Math.sin(t * 1.1) * 3;
  c.beginPath(); for (let x = x0; x <= x1; x += 12) { const yy = y + off + Math.sin(x * .05 + t * 1.6) * 1.8; x === x0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke();
  c.strokeStyle = '#ffffff'; c.lineWidth = 1.4;
  for (let k = 0; k < 12; k++) {
    const w = 14 + (k * 7) % 18, sx = x0 + ((k * 97 + t * 16) % (x1 - x0 - w)), sy = y + 22 + (k * 53) % 68;
    c.globalAlpha = .25 + .3 * (.5 + .5 * Math.sin(t * 2 + k)); c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + w, sy); c.stroke();
  }
  c.restore();
}
// đò ngang neo ở bến, bập bềnh theo sóng
function hhFerry(c, x, y, t) {
  const b = Math.sin(t * 1.6) * 1.6, r = Math.sin(t * 1.2) * .03, u = (t * .45) % 1;
  c.strokeStyle = `rgba(255,255,255,${.4 * (1 - u)})`; c.lineWidth = 1.2; c.beginPath(); c.ellipse(x, y + 10, 76 + u * 22, 9 + u * 4, 0, 0, TAU); c.stroke();
  c.save(); c.translate(x, y + b); c.rotate(r);
  c.fillStyle = 'rgba(20,40,60,.25)'; ell(c, 0, 12 - b, 70, 7); c.fill();
  c.fillStyle = '#7a5236'; c.beginPath(); c.moveTo(-74, -10); c.lineTo(74, -10); c.quadraticCurveTo(68, 8, 54, 10); c.lineTo(-54, 10); c.quadraticCurveTo(-68, 8, -74, -10); c.closePath(); c.fill();
  c.fillStyle = '#9a6a45'; c.fillRect(-72, -12, 144, 4);
  c.strokeStyle = 'rgba(60,40,25,.5)'; c.lineWidth = 1; for (const yy of [-3, 3]) { c.beginPath(); c.moveTo(-64, yy); c.lineTo(64, yy); c.stroke(); }
  c.fillStyle = '#b8845a'; for (const sx of [-40, 0, 40]) c.fillRect(sx - 14, -16, 28, 5);
  c.strokeStyle = '#8a5a3a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(56, -12); c.lineTo(74, -64); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-66, -9, 120, 1.6);
  c.restore();
}
// khói bếp bay lên từ ống khói nhà tranh
function hhSmoke(c, x, y, t) {
  for (let k = 0; k < 4; k++) { const u = (t * .22 + k / 4) % 1; c.fillStyle = `rgba(240,236,228,${.5 * (1 - u)})`; circ(c, x + Math.sin(t + k) * 4 + u * 18, y - u * 60, 4 + u * 10); c.fill(); }
}

const hhHeart = (c, x, y, s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x, y + 6 * s); c.bezierCurveTo(x - 12 * s, y - 2 * s, x - 6 * s, y - 12 * s, x, y - 5 * s); c.bezierCurveTo(x + 6 * s, y - 12 * s, x + 12 * s, y - 2 * s, x, y + 6 * s); c.fill(); };

Object.assign(ICONS, {
  // ── Tết Trung thu Chuseok ──
  homeroad(c) {
    c.fillStyle = '#ffe9a0'; circ(c, 96, 24, 11); c.fill();
    c.fillStyle = '#8fc47a'; c.beginPath(); c.moveTo(4, 72); c.quadraticCurveTo(40, 42, 80, 52); c.quadraticCurveTo(100, 56, 116, 46); c.lineTo(116, 108); c.lineTo(4, 108); c.closePath(); c.fill();
    c.fillStyle = '#9aa2b0'; c.beginPath(); c.moveTo(28, 108); c.quadraticCurveTo(38, 80, 70, 70); c.quadraticCurveTo(84, 64, 84, 56); c.lineTo(90, 56); c.quadraticCurveTo(92, 70, 76, 78); c.quadraticCurveTo(56, 90, 64, 108); c.closePath(); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(46, 108); c.quadraticCurveTo(50, 84, 74, 73); c.quadraticCurveTo(86, 66, 87, 57); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#f4efe4'; c.fillRect(80, 38, 22, 16); c.fillStyle = '#4a505c'; c.beginPath(); c.moveTo(75, 41); c.quadraticCurveTo(91, 24, 107, 41); c.closePath(); c.fill(); c.fillStyle = '#8a5a3a'; c.fillRect(88, 44, 6, 10);
    for (const [x, y, col] of [[42, 94, '#e5484d'], [60, 79, '#3f8ee0']]) { c.fillStyle = col; rr(c, x - 8, y - 5, 16, 9, 3); c.fill(); c.fillStyle = '#bfe6f5'; c.fillRect(x - 4, y - 4, 8, 3); c.fillStyle = '#2b2f38'; circ(c, x - 5, y + 4, 2); c.fill(); circ(c, x + 5, y + 4, 2); c.fill(); }
  },
  ancestral(c) {
    shadow(c, 52);
    c.fillStyle = '#efe2c8'; for (let k = 0; k < 4; k++) c.fillRect(14 + k * 23, 12, 22, 50);
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 1.5; for (let k = 0; k < 4; k++) c.strokeRect(14 + k * 23, 12, 22, 50);
    c.fillStyle = 'rgba(80,120,90,.35)'; for (let k = 0; k < 4; k++) { ell(c, 25 + k * 23, 30, 6, 9); c.fill(); }
    c.fillStyle = '#7a4a2a'; rr(c, 52, 22, 16, 32, 3); c.fill(); c.fillStyle = '#f3e2c4'; c.fillRect(55, 26, 10, 24);
    c.fillStyle = '#5a3020'; c.fillRect(8, 62, 104, 8); c.fillRect(14, 70, 6, 32); c.fillRect(100, 70, 6, 32);
    const pile = (x, col) => { c.fillStyle = '#d9cbb0'; ell(c, x, 61, 13, 2.6); c.fill(); c.fillStyle = col; for (const [dx, dy] of [[-8, 0], [0, 0], [8, 0], [-4, -7], [4, -7], [0, -14]]) { circ(c, x + dx, 56 + dy, 4.2); c.fill(); } };
    pile(26, '#e5484d'); pile(94, '#f0a03a');
    for (const x of [42, 78]) { c.fillStyle = '#f4efe4'; c.fillRect(x - 2, 44, 4, 17); c.fillStyle = '#ffb84a'; ell(c, x, 40, 2.4, 4); c.fill(); }
  },
  gravevisit(c) {
    c.fillStyle = '#6a9a4a'; rr(c, 10, 80, 100, 26, 8); c.fill();
    c.fillStyle = '#7bb05a'; c.beginPath(); c.ellipse(60, 84, 44, 34, 0, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = '#8fc47a'; ell(c, 48, 66, 18, 8); c.fill();
    c.fillStyle = '#b9b2a6'; rr(c, 52, 72, 16, 24, 2); c.fill(); c.fillStyle = '#9c968c'; c.fillRect(48, 94, 24, 6);
    c.fillStyle = '#ffd24a'; for (const x of [34, 86]) { circ(c, x, 94, 4); c.fill(); } c.fillStyle = '#ff9ac1'; circ(c, 26, 98, 3); c.fill(); circ(c, 94, 99, 3); c.fill();
    c.fillStyle = '#f4efe4'; rr(c, 74, 90, 8, 7, 2); c.fill();
    c.fillStyle = '#ffe9a0'; circ(c, 98, 22, 9); c.fill();
  },
  relatives(c) {
    shadow(c, 52, 110);
    for (const [k, x] of [['grandpa', 22], ['grandma', 46], ['dad', 74], ['mom', 98]]) { c.save(); c.translate(x, 86); c.scale(1.02, 1.02); drawChibi(c, LOOK[k], 'down', .3); c.restore(); }
    for (const [k, x] of [['kid', 36], ['bro', 62], ['kid', 88]]) { c.save(); c.translate(x, 114); c.scale(.82, .82); drawChibi(c, LOOK[k], 'down', .3); c.restore(); }
  },
  shapedough(c) {
    shadow(c, 48);
    c.fillStyle = '#b07a4a'; ell(c, 34, 80, 26, 14); c.fill(); c.fillStyle = '#f6f0e4'; ell(c, 34, 72, 22, 7); c.fill();
    c.fillStyle = '#f7b6c8'; circ(c, 27, 70, 5); c.fill(); c.fillStyle = '#bfe0a8'; circ(c, 40, 70, 5); c.fill();
    c.fillStyle = '#f4efe4'; c.beginPath(); c.arc(80, 58, 14, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = '#cdbd9e'; c.lineWidth = 1.4; c.beginPath(); c.arc(80, 58, 10.5, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    c.fillStyle = '#f3cbb0'; ell(c, 63, 56, 9, 7); c.fill(); ell(c, 97, 56, 9, 7); c.fill();
    c.fillStyle = '#e8b89a'; ell(c, 66, 52, 4, 3); c.fill(); ell(c, 94, 52, 4, 3); c.fill();
    c.fillStyle = '#d9cbb0'; ell(c, 84, 94, 26, 6); c.fill();
    c.strokeStyle = '#4f9a52'; c.lineWidth = 1; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(62 + k * 7, 96); c.lineTo(66 + k * 7, 90); c.stroke(); }
    for (const [x, col] of [[72, '#f7b6c8'], [84, '#f4efe4'], [96, '#bfe0a8']]) { c.fillStyle = col; c.beginPath(); c.arc(x, 92, 6, Math.PI, 0); c.closePath(); c.fill(); }
  },
  roundmoon(c) {
    c.save(); rr(c, 10, 10, 100, 100, 14); c.clip();
    c.fillStyle = '#26305e'; c.fillRect(10, 10, 100, 100);
    c.fillStyle = '#fff'; for (const [x, y] of [[22, 24], [100, 30], [92, 70], [26, 60]]) { circ(c, x, y, 1.3); c.fill(); }
    c.fillStyle = 'rgba(255,233,160,.25)'; circ(c, 60, 50, 38); c.fill();
    c.fillStyle = '#ffe9a0'; circ(c, 60, 50, 29); c.fill();
    c.fillStyle = 'rgba(214,184,104,.55)'; for (const [x, y, r] of [[48, 40, 5], [72, 58, 6], [68, 36, 3]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = 'rgba(200,166,96,.75)'; ell(c, 58, 62, 6, 5); c.fill(); circ(c, 54, 56, 3.6); c.fill(); ell(c, 51, 49, 1.5, 5.5); c.fill(); ell(c, 55, 49, 1.5, 5.5); c.fill();
    c.fillStyle = '#1b2348'; c.beginPath(); c.moveTo(10, 110); c.lineTo(10, 92); c.quadraticCurveTo(40, 76, 66, 92); c.quadraticCurveTo(90, 80, 110, 90); c.lineTo(110, 110); c.closePath(); c.fill();
    c.restore();
  },
  makewish(c) {
    c.fillStyle = '#ffe9a0'; circ(c, 88, 28, 14); c.fill();
    star(c, 28, 26, 6, 2.5, '#ffd24a'); star(c, 46, 14, 4, 1.8, '#ffd24a'); star(c, 96, 64, 5, 2, '#ffd24a');
    c.fillStyle = '#f7a8c0'; c.beginPath(); c.moveTo(36, 112); c.lineTo(48, 82); c.lineTo(60, 94); c.lineTo(72, 82); c.lineTo(84, 112); c.closePath(); c.fill();
    c.fillStyle = '#f3cbb0'; c.beginPath(); c.moveTo(60, 36); c.quadraticCurveTo(47, 52, 48, 78); c.lineTo(60, 92); c.lineTo(72, 78); c.quadraticCurveTo(73, 52, 60, 36); c.closePath(); c.fill();
    c.strokeStyle = '#d9a184'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(60, 38); c.lineTo(60, 90); c.stroke();
    c.strokeStyle = 'rgba(217,161,132,.7)'; c.lineWidth = 1; for (const y of [56, 64]) { c.beginPath(); c.moveTo(51, y); c.lineTo(58, y + 2); c.moveTo(69, y); c.lineTo(62, y + 2); c.stroke(); }
  },
  blessing(c) {
    c.save(); c.translate(38, 114); c.scale(1.5, 1.5); drawChibi(c, LOOK.grandpa, 'right', .3); c.restore();
    c.fillStyle = '#fff'; c.strokeStyle = '#e5484d'; c.lineWidth = 2; rr(c, 58, 12, 54, 40, 12); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(66, 51); c.lineTo(58, 64); c.lineTo(78, 51); c.closePath(); c.fill(); c.beginPath(); c.moveTo(66, 52); c.lineTo(58, 64); c.lineTo(78, 52); c.stroke();
    c.fillStyle = '#fff'; c.fillRect(64, 47, 16, 4);
    hhHeart(c, 76, 32, .9, '#ff5d8f'); star(c, 98, 28, 7, 3, '#ffd24a');
  },
  plenty(c) {
    shadow(c, 48);
    c.strokeStyle = '#d6b04a'; c.lineWidth = 2; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(22 + k * 3, 70); c.quadraticCurveTo(14 + k * 2, 40, 6 + k * 4, 22 + k * 2); c.stroke(); }
    c.fillStyle = '#e8b84a'; for (let k = 0; k < 6; k++) { ell(c, 6 + k * 4, 20 + k * 2, 2.4, 5); c.fill(); }
    const fr = [[34, 62, 10, '#e5484d'], [54, 56, 11, '#f0c85a'], [76, 58, 10, '#f08a2e'], [94, 64, 9, '#e5484d'], [44, 46, 8, '#f08a2e'], [66, 42, 9, '#c9402a'], [86, 48, 8, '#f0c85a']];
    for (const [x, y, r, col] of fr) { c.fillStyle = col; circ(c, x, y, r); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; circ(c, x - r * .35, y - r * .35, r * .3); c.fill(); }
    c.fillStyle = '#7a4a2a'; for (const [x, y] of [[58, 66], [70, 68]]) { c.beginPath(); c.moveTo(x, y - 6); c.quadraticCurveTo(x + 6, y, x, y + 4); c.quadraticCurveTo(x - 6, y, x, y - 6); c.fill(); }
    c.fillStyle = '#b8845a'; c.beginPath(); c.moveTo(18, 68); c.lineTo(102, 68); c.lineTo(92, 104); c.lineTo(28, 104); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(110,70,40,.45)'; c.lineWidth = 1.4; for (const y of [78, 88, 98]) { c.beginPath(); c.moveTo(20, y); c.lineTo(100, y); c.stroke(); } for (let x = 30; x < 96; x += 10) { c.beginPath(); c.moveTo(x, 68); c.lineTo(x + 2, 104); c.stroke(); }
    c.fillStyle = '#9a6a45'; rr(c, 14, 64, 92, 6, 3); c.fill();
    star(c, 104, 30, 6, 2.5, '#ffd24a');
  },
  // ── Lễ nghi ──
  manners(c) {
    shadow(c, 52);
    c.save(); c.translate(34, 108); c.rotate(.35); c.scale(1.25, 1.25); drawChibi(c, LOOK.office, 'right', .3); c.restore();
    c.save(); c.translate(86, 108); c.rotate(-.35); c.scale(1.25, 1.25); drawChibi(c, LOOK.mom, 'left', .3); c.restore();
    hhHeart(c, 60, 20, .8, '#ff9ac1');
  },
  elder(c) {
    shadow(c, 48);
    c.save(); c.translate(38, 114); c.scale(1.45, 1.45); drawChibi(c, LOOK.grandpa, 'down', .3); c.restore();
    c.save(); c.translate(82, 114); c.scale(1.45, 1.45); drawChibi(c, LOOK.grandma, 'down', .3); c.restore();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(60, 8); c.lineTo(70, 22); c.lineTo(64, 22); c.lineTo(64, 34); c.lineTo(56, 34); c.lineTo(56, 22); c.lineTo(50, 22); c.closePath(); c.fill();
  },
  polite(c) {
    c.fillStyle = '#3f8ee0'; rr(c, -4, 60, 58, 20, 10); c.fill();
    c.fillStyle = '#f3cbb0'; ell(c, 64, 70, 13, 8); c.fill(); c.fillStyle = '#e8b89a'; ell(c, 72, 66, 5, 3); c.fill();
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(52, 40); c.lineTo(80, 40); c.lineTo(76, 64); c.lineTo(56, 64); c.closePath(); c.fill();
    c.fillStyle = '#9fd0ea'; c.fillRect(55, 44, 22, 4); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; c.strokeRect(52, 40, 28, 1);
    c.fillStyle = '#3f8ee0'; rr(c, 4, 88, 42, 18, 9); c.fill();
    c.fillStyle = '#f3cbb0'; ell(c, 42, 80, 9, 6.5); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.6; c.lineCap = 'round'; for (const a of [-1.2, -.7, -.2]) { c.beginPath(); c.moveTo(66 + Math.cos(a) * 30, 52 + Math.sin(a) * 30); c.lineTo(66 + Math.cos(a) * 38, 52 + Math.sin(a) * 38); c.stroke(); }
  },
  rude(c) {
    shadow(c, 34);
    c.fillStyle = '#ffd24a'; circ(c, 54, 62, 32); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(36, 54); c.lineTo(47, 54); c.stroke();
    c.fillStyle = '#1f1a16'; circ(c, 64, 54, 3.4); c.fill();
    c.fillStyle = '#ff7a8a'; ell(c, 58, 80, 6, 8); c.fill(); c.strokeStyle = '#d94a5a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(58, 76); c.lineTo(58, 84); c.stroke();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 3; c.beginPath(); c.moveTo(40, 74); c.quadraticCurveTo(54, 80, 68, 72); c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 96, 26, 16); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(89, 19); c.lineTo(103, 33); c.moveTo(103, 19); c.lineTo(89, 33); c.stroke();
  },
  awkward(c) {
    shadow(c, 34);
    c.fillStyle = '#ffd24a'; circ(c, 56, 62, 32); c.fill();
    c.fillStyle = '#1f1a16'; circ(c, 52, 54, 3); c.fill(); circ(c, 72, 54, 3); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(42, 76); for (let k = 1; k <= 6; k++) c.lineTo(42 + k * 5, 76 + (k % 2 ? -3 : 3)); c.stroke();
    c.strokeStyle = '#ff7a8a'; c.lineWidth = 2; for (const x of [32, 38, 74, 80]) { c.beginPath(); c.moveTo(x, 64); c.lineTo(x + 4, 68); c.stroke(); }
    c.fillStyle = '#7fc8f0'; c.beginPath(); c.moveTo(94, 28); c.quadraticCurveTo(103, 44, 94, 48); c.quadraticCurveTo(85, 44, 94, 28); c.fill();
  },
  culturegap(c) {
    shadow(c, 50);
    c.fillStyle = '#fff'; circ(c, 30, 58, 22); c.fill(); c.strokeStyle = '#d9d4cc'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#cd2e3a'; c.beginPath(); c.arc(30, 58, 13, Math.PI, 0); c.fill(); c.fillStyle = '#0047a0'; c.beginPath(); c.arc(30, 58, 13, 0, Math.PI); c.fill();
    c.fillStyle = '#cd2e3a'; circ(c, 23.5, 58, 6.5); c.fill(); c.fillStyle = '#0047a0'; circ(c, 36.5, 58, 6.5); c.fill();
    c.fillStyle = '#da251d'; circ(c, 90, 58, 22); c.fill(); star(c, 90, 59, 11, 4.4, '#ffdd00');
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(52, 52); c.lineTo(68, 52); c.moveTo(52, 64); c.lineTo(68, 64); c.moveTo(64, 44); c.lineTo(56, 72); c.stroke();
  },
  bowhead(c) {
    shadow(c, 42);
    c.save(); c.translate(46, 108); c.rotate(.7); c.scale(1.5, 1.5); drawChibi(c, LOOK.office, 'right', .3); c.restore();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(72, 40, 22, -Math.PI * .75, -Math.PI * .1); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(100, 30); c.lineTo(88, 40); c.lineTo(100, 46); c.closePath(); c.fill();
  },
  turnaway(c) {
    shadow(c, 52);
    c.save(); c.translate(88, 112); c.scale(1.25, 1.25); drawChibi(c, LOOK.han, 'left', .3); c.restore();
    c.save(); c.translate(36, 112); c.scale(1.3, 1.3); drawChibi(c, LOOK.office, 'left', .3); c.restore();
    c.fillStyle = '#f4f6f8'; rr(c, 14, 60, 8, 8, 2); c.fill(); c.fillStyle = '#f0c8ab'; circ(c, 22, 62, 3.4); c.fill();
    c.strokeStyle = '#ff9f43'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.arc(36, 30, 14, -Math.PI * .15, -Math.PI * .85, true); c.stroke();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(16, 24); c.lineTo(26, 26); c.lineTo(20, 36); c.closePath(); c.fill();
  },
  custom(c) {
    shadow(c, 46);
    c.fillStyle = '#f3e2c4'; c.fillRect(24, 22, 72, 76);
    c.fillStyle = '#8a5a3a'; rr(c, 18, 16, 84, 9, 4); c.fill(); rr(c, 18, 94, 84, 9, 4); c.fill();
    c.fillStyle = '#5a3a24'; for (const x of [14, 102]) { circ(c, x, 20, 4); c.fill(); circ(c, x, 98, 4); c.fill(); }
    c.strokeStyle = '#3a2a20'; c.lineWidth = 2.6; c.lineCap = 'round'; for (let k = 0; k < 4; k++) { const x = 82 - k * 14; c.beginPath(); c.moveTo(x, 34); c.lineTo(x, 64 + (k % 2) * 12); c.stroke(); }
    c.fillStyle = '#d9302a'; rr(c, 34, 72, 14, 14, 2); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1; c.strokeRect(37, 75, 8, 8);
  },
  // ── Múa mặt nạ ──
  mask(c) {
    shadow(c, 40);
    c.strokeStyle = '#c9402a'; c.lineWidth = 2; c.beginPath(); c.moveTo(22, 46); c.quadraticCurveTo(10, 70, 18, 96); c.moveTo(98, 46); c.quadraticCurveTo(110, 70, 102, 96); c.stroke();
    hhMask(c, 'yangban', 60, 58, 3.3);
  },
  maskdance(c) {
    shadow(c, 46);
    c.save(); c.translate(46, 112); c.rotate(-.15); c.scale(1.6, 1.6); drawChibi(c, LOOK.hhyang, 'down', .3); c.restore();
    c.save(); c.translate(94, 112); c.rotate(.12); c.scale(1.1, 1.1); drawChibi(c, LOOK.hhbune, 'left', .3); c.restore();
    c.strokeStyle = 'rgba(63,142,224,.7)'; c.lineWidth = 2.6; c.lineCap = 'round'; for (const r of [40, 50]) { c.beginPath(); c.arc(46, 70, r, -Math.PI * .95, -Math.PI * .7); c.stroke(); }
  },
  nobleman(c) {
    shadow(c, 40);
    c.save(); c.translate(60, 114); c.scale(1.75, 1.75); drawChibi(c, LOOK.hhnoble, 'down', .3); c.restore();
  },
  satire(c) {
    hhMask(c, 'yangban', 44, 66, 2.3);
    c.save(); c.translate(46, 22); c.rotate(-.35); c.fillStyle = '#2b2128'; ell(c, 0, 8, 26, 5); c.fill(); rr(c, -9, -10, 18, 18, 4); c.fill(); c.restore();
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 1.6; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(56, 34); c.quadraticCurveTo(60, 42, 54, 48); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#fff'; c.strokeStyle = '#ff9f43'; c.lineWidth = 2; rr(c, 74, 18, 40, 34, 12); c.fill(); c.stroke();
    c.fillStyle = '#ffd24a'; circ(c, 94, 35, 11); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 1.6; for (const k of [-1, 1]) { c.beginPath(); c.arc(94 + k * 4, 33, 2.4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    c.fillStyle = '#c9402a'; c.beginPath(); c.arc(94, 37, 5, 0, Math.PI); c.closePath(); c.fill();
  },
  audience(c) {
    c.fillStyle = '#c99a63'; rr(c, 14, 12, 92, 36, 6); c.fill(); c.fillStyle = '#ffe9b0'; ell(c, 60, 36, 30, 8); c.fill();
    c.save(); c.translate(60, 44); c.scale(.7, .7); drawChibi(c, LOOK.hhyang, 'down', .3); c.restore();
    const hs = ['#2b2128', '#3a2420', '#1f1a1d', '#5a3a2a', '#d6d1cc'], tops = ['#ff9ac1', '#3f8ee0', '#ffd24a', '#2bb35a', '#c9b3ff', '#ff9f43'];
    for (let row = 0; row < 2; row++) for (let k = 0; k < 5; k++) { const x = 18 + k * 21 + (row % 2) * 10, y = 72 + row * 22; c.fillStyle = tops[(k + row) % 6]; rr(c, x - 9, y + 7, 18, 16, 6); c.fill(); c.fillStyle = hs[(k + row * 2) % 5]; circ(c, x, y, 8); c.fill(); }
  },
  comical(c) {
    shadow(c, 34);
    c.fillStyle = '#ffd24a'; circ(c, 60, 60, 34); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 3; c.lineCap = 'round'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(60 + k * 20, 50); c.lineTo(60 + k * 11, 46); c.lineTo(60 + k * 20, 42); c.stroke(); }
    c.fillStyle = '#7a2a2a'; c.beginPath(); c.moveTo(38, 62); c.quadraticCurveTo(60, 98, 82, 62); c.closePath(); c.fill();
    c.fillStyle = '#ff7a8a'; ell(c, 60, 80, 10, 5); c.fill();
    c.fillStyle = '#7fc8f0'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(60 + k * 26, 54); c.quadraticCurveTo(60 + k * 36, 66, 60 + k * 30, 74); c.quadraticCurveTo(60 + k * 24, 66, 60 + k * 26, 54); c.fill(); }
  },
  rhythm(c) {
    shadow(c, 46);
    c.fillStyle = '#c9402a'; c.beginPath(); c.moveTo(24, 40); c.quadraticCurveTo(60, 56, 96, 40); c.lineTo(96, 80); c.quadraticCurveTo(60, 64, 24, 80); c.closePath(); c.fill();
    c.fillStyle = '#f3e2c4'; ell(c, 24, 60, 10, 24); c.fill(); ell(c, 96, 60, 10, 24); c.fill();
    c.strokeStyle = '#c9402a'; c.lineWidth = 2.4; ell(c, 24, 60, 10, 24); c.stroke(); ell(c, 96, 60, 10, 24); c.stroke();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 1.4; c.beginPath(); for (let k = 0; k <= 8; k++) { const x = 26 + k * 8.6, y = k % 2 ? 42 : 78; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(100, 18); c.lineTo(84, 44); c.stroke();
    c.fillStyle = '#ffd24a'; ell(c, 14, 22, 4, 3); c.fill(); c.fillRect(17, 8, 1.6, 14); ell(c, 34, 16, 4, 3); c.fill(); c.fillRect(37, 4, 1.6, 12); c.fillRect(17, 8, 21, 2);
  },
  intangible(c) {
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(42, 70); c.lineTo(30, 110); c.lineTo(46, 102); c.lineTo(54, 114); c.lineTo(60, 76); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(78, 70); c.lineTo(90, 110); c.lineTo(74, 102); c.lineTo(66, 114); c.lineTo(60, 76); c.closePath(); c.fill();
    c.fillStyle = '#e0a23a'; circ(c, 60, 52, 36); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 60, 52, 30); c.fill();
    c.strokeStyle = '#e0a23a'; c.lineWidth = 1.4; c.setLineDash([3, 3]); circ(c, 60, 52, 26); c.stroke(); c.setLineDash([]);
    hhMask(c, 'bune', 60, 52, 1.45);
  },
  excited(c) {
    shadow(c, 36);
    c.fillStyle = '#3f8ee0'; rr(c, 46, 54, 28, 30, 10); c.fill();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(48, 60); c.lineTo(30, 30); c.moveTo(72, 60); c.lineTo(92, 32); c.moveTo(52, 82); c.lineTo(40, 104); c.moveTo(68, 82); c.lineTo(82, 100); c.stroke();
    c.fillStyle = '#f3cbb0'; circ(c, 60, 40, 14); c.fill(); circ(c, 29, 27, 5); c.fill(); circ(c, 93, 29, 5); c.fill();
    c.fillStyle = '#2b2128'; c.beginPath(); c.arc(60, 37, 14.4, Math.PI, 0); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 1.8; for (const k of [-1, 1]) { c.beginPath(); c.arc(60 + k * 5, 42, 2.4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    c.fillStyle = '#c9402a'; c.beginPath(); c.arc(60, 46, 4, 0, Math.PI); c.closePath(); c.fill();
    star(c, 16, 60, 7, 3, '#ffd24a'); star(c, 104, 64, 6, 2.5, '#ff9ac1'); star(c, 100, 14, 5, 2, '#ffd24a');
  },
  // ── Khám Đông y ──
  herbclinic(c) {
    shadow(c, 50);
    c.fillStyle = '#b9b2a6'; c.fillRect(14, 92, 92, 10);
    c.fillStyle = '#f4efe4'; c.fillRect(22, 52, 76, 40); c.fillStyle = '#7a4b2e'; for (const x of [22, 58, 94]) c.fillRect(x - 2, 52, 5, 40);
    c.fillStyle = '#efe0c2'; c.fillRect(28, 60, 26, 32); c.fillRect(64, 60, 26, 32); c.strokeStyle = '#9a6a45'; c.lineWidth = 1; for (const x of [28, 64]) { c.strokeRect(x, 60, 26, 32); c.beginPath(); c.moveTo(x + 13, 60); c.lineTo(x + 13, 92); c.stroke(); }
    c.fillStyle = '#4a505c'; c.beginPath(); c.moveTo(4, 54); c.quadraticCurveTo(60, 62, 116, 54); c.lineTo(100, 30); c.quadraticCurveTo(60, 34, 20, 30); c.closePath(); c.fill();
    c.fillStyle = '#3a3f4a'; rr(c, 26, 24, 68, 8, 3); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 60, 14, 11); c.fill(); c.fillStyle = '#fff'; c.fillRect(57, 7, 6, 14); c.fillRect(53, 11, 14, 6);
  },
  herbmed(c) {
    shadow(c, 46);
    for (const [x, r] of [[30, -.15], [48, .05]]) { c.save(); c.translate(x, 60); c.rotate(r); c.fillStyle = 'rgba(240,240,240,.9)'; rr(c, -12, -26, 24, 44, 4); c.fill(); c.fillStyle = '#5a3020'; rr(c, -9, -14, 18, 29, 3); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-7, -12, 3, 24); c.restore(); }
    c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(60, 74); c.lineTo(108, 74); c.quadraticCurveTo(104, 100, 84, 102); c.quadraticCurveTo(64, 100, 60, 74); c.closePath(); c.fill();
    c.fillStyle = '#4a2a1a'; ell(c, 84, 75, 24, 5); c.fill();
    c.strokeStyle = 'rgba(200,190,180,.8)'; c.lineWidth = 2; c.lineCap = 'round'; for (const x of [76, 88]) { c.beginPath(); c.moveTo(x, 66); c.quadraticCurveTo(x - 6, 56, x, 48); c.quadraticCurveTo(x + 6, 40, x, 32); c.stroke(); }
  },
  acupuncture(c) {
    shadow(c, 48);
    c.fillStyle = '#3f8ee0'; rr(c, 4, 54, 30, 30, 10); c.fill();
    c.fillStyle = '#f3cbb0'; rr(c, 26, 58, 74, 22, 11); c.fill(); ell(c, 100, 69, 12, 13); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.4; for (const [x, a] of [[46, -.2], [62, .05], [78, .25], [92, -.1]]) { c.beginPath(); c.moveTo(x, 62); c.lineTo(x + Math.sin(a) * 30, 62 - Math.cos(a) * 30); c.stroke(); c.fillStyle = '#ffd24a'; circ(c, x + Math.sin(a) * 30, 62 - Math.cos(a) * 30, 2.4); c.fill(); }
    c.fillStyle = 'rgba(229,72,77,.35)'; for (const x of [46, 62, 78, 92]) { circ(c, x, 63, 3); c.fill(); }
  },
  constitution(c) {
    shadow(c, 36);
    c.fillStyle = '#c9ced6'; circ(c, 60, 24, 12); c.fill(); rr(c, 40, 38, 40, 46, 14); c.fill(); rr(c, 44, 78, 12, 28, 6); c.fill(); rr(c, 64, 78, 12, 28, 6); c.fill(); rr(c, 28, 42, 10, 34, 5); c.fill(); rr(c, 82, 42, 10, 34, 5); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(60, 58, 14, Math.PI * .5, Math.PI * 1.5); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(60, 58, 14, -Math.PI * .5, Math.PI * .5); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 60, 51, 7); c.fill(); c.fillStyle = '#3f8ee0'; circ(c, 60, 65, 7); c.fill();
    c.fillStyle = '#fff'; circ(c, 60, 51, 2); c.fill(); c.fillStyle = '#fff'; circ(c, 60, 65, 2); c.fill();
  },
  noenergy(c) {
    shadow(c, 40);
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 5; rr(c, 18, 40, 76, 40, 8); c.stroke(); c.fillStyle = '#5d6b7a'; rr(c, 96, 52, 8, 16, 3); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 25, 47, 14, 26, 3); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 70, 60, 13); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 1.8; c.lineCap = 'round'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(70 + k * 6.5, 57); c.lineTo(70 + k * 2.5, 58); c.stroke(); }
    c.beginPath(); c.arc(70, 69, 4, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.fillStyle = '#7fc8f0'; c.beginPath(); c.moveTo(84, 22); c.quadraticCurveTo(91, 34, 84, 38); c.quadraticCurveTo(77, 34, 84, 22); c.fill();
    c.strokeStyle = 'rgba(93,107,122,.6)'; c.lineWidth = 2; for (const x of [40, 54]) { c.beginPath(); c.moveTo(x, 90); c.quadraticCurveTo(x + 4, 98, x, 106); c.stroke(); }
  },
  pulse(c) {
    shadow(c, 48);
    c.fillStyle = '#efc39f'; rr(c, 6, 66, 96, 24, 12); c.fill(); c.fillStyle = '#e8b892'; c.fillRect(6, 82, 96, 4);
    c.fillStyle = '#3f8ee0'; rr(c, -6, 62, 26, 32, 10); c.fill();
    c.fillStyle = '#f6d3bb'; for (const [x, y] of [[56, 60], [68, 58], [80, 60]]) { rr(c, x - 5, y - 26, 10, 30, 5); c.fill(); } rr(c, 50, 22, 40, 16, 8); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 2.6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(14, 104); c.lineTo(40, 104); c.lineTo(48, 92); c.lineTo(56, 114); c.lineTo(64, 98); c.lineTo(70, 104); c.lineTo(106, 104); c.stroke();
  },
  immunity(c) {
    shadow(c, 38);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 14); c.lineTo(96, 26); c.quadraticCurveTo(96, 78, 60, 100); c.quadraticCurveTo(24, 78, 24, 26); c.closePath(); c.fill();
    c.fillStyle = '#5fd18a'; c.beginPath(); c.moveTo(60, 22); c.lineTo(88, 31); c.quadraticCurveTo(88, 74, 60, 91); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.fillRect(54, 38, 12, 36); c.fillRect(42, 50, 36, 12);
    for (const [x, y] of [[14, 30], [104, 76], [12, 84]]) { c.fillStyle = '#9b6bd6'; circ(c, x, y, 7); c.fill(); c.strokeStyle = '#9b6bd6'; c.lineWidth = 2; for (let a = 0; a < 6; a++) { c.beginPath(); c.moveTo(x + Math.cos(a) * 7, y + Math.sin(a) * 7); c.lineTo(x + Math.cos(a) * 11, y + Math.sin(a) * 11); c.stroke(); } }
  },
  brew(c) {
    shadow(c, 42);
    c.fillStyle = '#5d6b7a'; rr(c, 30, 86, 60, 18, 4); c.fill(); c.fillStyle = '#ff9f43'; for (const x of [44, 60, 76]) { c.beginPath(); c.moveTo(x - 5, 88); c.quadraticCurveTo(x, 76, x + 5, 88); c.closePath(); c.fill(); }
    c.fillStyle = '#9a5a3a'; c.beginPath(); c.moveTo(34, 50); c.quadraticCurveTo(28, 84, 44, 86); c.lineTo(76, 86); c.quadraticCurveTo(92, 84, 86, 50); c.closePath(); c.fill();
    c.fillStyle = '#7a4a2a'; ell(c, 60, 50, 26, 6); c.fill(); c.fillStyle = '#b8744a'; rr(c, 52, 40, 16, 8, 3); c.fill();
    c.strokeStyle = '#7a4a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(86, 58); c.quadraticCurveTo(104, 56, 102, 70); c.stroke();
    c.strokeStyle = 'rgba(200,190,180,.85)'; c.lineWidth = 2.4; c.lineCap = 'round'; for (const x of [50, 66]) { c.beginPath(); c.moveTo(x, 36); c.quadraticCurveTo(x - 7, 26, x, 18); c.quadraticCurveTo(x + 7, 10, x, 4); c.stroke(); }
  },
  tonic(c) {
    shadow(c, 46);
    c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(16, 62); c.lineTo(72, 62); c.quadraticCurveTo(68, 94, 44, 96); c.quadraticCurveTo(20, 94, 16, 62); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(20, 74, 48, 3);
    c.fillStyle = '#3a1f14'; ell(c, 44, 63, 28, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; ell(c, 36, 62, 8, 1.6); c.fill();
    c.fillStyle = '#e8cfa0'; c.beginPath(); c.moveTo(84, 30); c.quadraticCurveTo(96, 34, 92, 56); c.quadraticCurveTo(100, 76, 94, 96); c.lineTo(90, 96); c.quadraticCurveTo(92, 78, 86, 64); c.quadraticCurveTo(80, 78, 78, 94); c.lineTo(74, 94); c.quadraticCurveTo(76, 70, 84, 54); c.quadraticCurveTo(78, 40, 84, 30); c.fill();
    c.strokeStyle = 'rgba(160,120,70,.6)'; c.lineWidth = 1; for (const y of [42, 50, 58]) { c.beginPath(); c.moveTo(84, y); c.lineTo(92, y + 1); c.stroke(); }
    c.fillStyle = '#4f9a52'; for (const a of [-.8, 0, .8]) { c.save(); c.translate(86, 28); c.rotate(a); ell(c, 0, -10, 4, 9); c.fill(); c.restore(); } c.fillStyle = '#e5484d'; circ(c, 86, 18, 3); c.fill();
    star(c, 104, 22, 6, 2.5, '#ffd24a');
  }
});

Object.assign(ART, {
  talMuseum(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 4, 4, 150, 12); c.fill();
    c.fillStyle = '#b9b2a6'; rr(c, -132, -16, 264, 16, 3); c.fill();
    c.strokeStyle = 'rgba(90,80,70,.35)'; c.lineWidth = 1; for (let x = -118; x < 132; x += 22) { c.beginPath(); c.moveTo(x, -16); c.lineTo(x, 0); c.stroke(); }
    c.fillStyle = '#efe6d2'; c.fillRect(-122, -124, 244, 108);
    const bays = [-88, -30, 28, 87], kinds = ['yangban', 'bune', null, 'world'];
    for (let i = 0; i < 4; i++) {
      const x = bays[i];
      if (kinds[i]) {
        c.fillStyle = '#5a3a24'; c.fillRect(x - 22, -96, 44, 60); c.fillStyle = '#fff4d8'; c.fillRect(x - 19, -93, 38, 54);
        c.fillStyle = 'rgba(255,214,140,.35)'; ell(c, x, -64, 16, 20); c.fill();
        hhMask(c, kinds[i], x, -68, 1.15);
        c.fillStyle = '#b8845a'; c.fillRect(x - 19, -44, 38, 5);
      } else {
        c.fillStyle = '#8a5a3a'; c.fillRect(x - 20, -94, 40, 78); c.fillStyle = '#ffe2a0'; c.fillRect(x - 16, -90, 14, 56); c.fillRect(x + 2, -90, 14, 56);
        c.fillStyle = '#5a3a24'; c.fillRect(x - 1, -94, 2, 78);
      }
    }
    c.fillStyle = '#7a4b2e'; for (const x of [-122, -62, -2, 58, 116]) c.fillRect(x, -124, 6, 108);
    c.fillRect(-126, -126, 252, 7);
    koSign(c, 0, -108, 176, 22, '#3a2a20', '#ffe9b0', '하회세계탈박물관', 15);
    const ey = -126;
    c.fillStyle = '#4a505c'; c.beginPath(); c.moveTo(-160, ey - 4); c.quadraticCurveTo(0, ey + 8, 160, ey - 4); c.lineTo(128, ey - 46); c.quadraticCurveTo(0, ey - 42, -128, ey - 46); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1.4; for (let x = -150; x <= 150; x += 10) { c.beginPath(); c.moveTo(x, ey + 2 - 6 * (x / 160) ** 2); c.lineTo(x * .82, ey - 43); c.stroke(); }
    c.fillStyle = '#e9e4da'; for (let x = -154; x <= 154; x += 10) { circ(c, x, ey + 1 - 6 * (x / 160) ** 2, 2); c.fill(); }
    c.fillStyle = '#3a3f4a'; rr(c, -112, ey - 54, 224, 10, 4); c.fill(); c.fillStyle = '#4a505c'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 112, ey - 54); c.lineTo(s * 124, ey - 62); c.lineTo(s * 118, ey - 44); c.closePath(); c.fill(); }
  },
  hhChoga(c) {
    const w = 230, wh = 60, top = -12 - wh;
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 6, 4, w / 2 + 20, 12); c.fill();
    c.fillStyle = '#a89f92'; rr(c, -w / 2, -12, w, 12, 3); c.fill();
    c.fillStyle = '#c9a272'; c.fillRect(-w / 2 + 8, top, w - 16, wh);
    const r = rng(77); c.fillStyle = 'rgba(120,80,40,.25)'; for (let i = 0; i < 70; i++) c.fillRect(-w / 2 + 10 + r() * (w - 22), top + r() * wh, 3, 1);
    c.fillStyle = '#9a7a5a'; rr(c, -w / 2 - 6, top - 34, 14, 40, 3); c.fill(); c.fillStyle = '#6b5a48'; c.fillRect(-w / 2 - 8, top - 36, 18, 5);
    c.fillStyle = '#f4ead2'; c.fillRect(-34, top + 6, 68, wh - 6); c.strokeStyle = '#8a5a3a'; c.lineWidth = 1.2; c.strokeRect(-34, top + 6, 68, wh - 6);
    for (let x = -34 + 17; x < 34; x += 17) { c.beginPath(); c.moveTo(x, top + 6); c.lineTo(x, -12); c.stroke(); }
    for (let y = top + 16; y < -12; y += 10) { c.beginPath(); c.moveTo(-34, y); c.lineTo(34, y); c.stroke(); }
    c.fillStyle = '#f2e6c9'; c.fillRect(54, top + 12, 28, 22); c.strokeRect(54, top + 12, 28, 22); c.beginPath(); c.moveTo(68, top + 12); c.lineTo(68, top + 34); c.stroke();
    c.fillStyle = '#6b4a2e'; for (const x of [-w / 2 + 8, -42, 36, w / 2 - 14]) c.fillRect(x, top, 6, wh);
    c.fillStyle = '#b8845a'; rr(c, -64, -16, 128, 6, 2); c.fill();
    // chuỗi ớt đỏ phơi trên tường
    for (const sx of [-92, -78, -64]) { c.strokeStyle = '#7a5a3a'; c.lineWidth = .8; c.beginPath(); c.moveTo(sx, top + 2); c.lineTo(sx, top + 44); c.stroke(); for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? '#c9302a' : '#e5484d'; ell(c, sx + (k % 2 ? 1.6 : -1.6), top + 6 + k * 6, 2, 3.4); c.fill(); } }
    // mái tranh vàng có lưới thừng, quả bầu trên mái
    c.fillStyle = '#d8b46a'; c.beginPath(); c.moveTo(-w / 2 - 16, top + 6); c.quadraticCurveTo(-w / 2 - 10, top - 62, 0, top - 70); c.quadraticCurveTo(w / 2 + 10, top - 62, w / 2 + 16, top + 6); c.quadraticCurveTo(0, top + 14, -w / 2 - 16, top + 6); c.fill();
    c.fillStyle = '#c29a52'; c.beginPath(); c.moveTo(-w / 2 - 16, top + 6); c.quadraticCurveTo(0, top + 14, w / 2 + 16, top + 6); c.lineTo(w / 2 + 12, top - 4); c.quadraticCurveTo(0, top + 4, -w / 2 - 12, top - 4); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.moveTo(-w / 2 - 16, top + 6); c.quadraticCurveTo(-w / 2 - 10, top - 62, 0, top - 70); c.quadraticCurveTo(w / 2 + 10, top - 62, w / 2 + 16, top + 6); c.closePath(); c.clip();
    c.strokeStyle = 'rgba(120,85,40,.5)'; c.lineWidth = 2; for (let k = -6; k <= 6; k++) { c.beginPath(); c.moveTo(k * (w / 12), top + 10); c.quadraticCurveTo(k * (w / 18), top - 40, 0, top - 72); c.stroke(); }
    for (let k = 1; k <= 4; k++) { c.beginPath(); c.moveTo(-w / 2 - 16, top + 6 - k * 15); c.quadraticCurveTo(0, top - k * 15 + 8 + k * 3, w / 2 + 16, top + 6 - k * 15); c.stroke(); }
    c.fillStyle = 'rgba(255,240,200,.25)'; ell(c, -w * .18, top - 48, w * .2, 10); c.fill();
    c.restore();
    c.strokeStyle = '#4f8a3f'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-60, top - 44); c.quadraticCurveTo(-20, top - 64, 20, top - 56); c.quadraticCurveTo(50, top - 50, 70, top - 30); c.stroke();
    for (const [x, y, rr2] of [[-40, top - 52, 9], [24, top - 58, 11], [62, top - 36, 8]]) { c.fillStyle = '#f4efe0'; circ(c, x, y, rr2); c.fill(); c.fillStyle = 'rgba(200,190,160,.6)'; ell(c, x + rr2 * .3, y + rr2 * .3, rr2 * .6, rr2 * .45); c.fill(); c.fillStyle = '#5f9e4b'; ell(c, x - rr2 - 2, y - 2, 5, 3); c.fill(); }
  },
  talStage(c) {
    c.fillStyle = 'rgba(90,60,30,.18)'; ell(c, 0, -4, 112, 30); c.fill();
    c.fillStyle = '#d9c08a'; ell(c, 0, -8, 104, 26); c.fill();
    c.strokeStyle = 'rgba(140,100,50,.35)'; c.lineWidth = 1; for (let x = -96; x <= 96; x += 8) { const h = Math.sqrt(Math.max(0, 1 - (x / 104) ** 2)) * 26; c.beginPath(); c.moveTo(x, -8 - h + 2); c.lineTo(x, -8 + h - 2); c.stroke(); }
    c.fillStyle = '#7a5236'; c.fillRect(-100, -98, 4, 66); c.fillRect(96, -98, 4, 66);
    c.fillStyle = '#f4efe4'; c.fillRect(-96, -94, 192, 28);
    c.fillStyle = '#2b2128'; c.font = `16px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('탈춤 공연장', 0, -80);
    const ob = ['#3f8ee0', '#e5484d', '#ffd24a', '#f4efe4', '#2b2128'];
    for (let i = 0; i < 16; i++) { c.fillStyle = ob[i % 5]; c.fillRect(-96 + i * 12, -66, 12, 8); }
    for (const s of [-1, 1]) { c.fillStyle = ob[s > 0 ? 1 : 0]; c.beginPath(); c.moveTo(s * 98, -98); c.lineTo(s * 98 + s * 16, -92); c.lineTo(s * 98, -86); c.closePath(); c.fill(); }
    c.fillStyle = '#5a3a24'; c.fillRect(70, -26, 3, 24); c.fillRect(92, -26, 3, 24);
    c.fillStyle = '#c9402a'; rr(c, 66, -46, 32, 24, 7); c.fill(); c.fillStyle = '#f3e2c4'; ell(c, 66, -34, 4.4, 12); c.fill(); ell(c, 98, -34, 4.4, 12); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(66, -38, 32, 2); c.fillRect(66, -32, 32, 2);
    c.fillStyle = '#8a5a3a'; c.save(); c.translate(102, -50); c.rotate(.5); c.fillRect(-1, -12, 2.4, 16); c.restore();
  },
  sacredTree(c) {
    const r = rng(600);
    c.fillStyle = 'rgba(30,40,30,.22)'; ell(c, 8, 4, 100, 26); c.fill();
    for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI; ell(c, Math.cos(a) * 62, -4 + Math.sin(a) * 12, 7, 5); fillWith(c, ['#a8a39a', '#b8b2a8', '#9c968c'][i % 3]); }
    c.fillStyle = '#6e5440'; c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(-18, -50, -52, -112); c.lineTo(-36, -118); c.quadraticCurveTo(-6, -80, 0, -128); c.lineTo(12, -126); c.quadraticCurveTo(10, -80, 42, -114); c.lineTo(52, -106); c.quadraticCurveTo(20, -50, 30, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,25,15,.35)'; c.lineWidth = 1.5; for (const x of [-16, -4, 10, 20]) { c.beginPath(); c.moveTo(x, -4); c.quadraticCurveTo(x * .6, -40, x * 1.1, -70); c.stroke(); }
    const gs = ['#b8892e', '#d9a23a', '#ecbd4a', '#a8ae4a'];
    for (let l = 0; l < 4; l++) for (let i = 0; i < 11; i++) { const a = r() * TAU, d = r() * (62 - l * 11); circ(c, Math.cos(a) * d * 1.15, -132 + Math.sin(a) * d * .55 - l * 5, 30 - l * 4 + r() * 6); fillWith(c, gs[l]); }
    c.fillStyle = '#f6d36a'; for (let i = 0; i < 26; i++) { circ(c, (r() - .5) * 160, -132 + (r() - .5) * 70, 2); c.fill(); }
    for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; ell(c, Math.cos(a) * 62, -4 + Math.sin(a) * 12, 7, 5); fillWith(c, ['#a8a39a', '#b8b2a8', '#9c968c'][i % 3]); }
  },
  jangseung(c) {
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 3, 46, 7); c.fill();
    const pole = (x, h, cap, cheek) => {
      c.fillStyle = '#8a6a4a'; rr(c, x - 9, -h, 18, h, 6); c.fill();
      c.fillStyle = 'rgba(60,40,25,.3)'; c.fillRect(x + 4, -h + 10, 3, h - 12);
      c.strokeStyle = 'rgba(60,40,25,.3)'; c.lineWidth = 1; for (let y = -h + 40; y < -6; y += 9) { c.beginPath(); c.moveTo(x - 7, y); c.quadraticCurveTo(x, y + 2, x + 7, y); c.stroke(); }
      c.fillStyle = cap; ell(c, x, -h + 2, 13, 4); c.fill(); rr(c, x - 7, -h - 12, 14, 14, 4); c.fill();
      c.fillStyle = '#fff'; circ(c, x - 4.2, -h + 14, 3.2); c.fill(); circ(c, x + 4.2, -h + 14, 3.2); c.fill();
      c.fillStyle = '#2b2128'; circ(c, x - 4.2, -h + 14.5, 1.6); c.fill(); circ(c, x + 4.2, -h + 14.5, 1.6); c.fill();
      c.strokeStyle = '#2b2128'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 8, -h + 9); c.lineTo(x - 2, -h + 11); c.moveTo(x + 8, -h + 9); c.lineTo(x + 2, -h + 11); c.stroke();
      c.fillStyle = '#c9402a'; ell(c, x, -h + 20, 2.6, 3); c.fill();
      c.fillStyle = cheek; circ(c, x - 6, -h + 21, 1.8); c.fill(); circ(c, x + 6, -h + 21, 1.8); c.fill();
      c.fillStyle = '#2b2128'; rr(c, x - 5.5, -h + 25, 11, 4.4, 2); c.fill(); c.fillStyle = '#fff'; c.fillRect(x - 4, -h + 25, 2, 2); c.fillRect(x + 2, -h + 25, 2, 2);
    };
    pole(-20, 110, '#2b2128', 'rgba(229,72,77,.5)');
    pole(22, 98, '#5a6a3a', 'rgba(229,72,77,.7)');
  },
  mudWall(c) {
    const L = 240, h = 34;
    c.fillStyle = 'rgba(40,30,20,.16)'; c.fillRect(-L / 2, -2, L, 6);
    c.fillStyle = '#c4a173'; c.fillRect(-L / 2, -h, L, h);
    const r = rng(240); for (let i = 0; i < 26; i++) { ell(c, -L / 2 + 8 + r() * (L - 16), -6 - r() * (h - 12), 5 + r() * 3, 3.4 + r() * 1.6); fillWith(c, ['#9c968c', '#b0a99c', '#8c857a'][i % 3]); }
    c.fillStyle = 'rgba(255,240,210,.18)'; c.fillRect(-L / 2, -h, L, 4);
    c.fillStyle = '#4a505c'; c.beginPath(); c.moveTo(-L / 2 - 8, -h + 2); c.lineTo(L / 2 + 8, -h + 2); c.lineTo(L / 2 - 2, -h - 10); c.lineTo(-L / 2 + 2, -h - 10); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 1; for (let x = -L / 2; x <= L / 2; x += 9) { c.beginPath(); c.moveTo(x, -h + 1); c.lineTo(x, -h - 9); c.stroke(); }
    c.fillStyle = '#e9e4da'; for (let x = -L / 2 - 4; x <= L / 2 + 4; x += 9) { circ(c, x, -h + 1, 1.8); c.fill(); }
  },
  songpyeonTable(c) {
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 40, 7); c.fill();
    c.fillStyle = '#7a4a2a'; for (const x of [-24, 24]) c.fillRect(x - 2, -14, 4, 14);
    c.fillStyle = '#9a6a3a'; ell(c, 0, -16, 34, 9); c.fill(); c.fillStyle = '#b07a4a'; ell(c, 0, -17.5, 32, 7.6); c.fill();
    c.fillStyle = '#e8ddc8'; ell(c, -14, -21, 11, 4.5); c.fill(); c.fillStyle = '#f6f0e4'; ell(c, -14, -23, 8, 3); c.fill();
    c.fillStyle = '#f7b6c8'; circ(c, -18, -24, 2.6); c.fill(); c.fillStyle = '#bfe0a8'; circ(c, -11, -24, 2.6); c.fill();
    c.fillStyle = '#e1d2b6'; ell(c, 14, -20, 12, 4.6); c.fill();
    c.strokeStyle = '#4f9a52'; c.lineWidth = .8; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(5 + k * 3.4, -18); c.lineTo(7 + k * 3.4, -22); c.stroke(); }
    for (const [x, col] of [[8, '#f7b6c8'], [14, '#f4efe4'], [20, '#bfe0a8'], [11, '#f4efe4'], [17, '#f7b6c8']]) { c.fillStyle = col; c.beginPath(); c.arc(x, x % 2 ? -24 : -21, 3, Math.PI, 0); c.closePath(); c.fill(); }
  },
  ricePatch(c) {
    const r = rng(150);
    c.fillStyle = 'rgba(90,60,20,.18)'; ell(c, 0, 2, 76, 8); c.fill();
    for (let row = 2; row >= 0; row--) for (let i = 0; i < 18; i++) {
      const x = -70 + i * 8.2 + (row % 2) * 4 + (r() - .5) * 2, y = -row * 6, h = 26 + r() * 6;
      c.strokeStyle = row === 2 ? '#b8922e' : '#c9a23a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 1, y - h * .6, x + 4, y - h); c.stroke();
      c.fillStyle = ['#e8b84a', '#f0c85a', '#d9a63a'][(i + row) % 3]; ell(c, x + 5.5, y - h + 3, 2.4, 5); c.fill();
    }
  },
  hhStack(c) {
    c.fillStyle = 'rgba(90,60,20,.2)'; ell(c, 0, 2, 28, 6); c.fill();
    for (let k = 0; k < 4; k++) {
      const w = 26 - k * 5, y = -k * 11;
      c.fillStyle = ['#c9a23a', '#d6b04a', '#e0bd5a', '#e8c86a'][k]; c.beginPath(); c.moveTo(-w, y); c.lineTo(w, y); c.lineTo(w - 4, y - 13); c.lineTo(-w + 4, y - 13); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(140,100,30,.45)'; c.lineWidth = 1; for (let x = -w + 4; x < w - 2; x += 5) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 1.6, y - 12); c.stroke(); }
    }
    c.fillStyle = '#b8922e'; c.beginPath(); c.moveTo(-12, -44); c.lineTo(12, -44); c.lineTo(0, -60); c.closePath(); c.fill();
  },
  ferryDock(c) {
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-16, 8, 36, 72);
    c.fillStyle = '#a8784a'; c.fillRect(-20, -4, 40, 80);
    c.strokeStyle = 'rgba(90,60,40,.45)'; c.lineWidth = 1; for (let y = 2; y < 76; y += 8) { c.beginPath(); c.moveTo(-20, y); c.lineTo(20, y); c.stroke(); }
    c.fillStyle = '#6b4a2e'; for (const y of [14, 44, 70]) { c.fillRect(-24, y, 6, 14); c.fillRect(18, y, 6, 14); }
    c.fillStyle = '#5a3a24'; rr(c, 22, 52, 7, 26, 2); c.fill(); c.fillStyle = '#7a5236'; ell(c, 25.5, 52, 4.4, 2); c.fill();
    c.strokeStyle = '#d9c7a2'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(26, 60); c.quadraticCurveTo(34, 70, 44, 66); c.stroke();
  },
  mapleTree(c) {
    const r = rng(321);
    c.fillStyle = 'rgba(30,40,30,.2)'; ell(c, 4, 2, 40, 11); c.fill();
    c.fillStyle = '#5e4636'; c.beginPath(); c.moveTo(-5, 0); c.quadraticCurveTo(-7, -40, -20, -66); c.lineTo(-14, -70); c.quadraticCurveTo(-2, -54, 0, -78); c.lineTo(6, -76); c.quadraticCurveTo(4, -50, 18, -66); c.lineTo(22, -60); c.quadraticCurveTo(6, -40, 6, 0); c.closePath(); c.fill();
    const gs = ['#b8402a', '#d9532e', '#ec7a3a', '#f4a04a'];
    for (let l = 0; l < 4; l++) for (let i = 0; i < 8; i++) { const a = r() * TAU, d = r() * (34 - l * 6); circ(c, Math.cos(a) * d * 1.2, -80 + Math.sin(a) * d * .75 - l * 4, 20 - l * 3 + r() * 5); fillWith(c, gs[l]); }
    c.fillStyle = '#d9532e'; for (let i = 0; i < 8; i++) { ell(c, (r() - .5) * 70, (r() - .5) * 14, 2.4, 1.4); c.fill(); }
  },
  herbRack(c) {
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 42, 7); c.fill();
    c.fillStyle = '#7a5236'; c.fillRect(-36, -26, 4, 26); c.fillRect(32, -26, 4, 26); c.fillRect(-38, -28, 76, 4);
    for (const [x, col] of [[-18, ['#8a4a2a', '#c9402a']], [18, ['#e8cfa0', '#6a8a3a']]]) {
      c.fillStyle = '#c9a868'; ell(c, x, -32, 18, 6); c.fill(); c.strokeStyle = 'rgba(120,90,40,.5)'; c.lineWidth = 1; ell(c, x, -32, 14, 4.4); c.stroke();
      const r = rng(x + 99); for (let i = 0; i < 14; i++) { c.fillStyle = col[i % 2]; ell(c, x + (r() - .5) * 24, -33 + (r() - .5) * 6, 2.2, 1.4); c.fill(); }
    }
    c.fillStyle = '#9a5a3a'; c.beginPath(); c.moveTo(44, -16); c.quadraticCurveTo(40, 0, 50, 0); c.lineTo(58, 0); c.quadraticCurveTo(68, 0, 64, -16); c.closePath(); c.fill(); c.fillStyle = '#7a4a2a'; ell(c, 54, -16, 10, 3); c.fill();
  }
});

// chuồn chuồn ớt: bay lượn là là trên ruộng lúa, cánh vỗ nhanh
Object.assign(ART, {
  jamjari(c, t, moving) {
    const h = 26 + Math.sin(t * 2.4) * 4, fl = Math.sin(t * 40);
    c.fillStyle = 'rgba(40,30,20,.15)'; ell(c, 0, 1, 7, 2); c.fill();
    c.save(); c.translate(0, -h); c.rotate(moving ? .1 : Math.sin(t) * .05);
    c.fillStyle = 'rgba(220,235,255,.55)'; c.strokeStyle = 'rgba(120,140,170,.5)'; c.lineWidth = .5;
    for (const [x, a] of [[-1, -1], [-1, 1], [3, -1], [3, 1]]) { c.beginPath(); c.ellipse(x, a * (5 + fl * 1.5), 2.6, 7 + fl * 1.2, a * .3, 0, TAU); c.fill(); c.stroke(); }
    c.fillStyle = '#d9302a'; rr(c, -12, -1.3, 16, 2.6, 1.3); c.fill();
    c.fillStyle = '#c0281f'; ell(c, 4.5, 0, 3, 2.4); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 8, 0, 2.2); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 9, -.8, .9); c.fill(); circ(c, 9, .8, .9); c.fill();
    c.restore();
  }
});
