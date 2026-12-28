// Hình vẽ cho Vùng 21 (Chuncheon, cuối đông, mùa lễ tốt nghiệp): chị Jiwon nhân viên ngân hàng, anh Junho hướng dẫn viên cầm cờ, thầy Gyeongsu dạy lái xe cầm bìa kẹp giấy, cô Seoyeon cầm bó hoa, thầy hiệu trưởng Hyeonsik mặc áo choàng đội mũ tốt nghiệp; ngân hàng, phố dakgalbi và makguksu, trường tiếng Hàn, trường dạy lái xe, khung ảnh tốt nghiệp, cây phủ tuyết, ga xe đạp đường ray, cầu kính Soyang, bến đò đảo Nami, ga cáp treo; vịt cổ xanh
Object.assign(LOOK, {
  bankseo: { skin: '#f6d3bb', hair: '#2b2128', style: 'bob', top: '#2f4a7a', bot: '#2f3a55', shirt: true, nametag: true },
  guidekang: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#e5484d', bot: '#2f3a55', beanie: '#2f3a55', muffler: '#ffd24a', flag: '#3f8ee0', puffer: true },
  driveback: { skin: '#e8b996', hair: '#3a3030', style: 'short', top: '#2bb35a', bot: '#2f3a55', puffer: true, clipboard: true, mustache: true },
  teacherim: { skin: '#f6d3bb', hair: '#3a2420', style: 'long', top: '#f4e6d8', bot: '#8a5ea8', dress: true, glasses: true, bouquet: true },
  principal: { skin: '#ecc3a3', hair: '#cfc9c2', style: 'short', top: '#1f2430', bot: '#1f2430', gown: '#b8323f', gradCap: '#1f2430', glasses: true, mustache: true, iconS: 1.8 },
  cc1: { skin: '#f8d5bd', hair: '#3a2420', style: 'long', top: '#1f2430', bot: '#1f2430', gown: '#3f8ee0', gradCap: '#1f2430' },
  cc2: { skin: '#efc39f', hair: '#231c1c', style: 'short', top: '#1f2430', bot: '#1f2430', gown: '#3f8ee0', gradCap: '#1f2430' },
  cc3: { skin: '#f8d5bd', hair: '#5a3a2a', style: 'pony', top: '#ff9ac1', bot: '#2f3a55', beanie: '#ffffff', muffler: '#ff5d8f', puffer: true },
  cc4: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#ffd24a', bot: '#3f8ee0', kid: true, beanie: '#e5484d', puffer: true }
});

// mũ tốt nghiệp vuông (dùng cho cảnh tung mũ)
function ccCap(c, x, y, a = 0, s = 1) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
  c.fillStyle = '#1f2430'; rr(c, -6, -1, 12, 5, 1.5); c.fill();
  c.fillStyle = '#2f3646'; c.beginPath(); c.moveTo(-11, -1); c.lineTo(0, -5); c.lineTo(11, -1); c.lineTo(0, 3); c.closePath(); c.fill();
  c.strokeStyle = '#ffd24a'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, -1); c.lineTo(7, 0); c.lineTo(7.5, 6); c.stroke();
  c.restore();
}
const ccHeart = (c, x, y, s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x, y + 6 * s); c.bezierCurveTo(x - 12 * s, y - 2 * s, x - 6 * s, y - 12 * s, x, y - 5 * s); c.bezierCurveTo(x + 6 * s, y - 12 * s, x + 12 * s, y - 2 * s, x, y + 6 * s); c.fill(); };
// mặt người đơn giản cho icon: smile, sad, sleep (mắt nhắm), cry (cười híp mắt rơi nước mắt)
function ccFace(c, x, y, r, skin, hair, mood = 'smile') {
  c.fillStyle = skin; circ(c, x, y, r); c.fill();
  c.fillStyle = hair; c.beginPath(); c.arc(x, y, r * 1.03, Math.PI, 0); c.lineTo(x + r, y - r * .15); c.quadraticCurveTo(x, y - r * .55, x - r, y - r * .15); c.closePath(); c.fill();
  const ex = r * .38, ey = y + r * .12;
  c.strokeStyle = '#2b2128'; c.fillStyle = '#2b2128'; c.lineWidth = Math.max(1.2, r * .08); c.lineCap = 'round';
  if (mood === 'smile' || mood === 'sad') { circ(c, x - ex, ey, r * .1); c.fill(); circ(c, x + ex, ey, r * .1); c.fill(); }
  else for (const s of [-1, 1]) { c.beginPath(); if (mood === 'cry') c.arc(x + s * ex, ey + r * .04, r * .14, Math.PI * 1.1, Math.PI * 1.9); else c.arc(x + s * ex, ey - r * .04, r * .14, Math.PI * .1, Math.PI * .9); c.stroke(); }
  c.beginPath();
  if (mood === 'sad') c.arc(x, y + r * .62, r * .22, Math.PI * 1.15, Math.PI * 1.85);
  else if (mood === 'sleep') { c.moveTo(x - r * .12, y + r * .5); c.lineTo(x + r * .12, y + r * .5); }
  else c.arc(x, y + r * .32, r * .24, Math.PI * .15, Math.PI * .85);
  c.stroke();
  c.fillStyle = 'rgba(255,120,140,.35)'; ell(c, x - r * .62, y + r * .38, r * .16, r * .1); c.fill(); ell(c, x + r * .62, y + r * .38, r * .16, r * .1); c.fill();
}

// áo phao chần bông, dải áo choàng tốt nghiệp, mũ tốt nghiệp, bìa kẹp giấy
const _chibiBase18 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase18(c, L, dir, t, walk);
  if (!(L.gradCap || L.gown || L.clipboard || L.puffer)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.puffer) {
    const x1 = L.muffler && !back ? 2 : 8.5;
    c.strokeStyle = shade(L.top, -.22); c.lineWidth = 1;
    for (const y of [by - 24, by - 20.2]) { c.beginPath(); c.moveTo(-8.5, y); c.quadraticCurveTo((x1 - 8.5) / 2, y + 1.6, x1, y); c.stroke(); }
    if (!L.muffler) { c.fillStyle = shade(L.top, .12); rr(c, -7.5, by - 30, 15, 4, 2); c.fill(); }
    if (!back && !side && !L.muffler) { c.strokeStyle = shade(L.top, -.3); c.beginPath(); c.moveTo(0, by - 27); c.lineTo(0, by - 15.5); c.stroke(); }
  }
  if (L.gown) {
    c.strokeStyle = L.gown; c.fillStyle = L.gown; c.lineWidth = 2.6; c.lineCap = 'round';
    if (back) { c.beginPath(); c.moveTo(-7, by - 28); c.lineTo(7, by - 28); c.lineTo(0, by - 18); c.closePath(); c.fill(); }
    else if (side) { c.beginPath(); c.moveTo(2, by - 28); c.lineTo(3.5, by - 16); c.stroke(); }
    else {
      c.beginPath(); c.moveTo(-5, by - 28); c.lineTo(-4, by - 15); c.moveTo(5, by - 28); c.lineTo(4, by - 15); c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-3, by - 28); c.lineTo(3, by - 28); c.lineTo(0, by - 23); c.closePath(); c.fill();
    }
  }
  if (L.gradCap) {
    const col = L.gradCap, sx = side ? 1 : 0, sw = Math.sin(t * 3) * 1.2;
    c.fillStyle = col; rr(c, sx - 10.5, hy - 15, 21, 7, 2.5); c.fill();
    c.fillStyle = shade(col, .18); c.beginPath();
    if (side) { c.moveTo(sx - 16, hy - 15); c.lineTo(sx + 16, hy - 17); c.lineTo(sx + 13, hy - 13.5); c.lineTo(sx - 13, hy - 12); }
    else { c.moveTo(-18, hy - 15); c.lineTo(0, hy - 21); c.lineTo(18, hy - 15); c.lineTo(0, hy - 9.5); }
    c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, sx, hy - 15.5, 1.4); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(sx, hy - 15.5); c.lineTo(sx + 11, hy - 14); c.lineTo(sx + 12 + sw, hy - 6); c.stroke();
    rr(c, sx + 10.6 + sw, hy - 7, 3, 5, 1.2); c.fill();
  }
  if (L.clipboard && !back) {
    const x = side ? 1 : 6, y = by - 25;
    c.fillStyle = '#a8784a'; rr(c, x, y, 10, 13, 1.4); c.fill();
    c.fillStyle = '#fff'; c.fillRect(x + 1.4, y + 2.4, 7.2, 9.2);
    c.fillStyle = '#9aa7b5'; rr(c, x + 3, y - 1, 4, 3, 1); c.fill();
    c.fillStyle = '#7a8796'; for (const k of [5, 7.4, 9.8]) c.fillRect(x + 2.4, y + k, 5, .8);
    c.fillStyle = L.skin; circ(c, x + (side ? 1 : 4), y + 12.5, 2.2); c.fill();
  }
  c.restore();
};

