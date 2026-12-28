// Hình vẽ cho Vùng 32 (Mokpo thành phố cảng giữa mùa đông): bà Seonhee nhà ngoại giao về hưu quàng khăn đỏ xách túi,
// chị Thu người Việt mặc áo dài đỏ quàng khăn vàng đeo thẻ phiên dịch, chú Daeho ngư dân mặc áo phao cam đội mũ len,
// thầy Seokjin giáo viên lịch sử đeo kính ôm sách, chú Jeonghun thuyền trưởng đội mũ thuyền trưởng thắt cà vạt;
// bảo tàng lịch sử cận đại gạch đỏ, trung tâm đa văn hóa có tranh tường bàn tay, nhà giao lưu quốc tế có hàng cột cờ,
// sạp đồ khô treo cá vàng khô, bể bạch tuộc, quán cá đuối, trạm cáp treo, bến tàu khách mái sóng, ống nhòm ngắm đảo,
// xe trà thanh yên, đá Gatbawi, giàn phơi rong biển, cọc buộc tàu, tàu cá, tàu khách, cây trà mi hoa đỏ, cabin cáp treo, chim cốc
Object.assign(LOOK, {
  diplomatyoo: { skin: '#efc8ab', hair: '#dcd6ce', style: 'bob', top: '#2f3a55', bot: '#3a3440', muffler: '#c94a5a', bag: '#6b4a30' },
  mentorthu: { skin: '#e8b996', hair: '#1f1a1d', style: 'long', top: '#c9343f', bot: '#ffffff', aodai: '#c9343f', muffler: '#ffd24a', lanyard: '#3f8ee0' },
  fisherseo: { skin: '#c98f6a', hair: '#3a3030', style: 'short', top: '#3a4a5a', bot: '#2b3a55', vest: '#ff7a1a', beanie: '#c94a3a' },
  teacherbang: { skin: '#f1cdb3', hair: '#2b2020', style: 'short', top: '#6b5a4a', bot: '#3a3440', glasses: true, muffler: '#3a5a8a', book: true },
  captainmo: { skin: '#d9a27a', hair: '#3a3030', style: 'short', top: '#1f2a44', bot: '#1f2a44', shirt: true, tie: '#c9a020', capthat: true },
  mpc1: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#e8e2d6', bot: '#3a3440', puffer: true, muffler: '#3f8ee0', bag: '#c94a5a' },
  mpc2: { skin: '#e2b08c', hair: '#231c1c', style: 'short', top: '#2f5a44', bot: '#3a4250', puffer: true, beanie: '#ffd24a', phone: true },
  mpc3: { skin: '#e8b996', hair: '#1f1a1d', style: 'pony', top: '#b38cf0', bot: '#2b2f36', puffer: true, pack: '#2bb35a' },
  mpc4: { skin: '#d9a27a', hair: '#dcd6ce', style: 'short', top: '#5a4a3a', bot: '#3a3440', cane: true, beanie: '#6b4a30', muffler: '#9a948a' },
  mpc5: { skin: '#efc39f', hair: '#3a2420', style: 'bob', top: '#ff9f43', bot: '#2b2f36', puffer: true, earmuff: '#ffffff', bag: '#6b4a30' },
  mpc6: { skin: '#c98f6a', hair: '#2b2020', style: 'short', top: '#3a5a7a', bot: '#2b3a55', vest: '#ffd24a', beanie: '#3a4a6a' },
  mpc7: { skin: '#f9d8c2', hair: '#2b2020', style: 'pig', top: '#ff6b8a', bot: '#3a4250', kid: true, puffer: true, beanie: '#ffffff' },
  mps1: { skin: '#e8b996', hair: '#3a3030', style: 'bun', top: '#8a3a3a', bot: '#3a3440', apron: '#3f6fb0', beanie: '#c9a888' },
  mps2: { skin: '#f1cdb3', hair: '#4a2e24', style: 'bob', top: '#2f6b4f', bot: '#3a3440', apron: '#ffd24a', muffler: '#ffffff' },
  mps3: { skin: '#d9a27a', hair: '#231c1c', style: 'short', top: '#4a5a6a', bot: '#2b3a55', apron: '#e5484d', beanie: '#2b2f36' },
  mpk1: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#3f8ee0', bot: '#3a4250', kid: true, puffer: true, beanie: '#e5484d', snowball: true },
  mpk2: { skin: '#e8b996', hair: '#1f1a1d', style: 'pig', top: '#ffd24a', bot: '#3a4250', kid: true, puffer: true, earmuff: '#ff9ac1', snowball: true }
});

// thêm đồ: tà áo dài, mũ thuyền trưởng
const _chibiBaseMP = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBaseMP(c, L, dir, t, walk);
  if (!(L.aodai || L.capthat)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  const sw = walk ? Math.sin(t * 10) : 0;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.aodai) {
    const col = L.aodai, dk = shade(col, -.2);
    if (side) {
      for (const [x0, k] of [[-5.5, -1], [.5, 1]]) {
        const fl = sw * 1.6 * k;
        c.fillStyle = k < 0 ? dk : col; c.beginPath(); c.moveTo(x0, by - 17); c.lineTo(x0 + 5, by - 17); c.lineTo(x0 + 6 + fl, by - 4); c.lineTo(x0 - 1 + fl, by - 4); c.closePath(); c.fill();
      }
    } else {
      c.fillStyle = back ? dk : col; c.beginPath(); c.moveTo(-6.5, by - 17); c.lineTo(6.5, by - 17); c.lineTo(7.5, by - 4); c.quadraticCurveTo(0, by - 2.6, -7.5, by - 4); c.closePath(); c.fill();
      if (!back) { c.fillStyle = '#ffd24a'; for (const [x, y] of [[-2.6, -13], [2.8, -10], [-1.2, -7], [3.2, -5.6]]) { circ(c, x, by + y, 1.1); c.fill(); } c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(-1, by - 16, 2, 11); }
    }
  }
  if (L.capthat) {
    c.fillStyle = '#ffffff'; ell(c, side ? -1 : 0, hy - 13.5, 15.5, 6.4); c.fill();
    c.fillStyle = '#e6e8ec'; ell(c, side ? -1 : 0, hy - 11.5, 14, 3); c.fill();
    c.fillStyle = '#1f2a44'; rr(c, -12.5, hy - 12, 25, 4.4, 1.5); c.fill();
    if (!back) {
      c.fillStyle = '#14182a'; if (side) ell(c, 8, hy - 7.6, 8.6, 2.2); else ell(c, 0, hy - 7.4, 10.5, 2.6); c.fill();
      c.fillStyle = '#d9a020'; circ(c, side ? 4 : 0, hy - 13.6, 2.2); c.fill(); c.strokeStyle = '#d9a020'; c.lineWidth = .9; c.beginPath(); c.moveTo((side ? 4 : 0) - 5, hy - 10.4); c.lineTo((side ? 4 : 0) + 5, hy - 10.4); c.stroke();
    }
  }
  c.restore();
};

// ───── hàm vẽ dùng chung ─────
// cờ chung chung, cố ý không giống cờ nước nào: nền một màu với hình trái đất, trái tim, sóng, mặt trời mọc hoặc ba chấm
function mpFlag(c, x, y, w, h, k) {
  const m = k % 5, cx = x + w / 2, cy = y + h / 2;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = ['#5aa6e0', '#8a5ad0', '#ff9f43', '#2bb38a', '#3a4a8a'][m]; c.fillRect(x, y, w, h);
  c.strokeStyle = '#ffffff'; c.fillStyle = '#ffffff'; c.lineWidth = Math.max(.8, h * .07);
  if (m === 0) { const R = h * .3; circ(c, cx, cy, R); c.stroke(); ell(c, cx, cy, R * .45, R); c.stroke(); c.beginPath(); c.moveTo(cx - R, cy); c.lineTo(cx + R, cy); c.stroke(); }
  else if (m === 1) { const k = h * .3; c.beginPath(); c.moveTo(cx, cy + k); c.bezierCurveTo(cx - k * 1.6, cy - k * .1, cx - k * .7, cy - k * 1.3, cx, cy - k * .4); c.bezierCurveTo(cx + k * .7, cy - k * 1.3, cx + k * 1.6, cy - k * .1, cx, cy + k); c.fill(); }
  else if (m === 2) { c.lineWidth = h * .12; c.beginPath(); c.moveTo(x, cy + h * .08); for (let i = 0; i <= 8; i++) c.lineTo(x + i * w / 8, cy + Math.sin(i * 1.4) * h * .14); c.stroke(); }
  else if (m === 3) { c.beginPath(); c.arc(cx, y + h, h * .36, Math.PI, 0); c.fill(); for (let i = 0; i < 5; i++) { const a = Math.PI + (i + .5) * Math.PI / 5; c.beginPath(); c.moveTo(cx + Math.cos(a) * h * .44, y + h + Math.sin(a) * h * .44); c.lineTo(cx + Math.cos(a) * h * .58, y + h + Math.sin(a) * h * .58); c.stroke(); } }
  else { for (const dx of [-1, 0, 1]) { circ(c, cx + dx * w * .22, cy, h * .1); c.fill(); } }
  c.restore(); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = .8; c.strokeRect(x, y, w, h);
}
// cờ Thái Cực (giản lược)
function mpTaegeuk(c, x, y, w) {
  const h = w * 2 / 3, cx = x + w / 2, cy = y + h / 2, r = h * .25;
  c.fillStyle = '#ffffff'; c.fillRect(x, y, w, h); c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = .8; c.strokeRect(x, y, w, h);
  c.fillStyle = '#d42a3a'; c.beginPath(); c.arc(cx, cy, r, Math.PI, 0); c.fill();
  c.fillStyle = '#1f4aa8'; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI); c.fill();
  c.fillStyle = '#d42a3a'; circ(c, cx - r / 2, cy, r / 2); c.fill(); c.fillStyle = '#1f4aa8'; circ(c, cx + r / 2, cy, r / 2); c.fill();
  c.fillStyle = '#1f1a1d';
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    c.save(); c.translate(cx + sx * w * .33, cy + sy * h * .3); c.rotate(sx * sy > 0 ? .6 : -.6);
    for (let k = -1; k <= 1; k++) c.fillRect(-w * .07, k * h * .055 - h * .018, w * .14, h * .036); c.restore();
  }
}
// cờ đỏ sao vàng
function mpVnFlag(c, x, y, w) {
  const h = w * 2 / 3; c.fillStyle = '#d42a3a'; c.fillRect(x, y, w, h); star(c, x + w / 2, y + h / 2, h * .3, h * .12, '#ffd24a');
}
// mảng tường gạch đỏ
function mpBricks(c, x, y, w, h, base) {
  c.fillStyle = base; c.fillRect(x, y, w, h);
  c.strokeStyle = 'rgba(70,25,15,.3)'; c.lineWidth = 1;
  for (let yy = y + 6, row = 0; yy < y + h; yy += 6, row++) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); for (let xx = x + (row % 2) * 6; xx < x + w; xx += 12) { c.beginPath(); c.moveTo(xx, yy - 6); c.lineTo(xx, yy); c.stroke(); } }
}
// cabin cáp treo treo dưới dây (điểm (0,0) là chỗ móc lên dây)
function mpGondola(c, col) {
  c.strokeStyle = '#4a4f5a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 8); c.stroke(); c.fillStyle = '#4a4f5a'; c.fillRect(-3, -1.5, 6, 3);
  c.fillStyle = col; rr(c, -8, 8, 16, 13, 3.5); c.fill();
  c.fillStyle = '#cfe4f2'; rr(c, -6.4, 10, 12.8, 6, 1.6); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-6, 10.4, 3, 5);
  c.fillStyle = shade(col, -.25); c.fillRect(-8, 18, 16, 3);
}
// một con cá nhỏ trong biểu tượng
function mpFish(c, x, y, s, col, dir = 1) {
  c.save(); c.translate(x, y); c.scale(dir * s, s);
  c.fillStyle = col; ell(c, 0, 0, 10, 5); c.fill(); c.beginPath(); c.moveTo(-8, 0); c.lineTo(-15, -5); c.lineTo(-15, 5); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, 1, -1.6, 6, 1.6); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, 6, -1, 1.2); c.fill();
  c.restore();
}

