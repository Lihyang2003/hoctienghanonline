// Hình vẽ cho Vùng 25 (Gwanghwamun mùa tuyết): phóng viên Dohun cầm micro, chị Jimin nhân viên phòng tiếp dân ôm tập hồ sơ, chú Sangwoo hướng dẫn viên cầm cờ dẫn đoàn, cô Eunsook ôm viên than tổ ong, chú Taesik đóng vai lính gác cổng cung đội nón lông, cầm giáo;
// tòa soạn có bảng tin chạy chữ, sạp báo, phòng tiếp dân với máy cấp giấy tờ tự động, tường cung, cổng Gwanghwamun, mái điện Geunjeongjeon sau tường, tượng haechi, xe bánh cá, xe hạt dẻ nướng, điểm sẻ chia than tổ ong,
// tượng vua Sejong, tượng đô đốc Yi Sun-sin với mô hình thuyền rùa, cổng đèn lễ hội ánh sáng, người tuyết, chim chào mào
Object.assign(LOOK, {
  deskjin: { skin: '#f1cdb3', hair: '#231c1c', style: 'short', top: '#2f3a55', bot: '#3a4250', puffer: true, muffler: '#e5484d', mic: true, lanyard: '#ffd24a' },
  minwonyu: { skin: '#f8d5bd', hair: '#3a2420', style: 'long', top: '#5a6fa0', bot: '#2f3a55', shirt: true, lanyard: '#3f8ee0', folder: '#ffd24a', glasses: true },
  palacehan: { skin: '#ecc3a3', hair: '#5a5a5a', style: 'short', top: '#7a3a2a', bot: '#3a3028', puffer: true, muffler: '#d6a650', flag: '#e5484d', mustache: true },
  shareoh: { skin: '#f1cdb3', hair: '#2b2020', style: 'bun', top: '#e5484d', bot: '#3a3a40', puffer: true, beanie: '#ffffff', briquette: true },
  sumunjang: { skin: '#e8b996', hair: '#1f1a1d', style: 'short', top: '#d9483b', bot: '#3a5fa0', hanbok: true, jeonrip: '#1f1a1d', spear: true, mustache: true, iconS: 1.75 },
  ghc1: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#ff9ac1', bot: '#3f8ee0', hanbok: true, selfie: true },
  ghc2: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#2bb35a', bot: '#f4efe4', hanbok: true },
  ghc3: { skin: '#e8b996', hair: '#231c1c', style: 'short', top: '#3a4250', bot: '#2f3a55', puffer: true, muffler: '#8a96a3', newspaper: true },
  ghc4: { skin: '#f9d8c2', hair: '#2b2020', style: 'pony', top: '#e5484d', bot: '#3a4250', kid: true, puffer: true, beanie: '#ffd24a', bungeoBag: true },
  ghc5: { skin: '#e2b08c', hair: '#dcd6ce', style: 'short', top: '#8a5a3a', bot: '#3a3a40', puffer: true, muffler: '#3f6fb0', cane: true },
  ghc6: { skin: '#f6d3bb', hair: '#4a2e24', style: 'curly', top: '#f4efe4', bot: '#6b5a48', puffer: true, muffler: '#ff9ac1' },
  ghc7: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#e5484d', bot: '#3a4250', puffer: true, beanie: '#3a4250', briquette: true },
  ghv1: { skin: '#f1cdb3', hair: '#2b2020', style: 'bun', top: '#e5484d', bot: '#3a4250', puffer: true, beanie: '#ffffff' },
  ghv2: { skin: '#e2b08c', hair: '#1f1a1d', style: 'short', top: '#ff8a1f', bot: '#3a3a40', puffer: true, beanie: '#3a4250' },
  ghv3: { skin: '#f8d5bd', hair: '#4a2e24', style: 'pony', top: '#e5484d', bot: '#2f3a55', puffer: true, beanie: '#ffd24a' },
  ghg1: { skin: '#e8b996', hair: '#1f1a1d', style: 'short', top: '#3a5fa0', bot: '#d9483b', hanbok: true, jeonrip: '#1f1a1d', spear: true },
  ghg2: { skin: '#e2b08c', hair: '#1f1a1d', style: 'short', top: '#2b8a5a', bot: '#ffd24a', hanbok: true, jeonrip: '#1f1a1d', spear: true }
});

// thêm đồ: nón lông lính gác, ngọn giáo, viên than tổ ong, tờ báo, túi bánh cá
const _chibiBaseGH = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBaseGH(c, L, dir, t, walk);
  if (!(L.jeonrip || L.spear || L.briquette || L.newspaper || L.bungeoBag)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.spear) {
    const x = back ? -10 : (side ? 6 : 11), y = by - 15;
    c.strokeStyle = '#6b4226'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x, y + 14); c.lineTo(x, y - 46); c.stroke();
    c.fillStyle = '#c9d2dc'; c.beginPath(); c.moveTo(x, y - 58); c.lineTo(x + 2.6, y - 46); c.lineTo(x - 2.6, y - 46); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; ell(c, x, y - 44, 3.4, 2.2); c.fill();
    for (const d of [-2, 0, 2]) { c.fillRect(x + d - .6, y - 44, 1.2, 6 + Math.abs(d)); }
    if (!back) { c.fillStyle = L.skin; circ(c, x, y, 2.3); c.fill(); }
  }
  if (L.jeonrip) {
    const sx = side ? 1 : 0;
    c.fillStyle = L.jeonrip; ell(c, sx, hy - 9, side ? 17 : 19, 4.4); c.fill();
    c.beginPath(); c.arc(sx, hy - 10, 9, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; ell(c, sx - 7, hy - 10, 6, 1.2); c.fill();
    c.fillStyle = '#e5484d'; ell(c, sx, hy - 20, 4.6, 2.6); c.fill();
    for (const d of [-3, -1, 1, 3]) c.fillRect(sx + d - .5, hy - 20, 1, 5);
    c.fillStyle = '#ffd24a'; circ(c, sx, hy - 21, 1.4); c.fill();
    c.strokeStyle = '#3f6fb0'; c.lineWidth = 1.8; c.lineCap = 'round'; c.beginPath(); c.moveTo(sx + 4, hy - 17); c.quadraticCurveTo(sx + 13, hy - 26, sx + 10, hy - 34); c.stroke();
    c.strokeStyle = '#2bb38a'; c.lineWidth = 1; c.beginPath(); c.moveTo(sx + 8, hy - 24); c.lineTo(sx + 13, hy - 28); c.moveTo(sx + 9, hy - 29); c.lineTo(sx + 14, hy - 32); c.stroke();
  }
  if (L.briquette && !back) {
    const x = side ? 3 : 0, y = by - 19;
    c.fillStyle = '#2b2b30'; rr(c, x - 6, y - 5, 12, 10, 2); c.fill();
    c.fillStyle = '#3a3a42'; ell(c, x, y - 5, 6, 2.2); c.fill();
    c.fillStyle = '#18181c'; for (const [dx, dy] of [[-2.6, -.4], [0, -.9], [2.6, -.4], [-1.3, .6], [1.3, .6]]) { circ(c, x + dx, y - 5 + dy, .6); c.fill(); }
    c.fillStyle = L.skin; circ(c, x - 7, y + 1, 2.2); c.fill(); circ(c, x + 7, y + 1, 2.2); c.fill();
  }
  if (L.newspaper && !back) {
    const x = side ? 4 : 9, y = by - 17;
    c.save(); c.translate(x, y); c.rotate(-.3);
    c.fillStyle = '#f4f1ea'; c.fillRect(-2, -10, 6, 14); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 4; k++) c.fillRect(-1, -8 + k * 3, 4, 1);
    c.fillStyle = '#e5484d'; c.fillRect(-2, -10, 6, 2);
    c.restore(); c.fillStyle = L.skin; circ(c, x, y, 2.2); c.fill();
  }
  if (L.bungeoBag && !back) {
    const x = side ? 4 : 9, y = by - 14;
    c.fillStyle = '#e0c49a'; c.beginPath(); c.moveTo(x - 4, y - 2); c.lineTo(x + 4, y - 2); c.lineTo(x + 5, y + 8); c.lineTo(x - 5, y + 8); c.closePath(); c.fill();
    c.fillStyle = '#d9963a'; ell(c, x, y - 2, 3.6, 2); c.fill(); c.beginPath(); c.moveTo(x + 3, y - 2); c.lineTo(x + 6, y - 4); c.lineTo(x + 6, y); c.closePath(); c.fill();
    c.fillStyle = L.skin; circ(c, x, y - 3, 2); c.fill();
  }
  c.restore();
};

// ───── hàm vẽ dùng chung ─────
// đống tuyết nhỏ
function ghSnowPile(c, x, y, w) {
  c.fillStyle = '#ffffff'; ell(c, x, y, w, w * .32); c.fill(); ell(c, x - w * .4, y - w * .14, w * .5, w * .26); c.fill();
  c.fillStyle = 'rgba(160,180,200,.35)'; ell(c, x + w * .2, y + w * .1, w * .6, w * .14); c.fill();
}
// lớp tuyết phủ trên mái, ôm theo đường mái
function ghRoofSnow(c, x, y, w, h) {
  c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.moveTo(x - w / 2 + 14, y - h + 6);
  c.quadraticCurveTo(x, y - h - 2, x + w / 2 - 14, y - h + 6); c.lineTo(x + w / 2 - 24, y - h * .45);
  for (let k = 6; k >= 0; k--) { const xx = x - w / 2 + 24 + (w - 48) * k / 6; c.quadraticCurveTo(xx + (w - 48) / 12, y - h * .3, xx, y - h * .45); }
  c.closePath(); c.fill();
}
// người nhỏ đơn giản (dùng cho dây chuyền chuyền than)
function ghMini(c, x, y, s, shirt, hat) {
  dgPerson(c, x, y - 26 * s, s, shirt, '#2b2020');
  if (hat) { c.fillStyle = hat; c.beginPath(); c.arc(x, y - 36 * s, 9.6 * s, Math.PI, 0); c.fill(); }
}
// viên than tổ ong nhìn nghiêng
function ghBriq(c, x, y, s) {
  c.fillStyle = '#2b2b30'; rr(c, x - 7 * s, y - 12 * s, 14 * s, 12 * s, 2 * s); c.fill();
  c.fillStyle = '#44444c'; ell(c, x, y - 12 * s, 7 * s, 2.6 * s); c.fill();
  c.fillStyle = '#18181c'; for (const d of [-3, 0, 3]) { circ(c, x + d * s, y - 12 * s, .8 * s); c.fill(); }
}