// ───── hiệu ứng động ─────
// mặt hồ Uiam: vệt sáng trôi, tảng băng mỏng dập dềnh, vịt trời bơi
function ccLake(c, x0, x1, y, t) {
  const w = x1 - x0;
  c.fillStyle = 'rgba(255,255,255,.35)';
  for (let i = 0; i < 10; i++) { const xx = x0 + ((i * 97 + t * 8) % w), yy = y + 20 + (i * 37) % 110; c.fillRect(xx, yy, 12 + (i % 3) * 6, 1.4); }
  for (let i = 0; i < 2; i++) {
    const xx = x0 + 70 + i * 190 + Math.sin(t * .2 + i + x0) * 10, yy = y + 34 + i * 44;
    c.fillStyle = 'rgba(160,190,210,.5)'; ell(c, xx + 2, yy + 3, 24, 4); c.fill();
    c.fillStyle = 'rgba(238,246,252,.9)'; ell(c, xx, yy, 25, 5.5); c.fill();
  }
  if ((x0 / 400) % 2 === 1) {
    const dx = x0 + 120 + Math.sin(t * .15 + x0) * 60, dy = y + 64;
    for (const [ox, oy] of [[0, 0], [20, 8]]) {
      const px = dx + ox, py = dy + oy;
      c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1; ell(c, px, py + 2, 12 + (t * 6 % 6), 3); c.stroke();
      c.fillStyle = '#9aa3ad'; ell(c, px, py, 8, 4); c.fill();
      c.fillStyle = '#1f7a4a'; circ(c, px + 6, py - 5, 3.2); c.fill();
      c.fillStyle = '#e8c43a'; c.fillRect(px + 8.5, py - 5.5, 3.4, 1.6);
    }
  }
}
// đò máy chở khách sang đảo Nami, dập dềnh bên bến
function ccFerry(c, x, y, t) {
  const b = Math.sin(t * 1.5) * 1.5;
  c.save(); c.translate(x, y + b); c.rotate(Math.sin(t * 1.1) * .015);
  c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.2; ell(c, 0, 6, 70, 7); c.stroke();
  c.fillStyle = '#2f6fb0'; c.beginPath(); c.moveTo(-64, -12); c.lineTo(64, -12); c.quadraticCurveTo(70, -10, 60, 4); c.lineTo(-56, 4); c.quadraticCurveTo(-68, -4, -64, -12); c.closePath(); c.fill();
  c.fillStyle = '#ffffff'; c.fillRect(-60, -14, 122, 4);
  c.fillStyle = '#f4f6f8'; rr(c, -40, -40, 76, 28, 5); c.fill();
  c.fillStyle = '#9fd0ea'; for (let i = 0; i < 5; i++) { rr(c, -35 + i * 14, -35, 10, 12, 2); c.fill(); }
  c.fillStyle = '#e5484d'; rr(c, -44, -46, 84, 7, 3); c.fill();
  c.fillStyle = '#5d6b7a'; c.fillRect(30, -66, 2, 22);
  const w = Math.sin(t * 4) * 2; c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(32, -66); c.quadraticCurveTo(40, -68 + w, 46, -64); c.lineTo(46, -56); c.quadraticCurveTo(40, -58 + w, 32, -56); c.closePath(); c.fill();
  c.restore();
}
// xe tập lái chạy vòng trong sân, có hộp đèn vàng trên nóc
function ccCar(c, cx, cy, t) {
  const a = t * .45, x = cx + Math.cos(a) * 230, y = cy + Math.sin(a) * 62, dir = -Math.sin(a) >= 0 ? 1 : -1;
  c.save(); c.translate(x, y);
  ART.car(c, { dir, col: '#ffd24a', kind: 'learner' });
  c.fillStyle = '#2bb35a'; rr(c, -9, -50, 18, 9, 2); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-4, -43); c.lineTo(0, -49); c.lineTo(4, -43); c.closePath(); c.fill();
  c.restore();
}
// xe đạp đường ray chạy qua lại dọc hồ, hai người đội mũ len đạp xe
function ccRailBike(c, x0, x1, y, t) {
  const s = .5 - .5 * Math.cos(t * .11), x = x0 + (x1 - x0) * s, dir = Math.sin(t * .11) >= 0 ? 1 : -1, sp = t * 6 * dir;
  c.save(); c.translate(x, y); c.scale(dir, 1);
  c.fillStyle = 'rgba(0,0,0,.2)'; ell(c, 0, 1, 30, 4); c.fill();
  for (const wx of [-20, 20]) { c.fillStyle = '#2b2f38'; circ(c, wx, -4, 5); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 1; c.beginPath(); c.moveTo(wx + Math.cos(sp) * 4, -4 + Math.sin(sp) * 4); c.lineTo(wx - Math.cos(sp) * 4, -4 - Math.sin(sp) * 4); c.stroke(); }
  c.fillStyle = '#e5484d'; rr(c, -28, -14, 56, 7, 3); c.fill();
  c.fillStyle = '#5d6b7a'; c.fillRect(-24, -50, 2.4, 38); c.fillRect(22, -50, 2.4, 38);
  for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff' : '#e5484d'; c.beginPath(); c.moveTo(-28 + i * 9.6, -50); c.lineTo(-18.4 + i * 9.6, -50); c.lineTo(-19.4 + i * 9.6, -44); c.lineTo(-27 + i * 9.6, -44); c.closePath(); c.fill(); }
  for (const [rx, coat, hat] of [[-9, '#3f8ee0', '#ffd24a'], [9, '#ff9ac1', '#ffffff']]) {
    const leg = Math.sin(sp + rx) * 3;
    c.strokeStyle = '#2f3a55'; c.lineWidth = 3; c.beginPath(); c.moveTo(rx, -18); c.lineTo(rx + 4, -10 + leg); c.stroke();
    c.fillStyle = coat; rr(c, rx - 5, -30, 10, 13, 4); c.fill();
    c.fillStyle = '#f1cdb3'; circ(c, rx, -35, 5.4); c.fill();
    c.fillStyle = hat; c.beginPath(); c.arc(rx, -36, 5.8, Math.PI, 0); c.closePath(); c.fill(); circ(c, rx, -42.5, 1.8); c.fill();
  }
  c.restore();
}
// cáp treo qua hồ: hai dây cáp từ ga xuống phía đảo, cabin trượt đi và về
function ccCable(c, x0, y0, x1, y1, t) {
  for (const off of [0, 10]) { c.strokeStyle = 'rgba(60,70,85,.75)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x0 + off, y0); c.quadraticCurveTo((x0 + x1) / 2 + off, (y0 + y1) / 2 + 30, x1 + off, y1); c.stroke(); }
  const at = (u, off) => { const mx = (x0 + x1) / 2 + off, my = (y0 + y1) / 2 + 30, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), d = u * u; return [a * (x0 + off) + b * mx + d * (x1 + off), a * y0 + b * my + d * y1]; };
  const cols = ['#e5484d', '#ffd24a', '#3f8ee0', '#2bb35a'];
  for (let k = 0; k < 4; k++) {
    const go = k % 2 === 0, u0 = (t * .018 + k * .25) % 1, u = go ? u0 : 1 - u0, [x, y] = at(u, go ? 0 : 10);
    c.strokeStyle = '#3a4250'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 12); c.stroke();
    c.fillStyle = cols[k]; rr(c, x - 9, y + 12, 18, 16, 4); c.fill();
    c.fillStyle = '#bfe3f7'; rr(c, x - 6.5, y + 15, 13, 6, 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x - 8, y + 13, 3, 13);
  }
}
// tân sinh viên tung mũ tốt nghiệp trước khung ảnh
function ccCapToss(c, x, y, t) {
  for (let k = 0; k < 3; k++) {
    const p = (t * .55 + k * .33) % 1, h = Math.sin(p * Math.PI) * 70;
    if (p > .92) continue;
    ccCap(c, x - 26 + k * 26 + Math.sin(p * 6 + k) * 6, y - 60 - h, p * TAU * (k % 2 ? 1 : -1), 1.1);
  }
  const cols = ['#ffd24a', '#ff9ac1', '#7ab8f0', '#ffffff'];
  for (let i = 0; i < 10; i++) { const p = (t * .3 + i * .1) % 1, px = x - 50 + (i * 37) % 100 + Math.sin(t + i) * 6, py = y - 130 + p * 110; c.fillStyle = cols[i % 4]; c.fillRect(px, py, 3, 2); }
}