Object.assign(ICONS, {
  // ── Ngoại giao và quan hệ quốc tế ──
  mpdiplomacy(c) {
    shadow(c, 48, 112);
    c.fillStyle = '#5aa6e0'; circ(c, 60, 46, 36); c.fill();
    c.fillStyle = '#5ad18a'; for (const [x, y, w, h] of [[44, 34, 13, 9], [70, 54, 11, 13], [58, 24, 8, 4], [40, 60, 7, 6], [80, 34, 6, 5]]) { ell(c, x, y, w, h); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.4; ell(c, 60, 46, 36, 12); c.stroke(); ell(c, 60, 46, 14, 36); c.stroke();
    c.fillStyle = '#2f3a55'; rr(c, 4, 78, 42, 18, 7); c.fill(); c.fillStyle = '#7a8692'; rr(c, 74, 78, 42, 18, 7); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(40, 79, 5, 16); c.fillRect(75, 79, 5, 16);
    c.fillStyle = '#f1cdb3'; ell(c, 54, 87, 12, 8.6); c.fill(); c.fillStyle = '#c98f6a'; ell(c, 67, 85, 12, 7.6); c.fill();
    c.strokeStyle = 'rgba(90,50,30,.45)'; c.lineWidth = 1.2; for (const x of [58, 63, 68]) { c.beginPath(); c.moveTo(x, 80); c.lineTo(x - 3, 91); c.stroke(); }
  },
  mpdiplomat(c) {
    shadow(c, 46, 112);
    c.fillStyle = '#2f3a55'; c.beginPath(); c.arc(50, 108, 30, Math.PI, 0); c.fill(); rr(c, 22, 70, 56, 38, 12); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(42, 70); c.lineTo(50, 90); c.lineTo(58, 70); c.closePath(); c.fill();
    c.fillStyle = '#c94a5a'; c.beginPath(); c.moveTo(48, 73); c.lineTo(52, 73); c.lineTo(53.4, 92); c.lineTo(50, 97); c.lineTo(46.6, 92); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 34, 80, 3); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(34, 80, 3, 0, Math.PI); c.fill();
    c.fillStyle = '#efc8ab'; circ(c, 50, 48, 17); c.fill(); c.fillStyle = '#dcd6ce'; c.beginPath(); c.arc(50, 45, 17.6, Math.PI, 0); c.fill(); c.fillRect(32.4, 44, 6, 12); c.fillRect(61.6, 44, 6, 12);
    c.fillStyle = '#2b2020'; circ(c, 44, 50, 1.8); c.fill(); circ(c, 56, 50, 1.8); c.fill(); c.strokeStyle = '#2b2020'; c.lineWidth = 1.6; c.beginPath(); c.arc(50, 54, 4, .3, Math.PI - .3); c.stroke();
    c.fillStyle = '#6b4a30'; rr(c, 80, 80, 34, 26, 3); c.fill(); c.strokeStyle = '#6b4a30'; c.lineWidth = 3; c.beginPath(); c.arc(97, 80, 7, Math.PI, 0); c.stroke();
    c.fillStyle = '#d9a020'; c.fillRect(94, 88, 6, 5); c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(80, 80, 34, 5);
  },
  mpembassy(c) {
    shadow(c, 54, 112);
    c.fillStyle = '#9aa3ad'; c.fillRect(8, 100, 104, 6); c.fillRect(14, 94, 92, 6);
    c.fillStyle = '#f4f1ea'; c.fillRect(18, 52, 84, 42);
    c.fillStyle = '#e6e0d2'; c.beginPath(); c.moveTo(12, 54); c.lineTo(60, 28); c.lineTo(108, 54); c.closePath(); c.fill();
    c.fillStyle = '#d0c8b8'; c.fillRect(12, 52, 96, 5);
    c.fillStyle = '#dcd6c8'; for (const x of [24, 40, 72, 88]) c.fillRect(x, 58, 8, 36);
    c.fillStyle = '#6b4a30'; rr(c, 52, 66, 16, 28, 3); c.fill(); c.fillStyle = '#d9a020'; circ(c, 64, 80, 1.4); c.fill();
    c.fillStyle = '#e6e0d2'; circ(c, 60, 44, 5); c.fill(); c.fillStyle = '#c9a020'; circ(c, 60, 44, 3); c.fill();
    c.fillStyle = '#7a8692'; c.fillRect(59, 4, 2.4, 26);
    mpFlag(c, 61.4, 5, 24, 15, 0);
  },
  mpnegotiate(c) {
    shadow(c, 54, 112);
    cjMan(c, 24, 54, '#2f3a55', '#efc8ab', '#dcd6ce', 1.1); cjMan(c, 96, 54, '#6b7280', '#c98f6a', '#1f1a1d', 1.1);
    c.fillStyle = '#8a5a3a'; ell(c, 60, 90, 52, 11); c.fill(); c.fillStyle = '#6b4226'; c.fillRect(10, 90, 100, 8); c.fillRect(18, 98, 6, 12); c.fillRect(96, 98, 6, 12);
    c.fillStyle = '#ffffff'; c.save(); c.translate(60, 86); c.rotate(-.1); c.fillRect(-12, -6, 24, 12); c.fillStyle = '#9aa7b5'; for (let k = 0; k < 3; k++) c.fillRect(-9, -3 + k * 3.4, 18, 1.4); c.restore();
    c.fillStyle = '#ffffff'; rr(c, 30, 8, 30, 20, 6); c.fill(); c.beginPath(); c.moveTo(34, 26); c.lineTo(30, 34); c.lineTo(42, 27); c.fill();
    rr(c, 62, 22, 30, 20, 6); c.fill(); c.beginPath(); c.moveTo(86, 40); c.lineTo(92, 48); c.lineTo(80, 41); c.fill();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(37, 18); c.lineTo(53, 18); c.moveTo(48, 13); c.lineTo(53, 18); c.lineTo(48, 23); c.stroke();
    c.strokeStyle = '#e8913a'; c.beginPath(); c.moveTo(85, 32); c.lineTo(69, 32); c.moveTo(74, 27); c.lineTo(69, 32); c.lineTo(74, 37); c.stroke(); c.lineCap = 'butt';
  },
  mpinterest(c) {
    shadow(c, 46, 112);
    c.fillStyle = '#2f3a55'; c.beginPath(); c.moveTo(54, 8); c.lineTo(94, 22); c.quadraticCurveTo(94, 76, 54, 102); c.quadraticCurveTo(14, 76, 14, 22); c.closePath(); c.fill();
    c.fillStyle = '#4a5a80'; c.beginPath(); c.moveTo(54, 16); c.lineTo(86, 27); c.quadraticCurveTo(86, 72, 54, 93); c.closePath(); c.fill();
    star(c, 54, 46, 18, 7.6, '#ffd24a');
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(36, 78); c.lineTo(54, 66); c.lineTo(72, 78); c.closePath(); c.fill(); c.fillRect(40, 78, 28, 10); c.fillStyle = '#2f3a55'; c.fillRect(50, 80, 8, 8);
    for (const y of [104, 96, 88]) { c.fillStyle = '#d9a020'; ell(c, 98, y, 15, 5.6); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 98, y - 2.4, 15, 5.6); c.fill(); }
    c.fillStyle = '#b07a10'; c.font = 'bold 10px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 98, 86);
  },
  mporg(c) {
    shadow(c, 50, 112);
    c.fillStyle = '#5aa6e0'; circ(c, 60, 44, 24); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; circ(c, 60, 44, 24); c.stroke(); for (const r of [8, 16]) { circ(c, 60, 44, r); c.stroke(); }
    c.beginPath(); c.moveTo(36, 44); c.lineTo(84, 44); c.moveTo(60, 20); c.lineTo(60, 68); c.stroke();
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const a = Math.PI / 2 + s * (.5 + k * .38), x = 60 + Math.cos(a) * 32, y = 46 + Math.sin(a) * 30; c.save(); c.translate(x, y); c.rotate(a + s * 1.2); c.fillStyle = '#5ab08a'; ell(c, 0, 0, 6, 2.8); c.fill(); c.restore(); }
    c.fillStyle = '#9aa3ad'; c.fillRect(8, 104, 104, 4);
    for (let k = 0; k < 5; k++) { const x = 16 + k * 22; c.fillStyle = '#7a8692'; c.fillRect(x, 82, 2, 22); mpFlag(c, x + 2, 82, 14, 9, k); }
  },
  mptreaty(c) {
    shadow(c, 48, 112);
    c.fillStyle = '#f4ecd8'; rr(c, 22, 10, 64, 90, 4); c.fill(); c.strokeStyle = '#d8c8a8'; c.lineWidth = 1.4; rr(c, 22, 10, 64, 90, 4); c.stroke();
    c.fillStyle = '#9a8a70'; c.fillRect(34, 20, 40, 4); for (let k = 0; k < 6; k++) c.fillRect(30, 32 + k * 7, 48 - (k % 3) * 6, 2.4);
    c.strokeStyle = '#2f6fc0'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(30, 82); c.bezierCurveTo(34, 74, 38, 90, 44, 80); c.bezierCurveTo(46, 76, 48, 86, 52, 82); c.stroke();
    c.strokeStyle = '#2b2f36'; c.beginPath(); c.moveTo(56, 74); c.bezierCurveTo(60, 70, 62, 84, 66, 76); c.lineTo(72, 78); c.stroke();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(82, 92); c.lineTo(76, 112); c.lineTo(84, 106); c.lineTo(90, 112); c.lineTo(90, 92); c.closePath(); c.fill();
    c.fillStyle = '#c93a3f'; circ(c, 84, 90, 11); c.fill(); c.fillStyle = '#e5484d'; circ(c, 84, 90, 7.4); c.fill(); star(c, 84, 90, 5, 2.2, '#ffd8a0');
    c.save(); c.translate(98, 40); c.rotate(.5); c.fillStyle = '#2b2f36'; rr(c, -4, -26, 8, 46, 3); c.fill(); c.fillStyle = '#d9a020'; c.fillRect(-4, -14, 8, 3); c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(-4, 20); c.lineTo(0, 30); c.lineTo(4, 20); c.closePath(); c.fill(); c.restore();
  },
  mpdispute(c) {
    shadow(c, 50, 112);
    c.fillStyle = '#7ac0e8'; ell(c, 60, 100, 52, 10); c.fill(); c.fillStyle = '#5ab08a'; ell(c, 60, 96, 22, 7); c.fill(); c.fillStyle = '#c9b48a'; ell(c, 60, 98, 24, 4); c.fill();
    for (const [x, k, d] of [[14, 0, 1], [106, 3, -1]]) { c.fillStyle = '#6b7280'; c.fillRect(x - 1, 22, 3, 70); mpFlag(c, d > 0 ? x + 2 : x - 25, 22, 23, 15, k); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(24, 60); c.lineTo(46, 60); c.stroke();
    c.strokeStyle = '#3f8ee0'; c.beginPath(); c.moveTo(96, 60); c.lineTo(74, 60); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(44, 50); c.lineTo(56, 60); c.lineTo(44, 70); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(76, 50); c.lineTo(64, 60); c.lineTo(76, 70); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(62, 24); c.lineTo(52, 46); c.lineTo(60, 46); c.lineTo(54, 66); c.lineTo(70, 40); c.lineTo(62, 40); c.lineTo(68, 24); c.closePath(); c.fill();
  },
  mpties(c) {
    shadow(c, 50, 112);
    c.save(); c.translate(54, 104); c.rotate(-.36); c.fillStyle = '#8a6a4a'; c.fillRect(-1.6, -88, 3.2, 90); mpVnFlag(c, 1.6, -88, 42); c.restore();
    c.save(); c.translate(66, 104); c.rotate(.36); c.fillStyle = '#8a6a4a'; c.fillRect(-1.6, -88, 3.2, 90); mpTaegeuk(c, -43.6, -88, 42); c.restore();
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(60, 70); c.bezierCurveTo(48, 62, 50, 50, 60, 56); c.bezierCurveTo(70, 50, 72, 62, 60, 70); c.fill();
    c.fillStyle = '#3a4250'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1992', 60, 112);
  },
  // ── Xã hội đa văn hóa ──
  mpmulti(c) {
    shadow(c, 54, 112);
    for (const [r, col] of [[50, '#e5484d'], [44, '#ffd24a'], [38, '#2bb35a'], [32, '#3f8ee0']]) { c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.arc(60, 70, r, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); }
    for (const [x, y, col, sk, hr] of [[22, 62, '#e5484d', '#f8d5bd', '#2b2020'], [46, 58, '#3f8ee0', '#8a5a3a', '#1f1a1d'], [74, 58, '#2bb35a', '#f6d3bb', '#d9a020'], [98, 62, '#ff9f43', '#c98f6a', '#3a2420']]) cjMan(c, x, y, col, sk, hr, 1.05);
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(60, 46); c.bezierCurveTo(52, 40, 54, 32, 60, 36); c.bezierCurveTo(66, 32, 68, 40, 60, 46); c.fill();
  },
  mpmarriage(c) {
    shadow(c, 48, 112);
    c.strokeStyle = 'rgba(58,66,80,.45)'; c.lineWidth = 1.6; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(18, 40); c.quadraticCurveTo(30, 12, 60, 14); c.stroke(); c.setLineDash([]);
    c.save(); c.translate(70, 14); c.rotate(.15); c.fillStyle = '#ffffff'; ell(c, 0, 0, 13, 3.4); c.fill(); c.beginPath(); c.moveTo(-2, 0); c.lineTo(-6, -10); c.lineTo(2, 0); c.fill(); c.beginPath(); c.moveTo(-2, 0); c.lineTo(-6, 9); c.lineTo(2, 0); c.fill(); c.fillStyle = '#3f8ee0'; circ(c, 8, -.6, 1.4); c.fill(); c.restore();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(40, 64); c.lineTo(22, 110); c.lineTo(58, 110); c.closePath(); c.fill(); c.strokeStyle = '#e0e4ea'; c.lineWidth = 1.2; c.stroke();
    c.fillStyle = '#e8b996'; circ(c, 40, 54, 11); c.fill(); c.fillStyle = '#1f1a1d'; c.beginPath(); c.arc(40, 52, 11.5, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(30, 46); c.quadraticCurveTo(40, 36, 50, 46); c.lineTo(56, 84); c.lineTo(26, 84); c.closePath(); c.fill();
    c.fillStyle = '#ff9ac1'; circ(c, 40, 70, 4); c.fill();
    c.fillStyle = '#2f3a55'; c.beginPath(); c.arc(80, 112, 20, Math.PI, 0); c.fill(); rr(c, 64, 70, 32, 40, 10); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(76, 70); c.lineTo(80, 80); c.lineTo(84, 70); c.closePath(); c.fill(); c.fillStyle = '#1f1a1d'; c.fillRect(78, 72, 4, 4);
    c.fillStyle = '#efc39f'; circ(c, 80, 56, 11); c.fill(); c.fillStyle = '#231c1c'; c.beginPath(); c.arc(80, 54, 11.5, Math.PI, 0); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 44); c.bezierCurveTo(53, 39, 55, 32, 60, 36); c.bezierCurveTo(65, 32, 67, 39, 60, 44); c.fill();
  },
  mpworker(c) {
    shadow(c, 50, 112);
    c.fillStyle = '#9aa3ad'; c.fillRect(70, 30, 40, 50); c.fillStyle = '#7a8692'; c.beginPath(); c.moveTo(70, 30); c.lineTo(80, 20); c.lineTo(90, 30); c.lineTo(100, 20); c.lineTo(110, 30); c.closePath(); c.fill(); c.fillRect(100, 6, 6, 18);
    c.fillStyle = 'rgba(255,226,170,.8)'; for (let k = 0; k < 3; k++) c.fillRect(76 + k * 11, 42, 7, 8);
    cjMan(c, 44, 50, '#3f6fb0', '#c98f6a', '#1f1a1d', 1.4);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(44, 46, 12.6, Math.PI, 0); c.fill(); c.fillRect(29, 44, 30, 4); c.fillStyle = '#e8b020'; c.fillRect(42, 34, 4, 12);
    c.fillStyle = '#ff7a1a'; c.fillRect(32, 66, 6, 22); c.fillRect(50, 66, 6, 22);
    c.fillStyle = '#e8913a'; rr(c, 76, 82, 30, 26, 4); c.fill(); c.strokeStyle = '#b06a20'; c.lineWidth = 3; c.beginPath(); c.arc(91, 82, 6, Math.PI, 0); c.stroke();
    c.fillStyle = '#ffffff'; rr(c, 80, 88, 10, 7, 2); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, 92, 96, 10, 7, 2); c.fill();
  },
  mpshock(c) {
    shadow(c, 40, 112);
    c.fillStyle = '#f1cdb3'; circ(c, 60, 60, 32); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 54, 33, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    for (let k = 0; k < 7; k++) { const a = Math.PI * 1.1 + k * .13; c.beginPath(); c.moveTo(60 + Math.cos(a) * 30, 54 + Math.sin(a) * 30); c.lineTo(60 + Math.cos(a) * 42, 54 + Math.sin(a) * 42); c.lineTo(60 + Math.cos(a + .08) * 30, 54 + Math.sin(a + .08) * 30); c.fill(); }
    for (const x of [48, 72]) { c.fillStyle = '#ffffff'; circ(c, x, 62, 8); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, x, 62, 3.4); c.fill(); }
    c.fillStyle = '#8a3a3a'; ell(c, 60, 82, 6, 8); c.fill();
    c.fillStyle = '#ffd24a'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(60 + s * 40, 30); c.lineTo(60 + s * 50, 46); c.lineTo(60 + s * 43, 46); c.lineTo(60 + s * 52, 64); c.lineTo(60 + s * 36, 44); c.lineTo(60 + s * 43, 44); c.closePath(); c.fill(); }
    c.fillStyle = '#e5484d'; c.font = 'bold 24px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', 104, 18); c.fillStyle = '#3f8ee0'; c.fillText('?', 16, 18);
  },
  mpdiscrim(c) {
    shadow(c, 54, 112);
    for (const [x, y, col] of [[18, 58, '#3f8ee0'], [38, 54, '#2bb35a'], [58, 58, '#e8913a']]) cjMan(c, x, y, col, '#f8d5bd', '#2b2020', 1);
    cjMan(c, 98, 60, '#9aa3ad', '#c98f6a', '#1f1a1d', 1);
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(80, 30); c.lineTo(80, 106); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#e5484d'; c.lineWidth = 3.4; circ(c, 98, 28, 10); c.stroke(); c.beginPath(); c.moveTo(91, 21); c.lineTo(105, 35); c.stroke();
    c.fillStyle = '#5ad1ff'; c.beginPath(); c.moveTo(104, 60); c.quadraticCurveTo(108, 66, 104, 68); c.quadraticCurveTo(100, 66, 104, 60); c.fill();
  },
  mpbarrier(c) {
    shadow(c, 50, 112);
    for (let r = 0; r < 9; r++) for (let k = 0; k < 2; k++) { c.fillStyle = (r + k) % 2 ? '#c96a4a' : '#b05a3a'; c.fillRect(48 + k * 12 - (r % 2) * 6, 22 + r * 10, 11, 9); }
    c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(66, 22, 6, 90);
    c.fillStyle = '#ffffff'; rr(c, 4, 22, 38, 28, 7); c.fill(); c.beginPath(); c.moveTo(14, 48); c.lineTo(12, 58); c.lineTo(24, 49); c.fill();
    rr(c, 78, 22, 38, 28, 7); c.fill(); c.beginPath(); c.moveTo(106, 48); c.lineTo(108, 58); c.lineTo(96, 49); c.fill();
    c.fillStyle = '#3f8ee0'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('A', 23, 37);
    c.fillStyle = '#e5484d'; c.font = `bold 18px ${KFONT}`; c.fillText('가', 97, 37);
    cjMan(c, 22, 78, '#2bb35a', '#e8b996', '#1f1a1d', .9); cjMan(c, 98, 78, '#e8913a', '#f8d5bd', '#2b2020', .9);
  },
  mpbilingual(c) {
    shadow(c, 40, 112);
    cjMan(c, 60, 66, '#ffd24a', '#efc39f', '#2b2020', 1.4);
    c.fillStyle = '#2b2020'; circ(c, 55, 68, 1.6); c.fill(); circ(c, 65, 68, 1.6); c.fill(); c.strokeStyle = '#2b2020'; c.lineWidth = 1.6; c.beginPath(); c.arc(60, 71, 4, .3, Math.PI - .3); c.stroke();
    c.fillStyle = '#e5484d'; rr(c, 4, 12, 38, 30, 9); c.fill(); c.beginPath(); c.moveTo(30, 40); c.lineTo(42, 52); c.lineTo(22, 41); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 78, 12, 38, 30, 9); c.fill(); c.beginPath(); c.moveTo(90, 40); c.lineTo(78, 52); c.lineTo(98, 41); c.fill();
    c.fillStyle = '#ffffff'; c.font = `bold 19px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('가', 23, 28);
    c.fillStyle = '#ffd24a'; c.font = 'bold 19px sans-serif'; c.fillText('Ă', 97, 28);
  },
  mpidentity(c) {
    shadow(c, 44, 112);
    c.fillStyle = '#5a7ab8'; c.beginPath(); c.moveTo(34, 106); c.lineTo(34, 86); c.quadraticCurveTo(14, 72, 16, 48); c.quadraticCurveTo(18, 14, 54, 12); c.quadraticCurveTo(92, 12, 94, 44); c.lineTo(104, 62); c.lineTo(94, 64); c.lineTo(94, 76); c.quadraticCurveTo(92, 84, 78, 82); c.lineTo(76, 106); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(54, 48, 5 + k * 5, 7 + k * 5.4, 0, Math.PI * (.95 + k * .02), Math.PI * (2.25 - k * .04)); c.stroke(); }
    c.fillStyle = '#ffd24a'; circ(c, 54, 48, 3); c.fill();
    star(c, 102, 18, 7, 3, '#ffd24a');
  },
  mpcoexist(c) {
    shadow(c, 48, 112);
    c.fillStyle = '#3f8ee0'; rr(c, 14, 36, 46, 56, 6); c.fill(); circ(c, 60, 64, 9); c.fill(); circ(c, 37, 36, 8); c.fill();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(60, 36); c.lineTo(100, 36); c.quadraticCurveTo(106, 36, 106, 42); c.lineTo(106, 86); c.quadraticCurveTo(106, 92, 100, 92); c.lineTo(60, 92); c.lineTo(60, 72); c.arc(60, 64, 9, Math.PI / 2, -Math.PI / 2, true); c.closePath(); c.fill();
    c.fillStyle = '#ff9f43'; circ(c, 83, 92, 8); c.fill();
    c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(18, 40, 6, 46); c.fillRect(64, 40, 6, 20);
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(60, 30); c.bezierCurveTo(48, 22, 50, 8, 60, 14); c.bezierCurveTo(70, 8, 72, 22, 60, 30); c.fill();
  },
  // ── Biển và nghề cá ──
  mpocean(c) {
    c.fillStyle = '#cfe8f6'; rr(c, 6, 6, 108, 108, 14); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 92, 28, 12); c.fill();
    c.fillStyle = '#2f6fb0'; c.beginPath(); c.moveTo(6, 114); c.lineTo(6, 70); c.quadraticCurveTo(30, 40, 62, 44); c.quadraticCurveTo(88, 48, 86, 70); c.quadraticCurveTo(76, 58, 64, 64); c.quadraticCurveTo(76, 72, 114, 74); c.lineTo(114, 114); c.closePath(); c.fill();
    c.fillStyle = '#5aa6e0'; c.beginPath(); c.moveTo(6, 114); c.lineTo(6, 86); c.quadraticCurveTo(40, 72, 70, 84); c.quadraticCurveTo(94, 92, 114, 86); c.lineTo(114, 114); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; for (const [x, y, r] of [[64, 46, 4], [72, 50, 3], [80, 56, 3.4], [56, 46, 3]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#1f3f6a'; c.beginPath(); c.moveTo(34, 96); c.quadraticCurveTo(30, 84, 22, 80); c.quadraticCurveTo(32, 80, 36, 88); c.quadraticCurveTo(40, 80, 50, 80); c.quadraticCurveTo(42, 84, 38, 96); c.closePath(); c.fill();
  },
  mpseafood(c) {
    shadow(c, 52, 110);
    c.fillStyle = '#9aa7b5'; rr(c, 8, 60, 104, 44, 6); c.fill(); c.fillStyle = '#e6f2fa'; rr(c, 12, 62, 96, 38, 5); c.fill();
    c.fillStyle = '#ffffff'; for (let k = 0; k < 18; k++) { c.fillRect(14 + (k * 37) % 90, 64 + (k * 13) % 32, 5, 4); }
    mpFish(c, 44, 70, 1.9, '#9aa7b5');
    c.strokeStyle = '#ff7a3a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(84, 78, 12, Math.PI * .9, Math.PI * 2.2); c.stroke(); c.lineCap = 'butt';
    c.strokeStyle = '#ff9a5a'; c.lineWidth = 1.2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(94, 72 + k * 3); c.lineTo(106, 64 + k * 2); c.stroke(); }
    c.fillStyle = '#ffb8a0'; c.beginPath(); c.moveTo(30, 98); c.arc(30, 98, 12, Math.PI, 0); c.closePath(); c.fill(); c.strokeStyle = '#e08a70'; c.lineWidth = 1.2; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(30, 98); c.lineTo(30 + k * 5, 87); c.stroke(); }
    c.strokeStyle = '#2f8a4a'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 100); c.quadraticCurveTo(54, 86, 62, 78); c.moveTo(66, 100); c.quadraticCurveTo(72, 88, 66, 80); c.stroke();
    c.fillStyle = '#c94a3a'; c.beginPath(); c.moveTo(20, 60); c.lineTo(30, 30); c.lineTo(40, 60); c.closePath(); c.fill();
  },
  mpfisher(c) {
    c.strokeStyle = 'rgba(58,90,70,.45)'; c.lineWidth = 1.2; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(60 + k * 8, 8); c.lineTo(60 + k * 8 - 20, 100); c.stroke(); c.beginPath(); c.moveTo(58, 12 + k * 12); c.lineTo(118, 12 + k * 12); c.stroke(); }
    shadow(c, 46, 112);
    cjMan(c, 46, 44, '#3a4a5a', '#c98f6a', '#3a3030', 1.6);
    c.fillStyle = '#ff7a1a'; rr(c, 30, 64, 12, 30, 4); c.fill(); rr(c, 50, 64, 12, 30, 4); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(30, 80, 12, 3); c.fillRect(50, 80, 12, 3);
    c.fillStyle = '#c94a3a'; c.beginPath(); c.arc(46, 40, 13.6, Math.PI, 0); c.fill(); c.fillRect(32, 38, 28, 5); c.fillStyle = '#ffffff'; circ(c, 46, 25, 3.4); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 41, 46, 1.6); c.fill(); circ(c, 51, 46, 1.6); c.fill(); c.strokeStyle = '#2b2020'; c.lineWidth = 1.6; c.beginPath(); c.arc(46, 49, 4, .3, Math.PI - .3); c.stroke();
    mpFish(c, 90, 80, 1.6, '#c9a050', -1);
    c.fillStyle = '#c98f6a'; circ(c, 72, 78, 4); c.fill();
  },
  mpcatch(c) {
    shadow(c, 52, 112);
    c.fillStyle = '#3a4250'; c.fillRect(10, 104, 100, 3); c.fillRect(10, 14, 3, 92);
    for (const [x, h] of [[20, 76], [44, 58], [68, 40], [92, 22]]) { c.fillStyle = '#3f8ee0'; c.fillRect(x, 104 - h, 18, h); c.fillStyle = '#5aa6e0'; c.fillRect(x, 104 - h, 18, 4); mpFish(c, x + 10, 98 - h - 6, .8, '#9aa7b5'); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(22, 16); c.lineTo(96, 66); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(104, 72); c.lineTo(86, 70); c.lineTo(98, 56); c.closePath(); c.fill();
  },
  mpfarm(c) {
    c.fillStyle = '#cfe8f6'; rr(c, 6, 6, 108, 108, 12); c.fill();
    c.fillStyle = '#3f6fa0'; rr(c, 6, 40, 108, 74, 12); c.fill(); c.fillRect(6, 40, 108, 12);
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.4; for (let x = 10; x < 112; x += 14) { c.beginPath(); c.moveTo(x, 42); c.quadraticCurveTo(x + 7, 39, x + 14, 42); c.stroke(); }
    c.strokeStyle = '#d8c8a8'; c.lineWidth = 2; c.beginPath(); c.moveTo(6, 46); c.lineTo(114, 46); c.stroke();
    for (const x of [16, 44, 72, 100]) { c.fillStyle = x % 56 === 16 ? '#ff7a1a' : '#ffffff'; circ(c, x, 44, 6); c.fill(); c.fillStyle = 'rgba(0,0,0,.15)'; c.beginPath(); c.arc(x, 44, 6, 0, Math.PI); c.fill(); }
    for (let k = 0; k < 9; k++) { const x = 12 + k * 12; c.strokeStyle = k % 2 ? '#1f3a2a' : '#2a4a30'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, 48); c.quadraticCurveTo(x + 5, 70, x - 2, 86 + (k % 3) * 6); c.stroke(); }
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(70, 30); c.lineTo(104, 30); c.lineTo(98, 38); c.lineTo(74, 38); c.closePath(); c.fill(); c.fillStyle = '#3f8ee0'; c.fillRect(82, 22, 12, 8);
  },
  mpoverfish(c) {
    shadow(c, 44, 112);
    c.strokeStyle = '#6b4a30'; c.lineWidth = 3; c.beginPath(); c.moveTo(40, 6); c.lineTo(52, 24); c.moveTo(72, 6); c.lineTo(62, 24); c.stroke();
    c.fillStyle = 'rgba(90,140,110,.25)'; c.beginPath(); c.moveTo(34, 24); c.lineTo(80, 24); c.quadraticCurveTo(102, 70, 58, 106); c.quadraticCurveTo(14, 70, 34, 24); c.fill();
    for (let k = 0; k < 16; k++) mpFish(c, 40 + (k * 17) % 40, 34 + ((k * 11) % 60), .62, ['#9aa7b5', '#c9a050', '#7a8692'][k % 3], k % 2 ? 1 : -1);
    c.save(); c.beginPath(); c.moveTo(34, 24); c.lineTo(80, 24); c.quadraticCurveTo(102, 70, 58, 106); c.quadraticCurveTo(14, 70, 34, 24); c.clip();
    c.strokeStyle = '#3a5a44'; c.lineWidth = 1.2; for (let k = -6; k < 12; k++) { c.beginPath(); c.moveTo(14 + k * 8, 20); c.lineTo(54 + k * 8, 110); c.stroke(); c.beginPath(); c.moveTo(100 - k * 8, 20); c.lineTo(60 - k * 8, 110); c.stroke(); } c.restore();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(100, 76); c.lineTo(118, 108); c.lineTo(82, 108); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(98.6, 86, 3, 12); c.fillRect(98.6, 101, 3, 3);
  },
  mptemp(c) {
    c.fillStyle = '#cfe8f6'; rr(c, 6, 6, 108, 108, 12); c.fill();
    c.fillStyle = '#ffb020'; circ(c, 96, 26, 11); c.fill(); c.strokeStyle = '#ffb020'; c.lineWidth = 2; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.moveTo(96 + Math.cos(a) * 15, 26 + Math.sin(a) * 15); c.lineTo(96 + Math.cos(a) * 20, 26 + Math.sin(a) * 20); c.stroke(); }
    c.fillStyle = '#3f8ee0'; rr(c, 6, 70, 108, 44, 12); c.fill(); c.fillRect(6, 70, 108, 10);
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.6; for (let x = 8; x < 112; x += 16) { c.beginPath(); c.moveTo(x, 72); c.quadraticCurveTo(x + 8, 68, x + 16, 72); c.stroke(); }
    c.fillStyle = '#ffffff'; rr(c, 46, 12, 18, 80, 9); c.fill(); circ(c, 55, 94, 14); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 51, 26, 8, 66, 4); c.fill(); circ(c, 55, 94, 10); c.fill();
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 6; k++) c.fillRect(66, 22 + k * 10, 6, 2);
    c.strokeStyle = '#e5484d'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(28, 62); c.lineTo(28, 30); c.stroke(); c.lineCap = 'butt'; c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(20, 34); c.lineTo(28, 20); c.lineTo(36, 34); c.closePath(); c.fill();
  },
  mpredtide(c) {
    const g = c.createLinearGradient(0, 10, 0, 110); g.addColorStop(0, '#c9603a'); g.addColorStop(1, '#8a2a20'); c.fillStyle = g; rr(c, 6, 16, 108, 94, 12); c.fill();
    c.strokeStyle = 'rgba(255,200,170,.4)'; c.lineWidth = 1.6; for (const y of [30, 48]) for (let x = 10; x < 112; x += 18) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 9, y - 4, x + 18, y); c.stroke(); }
    c.fillStyle = 'rgba(255,160,120,.5)'; for (let k = 0; k < 30; k++) { circ(c, 10 + (k * 29) % 100, 24 + (k * 17) % 80, 1.4 + (k % 3) * .6); c.fill(); }
    for (const [x, y, r] of [[40, 74, .3], [80, 92, -.2]]) {
      c.save(); c.translate(x, y); c.rotate(r); c.scale(1, -1);
      c.fillStyle = '#e6eaee'; ell(c, 0, 0, 18, 8); c.fill(); c.beginPath(); c.moveTo(-15, 0); c.lineTo(-26, -8); c.lineTo(-26, 8); c.closePath(); c.fill();
      c.restore();
      c.strokeStyle = '#3a2a2a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x + 8, y - 3); c.lineTo(x + 12, y + 1); c.moveTo(x + 12, y - 3); c.lineTo(x + 8, y + 1); c.stroke();
    }
  },
  mptrash(c) {
    c.fillStyle = '#cfe8f6'; rr(c, 6, 6, 108, 108, 12); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 6, 50, 108, 64, 12); c.fill(); c.fillRect(6, 50, 108, 10);
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.6; for (let x = 8; x < 112; x += 16) { c.beginPath(); c.moveTo(x, 52); c.quadraticCurveTo(x + 8, 48, x + 16, 52); c.stroke(); }
    c.save(); c.translate(36, 46); c.rotate(-.5); c.fillStyle = 'rgba(200,235,250,.85)'; rr(c, -9, -20, 18, 34, 5); c.fill(); c.fillStyle = '#2f6fc0'; c.fillRect(-4, -26, 8, 7); c.fillStyle = '#e5484d'; c.fillRect(-9, -6, 18, 8); c.restore();
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(66, 42); c.quadraticCurveTo(80, 30, 92, 42); c.quadraticCurveTo(96, 58, 84, 64); c.quadraticCurveTo(70, 62, 66, 42); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1; c.stroke();
    c.fillStyle = '#c93a3f'; rr(c, 92, 66, 14, 20, 3); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(92, 72, 14, 4);
    mpFish(c, 46, 94, 1.5, '#ffb020');
    c.strokeStyle = '#1f1a1d'; c.lineWidth = 1.2; c.beginPath(); c.arc(56, 98, 2.4, Math.PI + .3, -.3); c.stroke();
  },
  // ── Lịch sử cận đại ──
  mpopenport(c) {
    c.fillStyle = '#cfe8f6'; rr(c, 6, 6, 108, 108, 12); c.fill();
    c.fillStyle = 'rgba(120,120,130,.5)'; for (const [x, y, r] of [[52, 26, 7], [60, 18, 8], [70, 12, 9]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#e5484d'; c.fillRect(44, 34, 12, 22); c.fillStyle = '#1f1a1d'; c.fillRect(44, 34, 12, 4);
    c.fillStyle = '#ffffff'; c.fillRect(30, 50, 52, 14); c.fillStyle = '#3f6fa0'; for (let k = 0; k < 5; k++) c.fillRect(34 + k * 10, 54, 5, 5);
    c.fillStyle = '#2b2f36'; c.beginPath(); c.moveTo(12, 64); c.lineTo(108, 64); c.lineTo(96, 84); c.lineTo(22, 84); c.closePath(); c.fill(); c.fillStyle = '#c93a3f'; c.fillRect(17, 78, 84, 4);
    c.fillStyle = '#3f8ee0'; rr(c, 6, 84, 108, 30, 12); c.fill(); c.fillRect(6, 84, 108, 8);
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.4; for (let x = 8; x < 112; x += 14) { c.beginPath(); c.moveTo(x, 90); c.quadraticCurveTo(x + 7, 86, x + 14, 90); c.stroke(); }
    c.strokeStyle = '#d9a020'; c.lineWidth = 3; circ(c, 96, 26, 4); c.stroke(); c.beginPath(); c.moveTo(96, 30); c.lineTo(96, 48); c.moveTo(89, 36); c.lineTo(103, 36); c.stroke(); c.beginPath(); c.arc(96, 40, 9, .3, Math.PI - .3); c.stroke();
  },
  mpmodern(c) {
    shadow(c, 54, 112);
    mpBricks(c, 30, 30, 60, 66, '#b05a40');
    c.fillStyle = '#ece4d4'; c.fillRect(28, 28, 64, 5); c.fillRect(28, 62, 64, 4);
    c.fillStyle = '#4a4f5a'; c.beginPath(); c.moveTo(26, 30); c.lineTo(60, 10); c.lineTo(94, 30); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 60, 46, 10); c.fill(); c.strokeStyle = '#2b2f36'; c.lineWidth = 2; circ(c, 60, 46, 10); c.stroke(); c.beginPath(); c.moveTo(60, 46); c.lineTo(60, 39); c.moveTo(60, 46); c.lineTo(65, 48); c.stroke();
    for (const x of [36, 74]) { c.fillStyle = '#5f7a8f'; c.fillRect(x, 70, 10, 18); c.beginPath(); c.arc(x + 5, 70, 5, Math.PI, 0); c.fill(); }
    c.fillStyle = '#6b4226'; c.fillRect(54, 74, 12, 22);
    c.fillStyle = '#2b2f36'; c.fillRect(12, 42, 3, 62); c.fillStyle = '#ffd24a'; rr(c, 7, 32, 13, 12, 3); c.fill(); c.fillStyle = '#2b2f36'; c.fillRect(6, 30, 15, 3);
    c.fillStyle = '#6b7280'; c.fillRect(4, 104, 112, 3); c.fillRect(4, 110, 112, 3); c.fillStyle = '#8a6a4a'; for (let x = 8; x < 116; x += 10) c.fillRect(x, 102, 4, 13);
  },
  mpcolony(c) {
    shadow(c, 48, 112);
    c.fillStyle = '#5a6270'; for (const [x, y, r] of [[40, 22, 14], [58, 16, 16], [78, 22, 13], [60, 28, 14]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#5ab08a'; c.beginPath(); c.moveTo(50, 44); c.quadraticCurveTo(70, 40, 72, 56); c.quadraticCurveTo(84, 64, 78, 80); c.quadraticCurveTo(80, 98, 64, 104); c.quadraticCurveTo(48, 100, 50, 86); c.quadraticCurveTo(40, 74, 46, 62); c.quadraticCurveTo(40, 52, 50, 44); c.fill();
    c.strokeStyle = '#7a8692'; c.lineWidth = 4;
    for (let k = 0; k < 8; k++) { const x = 18 + k * 12, y = 70 + Math.sin(k * .8) * 4; c.save(); c.translate(x, y); c.rotate(k % 2 ? .4 : -.4); ell(c, 0, 0, 7, 4); c.stroke(); c.restore(); }
    c.fillStyle = '#c9a020'; rr(c, 84, 78, 22, 18, 3); c.fill(); c.strokeStyle = '#c9a020'; c.lineWidth = 3.4; c.beginPath(); c.arc(95, 78, 7, Math.PI, 0); c.stroke(); c.fillStyle = '#6b4a10'; circ(c, 95, 86, 2.4); c.fill(); c.fillRect(94, 86, 2, 5);
  },
  mpexploit(c) {
    shadow(c, 54, 112);
    c.fillStyle = '#3f8ee0'; c.fillRect(6, 96, 108, 14);
    c.fillStyle = '#2b2f36'; c.beginPath(); c.moveTo(62, 80); c.lineTo(116, 80); c.lineTo(108, 98); c.lineTo(68, 98); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(84, 66, 20, 14); c.fillStyle = '#e5484d'; c.fillRect(94, 54, 6, 12);
    for (const [x, y] of [[70, 72], [78, 74]]) { c.fillStyle = '#e0d0a8'; rr(c, x - 5, y - 6, 10, 8, 3); c.fill(); }
    for (const [x, y] of [[14, 84], [32, 84], [50, 84], [23, 70], [41, 70], [32, 56]]) { c.fillStyle = '#e0d0a8'; rr(c, x - 9, y - 6, 18, 14, 5); c.fill(); c.fillStyle = '#c8b48a'; c.fillRect(x - 6, y - 5, 12, 2); c.fillStyle = '#9a8a6a'; circ(c, x, y + 1, 1.6); c.fill(); }
    c.fillStyle = '#7a6a5a'; c.fillRect(4, 92, 56, 5);
    c.strokeStyle = '#e5484d'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(46, 40); c.quadraticCurveTo(66, 26, 86, 44); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(80, 48); c.lineTo(92, 50); c.lineTo(88, 38); c.closePath(); c.fill();
  },
  mpindep(c) {
    shadow(c, 50, 112);
    c.fillStyle = 'rgba(58,66,80,.3)'; for (let k = 0; k < 7; k++) { const x = 10 + k * 16; circ(c, x, 92, 6); c.fill(); c.beginPath(); c.arc(x, 110, 10, Math.PI, 0); c.fill(); }
    c.save(); c.translate(46, 80); c.rotate(-.18);
    c.fillStyle = '#8a6a4a'; c.fillRect(-2, -74, 4, 80); mpTaegeuk(c, 2, -74, 46);
    c.fillStyle = '#efc39f'; rr(c, -9, -10, 18, 16, 6); c.fill(); c.fillStyle = '#ffffff'; rr(c, -10, 4, 20, 14, 4); c.fill();
    c.restore();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.6; c.lineCap = 'round'; for (const [x0, y0, x1, y1] of [[20, 16, 28, 24], [14, 34, 24, 36], [100, 60, 110, 58], [98, 76, 108, 80]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } c.lineCap = 'butt';
  },
  mpliberation(c) {
    c.fillStyle = '#fff1d0'; rr(c, 6, 6, 108, 108, 12); c.fill();
    c.fillStyle = '#ffb020'; c.beginPath(); c.arc(60, 84, 30, Math.PI, 0); c.fill();
    c.strokeStyle = '#ffb020'; c.lineWidth = 3; for (let k = 0; k <= 8; k++) { const a = Math.PI + k * Math.PI / 8; c.beginPath(); c.moveTo(60 + Math.cos(a) * 36, 84 + Math.sin(a) * 36); c.lineTo(60 + Math.cos(a) * 48, 84 + Math.sin(a) * 48); c.stroke(); }
    c.fillStyle = '#5ab08a'; rr(c, 6, 84, 108, 30, 12); c.fill(); c.fillRect(6, 84, 108, 8);
    c.save(); c.translate(64, 30); c.rotate(-.08); mpTaegeuk(c, -24, -16, 48); c.restore(); c.fillStyle = '#8a6a4a'; c.fillRect(36, 12, 3, 74);
    c.fillStyle = '#c93a3f'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('8.15', 86, 100);
  },
  mpbuilding(c) {
    shadow(c, 54, 112);
    mpBricks(c, 14, 30, 92, 72, '#a8483a');
    c.fillStyle = '#ece4d4'; c.fillRect(10, 26, 100, 6); c.fillRect(12, 64, 96, 4); c.fillRect(10, 100, 100, 6);
    c.fillStyle = '#4a4f5a'; c.beginPath(); c.moveTo(8, 27); c.lineTo(24, 12); c.lineTo(96, 12); c.lineTo(112, 27); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(24, 9, 72, 4);
    for (const y of [36, 72]) for (const x of [22, 44, 68, 88]) { c.fillStyle = '#ffffff'; c.fillRect(x - 1, y - 1, 12, 24); c.beginPath(); c.arc(x + 5, y - 1, 6, Math.PI, 0); c.fill(); c.fillStyle = '#6a8aa0'; c.fillRect(x + 1, y + 1, 8, 20); c.beginPath(); c.arc(x + 5, y + 1, 4, Math.PI, 0); c.fill(); }
  },
  mptrace(c) {
    c.fillStyle = '#ecdcb8'; rr(c, 6, 6, 108, 108, 12); c.fill();
    c.fillStyle = 'rgba(160,130,90,.35)'; for (let k = 0; k < 40; k++) { circ(c, 10 + (k * 23) % 100, 10 + (k * 37) % 100, 1); c.fill(); }
    for (let k = 0; k < 4; k++) { const x = 20 + k * 20, y = 96 - k * 22, s = k % 2 ? 6 : -6; c.save(); c.translate(x + s, y); c.rotate(.6); c.fillStyle = '#9a7a50'; ell(c, 0, 0, 5, 8); c.fill(); for (let j = 0; j < 4; j++) { circ(c, -4 + j * 2.8, -10, 1.6); c.fill(); } c.restore(); }
    c.strokeStyle = '#3a4250'; c.lineWidth = 5; circ(c, 76, 44, 18); c.stroke(); c.fillStyle = 'rgba(255,255,255,.3)'; circ(c, 76, 44, 15); c.fill();
    c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(89, 57); c.lineTo(104, 72); c.stroke(); c.lineCap = 'butt';
  },
  mplesson(c) {
    shadow(c, 50, 112);
    c.fillStyle = '#8a5a3a'; c.beginPath(); c.moveTo(8, 72); c.lineTo(60, 82); c.lineTo(112, 72); c.lineTo(112, 104); c.lineTo(60, 112); c.lineTo(8, 104); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(12, 68); c.quadraticCurveTo(36, 62, 60, 76); c.lineTo(60, 106); c.quadraticCurveTo(36, 94, 12, 100); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(108, 68); c.quadraticCurveTo(84, 62, 60, 76); c.lineTo(60, 106); c.quadraticCurveTo(84, 94, 108, 100); c.closePath(); c.fill();
    c.fillStyle = '#c9ced6'; for (let k = 0; k < 4; k++) { c.fillRect(20, 76 + k * 6, 32, 2); c.fillRect(68, 76 + k * 6, 32, 2); }
    c.fillStyle = 'rgba(255,224,122,.45)'; circ(c, 60, 34, 26); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 60, 30, 14); c.fill(); c.fillStyle = '#9aa3ad'; rr(c, 54, 42, 12, 10, 2); c.fill(); c.fillStyle = '#7a8692'; c.fillRect(54, 46, 12, 2);
    c.strokeStyle = '#e0a820'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(56, 40); c.lineTo(58, 30); c.lineTo(62, 30); c.lineTo(64, 40); c.stroke();
    star(c, 26, 22, 6, 2.6, '#ffd24a'); star(c, 96, 26, 5, 2.2, '#ffd24a');
  }
});

Object.assign(ART, {
  // cây trà mi mùa đông: tán lá xanh thẫm bóng, hoa đỏ nhụy vàng, tuyết mỏng trên tán, vài bông rụng dưới gốc
  mpCamellia(c) {
    c.fillStyle = 'rgba(30,40,40,.18)'; ell(c, 0, 2, 38, 7); c.fill();
    c.fillStyle = '#5a3a26'; c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-3, -24, -4, -44); c.lineTo(4, -44); c.quadraticCurveTo(3, -24, 6, 0); c.closePath(); c.fill();
    const cl = [[-26, -58, 22], [0, -76, 27], [26, -60, 22], [-12, -44, 18], [14, -42, 18], [0, -100, 17], [-20, -84, 15], [20, -86, 15]];
    for (const [x, y, r] of cl) { c.fillStyle = '#244a32'; circ(c, x, y, r); c.fill(); }
    for (const [x, y, r] of cl) { c.fillStyle = '#2f6040'; circ(c, x - r * .25, y - r * .25, r * .7); c.fill(); }
    c.fillStyle = 'rgba(160,210,170,.5)'; for (let k = 0; k < 22; k++) { const [x, y, r] = cl[k % cl.length]; ell(c, x + Math.cos(k * 2.3) * r * .6, y + Math.sin(k * 1.7) * r * .6, 3.4, 1.4); c.fill(); }
    c.fillStyle = '#ffffff'; for (const [x, y, r] of cl) { if (y < -50) { c.beginPath(); c.arc(x, y, r, Math.PI * 1.15, Math.PI * 1.85); c.quadraticCurveTo(x, y - r * .62, x - r * .82, y - r * .56); c.fill(); } }
    const fl = [[-30, -50], [-14, -66], [8, -60], [26, -48], [-4, -88], [16, -78], [-24, -76], [30, -70], [2, -108], [-10, -36], [12, -34], [-36, -62], [22, -94], [-16, -96]];
    for (const [x, y] of fl) { c.fillStyle = '#b8202e'; circ(c, x, y, 4.8); c.fill(); c.fillStyle = '#d93445'; circ(c, x - .8, y - .8, 3.6); c.fill(); c.fillStyle = '#ffd24a'; circ(c, x, y, 1.5); c.fill(); }
    for (const [x, y] of [[-20, 2], [14, 4], [28, 0], [-34, 4]]) { c.fillStyle = '#c92a3a'; ell(c, x, y, 4, 2.4); c.fill(); }
  },
  // bảo tàng lịch sử cận đại: tòa gạch đỏ hai tầng, đai đá trắng, cửa sổ vòm, cổng giữa có bậc thềm, mái xám phủ tuyết, biển 근대역사관
  mpHistoryHall(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 150, 12); c.fill();
    c.fillStyle = '#b8b0a4'; c.fillRect(-134, -16, 268, 16); c.fillStyle = '#a8a094'; c.fillRect(-134, -16, 268, 3);
    mpBricks(c, -128, -122, 256, 106, '#a8483a');
    c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(100, -122, 28, 106);
    c.fillStyle = '#ece4d4'; c.fillRect(-131, -72, 262, 6); c.fillRect(-134, -128, 268, 8); for (const x of [-128, 122]) c.fillRect(x, -122, 6, 106);
    const win = (x, y, h) => { c.fillStyle = '#ece4d4'; c.fillRect(x - 11, y, 22, h); c.beginPath(); c.arc(x, y, 11, Math.PI, 0); c.fill(); c.fillStyle = (x * 7 + y) % 5 === 0 ? 'rgba(255,226,170,.95)' : '#5f7a8f'; c.fillRect(x - 8, y, 16, h - 3); c.beginPath(); c.arc(x, y, 8, Math.PI, 0); c.fill(); c.strokeStyle = '#ece4d4'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y - 8); c.lineTo(x, y + h - 3); c.moveTo(x - 8, y + h * .4); c.lineTo(x + 8, y + h * .4); c.stroke(); };
    for (const x of [-104, -70, -40, 40, 70, 104]) { win(x, -104, 28); win(x, -54, 30); }
    mpBricks(c, -28, -122, 56, 106, '#b85a48');
    c.fillStyle = '#ece4d4'; c.fillRect(-30, -128, 60, 8); c.fillRect(-30, -72, 60, 6);
    c.fillStyle = '#ece4d4'; c.fillRect(-16, -50, 32, 34); c.beginPath(); c.arc(0, -50, 16, Math.PI, 0); c.fill();
    c.fillStyle = '#4a3226'; c.fillRect(-12, -50, 24, 34); c.beginPath(); c.arc(0, -50, 12, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,226,170,.75)'; c.fillRect(-9, -46, 7, 28); c.fillRect(2, -46, 7, 28);
    c.fillStyle = '#c8c0b4'; c.fillRect(-26, -16, 52, 5); c.fillRect(-22, -11, 44, 5); c.fillRect(-18, -6, 36, 6);
    c.fillStyle = '#4a4f5a'; c.beginPath(); c.moveTo(-138, -128); c.lineTo(-114, -152); c.lineTo(114, -152); c.lineTo(138, -128); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(20,20,30,.3)'; c.lineWidth = 1; for (let y = -146; y < -128; y += 6) { const k = (y + 152) / 24; c.beginPath(); c.moveTo(-114 - 24 * k, y); c.lineTo(114 + 24 * k, y); c.stroke(); }
    c.fillStyle = '#ece4d4'; c.beginPath(); c.moveTo(-24, -152); c.lineTo(0, -168); c.lineTo(24, -152); c.closePath(); c.fill(); c.fillStyle = '#a8483a'; circ(c, 0, -157, 4); c.fill();
    c.fillStyle = '#ffffff'; rr(c, -116, -156, 232, 6, 3); c.fill(); for (const [x, w] of [[-126, 14], [126, 14]]) { ell(c, x, -130, w, 3); c.fill(); }
    c.fillStyle = '#e8f2fa'; for (let x = -130; x < 130; x += 16) { c.beginPath(); c.moveTo(x, -128); c.lineTo(x + 2.4, -122 + (x * 3 % 4)); c.lineTo(x + 5, -128); c.fill(); }
    koSign(c, 0, -94, 94, 20, '#3a2a20', '#f4ecd8', '근대역사관', 13);
    c.fillStyle = '#ffffff'; for (const [x, w] of [[-110, 24], [96, 30]]) { ell(c, x, 2, w, 4); c.fill(); }
  },
  // trung tâm hỗ trợ gia đình đa văn hóa: tòa ba tầng sáng màu, mái hiên cửa sổ bảy màu, tranh tường in bàn tay nhiều màu da, dây cờ đuôi nheo trên mái
  mpCenter(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 126, 11); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(-112, -136, 224, 136); c.fillStyle = '#e2dccf'; c.fillRect(98, -136, 14, 136);
    const cols = ['#e5484d', '#ffd24a', '#2bb35a', '#3f8ee0', '#b38cf0'];
    for (let f = 0; f < 2; f++) for (let k = 0; k < 5; k++) { const x = -96 + k * 40, y = -124 + f * 40; c.fillStyle = (k + f) % 3 === 0 ? 'rgba(255,226,170,.95)' : '#9cc3dd'; c.fillRect(x, y + 6, 30, 22); c.fillStyle = '#ffffff'; c.fillRect(x + 14, y + 6, 2, 22); c.fillStyle = cols[(k + f * 2) % 5]; c.beginPath(); c.moveTo(x - 3, y + 6); c.lineTo(x + 33, y + 6); c.lineTo(x + 30, y); c.lineTo(x, y); c.closePath(); c.fill(); }
    c.fillStyle = '#fff6dc'; c.fillRect(-104, -46, 132, 40); c.strokeStyle = '#e0d4b4'; c.lineWidth = 1.4; c.strokeRect(-104, -46, 132, 40);
    const hand = (x, y, col, r) => { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = col; ell(c, 0, 2, 6, 7); c.fill(); for (let j = 0; j < 4; j++) { rr(c, -5.4 + j * 3.4, -10, 2.8, 9, 1.4); c.fill(); } c.save(); c.translate(6, 2); c.rotate(.8); rr(c, -1.4, -6, 2.8, 7, 1.4); c.fill(); c.restore(); c.restore(); };
    for (const [x, y, col, r] of [[-88, -24, '#f1cdb3', -.3], [-66, -30, '#8a5a3a', -.1], [-44, -22, '#e8b996', .1], [-22, -30, '#c98f6a', .25], [2, -24, '#f6d3bb', .35], [16, -32, '#6b4226', .5]]) hand(x, y, col, r);
    for (const [x, y] of [[-77, -40], [-33, -40], [10, -12]]) { c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(x, y + 4); c.bezierCurveTo(x - 5, y, x - 4, y - 4, x, y - 1.6); c.bezierCurveTo(x + 4, y - 4, x + 5, y, x, y + 4); c.fill(); }
    c.fillStyle = '#5f7a8f'; c.fillRect(42, -44, 50, 44); c.fillStyle = 'rgba(255,226,170,.7)'; c.fillRect(46, -40, 42, 40); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(67, -40); c.lineTo(67, 0); c.stroke();
    c.fillStyle = '#2f8a8a'; c.beginPath(); c.moveTo(36, -46); c.lineTo(98, -46); c.lineTo(92, -54); c.lineTo(42, -54); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; rr(c, -116, -142, 232, 7, 3.5); c.fill();
    c.strokeStyle = '#6b7280'; c.lineWidth = .8; c.beginPath(); c.moveTo(-108, -150); c.quadraticCurveTo(0, -138, 108, -150); c.stroke();
    for (let k = 0; k < 15; k++) { const x = -102 + k * 14.6, tt = (x + 108) / 216, y = (1 - tt) * (1 - tt) * -150 + 2 * (1 - tt) * tt * -138 + tt * tt * -150; c.fillStyle = cols[k % 5]; c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x + 4, y); c.lineTo(x, y + 8); c.closePath(); c.fill(); }
    c.fillStyle = '#7a8692'; c.fillRect(-110, -152, 3, 12); c.fillRect(107, -152, 3, 12);
    c.fillStyle = '#ffffff'; for (const [x, w] of [[-80, 26], [70, 24]]) { ell(c, x, 2, w, 4); c.fill(); }
  },
  // nhà giao lưu quốc tế: sảnh kính xanh mái phẳng trắng, quả địa cầu trên mặt tiền, năm cột cờ phía trước: cờ Hàn ở giữa, cờ Việt bên cạnh, ba cờ giao lưu chung chung
  mpExchange(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 146, 12); c.fill();
    c.fillStyle = '#e6ecf2'; c.fillRect(-126, -112, 252, 112);
    const g = c.createLinearGradient(0, -100, 0, -8); g.addColorStop(0, '#7aa8c8'); g.addColorStop(1, '#cfe4f2'); c.fillStyle = g; c.fillRect(-118, -96, 236, 88);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.2; for (let x = -118; x <= 118; x += 21.4) { c.beginPath(); c.moveTo(x, -96); c.lineTo(x, -8); c.stroke(); } for (const y of [-66, -36]) { c.beginPath(); c.moveTo(-118, y); c.lineTo(118, y); c.stroke(); }
    c.fillStyle = 'rgba(255,226,170,.65)'; c.fillRect(-32, -34, 64, 26);
    c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.moveTo(-118, -96); c.lineTo(-70, -96); c.lineTo(-118, -40); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; rr(c, -134, -122, 268, 12, 5); c.fill(); c.fillStyle = '#dfe5ec'; c.fillRect(-130, -112, 260, 4);
    c.fillStyle = '#ffffff'; circ(c, 0, -136, 15); c.fill(); c.fillStyle = '#5aa6e0'; circ(c, 0, -136, 12); c.fill(); c.fillStyle = '#5ad18a'; ell(c, -4, -139, 5, 3.4); c.fill(); ell(c, 4, -131, 4, 4); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 1; ell(c, 0, -136, 12, 4); c.stroke(); ell(c, 0, -136, 4.4, 12); c.stroke();
    c.fillStyle = '#9a948a'; c.fillRect(-126, -8, 252, 8);
    for (let k = 0; k < 5; k++) { const x = -100 + k * 50; c.fillStyle = '#c9ced6'; c.fillRect(x - 1.6, -126, 3.2, 126); c.fillStyle = '#9aa3ad'; ell(c, x, 0, 6, 2.4); c.fill(); c.fillStyle = '#d9a020'; circ(c, x, -127, 2.4); c.fill(); if (k === 2) mpTaegeuk(c, x + 1.6, -122, 30); else if (k === 3) mpVnFlag(c, x + 1.6, -122, 30); else mpFlag(c, x + 1.6, -122, 30, 19, [0, 1, , , 2][k]); }
    c.fillStyle = '#ffffff'; for (const [x, w] of [[-60, 30], [80, 24]]) { ell(c, x, 2, w, 4); c.fill(); }
  },
  // sạp đồ khô: mái bạt sọc xanh, chuỗi cá vàng khô và mực khô treo thành hàng, mẹt cá cơm và tôm khô; biển 건어물
  mpDryStall(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 3, 58, 7); c.fill();
    c.fillStyle = '#8a6242'; c.fillRect(-52, -30, 104, 8); c.fillRect(-48, -22, 5, 22); c.fillRect(43, -22, 5, 22);
    for (const [x, col, dot] of [[-30, '#b8a070', '#e8eef4'], [0, '#a88a5a', '#ff9a6a'], [30, '#b8a070', '#c9ced6']]) { c.fillStyle = col; ell(c, x, -32, 14, 5); c.fill(); c.fillStyle = dot; for (let k = 0; k < 9; k++) { ell(c, x - 9 + (k * 7) % 18, -33 + (k % 3) - 1, 2.4, 1); c.fill(); } }
    c.fillStyle = '#6b4a30'; c.fillRect(-52, -100, 4, 70); c.fillRect(48, -100, 4, 70); c.fillRect(-54, -96, 108, 4);
    for (const x of [-34, -17, 0, 17, 34]) { c.strokeStyle = '#c8b48a'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, -92); c.lineTo(x, -46); c.stroke(); for (let k = 0; k < 3; k++) { const y = -84 + k * 13; c.fillStyle = '#c99a40'; ell(c, x, y, 3.4, 6.4); c.fill(); c.fillStyle = '#e8c070'; ell(c, x - 1, y - 1, 1.8, 4.4); c.fill(); c.fillStyle = '#8a6a30'; c.beginPath(); c.moveTo(x - 3, y + 6); c.lineTo(x, y + 10); c.lineTo(x + 3, y + 6); c.fill(); } }
    for (const x of [-46, 46]) { c.fillStyle = '#e8d8b8'; c.beginPath(); c.moveTo(x - 6, -90); c.lineTo(x + 6, -90); c.lineTo(x + 5, -66); c.lineTo(x - 5, -66); c.closePath(); c.fill(); c.strokeStyle = '#d8c098'; c.lineWidth = 1.6; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x + k * 2, -66); c.lineTo(x + k * 3, -54); c.stroke(); } }
    c.save(); c.beginPath(); c.moveTo(-60, -98); c.lineTo(60, -98); c.lineTo(54, -114); c.lineTo(-54, -114); c.closePath(); c.clip();
    for (let k = 0; k < 11; k++) { c.fillStyle = k % 2 ? '#ffffff' : '#3f6fb0'; c.fillRect(-60 + k * 11, -114, 11, 16); } c.restore();
    c.fillStyle = '#ffffff'; rr(c, -56, -118, 112, 6, 3); c.fill();
    koSign(c, 0, -128, 64, 20, '#2f5a8a', '#ffffff', '건어물', 13);
  },
  // bể bạch tuộc chân mảnh: bể kính nước xanh có ba con bạch tuộc, bọt khí, chậu đỏ dưới đất; biển 세발낙지
  mpNakjiTank(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 3, 52, 7); c.fill();
    c.fillStyle = '#9aa3ad'; c.fillRect(-46, -30, 92, 6); c.fillRect(-42, -24, 4, 24); c.fillRect(38, -24, 4, 24);
    c.fillStyle = 'rgba(120,190,220,.55)'; c.fillRect(-42, -80, 84, 50); c.fillStyle = 'rgba(80,150,190,.35)'; c.fillRect(-42, -60, 84, 30);
    for (const [x, y, s] of [[-22, -50, 1], [6, -42, .9], [26, -58, .8]]) {
      c.save(); c.translate(x, y); c.scale(s, s);
      c.strokeStyle = '#b8705a'; c.lineWidth = 1.6; c.lineCap = 'round'; for (let k = 0; k < 6; k++) { const a = Math.PI * .15 + k * Math.PI * .14; c.beginPath(); c.moveTo(0, 2); c.quadraticCurveTo(Math.cos(a) * 8, 6 + Math.sin(a) * 4, Math.cos(a) * 12, 12 + Math.sin(k) * 3); c.stroke(); } c.lineCap = 'butt';
      c.fillStyle = '#c97a6a'; ell(c, 0, -4, 6, 8); c.fill(); c.fillStyle = '#e0a090'; ell(c, -1.6, -7, 2.4, 3); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, -2, 1, 1); c.fill(); circ(c, 2, 1, 1); c.fill();
      c.restore();
    }
    c.fillStyle = 'rgba(255,255,255,.7)'; for (const [x, y, r] of [[-34, -70, 2], [-32, -62, 1.4], [34, -74, 1.8], [14, -66, 1.2], [-6, -74, 1.6]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-40, -78, 10, 46);
    c.strokeStyle = '#c9ced6'; c.lineWidth = 2.4; c.strokeRect(-42, -80, 84, 50); c.fillStyle = '#7a8692'; c.fillRect(-44, -84, 88, 5);
    c.fillStyle = '#e5484d'; ell(c, 40, -6, 15, 6); c.fill(); c.fillStyle = '#c93a3f'; ell(c, 40, -8, 12, 4); c.fill(); c.strokeStyle = '#c97a6a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(34, -10); c.quadraticCurveTo(30, -18, 34, -22); c.moveTo(44, -10); c.quadraticCurveTo(48, -16, 46, -20); c.stroke();
    c.fillStyle = '#2f6fb0'; c.fillRect(-48, -98, 96, 6); c.fillStyle = '#9aa3ad'; c.fillRect(-46, -92, 3, 8); c.fillRect(43, -92, 3, 8);
    koSign(c, 0, -110, 80, 20, '#c93a3f', '#ffffff', '세발낙지', 12);
  },
  // quán cá đuối nhỏ: tường kem, mái ngói xám phủ tuyết, cửa sổ ấm, rèm cửa xanh in hình con cá đuối, chậu than bốc hơi; biển 홍어
  mpHongeo(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 82, 10); c.fill();
    c.fillStyle = '#e8dcc4'; c.fillRect(-70, -88, 140, 88); c.fillStyle = '#d8ccb4'; c.fillRect(56, -88, 14, 88);
    c.fillStyle = '#8a6242'; c.fillRect(-70, -6, 140, 6);
    c.fillStyle = '#6b4a30'; c.fillRect(-60, -64, 42, 36); c.fillStyle = 'rgba(255,220,160,.95)'; c.fillRect(-57, -61, 36, 30); c.fillStyle = '#6b4a30'; c.fillRect(-40, -61, 2, 30); c.fillRect(-57, -47, 36, 2);
    c.fillStyle = 'rgba(240,240,240,.5)'; for (const [x, y, r] of [[-46, -54, 4], [-36, -58, 5]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#5a3a26'; c.fillRect(4, -60, 48, 60); c.fillStyle = 'rgba(255,226,170,.6)'; c.fillRect(8, -56, 40, 56);
    c.fillStyle = '#2f4a7a'; c.fillRect(4, -60, 48, 26); c.strokeStyle = '#f4efe4'; c.lineWidth = 1; for (const x of [16, 28, 40]) { c.beginPath(); c.moveTo(x, -60); c.lineTo(x, -34); c.stroke(); }
    c.fillStyle = '#f4efe4'; c.beginPath(); c.moveTo(28, -54); c.quadraticCurveTo(40, -50, 36, -44); c.lineTo(30, -46); c.lineTo(28, -38); c.lineTo(26, -46); c.lineTo(20, -44); c.quadraticCurveTo(16, -50, 28, -54); c.fill();
    c.fillStyle = '#4a4f5a'; c.beginPath(); c.moveTo(-86, -84); c.quadraticCurveTo(-70, -90, -62, -110); c.lineTo(62, -110); c.quadraticCurveTo(70, -90, 86, -84); c.quadraticCurveTo(0, -98, -86, -84); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(20,20,30,.35)'; c.lineWidth = 1; for (let x = -56; x <= 56; x += 8) { c.beginPath(); c.moveTo(x, -110); c.lineTo(x * 1.25, -90); c.stroke(); }
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-64, -108); c.lineTo(64, -108); c.quadraticCurveTo(70, -98, 78, -92); c.quadraticCurveTo(0, -102, -78, -92); c.quadraticCurveTo(-70, -98, -64, -108); c.closePath(); c.fill();
    c.fillStyle = '#3a3f48'; c.fillRect(-60, -114, 120, 6); c.fillStyle = '#ffffff'; rr(c, -58, -118, 116, 5, 2.5); c.fill();
    koSign(c, 0, -76, 58, 22, '#2b2f36', '#ffd24a', '홍어', 14);
    c.fillStyle = '#6b7280'; rr(c, -66, -18, 18, 14, 3); c.fill(); c.fillStyle = '#ff7a3a'; ell(c, -57, -18, 7, 2.4); c.fill(); c.fillStyle = 'rgba(240,240,240,.55)'; circ(c, -56, -28, 4); c.fill(); circ(c, -53, -36, 5); c.fill();
    c.fillStyle = '#ffffff'; for (const [x, w] of [[-30, 22], [50, 20]]) { ell(c, x, 2, w, 4); c.fill(); }
  },
  // trạm cáp treo: khối bê tông kính, buồng máy trên mái có bánh xe lớn (hai sợi cáp và cabin vẽ ở nền và lớp động, chạy về phía núi Yudalsan); biển 해상케이블카
  mpCableStation(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 106, 11); c.fill();
    c.fillStyle = '#cdd2d8'; c.fillRect(-90, -120, 180, 120); c.fillStyle = '#b8bec6'; c.fillRect(74, -120, 16, 120);
    const g = c.createLinearGradient(0, -110, 0, -20); g.addColorStop(0, '#8ab8d8'); g.addColorStop(1, '#cfe4f2'); c.fillStyle = g; c.fillRect(-82, -110, 150, 60);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.2; for (let x = -82; x <= 68; x += 25) { c.beginPath(); c.moveTo(x, -110); c.lineTo(x, -50); c.stroke(); }
    c.fillStyle = '#5f7a8f'; c.fillRect(-30, -46, 60, 46); c.fillStyle = 'rgba(255,226,170,.7)'; c.fillRect(-26, -42, 52, 42); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -42); c.lineTo(0, 0); c.stroke();
    c.fillStyle = '#9aa3ad'; c.fillRect(-70, -160, 110, 40); c.fillStyle = '#7a8692'; c.fillRect(-70, -124, 110, 4);
    c.fillStyle = '#2b2f36'; circ(c, -44, -142, 15); c.fill(); c.fillStyle = '#c9ced6'; circ(c, -44, -142, 11); c.fill(); c.fillStyle = '#2b2f36'; circ(c, -44, -142, 3); c.fill();
    c.strokeStyle = '#2b2f36'; c.lineWidth = 1.4; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; c.beginPath(); c.moveTo(-44, -142); c.lineTo(-44 + Math.cos(a) * 11, -142 + Math.sin(a) * 11); c.stroke(); }
    c.fillStyle = '#e5484d'; c.fillRect(-70, -164, 110, 5);
    c.fillStyle = '#ffffff'; rr(c, -74, -168, 118, 6, 3); c.fill(); rr(c, -94, -124, 188, 6, 3); c.fill();
    koSign(c, 0, -82, 118, 20, '#1f4a6a', '#ffffff', '해상케이블카', 12);
    c.fillStyle = '#ffffff'; for (const [x, w] of [[-70, 20], [60, 24]]) { ell(c, x, 2, w, 4); c.fill(); }
  },
  // bến tàu khách: mái trắng uốn như sóng, mặt kính xanh, cửa tự động giữa, phao cứu sinh treo tường, bảng giờ tàu; biển 여객선
  mpTerminal(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 160, 12); c.fill();
    const g = c.createLinearGradient(0, -90, 0, 0); g.addColorStop(0, '#6a9ac0'); g.addColorStop(1, '#cfe4f2'); c.fillStyle = g; c.fillRect(-140, -90, 280, 90);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.2; for (let x = -140; x <= 140; x += 20) { c.beginPath(); c.moveTo(x, -90); c.lineTo(x, 0); c.stroke(); } c.beginPath(); c.moveTo(-140, -46); c.lineTo(140, -46); c.stroke();
    c.fillStyle = 'rgba(255,226,170,.6)'; c.fillRect(-36, -40, 72, 40); c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -40); c.lineTo(0, 0); c.stroke();
    c.fillStyle = '#2b2f36'; rr(c, -110, -40, 46, 22, 2); c.fill(); c.fillStyle = '#ffb020'; for (let k = 0; k < 4; k++) c.fillRect(-106, -36 + k * 4.6, 18 + (k % 2) * 8, 2.4); c.fillStyle = '#5ad18a'; for (let k = 0; k < 4; k++) c.fillRect(-80, -36 + k * 4.6, 10, 2.4);
    c.strokeStyle = '#ff7a1a'; c.lineWidth = 5; circ(c, 104, -30, 11); c.stroke(); c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.setLineDash([6, 11]); circ(c, 104, -30, 11); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-156, -86); for (let x = -156; x <= 156; x += 6) c.lineTo(x, -96 - Math.sin((x + 156) / 312 * Math.PI * 3) * 10 - 6); c.lineTo(156, -86); c.closePath(); c.fill();
    c.fillStyle = '#dfe5ec'; c.beginPath(); c.moveTo(-156, -86); c.lineTo(156, -86); c.lineTo(150, -82); c.lineTo(-150, -82); c.closePath(); c.fill();
    c.fillStyle = '#9aa3ad'; for (const x of [-140, -70, 70, 140]) c.fillRect(x - 2, -86, 4, 86);
    koSign(c, 0, -98, 80, 22, '#1f4a6a', '#ffffff', '여객선', 15);
    c.fillStyle = '#ffffff'; for (const [x, w] of [[-90, 26], [100, 30]]) { ell(c, x, 2, w, 4); c.fill(); }
  },
  // ống nhòm ngắm cảnh cho xu và bảng hình các hòn đảo nhỏ trên biển; biển 다도해
  mpViewer(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 8, 3, 46, 6); c.fill();
    c.fillStyle = '#7a8692'; c.fillRect(-24, -40, 5, 40); c.fillStyle = '#5a6270'; ell(c, -21.5, 0, 9, 3); c.fill();
    c.save(); c.translate(-21, -46); c.rotate(-.25); c.fillStyle = '#2f6fb0'; rr(c, -16, -8, 32, 16, 6); c.fill(); c.fillStyle = '#1f4a80'; rr(c, 12, -9, 8, 18, 3); c.fill(); c.fillStyle = '#9cc3dd'; ell(c, 20, 0, 2.4, 6); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(-6, -10, 6, 3); c.restore();
    c.fillStyle = '#6b4a30'; c.fillRect(6, -28, 4, 28); c.fillRect(48, -28, 4, 28);
    c.fillStyle = '#2f4a6a'; rr(c, 0, -64, 58, 38, 3); c.fill();
    c.fillStyle = '#9cc3dd'; c.fillRect(4, -60, 50, 30); c.fillStyle = '#5a8ab0'; c.fillRect(4, -42, 50, 12);
    c.fillStyle = '#3a5a44'; for (const [x, w, h] of [[12, 8, 6], [24, 11, 9], [38, 7, 5], [48, 5, 4], [18, 4, 3]]) { c.beginPath(); c.moveTo(x - w, -42); c.quadraticCurveTo(x, -42 - h * 2, x + w, -42); c.closePath(); c.fill(); }
    koSign(c, 29, -74, 54, 18, '#2f6b8a', '#ffffff', '다도해', 12);
  },
  // xe trà thanh yên: thân xe gỗ, hũ thủy tinh mứt yuja vàng, ấm nước bốc hơi, cốc giấy, mái bạt sọc vàng trắng; biển 유자차
  mpYujaCart(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 3, 54, 7); c.fill();
    c.fillStyle = '#8a6242'; c.fillRect(-48, -54, 96, 26); c.fillStyle = '#a87a52'; c.fillRect(-48, -54, 96, 4); c.fillStyle = '#6b4a30'; for (const x of [-24, 0, 24]) c.fillRect(x - 1, -50, 2, 22);
    c.strokeStyle = '#3a2a20'; c.lineWidth = 3; circ(c, -30, -10, 10); c.stroke(); circ(c, 30, -10, 10); c.stroke(); c.fillStyle = '#3a2a20'; circ(c, -30, -10, 2); c.fill(); circ(c, 30, -10, 2); c.fill(); c.fillRect(-48, -30, 96, 5);
    for (const [x, h] of [[-38, 20], [-24, 24], [-10, 20]]) { c.fillStyle = 'rgba(220,240,250,.7)'; rr(c, x - 6, -54 - h, 12, h, 3); c.fill(); c.fillStyle = '#ffc020'; c.fillRect(x - 5, -54 - h * .7, 10, h * .7 - 1); c.fillStyle = '#ffe080'; for (let k = 0; k < 3; k++) { ell(c, x - 2 + (k % 2) * 4, -54 - h * .5 + k * 4, 2.4, 1.4); c.fill(); } c.fillStyle = '#c9a020'; rr(c, x - 6, -56 - h, 12, 4, 1.5); c.fill(); }
    c.fillStyle = '#c9ced6'; ell(c, 14, -62, 11, 9); c.fill(); c.fillStyle = '#9aa3ad'; c.fillRect(6, -72, 16, 4); c.beginPath(); c.moveTo(24, -64); c.lineTo(34, -70); c.lineTo(33, -66); c.lineTo(24, -60); c.fill();
    for (const x of [30, 40]) { c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 4, -66); c.lineTo(x + 4, -66); c.lineTo(x + 3, -55); c.lineTo(x - 3, -55); c.closePath(); c.fill(); c.fillStyle = '#ffc020'; c.fillRect(x - 3.4, -64, 6.8, 2); }
    c.fillStyle = 'rgba(240,240,240,.6)'; for (const [x, y, r] of [[30, -80, 5], [36, -88, 6], [26, -94, 5]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#9aa3ad'; c.fillRect(-46, -102, 3, 48); c.fillRect(43, -102, 3, 48);
    c.save(); c.beginPath(); c.moveTo(-56, -100); c.lineTo(56, -100); c.lineTo(50, -116); c.lineTo(-50, -116); c.closePath(); c.clip();
    for (let k = 0; k < 10; k++) { c.fillStyle = k % 2 ? '#ffffff' : '#ffc020'; c.fillRect(-56 + k * 11.2, -116, 11.2, 16); } c.restore();
    c.fillStyle = '#ffffff'; rr(c, -52, -120, 104, 6, 3); c.fill();
    koSign(c, -2, -130, 60, 20, '#ffd24a', '#6b4a10', '유자차', 13);
  },
  // đá Gatbawi: hai khối đá đội "nón gat" trên bệ đá ven biển, đá rỗ tổ ong do gió và sóng, bọt sóng quanh chân
  mpGatbawi(c) {
    c.fillStyle = 'rgba(40,70,90,.35)'; ell(c, 0, 6, 80, 12); c.fill();
    c.fillStyle = '#6a5e52'; c.beginPath(); c.moveTo(-76, 4); c.quadraticCurveTo(-70, -22, -46, -28); c.lineTo(-10, -34); c.lineTo(30, -30); c.quadraticCurveTo(66, -24, 76, 4); c.closePath(); c.fill();
    c.fillStyle = '#7a6e60'; c.beginPath(); c.moveTo(-70, -6); c.quadraticCurveTo(-60, -24, -40, -26); c.lineTo(10, -30); c.quadraticCurveTo(-20, -18, -70, -6); c.fill();
    const pillar = (x, h, w) => {
      c.fillStyle = '#8a7a68'; c.beginPath(); c.moveTo(x - w, -26); c.quadraticCurveTo(x - w - 4, -h * .5, x - w * .7, -h); c.lineTo(x + w * .7, -h); c.quadraticCurveTo(x + w + 4, -h * .5, x + w, -26); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,.14)'; c.beginPath(); c.moveTo(x + w * .2, -26); c.lineTo(x + w, -26); c.quadraticCurveTo(x + w + 4, -h * .5, x + w * .7, -h); c.lineTo(x + w * .3, -h); c.closePath(); c.fill();
      c.fillStyle = 'rgba(60,45,35,.55)'; for (let k = 0; k < 10; k++) { ell(c, x - w * .6 + ((k * 7) % 10) / 10 * w * 1.2, -32 - ((k * 13) % 10) / 10 * (h - 40), 2.4 + (k % 3), 1.8 + (k % 2)); c.fill(); }
      c.fillStyle = '#5a4a3a'; ell(c, x, -h - 2, w * 1.5, 5); c.fill(); c.fillStyle = '#4a3e32'; c.beginPath(); c.moveTo(x - w * .55, -h - 3); c.quadraticCurveTo(x - w * .5, -h - 15, x, -h - 16); c.quadraticCurveTo(x + w * .5, -h - 15, x + w * .55, -h - 3); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; ell(c, x - w * .3, -h - 6, w * .7, 2.4); c.fill();
    };
    pillar(-24, 120, 15); pillar(22, 96, 13);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.4; for (const [x, w] of [[-60, 14], [-20, 18], [30, 16], [64, 10]]) { c.beginPath(); c.moveTo(x - w, 6); c.quadraticCurveTo(x, -2, x + w, 6); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.8)'; for (const [x, y, r] of [[-70, 2, 3], [-46, 6, 2.4], [52, 4, 3], [70, 0, 2]]) { circ(c, x, y, r); c.fill(); }
  },
  // giàn phơi rong biển: khung tre, các tấm rong đen vuông phơi trên mành
  mpLaverRack(c) {
    c.fillStyle = 'rgba(30,30,30,.16)'; ell(c, 0, 3, 52, 6); c.fill();
    c.fillStyle = '#8a6a3a'; c.fillRect(-48, -76, 4, 76); c.fillRect(44, -76, 4, 76); c.fillRect(-50, -78, 100, 4); c.fillRect(-50, -40, 100, 3);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) {
      const x = -40 + k * 17, y = -72 + r * 34;
      c.fillStyle = '#d8c89a'; c.fillRect(x - 1, y, 16, 28); c.strokeStyle = 'rgba(120,100,60,.35)'; c.lineWidth = .8; for (let j = 1; j < 6; j++) { c.beginPath(); c.moveTo(x - 1, y + j * 4.6); c.lineTo(x + 15, y + j * 4.6); c.stroke(); }
      c.fillStyle = '#1f2a20'; c.fillRect(x + 1, y + 2, 12, 22); c.fillStyle = 'rgba(80,120,80,.35)'; c.fillRect(x + 2, y + 3, 4, 20);
    }
    c.fillStyle = '#ffffff'; rr(c, -50, -81, 100, 3, 1.5); c.fill();
  },
  // cọc buộc tàu bằng gang, có vòng dây thừng
  mpBollard(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 2, 12, 3.4); c.fill();
    c.fillStyle = '#2b2f36'; rr(c, -7, -18, 14, 18, 3); c.fill(); c.fillStyle = '#3a3f48'; ell(c, 0, -18, 10, 4.4); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-5, -16, 3, 14);
    c.strokeStyle = '#c8b48a'; c.lineWidth = 2.6; ell(c, 0, -10, 9, 3.4); c.stroke(); c.beginPath(); c.moveTo(8, -9); c.quadraticCurveTo(18, -2, 28, 6); c.stroke();
  },
  // tàu cá đậu bến: thân trắng sọc xanh, đáy đỏ, cabin, cột buồm treo cờ màu, lưới xanh và phao cam ở đuôi
  mpBoat(c) {
    c.fillStyle = 'rgba(20,40,60,.3)'; ell(c, 0, 4, 80, 8); c.fill();
    c.fillStyle = '#c93a3f'; c.beginPath(); c.moveTo(-72, -8); c.lineTo(78, -12); c.quadraticCurveTo(70, 4, 50, 4); c.lineTo(-60, 4); c.quadraticCurveTo(-70, 2, -72, -8); c.closePath(); c.fill();
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(-76, -26); c.lineTo(84, -34); c.lineTo(78, -12); c.lineTo(-72, -8); c.closePath(); c.fill();
    c.fillStyle = '#2f6fb0'; c.beginPath(); c.moveTo(-74, -16); c.lineTo(81, -22); c.lineTo(80, -18); c.lineTo(-73, -12); c.closePath(); c.fill();
    c.fillStyle = '#2b2f36'; for (const x of [-50, -20, 10, 40]) { circ(c, x, -16, 4); c.fill(); } c.fillStyle = '#4a4f5a'; for (const x of [-50, -20, 10, 40]) { circ(c, x, -16, 2); c.fill(); }
    c.fillStyle = '#ffffff'; c.fillRect(0, -60, 40, 30); c.fillStyle = '#2f6fb0'; c.fillRect(-2, -64, 44, 6);
    c.fillStyle = '#2b3a55'; for (const x of [5, 18, 30]) c.fillRect(x, -54, 8, 9);
    c.fillStyle = '#8a6a4a'; c.fillRect(-40, -96, 3, 70); c.strokeStyle = '#6b7280'; c.lineWidth = .8; c.beginPath(); c.moveTo(-38, -96); c.lineTo(20, -62); c.moveTo(-38, -96); c.lineTo(-74, -28); c.stroke();
    for (const [y, col] of [[-94, '#e5484d'], [-84, '#ffd24a'], [-74, '#2bb35a'], [-64, '#3f8ee0']]) { c.fillStyle = col; c.beginPath(); c.moveTo(-37, y); c.lineTo(-22, y + 3); c.lineTo(-37, y + 7); c.closePath(); c.fill(); }
    c.fillStyle = '#3a7a5a'; ell(c, -56, -30, 16, 7); c.fill(); c.strokeStyle = 'rgba(30,60,40,.6)'; c.lineWidth = .8; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(-56 + k * 4, -37); c.lineTo(-56 + k * 5, -24); c.stroke(); }
    c.fillStyle = '#ff7a1a'; for (const x of [-68, -46]) { circ(c, x, -36, 4.4); c.fill(); }
  },
  // tàu khách: thân trắng sọc xanh đậm, đáy đỏ, hai tầng cửa sổ, buồng lái phía mũi, ống khói xanh, xuồng cứu sinh cam
  mpFerry(c) {
    c.fillStyle = 'rgba(20,40,60,.3)'; ell(c, 0, 4, 170, 10); c.fill();
    c.fillStyle = '#c93a3f'; c.beginPath(); c.moveTo(-160, -10); c.lineTo(166, -14); c.quadraticCurveTo(150, 6, 120, 6); c.lineTo(-150, 6); c.closePath(); c.fill();
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(-164, -44); c.lineTo(150, -48); c.lineTo(178, -40); c.lineTo(166, -14); c.lineTo(-160, -10); c.closePath(); c.fill();
    c.fillStyle = '#1f3a6a'; c.beginPath(); c.moveTo(-162, -26); c.lineTo(171, -30); c.lineTo(169, -24); c.lineTo(-161, -20); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(-140, -76, 250, 32); c.fillStyle = '#e6eaee'; c.fillRect(-140, -48, 250, 4);
    c.fillStyle = '#2b3a55'; for (let x = -132; x < 104; x += 16) c.fillRect(x, -68, 11, 12);
    c.fillStyle = '#ffffff'; c.fillRect(-110, -102, 170, 26); c.fillStyle = '#2b3a55'; for (let x = -104; x < 50; x += 16) c.fillRect(x, -96, 11, 10);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, -102); c.lineTo(100, -102); c.lineTo(112, -76); c.lineTo(60, -76); c.closePath(); c.fill(); c.fillStyle = '#1f2a44'; c.beginPath(); c.moveTo(66, -98); c.lineTo(98, -98); c.lineTo(104, -86); c.lineTo(66, -86); c.closePath(); c.fill();
    c.fillStyle = '#2f6fb0'; c.fillRect(-90, -130, 26, 28); c.fillStyle = '#ffffff'; c.fillRect(-90, -122, 26, 5); c.fillStyle = '#1f2a44'; c.fillRect(-92, -134, 30, 5);
    c.fillStyle = '#ff7a1a'; for (const x of [-50, 0]) { rr(c, x - 14, -112, 28, 9, 4); c.fill(); }
    c.strokeStyle = '#9aa3ad'; c.lineWidth = 1; c.beginPath(); c.moveTo(-142, -82); c.lineTo(112, -82); c.moveTo(-112, -108); c.lineTo(60, -108); c.stroke();
    c.fillStyle = '#6b7280'; c.fillRect(30, -148, 2, 46); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(32, -148); c.lineTo(46, -144); c.lineTo(32, -140); c.closePath(); c.fill();
  },
  // chim cốc: lông đen ánh xanh đồng, má trắng, mỏ móc vàng ở gốc; đi lạch bạch, đứng yên thì dang cánh phơi khô
  mpcormorant(c, t, moving) {
    const wad = moving ? Math.sin(t * 9) : 0, dry = !moving && Math.sin(t * .9) > .2, flap = dry ? Math.sin(t * 6) * .12 : 0;
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 1, 12, 3); c.fill();
    c.fillStyle = '#1f1a1d'; c.fillRect(-3 + wad * 1.4, -6, 2, 6); c.fillRect(1.6 - wad * 1.4, -6, 2, 6); ell(c, -2 + wad * 1.4, 0, 3.4, 1.2); c.fill(); ell(c, 2.6 - wad * 1.4, 0, 3.4, 1.2); c.fill();
    c.save(); c.translate(0, -6); c.rotate(wad * .08);
    if (dry) {
      for (const s of [-1, 1]) { c.save(); c.translate(s * 4, -14); c.rotate(s * (.35 + flap)); c.fillStyle = '#2b3a34'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 10, -12, s * 18, -6); c.lineTo(s * 16, 2); c.quadraticCurveTo(s * 10, 4, 0, 6); c.closePath(); c.fill(); c.strokeStyle = 'rgba(140,150,120,.5)'; c.lineWidth = .8; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(s * (4 + k * 3.4), -2 - k); c.lineTo(s * (6 + k * 3.4), 4); c.stroke(); } c.restore(); }
    }
    c.fillStyle = '#23292a'; ell(c, 0, -10, 6.6, 11); c.fill();
    c.fillStyle = 'rgba(120,140,100,.35)'; ell(c, -2, -13, 3, 6); c.fill();
    c.fillStyle = '#1f1a1d'; c.beginPath(); c.moveTo(-3, 0); c.lineTo(-8, 6); c.lineTo(-1, 1); c.closePath(); c.fill();
    c.fillStyle = '#23292a'; c.beginPath(); c.moveTo(-3, -18); c.quadraticCurveTo(-4, -26, 1, -30); c.lineTo(4, -28); c.quadraticCurveTo(1, -24, 3, -18); c.closePath(); c.fill();
    c.fillStyle = '#2b3230'; circ(c, 3, -31, 4.6); c.fill();
    c.fillStyle = '#e8e4da'; ell(c, 3.4, -28.6, 3, 2.2); c.fill();
    c.fillStyle = '#e8b020'; c.beginPath(); c.moveTo(6, -32); c.lineTo(8, -29); c.lineTo(5, -28.6); c.closePath(); c.fill();
    c.fillStyle = '#5a5a50'; c.beginPath(); c.moveTo(7, -32.4); c.lineTo(14, -31); c.quadraticCurveTo(15, -29.4, 13.6, -29.4); c.lineTo(7, -30.4); c.closePath(); c.fill();
    c.fillStyle = '#3a9a6a'; circ(c, 4.4, -32, 1.1); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, 4.6, -32, .5); c.fill();
    c.restore();
  }
});