// ───── cảnh động ─────
// bảng tin chạy trên tòa soạn: vạch chữ trừu tượng trôi sang trái
function ghTicker(c, x, y, t) {
  c.save(); c.beginPath(); c.rect(x - 96, y - 7, 192, 14); c.clip();
  c.fillStyle = '#10161f'; c.fillRect(x - 96, y - 7, 192, 14);
  const off = (t * 40) % 60;
  for (let k = -1; k < 5; k++) {
    const xx = x - 96 + k * 60 - off;
    c.fillStyle = k % 2 ? '#ffd24a' : '#7ae0ff'; c.fillRect(xx + 4, y - 3, 24, 6);
    c.fillStyle = '#e5484d'; circ(c, xx + 36, y, 2.6); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(xx + 42, y - 2, 12, 4);
  }
  c.restore();
}
// cờ hội lễ đổi gác bay trong gió
function ghBanner(c, x, y, t, col) {
  c.strokeStyle = '#6b4226'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 92); c.stroke();
  c.fillStyle = '#d6a650'; circ(c, x, y - 94, 3); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(x, y - 88);
  for (let k = 0; k <= 6; k++) c.lineTo(x + k * 6, y - 88 + Math.sin(t * 3 + k * .8) * 2.4);
  for (let k = 6; k >= 0; k--) c.lineTo(x + k * 6, y - 56 + Math.sin(t * 3 + k * .8) * 2.4 + k * .6);
  c.closePath(); c.fill();
  c.fillStyle = shade(col, -.25); for (let k = 0; k < 6; k++) { const xx = x + 3 + k * 6, yy = y - 56 + Math.sin(t * 3 + k * .8) * 2.4 + k * .6; c.beginPath(); c.moveTo(xx - 3, yy); c.lineTo(xx, yy + 5); c.lineTo(xx + 3, yy); c.closePath(); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, x + 18, y - 72 + Math.sin(t * 3 + 2.4) * 2.4, 5); c.fill();
}
// bóng đèn nhấp nháy trên cổng đèn
function ghBulbs(c, x, y, t) {
  const cols = ['#ffd24a', '#ff9ac1', '#7ae0ff', '#b3f07a'];
  for (let k = 0; k <= 16; k++) {
    const a = Math.PI + k / 16 * Math.PI, bx = x + Math.cos(a) * 91, byy = y - 92 + Math.sin(a) * 91;
    const on = (Math.sin(t * 4 + k * 1.3) + 1) / 2;
    c.fillStyle = cols[k % 4]; c.globalAlpha = .35 + on * .65; circ(c, bx, byy, 3.4); c.fill();
    c.globalAlpha = on * .3; circ(c, bx, byy, 8); c.fill(); c.globalAlpha = 1;
  }
}
// dây chuyền tình nguyện viên chuyền than vào xe đẩy
function ghChain(c, x, y, t) {
  c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, x + 50, y + 2, 100, 8); c.fill();
  // đống than ở đầu dây
  for (let r0 = 0; r0 < 3; r0++) for (let k = 0; k < 3 - r0; k++) ghBriq(c, x - 50 + k * 13 + r0 * 6.5, y - r0 * 10, .85);
  // xe đẩy chất than ở cuối dây
  c.fillStyle = '#6b7685'; rr(c, x + 104, y - 32, 50, 24, 3); c.fill(); c.fillStyle = '#3a4250'; circ(c, x + 113, y - 4, 5.6); c.fill(); circ(c, x + 145, y - 4, 5.6); c.fill();
  c.strokeStyle = '#3a4250'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + 154, y - 30); c.lineTo(x + 166, y - 44); c.stroke();
  for (let r0 = 0; r0 < 2; r0++) for (let k = 0; k < 4; k++) ghBriq(c, x + 111 + k * 12, y - 32 - r0 * 11, .78);
  const P = [x - 18, x + 22, x + 62];
  ['ghv1', 'ghv2', 'ghv3'].forEach((k, i) => { c.save(); c.translate(P[i], y); drawChibi(c, LOOK[k], 'right', t + i * .7, false); c.restore(); });
  const p = (t * .55) % 1, seg = Math.floor(p * 3), u = (p * 3) % 1;
  const x0 = [x - 18, x + 22, x + 62][seg] + 6, x1 = [x + 22, x + 62, x + 112][seg] - 6;
  const bx = x0 + (x1 - x0) * u, byy = y - 14 - Math.sin(u * Math.PI) * 10;
  ghBriq(c, bx, byy, .9);
}
// hơi nóng bay lên nhè nhẹ
function ghWarm(c, x, y, t) {
  for (let k = 0; k < 4; k++) {
    const p = (t * .32 + k / 4) % 1;
    c.fillStyle = `rgba(255,255,255,${.55 * (1 - p)})`; circ(c, x + Math.sin(t * 1.4 + k * 2) * 5 + (k - 1.5) * 6, y - p * 36, 3 + p * 6); c.fill();
  }
}