Object.assign(ICONS, {
  // ── Tiết kiệm và chi tiêu ──
  piggybank(c) {
    shadow(c, 42, 100);
    c.fillStyle = '#e68aa8'; for (const x of [34, 48, 68, 82]) { rr(c, x - 5, 86, 10, 14, 4); c.fill(); }
    c.fillStyle = '#f7a8c0'; ell(c, 58, 68, 38, 28); c.fill();
    c.fillStyle = '#e68aa8'; c.beginPath(); c.moveTo(38, 46); c.lineTo(44, 30); c.lineTo(54, 43); c.closePath(); c.fill();
    c.fillStyle = '#f08fb0'; ell(c, 95, 68, 9, 10); c.fill(); c.fillStyle = '#c96a8a'; circ(c, 92, 66, 1.8); c.fill(); circ(c, 98, 66, 1.8); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 80, 58, 2.6); c.fill();
    c.fillStyle = '#8a3a5a'; rr(c, 50, 42, 20, 4, 2); c.fill();
    c.strokeStyle = '#e68aa8'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, 64); c.quadraticCurveTo(10, 58, 14, 52); c.quadraticCurveTo(20, 50, 16, 58); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, 46, 56, 14, 6); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 60, 22, 11); c.fill(); c.fillStyle = '#e8a82a'; circ(c, 60, 22, 7.5); c.fill(); c.fillStyle = '#ffe9a0'; c.fillRect(58, 16, 4, 12);
  },
  savingsbook(c) {
    shadow(c, 42, 106);
    c.fillStyle = '#2f6fb0'; rr(c, 20, 14, 70, 90, 6); c.fill();
    c.fillStyle = '#ffffff'; rr(c, 26, 20, 58, 78, 4); c.fill();
    c.fillStyle = '#2f6fb0'; c.fillRect(26, 20, 58, 12);
    for (let i = 0; i < 12; i++) {
      const x = 31 + (i % 4) * 13, y = 40 + ((i / 4) | 0) * 18;
      c.strokeStyle = '#c9d6e4'; c.lineWidth = 1.4; c.strokeRect(x, y, 10, 10);
      if (i < 7) { c.strokeStyle = '#2bb35a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + 2, y + 5); c.lineTo(x + 4.5, y + 8); c.lineTo(x + 9, y + 1.5); c.stroke(); }
    }
    for (const y of [96, 88, 80]) { c.fillStyle = '#e8a82a'; ell(c, 98, y + 2.5, 13, 4.5); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 98, y, 13, 4.5); c.fill(); }
  },
  interest(c) {
    shadow(c, 42, 106);
    const stack = (x, n) => { for (let k = 0; k < n; k++) { const y = 98 - k * 9; c.fillStyle = '#e8a82a'; ell(c, x, y + 2.5, 15, 5); c.fill(); c.fillStyle = '#ffd24a'; ell(c, x, y, 15, 5); c.fill(); } };
    stack(28, 3); stack(60, 5); stack(92, 7);
    c.strokeStyle = '#2bb35a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(18, 64); c.lineTo(46, 46); c.lineTo(62, 54); c.lineTo(92, 24); c.stroke();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(104, 12); c.lineTo(82, 18); c.lineTo(98, 34); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.font = `bold 26px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('%', 28, 28);
  },
  lumpsum(c) {
    shadow(c, 42, 106);
    c.fillStyle = '#b8863a'; c.beginPath(); c.moveTo(40, 40); c.quadraticCurveTo(14, 70, 24, 96); c.quadraticCurveTo(60, 110, 96, 96); c.quadraticCurveTo(106, 70, 80, 40); c.closePath(); c.fill();
    c.fillStyle = '#d6a650'; c.beginPath(); c.moveTo(44, 44); c.quadraticCurveTo(22, 70, 30, 92); c.quadraticCurveTo(50, 100, 60, 98); c.lineTo(60, 44); c.closePath(); c.fill();
    c.fillStyle = '#b8863a'; c.beginPath(); c.moveTo(42, 40); c.lineTo(36, 18); c.lineTo(50, 28); c.lineTo(60, 14); c.lineTo(70, 28); c.lineTo(84, 18); c.lineTo(78, 40); c.closePath(); c.fill();
    c.fillStyle = '#8a5a2a'; rr(c, 38, 36, 44, 8, 4); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 60, 72, 17); c.fill(); c.fillStyle = '#8a5a2a'; c.font = `bold 22px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 60, 73);
    for (const [x, y] of [[14, 100], [106, 102], [100, 93]]) { c.fillStyle = '#e8a82a'; ell(c, x, y + 2, 9, 3.4); c.fill(); c.fillStyle = '#ffd24a'; ell(c, x, y, 9, 3.4); c.fill(); }
  },
  installment(c) {
    shadow(c, 42, 104);
    c.fillStyle = '#8a5ea8'; rr(c, 8, 48, 76, 50, 7); c.fill();
    c.fillStyle = '#6a4088'; c.fillRect(8, 60, 76, 9);
    c.fillStyle = '#ffd24a'; rr(c, 18, 74, 16, 12, 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let k = 0; k < 4; k++) c.fillRect(42 + k * 9, 86, 6, 3);
    c.fillStyle = '#fff'; rr(c, 62, 12, 50, 44, 5); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(62, 12, 50, 10);
    for (let k = 0; k < 3; k++) { c.fillStyle = k === 0 ? '#2bb35a' : '#d8dee6'; circ(c, 73 + k * 14, 38, 5.6); c.fill(); }
    c.fillStyle = '#c9d6e4'; c.fillRect(66, 48, 42, 2);
  },
  waste(c) {
    shadow(c, 42, 106);
    c.fillStyle = '#8a5a3a'; rr(c, 30, 76, 60, 28, 6); c.fill(); c.fillStyle = '#6a4228'; rr(c, 30, 72, 60, 12, 5); c.fill();
    c.fillStyle = '#5a3a24'; c.fillRect(36, 82, 48, 2);
    const bill = (x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = 'rgba(255,255,255,.95)'; ell(c, -13, -7, 9, 5); c.fill(); ell(c, 13, -7, 9, 5); c.fill(); c.fillStyle = '#5fb36a'; rr(c, -11, -6, 22, 12, 2); c.fill(); c.fillStyle = '#3f8a4a'; circ(c, 0, 0, 3.4); c.fill(); c.restore(); };
    bill(36, 52, -.3); bill(70, 34, .2); bill(98, 16, -.15);
    c.strokeStyle = 'rgba(120,130,140,.5)'; c.lineWidth = 2; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(60, 72); c.quadraticCurveTo(48, 58, 66, 44); c.stroke(); c.setLineDash([]);
  },
  ledger(c) {
    shadow(c, 42, 106);
    c.fillStyle = '#f0a03a'; rr(c, 18, 12, 74, 92, 6); c.fill();
    c.fillStyle = '#fffaf0'; rr(c, 26, 16, 62, 84, 3); c.fill();
    c.fillStyle = '#5a3a24'; for (let y = 22; y < 100; y += 10) { circ(c, 22, y, 2); c.fill(); }
    c.fillStyle = '#e5484d'; c.fillRect(30, 26, 54, 2);
    for (let k = 0; k < 6; k++) { const y = 33 + k * 11; c.fillStyle = '#e3eaf2'; c.fillRect(30, y + 6, 54, 1.2); c.fillStyle = '#9aa7b5'; c.fillRect(32, y, 22, 3); c.fillStyle = k % 3 === 1 ? '#e5484d' : '#3f8ee0'; c.fillRect(64, y, 16, 3.4); }
    c.save(); c.translate(98, 62); c.rotate(.5); c.fillStyle = '#3f8ee0'; rr(c, -4, -30, 8, 46, 2); c.fill(); c.fillStyle = '#ffd9a0'; c.beginPath(); c.moveTo(-4, 16); c.lineTo(4, 16); c.lineTo(0, 26); c.closePath(); c.fill(); c.restore();
  },
  livingcost(c) {
    shadow(c, 42, 106);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(8, 56); c.lineTo(44, 24); c.lineTo(80, 56); c.closePath(); c.fill();
    c.fillStyle = '#f4efe4'; c.fillRect(16, 54, 56, 48); c.fillStyle = '#8a5a3a'; c.fillRect(38, 74, 14, 28);
    c.fillStyle = '#bfe3f7'; c.fillRect(22, 62, 12, 12); c.fillRect(56, 62, 12, 12);
    c.beginPath(); c.moveTo(72, 24); c.lineTo(110, 24); c.lineTo(110, 98); for (let x = 110; x > 72; x -= 6) { c.lineTo(x - 3, 102); c.lineTo(x - 6, 98); } c.closePath();
    c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#c9d6e4'; c.lineWidth = 1.4; c.stroke();
    for (let k = 0; k < 5; k++) { c.fillStyle = '#9aa7b5'; c.fillRect(78, 34 + k * 10, 14, 3); c.fillRect(96, 34 + k * 10, 8, 3); }
    c.fillStyle = '#2b2f38'; c.fillRect(78, 86, 26, 4);
  },
  saveenergy(c) {
    shadow(c, 42, 106);
    c.fillStyle = '#fff3c4'; circ(c, 58, 44, 30); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 58, 44, 22); c.fill();
    c.fillStyle = '#9aa7b5'; rr(c, 46, 70, 24, 18, 3); c.fill(); c.fillStyle = '#7a8796'; c.fillRect(46, 76, 24, 2.4); c.fillRect(46, 82, 24, 2.4); rr(c, 52, 88, 12, 6, 3); c.fill();
    c.strokeStyle = '#e8a82a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(50, 68); c.lineTo(54, 48); c.lineTo(58, 56); c.lineTo(62, 48); c.lineTo(66, 68); c.stroke();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(82, 98); c.quadraticCurveTo(80, 66, 110, 60); c.quadraticCurveTo(112, 90, 82, 98); c.fill();
    c.strokeStyle = '#1f8a45'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(84, 96); c.quadraticCurveTo(96, 80, 106, 64); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(12, 50); c.lineTo(26, 50); c.lineTo(26, 70); c.lineTo(34, 70); c.lineTo(19, 88); c.lineTo(4, 70); c.lineTo(12, 70); c.closePath(); c.fill();
  },

  // ── Làn sóng Hàn Quốc ──
  kwave(c) {
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(4, 108); c.quadraticCurveTo(10, 50, 58, 40); c.quadraticCurveTo(96, 34, 104, 62); c.quadraticCurveTo(86, 50, 72, 62); c.quadraticCurveTo(64, 72, 80, 82); c.quadraticCurveTo(100, 92, 116, 84); c.lineTo(116, 108); c.closePath(); c.fill();
    c.fillStyle = '#7ab8f0'; c.beginPath(); c.moveTo(14, 108); c.quadraticCurveTo(20, 62, 58, 52); c.quadraticCurveTo(80, 48, 90, 56); c.quadraticCurveTo(70, 56, 62, 70); c.quadraticCurveTo(56, 92, 90, 100); c.lineTo(116, 98); c.lineTo(116, 108); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (const [x, y] of [[98, 60], [104, 67], [92, 54]]) { circ(c, x, y, 3.4); c.fill(); }
    ccHeart(c, 28, 28, 1.3, '#ff5d8f');
    c.fillStyle = '#8a5ea8'; ell(c, 58, 26, 6, 4.6); c.fill(); c.fillRect(62, 6, 3, 20); c.beginPath(); c.moveTo(65, 6); c.quadraticCurveTo(74, 10, 72, 18); c.quadraticCurveTo(70, 12, 65, 12); c.fill();
    star(c, 92, 22, 10, 4, '#ffd24a');
  },
  popular(c) {
    shadow(c, 42, 104);
    for (const [x, h, col] of [[26, 30, '#9fd0ea'], [56, 52, '#7ab8f0'], [86, 74, '#3f8ee0']]) { c.fillStyle = col; rr(c, x - 11, 102 - h, 22, h, 3); c.fill(); }
    star(c, 86, 14, 12, 5, '#ffd24a');
    ccHeart(c, 26, 56, 1, '#ff9ac1'); ccHeart(c, 56, 34, 1.1, '#ff5d8f'); ccHeart(c, 108, 50, .7, '#ff5d8f');
  },
  filmsite(c) {
    shadow(c, 42, 106);
    c.fillStyle = '#2b2f38'; rr(c, 10, 52, 62, 48, 4); c.fill();
    c.save(); c.translate(10, 52); c.rotate(-.25); c.fillStyle = '#2b2f38'; c.fillRect(0, -14, 62, 13); c.fillStyle = '#fff'; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(6 + k * 15, -14); c.lineTo(14 + k * 15, -14); c.lineTo(8 + k * 15, -1); c.lineTo(k * 15, -1); c.closePath(); c.fill(); } c.restore();
    c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(18, 66, 44, 3); c.fillRect(18, 76, 30, 3); c.fillRect(18, 86, 38, 3);
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 3; c.beginPath(); c.moveTo(94, 62); c.lineTo(80, 104); c.moveTo(94, 62); c.lineTo(108, 104); c.moveTo(94, 62); c.lineTo(94, 104); c.stroke();
    c.fillStyle = '#3a4250'; rr(c, 80, 40, 32, 22, 4); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, 88, 33, 7); c.fill(); circ(c, 104, 33, 7); c.fill(); c.fillStyle = '#2b2f38'; circ(c, 88, 33, 3); c.fill(); circ(c, 104, 33, 3); c.fill();
    c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(80, 46); c.lineTo(70, 41); c.lineTo(70, 61); c.lineTo(80, 56); c.closePath(); c.fill();
    c.fillStyle = '#bfe3f7'; for (const [x, y] of [[22, 18], [46, 12], [60, 26]]) { circ(c, x, y, 3); c.fill(); }
  },
  leadrole(c) {
    c.fillStyle = 'rgba(255,233,160,.6)'; c.beginPath(); c.moveTo(50, 2); c.lineTo(70, 2); c.lineTo(114, 106); c.lineTo(6, 106); c.closePath(); c.fill();
    shadow(c, 42, 108);
    c.fillStyle = '#e5484d'; rr(c, 20, 78, 34, 30, 10); c.fill(); c.fillStyle = '#2f4a7a'; rr(c, 66, 78, 34, 30, 10); c.fill();
    c.fillStyle = '#3a2420'; rr(c, 20, 58, 7, 24, 3); c.fill(); rr(c, 47, 58, 7, 24, 3); c.fill();
    ccFace(c, 37, 60, 16, '#f8d5bd', '#3a2420'); ccFace(c, 83, 60, 16, '#efc39f', '#1f1a1d');
    ccHeart(c, 60, 34, .8, '#ff5d8f');
  },
  fans(c) {
    c.fillStyle = '#ff9ac1'; rr(c, 30, 8, 60, 36, 6); c.fill(); ccHeart(c, 60, 28, 1.3, '#fff');
    c.fillStyle = '#9aa7b5'; c.fillRect(58, 44, 4, 22);
    for (const [x, col] of [[16, '#ffd24a'], [104, '#7ab8f0']]) { c.fillStyle = '#5d6b7a'; c.fillRect(x - 2, 40, 4, 28); c.fillStyle = col; circ(c, x, 36, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, x - 2, 34, 3); c.fill(); }
    for (const [x, y, col] of [[22, 88, '#2b2020'], [60, 82, '#5a3a2a'], [98, 88, '#1f1a1d'], [40, 100, '#3a2420'], [80, 100, '#2b2128']]) { c.fillStyle = '#3f8ee0'; rr(c, x - 15, y + 8, 30, 20, 8); c.fill(); c.fillStyle = col; circ(c, x, y, 12); c.fill(); }
  },
  plot(c) {
    const panel = (x, y) => { c.fillStyle = '#fff'; rr(c, x, y, 34, 30, 4); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; rr(c, x, y, 34, 30, 4); c.stroke(); };
    panel(8, 14); panel(78, 14); panel(43, 76);
    c.fillStyle = '#e5484d'; circ(c, 18, 32, 5); c.fill(); c.fillStyle = '#2f4a7a'; circ(c, 32, 32, 5); c.fill();
    ccHeart(c, 95, 30, .9, '#ff5d8f');
    c.fillStyle = '#bfe3f7'; for (const [x, y] of [[50, 82], [60, 86], [70, 81]]) { circ(c, x, y, 2); c.fill(); }
    c.fillStyle = '#e5484d'; circ(c, 54, 96, 5); c.fill(); c.fillStyle = '#2f4a7a'; circ(c, 66, 96, 5); c.fill();
    c.strokeStyle = '#f0a03a'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(46, 29); c.lineTo(70, 29); c.moveTo(95, 48); c.quadraticCurveTo(95, 68, 82, 82); c.stroke();
    c.fillStyle = '#f0a03a'; c.beginPath(); c.moveTo(76, 29); c.lineTo(68, 23); c.lineTo(68, 35); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(78, 87); c.lineTo(80, 76); c.lineTo(88, 82); c.closePath(); c.fill();
  },
  famousscene(c) {
    c.fillStyle = '#2b2f38'; rr(c, 8, 12, 104, 76, 8); c.fill();
    const g = c.createLinearGradient(0, 18, 0, 82); g.addColorStop(0, '#9fc4e8'); g.addColorStop(1, '#eef4fa'); c.fillStyle = g; c.fillRect(14, 18, 92, 64);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(46, 82); c.lineTo(58, 44); c.lineTo(62, 44); c.lineTo(74, 82); c.closePath(); c.fill();
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const x = 60 + s * (8 + k * 9), y = 46 + k * 11, h = 14 + k * 6; c.fillStyle = '#6e5440'; c.fillRect(x - 1, y - h, 2.4, h); c.fillStyle = '#f7fbff'; ell(c, x, y - h, 3 + k, 6 + k * 1.6); c.fill(); }
    c.fillStyle = '#e5484d'; circ(c, 57, 70, 3.4); c.fill(); c.fillStyle = '#2f4a7a'; circ(c, 64, 70, 3.4); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(52, 88, 16, 10); c.fillRect(38, 98, 44, 5);
    star(c, 98, 26, 8, 3.4, '#ffd24a');
  },
  touched(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#8a5ea8'; rr(c, 30, 80, 60, 28, 12); c.fill();
    ccFace(c, 60, 52, 28, '#f8d5bd', '#3a2420', 'cry');
    c.fillStyle = '#7ab8f0'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(60 + s * 11, 58); c.quadraticCurveTo(60 + s * 16, 70, 60 + s * 11, 74); c.quadraticCurveTo(60 + s * 6, 70, 60 + s * 11, 58); c.fill(); }
    c.fillStyle = '#f8d5bd'; ell(c, 60, 92, 10, 7); c.fill();
    ccHeart(c, 100, 26, .9, '#ff5d8f'); ccHeart(c, 18, 30, .6, '#ff9ac1');
  },
  afterglow(c) {
    c.fillStyle = '#2b2f38'; rr(c, 12, 42, 70, 52, 6); c.fill(); c.fillStyle = '#3a4250'; c.fillRect(18, 48, 58, 40);
    c.fillStyle = '#5d6b7a'; c.fillRect(42, 94, 10, 8); c.fillRect(30, 102, 34, 4);
    for (let k = 0; k < 3; k++) { c.strokeStyle = `rgba(255,154,193,${.8 - k * .22})`; c.lineWidth = 3; c.beginPath(); c.arc(68, 44, 14 + k * 12, -1.4, -.2); c.stroke(); }
    ccHeart(c, 98, 24, 1, 'rgba(255,93,143,.9)'); ccHeart(c, 108, 8, .55, 'rgba(255,93,143,.45)');
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(22, 52, 20, 4);
  },

  // ── Thi bằng lái xe ──
  license(c) {
    shadow(c, 42, 102);
    c.fillStyle = '#e9f2fb'; rr(c, 8, 26, 104, 68, 8); c.fill();
    c.save(); rr(c, 8, 26, 104, 68, 8); c.clip(); c.fillStyle = '#3f8ee0'; c.fillRect(8, 26, 104, 14); c.restore();
    c.strokeStyle = '#9fc4e8'; c.lineWidth = 2; rr(c, 8, 26, 104, 68, 8); c.stroke();
    c.fillStyle = '#c9d6e4'; c.fillRect(16, 46, 30, 40); ccFace(c, 31, 66, 10, '#f1cdb3', '#2b2020');
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 4; k++) c.fillRect(54, 50 + k * 8, k % 2 ? 34 : 48, 3.4);
    c.fillStyle = '#e5484d'; rr(c, 82, 78, 22, 8, 3); c.fill(); rr(c, 87, 73, 12, 6, 2); c.fill(); c.fillStyle = '#2b2f38'; circ(c, 87, 87, 2.4); c.fill(); circ(c, 99, 87, 2.4); c.fill();
  },
  lane(c) {
    c.fillStyle = '#5d6470'; c.beginPath(); c.moveTo(32, 4); c.lineTo(88, 4); c.lineTo(116, 116); c.lineTo(4, 116); c.closePath(); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.beginPath(); c.moveTo(35, 6); c.lineTo(10, 114); c.moveTo(85, 6); c.lineTo(110, 114); c.stroke();
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(60, 6); c.lineTo(60, 114); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#fff'; for (const x of [38, 82]) { c.fillRect(x - 3, 70, 6, 22); c.beginPath(); c.moveTo(x - 9, 72); c.lineTo(x, 56); c.lineTo(x + 9, 72); c.closePath(); c.fill(); }
  },
  cutin(c) {
    c.fillStyle = '#5d6470'; rr(c, 6, 4, 108, 112, 10); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(60, 8); c.lineTo(60, 112); c.stroke(); c.setLineDash([]);
    const car = (x, y, col, a) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; rr(c, -11, -18, 22, 36, 6); c.fill(); c.fillStyle = '#bfe3f7'; rr(c, -8, -12, 16, 8, 2); c.fill(); rr(c, -8, 6, 16, 6, 2); c.fill(); c.restore(); };
    car(84, 84, '#3f8ee0', 0); car(62, 44, '#e5484d', -.55);
    c.strokeStyle = '#ffb84a'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, 96); c.quadraticCurveTo(30, 60, 70, 30); c.stroke();
    c.fillStyle = '#ffb84a'; c.beginPath(); c.moveTo(76, 25); c.lineTo(62, 26); c.lineTo(70, 36); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(98, 8); c.lineTo(112, 32); c.lineTo(84, 32); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; c.fillRect(96.5, 15, 3, 9); circ(c, 98, 28, 1.8); c.fill();
  },
  speeding(c) {
    shadow(c, 42, 104);
    c.fillStyle = '#2b2f38'; c.beginPath(); c.arc(60, 74, 48, Math.PI, 0); c.closePath(); c.fill();
    c.lineWidth = 8; for (const [col, a0, a1] of [['#2bb35a', Math.PI, Math.PI * 1.45], ['#ffd24a', Math.PI * 1.45, Math.PI * 1.75], ['#e5484d', Math.PI * 1.75, Math.PI * 2]]) { c.strokeStyle = col; c.beginPath(); c.arc(60, 74, 37, a0, a1); c.stroke(); }
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 74); c.lineTo(60 + Math.cos(Math.PI * 1.9) * 32, 74 + Math.sin(Math.PI * 1.9) * 32); c.stroke();
    c.fillStyle = '#fff'; circ(c, 60, 74, 5); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; for (const [x, y, l] of [[2, 90, 14], [6, 100, 18]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y); c.stroke(); }
  },
  redlight(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#5d6b7a'; c.fillRect(30, 76, 6, 32);
    c.fillStyle = '#2b2f38'; rr(c, 16, 8, 34, 72, 8); c.fill();
    c.fillStyle = 'rgba(255,80,80,.35)'; circ(c, 33, 24, 15); c.fill();
    for (const [col, y] of [['#ff4a4a', 24], ['#5a4a2a', 44], ['#2a4a3a', 64]]) { c.fillStyle = col; circ(c, 33, y, 8.5); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, 30, 21, 2.6); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 64, 86, 46, 14, 5); c.fill(); rr(c, 72, 76, 28, 12, 4); c.fill(); c.fillStyle = '#bfe3f7'; c.fillRect(76, 79, 9, 7); c.fillRect(88, 79, 9, 7);
    c.fillStyle = '#2b2f38'; circ(c, 74, 101, 5); c.fill(); circ(c, 100, 101, 5); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; for (const y of [82, 92]) { c.beginPath(); c.moveTo(48, y); c.lineTo(60, y); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.beginPath(); c.moveTo(74, 30); c.lineTo(98, 54); c.moveTo(98, 30); c.lineTo(74, 54); c.stroke();
  },
  fine(c) {
    shadow(c, 42, 106);
    c.fillStyle = '#fffaf0'; rr(c, 22, 10, 70, 92, 4); c.fill(); c.strokeStyle = '#d8cbb0'; c.lineWidth = 2; rr(c, 22, 10, 70, 92, 4); c.stroke();
    c.fillStyle = '#e5484d'; c.fillRect(23, 11, 68, 13);
    c.fillStyle = '#c9cfd6'; for (let k = 0; k < 3; k++) c.fillRect(30, 32 + k * 9, 52 - k * 10, 3);
    c.fillStyle = '#2b2f38'; c.font = `bold 22px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 40, 72); c.fillRect(52, 70, 28, 4);
    c.strokeStyle = 'rgba(229,72,77,.85)'; c.lineWidth = 3.4; circ(c, 78, 88, 13); c.stroke(); circ(c, 78, 88, 7); c.stroke();
  },
  seatbelt(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#3a4250'; rr(c, 42, 4, 28, 16, 6); c.fill(); rr(c, 30, 16, 52, 66, 14); c.fill(); rr(c, 22, 76, 72, 26, 8); c.fill();
    c.fillStyle = 'rgba(255,255,255,.1)'; rr(c, 36, 22, 14, 52, 7); c.fill();
    c.strokeStyle = '#7a8796'; c.lineCap = 'butt'; c.lineWidth = 10; c.beginPath(); c.moveTo(80, 20); c.lineTo(42, 84); c.moveTo(24, 86); c.lineTo(92, 86); c.stroke();
    c.fillStyle = '#d8dee6'; rr(c, 34, 79, 18, 13, 2); c.fill(); c.fillStyle = '#e5484d'; rr(c, 38, 82, 9, 7, 1); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 100, 28, 13); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(94, 28); c.lineTo(99, 33); c.lineTo(107, 22); c.stroke();
  },
  drowsy(c) {
    ccFace(c, 50, 46, 26, '#f1cdb3', '#2b2020', 'sleep');
    c.fillStyle = '#3f8ee0'; c.font = `bold 20px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Z', 88, 26); c.font = `bold 14px ${KFONT}`; c.fillText('z', 102, 12);
    c.strokeStyle = '#2b2f38'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(56, 108, 34, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.lineWidth = 5; c.beginPath(); c.moveTo(56, 76); c.lineTo(56, 98); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(102, 62); c.lineTo(116, 86); c.lineTo(88, 86); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; c.fillRect(100.5, 69, 3, 9); circ(c, 102, 82, 1.8); c.fill();
  },
  parking(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#5d6470'; rr(c, 48, 58, 68, 52, 6); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(56, 62); c.lineTo(56, 106); c.moveTo(108, 62); c.lineTo(108, 106); c.stroke();
    c.fillStyle = '#e5484d'; rr(c, 68, 64, 28, 40, 7); c.fill(); c.fillStyle = '#bfe3f7'; rr(c, 71, 70, 22, 9, 2); c.fill(); rr(c, 71, 92, 22, 7, 2); c.fill();
    c.fillStyle = '#9aa7b5'; c.fillRect(30, 54, 6, 54);
    c.fillStyle = '#3f8ee0'; rr(c, 8, 8, 50, 50, 8); c.fill(); c.fillStyle = '#fff'; c.font = `bold 36px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('P', 33, 35);
  },

  // ── Tốt nghiệp và chia tay ──
  graduation(c) {
    shadow(c, 42, 108);
    c.save(); c.translate(64, 86); c.rotate(-.35); c.fillStyle = '#fffaf0'; rr(c, -40, -9, 80, 18, 9); c.fill(); c.fillStyle = '#efe2c8'; ell(c, 40, 0, 6, 9); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(-6, -10, 10, 20); c.restore();
    c.fillStyle = '#1f2430'; rr(c, 34, 34, 48, 18, 4); c.fill();
    c.fillStyle = '#2f3646'; c.beginPath(); c.moveTo(6, 32); c.lineTo(58, 12); c.lineTo(112, 32); c.lineTo(58, 50); c.closePath(); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(58, 30); c.lineTo(92, 38); c.lineTo(94, 60); c.stroke();
    c.fillStyle = '#ffd24a'; rr(c, 90, 58, 8, 14, 3); c.fill(); circ(c, 58, 30, 3.4); c.fill();
  },
  flowerbunch(c) {
    shadow(c, 42, 110);
    c.strokeStyle = '#4f9a52'; c.lineWidth = 3; for (const dx of [-14, -5, 5, 14]) { c.beginPath(); c.moveTo(60 + dx * .3, 98); c.lineTo(60 + dx, 50); c.stroke(); }
    const fl = (x, y, col) => { c.fillStyle = col; for (let k = 0; k < 5; k++) { const a = k * TAU / 5; circ(c, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 5); c.fill(); } c.fillStyle = '#ffe08a'; circ(c, x, y, 3.6); c.fill(); };
    for (const [x, y, col] of [[42, 42, '#ff5d8f'], [60, 30, '#ffd24a'], [78, 42, '#ff9ac1'], [50, 54, '#ffffff'], [70, 54, '#ff5d8f'], [60, 44, '#e5484d']]) fl(x, y, col);
    c.fillStyle = '#f7e7f0'; c.beginPath(); c.moveTo(32, 56); c.lineTo(88, 56); c.lineTo(66, 106); c.lineTo(54, 106); c.closePath(); c.fill();
    c.fillStyle = '#ffc6dc'; c.beginPath(); c.moveTo(36, 56); c.lineTo(60, 56); c.lineTo(58, 106); c.lineTo(54, 106); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; ell(c, 51, 82, 8, 5); c.fill(); ell(c, 69, 82, 8, 5); c.fill(); circ(c, 60, 82, 4); c.fill();
  },
  memories(c) {
    const pol = (x, y, a, col, draw) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(-23, -26, 52, 60); c.fillStyle = '#fff'; c.fillRect(-26, -30, 52, 60); c.fillStyle = col; c.fillRect(-21, -25, 42, 38); draw(); c.restore(); };
    pol(38, 52, -.22, '#9fd0ea', () => { c.fillStyle = '#fff'; c.fillRect(-21, 4, 42, 9); circ(c, 0, 0, 7); c.fill(); circ(c, 0, -10, 5); c.fill(); c.fillStyle = '#2b2f38'; circ(c, -2, -11, .9); c.fill(); circ(c, 2, -11, .9); c.fill(); });
    pol(82, 48, .18, '#ffd9a0', () => { ccFace(c, -8, -4, 8, '#f8d5bd', '#3a2420'); ccFace(c, 9, -4, 8, '#efc39f', '#1f1a1d'); });
    ccHeart(c, 60, 98, 1.1, '#ff5d8f');
  },
  regretful(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#3f8ee0'; rr(c, 34, 80, 52, 28, 12); c.fill();
    ccFace(c, 58, 54, 26, '#f8d5bd', '#5a3a2a', 'sad');
    c.strokeStyle = '#2b2128'; c.lineWidth = 2; c.beginPath(); c.moveTo(42, 50); c.lineTo(52, 47); c.moveTo(74, 50); c.lineTo(64, 47); c.stroke();
    c.fillStyle = 'rgba(200,220,235,.95)'; for (const [x, y, r] of [[94, 76, 7], [104, 68, 5], [110, 60, 3.4]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#7ab8f0'; c.beginPath(); c.moveTo(86, 30); c.quadraticCurveTo(80, 42, 86, 44); c.quadraticCurveTo(92, 42, 86, 30); c.fill();
  },
  gratitude(c) {
    ccHeart(c, 60, 52, 2.2, '#e5484d');
    c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, 46, 36, 6, 4); c.fill();
    c.fillStyle = '#f1cdb3';
    c.beginPath(); c.moveTo(12, 68); c.quadraticCurveTo(18, 104, 58, 104); c.lineTo(58, 86); c.quadraticCurveTo(34, 88, 26, 62); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(108, 68); c.quadraticCurveTo(102, 104, 62, 104); c.lineTo(62, 86); c.quadraticCurveTo(86, 88, 94, 62); c.closePath(); c.fill();
    c.strokeStyle = '#d9a888'; c.lineWidth = 1.6; for (const s of [-1, 1]) for (const k of [0, 1, 2]) { c.beginPath(); c.moveTo(60 + s * (14 + k * 10), 92 - k * 3); c.lineTo(60 + s * (20 + k * 10), 84 - k * 6); c.stroke(); }
    c.fillStyle = '#8a5ea8'; rr(c, 2, 56, 18, 20, 6); c.fill(); rr(c, 100, 56, 18, 20, 6); c.fill();
    star(c, 26, 20, 7, 2.8, '#ffd24a'); star(c, 96, 16, 9, 3.4, '#ffd24a');
  },
  missing(c) {
    c.fillStyle = '#eef4fa'; ell(c, 74, 34, 38, 27); c.fill(); circ(c, 42, 68, 6); c.fill(); circ(c, 34, 80, 4); c.fill();
    c.strokeStyle = '#c9d6e4'; c.lineWidth = 1.6; ell(c, 74, 34, 38, 27); c.stroke();
    ccFace(c, 62, 36, 11, '#ecc3a3', '#3a2420'); ccFace(c, 86, 36, 11, '#f6d3bb', '#1f1a1d');
    c.fillStyle = '#3f8ee0'; rr(c, 6, 104, 40, 16, 8); c.fill();
    ccFace(c, 26, 94, 16, '#f8d5bd', '#2b2020', 'cry');
    ccHeart(c, 106, 70, .6, '#ff9ac1');
  },
  farewell(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#3f8ee0'; rr(c, 14, 72, 32, 36, 10); c.fill(); c.fillStyle = '#e5484d'; rr(c, 72, 72, 32, 36, 10); c.fill();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(18, 78); c.lineTo(8, 54); c.stroke();
    c.strokeStyle = '#e5484d'; c.beginPath(); c.moveTo(100, 78); c.lineTo(110, 54); c.stroke();
    c.fillStyle = '#f8d5bd'; circ(c, 7, 49, 5); c.fill(); c.fillStyle = '#efc39f'; circ(c, 111, 49, 5); c.fill();
    ccFace(c, 30, 56, 16, '#f8d5bd', '#3a2420'); ccFace(c, 88, 56, 16, '#efc39f', '#1f1a1d');
    c.fillStyle = '#ffd24a'; rr(c, 46, 86, 22, 22, 3); c.fill(); c.strokeStyle = '#c99a2a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(51, 86); c.lineTo(51, 80); c.lineTo(63, 80); c.lineTo(63, 86); c.stroke();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; for (const [x, s] of [[4, -1], [114, 1]]) { c.beginPath(); c.arc(x, 49, 10, s < 0 ? Math.PI * .8 : Math.PI * 1.7, s < 0 ? Math.PI * 1.3 : Math.PI * .2); c.stroke(); }
  },
  future(c) {
    c.save(); rr(c, 6, 6, 108, 108, 12); c.clip();
    const g = c.createLinearGradient(0, 6, 0, 114); g.addColorStop(0, '#ffcf8a'); g.addColorStop(1, '#fff3dc'); c.fillStyle = g; c.fillRect(6, 6, 108, 108);
    c.strokeStyle = 'rgba(255,184,74,.6)'; c.lineWidth = 3; for (let k = 0; k < 9; k++) { const a = Math.PI + k * Math.PI / 8; c.beginPath(); c.moveTo(60 + Math.cos(a) * 24, 66 + Math.sin(a) * 24); c.lineTo(60 + Math.cos(a) * 40, 66 + Math.sin(a) * 40); c.stroke(); }
    c.fillStyle = '#ffb84a'; circ(c, 60, 66, 18); c.fill();
    c.fillStyle = '#8fc47a'; c.beginPath(); c.moveTo(6, 74); c.quadraticCurveTo(34, 62, 60, 70); c.quadraticCurveTo(88, 62, 114, 72); c.lineTo(114, 114); c.lineTo(6, 114); c.closePath(); c.fill();
    c.fillStyle = '#9aa2b0'; c.beginPath(); c.moveTo(36, 114); c.quadraticCurveTo(54, 90, 58, 70); c.lineTo(62, 70); c.quadraticCurveTo(68, 90, 84, 114); c.closePath(); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(60, 112); c.quadraticCurveTo(61, 90, 60, 72); c.stroke(); c.setLineDash([]);
    c.restore();
  },
  resolve(c) {
    c.fillStyle = '#ffe9a0'; for (let k = 0; k < 12; k++) { const a = k * TAU / 12; c.beginPath(); c.moveTo(60, 56); c.lineTo(60 + Math.cos(a - .13) * 54, 56 + Math.sin(a - .13) * 54); c.lineTo(60 + Math.cos(a + .13) * 54, 56 + Math.sin(a + .13) * 54); c.closePath(); c.fill(); }
    c.fillStyle = '#e5484d'; rr(c, 46, 70, 28, 44, 6); c.fill(); c.fillStyle = '#fff'; c.fillRect(46, 70, 28, 5);
    c.fillStyle = '#f1cdb3'; rr(c, 38, 32, 44, 40, 11); c.fill();
    c.strokeStyle = '#d9a888'; c.lineWidth = 2; for (const x of [49, 60, 71]) { c.beginPath(); c.moveTo(x, 34); c.lineTo(x, 50); c.stroke(); }
    c.fillStyle = '#e8b996'; rr(c, 34, 50, 26, 13, 6.5); c.fill();
    star(c, 98, 22, 9, 3.6, '#ffd24a'); star(c, 20, 30, 6, 2.4, '#ffd24a');
  }
});

