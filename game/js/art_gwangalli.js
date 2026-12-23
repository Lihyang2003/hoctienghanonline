// Hình vẽ cho Vùng 19 (Bãi biển Gwangalli, Busan, lúc chạng vạng): anh Taemin cầm que phát sáng, chị Sua đội túi ni lông cam cổ vũ bóng chày, chị Minseo lễ tân khách sạn, anh Hyeonu cứu hộ cầm phao, ông Mansik thuyền trưởng; chợ cá sống Millak, quán cà phê view biển, quán gà rán có màn hình lớn, khách sạn ven biển, quầy vé du thuyền, sân khấu hát rong, khán đài pháo hoa, tượng cát, bến du thuyền, chiếu trải; cầu Gwangan, pháo hoa, drone, ốc mượn hồn
Object.assign(LOOK, {
  festjeon: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#3f8ee0', bot: '#3d4652', pack: '#ffd24a', glowstick: true },
  fansua: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#2f3a55', bot: '#f4f6f8', jersey: '10', bagHat: true },
  frontkang: { skin: '#f9d8c2', hair: '#2b2128', style: 'bun', top: '#ffffff', bot: '#2f3a55', vest: '#2f3a55', tie: '#c9402a', nametag: true },
  rescuejo: { skin: '#e8bd9c', hair: '#1f1a1d', style: 'spiky', top: '#e5484d', bot: '#ffd24a', whistle: true, rescueTube: true },
  yachtchoi: { skin: '#e9c0a0', hair: '#e3ded8', style: 'short', top: '#ffffff', bot: '#2f3a55', mustache: true, captHat: true, stripes: '#2f3a55' },
  gw1: { skin: '#f8d5bd', hair: '#3a2420', style: 'long', top: '#ff9ac1', bot: '#5ad1c8', sunhat: '#f3e2c4', shades: true },
  gw2: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#ffd24a', bot: '#3f8ee0', floatRing: '#ff7a8a', kid: true },
  gw3: { skin: '#f9d8c2', hair: '#2b2128', style: 'pig', top: '#c9b3ff', bot: '#2f3a55', phone: true },
  gwbusker: { skin: '#f3cbb0', hair: '#5a3a2a', style: 'spiky', top: '#2b2b30', bot: '#3e5f8f', guitar: true, beanie: '#e5484d' }
});

// que phát sáng đổi màu, túi ni lông cam đội đầu, bảng tên, phao cứu hộ, áo kẻ sọc, phao bơi
const _chibiBase16 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase16(c, L, dir, t, walk);
  if (!(L.glowstick || L.bagHat || L.nametag || L.rescueTube || L.stripes || L.floatRing)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.stripes) { c.fillStyle = L.stripes; for (const y of [-25.4, -21.8, -18.2]) c.fillRect(-8, by + y, 16, 1.7); }
  if (L.nametag && !back) { c.fillStyle = '#fff'; rr(c, side ? 1 : -7.6, by - 25, 5.4, 3.2, .8); c.fill(); c.fillStyle = '#3f8ee0'; c.fillRect(side ? 1.6 : -7, by - 24.2, 4.2, .9); }
  if (L.floatRing) {
    const fy = by - 12.5, rx = side ? 11 : 14;
    c.fillStyle = L.floatRing; ell(c, 0, fy, rx, 5.4); c.fill();
    c.fillStyle = '#fff'; for (const a of [.4, 2, 3.6, 5.2]) { ell(c, Math.cos(a) * (rx - 3), fy + Math.sin(a) * 3, 2.6, 2.2); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -4, fy - 2.6, 4, 1.1); c.fill();
  }
  if (L.rescueTube) {
    const can = () => { c.fillStyle = '#e5484d'; rr(c, -12, -3.6, 24, 7.2, 3.6); c.fill(); c.fillStyle = '#b8302a'; c.fillRect(-12, -.6, 24, 1.2); c.fillStyle = '#fff'; rr(c, -5, -2.4, 10, 2, 1); c.fill(); c.fillStyle = '#2b2f38'; for (const x of [-8, 8]) { circ(c, x, 1.4, 1); c.fill(); } };
    c.strokeStyle = '#ffd24a'; c.lineWidth = 1.2; c.beginPath();
    if (back) { c.moveTo(-6, by - 28); c.lineTo(5, by - 14); c.stroke(); c.save(); c.translate(0, by - 21); c.rotate(-.8); can(); c.restore(); }
    else if (side) { c.moveTo(-3, by - 27); c.lineTo(4, by - 17); c.stroke(); c.save(); c.translate(5, by - 15); c.rotate(-.15); can(); c.restore(); }
    else { c.moveTo(-6, by - 27); c.lineTo(11, by - 15); c.stroke(); c.save(); c.translate(15.5, by - 16); c.rotate(1.3); can(); c.restore(); }
  }
  if (L.glowstick && !back) {
    const hue = (t * 90) % 360;
    c.save(); c.translate(side ? 1 : 10, by - 15); c.rotate(side ? -.5 : .35 + Math.sin(t * 6) * .25);
    c.fillStyle = `hsla(${hue},95%,62%,.3)`; rr(c, -3.6, -15.5, 7.2, 17, 3.6); c.fill();
    c.fillStyle = `hsl(${hue},95%,62%)`; rr(c, -1.3, -13, 2.6, 13, 1.3); c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-.5, -12, 1, 9);
    c.fillStyle = '#2b2f38'; c.fillRect(-1.6, -1, 3.2, 3);
    c.restore();
  }
  if (L.bagHat) {
    const sx = side ? 1.5 : 0;
    c.fillStyle = '#ff8a1f';
    c.beginPath(); c.moveTo(-14.2 + sx, hy - 1); c.quadraticCurveTo(-15 + sx, hy - 16, sx, hy - 16.5); c.quadraticCurveTo(15 + sx, hy - 16, 14.2 + sx, hy - 1); c.quadraticCurveTo(sx, hy - 5, -14.2 + sx, hy - 1); c.closePath(); c.fill();
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(sx + s * 4, hy - 15); c.quadraticCurveTo(sx + s * 9, hy - 27, sx + s * 11.5, hy - 18); c.quadraticCurveTo(sx + s * 8, hy - 16, sx + s * 6.5, hy - 14); c.closePath(); c.fill(); }
    c.strokeStyle = 'rgba(160,70,10,.45)'; c.lineWidth = .8; for (const x of [-7, -1, 6]) { c.beginPath(); c.moveTo(sx + x, hy - 14); c.lineTo(sx + x + 1.5, hy - 5); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, sx - 5, hy - 11, 4, 1.6); c.fill();
  }
  c.restore();
};