Object.assign(ICONS, {
  // ── Báo chí và tin giả ──
  pressmic(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#f4f1ea'; rr(c, 14, 30, 58, 70, 4); c.fill(); c.strokeStyle = '#c9c4b8'; c.lineWidth = 2; rr(c, 14, 30, 58, 70, 4); c.stroke();
    c.fillStyle = '#2f3a55'; c.fillRect(20, 36, 46, 10); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 6; k++) c.fillRect(20, 52 + k * 7, k % 3 === 2 ? 26 : 44, 3);
    c.fillStyle = '#3a4250'; c.save(); c.translate(84, 64); c.rotate(.35);
    rr(c, -5, 0, 10, 40, 4); c.fill(); c.fillStyle = '#6b7685'; rr(c, -12, -26, 24, 30, 12); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.4; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-10, -20 + k * 6); c.lineTo(10, -20 + k * 6); c.stroke(); }
    c.fillStyle = '#e5484d'; rr(c, -9, 6, 18, 12, 2); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(-5, 10, 10, 3);
    c.restore();
  },
  fakenews(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#f4f1ea'; rr(c, 16, 18, 76, 86, 4); c.fill(); c.strokeStyle = '#c9c4b8'; c.lineWidth = 2; rr(c, 16, 18, 76, 86, 4); c.stroke();
    c.fillStyle = '#3a4250'; c.fillRect(24, 26, 60, 12);
    c.fillStyle = '#bfe3f7'; c.fillRect(24, 44, 28, 24); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 4; k++) c.fillRect(56, 46 + k * 6, 28, 3); for (let k = 0; k < 4; k++) c.fillRect(24, 74 + k * 6, 60, 3);
    c.save(); c.translate(66, 70); c.rotate(-.3);
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; circ(c, 0, 0, 26); c.stroke(); c.beginPath(); c.moveTo(-18, 18); c.lineTo(18, -18); c.stroke();
    c.restore();
  },
  pubopinion(c) {
    shadow(c, 46, 108);
    for (const [x, col, hair] of [[30, '#3f8ee0', '#2b2020'], [60, '#e5484d', '#5a3a24'], [90, '#2bb35a', '#1f1a1d']]) {
      c.fillStyle = col; rr(c, x - 14, 74, 28, 30, 10); c.fill(); c.fillStyle = '#f1cdb3'; circ(c, x, 62, 12); c.fill();
      c.fillStyle = hair; c.beginPath(); c.arc(x, 60, 12.4, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    }
    c.fillStyle = '#ffffff'; rr(c, 34, 10, 52, 34, 8); c.fill(); c.beginPath(); c.moveTo(52, 44); c.lineTo(60, 52); c.lineTo(64, 44); c.closePath(); c.fill();
    c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 34, 10, 52, 34, 8); c.stroke();
    for (const [x, h, col] of [[44, 10, '#ffd24a'], [56, 18, '#3f8ee0'], [68, 24, '#e5484d']]) { c.fillStyle = col; c.fillRect(x, 38 - h, 8, h); }
  },
  sourcelink(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#ffffff'; rr(c, 18, 16, 62, 80, 5); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 18, 16, 62, 80, 5); c.stroke();
    c.fillStyle = '#9aa0a8'; for (let k = 0; k < 7; k++) c.fillRect(26, 28 + k * 8, k === 6 ? 24 : 46, 3);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 5; c.lineCap = 'round';
    rr(c, 60, 66, 26, 14, 7); c.stroke(); rr(c, 78, 76, 26, 14, 7); c.stroke();
    c.strokeStyle = '#2f3a55'; c.lineWidth = 6; circ(c, 40, 74, 14); c.stroke(); c.beginPath(); c.moveTo(30, 84); c.lineTo(18, 98); c.stroke();
    c.fillStyle = 'rgba(191,227,247,.6)'; circ(c, 40, 74, 11); c.fill();
  },
  factcheck(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#ffffff'; rr(c, 22, 14, 64, 84, 5); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 22, 14, 64, 84, 5); c.stroke();
    c.fillStyle = '#9aa0a8'; for (let k = 0; k < 4; k++) c.fillRect(30, 26 + k * 9, 48, 3);
    c.fillStyle = '#2bb35a'; circ(c, 54, 76, 18); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(45, 76); c.lineTo(52, 83); c.lineTo(64, 69); c.stroke();
    c.strokeStyle = '#2f3a55'; c.lineWidth = 5; circ(c, 92, 44, 12); c.stroke(); c.beginPath(); c.moveTo(100, 54); c.lineTo(110, 66); c.stroke();
    c.fillStyle = 'rgba(191,227,247,.6)'; circ(c, 92, 44, 9.5); c.fill();
  },
  distort(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#ffffff'; rr(c, 12, 22, 96, 70, 5); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 12, 22, 96, 70, 5); c.stroke();
    c.fillStyle = '#bfe3f7'; c.fillRect(18, 28, 84, 58);
    for (const [x, col] of [[42, '#3f8ee0'], [78, '#e5484d']]) { c.fillStyle = col; rr(c, x - 10, 60, 20, 26, 7); c.fill(); c.fillStyle = '#f1cdb3'; circ(c, x, 50, 9); c.fill(); }
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(82, 52); c.lineTo(76, 64); c.lineTo(86, 62); c.closePath(); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(60, 18); c.lineTo(60, 96); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; circ(c, 54, 104, 5); c.stroke(); circ(c, 66, 104, 5); c.stroke();
    c.beginPath(); c.moveTo(56, 100); c.lineTo(64, 86); c.moveTo(64, 100); c.lineTo(56, 86); c.stroke();
  },
  biased(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#6b7685'; c.fillRect(57, 30, 6, 66); rr(c, 38, 94, 44, 8, 3); c.fill();
    c.save(); c.translate(60, 32); c.rotate(.32);
    c.fillStyle = '#3a4250'; c.fillRect(-46, -3, 92, 6);
    c.strokeStyle = '#8a96a3'; c.lineWidth = 1.6; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 42, 0); c.lineTo(s * 42 - 14, 26); c.moveTo(s * 42, 0); c.lineTo(s * 42 + 14, 26); c.stroke(); }
    c.fillStyle = '#d6a650'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 42 - 18, 26); c.lineTo(s * 42 + 18, 26); c.quadraticCurveTo(s * 42, 40, s * 42 - 18, 26); c.fill(); }
    c.fillStyle = '#e5484d'; for (const [dx, dy] of [[34, 14], [44, 12], [50, 18], [40, 20]]) { circ(c, dx, dy, 5); c.fill(); }
    c.restore();
    c.fillStyle = '#d6a650'; circ(c, 60, 30, 6); c.fill();
  },
  trusthand(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60, 10); c.lineTo(88, 20); c.quadraticCurveTo(88, 46, 60, 58); c.quadraticCurveTo(32, 46, 32, 20); c.closePath(); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(48, 32); c.lineTo(57, 41); c.lineTo(72, 24); c.stroke();
    c.fillStyle = '#3f8ee0'; rr(c, 4, 70, 30, 20, 4); c.fill(); c.fillStyle = '#e5484d'; rr(c, 86, 70, 30, 20, 4); c.fill();
    c.fillStyle = '#f1cdb3'; rr(c, 30, 68, 34, 22, 10); c.fill(); c.fillStyle = '#e2b08c'; rr(c, 56, 66, 36, 24, 10); c.fill();
    c.strokeStyle = 'rgba(120,80,60,.4)'; c.lineWidth = 1.6; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(66 + k * 7, 70); c.lineTo(66 + k * 7, 84); c.stroke(); }
  },
  critical(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#5a6fa0'; rr(c, 28, 78, 50, 28, 12); c.fill();
    c.fillStyle = '#f1cdb3'; circ(c, 52, 54, 24); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(52, 50, 24.6, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 44, 56, 2.4); c.fill(); circ(c, 60, 56, 2.4); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 2; c.beginPath(); c.moveTo(38, 48); c.lineTo(48, 50); c.moveTo(66, 48); c.lineTo(56, 50); c.stroke();
    c.beginPath(); c.moveTo(46, 68); c.lineTo(58, 66); c.stroke();
    c.fillStyle = '#ffd24a'; circ(c, 92, 30, 16); c.fill(); c.fillStyle = '#3a4250'; c.font = 'bold 24px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 92, 31);
    c.strokeStyle = '#2f3a55'; c.lineWidth = 4; circ(c, 88, 74, 10); c.stroke(); c.beginPath(); c.moveTo(81, 81); c.lineTo(72, 92); c.stroke();
  },
  // ── Thủ tục hành chính ──
  civilreq(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#c9d2dc'; c.fillRect(6, 66, 108, 40); c.fillStyle = '#9aa7b5'; c.fillRect(6, 66, 108, 6);
    c.fillStyle = '#bfe3f7'; c.fillRect(14, 16, 92, 50); c.strokeStyle = '#8a96a3'; c.lineWidth = 3; c.strokeRect(14, 16, 92, 50);
    c.fillStyle = '#5a6fa0'; rr(c, 22, 40, 26, 26, 8); c.fill(); c.fillStyle = '#f8d5bd'; circ(c, 35, 32, 9); c.fill(); c.fillStyle = '#3a2420'; c.beginPath(); c.arc(35, 31, 9.4, Math.PI, 0); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 58, 22, 42, 26, 6); c.fill(); c.beginPath(); c.moveTo(62, 48); c.lineTo(58, 56); c.lineTo(70, 48); c.closePath(); c.fill();
    c.fillStyle = '#9aa0a8'; for (let k = 0; k < 3; k++) c.fillRect(64, 28 + k * 6, 30, 2.4);
    c.fillStyle = '#ffffff'; c.save(); c.translate(76, 84); c.rotate(-.1); c.fillRect(-16, -12, 32, 22); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 3; k++) c.fillRect(-12, -7 + k * 5, 24, 2); c.restore();
  },
  issuedoc(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#ffffff'; c.fillRect(32, 8, 56, 40); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 3; k++) c.fillRect(38, 16 + k * 7, 44, 3);
    c.fillStyle = '#6b7685'; rr(c, 12, 38, 96, 40, 8); c.fill(); c.fillStyle = '#8a96a3'; rr(c, 12, 38, 96, 10, 6); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 96, 58, 4); c.fill(); c.fillStyle = '#3a4250'; c.fillRect(26, 70, 68, 6);
    c.fillStyle = '#ffffff'; c.fillRect(30, 74, 60, 32); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 3; k++) c.fillRect(36, 80 + k * 6, 40, 2.4);
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; circ(c, 78, 96, 7); c.stroke();
  },
  certificate(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#fff8e8'; rr(c, 12, 16, 96, 72, 4); c.fill(); c.strokeStyle = '#d6a650'; c.lineWidth = 4; rr(c, 16, 20, 88, 64, 3); c.stroke();
    c.fillStyle = '#3a4250'; c.fillRect(36, 30, 48, 6); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 3; k++) c.fillRect(28, 44 + k * 8, 64, 3);
    c.fillStyle = '#e5484d'; circ(c, 84, 78, 14); c.fill(); c.fillStyle = '#c9382e'; circ(c, 84, 78, 9); c.fill();
    c.beginPath(); c.moveTo(76, 88); c.lineTo(72, 106); c.lineTo(80, 100); c.lineTo(84, 108); c.lineTo(86, 90); c.closePath(); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; circ(c, 84, 78, 6); c.stroke();
  },
  feecoin(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(56, 14); c.lineTo(100, 14); c.lineTo(100, 84); for (let k = 0; k < 6; k++) c.lineTo(100 - k * 7.3 - 3.6, k % 2 ? 84 : 78); c.lineTo(56, 84); c.closePath(); c.fill();
    c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#9aa0a8'; for (let k = 0; k < 4; k++) c.fillRect(62, 24 + k * 9, 30, 3); c.fillStyle = '#3a4250'; c.fillRect(62, 64, 30, 5);
    for (let k = 0; k < 4; k++) { c.fillStyle = '#c98a2a'; ell(c, 36, 96 - k * 9, 22, 7); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 36, 93 - k * 9, 22, 7); c.fill(); }
    c.fillStyle = '#c98a2a'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 36, 67);
  },
  incharge(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#c9a888'; c.fillRect(8, 76, 104, 30); c.fillStyle = '#b08a6a'; c.fillRect(8, 76, 104, 6);
    c.fillStyle = '#5a6fa0'; rr(c, 38, 48, 44, 32, 12); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(54, 48); c.lineTo(66, 48); c.lineTo(60, 58); c.closePath(); c.fill();
    c.fillStyle = '#f8d5bd'; circ(c, 60, 34, 15); c.fill(); c.fillStyle = '#3a2420'; c.beginPath(); c.arc(60, 32, 15.4, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 55, 36, 1.8); c.fill(); circ(c, 65, 36, 1.8); c.fill();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 2; c.beginPath(); c.moveTo(50, 50); c.lineTo(60, 64); c.lineTo(70, 50); c.stroke();
    c.fillStyle = '#ffffff'; rr(c, 54, 62, 12, 14, 2); c.fill(); c.fillStyle = '#3f8ee0'; c.fillRect(56, 64, 8, 3);
    c.fillStyle = '#3a4250'; rr(c, 24, 86, 72, 14, 3); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(30, 91, 60, 4);
  },
  docstack(c) {
    shadow(c, 42, 108);
    for (let k = 3; k >= 0; k--) { c.fillStyle = k % 2 ? '#f4f1ea' : '#ffffff'; c.save(); c.translate(60 + k * 3, 60 - k * 4); c.rotate((k - 1.5) * .05); rr(c, -32, -38, 64, 78, 4); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 1.6; rr(c, -32, -38, 64, 78, 4); c.stroke(); c.restore(); }
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.lineCap = 'round';
    for (let k = 0; k < 4; k++) { const y = 34 + k * 14; c.beginPath(); c.moveTo(36, y); c.lineTo(40, y + 4); c.lineTo(47, y - 4); c.stroke(); c.fillStyle = '#9aa0a8'; c.fillRect(52, y - 2, 30, 3); }
    c.strokeStyle = '#8a96a3'; c.lineWidth = 3; rr(c, 78, 14, 10, 24, 5); c.stroke();
  },
  kiosk(c) {
    shadow(c, 36, 108);
    c.fillStyle = '#6b7685'; rr(c, 30, 10, 60, 94, 8); c.fill(); c.fillStyle = '#8a96a3'; rr(c, 30, 10, 60, 10, 6); c.fill();
    c.fillStyle = '#1f2a3a'; rr(c, 38, 24, 44, 34, 3); c.fill();
    c.fillStyle = '#3f8ee0'; for (let r0 = 0; r0 < 2; r0++) for (let k = 0; k < 3; k++) { rr(c, 41 + k * 13.5, 28 + r0 * 15, 11, 12, 2); c.fill(); }
    c.fillStyle = '#3a4250'; c.fillRect(40, 66, 40, 5);
    c.fillStyle = '#ffffff'; c.fillRect(44, 68, 32, 22); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 3; k++) c.fillRect(48, 73 + k * 5, 22, 2);
    c.fillStyle = '#f1cdb3'; circ(c, 96, 40, 7); c.fill(); c.fillRect(92, 40, 8, 22);
  },
  processgear(c) {
    shadow(c, 40, 108);
    c.save(); c.translate(48, 58);
    c.fillStyle = '#8a96a3'; for (let k = 0; k < 8; k++) { c.save(); c.rotate(k * TAU / 8); c.fillRect(-6, -36, 12, 12); c.restore(); }
    circ(c, 0, 0, 28); c.fill(); c.fillStyle = '#e8ecf0'; circ(c, 0, 0, 12); c.fill();
    c.restore();
    c.fillStyle = '#ffffff'; rr(c, 66, 44, 40, 50, 4); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 66, 44, 40, 50, 4); c.stroke();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(76, 70); c.lineTo(83, 77); c.lineTo(96, 62); c.stroke();
    ssArrow(c, 30, 14, 66, 18, '#3f8ee0', 4);
  },
  proxy(c) {
    shadow(c, 46, 108);
    for (const [x, col, hair] of [[24, '#3f8ee0', '#2b2020'], [96, '#2bb35a', '#5a3a24']]) {
      c.fillStyle = col; rr(c, x - 15, 64, 30, 40, 11); c.fill(); c.fillStyle = '#f1cdb3'; circ(c, x, 50, 13); c.fill();
      c.fillStyle = hair; c.beginPath(); c.arc(x, 48, 13.4, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    }
    c.fillStyle = '#ffffff'; c.save(); c.translate(60, 60); c.rotate(-.08); rr(c, -20, -26, 40, 52, 3); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, -20, -26, 40, 52, 3); c.stroke();
    c.fillStyle = '#9aa0a8'; for (let k = 0; k < 4; k++) c.fillRect(-14, -18 + k * 7, 28, 2.4);
    c.strokeStyle = '#3f6fb0'; c.lineWidth = 2; c.beginPath(); c.moveTo(-12, 16); c.quadraticCurveTo(-6, 6, 0, 14); c.quadraticCurveTo(6, 22, 12, 12); c.stroke();
    c.restore();
    c.fillStyle = '#f1cdb3'; circ(c, 38, 72, 5); c.fill(); circ(c, 82, 72, 5); c.fill();
  },
  // ── Lịch sử triều Joseon ──
  joseon(c) {
    shadow(c, 48, 108);
    c.fillStyle = '#2b5a8a'; rr(c, 6, 14, 108, 84, 6); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 30, 32, 9); c.fill(); c.fillStyle = '#f4efe4'; circ(c, 90, 32, 9); c.fill();
    c.fillStyle = '#2b7a5a'; c.beginPath(); c.moveTo(6, 98); c.lineTo(22, 58); c.lineTo(38, 74); c.lineTo(60, 40); c.lineTo(82, 74); c.lineTo(98, 58); c.lineTo(114, 98); c.closePath(); c.fill();
    c.fillStyle = '#4f9a52'; c.beginPath(); c.moveTo(48, 98); c.lineTo(60, 40); c.lineTo(72, 98); c.closePath(); c.fill();
    c.fillStyle = '#f4efe4'; for (const [x, y] of [[22, 58], [60, 40], [98, 58]]) { c.beginPath(); c.moveTo(x - 5, y + 8); c.lineTo(x, y); c.lineTo(x + 5, y + 8); c.closePath(); c.fill(); }
    c.strokeStyle = '#7ae0ff'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(10, 92 - k * 5); c.quadraticCurveTo(30, 86 - k * 5, 50, 92 - k * 5); c.stroke(); }
    c.strokeStyle = '#d6a650'; c.lineWidth = 4; rr(c, 6, 14, 108, 84, 6); c.stroke();
  },
  joseonking(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#c9382e'; c.beginPath(); c.moveTo(26, 106); c.quadraticCurveTo(26, 64, 60, 62); c.quadraticCurveTo(94, 64, 94, 106); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 60, 86, 11); c.fill(); c.strokeStyle = '#c98a2a'; c.lineWidth = 2; circ(c, 60, 86, 7); c.stroke();
    c.fillStyle = '#f1cdb3'; circ(c, 60, 46, 18); c.fill();
    c.fillStyle = '#1f1a1d'; rr(c, 42, 14, 36, 22, 6); c.fill(); c.fillRect(38, 30, 44, 6);
    c.fillStyle = '#1f1a1d'; ell(c, 36, 22, 8, 10); c.fill(); ell(c, 84, 22, 8, 10); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 53, 48, 2); c.fill(); circ(c, 67, 48, 2); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 2; c.beginPath(); c.moveTo(50, 56); c.quadraticCurveTo(60, 60, 70, 56); c.stroke();
    c.fillStyle = '#2b2128'; c.beginPath(); c.moveTo(56, 60); c.lineTo(60, 72); c.lineTo(64, 60); c.closePath(); c.fill();
  },
  commoners(c) {
    shadow(c, 46, 108);
    for (const [x, s] of [[38, 1], [84, .86]]) {
      c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(x - 18 * s, 106); c.lineTo(x - 13 * s, 64); c.lineTo(x + 13 * s, 64); c.lineTo(x + 18 * s, 106); c.closePath(); c.fill();
      c.strokeStyle = '#c9c4b8'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, 64); c.lineTo(x, 106); c.stroke();
      c.fillStyle = '#e2b08c'; circ(c, x, 50, 13 * s); c.fill();
      c.fillStyle = '#d6b06a'; c.beginPath(); c.moveTo(x - 24 * s, 44); c.lineTo(x, 26); c.lineTo(x + 24 * s, 44); c.closePath(); c.fill();
      c.strokeStyle = '#b08a4a'; c.lineWidth = 1.2; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x, 27); c.lineTo(x + k * 10 * s, 43); c.stroke(); }
      c.fillStyle = '#2b2128'; circ(c, x - 4 * s, 52, 1.6); c.fill(); circ(c, x + 4 * s, 52, 1.6); c.fill();
    }
    c.strokeStyle = '#8a5a32'; c.lineWidth = 3; c.beginPath(); c.moveTo(104, 66); c.lineTo(110, 104); c.stroke();
  },
  hangulmake(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#f7f1df'; rr(c, 10, 16, 86, 84, 4); c.fill(); c.strokeStyle = '#d6c8a4'; c.lineWidth = 2; rr(c, 10, 16, 86, 84, 4); c.stroke();
    c.strokeStyle = '#2b2128'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(20, 30); c.lineTo(42, 30); c.lineTo(42, 52); c.stroke();
    c.beginPath(); c.moveTo(56, 28); c.lineTo(56, 52); c.lineTo(80, 52); c.stroke();
    circ(c, 32, 78, 11); c.stroke();
    c.beginPath(); c.moveTo(60, 64); c.lineTo(60, 92); c.moveTo(60, 78); c.lineTo(74, 78); c.stroke();
    c.save(); c.translate(98, 46); c.rotate(.5);
    c.fillStyle = '#8a5a32'; c.fillRect(-3, -34, 6, 50); c.fillStyle = '#1f1a1d'; c.beginPath(); c.moveTo(-5, 16); c.lineTo(5, 16); c.lineTo(0, 30); c.closePath(); c.fill();
    c.restore();
  },
  achieve(c) {
    shadow(c, 40, 108);
    c.strokeStyle = '#4f9a52'; c.lineWidth = 4;
    for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const a = Math.PI / 2 + s * (.5 + k * .35); c.fillStyle = '#6fae5c'; ell(c, 60 + Math.cos(a) * 42, 62 + Math.sin(a) * 42, 7, 4); c.fill(); }
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(36, 22); c.lineTo(84, 22); c.quadraticCurveTo(84, 62, 60, 66); c.quadraticCurveTo(36, 62, 36, 22); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 5; c.beginPath(); c.arc(36, 36, 10, Math.PI * .5, Math.PI * 1.5); c.stroke(); c.beginPath(); c.arc(84, 36, 10, -Math.PI * .5, Math.PI * .5); c.stroke();
    c.fillStyle = '#c98a2a'; c.fillRect(54, 66, 12, 14); rr(c, 40, 80, 40, 12, 3); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * TAU / 10, r0 = k % 2 ? 5 : 11; c.lineTo(60 + Math.cos(a) * r0, 40 + Math.sin(a) * r0); } c.closePath(); c.fill();
  },
  invasion(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#5aaed6'; c.fillRect(6, 60, 108, 44);
    c.fillStyle = '#6fae5c'; c.beginPath(); c.moveTo(6, 60); c.quadraticCurveTo(20, 44, 40, 48); c.lineTo(40, 60); c.closePath(); c.fill();
    c.fillStyle = '#9aa0a8'; c.fillRect(14, 36, 22, 14); for (let k = 0; k < 4; k++) c.fillRect(14 + k * 6, 31, 4, 5);
    for (const [x, y] of [[74, 74], [100, 90]]) {
      c.fillStyle = '#5d4a3a'; c.beginPath(); c.moveTo(x - 16, y); c.lineTo(x + 16, y); c.lineTo(x + 10, y + 8); c.lineTo(x - 10, y + 8); c.closePath(); c.fill();
      c.strokeStyle = '#3a3028'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 24); c.stroke();
      c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(x + 1, y - 22); c.lineTo(x + 14, y - 8); c.lineTo(x + 1, y - 4); c.closePath(); c.fill();
    }
    ssArrow(c, 86, 50, 50, 54, '#e5484d', 5); ssArrow(c, 104, 64, 60, 72, '#e5484d', 5);
  },
  turtleship(c) {
    shadow(c, 48, 108);
    c.fillStyle = '#5aaed6'; c.fillRect(4, 86, 112, 16);
    c.strokeStyle = '#8a5a32'; c.lineWidth = 3; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(26 + k * 12, 80); c.lineTo(20 + k * 12, 100); c.stroke(); }
    c.fillStyle = '#8a5a32'; c.beginPath(); c.moveTo(14, 70); c.lineTo(104, 70); c.lineTo(96, 86); c.lineTo(22, 86); c.closePath(); c.fill();
    c.fillStyle = '#3a5a4a'; c.beginPath(); c.moveTo(14, 72); c.quadraticCurveTo(58, 26, 104, 72); c.closePath(); c.fill();
    c.strokeStyle = '#d6a650'; c.lineWidth = 1.6; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(24 + k * 4, 70); c.quadraticCurveTo(58, 34 + k * 8, 94 - k * 4, 70); c.stroke(); }
    c.fillStyle = '#c9d2dc'; for (let k = 0; k < 9; k++) { const x = 26 + k * 8, y = 72 - Math.sin((x - 14) / 90 * Math.PI) * 40; c.beginPath(); c.moveTo(x - 2, y + 2); c.lineTo(x, y - 6); c.lineTo(x + 2, y + 2); c.closePath(); c.fill(); }
    c.fillStyle = '#c9382e'; c.beginPath(); c.moveTo(104, 70); c.lineTo(108, 52); c.quadraticCurveTo(118, 50, 116, 60); c.lineTo(110, 72); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 111, 56, 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)'; circ(c, 117, 50, 3); c.fill(); circ(c, 120, 45, 2); c.fill();
  },
  restore(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#c9c4b8'; c.fillRect(20, 70, 80, 34); c.fillStyle = '#3a3028'; c.beginPath(); c.moveTo(48, 104); c.lineTo(48, 86); c.arc(60, 86, 12, Math.PI, 0); c.lineTo(72, 104); c.closePath(); c.fill();
    c.fillStyle = '#9a3a2a'; c.fillRect(28, 50, 6, 20); c.fillRect(86, 50, 6, 20);
    dgRoof(c, 60, 52, 84, 22, '#4a5562');
    c.strokeStyle = '#d6a650'; c.lineWidth = 2.4; for (const x of [12, 108]) { c.beginPath(); c.moveTo(x, 104); c.lineTo(x, 20); c.stroke(); } for (const y of [36, 62, 88]) { c.beginPath(); c.moveTo(12, y); c.lineTo(108, y); c.stroke(); }
    c.save(); c.translate(92, 22); c.rotate(.6); c.fillStyle = '#8a5a32'; c.fillRect(-2, -2, 4, 26); c.fillStyle = '#6b7685'; rr(c, -9, -8, 18, 9, 2); c.fill(); c.restore();
  },
  annals(c) {
    shadow(c, 44, 108);
    for (let k = 0; k < 4; k++) {
      const y = 92 - k * 16, x = 18 + (k % 2) * 6;
      c.fillStyle = ['#c9a86a', '#d6b67a', '#b8975a', '#d9c08a'][k]; c.fillRect(x, y - 14, 74, 14);
      c.fillStyle = '#f4efe4'; c.fillRect(x + 74, y - 13, 4, 12);
      c.strokeStyle = '#8a5a32'; c.lineWidth = 1.4; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(x + 4, y - 12 + j * 3.4); c.lineTo(x + 8, y - 12 + j * 3.4); c.stroke(); }
      c.fillStyle = '#ffffff'; c.fillRect(x + 30, y - 12, 10, 10);
    }
    c.save(); c.translate(96, 30); c.rotate(.8); c.fillStyle = '#8a5a32'; c.fillRect(-2.6, -22, 5.2, 34); c.fillStyle = '#1f1a1d'; c.beginPath(); c.moveTo(-4, 12); c.lineTo(4, 12); c.lineTo(0, 22); c.closePath(); c.fill(); c.restore();
  },
  // ── Chia sẻ mùa đông ──
  sharehands(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 70); c.bezierCurveTo(26, 46, 34, 14, 60, 30); c.bezierCurveTo(86, 14, 94, 46, 60, 70); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, 46, 32, 6, 4); c.fill();
    c.fillStyle = '#f1cdb3'; c.beginPath(); c.moveTo(8, 90); c.quadraticCurveTo(30, 66, 58, 78); c.lineTo(58, 90); c.quadraticCurveTo(30, 98, 8, 104); c.closePath(); c.fill();
    c.fillStyle = '#e2b08c'; c.beginPath(); c.moveTo(112, 90); c.quadraticCurveTo(90, 66, 62, 78); c.lineTo(62, 90); c.quadraticCurveTo(90, 98, 112, 104); c.closePath(); c.fill();
  },
  sponsor(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#ffffff'; rr(c, 10, 18, 52, 50, 5); c.fill(); c.fillStyle = '#e5484d'; rr(c, 10, 18, 52, 12, 5); c.fill();
    c.fillStyle = '#c9d2dc'; for (let r0 = 0; r0 < 3; r0++) for (let k = 0; k < 4; k++) c.fillRect(15 + k * 11.5, 36 + r0 * 10, 8, 6);
    c.fillStyle = '#e5484d'; circ(c, 19, 39, 4); c.fill(); circ(c, 19, 49, 4); c.fill(); circ(c, 19, 59, 4); c.fill();
    c.fillStyle = '#ff9ac1'; ell(c, 82, 82, 26, 20); c.fill(); c.fillStyle = '#ff7aa8'; circ(c, 104, 80, 6); c.fill(); c.fillRect(66, 98, 6, 8); c.fillRect(92, 98, 6, 8);
    c.fillStyle = '#c9382e'; c.fillRect(76, 62, 14, 4);
    c.fillStyle = '#ffd24a'; ell(c, 83, 50, 9, 9); c.fill(); c.fillStyle = '#c98a2a'; ell(c, 83, 50, 5, 5); c.fill();
  },
  fundbox(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#c9382e'; rr(c, 24, 46, 72, 58, 6); c.fill(); c.fillStyle = '#e5484d'; rr(c, 24, 46, 72, 14, 6); c.fill();
    c.fillStyle = '#1f1a1d'; rr(c, 44, 50, 32, 5, 2); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 94); c.bezierCurveTo(44, 82, 48, 66, 60, 74); c.bezierCurveTo(72, 66, 76, 82, 60, 94); c.fill();
    c.fillStyle = '#ffd24a'; ell(c, 60, 28, 12, 12); c.fill(); c.fillStyle = '#c98a2a'; ell(c, 60, 28, 7, 7); c.fill();
    c.fillStyle = '#7ad07a'; c.save(); c.translate(84, 22); c.rotate(.4); c.fillRect(-12, -6, 24, 12); c.fillStyle = '#4f9a52'; circ(c, 0, 0, 3.6); c.fill(); c.restore();
  },
  briquette(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#2b2b30'; c.fillRect(24, 50, 72, 50); ell(c, 60, 100, 36, 10); c.fill();
    c.fillStyle = '#44444c'; ell(c, 60, 50, 36, 12); c.fill();
    c.fillStyle = '#18181c'; for (const [x, y] of [[60, 50], [46, 46], [74, 46], [46, 54], [74, 54], [34, 50], [86, 50], [60, 42], [60, 58]]) { ell(c, x, y, 3.4, 1.6); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(30, 58, 6, 40);
    c.fillStyle = '#ff6a2a'; c.globalAlpha = .7; for (const [x, y] of [[46, 46], [74, 54], [60, 42]]) { ell(c, x, y, 3, 1.4); c.fill(); } c.globalAlpha = 1;
    for (let k = 0; k < 3; k++) { c.strokeStyle = 'rgba(160,170,180,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(44 + k * 16, 34); c.quadraticCurveTo(38 + k * 16, 24, 46 + k * 16, 14); c.stroke(); }
  },
  vulnerable(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#c9b8a0'; c.fillRect(20, 52, 80, 52); c.fillStyle = '#8a5a3a'; c.beginPath(); c.moveTo(12, 54); c.lineTo(60, 18); c.lineTo(108, 54); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(24, 46); c.lineTo(60, 20); c.lineTo(96, 46); c.lineTo(86, 46); c.lineTo(60, 28); c.lineTo(34, 46); c.closePath(); c.fill();
    c.fillStyle = '#9fd6e8'; c.fillRect(30, 62, 22, 18); c.strokeStyle = '#8a96a3'; c.lineWidth = 2; c.beginPath(); c.moveTo(30, 62); c.lineTo(52, 80); c.stroke();
    c.fillStyle = '#6b4226'; c.fillRect(66, 72, 20, 32);
    c.strokeStyle = '#7ab0e0'; c.lineWidth = 3; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(2, 24 + k * 10); c.quadraticCurveTo(14, 18 + k * 10, 24, 26 + k * 10); c.stroke(); }
    c.fillStyle = '#ffffff'; for (const [x, y] of [[100, 16], [112, 30], [92, 8], [16, 10]]) { circ(c, x, y, 2.6); c.fill(); }
  },
  lonelyelder(c) {
    shadow(c, 40, 108);
    c.fillStyle = '#9fd6e8'; c.fillRect(64, 14, 42, 40); c.strokeStyle = '#8a5a32'; c.lineWidth = 4; c.strokeRect(64, 14, 42, 40); c.beginPath(); c.moveTo(85, 14); c.lineTo(85, 54); c.moveTo(64, 34); c.lineTo(106, 34); c.stroke();
    c.fillStyle = '#ffffff'; for (const [x, y] of [[72, 22], [96, 26], [78, 44], [100, 46]]) { circ(c, x, y, 2); c.fill(); }
    c.fillStyle = '#8a5a3a'; rr(c, 22, 66, 42, 38, 12); c.fill();
    c.fillStyle = '#3f6fb0'; rr(c, 18, 82, 50, 22, 8); c.fill();
    c.fillStyle = '#e2b08c'; circ(c, 42, 52, 14); c.fill(); c.fillStyle = '#dcd6ce'; c.beginPath(); c.arc(42, 50, 14.4, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    c.strokeStyle = '#2b2128'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(36, 54); c.lineTo(40, 54); c.moveTo(45, 54); c.lineTo(49, 54); c.stroke();
    c.strokeStyle = '#8a5a32'; c.lineWidth = 3; c.beginPath(); c.moveTo(70, 70); c.lineTo(76, 106); c.moveTo(70, 70); c.quadraticCurveTo(66, 64, 62, 70); c.stroke();
  },
  heatbill(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#ffffff'; rr(c, 14, 14, 58, 78, 4); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 14, 14, 58, 78, 4); c.stroke();
    c.fillStyle = '#e5484d'; c.fillRect(14, 14, 58, 12); c.fillStyle = '#9aa0a8'; for (let k = 0; k < 4; k++) c.fillRect(22, 34 + k * 9, 40, 3);
    c.fillStyle = '#3a4250'; c.fillRect(22, 74, 40, 8);
    c.fillStyle = '#c9d2dc'; for (let k = 0; k < 4; k++) rr(c, 70 + k * 10, 62, 8, 38, 3), c.fill();
    c.fillStyle = '#9aa7b5'; c.fillRect(68, 96, 44, 5);
    ssArrow(c, 92, 54, 92, 16, '#e5484d', 6);
  },
  warmheart(c) {
    shadow(c, 42, 108);
    c.fillStyle = 'rgba(255,200,120,.35)'; circ(c, 60, 62, 46); c.fill();
    c.fillStyle = '#ff8a5a'; c.beginPath(); c.moveTo(60, 98); c.bezierCurveTo(16, 66, 26, 26, 60, 46); c.bezierCurveTo(94, 26, 104, 66, 60, 98); c.fill();
    c.fillStyle = '#ffb38a'; ell(c, 44, 48, 8, 5); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.lineCap = 'round'; for (const x of [46, 60, 74]) { c.beginPath(); c.moveTo(x, 30); c.quadraticCurveTo(x - 6, 22, x, 12); c.stroke(); }
  },
  joinin(c) {
    shadow(c, 44, 108);
    for (const [a, col, sk] of [[-.9, '#3f8ee0', '#f1cdb3'], [Math.PI / 2, '#e5484d', '#e2b08c'], [Math.PI + .9, '#2bb35a', '#f8d5bd']]) {
      c.save(); c.translate(60, 62); c.rotate(a + Math.PI);
      c.fillStyle = col; rr(c, 22, -9, 40, 18, 6); c.fill();
      c.fillStyle = sk; rr(c, 4, -10, 24, 20, 9); c.fill();
      c.restore();
    }
    c.fillStyle = '#ffd24a'; c.beginPath(); for (let k = 0; k < 10; k++) { const aa = -Math.PI / 2 + k * TAU / 10, r0 = k % 2 ? 5 : 11; c.lineTo(60 + Math.cos(aa) * r0, 62 + Math.sin(aa) * r0); } c.closePath(); c.fill();
  }
});