Object.assign(ART, {
  ccBank(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 4, 4, 150, 12); c.fill();
    c.fillStyle = '#c4ccd6'; rr(c, -134, -14, 268, 14, 3); c.fill();
    c.fillStyle = '#eef2f6'; c.fillRect(-126, -140, 252, 126);
    c.fillStyle = '#7fb3d6'; c.fillRect(-112, -110, 160, 96);
    c.save(); c.beginPath(); c.rect(-112, -110, 160, 96); c.clip();
    c.fillStyle = 'rgba(40,60,90,.35)'; c.fillRect(-104, -46, 140, 32);
    c.fillStyle = '#f4efe4'; for (const x of [-88, -46, -4]) { rr(c, x, -60, 26, 14, 3); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; for (const x of [-96, -30, 30]) { c.beginPath(); c.moveTo(x, -110); c.lineTo(x + 18, -110); c.lineTo(x - 20, -14); c.lineTo(x - 38, -14); c.closePath(); c.fill(); }
    c.restore();
    c.strokeStyle = '#d8dee6'; c.lineWidth = 3; c.beginPath(); for (const x of [-72, -32, 8]) { c.moveTo(x, -110); c.lineTo(x, -14); } c.moveTo(-112, -64); c.lineTo(48, -64); c.stroke();
    c.fillStyle = '#5a6a80'; c.fillRect(62, -98, 52, 84); c.fillStyle = '#a9d2ec'; c.fillRect(66, -94, 21, 80); c.fillRect(89, -94, 21, 80);
    c.fillStyle = '#d8dee6'; c.fillRect(84, -60, 2, 12); c.fillRect(91, -60, 2, 12);
    c.fillStyle = '#2f4a7a'; c.fillRect(-130, -160, 260, 22);
    c.fillStyle = '#ffd24a'; c.fillRect(-130, -140, 260, 3);
    c.fillStyle = '#ffd24a'; circ(c, 0, -149, 14); c.fill(); c.fillStyle = '#2f4a7a'; c.font = `bold 18px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 0, -148);
    c.fillStyle = '#f7fbff'; rr(c, -134, -168, 268, 9, 4); c.fill(); for (let x = -126; x <= 126; x += 21) { circ(c, x, -162, 6); c.fill(); }
    for (const x of [-124, 124]) { c.fillStyle = '#8a96a6'; rr(c, x - 9, -16, 18, 14, 3); c.fill(); c.fillStyle = '#2a5c41'; circ(c, x, -24, 11); c.fill(); c.fillStyle = '#f7fbff'; ell(c, x, -31, 9, 4); c.fill(); }
  },
  ccFoodStreet(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 176, 12); c.fill();
    const shop = (x, wall, awn, sign, kind) => {
      c.fillStyle = wall; c.fillRect(x - 78, -118, 156, 118);
      c.fillStyle = '#ffe9b8'; c.fillRect(x - 66, -78, 84, 56); c.strokeStyle = shade(wall, -.4); c.lineWidth = 3; c.strokeRect(x - 66, -78, 84, 56);
      c.fillStyle = shade(wall, -.4); c.fillRect(x + 28, -84, 38, 84); c.fillStyle = '#ffe9b8'; c.fillRect(x + 32, -80, 30, 40);
      for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : awn; c.beginPath(); c.moveTo(x - 80 + i * 20, -100); c.lineTo(x - 60 + i * 20, -100); c.lineTo(x - 61 + i * 20, -86); c.quadraticCurveTo(x - 70.5 + i * 20, -80, x - 80 + i * 20, -86); c.closePath(); c.fill(); }
      if (kind === 'pan') {
        c.fillStyle = '#2b2b30'; ell(c, x - 24, -42, 32, 12); c.fill(); c.fillStyle = '#3a3a40'; ell(c, x - 24, -44, 28, 9); c.fill();
        const r = rng(5); for (let i = 0; i < 26; i++) { c.fillStyle = ['#e0482a', '#f08a3a', '#7ab84a', '#f4e6c8'][i % 4]; ell(c, x - 24 + (r() - .5) * 46, -44 + (r() - .5) * 11, 3.4, 2.2); c.fill(); }
        c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.6; for (const d of [-12, 0, 12]) { c.beginPath(); c.moveTo(x - 24 + d, -56); c.quadraticCurveTo(x - 30 + d, -64, x - 24 + d, -72); c.stroke(); }
      } else {
        c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(x - 50, -48); c.lineTo(x + 2, -48); c.quadraticCurveTo(x - 4, -26, x - 24, -26); c.quadraticCurveTo(x - 44, -26, x - 50, -48); c.fill();
        c.fillStyle = '#c9a26a'; ell(c, x - 24, -48, 26, 5); c.fill();
        c.strokeStyle = '#8a6a4a'; c.lineWidth = 1.4; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - 44 + i * 7, -48); c.quadraticCurveTo(x - 40 + i * 7, -54, x - 36 + i * 7, -48); c.stroke(); }
        c.fillStyle = '#7ab84a'; c.fillRect(x - 30, -55, 12, 3); c.fillStyle = '#fff'; ell(c, x - 16, -54, 5, 3.4); c.fill(); c.fillStyle = '#ffd24a'; circ(c, x - 16, -54, 1.8); c.fill();
      }
      c.fillStyle = '#f7fbff'; rr(c, x - 80, -122, 160, 7, 3); c.fill();
      koSign(c, x, -136, 112, 28, awn, '#fff', sign, 18);
      c.fillStyle = '#f7fbff'; rr(c, x - 56, -152, 112, 5, 2.5); c.fill();
    };
    shop(-82, '#f3e3cf', '#d9302a', '닭갈비', 'pan');
    shop(82, '#e3edf3', '#2f6fb0', '막국수', 'bowl');
  },
  ccHakdang(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 172, 12); c.fill();
    c.fillStyle = '#b9b2a6'; rr(c, -160, -14, 320, 14, 3); c.fill();
    c.fillStyle = '#b5523a'; c.fillRect(-150, -196, 300, 182);
    c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1; for (let y = -190; y < -14; y += 8) { c.beginPath(); c.moveTo(-150, y); c.lineTo(150, y); c.stroke(); }
    c.fillStyle = '#a24632'; c.fillRect(-54, -214, 108, 200);
    for (const y of [-184, -132, -78]) for (const x of [-128, -88, 88, 128, -24, 24]) {
      if (y === -78 && Math.abs(x) < 60) continue;
      c.fillStyle = '#f4efe4'; c.fillRect(x - 16, y - 2, 32, 38); c.fillStyle = '#bfe0f2'; c.fillRect(x - 13, y + 1, 26, 32);
      c.fillStyle = '#f4efe4'; c.fillRect(x - 1, y + 1, 2, 32); c.fillStyle = '#f7fbff'; rr(c, x - 18, y + 35, 36, 4, 2); c.fill();
    }
    c.fillStyle = '#f4efe4'; circ(c, 0, -222, 14); c.fill(); c.strokeStyle = '#2b2f38'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -222); c.lineTo(0, -231); c.moveTo(0, -222); c.lineTo(7, -219); c.stroke();
    c.fillStyle = '#d8d0c4'; c.fillRect(-44, -66, 88, 52); c.fillStyle = '#5a3a24'; c.fillRect(-30, -60, 60, 46); c.fillStyle = '#bfe0f2'; c.fillRect(-26, -56, 25, 40); c.fillRect(1, -56, 25, 40);
    for (const x of [-40, 36]) { c.fillStyle = '#efe9dc'; c.fillRect(x, -66, 6, 52); }
    koSign(c, 0, -86, 126, 24, '#2f4a7a', '#fff', '한국어학당', 15);
    c.fillStyle = '#f7fbff'; rr(c, -156, -202, 312, 9, 4); c.fill(); rr(c, -58, -220, 116, 9, 4); c.fill();
    for (let x = -146; x <= 146; x += 20) { circ(c, x, -197, 5.4); c.fill(); }
    c.fillStyle = '#9aa7b5'; c.fillRect(146, -150, 3, 136);
    c.fillStyle = '#2f4a7a'; rr(c, 149, -146, 22, 50, 2); c.fill();
    c.fillStyle = '#1f2430'; c.beginPath(); c.moveTo(151, -126); c.lineTo(160, -132); c.lineTo(169, -126); c.lineTo(160, -121); c.closePath(); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(160, -127); c.lineTo(166, -126); c.lineTo(166, -118); c.stroke();
    c.fillStyle = '#ffd24a'; star(c, 160, -106, 5, 2, '#ffd24a');
  },
  ccDrivingOffice(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 100, 10); c.fill();
    c.fillStyle = '#f4f1ea'; c.fillRect(-90, -96, 180, 96);
    c.fillStyle = '#2bb35a'; c.fillRect(-94, -104, 188, 14);
    c.fillStyle = '#bfe0f2'; c.fillRect(-78, -76, 56, 40); c.fillStyle = '#f4f1ea'; c.fillRect(-51, -76, 2, 40);
    c.fillStyle = '#5a6a80'; c.fillRect(30, -78, 40, 78); c.fillStyle = '#a9d2ec'; c.fillRect(34, -74, 32, 44);
    c.strokeStyle = '#2b2f38'; c.lineWidth = 3; circ(c, -4, -56, 12); c.stroke(); c.beginPath(); c.moveTo(-16, -56); c.lineTo(8, -56); c.moveTo(-4, -56); c.lineTo(-4, -44); c.stroke();
    koSign(c, 0, -120, 112, 26, '#ffd24a', '#2b2f38', '운전학원', 17);
    c.fillStyle = '#f7fbff'; rr(c, -96, -110, 192, 7, 3); c.fill(); rr(c, -54, -136, 108, 5, 2.5); c.fill();
  },
  ccCone(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 1, 10, 3); c.fill();
    c.fillStyle = '#f06a2a'; rr(c, -10, -4, 20, 4, 1.5); c.fill();
    c.beginPath(); c.moveTo(-7, -4); c.lineTo(-2, -26); c.lineTo(2, -26); c.lineTo(7, -4); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-5, -12); c.lineTo(-3.4, -18); c.lineTo(3.4, -18); c.lineTo(5, -12); c.closePath(); c.fill();
  },
  ccSignal(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 9, 3); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-2, -80, 4, 80);
    c.fillStyle = '#2b2f38'; rr(c, -8, -92, 16, 40, 4); c.fill();
    c.fillStyle = 'rgba(255,80,80,.35)'; circ(c, 0, -84, 7); c.fill();
    for (const [col, y] of [['#ff4a4a', -84], ['#5a4a2a', -72], ['#2a4a3a', -60]]) { c.fillStyle = col; circ(c, 0, y, 4.2); c.fill(); }
    c.fillStyle = '#f7fbff'; rr(c, -9, -95, 18, 5, 2.5); c.fill();
  },
  ccLamp(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 9, 3); c.fill();
    c.fillStyle = '#3a4250'; c.fillRect(-2.5, -88, 5, 88); rr(c, -6, -6, 12, 6, 2); c.fill();
    c.fillStyle = 'rgba(255,233,160,.35)'; circ(c, 0, -94, 13); c.fill();
    c.fillStyle = '#3a4250'; rr(c, -8, -104, 16, 4, 2); c.fill(); c.fillStyle = '#ffe9a0'; rr(c, -6, -100, 12, 12, 3); c.fill();
    c.fillStyle = '#f7fbff'; ell(c, 0, -105, 9, 3); c.fill();
  },
  haksamoFrame(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 3, 58, 8); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(-50, -118, 6, 118); c.fillRect(44, -118, 6, 118);
    c.strokeStyle = '#e8b04a'; c.lineWidth = 8; c.strokeRect(-46, -124, 92, 84);
    c.strokeStyle = '#ffd98a'; c.lineWidth = 2; c.strokeRect(-51, -129, 102, 94);
    for (const [x, y] of [[-46, -124], [46, -124], [-46, -40], [46, -40]]) star(c, x, y, 6, 2.4, '#fff7d0');
    c.fillStyle = '#1f2430'; rr(c, -16, -142, 32, 10, 3); c.fill();
    c.fillStyle = '#2f3646'; c.beginPath(); c.moveTo(-36, -142); c.lineTo(0, -156); c.lineTo(36, -142); c.lineTo(0, -130); c.closePath(); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -143); c.lineTo(24, -140); c.lineTo(26, -124); c.stroke(); c.fillStyle = '#ffd24a'; rr(c, 23.5, -126, 5, 9, 2); c.fill(); circ(c, 0, -143, 2.6); c.fill();
    const r = rng(41); for (let i = 0; i < 16; i++) { const x = -52 + i * 7 + (r() - .5) * 3; c.fillStyle = ['#ff5d8f', '#ffd24a', '#ffffff', '#ff9ac1'][i % 4]; circ(c, x, -6 - r() * 6, 4.2); c.fill(); }
    c.fillStyle = '#4f9a52'; for (let i = 0; i < 10; i++) { ell(c, -48 + i * 10.6, -2, 5, 2.4); c.fill(); }
  },
  snowTree(c) {
    const r = rng(77);
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 4, 2, 40, 10); c.fill();
    c.lineCap = 'round';
    const br = (x, y, a, len, w, d) => {
      const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      c.strokeStyle = '#5e4636'; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
      c.strokeStyle = '#ffffff'; c.lineWidth = Math.max(1.2, w * .5); c.beginPath(); c.moveTo(x, y - w * .45); c.lineTo(x2, y2 - w * .45); c.stroke();
      if (d > 0) { br(x2, y2, a - .42 - r() * .3, len * .72, w * .66, d - 1); br(x2, y2, a + .38 + r() * .3, len * .7, w * .66, d - 1); }
      else { c.fillStyle = '#ffffff'; circ(c, x2, y2 - 1, 2.6 + r() * 1.8); c.fill(); }
    };
    br(0, 0, -Math.PI / 2, 52, 10, 4);
    c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 6; i++) { star(c, (r() - .5) * 110, -60 - r() * 80, 2.4, 1, '#ffffff'); }
  },
  snowPine(c) {
    c.fillStyle = 'rgba(40,50,70,.18)'; ell(c, 3, 2, 28, 7); c.fill();
    c.fillStyle = '#6b4a2e'; c.fillRect(-4, -16, 8, 16);
    for (let k = 0; k < 3; k++) {
      const y = -14 - k * 26, w = 34 - k * 8;
      c.fillStyle = ['#2a5c41', '#34704f', '#438a5f'][k]; c.beginPath(); c.moveTo(-w, y); c.lineTo(0, y - 44); c.lineTo(w, y); c.closePath(); c.fill();
      c.fillStyle = '#f7fbff'; for (let i = -2; i <= 2; i++) { ell(c, i * w * .38, y - 3, w * .21, 3.4); c.fill(); }
    }
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-8, -102); c.lineTo(0, -110); c.lineTo(8, -102); c.quadraticCurveTo(0, -98, -8, -102); c.fill();
  },
  railStation(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 3, 72, 9); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(-62, -82, 124, 82);
    c.fillStyle = '#8a2a2a'; c.beginPath(); c.moveTo(-74, -80); c.lineTo(0, -114); c.lineTo(74, -80); c.closePath(); c.fill();
    c.fillStyle = '#f7fbff'; c.beginPath(); c.moveTo(-76, -80); c.lineTo(0, -116); c.lineTo(76, -80); c.lineTo(68, -80); c.lineTo(0, -108); c.lineTo(-68, -80); c.closePath(); c.fill();
    c.fillStyle = '#ffe9b8'; rr(c, -50, -58, 44, 32, 3); c.fill(); c.fillStyle = '#c0281f'; c.fillRect(-50, -32, 44, 4);
    c.fillStyle = '#5a3a24'; c.fillRect(14, -60, 34, 60); c.fillStyle = '#ffe9b8'; c.fillRect(18, -56, 26, 24);
    koSign(c, 0, -72, 100, 18, '#ffffff', '#c0281f', '레일바이크', 12);
  },
  skywalk(c) {
    c.fillStyle = 'rgba(20,40,60,.25)'; ell(c, 6, 162, 52, 12); c.fill();
    c.fillStyle = 'rgba(60,80,100,.5)'; for (const y of [40, 90]) c.fillRect(-4, y, 8, 30); c.fillRect(-5, 150, 10, 16);
    c.fillStyle = 'rgba(190,230,250,.6)'; c.beginPath(); c.moveTo(-22, -6); c.lineTo(22, -6); c.lineTo(17, 124); c.lineTo(-17, 124); c.closePath(); c.fill();
    ell(c, 0, 140, 46, 22); c.fill();
    c.strokeStyle = '#cfd8e2'; c.lineWidth = 3; c.beginPath(); c.moveTo(-22, -6); c.lineTo(-17, 122); c.moveTo(22, -6); c.lineTo(17, 122); c.stroke();
    ell(c, 0, 140, 46, 22); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; for (let y = 10; y < 120; y += 22) { c.beginPath(); c.moveTo(-14, y + 8); c.lineTo(10, y); c.stroke(); }
    c.fillStyle = 'rgba(220,245,255,.35)'; c.beginPath(); c.moveTo(-22, -6); c.lineTo(-22, -20); c.lineTo(-17, 108); c.lineTo(-17, 122); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(22, -6); c.lineTo(22, -20); c.lineTo(17, 108); c.lineTo(17, 122); c.closePath(); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-22, -20); c.lineTo(-17, 108); c.moveTo(22, -20); c.lineTo(17, 108); c.stroke();
    ell(c, 0, 126, 46, 22); c.stroke();
    c.fillStyle = '#9aa7b5'; for (let y = -20; y < 108; y += 16) { const k = (y + 20) / 128; c.fillRect(-22 + k * 5 - 1, y, 2, 14); c.fillRect(22 - k * 5 - 1, y, 2, 14); }
    c.fillStyle = '#5d6b7a'; c.fillRect(-34, -70, 7, 70); c.fillRect(27, -70, 7, 70); c.fillRect(-38, -74, 76, 8);
    koSign(c, 0, -80, 150, 22, '#2f4a7a', '#fff', '소양강 스카이워크', 13);
    c.fillStyle = '#f7fbff'; rr(c, -76, -94, 152, 5, 2.5); c.fill();
  },
  namiDock(c) {
    c.fillStyle = 'rgba(20,40,60,.2)'; c.fillRect(-18, 10, 44, 100);
    c.fillStyle = '#a8784a'; c.fillRect(-22, -6, 44, 110);
    c.strokeStyle = 'rgba(90,60,40,.45)'; c.lineWidth = 1; for (let y = 0; y < 104; y += 8) { c.beginPath(); c.moveTo(-22, y); c.lineTo(22, y); c.stroke(); }
    c.fillStyle = '#6b4a2e'; for (const y of [16, 50, 88]) { c.fillRect(-26, y, 6, 16); c.fillRect(20, y, 6, 16); }
    c.fillStyle = 'rgba(247,251,255,.85)'; c.fillRect(-22, -6, 5, 110); c.fillRect(17, -6, 5, 110);
    c.strokeStyle = '#d9c7a2'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(24, 70); c.quadraticCurveTo(32, 80, 44, 76); c.stroke();
    c.fillStyle = '#6b4a2e'; c.fillRect(-52, -40, 5, 40);
    koSign(c, -50, -54, 70, 24, '#2b6a3a', '#fff', '남이섬', 16);
    c.fillStyle = '#f7fbff'; rr(c, -84, -68, 68, 4, 2); c.fill();
  },
  cableStation(c) {
    c.fillStyle = 'rgba(40,50,70,.2)'; ell(c, 0, 4, 112, 10); c.fill();
    c.fillStyle = '#dfe6ee'; c.fillRect(-92, -112, 184, 112);
    c.fillStyle = '#7fb3d6'; c.fillRect(-80, -96, 112, 80);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-70, -96); c.lineTo(-54, -96); c.lineTo(-74, -16); c.lineTo(-80, -16); c.lineTo(-80, -60); c.closePath(); c.fill();
    c.fillStyle = '#5a6a80'; c.fillRect(44, -80, 38, 80); c.fillStyle = '#a9d2ec'; c.fillRect(48, -76, 30, 46);
    c.fillStyle = '#e5484d'; c.fillRect(-100, -152, 200, 42);
    c.strokeStyle = '#3a4250'; c.lineWidth = 4; circ(c, -76, -131, 15); c.stroke(); c.beginPath(); c.moveTo(-91, -131); c.lineTo(-61, -131); c.moveTo(-76, -146); c.lineTo(-76, -116); c.stroke();
    koSign(c, 28, -131, 104, 26, '#ffffff', '#c0281f', '케이블카', 17);
    c.fillStyle = '#f7fbff'; rr(c, -104, -160, 208, 9, 4); c.fill(); for (let x = -96; x <= 96; x += 24) { circ(c, x, -154, 6); c.fill(); }
  }
});

// vịt cổ xanh: lạch bạch trên lối đi ven hồ, thỉnh thoảng cúi mổ
Object.assign(ART, {
  cheongdungori(c, t, moving) {
    const wob = moving ? Math.sin(t * 12) * .12 : 0, bob = moving ? Math.abs(Math.sin(t * 12)) * 1.2 : 0, peck = !moving && Math.sin(t * 1.6) > .7 ? 3 : 0;
    c.fillStyle = 'rgba(40,40,60,.18)'; ell(c, 0, 1, 12, 3); c.fill();
    c.save(); c.translate(0, -bob); c.rotate(wob);
    c.fillStyle = '#f08a2a'; ell(c, -3, -1, 3, 1.4); c.fill(); ell(c, 3, -1, 3, 1.4); c.fill();
    c.fillStyle = '#4a4a52'; c.beginPath(); c.moveTo(-10, -11); c.lineTo(-16, -14); c.lineTo(-11, -6); c.closePath(); c.fill();
    c.fillStyle = '#9aa3ad'; ell(c, 0, -9, 12, 7); c.fill();
    c.fillStyle = '#7a5a46'; ell(c, 7, -10, 5, 5.5); c.fill();
    c.fillStyle = '#c9ced4'; ell(c, -1, -12, 8, 3.4); c.fill();
    c.fillStyle = '#3a6ad0'; ell(c, -3, -10, 4, 1.6); c.fill();
    c.fillStyle = '#ffffff'; ell(c, 8.5, -15, 3.2, 1.4); c.fill();
    c.fillStyle = '#1f7a4a'; ell(c, 9, -19 + peck, 4.6, 4.2); c.fill();
    c.fillStyle = 'rgba(120,220,170,.5)'; ell(c, 8, -21 + peck, 2.4, 1.6); c.fill();
    c.fillStyle = '#e8c43a'; c.beginPath(); c.moveTo(12.5, -19.5 + peck); c.lineTo(18, -18 + peck); c.lineTo(12.5, -17 + peck); c.closePath(); c.fill();
    c.fillStyle = '#1a1a1a'; circ(c, 10.5, -20 + peck, .9); c.fill();
    c.restore();
  }
});