// ───── cầu Gwangan: dáng cầu vẽ tĩnh trên nền, đèn đổi màu vẽ lại mỗi khung hình ─────
const GLB = { deck: 1236, top: 1150, t1: 900, t2: 1500, a1: 300, a2: 2100 };
function glCableY(x) {
  const { deck, top, t1, t2, a1, a2 } = GLB;
  if (x >= t1 && x <= t2) { const m = (t1 + t2) / 2, u = (x - m) / ((t2 - t1) / 2); return deck - 16 - (deck - 16 - top) * u * u; }
  if (x >= a1 && x < t1) { const s = (t1 - x) / (t1 - a1); return top + (deck - 6 - top) * s + 10 * s * (1 - s); }
  if (x > t2 && x <= a2) { const s = (x - t2) / (a2 - t2); return top + (deck - 6 - top) * s + 10 * s * (1 - s); }
  return null;
}
function glBridge(c, WW) {
  const { deck, top, t1, t2 } = GLB;
  // bóng đèn cầu loang trên mặt nước
  for (let x = 20; x < WW; x += 26) { const g = c.createLinearGradient(0, deck + 14, 0, deck + 64); g.addColorStop(0, 'rgba(255,220,170,.22)'); g.addColorStop(1, 'rgba(255,220,170,0)'); c.fillStyle = g; c.fillRect(x, deck + 14, 4, 50); }
  // trụ cầu dưới mặt cầu
  c.fillStyle = '#3a4568'; for (let x = 60; x < WW; x += 150) c.fillRect(x - 5, deck + 12, 10, 40);
  // hai tháp chính
  for (const tx of [t1, t2]) {
    c.fillStyle = '#c3cbe0'; for (const dx of [-12, 8]) c.fillRect(tx + dx, top - 4, 5, deck + 50 - top);
    c.fillStyle = '#9aa6c4'; for (const y of [top + 4, top + 34, top + 64]) c.fillRect(tx - 12, y, 25, 4);
    c.fillStyle = '#7d89aa'; c.fillRect(tx - 14, deck + 46, 29, 8);
  }
  // mặt cầu hai tầng
  c.fillStyle = '#5a6488'; c.fillRect(0, deck - 5, WW, 8); c.fillStyle = '#434c70'; c.fillRect(0, deck + 3, WW, 3); c.fillStyle = '#5a6488'; c.fillRect(0, deck + 8, WW, 6); c.fillStyle = '#353d5e'; c.fillRect(0, deck + 14, WW, 2);
  c.strokeStyle = 'rgba(200,210,235,.5)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 12) { c.beginPath(); c.moveTo(x, deck + 3); c.lineTo(x + 6, deck + 8); c.stroke(); }
  // dây văng chính và dây treo
  c.strokeStyle = '#dfe4f0'; c.lineWidth = 2.4; c.beginPath(); let st = false;
  for (let x = GLB.a1; x <= GLB.a2; x += 6) { const y = glCableY(x); if (y === null) continue; if (!st) { c.moveTo(x, y); st = true; } else c.lineTo(x, y); }
  c.stroke();
  c.strokeStyle = 'rgba(223,228,240,.6)'; c.lineWidth = .9; for (let x = GLB.a1 + 15; x < GLB.a2; x += 24) { const y = glCableY(x); if (y === null || Math.abs(x - t1) < 14 || Math.abs(x - t2) < 14) continue; c.beginPath(); c.moveTo(x, y); c.lineTo(x, deck - 5); c.stroke(); }
}
function glBridgeLights(c, x0, x1, t) {
  const { deck } = GLB;
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let x = GLB.a1 + Math.ceil(Math.max(0, x0 - GLB.a1) / 16) * 16; x < Math.min(GLB.a2 + 1, x1); x += 16) {
    const y = glCableY(x); if (y === null) continue;
    const hue = (x * .12 + t * 50) % 360, a = .55 + .45 * Math.sin(t * 2 + x * .02);
    c.fillStyle = `hsla(${hue},95%,65%,${a * .35})`; circ(c, x, y, 4.4); c.fill();
    c.fillStyle = `hsla(${hue},95%,70%,${a})`; circ(c, x, y, 1.7); c.fill();
  }
  for (let x = x0 - (x0 % 20); x < x1; x += 20) { const a = .6 + .4 * Math.sin(t * 3 + x * .05); c.fillStyle = `rgba(255,236,180,${a})`; circ(c, x, deck - 1, 1.3); c.fill(); c.fillStyle = `rgba(255,236,180,${a * .25})`; c.fillRect(x - .8, deck + 16, 1.6, 22 + 8 * Math.sin(t * 2.6 + x)); }
  c.restore();
}
// pháo hoa nổ trên biển
function glBurst(c, cx, cy, t, k) {
  const P = 3.4, u = ((t + k * 1.37) % P) / P, hue = [350, 45, 200, 120, 290, 20, 175][k % 7];
  c.save(); c.globalCompositeOperation = 'lighter';
  if (u < .26) {
    const v = u / .26, y = cy + 90 * (1 - v);
    c.strokeStyle = `hsla(${hue},90%,75%,${.3 + v * .5})`; c.lineWidth = 1.6; c.beginPath(); c.moveTo(cx, y + 16); c.lineTo(cx, y); c.stroke();
    c.fillStyle = '#fff6d0'; circ(c, cx, y, 1.8); c.fill();
  } else {
    const v = (u - .26) / .74, R = 10 + 30 * Math.sqrt(v), a = v < .65 ? 1 : (1 - v) / .35, n = 20, dr = v * v * 12;
    c.globalAlpha = Math.max(0, a);
    if (v < .18) { c.fillStyle = `hsla(${hue},100%,85%,${.6 * (1 - v / .18)})`; circ(c, cx, cy, 16); c.fill(); }
    for (let i = 0; i < n; i++) {
      const ang = i / n * TAU + k, ca = Math.cos(ang), sa = Math.sin(ang);
      c.strokeStyle = `hsl(${hue},95%,${58 + (i % 2) * 16}%)`; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(cx + ca * R * .55, cy + sa * R * .55 + dr * .5); c.lineTo(cx + ca * R, cy + sa * R + dr); c.stroke();
      c.fillStyle = i % 3 ? '#ffffff' : `hsl(${(hue + 40) % 360},100%,80%)`; circ(c, cx + ca * R, cy + sa * R + dr, 1.3); c.fill();
    }
  }
  c.restore();
}
// màn drone xếp hình tròn, trái tim, ngôi sao
function glDrones(c, cx, cy, t) {
  const N = 44, ph = t / 5, k = Math.floor(ph) % 3, f = ph - Math.floor(ph), m = f < .7 ? 0 : (f - .7) / .3, e = m * m * (3 - 2 * m);
  const shape = (s, i) => {
    const a = i / N * TAU;
    if (s === 0) return [Math.cos(a) * 34, Math.sin(a) * 22];
    if (s === 1) return [16 * Math.sin(a) ** 3 * 2.3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 1.6];
    const q = i / N * 10, j = Math.floor(q), w = q - j, R = j => (j % 2 ? 14 : 36), A = j => -Math.PI / 2 + j * Math.PI / 5;
    const p0 = [Math.cos(A(j)) * R(j), Math.sin(A(j)) * R(j) * .8], p1 = [Math.cos(A(j + 1)) * R(j + 1), Math.sin(A(j + 1)) * R(j + 1) * .8];
    return [p0[0] + (p1[0] - p0[0]) * w, p0[1] + (p1[1] - p0[1]) * w];
  };
  const cols = ['#7fe3ff', '#ff8fc0', '#ffe27a'];
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < N; i++) {
    const [x0, y0] = shape(k, i), [x1, y1] = shape((k + 1) % 3, i), x = cx + x0 + (x1 - x0) * e, y = cy + y0 + (y1 - y0) * e + Math.sin(t * 2 + i) * .6;
    c.fillStyle = cols[k]; c.globalAlpha = .3; circ(c, x, y, 3.2); c.fill(); c.globalAlpha = 1; circ(c, x, y, 1.2); c.fill();
  }
  c.restore();
}
// màn hình lớn trước quán gà rán chiếu trận bóng chày
function glScreen(c, x, y, t) {
  const sx = x - 62, sy = y - 196, w = 124, h = 66, u = (t % 6) / 6;
  c.save(); c.beginPath(); c.rect(sx, sy, w, h); c.clip();
  c.fillStyle = '#2f8a4a'; c.fillRect(sx, sy, w, h);
  c.fillStyle = '#c98a56'; c.beginPath(); c.moveTo(x, sy + h - 6); c.lineTo(x + 30, sy + h - 30); c.lineTo(x, sy + h - 52); c.lineTo(x - 30, sy + h - 30); c.closePath(); c.fill();
  c.fillStyle = '#3fa45c'; c.beginPath(); c.moveTo(x, sy + h - 14); c.lineTo(x + 18, sy + h - 30); c.lineTo(x, sy + h - 44); c.lineTo(x - 18, sy + h - 30); c.closePath(); c.fill();
  c.fillStyle = '#fff'; for (const [dx, dy] of [[0, -6], [30, -30], [0, -52], [-30, -30]]) c.fillRect(x + dx - 2, sy + h + dy - 2, 4, 4);
  if (u < .55) { const v = u / .55; c.fillStyle = '#fff'; circ(c, x - 10 + v * 70, sy + h - 10 - Math.sin(v * Math.PI) * 44, 2.2); c.fill(); }
  else { const a = Math.sin((u - .55) / .45 * Math.PI * 6) > 0 ? 1 : .55; c.fillStyle = `rgba(255,210,74,${a})`; c.font = `bold 16px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HOME RUN!', x, sy + 20); }
  c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(sx, sy + h - 12, w, 12); c.fillStyle = '#fff'; c.font = `9px "Be Vietnam Pro",sans-serif`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(u < .55 ? 'BUSAN 3 : 4 SEOUL · 9회 말' : 'BUSAN 5 : 4 SEOUL · 9회 말', sx + 4, sy + h - 6);
  c.restore();
}
// nốt nhạc bay lên từ sân khấu hát rong
function glNotes(c, x, y, t) {
  for (let k = 0; k < 4; k++) {
    const u = ((t * .4 + k / 4) % 1), px = x + 18 + Math.sin(t * 1.6 + k * 2) * 10 + u * 16, py = y - 50 - u * 50;
    c.globalAlpha = u < .8 ? 1 : (1 - u) / .2; c.fillStyle = ['#ffd24a', '#ff9ac1', '#7fe3ff', '#ffffff'][k];
    ell(c, px, py, 3, 2.2); c.fill(); c.fillRect(px + 2, py - 10, 1.4, 10); if (k % 2) c.fillRect(px + 2, py - 10, 6, 1.6);
  }
  c.globalAlpha = 1;
}
// cờ đỏ cấm xuống nước bay trong gió
function glFlag(c, x, y, t) {
  c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, x, y + 1, 6, 2); c.fill();
  c.fillStyle = '#e8e4dc'; c.fillRect(x - 1.5, y - 62, 3, 62);
  c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(x + 1.5, y - 62);
  for (let i = 0; i <= 6; i++) { const px = x + 1.5 + i * 5, py = y - 62 + Math.sin(t * 5 + i * .9) * 2 * (i / 6); c.lineTo(px, py); }
  for (let i = 6; i >= 0; i--) { const px = x + 1.5 + i * 5, py = y - 46 + Math.sin(t * 5 + i * .9) * 2 * (i / 6); c.lineTo(px, py); }
  c.closePath(); c.fill();
}
// bọt sóng vỗ bờ
function glFoam(c, x0, x1, y, t) {
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.2; c.lineCap = 'round';
  const off = Math.sin(t * 1.2) * 5;
  c.beginPath(); for (let x = x0; x <= x1; x += 12) { const yy = y + off + Math.sin(x * .05 + t * 2) * 2.4; x === x0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.4;
  c.beginPath(); for (let x = x0; x <= x1; x += 12) { const yy = y + 9 + off * .6 + Math.sin(x * .04 - t * 1.5) * 2; x === x0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke();
}

Object.assign(ICONS, {
  // ── Lễ hội pháo hoa ──
  sparkburst(c) {
    c.fillStyle = '#2a3366'; rr(c, 12, 10, 96, 96, 14); c.fill();
    const cols = ['#ff5d8f', '#ffd24a', '#7fe3ff', '#ffffff'];
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, x = 60 + Math.cos(a) * 34, y = 50 + Math.sin(a) * 34; c.strokeStyle = cols[i % 4]; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(60 + Math.cos(a) * 14, 50 + Math.sin(a) * 14); c.lineTo(x, y); c.stroke(); c.fillStyle = cols[(i + 1) % 4]; circ(c, x, y, 2.6); c.fill(); }
    c.fillStyle = '#fff6d0'; circ(c, 60, 50, 7); c.fill();
    c.strokeStyle = 'rgba(255,210,120,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 100); c.lineTo(60, 88); c.stroke();
  },
  nightview(c) {
    c.fillStyle = '#26305e'; rr(c, 10, 14, 100, 88, 12); c.fill();
    c.fillStyle = '#fff3c4'; circ(c, 88, 32, 9); c.fill(); c.fillStyle = '#26305e'; circ(c, 92, 29, 8); c.fill();
    for (const [x, h, w] of [[16, 40, 14], [32, 58, 16], [50, 34, 12], [64, 64, 18], [84, 46, 18]]) { c.fillStyle = '#3d4677'; c.fillRect(x, 102 - h, w, h); c.fillStyle = '#ffd88a'; for (let y = 106 - h; y < 98; y += 8) for (let xx = x + 3; xx < x + w - 3; xx += 6) if ((xx + y) % 3) c.fillRect(xx, y, 3, 4); }
    c.fillStyle = '#fff'; for (const [x, y] of [[24, 26], [44, 20], [62, 30]]) { circ(c, x, y, 1.4); c.fill(); }
  },
  throng(c) {
    shadow(c, 50);
    const hs = ['#2b2128', '#3a2420', '#1f1a1d', '#5a3a2a'], tops = ['#ff9ac1', '#3f8ee0', '#ffd24a', '#2bb35a', '#c9b3ff', '#ff9f43'];
    for (let row = 0; row < 3; row++) for (let k = 0; k < 6; k++) { const x = 16 + k * 18 + (row % 2) * 9, y = 40 + row * 20; c.fillStyle = tops[(k + row) % 6]; rr(c, x - 8, y + 8, 16, 18, 6); c.fill(); c.fillStyle = '#f3cbb0'; circ(c, x, y, 7); c.fill(); c.fillStyle = hs[(k + row * 2) % 4]; c.beginPath(); c.arc(x, y - 1, 7.4, Math.PI, 0); c.fill(); }
  },
  congested(c) {
    shadow(c, 44);
    c.fillStyle = '#c9ced6'; rr(c, 18, 18, 84, 84, 8); c.fill(); c.fillStyle = '#9fd0ea'; c.fillRect(26, 26, 68, 40);
    for (const [x, y, h] of [[34, 52, '#2b2128'], [50, 48, '#3a2420'], [66, 50, '#1f1a1d'], [82, 52, '#5a3a2a'], [42, 62, '#2b2128'], [74, 62, '#3a2420']]) { c.fillStyle = '#f3cbb0'; circ(c, x, y, 7); c.fill(); c.fillStyle = h; c.beginPath(); c.arc(x, y - 1, 7.4, Math.PI, 0); c.fill(); }
    c.fillStyle = '#5d6b7a'; c.fillRect(59, 26, 2, 76);
    c.fillStyle = '#e5484d'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.fillText('!!', 60, 92);
    c.fillStyle = '#9fd0ea'; c.beginPath(); c.moveTo(100, 20); c.quadraticCurveTo(106, 30, 100, 34); c.quadraticCurveTo(94, 30, 100, 20); c.fill();
  },
  bestspot(c) {
    shadow(c, 44);
    c.fillStyle = '#e6cfa3'; ell(c, 60, 82, 48, 18); c.fill();
    c.fillStyle = '#e5484d'; c.save(); c.translate(60, 80); c.scale(1, .45); rr(c, -30, -30, 60, 60, 4); c.fill(); c.fillStyle = '#fff'; for (let i = -30; i < 30; i += 15) for (let j = -30; j < 30; j += 15) if (((i + j) / 15) % 2 === 0) c.fillRect(i, j, 15, 15); c.restore();
    star(c, 60, 40, 22, 10, '#ffd24a'); c.fillStyle = '#c98a1f'; c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1', 60, 42);
  },
  savespot(c) {
    shadow(c, 44);
    c.fillStyle = '#3f8ee0'; c.save(); c.translate(56, 84); c.scale(1, .45); rr(c, -38, -30, 76, 60, 4); c.fill(); c.restore();
    c.fillStyle = '#ffd24a'; rr(c, 34, 50, 30, 30, 8); c.fill(); c.fillStyle = '#e09a2a'; rr(c, 40, 62, 18, 10, 3); c.fill(); c.strokeStyle = '#e09a2a'; c.lineWidth = 3; c.beginPath(); c.arc(49, 50, 7, Math.PI, 0); c.stroke();
    c.fillStyle = '#8a5a3a'; c.fillRect(82, 30, 3, 52); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(85, 30); c.lineTo(104, 37); c.lineTo(85, 44); c.closePath(); c.fill();
  },
  mat(c) {
    shadow(c, 44);
    c.save(); c.translate(52, 78); c.scale(1, .5); c.fillStyle = '#ffffff'; rr(c, -40, -40, 80, 80, 4); c.fill();
    c.fillStyle = '#2bb35a'; for (let i = -40; i < 40; i += 16) for (let j = -40; j < 40; j += 16) if (((i + j + 80) / 16) % 2 === 0) c.fillRect(i, j, 16, 16); c.restore();
    c.fillStyle = '#7bc47f'; rr(c, 86, 40, 16, 50, 8); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; for (const y of [52, 66, 80]) { c.beginPath(); c.moveTo(86, y); c.lineTo(102, y); c.stroke(); }
  },
  wow(c) {
    shadow(c, 34);
    c.fillStyle = '#ffd24a'; circ(c, 60, 58, 32); c.fill();
    star(c, 48, 50, 7, 3, '#fff'); star(c, 72, 50, 7, 3, '#fff'); c.fillStyle = '#1f1a16'; circ(c, 48, 50, 2.6); c.fill(); circ(c, 72, 50, 2.6); c.fill();
    c.fillStyle = '#c9402a'; ell(c, 60, 72, 8, 10); c.fill();
    c.fillStyle = '#ff5d8f'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.fillText('!', 102, 34);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.lineCap = 'round'; for (const a of [-2.5, -1.57, -.64]) { c.beginPath(); c.moveTo(60 + Math.cos(a) * 38, 58 + Math.sin(a) * 38); c.lineTo(60 + Math.cos(a) * 46, 58 + Math.sin(a) * 46); c.stroke(); }
  },
  roadblock(c) {
    shadow(c, 46);
    c.fillStyle = '#ffffff'; rr(c, 12, 44, 96, 18, 3); c.fill(); c.fillStyle = '#e5484d'; for (let x = 16; x < 104; x += 20) { c.beginPath(); c.moveTo(x, 62); c.lineTo(x + 10, 44); c.lineTo(x + 18, 44); c.lineTo(x + 8, 62); c.closePath(); c.fill(); }
    c.fillStyle = '#5d6b7a'; c.fillRect(22, 62, 5, 36); c.fillRect(93, 62, 5, 36);
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(60, 66); c.lineTo(72, 100); c.lineTo(48, 100); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.fillRect(53, 84, 14, 4);
    c.fillStyle = '#2f3a55'; rr(c, 38, 16, 44, 22, 4); c.fill(); c.fillStyle = '#fff'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('통제', 60, 27);
  },
  // ── Cổ vũ bóng chày ──
  ballpark(c) {
    shadow(c, 50);
    c.fillStyle = '#5d6b7a'; c.beginPath(); c.arc(60, 100, 52, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = '#3fa45c'; c.beginPath(); c.arc(60, 100, 42, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = '#c98a56'; c.beginPath(); c.moveTo(60, 100); c.lineTo(84, 76); c.lineTo(60, 54); c.lineTo(36, 76); c.closePath(); c.fill();
    c.fillStyle = '#3fa45c'; c.beginPath(); c.moveTo(60, 92); c.lineTo(76, 76); c.lineTo(60, 62); c.lineTo(44, 76); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (const [x, y] of [[60, 98], [82, 76], [60, 56], [38, 76]]) c.fillRect(x - 2.5, y - 2.5, 5, 5);
    for (const x of [16, 104]) { c.fillStyle = '#9aa7b5'; c.fillRect(x - 1.5, 22, 3, 34); c.fillStyle = '#fff3c4'; rr(c, x - 9, 14, 18, 10, 2); c.fill(); }
  },
  frenzy(c) {
    shadow(c, 38);
    c.fillStyle = '#2f3a55'; rr(c, 40, 62, 40, 36, 10); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('10', 60, 80);
    c.strokeStyle = '#2f3a55'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(44, 68); c.lineTo(26, 40); c.moveTo(76, 68); c.lineTo(94, 40); c.stroke();
    c.fillStyle = '#f8d5bd'; circ(c, 26, 36, 5); c.fill(); circ(c, 94, 36, 5); c.fill(); circ(c, 60, 46, 15); c.fill();
    c.fillStyle = '#ff8a1f'; c.beginPath(); c.arc(60, 42, 16, Math.PI, 0); c.fill(); c.beginPath(); c.moveTo(52, 28); c.quadraticCurveTo(48, 16, 44, 26); c.closePath(); c.fill(); c.beginPath(); c.moveTo(68, 28); c.quadraticCurveTo(72, 16, 76, 26); c.closePath(); c.fill();
    c.fillStyle = '#c9402a'; ell(c, 60, 53, 5, 4); c.fill();
    for (const [x, y, col] of [[18, 20, '#ffd24a'], [100, 18, '#ff5d8f'], [30, 92, '#7fe3ff'], [96, 88, '#2bb35a']]) { c.fillStyle = col; c.save(); c.translate(x, y); c.rotate(x); c.fillRect(-3, -1.5, 6, 3); c.restore(); }
  },
  pitcher(c) {
    shadow(c, 34);
    c.fillStyle = '#ffffff'; rr(c, 44, 46, 28, 32, 8); c.fill(); c.fillStyle = '#2f3a55'; c.fillRect(44, 74, 28, 6);
    c.strokeStyle = '#2f3a55'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(50, 80); c.lineTo(36, 100); c.moveTo(66, 80); c.lineTo(82, 98); c.stroke();
    c.strokeStyle = '#ffffff'; c.lineWidth = 7; c.beginPath(); c.moveTo(68, 52); c.lineTo(88, 30); c.moveTo(48, 54); c.lineTo(30, 62); c.stroke();
    c.fillStyle = '#7a4a2a'; circ(c, 28, 63, 7); c.fill();
    c.fillStyle = '#f0c8ab'; circ(c, 58, 34, 12); c.fill(); c.fillStyle = '#2f3a55'; c.beginPath(); c.arc(58, 32, 12.6, Math.PI, 0); c.fill(); c.fillRect(58, 28, 16, 4);
    c.fillStyle = '#fff'; circ(c, 92, 26, 6); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 1.2; c.beginPath(); c.arc(88, 26, 5, -.8, .8); c.stroke();
  },
  batter(c) {
    shadow(c, 34);
    c.save(); c.translate(70, 50); c.rotate(-.9); c.fillStyle = '#c98a56'; rr(c, -3, -40, 7, 44, 3); c.fill(); c.fillStyle = '#9a6a3a'; c.fillRect(-2, 0, 5, 8); c.restore();
    c.fillStyle = '#2f3a55'; rr(c, 38, 50, 30, 32, 8); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('7', 53, 66);
    c.strokeStyle = '#f4f6f8'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(44, 82); c.lineTo(36, 100); c.moveTo(62, 82); c.lineTo(70, 100); c.stroke();
    c.fillStyle = '#f0c8ab'; circ(c, 66, 56, 4); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 52, 36, 13); c.fill(); c.fillRect(52, 34, 18, 5); c.fillStyle = '#f0c8ab'; ell(c, 50, 42, 8, 6); c.fill();
  },
  homerun(c) {
    shadow(c, 46);
    c.fillStyle = '#3fa45c'; c.fillRect(10, 80, 100, 22); c.fillStyle = '#2f6b4f'; c.fillRect(10, 70, 100, 10); c.fillStyle = '#ffd24a'; c.fillRect(10, 68, 100, 3);
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(18, 92); c.quadraticCurveTo(50, 0, 90, 30); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#fff'; circ(c, 92, 30, 11); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 1.8; c.beginPath(); c.arc(84, 30, 9, -.9, .9); c.stroke(); c.beginPath(); c.arc(100, 30, 9, Math.PI - .9, Math.PI + .9); c.stroke();
    c.fillStyle = '#e5484d'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center'; c.fillText('HR', 30, 30);
  },
  cheersong(c) {
    shadow(c, 38);
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(20, 56); c.lineTo(52, 40); c.lineTo(52, 84); c.lineTo(20, 70); c.closePath(); c.fill(); c.fillStyle = '#e07a20'; rr(c, 12, 54, 12, 18, 3); c.fill(); c.fillStyle = '#5d6b7a'; c.fillRect(28, 70, 6, 22);
    c.fillStyle = '#3f8ee0'; for (const [x, y] of [[74, 54], [96, 40]]) { ell(c, x, y, 7, 5); c.fill(); c.fillRect(x + 5, y - 30, 3, 30); } c.fillRect(79, 24, 22, 4); c.fillRect(79, 32, 22, 3);
    c.fillStyle = '#ff5d8f'; ell(c, 70, 88, 5, 4); c.fill(); c.fillRect(74, 68, 2.4, 20);
  },
  spectators(c) {
    shadow(c, 50);
    for (let row = 0; row < 4; row++) { c.fillStyle = ['#5d6b7a', '#6b7685', '#7d889a', '#8a96a8'][row]; c.fillRect(10, 30 + row * 18, 100, 16); }
    const cols = ['#ff8a1f', '#ffffff', '#2f3a55', '#ff8a1f', '#e5484d'];
    for (let row = 0; row < 4; row++) for (let k = 0; k < 8; k++) { const x = 18 + k * 12 + (row % 2) * 5, y = 30 + row * 18; c.fillStyle = '#f3cbb0'; circ(c, x, y, 5); c.fill(); c.fillStyle = cols[(k + row) % 5]; c.beginPath(); c.arc(x, y - 1, 5.4, Math.PI, 0); c.fill(); }
  },
  comeback(c) {
    shadow(c, 44);
    c.fillStyle = '#1f2a3a'; rr(c, 14, 22, 92, 60, 6); c.fill();
    c.fillStyle = '#9aa7b5'; c.font = 'bold 26px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('3', 38, 52); c.fillStyle = '#ffd24a'; c.fillText('5', 82, 52);
    c.fillStyle = '#fff'; c.fillText(':', 60, 50);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(82, 28); c.lineTo(92, 40); c.lineTo(86, 40); c.lineTo(86, 46); c.lineTo(78, 46); c.lineTo(78, 40); c.lineTo(72, 40); c.closePath(); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(56, 82, 8, 18);
  },
  hoarse(c) {
    shadow(c, 34);
    c.fillStyle = '#f8d5bd'; circ(c, 52, 46, 24); c.fill(); c.fillStyle = '#3a2420'; c.beginPath(); c.arc(52, 42, 25, Math.PI, 0); c.fill();
    c.fillStyle = '#1f1a16'; c.fillRect(42, 46, 6, 2.4); c.fillRect(56, 46, 6, 2.4); c.fillStyle = '#c9402a'; ell(c, 52, 58, 6, 4); c.fill();
    c.fillStyle = '#f8d5bd'; rr(c, 42, 68, 20, 18, 4); c.fill(); c.fillStyle = '#ff9f43'; rr(c, 32, 84, 40, 16, 6); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(44, 76); c.lineTo(48, 72); c.lineTo(52, 78); c.lineTo(56, 72); c.lineTo(60, 76); c.stroke();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; c.setLineDash([3, 4]); for (const r2 of [10, 18]) { c.beginPath(); c.arc(80, 56, r2, -.6, .6); c.stroke(); } c.setLineDash([]);
  },
  // ── Khiếu nại ở khách sạn ──
  hotelroom(c) {
    shadow(c, 46);
    c.fillStyle = '#efe6d6'; c.fillRect(12, 20, 96, 80);
    c.fillStyle = '#b8845a'; rr(c, 20, 54, 60, 30, 4); c.fill(); c.fillStyle = '#ffffff'; rr(c, 24, 50, 52, 22, 4); c.fill(); c.fillStyle = '#9fd0ea'; rr(c, 26, 46, 18, 10, 4); c.fill(); rr(c, 48, 46, 18, 10, 4); c.fill();
    c.fillStyle = '#7a4a2a'; rr(c, 84, 34, 20, 66, 2); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 88, 70, 2); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, 84, 22, 20, 10, 2); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 8px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1203', 94, 27);
  },
  seaview(c) {
    shadow(c, 42);
    c.fillStyle = '#f4f6f8'; rr(c, 16, 18, 88, 78, 4); c.fill();
    c.save(); c.beginPath(); c.rect(22, 24, 76, 66); c.clip();
    const g = c.createLinearGradient(0, 24, 0, 66); g.addColorStop(0, '#ffb47a'); g.addColorStop(1, '#ffe2b8'); c.fillStyle = g; c.fillRect(22, 24, 76, 42);
    c.fillStyle = '#ff8a5a'; circ(c, 60, 64, 12); c.fill();
    c.fillStyle = '#3c6a9a'; c.fillRect(22, 64, 76, 26); c.fillStyle = 'rgba(255,255,255,.5)'; for (const [x, y] of [[30, 72], [60, 78], [80, 70]]) c.fillRect(x, y, 14, 2);
    c.restore(); c.fillStyle = '#f4f6f8'; c.fillRect(58, 24, 4, 66);
  },
  complain(c) {
    shadow(c, 34);
    c.fillStyle = '#ffb3a1'; circ(c, 60, 62, 30); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(42, 50); c.lineTo(54, 56); c.moveTo(78, 50); c.lineTo(66, 56); c.stroke();
    c.fillStyle = '#1f1a16'; circ(c, 50, 62, 2.6); c.fill(); circ(c, 70, 62, 2.6); c.fill();
    c.beginPath(); c.arc(60, 84, 9, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke();
    c.fillStyle = '#9aa7b5'; for (const [x, y, r2] of [[86, 26, 6], [96, 18, 8], [104, 30, 5]]) { circ(c, x, y, r2); c.fill(); }
  },
  protest(c) {
    shadow(c, 38);
    c.fillStyle = '#fff'; rr(c, 14, 16, 60, 40, 10); c.fill(); c.beginPath(); c.moveTo(30, 56); c.lineTo(24, 70); c.lineTo(44, 56); c.fill();
    c.fillStyle = '#e5484d'; c.font = 'bold 28px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', 44, 37);
    c.fillStyle = '#f0c8ab'; rr(c, 72, 44, 26, 34, 8); c.fill(); for (let k = 0; k < 4; k++) { rr(c, 72 + k * 6.5, 30, 6, 18, 3); c.fill(); } c.fillStyle = '#3f8ee0'; rr(c, 72, 76, 26, 22, 4); c.fill();
  },
  bookinfo(c) {
    shadow(c, 36);
    c.fillStyle = '#fff'; rr(c, 26, 14, 68, 86, 5); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#3f8ee0'; c.fillRect(26, 14, 68, 16); c.fillStyle = '#fff'; c.font = 'bold 9px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('RESERVATION', 60, 22);
    for (let k = 0; k < 4; k++) { const y = 42 + k * 14; c.fillStyle = '#9aa7b5'; c.fillRect(46, y, 40, 3); c.strokeStyle = '#2bb35a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(32, y); c.lineTo(35, y + 3); c.lineTo(40, y - 3); c.stroke(); }
  },
  manager(c) {
    shadow(c, 34);
    c.fillStyle = '#2f3a55'; c.beginPath(); c.moveTo(34, 70); c.lineTo(86, 70); c.lineTo(92, 102); c.lineTo(28, 102); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(52, 70); c.lineTo(68, 70); c.lineTo(60, 92); c.closePath(); c.fill(); c.fillStyle = '#c9402a'; c.beginPath(); c.moveTo(58, 72); c.lineTo(62, 72); c.lineTo(63, 88); c.lineTo(60, 92); c.lineTo(57, 88); c.closePath(); c.fill();
    c.fillStyle = '#f0c8ab'; circ(c, 60, 48, 17); c.fill(); c.fillStyle = '#231c1c'; c.beginPath(); c.arc(60, 44, 17.6, Math.PI, 0); c.fill();
    c.fillStyle = '#1f1a16'; circ(c, 54, 50, 1.8); c.fill(); circ(c, 66, 50, 1.8); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 72, 78, 12, 8, 2); c.fill();
  },
  upgrade(c) {
    shadow(c, 40);
    c.fillStyle = '#c9b3ff'; rr(c, 20, 60, 34, 38, 4); c.fill(); c.fillStyle = '#ffd24a'; rr(c, 66, 34, 34, 64, 4); c.fill();
    c.fillStyle = '#fff'; for (const [x, y] of [[26, 68], [40, 68], [72, 42], [86, 42], [72, 58], [86, 58]]) c.fillRect(x, y, 8, 8);
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(48, 50); c.lineTo(48, 30); c.lineTo(40, 30); c.lineTo(56, 12); c.lineTo(72, 30); c.lineTo(64, 30); c.lineTo(64, 50); c.closePath(); c.fill();
    star(c, 98, 22, 9, 4, '#ffd24a');
  },
  compensate(c) {
    shadow(c, 40);
    c.fillStyle = '#ff5d8f'; rr(c, 22, 50, 52, 46, 4); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(44, 50, 8, 46); c.fillStyle = '#ff7aa5'; rr(c, 18, 40, 60, 14, 3); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(44, 40, 8, 14);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 4; c.beginPath(); c.moveTo(48, 40); c.quadraticCurveTo(34, 22, 30, 36); c.moveTo(48, 40); c.quadraticCurveTo(62, 22, 66, 36); c.stroke();
    c.fillStyle = '#fff'; c.save(); c.translate(88, 60); c.rotate(.2); rr(c, -16, -24, 32, 48, 4); c.fill(); c.strokeStyle = '#3f8ee0'; c.lineWidth = 1.6; c.setLineDash([3, 3]); c.strokeRect(-12, -20, 24, 40); c.setLineDash([]); c.fillStyle = '#3f8ee0'; c.font = 'bold 10px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FREE', 0, 0); c.restore();
  },
  demand(c) {
    shadow(c, 38);
    c.fillStyle = '#fff'; c.save(); c.translate(70, 54); c.rotate(.12); rr(c, -24, -32, 48, 64, 4); c.fill(); c.fillStyle = '#9aa7b5'; for (let k = 0; k < 5; k++) c.fillRect(-16, -20 + k * 10, 32 - (k % 2) * 10, 3); c.restore();
    c.fillStyle = '#f0c8ab'; rr(c, 12, 60, 34, 20, 9); c.fill(); rr(c, 36, 64, 24, 8, 4); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, 4, 58, 14, 24, 4); c.fill();
    c.fillStyle = '#e5484d'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.fillText('!', 96, 26);
  },
  // ── An toàn khi tắm biển ──
  rescuer(c) {
    shadow(c, 36);
    c.fillStyle = '#ffd24a'; rr(c, 44, 76, 32, 14, 4); c.fill(); c.strokeStyle = '#e8bd9c'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(50, 90); c.lineTo(48, 102); c.moveTo(70, 90); c.lineTo(72, 102); c.stroke();
    c.fillStyle = '#e5484d'; rr(c, 40, 46, 40, 34, 10); c.fill(); c.fillStyle = '#fff'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('구조', 60, 62);
    c.fillStyle = '#e8bd9c'; circ(c, 60, 32, 14); c.fill(); c.fillStyle = '#1f1a1d'; c.beginPath(); c.arc(60, 29, 14.6, Math.PI, 0); c.fill();
    c.save(); c.translate(94, 66); c.rotate(1.2); c.fillStyle = '#e5484d'; rr(c, -22, -7, 44, 14, 7); c.fill(); c.fillStyle = '#fff'; rr(c, -9, -4, 18, 4, 2); c.fill(); c.restore();
  },
  waterplay(c) {
    c.fillStyle = '#5ab0d8'; rr(c, 8, 60, 104, 44, 10); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; for (const [x, y] of [[20, 72], [80, 90], [96, 70]]) c.fillRect(x, y, 16, 3);
    c.fillStyle = '#ff7a8a'; ell(c, 60, 66, 26, 10); c.fill(); c.fillStyle = '#fff'; for (const x of [40, 60, 80]) { ell(c, x, 66, 5, 5); c.fill(); }
    c.fillStyle = '#efc39f'; circ(c, 60, 44, 14); c.fill(); c.fillStyle = '#1f1a1d'; c.beginPath(); c.arc(60, 41, 14.6, Math.PI, 0); c.fill(); c.fillStyle = '#1f1a16'; circ(c, 55, 46, 1.6); c.fill(); circ(c, 65, 46, 1.6); c.fill(); c.fillStyle = '#c9402a'; c.beginPath(); c.arc(60, 50, 4, 0, Math.PI); c.fill();
    c.fillStyle = '#9fd0ea'; for (const [x, y] of [[26, 40], [94, 36], [20, 54], [100, 52]]) { c.beginPath(); c.moveTo(x, y - 7); c.quadraticCurveTo(x + 5, y, x, y + 3); c.quadraticCurveTo(x - 5, y, x, y - 7); c.fill(); }
  },
  warmup(c) {
    shadow(c, 34);
    c.fillStyle = '#3f8ee0'; rr(c, 44, 50, 32, 30, 8); c.fill(); c.fillStyle = '#2f3a55'; rr(c, 44, 76, 32, 10, 3); c.fill();
    c.strokeStyle = '#2f3a55'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(50, 86); c.lineTo(38, 102); c.moveTo(70, 86); c.lineTo(82, 102); c.stroke();
    c.strokeStyle = '#3f8ee0'; c.beginPath(); c.moveTo(48, 54); c.lineTo(40, 22); c.moveTo(72, 54); c.lineTo(80, 22); c.stroke();
    c.fillStyle = '#f0c8ab'; circ(c, 40, 18, 5); c.fill(); circ(c, 80, 18, 5); c.fill(); circ(c, 60, 38, 12); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; for (const [x, a] of [[22, 0], [98, Math.PI]]) { c.beginPath(); c.arc(x, 40, 8, a - .8, a + .8); c.stroke(); }
  },
  noswim(c) {
    c.fillStyle = '#5ab0d8'; circ(c, 60, 58, 42); c.fill();
    c.fillStyle = '#fff'; for (let x = 26; x < 96; x += 16) { c.beginPath(); c.arc(x + 8, 72, 8, Math.PI, 0); c.fill(); }
    c.fillStyle = '#f0c8ab'; circ(c, 44, 52, 7); c.fill(); c.strokeStyle = '#f0c8ab'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(52, 58); c.lineTo(74, 52); c.lineTo(88, 44); c.stroke();
    c.strokeStyle = '#e5484d'; c.lineWidth = 9; circ(c, 60, 58, 42); c.stroke(); c.beginPath(); c.moveTo(31, 29); c.lineTo(89, 87); c.stroke();
  },
  depth(c) {
    c.fillStyle = '#e6cfa3'; c.beginPath(); c.moveTo(10, 40); c.lineTo(40, 40); c.lineTo(100, 104); c.lineTo(10, 104); c.closePath(); c.fill();
    const g = c.createLinearGradient(0, 40, 0, 104); g.addColorStop(0, '#7fc4e6'); g.addColorStop(1, '#2a5a9a'); c.fillStyle = g; c.beginPath(); c.moveTo(40, 40); c.lineTo(110, 40); c.lineTo(110, 104); c.lineTo(100, 104); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.fillRect(84, 40, 4, 60); for (let k = 0; k < 4; k++) c.fillRect(88, 46 + k * 14, 8, 2.4);
    c.fillStyle = '#ffd24a'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText('2m', 96, 30);
    c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 40); for (let x = 40; x <= 110; x += 10) c.quadraticCurveTo(x + 5, 36, x + 10, 40); c.stroke();
  },
  lifejacket(c) {
    shadow(c, 36);
    c.fillStyle = '#ff8a1f'; c.beginPath(); c.moveTo(34, 26); c.lineTo(52, 26); c.quadraticCurveTo(60, 44, 68, 26); c.lineTo(86, 26); c.lineTo(92, 96); c.lineTo(28, 96); c.closePath(); c.fill();
    c.fillStyle = '#e06a0a'; c.fillRect(58, 44, 4, 52);
    c.fillStyle = '#2f3a55'; for (const y of [58, 78]) { c.fillRect(28, y, 64, 6); c.fillStyle = '#9aa7b5'; rr(c, 54, y - 2, 12, 10, 2); c.fill(); c.fillStyle = '#2f3a55'; }
    c.fillStyle = '#f4f6f8'; for (const x of [36, 76]) c.fillRect(x, 34, 8, 4);
  },
  jellyfish(c) {
    c.fillStyle = '#3a6fa8'; rr(c, 10, 10, 100, 100, 16); c.fill();
    c.strokeStyle = 'rgba(255,170,210,.85)'; c.lineWidth = 2.4; c.lineCap = 'round'; for (let k = 0; k < 6; k++) { const x = 40 + k * 8; c.beginPath(); c.moveTo(x, 58); c.quadraticCurveTo(x - 8, 74, x + 2, 86); c.quadraticCurveTo(x + 8, 96, x - 2, 104); c.stroke(); }
    c.fillStyle = 'rgba(255,180,220,.9)'; c.beginPath(); c.arc(60, 58, 28, Math.PI, 0); c.quadraticCurveTo(60, 66, 32, 58); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, 50, 44, 8, 5); c.fill(); c.fillStyle = 'rgba(255,120,180,.6)'; for (const x of [48, 60, 72]) { circ(c, x, 54, 3); c.fill(); }
  },
  aidkit(c) {
    shadow(c, 42);
    c.fillStyle = '#ffffff'; rr(c, 18, 36, 84, 62, 8); c.fill(); c.strokeStyle = '#e1e6ec'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#9aa7b5'; rr(c, 46, 24, 28, 14, 4); c.fill(); c.fillStyle = '#ffffff'; rr(c, 52, 28, 16, 8, 2); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(53, 48, 14, 38); c.fillRect(41, 60, 38, 14);
    c.fillStyle = '#ffd8b0'; c.save(); c.translate(92, 94); c.rotate(-.6); rr(c, -14, -5, 28, 10, 4); c.fill(); c.fillStyle = '#f3b88a'; c.fillRect(-4, -5, 8, 10); c.restore();
  },
  cramp(c) {
    shadow(c, 38);
    c.strokeStyle = '#f0c8ab'; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(30, 20); c.lineTo(56, 64); c.lineTo(42, 96); c.stroke();
    c.fillStyle = '#f0c8ab'; rr(c, 34, 90, 34, 12, 6); c.fill(); c.fillStyle = '#3f8ee0'; c.save(); c.translate(36, 34); c.rotate(-.5); rr(c, -12, -16, 24, 30, 6); c.fill(); c.restore();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.lineCap = 'round'; for (const [x, y] of [[74, 54], [80, 70], [72, 84]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6, y - 6); c.lineTo(x + 10, y + 2); c.lineTo(x + 16, y - 4); c.stroke(); }
    c.fillStyle = '#ffd24a'; star(c, 56, 64, 10, 4, '#ffd24a');
  }
});

Object.assign(ART, {
  hoeCenter(c) {
    c.fillStyle = 'rgba(20,20,40,.25)'; ell(c, 4, 4, 150, 12); c.fill();
    c.fillStyle = '#5a7fa6'; c.fillRect(-130, -170, 260, 170); c.fillStyle = '#4a6a8f'; c.fillRect(-130, -170, 260, 10);
    c.fillStyle = '#ffe9b0'; for (let k = 0; k < 6; k++) c.fillRect(-116 + k * 40, -150, 30, 26);
    c.fillStyle = 'rgba(255,255,255,.25)'; for (let k = 0; k < 6; k++) c.fillRect(-114 + k * 40, -148, 5, 22);
    c.fillStyle = '#fff'; rr(c, -96, -116, 192, 30, 5); c.fill(); c.fillStyle = '#e5484d'; c.font = `20px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('민락 회센터', 0, -100);
    // bể cá sống ở tầng dưới
    for (let k = 0; k < 4; k++) {
      const x = -118 + k * 62; c.fillStyle = '#8a96a8'; c.fillRect(x, -72, 52, 46); const g = c.createLinearGradient(0, -68, 0, -30); g.addColorStop(0, '#9fe0f0'); g.addColorStop(1, '#3a86b4'); c.fillStyle = g; c.fillRect(x + 3, -68, 46, 38);
      c.fillStyle = ['#ff9f43', '#c9ced6', '#ff7a8a', '#ffd24a'][k]; for (const [dx, dy] of [[12, -56], [30, -46], [20, -38]]) { ell(c, x + dx, dy, 5, 2.6); c.fill(); c.beginPath(); c.moveTo(x + dx - 4, dy); c.lineTo(x + dx - 8, dy - 3); c.lineTo(x + dx - 8, dy + 3); c.closePath(); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,.7)'; circ(c, x + 40, -60, 1.6); c.fill(); circ(c, x + 38, -52, 1.2); c.fill();
    }
    c.fillStyle = '#c9ced6'; c.fillRect(-130, -26, 260, 26); c.fillStyle = '#7a4a2a'; c.fillRect(100, -60, 26, 60); c.fillStyle = '#ffd88a'; c.fillRect(104, -56, 18, 30);
    // cá mập hoạ trên mái
    c.fillStyle = '#9fd0ea'; c.beginPath(); c.ellipse(70, -182, 26, 9, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(46, -182); c.lineTo(36, -192); c.lineTo(38, -172); c.closePath(); c.fill(); c.beginPath(); c.moveTo(70, -190); c.lineTo(78, -200); c.lineTo(80, -188); c.closePath(); c.fill();
    c.fillStyle = '#fff'; circ(c, 86, -184, 2); c.fill();
  },
  oceanCafe(c) {
    c.fillStyle = 'rgba(20,20,40,.25)'; ell(c, 4, 4, 140, 12); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-120, -190, 240, 190); c.fillStyle = '#e1e6ec'; c.fillRect(-124, -194, 248, 8); c.fillRect(-124, -100, 248, 6);
    const glass = (x, y, w, h) => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ffe0a8'); g.addColorStop(1, '#ffc46a'); c.fillStyle = g; c.fillRect(x, y, w, h); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; for (let xx = x + 30; xx < x + w; xx += 30) { c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y + h); c.stroke(); } };
    glass(-110, -180, 220, 72); glass(-110, -88, 150, 80);
    // người ngồi trong quán và đèn treo
    for (const x of [-80, -20, 50]) { c.fillStyle = '#5a4030'; circ(c, x, -128, 6); c.fill(); c.fillRect(x - 6, -122, 12, 12); }
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 1; for (const x of [-60, 0, 60]) { c.beginPath(); c.moveTo(x, -180); c.lineTo(x, -166); c.stroke(); c.fillStyle = '#fff7d0'; circ(c, x, -163, 4); c.fill(); }
    c.fillStyle = '#7a4a2a'; c.fillRect(56, -76, 50, 76); c.fillStyle = '#ffd88a'; c.fillRect(60, -72, 20, 50); c.fillRect(82, -72, 20, 50);
    c.fillStyle = '#2f3a55'; rr(c, -96, -224, 192, 26, 5); c.fill(); c.fillStyle = '#fff'; c.font = `bold 14px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('OCEAN VIEW CAFE ☕', 0, -211);
    c.fillStyle = '#b8845a'; c.fillRect(-120, -8, 160, 8);
  },
  chimaekPub(c) {
    c.fillStyle = 'rgba(20,20,40,.25)'; ell(c, 4, 4, 150, 12); c.fill();
    c.fillStyle = '#b5523a'; c.fillRect(-130, -150, 260, 150);
    c.strokeStyle = 'rgba(80,30,20,.3)'; c.lineWidth = 1; for (let y = -146; y < 0; y += 8) { c.beginPath(); c.moveTo(-130, y); c.lineTo(130, y); c.stroke(); }
    // khung màn hình lớn
    c.fillStyle = '#2b2f38'; rr(c, -70, -206, 140, 78, 6); c.fill(); c.fillStyle = '#5d6b7a'; c.fillRect(-4, -130, 8, 10);
    c.fillStyle = '#ffd24a'; rr(c, -110, -120, 220, 30, 6); c.fill(); c.fillStyle = '#7a2a1a'; c.font = `19px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('치킨 & 맥주 🍗🍺', 0, -104);
    c.fillStyle = '#ffe9b0'; c.fillRect(-116, -80, 150, 50); c.strokeStyle = '#7a3a2a'; c.lineWidth = 3; c.strokeRect(-116, -80, 150, 50);
    for (const x of [-96, -60, -20]) { c.fillStyle = '#3a2a20'; circ(c, x, -52, 7); c.fill(); c.fillRect(x - 7, -45, 14, 14); }
    c.fillStyle = '#5a3020'; c.fillRect(56, -76, 50, 76); c.fillStyle = '#ffd88a'; c.fillRect(60, -72, 42, 48);
    // bàn ghế nhựa ngoài trời
    for (const [x, col] of [[-100, '#e5484d'], [-40, '#3f8ee0']]) { c.fillStyle = col; c.fillRect(x - 14, -22, 4, 22); c.fillRect(x + 10, -22, 4, 22); c.fillRect(x - 16, -24, 32, 4); c.fillStyle = '#c9a77a'; ell(c, x, -6, 8, 3); c.fill(); }
    c.strokeStyle = '#ffd24a'; c.lineWidth = 1; c.beginPath(); c.moveTo(-130, -156); for (let x = -130; x <= 130; x += 26) c.quadraticCurveTo(x + 13, -148, x + 26, -156); c.stroke();
    for (let x = -117; x < 130; x += 26) { c.fillStyle = ['#ff5d8f', '#ffd24a', '#7fe3ff'][(x + 117) / 26 % 3 | 0]; circ(c, x, -151, 2.4); c.fill(); }
  },
  beachHotel(c) {
    c.fillStyle = 'rgba(20,20,40,.25)'; ell(c, 4, 4, 130, 12); c.fill();
    c.fillStyle = '#e8eef5'; c.fillRect(-110, -280, 220, 280); c.fillStyle = '#c9d4e2'; c.fillRect(70, -280, 40, 280);
    for (let f = 0; f < 6; f++) { const y = -266 + f * 38; c.fillStyle = '#9fd0ea'; for (let k = 0; k < 5; k++) { const lit = (f * 5 + k * 3) % 4 !== 0; c.fillStyle = lit ? '#ffe2a0' : '#7d96b8'; c.fillRect(-100 + k * 40, y, 30, 22); } c.fillStyle = '#c9ced6'; c.fillRect(-106, y + 22, 212, 4); c.strokeStyle = '#9aa7b5'; c.lineWidth = 1; for (let x = -104; x <= 104; x += 8) { c.beginPath(); c.moveTo(x, y + 26); c.lineTo(x, y + 32); c.stroke(); } }
    c.fillStyle = '#2f3a55'; rr(c, -96, -40, 192, 14, 3); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, -70, -308, 140, 26, 5); c.fill(); c.fillStyle = '#ffd24a'; c.font = `bold 13px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GWANGAN BEACH HOTEL', 0, -295);
    c.fillStyle = '#9fd0ea'; c.fillRect(-34, -26, 68, 26); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -26); c.lineTo(0, 0); c.stroke();
    c.fillStyle = '#c9402a'; c.fillRect(-46, -30, 92, 6);
    for (const x of [-60, 60]) { c.fillStyle = '#c9702a'; rr(c, x - 9, -16, 18, 16, 3); c.fill(); c.fillStyle = '#4f9a52'; circ(c, x, -22, 10); c.fill(); }
  },
  yachtKiosk(c) {
    c.fillStyle = 'rgba(0,0,0,.2)'; ell(c, 0, 3, 56, 8); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-46, -60, 92, 60); c.fillStyle = '#3f8ee0'; c.fillRect(-46, -60, 92, 8);
    c.fillStyle = '#9fd0ea'; c.fillRect(-36, -46, 50, 24); c.fillStyle = '#ffe2a0'; c.fillRect(-34, -44, 46, 20);
    c.fillStyle = '#2f3a55'; c.fillRect(22, -46, 18, 46);
    // cánh buồm làm biển hiệu
    c.fillStyle = '#9aa7b5'; c.fillRect(-2, -118, 3, 58); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(2, -116); c.lineTo(40, -66); c.lineTo(2, -66); c.closePath(); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(-3, -108); c.lineTo(-34, -66); c.lineTo(-3, -66); c.closePath(); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, -40, -22, 54, 16, 3); c.fill(); c.fillStyle = '#fff'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('요트 투어', -13, -14);
  },
  buskStage(c) {
    c.fillStyle = 'rgba(0,0,0,.2)'; ell(c, 0, 3, 90, 9); c.fill();
    c.fillStyle = '#5a4030'; c.beginPath(); c.moveTo(-84, -4); c.lineTo(84, -4); c.lineTo(76, -22); c.lineTo(-76, -22); c.closePath(); c.fill(); c.fillStyle = '#3a2a20'; c.fillRect(-84, -4, 168, 6);
    c.fillStyle = '#7a5a40'; c.beginPath(); c.moveTo(-76, -22); c.lineTo(76, -22); c.lineTo(70, -28); c.lineTo(-70, -28); c.closePath(); c.fill();
    // loa, chân mic, dây đèn
    c.fillStyle = '#2b2f38'; rr(c, -70, -58, 24, 32, 3); c.fill(); c.fillStyle = '#5d6b7a'; circ(c, -58, -48, 6); c.fill(); circ(c, -58, -34, 4); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-22, -64, 2, 38); c.fillStyle = '#2b2f38'; ell(c, -21, -66, 3, 4); c.fill();
    c.strokeStyle = '#ffe9b0'; c.lineWidth = 1; c.beginPath(); c.moveTo(-84, -100); c.quadraticCurveTo(0, -80, 84, -100); c.stroke(); c.fillStyle = '#9aa7b5'; c.fillRect(-86, -102, 3, 100); c.fillRect(83, -102, 3, 100);
    for (let k = 0; k <= 10; k++) { const x = -84 + k * 16.8, y = -100 + Math.sin(k / 10 * Math.PI) * 15; c.fillStyle = ['#ffd24a', '#ff9ac1', '#7fe3ff'][k % 3]; circ(c, x, y + 3, 2.6); c.fill(); }
    c.fillStyle = '#2f3a55'; rr(c, 30, -46, 48, 18, 3); c.fill(); c.fillStyle = '#ffd24a'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('버스킹', 54, -37);
  },
  fireSeats(c) {
    c.fillStyle = 'rgba(0,0,0,.16)'; ell(c, 0, 3, 104, 9); c.fill();
    for (let row = 0; row < 3; row++) for (let k = 0; k < 7; k++) {
      const x = -84 + k * 28, y = -6 - row * 18, col = ['#3f8ee0', '#ff9f43', '#2bb35a'][row];
      c.fillStyle = '#9aa7b5'; c.fillRect(x - 7, y - 4, 2, 6); c.fillRect(x + 5, y - 4, 2, 6);
      c.fillStyle = col; rr(c, x - 8, y - 8, 16, 5, 1.5); c.fill(); rr(c, x - 8, y - 18, 16, 10, 2); c.fill();
    }
    c.fillStyle = '#9aa7b5'; c.fillRect(-100, -104, 3, 50); c.fillRect(97, -104, 3, 50);
    c.fillStyle = '#e5484d'; rr(c, -96, -106, 192, 26, 4); c.fill(); c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('불꽃축제 관람석 🎆', 0, -93);
  },
  sandSculpt(c) {
    c.fillStyle = 'rgba(90,60,30,.2)'; ell(c, 0, 3, 64, 9); c.fill();
    // cá voi bằng cát và cua nhỏ
    c.fillStyle = '#d9bd8a'; c.beginPath(); c.ellipse(-6, -22, 50, 22, 0, Math.PI, 0); c.lineTo(44, -2); c.lineTo(-56, -2); c.closePath(); c.fill();
    c.fillStyle = '#c9a874'; c.beginPath(); c.moveTo(40, -18); c.lineTo(62, -42); c.lineTo(66, -30); c.lineTo(58, -24); c.lineTo(68, -14); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,240,210,.5)'; c.beginPath(); c.ellipse(-16, -34, 24, 6, -.1, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(120,90,50,.45)'; c.lineWidth = 1.4; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(-40 + k * 8, -10); c.lineTo(-36 + k * 8, -2); c.stroke(); }
    c.fillStyle = '#2b2f38'; circ(c, -36, -24, 2.4); c.fill();
    c.fillStyle = '#9fd0ea'; for (const [x, y] of [[-30, -52], [-24, -62], [-36, -60]]) { circ(c, x, y, 2.4); c.fill(); }
    c.fillStyle = '#e07a50'; ell(c, 20, -4, 7, 4); c.fill(); c.strokeStyle = '#e07a50'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(14, -6); c.lineTo(10, -12); c.moveTo(26, -6); c.lineTo(30, -12); c.stroke();
    c.fillStyle = '#fff'; rr(c, -60, -14, 28, 12, 2); c.fill(); c.fillStyle = '#7a4a2a'; c.fillRect(-48, -2, 2, 6); c.fillStyle = '#3f8ee0'; c.font = `8px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('고래', -46, -8);
  },
  yachtDock(c) {
    // cầu tàu gỗ chạy ra biển, du thuyền neo bên phải
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-14, 8, 34, 96);
    c.fillStyle = '#b8845a'; c.fillRect(-18, 0, 34, 100); c.strokeStyle = 'rgba(90,60,40,.45)'; c.lineWidth = 1; for (let y = 6; y < 100; y += 8) { c.beginPath(); c.moveTo(-18, y); c.lineTo(16, y); c.stroke(); }
    c.fillStyle = '#7a5236'; for (const y of [20, 56, 92]) { c.fillRect(-22, y, 6, 12); c.fillRect(14, y, 6, 12); }
    const hy = 74;
    c.fillStyle = 'rgba(0,0,0,.2)'; ell(c, 74, hy + 10, 46, 6); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(26, hy - 10); c.lineTo(122, hy - 10); c.quadraticCurveTo(118, hy + 6, 104, hy + 8); c.lineTo(40, hy + 8); c.quadraticCurveTo(28, hy + 4, 26, hy - 10); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(32, hy - 2, 86, 3);
    c.fillStyle = '#e8eef5'; rr(c, 52, hy - 22, 44, 12, 4); c.fill(); c.fillStyle = '#5a7fa6'; c.fillRect(58, hy - 19, 30, 5);
    c.fillStyle = '#c9ced6'; c.fillRect(74, hy - 84, 2.6, 74); c.fillStyle = '#f4f6f8'; rr(c, 76, hy - 40, 34, 6, 3); c.fill();
    c.strokeStyle = 'rgba(220,225,235,.8)'; c.lineWidth = .8; c.beginPath(); c.moveTo(75, hy - 84); c.lineTo(28, hy - 10); c.moveTo(75, hy - 84); c.lineTo(120, hy - 10); c.stroke();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(76, hy - 84); c.lineTo(90, hy - 80); c.lineTo(76, hy - 76); c.closePath(); c.fill();
    c.strokeStyle = '#d9c7a2'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(16, 66); c.quadraticCurveTo(22, 72, 30, hy - 6); c.stroke();
  },
  picnicMat(c) {
    c.save(); c.translate(0, 20); c.scale(1, .5);
    c.fillStyle = '#ffffff'; rr(c, -42, -38, 84, 76, 4); c.fill();
    c.fillStyle = '#e5484d'; for (let i = -42; i < 42; i += 14) for (let j = -38; j < 38; j += 14) if (((i + 42) / 14 + (j + 38) / 14) % 2 === 0) c.fillRect(i, j, Math.min(14, 42 - i), Math.min(14, 38 - j));
    c.restore();
    c.fillStyle = '#ffd24a'; rr(c, 18, 10, 16, 12, 3); c.fill(); c.fillStyle = '#e09a2a'; c.fillRect(20, 14, 12, 2);
    for (const [x, col] of [[-24, '#3f8ee0'], [-16, '#2bb35a']]) { c.fillStyle = col; rr(c, x, 8, 6, 12, 2); c.fill(); c.fillStyle = '#c9ced6'; c.fillRect(x, 8, 6, 2); }
  }
});