Object.assign(ART, {
  // tòa soạn báo: mặt kính, bảng tin chạy chữ (vẽ ở cảnh động), chảo vệ tinh trên mái
  ghNewsBuilding(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 128, 10); c.fill();
    c.fillStyle = '#5a6f88'; c.fillRect(-118, -210, 236, 210);
    c.fillStyle = '#7f96ae'; for (let r0 = 0; r0 < 6; r0++) for (let k = 0; k < 7; k++) { c.fillRect(-110 + k * 32, -200 + r0 * 26, 28, 20); }
    c.fillStyle = 'rgba(255,255,255,.2)'; for (let k = 0; k < 7; k++) c.fillRect(-110 + k * 32, -200, 6, 150);
    c.fillStyle = '#3a4250'; c.fillRect(-122, -214, 244, 8); c.fillStyle = '#ffffff'; rr(c, -124, -220, 248, 7, 3); c.fill();
    // chảo vệ tinh
    c.fillStyle = '#c9d2dc'; c.beginPath(); c.ellipse(70, -232, 16, 10, -.5, 0, TAU); c.fill(); c.fillStyle = '#8a96a3'; c.fillRect(68, -226, 4, 12);
    c.fillStyle = '#ffffff'; ell(c, 70, -238, 10, 3); c.fill();
    // khung bảng tin
    c.fillStyle = '#2b3440'; rr(c, -102, -48, 204, 22, 3); c.fill();
    // cửa vào
    c.fillStyle = '#bfe3f7'; c.fillRect(-30, -40, 60, 40); c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.strokeRect(-30, -40, 60, 40); c.beginPath(); c.moveTo(0, -40); c.lineTo(0, 0); c.stroke();
    c.fillStyle = '#3a4250'; c.fillRect(-40, -46, 80, 6);
    // biểu tượng tờ báo trên mặt tiền
    c.fillStyle = '#ffffff'; rr(c, -90, -20, 30, 16, 2); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(-88, -18, 26, 3); c.fillStyle = '#9aa0a8'; c.fillRect(-88, -13, 18, 2); c.fillRect(-88, -9, 22, 2);
    ghSnowPile(c, -96, 0, 18); ghSnowPile(c, 98, 0, 16);
  },
  // sạp báo bên đường: mái xanh phủ tuyết, kệ báo và tạp chí
  ghNewsstand(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 3, 42, 6); c.fill();
    c.fillStyle = '#2b7a5a'; c.fillRect(-36, -70, 72, 70); c.fillStyle = '#3f8a6a'; c.fillRect(-36, -70, 72, 6);
    c.fillStyle = '#e8ecf0'; c.fillRect(-30, -60, 60, 34);
    for (let k = 0; k < 5; k++) { c.fillStyle = ['#f4f1ea', '#ff9ac1', '#f4f1ea', '#7ae0ff', '#ffd24a'][k]; c.fillRect(-28 + k * 11.6, -58, 10, 14); c.fillStyle = '#9aa0a8'; c.fillRect(-27 + k * 11.6, -52, 8, 1.4); }
    for (let k = 0; k < 4; k++) { c.fillStyle = '#f4f1ea'; c.fillRect(-28 + k * 15, -40, 13, 12); c.fillStyle = '#3a4250'; c.fillRect(-27 + k * 15, -39, 11, 3); }
    c.fillStyle = '#c9a888'; c.fillRect(-36, -22, 72, 6);
    c.fillStyle = '#245f48'; c.beginPath(); c.moveTo(-44, -70); c.lineTo(44, -70); c.lineTo(38, -84); c.lineTo(-38, -84); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; rr(c, -42, -90, 84, 8, 4); c.fill();
  },
  // phòng tiếp dân của ủy ban quận: tòa nhà trắng, cửa kính tự động, biểu tượng người và tờ giấy
  ghCivilOffice(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 120, 10); c.fill();
    c.fillStyle = '#e8e4dc'; c.fillRect(-112, -188, 224, 188);
    c.fillStyle = '#9fc3e8'; for (let r0 = 0; r0 < 4; r0++) for (let k = 0; k < 5; k++) c.fillRect(-100 + k * 42, -176 + r0 * 30, 32, 20);
    c.fillStyle = 'rgba(255,255,255,.3)'; for (let r0 = 0; r0 < 4; r0++) for (let k = 0; k < 5; k++) c.fillRect(-100 + k * 42, -176 + r0 * 30, 6, 20);
    c.fillStyle = '#c9c4b8'; c.fillRect(-116, -192, 232, 6); c.fillStyle = '#ffffff'; rr(c, -118, -198, 236, 7, 3); c.fill();
    c.fillStyle = '#3f6fb0'; c.fillRect(-112, -60, 224, 10);
    c.fillStyle = '#bfe3f7'; c.fillRect(-44, -48, 88, 48); c.strokeStyle = '#6b7685'; c.lineWidth = 3; c.strokeRect(-44, -48, 88, 48); c.beginPath(); c.moveTo(0, -48); c.lineTo(0, 0); c.stroke();
    // biển hình: người và tờ giấy
    c.fillStyle = '#ffffff'; rr(c, -24, -82, 48, 20, 4); c.fill();
    c.fillStyle = '#3f6fb0'; circ(c, -12, -76, 3.4); c.fill(); rr(c, -16, -72, 8, 8, 3); c.fill();
    c.fillStyle = '#ffffff'; c.strokeStyle = '#3f6fb0'; c.lineWidth = 1.6; c.strokeRect(0, -79, 12, 14); c.fillStyle = '#3f6fb0'; c.fillRect(2, -75, 8, 1.4); c.fillRect(2, -71, 8, 1.4);
    ghSnowPile(c, -92, 0, 18); ghSnowPile(c, 90, 0, 16);
  },
  // máy cấp giấy tờ tự động có mái che nhỏ
  ghKiosk(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 3, 24, 5); c.fill();
    c.fillStyle = '#6b7685'; rr(c, -18, -62, 36, 62, 5); c.fill(); c.fillStyle = '#8a96a3'; rr(c, -18, -62, 36, 8, 4); c.fill();
    c.fillStyle = '#1f2a3a'; rr(c, -13, -50, 26, 20, 2); c.fill();
    c.fillStyle = '#3f8ee0'; for (let k = 0; k < 3; k++) { rr(c, -11 + k * 8, -47, 6, 7, 1); c.fill(); rr(c, -11 + k * 8, -38, 6, 6, 1); c.fill(); }
    c.fillStyle = '#3a4250'; c.fillRect(-10, -24, 20, 3); c.fillStyle = '#ffffff'; c.fillRect(-7, -23, 14, 8);
    c.fillStyle = '#3f6fb0'; c.fillRect(-24, -74, 48, 6); c.fillStyle = '#ffffff'; rr(c, -26, -78, 52, 5, 2); c.fill();
  },
  // tường cung: chân đá, tường gạch đỏ, mái ngói phủ tuyết
  ghWall(c) {
    c.fillStyle = 'rgba(40,50,70,.15)'; ell(c, 0, 3, 84, 6); c.fill();
    c.fillStyle = '#bdb6a6'; c.fillRect(-82, -26, 164, 26);
    c.strokeStyle = 'rgba(110,100,85,.4)'; c.lineWidth = 1; for (let y = -26; y < 0; y += 9) { c.beginPath(); c.moveTo(-82, y); c.lineTo(82, y); c.stroke(); const off = ((y + 26) / 9) % 2 ? 10 : 0; for (let x = -82 + off; x < 82; x += 20) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 9); c.stroke(); } }
    c.fillStyle = '#a8553a'; c.fillRect(-82, -54, 164, 28);
    c.strokeStyle = 'rgba(255,220,200,.25)'; for (let y = -54; y < -26; y += 5) { c.beginPath(); c.moveTo(-82, y); c.lineTo(82, y); c.stroke(); }
    c.fillStyle = '#f4efe4'; for (let x = -66; x <= 66; x += 33) { c.beginPath(); c.arc(x, -40, 6, 0, TAU); c.fill(); }
    c.fillStyle = '#4a5562'; c.beginPath(); c.moveTo(-88, -52); c.lineTo(88, -52); c.lineTo(82, -64); c.lineTo(-82, -64); c.closePath(); c.fill();
    c.fillStyle = '#3a4450'; rr(c, -84, -68, 168, 5, 2); c.fill();
    c.fillStyle = '#ffffff'; rr(c, -84, -72, 168, 6, 3); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; for (let x = -80; x < 80; x += 14) { ell(c, x + 7, -60, 6, 2.2); c.fill(); }
  },
  // cổng Gwanghwamun: bệ đá ba vòm, hai tầng lầu gỗ đỏ, mái ngói phủ tuyết, biển tên
  ghGate(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 200, 12); c.fill();
    c.fillStyle = '#cfc9bc'; c.fillRect(-190, -66, 380, 66);
    c.strokeStyle = 'rgba(110,100,85,.35)'; c.lineWidth = 1.2; for (let y = -66; y < 0; y += 11) { c.beginPath(); c.moveTo(-190, y); c.lineTo(190, y); c.stroke(); const off = ((y + 66) / 11) % 2 ? 14 : 0; for (let x = -190 + off; x < 190; x += 28) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 11); c.stroke(); } }
    for (const [ax, aw, ah] of [[-112, 38, 46], [0, 50, 56], [112, 38, 46]]) {
      c.fillStyle = '#b3ad9f'; c.beginPath(); c.arc(ax, -ah + aw / 2, aw / 2 + 4, Math.PI, 0); c.lineTo(ax + aw / 2 + 4, 0); c.lineTo(ax - aw / 2 - 4, 0); c.closePath(); c.fill();
      c.fillStyle = '#3a3028'; c.beginPath(); c.moveTo(ax - aw / 2, 0); c.lineTo(ax - aw / 2, -ah + aw / 2); c.arc(ax, -ah + aw / 2, aw / 2, Math.PI, 0); c.lineTo(ax + aw / 2, 0); c.closePath(); c.fill();
      c.fillStyle = '#e8e4da'; c.fillRect(ax - aw / 2 + 5, -12, aw - 10, 12);
      c.fillStyle = '#9a3a2a'; c.fillRect(ax - aw / 2, -ah + aw / 2, 5, ah - aw / 2); c.fillRect(ax + aw / 2 - 5, -ah + aw / 2, 5, ah - aw / 2);
      if (!ax) { c.fillStyle = '#d6a650'; c.beginPath(); c.arc(ax, -ah + aw / 2, aw / 2 - 6, Math.PI * 1.15, Math.PI * 1.85); c.lineWidth = 3; c.strokeStyle = '#d6a650'; c.stroke(); }
    }
    c.fillStyle = '#ffffff'; rr(c, -194, -70, 388, 7, 3); c.fill();
    // tầng dưới: cột đỏ, xà xanh, hoa văn dancheong
    c.fillStyle = '#9a3a2a'; for (const x of [-150, -90, -30, 30, 90, 150]) c.fillRect(x - 5, -98, 10, 30);
    c.fillStyle = '#2f6a5a'; c.fillRect(-160, -104, 320, 8);
    c.fillStyle = '#d6a650'; for (let x = -154; x <= 154; x += 14) c.fillRect(x - 2, -103, 4, 6);
    c.fillStyle = '#e5484d'; for (let x = -147; x <= 154; x += 28) c.fillRect(x - 1.5, -102, 3, 4);
    dgRoof(c, 0, -102, 344, 30, '#4a5562'); ghRoofSnow(c, 0, -102, 344, 30);
    // tầng trên
    c.fillStyle = '#9a3a2a'; for (const x of [-96, -48, 48, 96]) c.fillRect(x - 4, -158, 8, 28);
    c.fillStyle = '#2f6a5a'; c.fillRect(-106, -162, 212, 7); c.fillStyle = '#d6a650'; for (let x = -100; x <= 100; x += 14) c.fillRect(x - 2, -161, 4, 5);
    c.fillStyle = '#3a2a20'; rr(c, -40, -158, 80, 26, 3); c.fill(); c.strokeStyle = '#d6a650'; c.lineWidth = 2; rr(c, -40, -158, 80, 26, 3); c.stroke();
    koSign(c, 0, -145, 72, 20, '#1f1a1d', '#e8c36a', '광화문', 14);
    dgRoof(c, 0, -160, 240, 34, '#4a5562'); ghRoofSnow(c, 0, -160, 240, 34);
    c.fillStyle = '#ffffff'; rr(c, -92, -200, 184, 6, 3); c.fill();
  },
  // mái điện Geunjeongjeon nhô lên sau tường cung
  ghHallRoof(c) {
    c.fillStyle = '#bdb6a6'; c.fillRect(-120, -64, 240, 24);
    c.fillStyle = '#9a3a2a'; for (const x of [-100, -60, -20, 20, 60, 100]) c.fillRect(x - 4, -80, 8, 20);
    c.fillStyle = '#2f6a5a'; c.fillRect(-110, -84, 220, 6);
    dgRoof(c, 0, -82, 260, 28, '#4a5562'); ghRoofSnow(c, 0, -82, 260, 28);
    c.fillStyle = '#9a3a2a'; for (const x of [-64, -32, 32, 64]) c.fillRect(x - 3, -128, 6, 20);
    c.fillStyle = '#2f6a5a'; c.fillRect(-74, -132, 148, 5); c.fillStyle = '#d6a650'; for (let x = -70; x <= 70; x += 12) c.fillRect(x - 1.5, -131, 3, 4);
    dgRoof(c, 0, -130, 196, 32, '#4a5562'); ghRoofSnow(c, 0, -130, 196, 32);
    c.fillStyle = '#ffffff'; rr(c, -72, -167, 144, 5, 3); c.fill();
  },
  // tượng haechi bằng đá trên bệ
  ghHaechi(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 3, 38, 6); c.fill();
    c.fillStyle = '#a8a294'; c.fillRect(-32, -22, 64, 22); c.fillStyle = '#bdb6a6'; c.fillRect(-34, -26, 68, 6);
    c.fillStyle = '#ffffff'; rr(c, -35, -29, 70, 4, 2); c.fill();
    c.fillStyle = '#c9c2b2';
    c.beginPath(); c.moveTo(-24, -26); c.lineTo(-22, -52); c.quadraticCurveTo(-4, -60, 14, -54); c.lineTo(22, -26); c.closePath(); c.fill();
    c.fillStyle = '#b3ac9c'; c.fillRect(-22, -40, 8, 14); c.fillRect(12, -40, 8, 14);
    c.fillStyle = '#d2cbbb'; circ(c, 10, -66, 16); c.fill();
    c.fillStyle = '#b3ac9c'; for (const [dx, dy] of [[-4, -78], [4, -82], [14, -82], [22, -76], [24, -66], [-6, -68]]) { circ(c, 10 + dx * .7, dy, 5); c.fill(); }
    c.fillStyle = '#c9c2b2'; c.beginPath(); c.moveTo(6, -84); c.lineTo(10, -96); c.lineTo(14, -84); c.closePath(); c.fill();
    c.fillStyle = '#5d564a'; circ(c, 4, -66, 2.4); c.fill(); circ(c, 16, -66, 2.4); c.fill();
    c.strokeStyle = '#5d564a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(2, -58); c.quadraticCurveTo(10, -54, 18, -58); c.stroke();
    c.fillStyle = '#b3ac9c'; c.beginPath(); c.moveTo(-24, -48); c.quadraticCurveTo(-36, -60, -30, -72); c.quadraticCurveTo(-26, -60, -20, -54); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.9)'; ell(c, 10, -80, 12, 3); c.fill(); ell(c, -4, -56, 16, 3); c.fill();
  },
  // xe bánh cá: mái bạt đỏ, khuôn bánh hình cá, khay bánh vàng
  ghBungeoStall(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 76, 8); c.fill();
    c.fillStyle = '#8a96a3'; c.fillRect(-60, -42, 120, 42); c.fillStyle = '#6b7685'; c.fillRect(-60, -10, 120, 4);
    c.fillStyle = '#3a4250'; circ(c, -40, 0, 6); c.fill(); circ(c, 40, 0, 6); c.fill();
    c.fillStyle = '#3a3a42'; rr(c, -54, -54, 64, 12, 3); c.fill();
    for (let k = 0; k < 5; k++) { const x = -48 + k * 12; c.fillStyle = '#1f1f24'; ell(c, x + 4, -49, 5, 3); c.fill(); }
    c.fillStyle = '#c9a888'; rr(c, 14, -54, 42, 12, 2); c.fill();
    const fish = (x, y) => { c.fillStyle = '#d9963a'; ell(c, x, y, 6, 3.4); c.fill(); c.beginPath(); c.moveTo(x + 5, y); c.lineTo(x + 9, y - 3); c.lineTo(x + 9, y + 3); c.closePath(); c.fill(); c.fillStyle = '#b8742a'; circ(c, x - 3, y - .6, .8); c.fill(); c.strokeStyle = '#b8742a'; c.lineWidth = .7; c.beginPath(); c.moveTo(x - 1, y - 2); c.lineTo(x + 1, y + 2); c.moveTo(x + 2, y - 2); c.lineTo(x + 4, y + 2); c.stroke(); };
    for (const [x, y] of [[20, -50], [32, -50], [44, -50], [26, -46], [38, -46]]) fish(x, y);
    c.strokeStyle = '#d6dde5'; c.lineWidth = 2; for (const x of [-60, 60]) { c.beginPath(); c.moveTo(x, -42); c.lineTo(x, -96); c.stroke(); }
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(-70, -92); c.lineTo(70, -92); c.lineTo(64, -110); c.lineTo(-64, -110); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(-70 + k * 20, -92); c.lineTo(-60 + k * 20, -92); c.lineTo(-60 + k * 20 + 1, -86); c.quadraticCurveTo(-65 + k * 20, -82, -70 + k * 20, -86); c.closePath(); c.fill(); }
    c.fillStyle = '#ffffff'; rr(c, -66, -116, 132, 7, 3); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, -40, -86, 80, 22, 4); c.fill();
    koSign(c, 0, -75, 72, 18, '#ffd24a', '#7a3a1a', '붕어빵', 14);
  },
  // xe hạt dẻ nướng: lò trống đen, hạt dẻ trên vỉ, túi giấy
  ghGunbamStall(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 60, 7); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(-48, -34, 96, 34); c.fillStyle = '#6b4226'; c.fillRect(-48, -10, 96, 4);
    c.fillStyle = '#3a4250'; circ(c, -32, 0, 5); c.fill(); circ(c, 32, 0, 5); c.fill();
    c.fillStyle = '#2b2b30'; rr(c, -40, -60, 50, 26, 10); c.fill(); c.fillStyle = '#44444c'; ell(c, -15, -60, 25, 6); c.fill();
    c.fillStyle = '#ff6a2a'; rr(c, -30, -46, 30, 6, 3); c.fill();
    c.fillStyle = '#6b3a1a'; for (const [x, y] of [[-30, -62], [-22, -64], [-14, -61], [-6, -63], [-26, -58], [-18, -59], [-10, -58], [-2, -60]]) { ell(c, x, y, 3.4, 2.6); c.fill(); }
    c.fillStyle = '#e0c49a'; for (const x of [18, 30, 42]) { c.fillRect(x - 5, -48, 10, 14); } c.fillStyle = '#6b3a1a'; for (const x of [18, 30, 42]) { circ(c, x, -48, 3); c.fill(); }
    c.strokeStyle = '#d6dde5'; c.lineWidth = 2; for (const x of [-48, 48]) { c.beginPath(); c.moveTo(x, -34); c.lineTo(x, -88); c.stroke(); }
    c.fillStyle = '#f2b33d'; c.beginPath(); c.moveTo(-58, -84); c.lineTo(58, -84); c.lineTo(52, -100); c.lineTo(-52, -100); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; rr(c, -54, -106, 108, 7, 3); c.fill();
    koSign(c, 0, -70, 52, 18, '#6b3a1a', '#ffd24a', '군밤', 13);
  },
  // điểm sẻ chia than tổ ong: lều trắng, chồng than, thùng quyên góp đỏ có trái tim
  ghBriquettePoint(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 118, 10); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; for (const x of [-100, 100]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, -86); c.stroke(); }
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-110, -82); c.lineTo(110, -82); c.lineTo(80, -118); c.lineTo(-80, -118); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(-110, -86, 220, 8);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(0, -94); c.bezierCurveTo(-14, -104, -10, -116, 0, -110); c.bezierCurveTo(10, -116, 14, -104, 0, -94); c.fill();
    ghSnowPile(c, -60, -118, 16); ghSnowPile(c, 50, -118, 14);
    // pallet than
    c.fillStyle = '#a8703f'; c.fillRect(-92, -6, 96, 6);
    for (let r0 = 0; r0 < 4; r0++) for (let k = 0; k < 6 - r0; k++) ghBriq(c, -84 + k * 16 + r0 * 8, -6 - r0 * 13, 1.05);
    // bàn và thùng quyên góp
    c.fillStyle = '#c9d2dc'; c.fillRect(22, -30, 72, 6); c.fillStyle = '#8a96a3'; c.fillRect(26, -24, 4, 24); c.fillRect(86, -24, 4, 24);
    c.fillStyle = '#c9382e'; rr(c, 40, -60, 36, 30, 4); c.fill(); c.fillStyle = '#1f1a1d'; c.fillRect(50, -58, 16, 3);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(58, -36); c.bezierCurveTo(48, -44, 51, -53, 58, -48); c.bezierCurveTo(65, -53, 68, -44, 58, -36); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 80, -40, 10, 10, 2); c.fill();
  },
  // tượng vua Sejong ngồi trên bệ, trước bệ có hồn thiên nghi, đồng hồ mặt trời và vũ lượng kế
  ghSejong(c) {
    c.fillStyle = 'rgba(40,50,70,.22)'; ell(c, 0, 6, 96, 12); c.fill();
    c.fillStyle = '#9a958a'; c.fillRect(-84, -20, 168, 20); c.fillStyle = '#b3ad9f'; c.fillRect(-72, -60, 144, 40); c.fillStyle = '#c9c4b8'; c.fillRect(-76, -64, 152, 6);
    c.fillStyle = '#ffffff'; rr(c, -86, -24, 172, 5, 2); c.fill(); rr(c, -78, -68, 156, 5, 2); c.fill();
    // ngai vàng và vua ngồi cầm sách (tượng đồng mạ vàng)
    c.fillStyle = '#7a5a22'; rr(c, -30, -134, 60, 58, 10); c.fill(); c.fillStyle = '#8a6a2a'; rr(c, -46, -86, 92, 22, 6); c.fill();
    c.fillStyle = '#c99a3a'; c.beginPath(); c.moveTo(-20, -116); c.quadraticCurveTo(-30, -100, -40, -70); c.lineTo(40, -70); c.quadraticCurveTo(30, -100, 20, -116); c.quadraticCurveTo(0, -122, -20, -116); c.closePath(); c.fill();
    c.fillStyle = '#b8862a'; c.beginPath(); c.moveTo(6, -116); c.quadraticCurveTo(22, -100, 36, -70); c.lineTo(40, -70); c.quadraticCurveTo(30, -100, 20, -116); c.closePath(); c.fill();
    c.fillStyle = '#d9aa4a'; ell(c, -18, -72, 18, 7); c.fill(); ell(c, 18, -72, 18, 7); c.fill();
    c.fillStyle = '#b8862a'; c.fillRect(-34, -70, 26, 10); c.fillRect(8, -70, 26, 10); c.fillStyle = '#8a6a2a'; c.fillRect(-36, -62, 30, 4); c.fillRect(6, -62, 30, 4);
    c.strokeStyle = '#a8782a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-12, -114); c.lineTo(0, -98); c.lineTo(12, -114); c.stroke();
    c.fillStyle = '#e0b850'; c.beginPath(); c.arc(0, -86, 7, 0, TAU); c.fill(); c.strokeStyle = '#a8782a'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, -86, 4, 0, TAU); c.stroke();
    c.save(); c.translate(12, -92); c.rotate(-.35); c.fillStyle = '#f2e0a0'; c.fillRect(-10, -7, 20, 13); c.fillStyle = '#c99a3a'; c.fillRect(-1, -7, 2, 13); c.fillStyle = '#d9b860'; c.fillRect(-9, -5, 7, 1); c.fillRect(2, -5, 7, 1); c.restore();
    c.fillStyle = '#c99a3a'; ell(c, 5, -88, 6, 4); c.fill(); ell(c, 20, -96, 5, 4); c.fill();
    c.fillStyle = '#d9aa4a'; circ(c, 0, -128, 13); c.fill(); c.fillStyle = '#c99a3a'; c.beginPath(); c.arc(0, -128, 13, -Math.PI * .3, Math.PI * .5); c.lineTo(0, -128); c.closePath(); c.fill();
    c.fillStyle = '#8a6a2a'; c.beginPath(); c.arc(0, -134, 12, Math.PI, 0); c.fill(); c.fillRect(-12, -136, 24, 4);
    c.fillStyle = '#7a5a22'; ell(c, -9, -148, 5, 7); c.fill(); ell(c, 9, -148, 5, 7); c.fill();
    c.fillStyle = '#9a7a2a'; circ(c, -5, -127, 1.5); c.fill(); circ(c, 5, -127, 1.5); c.fill();
    c.fillStyle = '#a8782a'; c.beginPath(); c.moveTo(-4, -119); c.quadraticCurveTo(0, -110, 4, -119); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.92)'; ell(c, 0, -146, 13, 3); c.fill(); ell(c, -22, -118, 9, 2.4); c.fill(); ell(c, 22, -118, 9, 2.4); c.fill(); ell(c, -18, -78, 12, 2.4); c.fill(); ell(c, 18, -78, 12, 2.4); c.fill();
    // ba khí cụ khoa học bằng đồng
    c.strokeStyle = '#8a6a3a'; c.lineWidth = 2.4; circ(c, -58, -36, 12); c.stroke(); c.beginPath(); c.ellipse(-58, -36, 12, 5, .5, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(-58, -36, 5, 12, .3, 0, TAU); c.stroke();
    c.fillStyle = '#8a6a3a'; c.fillRect(-60, -24, 4, 18); rr(c, -68, -8, 20, 6, 2); c.fill();
    c.fillStyle = '#8a6a3a'; c.beginPath(); c.arc(0, -22, 12, 0, Math.PI); c.fill(); c.fillRect(-2, -10, 4, 6);
    c.fillStyle = '#7a5a2a'; rr(c, 50, -32, 14, 26, 3); c.fill(); c.fillStyle = '#a07a40'; ell(c, 57, -32, 7, 2.4); c.fill(); c.fillStyle = '#9a958a'; c.fillRect(46, -8, 22, 6);
  },
  // tượng đô đốc Yi Sun-sin đứng cầm gươm trên bệ cao, trước bệ có mô hình thuyền rùa
  ghIsunsin(c) {
    c.fillStyle = 'rgba(40,50,70,.22)'; ell(c, 0, 6, 80, 12); c.fill();
    c.fillStyle = '#9a958a'; c.fillRect(-64, -20, 128, 20); c.fillStyle = '#b3ad9f'; c.fillRect(-34, -110, 68, 90); c.fillStyle = '#c9c4b8'; c.fillRect(-40, -116, 80, 8);
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-30, -106, 8, 84);
    c.fillStyle = '#ffffff'; rr(c, -66, -24, 132, 5, 2); c.fill(); rr(c, -42, -120, 84, 5, 2); c.fill();
    // tượng đồng xanh đậm
    const br = '#4a5a52', br2 = '#5f7268';
    c.fillStyle = br; c.beginPath(); c.moveTo(-18, -116); c.lineTo(-14, -160); c.lineTo(14, -160); c.lineTo(18, -116); c.closePath(); c.fill();
    c.fillStyle = br2; rr(c, -16, -186, 32, 30, 8); c.fill();
    c.fillStyle = br; for (let k = 0; k < 4; k++) c.fillRect(-15, -178 + k * 6, 30, 2);
    c.fillStyle = br2; rr(c, -24, -184, 10, 26, 4); c.fill(); rr(c, 14, -184, 10, 26, 4); c.fill();
    c.fillStyle = '#3a4a42'; c.fillRect(-3, -160, 6, 42); c.fillStyle = '#6f8278'; c.fillRect(-10, -162, 20, 4);
    c.fillStyle = br2; circ(c, 0, -198, 12); c.fill();
    c.fillStyle = br; c.beginPath(); c.arc(0, -202, 13, Math.PI, 0); c.fill(); c.fillRect(-2, -222, 4, 10); circ(c, 0, -224, 3); c.fill();
    c.fillStyle = '#3a4a42'; circ(c, -4, -197, 1.4); c.fill(); circ(c, 4, -197, 1.4); c.fill();
    c.fillStyle = 'rgba(255,255,255,.92)'; ell(c, 0, -214, 11, 3); c.fill(); ell(c, -20, -186, 6, 2); c.fill(); ell(c, 20, -186, 6, 2); c.fill();
    // mô hình thuyền rùa
    c.save(); c.translate(-2, -24);
    c.fillStyle = '#5a4a32'; c.beginPath(); c.moveTo(-30, -4); c.lineTo(30, -4); c.lineTo(24, 4); c.lineTo(-24, 4); c.closePath(); c.fill();
    c.fillStyle = '#4a5a4a'; c.beginPath(); c.moveTo(-30, -4); c.quadraticCurveTo(0, -30, 30, -4); c.closePath(); c.fill();
    c.fillStyle = '#9aa0a8'; for (let k = 0; k < 7; k++) { const x = -22 + k * 7.3, y = -4 - Math.sin((x + 30) / 60 * Math.PI) * 13; c.beginPath(); c.moveTo(x - 1.4, y + 1); c.lineTo(x, y - 4); c.lineTo(x + 1.4, y + 1); c.closePath(); c.fill(); }
    c.fillStyle = '#7a3a2a'; c.beginPath(); c.moveTo(30, -4); c.lineTo(34, -14); c.lineTo(38, -10); c.lineTo(34, -2); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; ell(c, 0, -16, 10, 2.4); c.fill();
    c.restore();
  },
  // cổng đèn của lễ hội ánh sáng: khung vòm, đèn lồng treo (bóng đèn nhấp nháy vẽ ở cảnh động)
  ghLightArch(c) {
    c.fillStyle = 'rgba(40,50,70,.16)'; ell(c, 0, 4, 106, 8); c.fill();
    c.strokeStyle = '#6b7685'; c.lineWidth = 5; c.beginPath(); c.moveTo(-96, 0); c.lineTo(-96, -92); c.arc(0, -92, 96, Math.PI, 0, false); c.lineTo(96, 0); c.stroke();
    c.strokeStyle = '#8a96a3'; c.lineWidth = 2; c.beginPath(); c.moveTo(-86, 0); c.lineTo(-86, -92); c.arc(0, -92, 86, Math.PI, 0, false); c.lineTo(86, 0); c.stroke();
    for (const s of [-1, 1]) { c.fillStyle = '#3a4250'; rr(c, s * 91 - 10, -8, 20, 10, 3); c.fill(); }
    const lan = (x, y, col) => { c.strokeStyle = '#8a96a3'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y - 16); c.lineTo(x, y - 8); c.stroke(); c.fillStyle = col; ell(c, x, y, 7, 9); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, x - 2, y - 2, 2.4, 4); c.fill(); c.fillStyle = '#d6a650'; c.fillRect(x - 3, y - 10, 6, 2); c.fillRect(x - 3, y + 8, 6, 2); };
    for (const [x, col] of [[-60, '#e5484d'], [-30, '#ffd24a'], [0, '#3f8ee0'], [30, '#2bb35a'], [60, '#ff9ac1']]) lan(x, -150 + Math.abs(x) * .5, col);
    c.fillStyle = '#ffffff'; for (const s of [-1, 1]) { rr(c, s * 96 - 6, -96, 12, 4, 2); c.fill(); }
  },
  // người tuyết đội mũ len, quàng khăn đỏ
  ghSnowman(c) {
    c.fillStyle = 'rgba(80,100,130,.2)'; ell(c, 0, 3, 24, 6); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 0, -16, 18); c.fill(); circ(c, 0, -44, 13); c.fill();
    c.fillStyle = 'rgba(150,170,200,.3)'; ell(c, 6, -10, 12, 8); c.fill();
    c.fillStyle = '#e5484d'; rr(c, -12, -34, 24, 6, 3); c.fill(); c.fillRect(4, -32, 6, 14);
    c.fillStyle = '#2b2128'; circ(c, -4, -46, 1.8); c.fill(); circ(c, 4, -46, 1.8); c.fill(); for (const y of [-22, -14, -6]) { circ(c, 0, y, 1.8); c.fill(); }
    c.fillStyle = '#ff8a1f'; c.beginPath(); c.moveTo(0, -43); c.lineTo(9, -41); c.lineTo(0, -39); c.closePath(); c.fill();
    c.fillStyle = '#3f6fb0'; c.beginPath(); c.arc(0, -52, 11, Math.PI, 0); c.fill(); c.fillStyle = '#ffffff'; circ(c, 0, -64, 3.4); c.fill(); c.fillStyle = '#2f5a90'; c.fillRect(-11, -54, 22, 4);
    c.strokeStyle = '#6b4226'; c.lineWidth = 2; c.beginPath(); c.moveTo(-16, -24); c.lineTo(-28, -34); c.moveTo(16, -24); c.lineTo(28, -32); c.stroke();
  },
  // chim chào mào tai nâu: thân xám, má nâu, đuôi dài, nhảy lò cò khi đi
  jikbakguri(c, t, moving) {
    const hop = moving ? Math.abs(Math.sin(t * 10)) * 4 : 0, peck = !moving && Math.sin(t * .9) > .6;
    c.fillStyle = 'rgba(30,30,40,.18)'; ell(c, 0, 1, 10, 2.6); c.fill();
    c.save(); c.translate(0, -hop);
    c.strokeStyle = '#5d4a3a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-2, -4); c.lineTo(-3, 0); c.moveTo(2, -4); c.lineTo(2, 0); c.stroke();
    c.fillStyle = '#6b7280'; c.beginPath(); c.moveTo(-6, -9); c.lineTo(-20, -4 + Math.sin(t * 3) * .8); c.lineTo(-19, -1 + Math.sin(t * 3) * .8); c.lineTo(-4, -6); c.closePath(); c.fill();
    c.fillStyle = '#8a909a'; ell(c, 0, -9, 8, 5.6); c.fill();
    c.fillStyle = '#a8aeb6'; ell(c, 1, -7, 5.6, 3.4); c.fill();
    c.fillStyle = '#6b7280'; ell(c, -2, -10, 5.4, 3.4); c.fill();
    const hx = peck ? 8 : 6, hy = peck ? -8 : -15;
    c.fillStyle = '#7a808a'; circ(c, hx, hy, 4.6); c.fill();
    c.fillStyle = '#5a606a'; c.beginPath(); c.moveTo(hx - 4, hy - 2); c.lineTo(hx - 6, hy - 7); c.lineTo(hx, hy - 4); c.closePath(); c.fill();
    c.fillStyle = '#a0603a'; ell(c, hx + 1, hy + 1.4, 2.6, 1.8); c.fill();
    c.fillStyle = '#1f1a1d'; circ(c, hx + 1.6, hy - 1, .9); c.fill();
    c.fillStyle = '#2b2b30'; c.beginPath(); c.moveTo(hx + 4, hy - 1); c.lineTo(hx + 8, hy); c.lineTo(hx + 4, hy + 1); c.closePath(); c.fill();
    c.restore();
  }
});