// ốc mượn hồn: bò ngang trên cát, đứng yên thì ló mắt ra nhìn quanh
Object.assign(ART, {
  hermit(c, t, moving) {
    const k = moving ? Math.sin(t * 16) : 0, peek = moving ? 1 : (Math.sin(t * .9) > -.3 ? 1 : .2);
    c.fillStyle = 'rgba(90,60,30,.2)'; ell(c, 0, 1, 10, 3); c.fill();
    // chân và càng
    c.strokeStyle = '#e0603a'; c.lineWidth = 1.6; c.lineCap = 'round';
    if (peek > .5) for (const [x, d] of [[4, k], [7, -k], [10, k]]) { c.beginPath(); c.moveTo(x, -4); c.lineTo(x + 3, -1 + d); c.stroke(); }
    c.fillStyle = '#f07a4a'; if (peek > .5) { ell(c, 10, -6, 4.4, 3.2); c.fill(); ell(c, 13.5, -8.5, 2.6, 2); c.fill(); }
    // mắt trên cuống
    if (peek > .5) { c.strokeStyle = '#e0603a'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(8, -8); c.lineTo(8 + Math.sin(t * 3) * .6, -13); c.moveTo(10.5, -8); c.lineTo(11 + Math.sin(t * 3 + 1) * .6, -13); c.stroke(); c.fillStyle = '#1f1a16'; circ(c, 8 + Math.sin(t * 3) * .6, -13.6, 1.2); c.fill(); circ(c, 11 + Math.sin(t * 3 + 1) * .6, -13.6, 1.2); c.fill(); }
    // vỏ ốc xoắn
    c.fillStyle = '#f3c9a8'; c.beginPath(); c.moveTo(6, -2); c.quadraticCurveTo(6, -16, -4, -16); c.quadraticCurveTo(-13, -15, -12, -6); c.quadraticCurveTo(-11, -1, 6, -2); c.fill();
    c.strokeStyle = '#c98a6a'; c.lineWidth = 1.3; c.beginPath(); c.arc(-3, -9, 5, 0, Math.PI * 1.6); c.stroke(); c.beginPath(); c.arc(-3, -9, 2.2, 0, Math.PI * 1.5); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -5, -13, 3, 1.2); c.fill();
  }
});
