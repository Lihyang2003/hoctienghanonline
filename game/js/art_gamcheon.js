// Hình vẽ cho Vùng 18 (Làng văn hoá Gamcheon, Busan): chị Daeun hoạ sĩ đội mũ nồi cầm bảng màu, chị Jisu chủ quán cà phê đeo tạp dề cầm cốc, chị Yerin cầm phong thư, cô dâu Hana đội voan cầm bó hoa, bà Park trưởng thôn; bảo tàng mỹ thuật nhỏ, quán cà phê bậc thang, dãy nhà nhiều màu, đài ngắm cảnh Haneulmaru, quầy chả cá, bức tường chụp ảnh, tượng Hoàng tử bé và cáo, xưởng thủ công, cổng hoa cưới, hòm thư chậm, biển cá chỉ đường, xe bánh hotteok, mèo con
Object.assign(LOOK, {
  painterkim: { skin: '#f8d5bd', hair: '#3a2420', style: 'bob', top: '#5ad1c8', bot: '#3f6fb5', beret: '#e5484d', palette: true, apron: '#f2e6cf' },
  cafehan: { skin: '#f0c8ab', hair: '#231c1c', style: 'pony', top: '#fff2e0', bot: '#5a5048', apron: '#7a4a2a', cup: true },
  yerinfr: { skin: '#f9d8c2', hair: '#2b2128', style: 'long', top: '#c9b3ff', bot: '#3a3f4b', letter: true },
  bridehana: { skin: '#f8d5bd', hair: '#231c1c', style: 'bun', top: '#ffffff', bot: '#ffffff', dress: true, veil: true, bouquet: true },
  elderpark: { skin: '#f1cdb3', hair: '#d6d1cc', style: 'bun', top: '#ff9ac1', bot: '#5a5048', dress: true, glasses: true },
  gc1: { skin: '#f8d5bd', hair: '#3a2420', style: 'long', top: '#ffd24a', bot: '#3f6fb5', sunhat: '#f3e2c4', pack: '#ff7a8a' },
  gc2: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#3f8ee0', bot: '#3d4652', phone: true, cap: '#ff9f43' },
  gc3: { skin: '#f9d8c2', hair: '#2b2128', style: 'pig', top: '#ff9ac1', bot: '#5ad1c8', dress: true, kid: true }
});

// voan cưới và vòng hoa, bó hoa cưới, phong thư
const _chibiBase15 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  if (L.veil) {
    // vạt voan dài phía sau, vẽ trước để thân vẽ đè lên
    c.save(); if (dir === 'left') c.scale(-1, 1);
    c.fillStyle = 'rgba(255,255,255,.75)';
    const sw = Math.sin(t * 1.6) * 1.2;
    if (side) { c.beginPath(); c.moveTo(-6, hy - 8); c.quadraticCurveTo(-16 + sw, hy + 14, -14 + sw, by - 4); c.lineTo(-4, by - 6); c.quadraticCurveTo(-4, hy + 8, 2, hy - 8); c.closePath(); c.fill(); }
    else { c.beginPath(); c.moveTo(-12, hy - 4); c.quadraticCurveTo(-18 + sw, hy + 18, -15 + sw, by - 4); c.lineTo(15 - sw, by - 4); c.quadraticCurveTo(18 - sw, hy + 18, 12, hy - 4); c.closePath(); c.fill(); }
    c.restore();
  }
  _chibiBase15(c, L, dir, t, walk);
  if (!(L.veil || L.bouquet || L.letter)) return;
  c.save(); if (dir === 'left') c.scale(-1, 1);
  if (L.veil) {
    if (back) { c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.arc(0, hy - 2, 14.4, Math.PI, 0); c.lineTo(15, by - 8); c.lineTo(-15, by - 8); c.closePath(); c.fill(); }
    const cols = ['#ff9ac1', '#ffffff', '#ffd24a', '#ff9ac1', '#ffffff', '#c9b3ff', '#ff9ac1'];
    for (let k = 0; k < 7; k++) { const a = Math.PI * (1.12 + k * .126), x = Math.cos(a) * 13.4 + (side ? 2 : 0), y = hy - 1 + Math.sin(a) * 13.4; c.fillStyle = cols[k]; circ(c, x, y, 2.4); c.fill(); }
    c.fillStyle = '#7bc47f'; circ(c, side ? -9 : -12.6, hy - 6, 1.2); c.fill(); circ(c, side ? 13 : 12.6, hy - 6, 1.2); c.fill();
  }
  if (L.bouquet && !back) {
    const bx = side ? 8 : 0, byy = by - 18;
    c.strokeStyle = '#4f9a52'; c.lineWidth = 1.4; for (const dx of [-2, 0, 2]) { c.beginPath(); c.moveTo(bx + dx * .6, byy + 9); c.lineTo(bx + dx, byy + 1); c.stroke(); }
    c.fillStyle = '#ffffff'; rr(c, bx - 2.4, byy + 3, 4.8, 3, 1.2); c.fill();
    for (const [dx, dy, col] of [[-4, -1, '#ff9ac1'], [0, -3, '#ffffff'], [4, -1, '#ff5d8f'], [-2, 2, '#ffffff'], [2.6, 2, '#ffb3d1']]) { c.fillStyle = col; circ(c, bx + dx, byy + dy, 3); c.fill(); }
    c.fillStyle = '#7bc47f'; circ(c, bx - 6, byy + 2, 1.6); c.fill(); circ(c, bx + 6, byy + 2, 1.6); c.fill();
  }
  if (L.letter && !back) {
    c.save(); c.translate(side ? 8 : 10, by - 19); c.rotate(-.25);
    c.fillStyle = '#fffaf0'; rr(c, -6, -4, 12, 8, 1.2); c.fill(); c.strokeStyle = '#d9c7a2'; c.lineWidth = .9; c.beginPath(); c.moveTo(-6, -4); c.lineTo(0, 1); c.lineTo(6, -4); c.stroke();
    c.fillStyle = '#ff5d8f'; c.beginPath(); c.moveTo(0, 2.6); c.bezierCurveTo(-3, .4, -1.4, -1.8, 0, -.4); c.bezierCurveTo(1.4, -1.8, 3, .4, 0, 2.6); c.fill();
    c.restore();
  }
  c.restore();
};

// con cá vẽ trên tường và trên biển chỉ đường
function gcFish(c, x, y, s, col, dirv = 1) {
  c.save(); c.translate(x, y); c.scale(s * dirv, s);
  c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 10, 5.6, 0, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(-8, 0); c.lineTo(-16, -6); c.lineTo(-14, 0); c.lineTo(-16, 6); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(1, -2, 5, 1.6, 0, 0, TAU); c.fill();
  c.fillStyle = '#fff'; circ(c, 5.4, -1, 1.8); c.fill(); c.fillStyle = '#1f2a3a'; circ(c, 5.8, -1, .9); c.fill();
  c.restore();
}
// tượng chim trên mái nhà
function gcBird(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#6a7180'; c.fillRect(-1, -10, 2, 10);
  c.fillStyle = '#8a92a2'; c.beginPath(); c.ellipse(0, -14, 8, 4.6, -.2, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(6, -16); c.quadraticCurveTo(12, -20, 13, -16); c.lineTo(7, -13); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-6, -14); c.lineTo(-13, -18); c.lineTo(-11, -12); c.closePath(); c.fill();
  c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(13, -16.4); c.lineTo(16, -15.6); c.lineTo(13, -14.8); c.closePath(); c.fill();
  c.restore();
}
// tàu chở hàng chạy chậm ngoài cảng Gamcheon
function gcShip(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-70, 2, 30, 1.6); c.fillRect(-90, 5, 22, 1.4);
  c.fillStyle = '#c9402a'; c.beginPath(); c.moveTo(-46, -6); c.lineTo(46, -6); c.lineTo(38, 3); c.lineTo(-42, 3); c.closePath(); c.fill();
  c.fillStyle = '#2f3a55'; c.fillRect(-46, -10, 92, 4);
  const cols = ['#3f8ee0', '#ffd24a', '#2bb35a', '#ff9f43', '#e5484d', '#5ad1c8'];
  for (let k = 0; k < 6; k++) { c.fillStyle = cols[k]; c.fillRect(-30 + k * 10, -18, 9, 8); if (k % 2) { c.fillStyle = cols[(k + 2) % 6]; c.fillRect(-30 + k * 10, -26, 9, 8); } }
  c.fillStyle = '#f4f6f8'; c.fillRect(32, -26, 12, 16); c.fillStyle = '#9fd0ea'; c.fillRect(34, -24, 8, 3);
  c.restore();
}
// cánh hoa rơi quanh cổng hoa cưới
function gcPetals(c, x, y, t) {
  for (let k = 0; k < 10; k++) {
    const u = ((t * .25 + k / 10) % 1), px = x + Math.sin(k * 2.7) * 90 + Math.sin(t + k) * 10, py = y - 140 + u * 150;
    c.globalAlpha = u < .85 ? 1 : (1 - u) / .15;
    c.fillStyle = k % 3 ? '#ffb3d1' : '#ffffff'; c.save(); c.translate(px, py); c.rotate(t * 2 + k); ell(c, 0, 0, 3, 1.6); c.fill(); c.restore();
  }
  c.globalAlpha = 1;
}
// khăn của tượng Hoàng tử bé bay trong gió
function gcScarf(c, x, y, t) {
  const w = Math.sin(t * 2.2) * 3, w2 = Math.sin(t * 2.2 + 1) * 4;
  c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(x - 3, y); c.quadraticCurveTo(x + 10, y - 2 + w, x + 22, y - 6 + w2); c.lineTo(x + 20, y + 1 + w2); c.quadraticCurveTo(x + 10, y + 4 + w, x - 2, y + 4); c.closePath(); c.fill();
}

Object.assign(ICONS, {
  // ── Tranh tường và triển lãm ──
  mural(c) {
    shadow(c, 46);
    c.fillStyle = '#8fd3c7'; rr(c, 10, 24, 100, 76, 4); c.fill(); c.fillStyle = '#d4cfc4'; c.fillRect(10, 96, 100, 6);
    c.fillStyle = '#5ab0d8'; c.beginPath(); c.moveTo(10, 78); for (let x = 10; x <= 110; x += 10) c.quadraticCurveTo(x + 5, 72, x + 10, 78); c.lineTo(110, 98); c.lineTo(10, 98); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 88, 42, 10); c.fill();
    gcFish(c, 44, 54, 1.6, '#ff7a8a'); gcFish(c, 70, 66, 1.1, '#ffd24a'); gcFish(c, 30, 84, 1, '#ffffff');
  },
  painter(c) {
    shadow(c, 30);
    c.fillStyle = '#f8d5bd'; circ(c, 56, 46, 20); c.fill(); c.fillStyle = '#3a2420'; c.beginPath(); c.arc(56, 44, 21, Math.PI, 0); c.fill();
    c.fillStyle = '#e5484d'; ell(c, 52, 26, 22, 8); c.fill(); c.fillStyle = '#c9302a'; circ(c, 52, 18, 3); c.fill();
    c.fillStyle = '#1f1a16'; circ(c, 49, 50, 2); c.fill(); circ(c, 63, 50, 2); c.fill(); c.strokeStyle = '#c96a5a'; c.lineWidth = 2; c.beginPath(); c.arc(56, 56, 5, .2 * Math.PI, .8 * Math.PI); c.stroke();
    c.fillStyle = '#5ad1c8'; rr(c, 34, 68, 44, 32, 10); c.fill();
    c.fillStyle = '#d9a774'; ell(c, 88, 78, 18, 13); c.fill(); for (const [dx, dy, col] of [[-8, -4, '#e5484d'], [0, -7, '#ffd24a'], [8, -3, '#3f8ee0'], [6, 5, '#2bb35a']]) { c.fillStyle = col; circ(c, 88 + dx, 78 + dy, 3.4); c.fill(); }
  },
  artwork(c) {
    shadow(c, 36);
    c.fillStyle = '#b8845a'; rr(c, 22, 18, 76, 80, 4); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(30, 26, 60, 64);
    c.fillStyle = '#9fd0ea'; c.fillRect(30, 26, 60, 34); c.fillStyle = '#7bc47f'; c.beginPath(); c.moveTo(30, 70); c.lineTo(50, 50); c.lineTo(66, 64); c.lineTo(76, 56); c.lineTo(90, 68); c.lineTo(90, 90); c.lineTo(30, 90); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 76, 38, 7); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(54, 100, 12, 6);
  },
  exhibition(c) {
    shadow(c, 46);
    c.fillStyle = '#e8e4dc'; c.fillRect(8, 30, 104, 66); c.fillStyle = '#d4cfc4'; c.fillRect(8, 90, 104, 8);
    for (const [x, col] of [[16, '#ff9ac1'], [46, '#5ad1c8'], [76, '#ffd24a']]) { c.fillStyle = '#7a4a2a'; c.fillRect(x, 40, 26, 30); c.fillStyle = col; c.fillRect(x + 3, 43, 20, 24); }
    c.fillStyle = 'rgba(255,240,180,.6)'; for (const x of [29, 59, 89]) { c.beginPath(); c.moveTo(x - 3, 30); c.lineTo(x + 3, 30); c.lineTo(x + 12, 44); c.lineTo(x - 12, 44); c.closePath(); c.fill(); }
    c.fillStyle = '#2f3a55'; rr(c, 30, 14, 60, 16, 3); c.fill(); c.fillStyle = '#fff'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('전시회', 60, 22);
  },
  paints(c) {
    shadow(c, 40);
    const cols = ['#e5484d', '#ffd24a', '#3f8ee0', '#2bb35a'];
    for (let k = 0; k < 4; k++) { const x = 22 + k * 22; c.fillStyle = '#c9ced6'; rr(c, x, 40, 16, 50, 4); c.fill(); c.fillStyle = cols[k]; rr(c, x, 56, 16, 30, 3); c.fill(); c.fillStyle = '#5d6b7a'; c.fillRect(x + 3, 30, 10, 10); }
    c.fillStyle = '#3f8ee0'; ell(c, 84, 100, 16, 4); c.fill();
  },
  brush(c) {
    shadow(c, 30);
    c.save(); c.translate(60, 60); c.rotate(-.7);
    c.fillStyle = '#b8845a'; rr(c, -5, -6, 10, 52, 4); c.fill(); c.fillStyle = '#c9ced6'; c.fillRect(-6, -16, 12, 12);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(-6, -16); c.quadraticCurveTo(-7, -34, 0, -44); c.quadraticCurveTo(7, -34, 6, -16); c.closePath(); c.fill();
    c.restore();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(20, 96); c.quadraticCurveTo(40, 80, 60, 94); c.stroke();
  },
  appreciate(c) {
    shadow(c, 40);
    c.fillStyle = '#b8845a'; rr(c, 54, 16, 54, 46, 3); c.fill(); c.fillStyle = '#ff9ac1'; c.fillRect(60, 22, 42, 34); c.fillStyle = '#ffd24a'; circ(c, 81, 39, 9); c.fill();
    c.fillStyle = '#f8d5bd'; circ(c, 34, 56, 15); c.fill(); c.fillStyle = '#2b2128'; c.beginPath(); c.arc(34, 54, 16, Math.PI, 0); c.fill();
    c.fillStyle = '#ff7a8a'; rr(c, 18, 72, 32, 28, 8); c.fill();
    c.fillStyle = '#ff5d8f'; for (const [x, y] of [[54, 72], [62, 82]]) { c.beginPath(); c.moveTo(x, y + 4); c.bezierCurveTo(x - 6, y - 1, x - 2, y - 6, x, y - 2); c.bezierCurveTo(x + 2, y - 6, x + 6, y - 1, x, y + 4); c.fill(); }
  },
  visitor(c) {
    shadow(c, 42);
    for (const [x, col, h] of [[34, '#ffd24a', '#3a2420'], [62, '#3f8ee0', '#1f1a1d'], [88, '#ff9ac1', '#2b2128']]) {
      c.fillStyle = '#f8d5bd'; circ(c, x, 48, 12); c.fill(); c.fillStyle = h; c.beginPath(); c.arc(x, 46, 12.6, Math.PI, 0); c.fill();
      c.fillStyle = col; rr(c, x - 13, 62, 26, 36, 8); c.fill();
    }
    c.fillStyle = '#2f3a55'; rr(c, 52, 70, 20, 14, 3); c.fill(); c.fillStyle = '#9fd0ea'; circ(c, 62, 77, 4); c.fill();
  },
  sculpture(c) {
    shadow(c, 34);
    c.fillStyle = '#c9ced6'; c.fillRect(32, 76, 56, 22); c.fillStyle = '#9aa7b5'; c.fillRect(28, 72, 64, 6);
    c.fillStyle = '#8a92a2'; c.beginPath(); c.ellipse(60, 52, 16, 20, 0, 0, TAU); c.fill(); circ(c, 60, 26, 12); c.fill();
    c.fillStyle = '#a8b0bf'; ell(c, 55, 46, 5, 12); c.fill(); circ(c, 56, 22, 4); c.fill();
  },
  // ── Tính cách ──
  personality(c) {
    shadow(c, 40);
    for (const [x, col, face] of [[38, '#ffd24a', 1], [82, '#9fd0ea', -1]]) {
      c.fillStyle = col; circ(c, x, 56, 24); c.fill();
      c.fillStyle = '#1f1a16'; circ(c, x - 8, 50, 2.6); c.fill(); circ(c, x + 8, 50, 2.6); c.fill();
      c.strokeStyle = '#1f1a16'; c.lineWidth = 2.4; c.beginPath(); if (face > 0) c.arc(x, 60, 9, .15 * Math.PI, .85 * Math.PI); else c.arc(x, 72, 8, 1.2 * Math.PI, 1.8 * Math.PI); c.stroke();
    }
    c.fillStyle = '#ff5d8f'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.fillText('?', 60, 22);
  },
  careful(c) {
    shadow(c, 34);
    c.fillStyle = '#fff'; rr(c, 20, 20, 54, 74, 5); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 5; k++) c.fillRect(28, 32 + k * 12, 38 - (k % 2) * 8, 3);
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 6; circ(c, 76, 62, 18); c.stroke(); c.fillStyle = 'rgba(159,208,234,.5)'; circ(c, 76, 62, 15); c.fill();
    c.strokeStyle = '#7a4a2a'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(89, 75); c.lineTo(104, 92); c.stroke();
  },
  easygoing(c) {
    shadow(c, 34);
    c.fillStyle = '#ffd24a'; circ(c, 60, 54, 30); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(48, 50, 5, 1.1 * Math.PI, 1.9 * Math.PI); c.stroke(); c.beginPath(); c.arc(72, 50, 5, 1.1 * Math.PI, 1.9 * Math.PI); c.stroke();
    c.fillStyle = '#c9402a'; c.beginPath(); c.arc(60, 60, 14, 0, Math.PI); c.closePath(); c.fill();
    c.fillStyle = '#ff9ac1'; ell(c, 40, 62, 5, 3); c.fill(); ell(c, 80, 62, 5, 3); c.fill();
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 3; c.beginPath(); c.moveTo(92, 26); c.quadraticCurveTo(100, 20, 108, 26); c.stroke();
  },
  timid(c) {
    shadow(c, 30);
    c.fillStyle = '#c9b3ff'; c.beginPath(); c.arc(60, 60, 28, Math.PI, 0); c.lineTo(88, 96); c.lineTo(32, 96); c.closePath(); c.fill();
    c.fillStyle = '#f8d5bd'; circ(c, 60, 56, 18); c.fill();
    c.fillStyle = '#1f1a16'; circ(c, 53, 54, 2.2); c.fill(); circ(c, 67, 54, 2.2); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 2; c.beginPath(); c.moveTo(55, 64); c.quadraticCurveTo(60, 61, 65, 64); c.stroke();
    c.fillStyle = '#9fd0ea'; c.beginPath(); c.moveTo(80, 38); c.quadraticCurveTo(86, 46, 80, 50); c.quadraticCurveTo(74, 46, 80, 38); c.fill();
  },
  introvert(c) {
    shadow(c, 40);
    c.fillStyle = '#ffd88a'; c.beginPath(); c.moveTo(14, 54); c.lineTo(60, 22); c.lineTo(106, 54); c.closePath(); c.fill();
    c.fillStyle = '#f3e2c4'; c.fillRect(24, 52, 72, 46);
    c.fillStyle = '#9fd0ea'; c.fillRect(48, 62, 26, 22); c.fillStyle = '#f8d5bd'; circ(c, 61, 76, 6); c.fill(); c.fillStyle = '#2b2128'; c.beginPath(); c.arc(61, 75, 6.4, Math.PI, 0); c.fill();
    c.fillStyle = '#7a4a2a'; rr(c, 52, 84, 18, 6, 2); c.fill();
  },
  extrovert(c) {
    shadow(c, 40);
    c.fillStyle = '#ff9f43'; rr(c, 38, 60, 44, 38, 10); c.fill(); c.fillStyle = '#f8d5bd'; circ(c, 60, 44, 16); c.fill();
    c.strokeStyle = '#f8d5bd'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, 66); c.lineTo(20, 40); c.moveTo(80, 66); c.lineTo(100, 40); c.stroke();
    c.fillStyle = '#1f1a16'; circ(c, 54, 42, 2); c.fill(); circ(c, 66, 42, 2); c.fill(); c.fillStyle = '#c9402a'; c.beginPath(); c.arc(60, 49, 6, 0, Math.PI); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; for (const [x, y, a] of [[16, 26, -2.2], [104, 26, -.9], [60, 14, -1.57]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); c.stroke(); }
  },
  stubborn(c) {
    shadow(c, 34);
    c.fillStyle = '#9aa7b5'; c.beginPath(); c.moveTo(22, 96); c.lineTo(30, 54); c.lineTo(52, 40); c.lineTo(84, 46); c.lineTo(98, 70); c.lineTo(96, 96); c.closePath(); c.fill();
    c.fillStyle = '#b5bec9'; c.beginPath(); c.moveTo(34, 60); c.lineTo(52, 48); c.lineTo(70, 52); c.lineTo(50, 66); c.closePath(); c.fill();
    c.fillStyle = '#1f1a16'; c.fillRect(44, 70, 10, 3); c.fillRect(66, 70, 10, 3); c.fillRect(52, 84, 18, 3);
    c.strokeStyle = '#1f1a16'; c.lineWidth = 3; c.beginPath(); c.moveTo(42, 64); c.lineTo(54, 67); c.moveTo(78, 64); c.lineTo(66, 67); c.stroke();
  },
  honest(c) {
    shadow(c, 34);
    c.fillStyle = '#ff5d8f'; c.beginPath(); c.moveTo(60, 94); c.bezierCurveTo(14, 64, 26, 20, 60, 42); c.bezierCurveTo(94, 20, 106, 64, 60, 94); c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, 42, 44, 8, 5); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(46, 60); c.lineTo(56, 70); c.lineTo(76, 50); c.stroke();
  },
  earnest(c) {
    shadow(c, 36);
    c.fillStyle = '#3f8ee0'; rr(c, 20, 30, 80, 64, 6); c.fill(); c.fillStyle = '#fff'; c.fillRect(20, 30, 80, 14);
    c.fillStyle = '#e5484d'; c.fillRect(20, 30, 80, 4);
    for (let k = 0; k < 15; k++) { const x = 26 + (k % 5) * 15, y = 50 + Math.floor(k / 5) * 14; c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, y + 4); c.lineTo(x + 3, y + 7); c.lineTo(x + 8, y); c.stroke(); }
    c.fillStyle = '#ffd24a'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.fillText('★', 96, 30);
  },
  // ── Hiểu lầm và làm lành ──
  quarrel(c) {
    shadow(c, 40);
    for (const [x, col] of [[30, '#ff7a8a'], [90, '#3f8ee0']]) { c.fillStyle = col; rr(c, x - 14, 30, 28, 22, 8); c.fill(); }
    c.fillStyle = '#ff7a8a'; c.beginPath(); c.moveTo(26, 52); c.lineTo(22, 60); c.lineTo(34, 52); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(94, 52); c.lineTo(98, 60); c.lineTo(86, 52); c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!!', 30, 41); c.fillText('#@', 90, 41);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(60, 56); c.lineTo(68, 72); c.lineTo(62, 72); c.lineTo(66, 92); c.lineTo(52, 68); c.lineTo(58, 68); c.closePath(); c.fill();
  },
  relation(c) {
    shadow(c, 40);
    c.strokeStyle = '#ff5d8f'; c.lineWidth = 4; c.beginPath(); c.moveTo(40, 70); c.quadraticCurveTo(60, 50, 80, 70); c.stroke();
    for (const [x, col, h] of [[30, '#ffd24a', '#3a2420'], [90, '#5ad1c8', '#1f1a1d']]) { c.fillStyle = '#f8d5bd'; circ(c, x, 46, 13); c.fill(); c.fillStyle = h; c.beginPath(); c.arc(x, 44, 13.6, Math.PI, 0); c.fill(); c.fillStyle = col; rr(c, x - 14, 62, 28, 34, 8); c.fill(); }
    c.fillStyle = '#ff5d8f'; c.beginPath(); c.moveTo(60, 42); c.bezierCurveTo(50, 34, 54, 24, 60, 30); c.bezierCurveTo(66, 24, 70, 34, 60, 42); c.fill();
  },
  heartache(c) {
    shadow(c, 34);
    c.fillStyle = '#c9b3ff'; c.beginPath(); c.moveTo(60, 94); c.bezierCurveTo(14, 64, 26, 20, 60, 42); c.bezierCurveTo(94, 20, 106, 64, 60, 94); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(60, 42); c.lineTo(54, 56); c.lineTo(64, 66); c.lineTo(56, 80); c.stroke();
    c.fillStyle = '#9fd0ea'; for (const [x, y] of [[30, 84], [92, 86]]) { c.beginPath(); c.moveTo(x, y - 10); c.quadraticCurveTo(x + 6, y - 2, x, y + 2); c.quadraticCurveTo(x - 6, y - 2, x, y - 10); c.fill(); }
  },
  emotion(c) {
    shadow(c, 42);
    const faces = [['#ffd24a', 1], ['#9fd0ea', -1], ['#ff7a8a', 0]];
    faces.forEach(([col, m], k) => { const x = 26 + k * 34, y = 56 + (k === 1 ? -10 : 6); c.fillStyle = col; circ(c, x, y, 16); c.fill(); c.fillStyle = '#1f1a16'; circ(c, x - 5, y - 3, 1.8); c.fill(); circ(c, x + 5, y - 3, 1.8); c.fill(); c.strokeStyle = '#1f1a16'; c.lineWidth = 2; c.beginPath(); if (m > 0) c.arc(x, y + 2, 6, .15 * Math.PI, .85 * Math.PI); else if (m < 0) c.arc(x, y + 10, 5, 1.2 * Math.PI, 1.8 * Math.PI); else { c.moveTo(x - 5, y + 6); c.lineTo(x + 5, y + 6); } c.stroke(); });
  },
  misunderstand(c) {
    shadow(c, 40);
    c.fillStyle = '#fff'; rr(c, 10, 22, 50, 34, 10); c.fill(); c.beginPath(); c.moveTo(22, 56); c.lineTo(18, 68); c.lineTo(32, 56); c.fill();
    c.fillStyle = '#3f8ee0'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('A', 35, 40);
    c.fillStyle = '#ffe0e6'; rr(c, 60, 50, 50, 34, 10); c.fill(); c.beginPath(); c.moveTo(98, 84); c.lineTo(102, 96); c.lineTo(88, 84); c.fill();
    c.fillStyle = '#e5484d'; c.fillText('B?', 85, 68);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(48, 60); c.quadraticCurveTo(56, 76, 66, 70); c.stroke(); c.setLineDash([]);
  },
  pride(c) {
    shadow(c, 30);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(30, 50); c.lineTo(40, 26); c.lineTo(52, 42); c.lineTo(60, 20); c.lineTo(68, 42); c.lineTo(80, 26); c.lineTo(90, 50); c.closePath(); c.fill();
    c.fillStyle = '#e09a2a'; c.fillRect(30, 50, 60, 8);
    c.fillStyle = '#f8d5bd'; circ(c, 60, 76, 18); c.fill();
    c.strokeStyle = '#1f1a16'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(50, 72); c.lineTo(56, 72); c.moveTo(64, 72); c.lineTo(70, 72); c.stroke(); c.beginPath(); c.moveTo(54, 84); c.quadraticCurveTo(60, 86, 66, 82); c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 40, 38, 2.6); c.fill(); circ(c, 80, 38, 2.6); c.fill(); c.fillStyle = '#3f8ee0'; circ(c, 60, 32, 3); c.fill();
  },
  sincere(c) {
    shadow(c, 34);
    c.fillStyle = '#f8d5bd'; c.beginPath(); c.moveTo(20, 96); c.quadraticCurveTo(26, 70, 46, 66); c.lineTo(74, 66); c.quadraticCurveTo(94, 70, 100, 96); c.closePath(); c.fill();
    c.fillStyle = '#ff5d8f'; c.beginPath(); c.moveTo(60, 70); c.bezierCurveTo(36, 54, 42, 28, 60, 40); c.bezierCurveTo(78, 28, 84, 54, 60, 70); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, 50, 42, 5, 3); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; for (const a of [-2.4, -1.57, -.7]) { c.beginPath(); c.moveTo(60 + Math.cos(a) * 30, 46 + Math.sin(a) * 30); c.lineTo(60 + Math.cos(a) * 38, 46 + Math.sin(a) * 38); c.stroke(); }
  },
  forgive(c) {
    shadow(c, 34);
    c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(60, 100); c.bezierCurveTo(18, 70, 28, 26, 60, 46); c.bezierCurveTo(92, 26, 102, 70, 60, 100); c.fill();
    c.fillStyle = '#ff9ac1'; c.beginPath(); c.moveTo(60, 92); c.bezierCurveTo(26, 68, 34, 34, 60, 52); c.bezierCurveTo(86, 34, 94, 68, 60, 92); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.beginPath(); c.moveTo(48, 62); c.quadraticCurveTo(60, 74, 72, 62); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 28); c.quadraticCurveTo(48, 18, 40, 24); c.quadraticCurveTo(50, 26, 60, 34); c.quadraticCurveTo(70, 26, 80, 24); c.quadraticCurveTo(72, 18, 60, 28); c.fill();
  },
  makeup(c) {
    shadow(c, 40);
    c.fillStyle = '#ffd24a'; c.save(); c.translate(48, 62); c.rotate(-.3); rr(c, -28, -12, 40, 24, 12); c.fill(); c.restore();
    c.fillStyle = '#f8d5bd'; c.save(); c.translate(72, 62); c.rotate(.3); rr(c, -12, -12, 40, 24, 12); c.fill(); c.restore();
    c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = 2; for (const x of [56, 62, 68]) { c.beginPath(); c.moveTo(x, 54); c.lineTo(x, 70); c.stroke(); }
    c.fillStyle = '#ff5d8f'; c.beginPath(); c.moveTo(60, 42); c.bezierCurveTo(50, 32, 54, 20, 60, 28); c.bezierCurveTo(66, 20, 70, 32, 60, 42); c.fill();
  },
  // ── Đám cưới ──
  bride(c) {
    shadow(c, 34);
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(40, 30); c.quadraticCurveTo(24, 70, 28, 100); c.lineTo(92, 100); c.quadraticCurveTo(96, 70, 80, 30); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(48, 64); c.lineTo(72, 64); c.lineTo(88, 100); c.lineTo(32, 100); c.closePath(); c.fill(); c.strokeStyle = '#e1e6ec'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#f8d5bd'; circ(c, 60, 44, 15); c.fill(); c.fillStyle = '#231c1c'; c.beginPath(); c.arc(60, 42, 15.6, Math.PI, 0); c.fill(); circ(c, 60, 26, 7); c.fill();
    for (let k = 0; k < 5; k++) { c.fillStyle = k % 2 ? '#ffffff' : '#ff9ac1'; circ(c, 46 + k * 7, 30 - Math.sin(k / 4 * Math.PI) * 4, 3.4); c.fill(); }
    c.fillStyle = '#1f1a16'; circ(c, 55, 46, 1.8); c.fill(); circ(c, 65, 46, 1.8); c.fill();
  },
  groom(c) {
    shadow(c, 34);
    c.fillStyle = '#2f3a55'; c.beginPath(); c.moveTo(36, 66); c.lineTo(84, 66); c.lineTo(90, 100); c.lineTo(30, 100); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(52, 66); c.lineTo(68, 66); c.lineTo(60, 90); c.closePath(); c.fill();
    c.fillStyle = '#1f1a16'; c.beginPath(); c.moveTo(52, 68); c.lineTo(60, 72); c.lineTo(52, 76); c.closePath(); c.fill(); c.beginPath(); c.moveTo(68, 68); c.lineTo(60, 72); c.lineTo(68, 76); c.closePath(); c.fill();
    c.fillStyle = '#f0c8ab'; circ(c, 60, 46, 16); c.fill(); c.fillStyle = '#1f1a1d'; c.beginPath(); c.arc(60, 42, 16.6, Math.PI, 0); c.fill();
    c.fillStyle = '#1f1a16'; circ(c, 54, 48, 1.8); c.fill(); circ(c, 66, 48, 1.8); c.fill();
    c.fillStyle = '#ff9ac1'; circ(c, 76, 76, 4); c.fill();
  },
  weddinghall(c) {
    shadow(c, 46);
    c.fillStyle = '#fff8f0'; c.fillRect(16, 46, 88, 52); c.fillStyle = '#f3e2c4'; c.beginPath(); c.moveTo(10, 48); c.lineTo(60, 18); c.lineTo(110, 48); c.closePath(); c.fill();
    c.fillStyle = '#ff9ac1'; c.beginPath(); c.moveTo(60, 38); c.bezierCurveTo(52, 30, 55, 22, 60, 28); c.bezierCurveTo(65, 22, 68, 30, 60, 38); c.fill();
    c.fillStyle = '#c9b3ff'; c.beginPath(); c.arc(60, 98, 16, Math.PI, 0); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.fillRect(59, 82, 2, 16);
    c.fillStyle = '#9fd0ea'; for (const x of [24, 84]) { c.beginPath(); c.arc(x + 6, 66, 6, Math.PI, 0); c.lineTo(x + 12, 80); c.lineTo(x, 80); c.closePath(); c.fill(); }
  },
  invitation(c) {
    shadow(c, 40);
    c.fillStyle = '#ffe0e6'; c.save(); c.translate(60, 60); c.rotate(-.12); rr(c, -42, -30, 84, 60, 4); c.fill();
    c.fillStyle = '#fff8f0'; c.beginPath(); c.moveTo(-42, -30); c.lineTo(0, 4); c.lineTo(42, -30); c.closePath(); c.fill(); c.strokeStyle = '#f3b8c4'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 0, 4, 9); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(-5, 4, -3, -1, 0, 2); c.bezierCurveTo(3, -1, 5, 4, 0, 8); c.fill();
    c.restore();
  },
  guests(c) {
    shadow(c, 46);
    const ppl = [[20, '#ff9ac1'], [44, '#2f3a55'], [68, '#ffd24a'], [92, '#5ad1c8']];
    for (const [x, col] of ppl) { c.fillStyle = '#f8d5bd'; circ(c, x + 4, 48, 10); c.fill(); c.fillStyle = '#2b2128'; c.beginPath(); c.arc(x + 4, 46, 10.6, Math.PI, 0); c.fill(); c.fillStyle = col; rr(c, x - 7, 60, 22, 34, 7); c.fill(); }
    c.strokeStyle = '#ff5d8f'; c.lineWidth = 2; for (const x of [32, 80]) { c.beginPath(); c.moveTo(x, 22); c.lineTo(x, 32); c.stroke(); c.fillStyle = '#ffd24a'; circ(c, x, 20, 4); c.fill(); }
  },
  giftmoney(c) {
    shadow(c, 38);
    c.fillStyle = '#7bc47f'; c.save(); c.translate(52, 46); c.rotate(-.2); rr(c, -26, -12, 52, 24, 2); c.fill(); c.fillStyle = '#5a9a5e'; circ(c, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = '#ffffff'; rr(c, 22, 50, 76, 46, 3); c.fill(); c.strokeStyle = '#d9c7a2'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#1f1a16'; c.font = `16px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('祝 結婚', 60, 73);
  },
  bouquet(c) {
    shadow(c, 26);
    c.strokeStyle = '#4f9a52'; c.lineWidth = 3; for (const dx of [-8, -3, 2, 7]) { c.beginPath(); c.moveTo(60 + dx * .3, 100); c.lineTo(60 + dx, 60); c.stroke(); }
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(50, 74); c.lineTo(70, 74); c.lineTo(64, 90); c.lineTo(56, 90); c.closePath(); c.fill(); c.fillStyle = '#ff9ac1'; c.fillRect(52, 78, 16, 4);
    for (const [x, y, col] of [[44, 50, '#ff9ac1'], [60, 40, '#ffffff'], [76, 50, '#ff5d8f'], [52, 60, '#ffffff'], [68, 60, '#ffb3d1'], [60, 54, '#ff9ac1']]) { c.fillStyle = col; circ(c, x, y, 10); c.fill(); c.fillStyle = 'rgba(0,0,0,.08)'; circ(c, x + 2, y + 2, 4); c.fill(); }
    c.fillStyle = '#7bc47f'; ell(c, 34, 60, 6, 3); c.fill(); ell(c, 86, 60, 6, 3); c.fill();
  },
  pyebaek(c) {
    shadow(c, 46);
    c.fillStyle = '#c9402a'; rr(c, 8, 70, 104, 26, 4); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(8, 78, 104, 3);
    c.fillStyle = '#8a3a5a'; rr(c, 20, 26, 80, 40, 4); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.strokeRect(26, 32, 68, 28);
    c.fillStyle = '#ffd24a'; for (const x of [44, 60, 76]) { circ(c, x, 46, 5); c.fill(); }
    c.fillStyle = '#e5484d'; ell(c, 40, 64, 10, 4); c.fill(); c.fillStyle = '#7a4a2a'; ell(c, 80, 64, 10, 4); c.fill();
    c.fillStyle = '#ff9ac1'; for (const x of [32, 48]) { circ(c, x, 61, 3); c.fill(); } c.fillStyle = '#3a2420'; for (const x of [74, 86]) { circ(c, x, 61, 3); c.fill(); }
  },
  honeymoon(c) {
    shadow(c, 40);
    c.fillStyle = '#ff9f43'; rr(c, 22, 52, 56, 44, 8); c.fill(); c.fillStyle = '#c9702a'; c.fillRect(22, 70, 56, 4); c.strokeStyle = '#7a4a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(40, 52); c.lineTo(40, 42); c.lineTo(60, 42); c.lineTo(60, 52); c.stroke();
    c.fillStyle = '#ff5d8f'; c.beginPath(); c.moveTo(50, 90); c.bezierCurveTo(40, 82, 43, 74, 50, 79); c.bezierCurveTo(57, 74, 60, 82, 50, 90); c.fill();
    c.fillStyle = '#9fd0ea'; c.save(); c.translate(88, 32); c.rotate(-.4); c.beginPath(); c.moveTo(-18, 0); c.lineTo(16, -3); c.lineTo(20, 0); c.lineTo(16, 3); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0, 0); c.lineTo(-8, -12); c.lineTo(-4, 0); c.lineTo(-8, 12); c.closePath(); c.fill(); c.restore();
  }
});

Object.assign(ART, {
  artGallery(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 4, 4, 150, 12); c.fill();
    c.fillStyle = '#8fd3c7'; c.fillRect(-140, -120, 280, 120);
    c.fillStyle = '#ffd88a'; c.fillRect(-120, -164, 150, 44); c.fillStyle = '#e8e4dc'; c.fillRect(-144, -124, 288, 6); c.fillRect(-124, -168, 158, 5);
    c.fillStyle = '#9fd0ea'; for (const x of [-108, -72, -36]) { c.fillRect(x, -156, 24, 26); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x + 2, -154, 4, 22); c.fillStyle = '#9fd0ea'; }
    c.fillStyle = '#5ab0d8'; c.beginPath(); c.moveTo(-140, -24); for (let x = -140; x < 140; x += 20) c.quadraticCurveTo(x + 10, -34, x + 20, -24); c.lineTo(140, 0); c.lineTo(-140, 0); c.closePath(); c.fill();
    gcFish(c, -110, -70, 1.6, '#ff7a8a'); gcFish(c, -80, -50, 1.1, '#ffd24a'); gcFish(c, 96, -78, 1.4, '#ffffff', -1); gcFish(c, 118, -46, 1, '#ff9f43', -1);
    c.fillStyle = '#ffd24a'; circ(c, 70, -96, 10); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, -62, -112, 124, 22, 4); c.fill(); c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('작은 미술관', 0, -101);
    for (const [x, col] of [[-54, '#ff9ac1'], [36, '#c9b3ff']]) { c.fillStyle = '#7a4a2a'; c.fillRect(x, -80, 20, 24); c.fillStyle = col; c.fillRect(x + 3, -77, 14, 18); }
    c.fillStyle = '#7a4a2a'; c.fillRect(-20, -54, 40, 54); c.fillStyle = '#9fd0ea'; c.fillRect(-16, -50, 15, 30); c.fillRect(1, -50, 15, 30); c.fillStyle = '#ffd24a'; circ(c, 12, -18, 2); c.fill();
    gcBird(c, 10, -168, 1.2); gcBird(c, -100, -168, 1);
  },
  stairCafe(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 6, 4, 136, 12); c.fill();
    c.fillStyle = '#ff8a7a'; c.fillRect(-90, -140, 210, 140);
    c.fillStyle = '#e8e4dc'; c.fillRect(-94, -144, 218, 6);
    // bậc thang ngoài trời lên sân thượng
    for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#e8e0d2' : '#d9cfc0'; c.fillRect(-130 + i * 4.4, -i * 16 - 16, 40, 16); }
    c.fillStyle = '#b8a890'; c.beginPath(); c.moveTo(-130, 0); c.lineTo(-90, -144); c.lineTo(-90, 0); c.closePath(); c.globalAlpha = .25; c.fill(); c.globalAlpha = 1;
    // sân thượng: lan can, ô che, bàn ghế
    c.strokeStyle = '#f4f6f8'; c.lineWidth = 2; c.beginPath(); c.moveTo(-90, -164); c.lineTo(120, -164); c.stroke(); for (let x = -86; x <= 118; x += 12) { c.beginPath(); c.moveTo(x, -164); c.lineTo(x, -144); c.stroke(); }
    c.fillStyle = '#9aa7b5'; c.fillRect(39, -196, 2, 50);
    c.fillStyle = '#fff2a8'; c.beginPath(); c.moveTo(4, -192); c.quadraticCurveTo(40, -214, 76, -192); c.closePath(); c.fill(); c.fillStyle = '#5ad1c8'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(4 + k * 24, -192); c.quadraticCurveTo(16 + k * 24, -206 + (k === 1 ? -4 : 0), 16 + k * 24, -192); c.closePath(); c.fill(); }
    c.fillStyle = '#7a4a2a'; c.fillRect(28, -160, 24, 3); c.fillRect(38, -158, 3, 12);
    // cửa kính lớn và biển hiệu
    c.fillStyle = '#9fd0ea'; c.fillRect(-74, -108, 80, 60); c.fillRect(20, -108, 80, 60); c.strokeStyle = '#fff'; c.lineWidth = 2; for (const x of [-34, 60]) { c.beginPath(); c.moveTo(x, -108); c.lineTo(x, -48); c.stroke(); }
    c.fillStyle = '#7a4a2a'; rr(c, -56, -134, 140, 22, 5); c.fill(); c.fillStyle = '#fff8e8'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('계단 카페 ☕', 14, -123);
    c.fillStyle = '#7a4a2a'; c.fillRect(-14, -40, 40, 40); c.fillStyle = '#ffd88a'; c.fillRect(-10, -36, 15, 36); c.fillRect(7, -36, 15, 36);
    c.fillStyle = '#2bb35a'; for (const x of [-70, 90]) { c.fillStyle = '#c9702a'; rr(c, x - 9, -16, 18, 16, 3); c.fill(); c.fillStyle = '#4f9a52'; circ(c, x, -22, 10); c.fill(); }
  },
  colorHouses(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 4, 4, 150, 12); c.fill();
    const cols = ['#ff9ac1', '#ffd24a', '#8fd3c7', '#9fd0ea', '#c9b3ff', '#ff9f43', '#7bc47f', '#ff7a8a', '#f3e2c4', '#5ad1c8', '#ffb3d1', '#fff2a8'];
    const rows = [[-170, -110, 3, 64, 36], [-116, -56, 4, 60, 22], [-60, 0, 5, 58, 0]];
    let n = 0;
    for (const [y0, y1, cnt, w, off] of rows) {
      const tot = cnt * w, x0 = -tot / 2 + off - (cnt === 5 ? 0 : 10);
      for (let k = 0; k < cnt; k++) {
        const x = x0 + k * w, col = cols[n++ % cols.length];
        c.fillStyle = col; c.fillRect(x, y0, w - 4, y1 - y0);
        c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x + w - 10, y0, 6, y1 - y0);
        c.fillStyle = '#e8e4dc'; c.fillRect(x - 2, y0 - 4, w, 5);
        c.fillStyle = '#3f8ee0'; if (k % 2 === 0) { rr(c, x + 6, y0 - 14, 14, 10, 3); c.fill(); }
        c.fillStyle = '#2f3a55'; c.fillRect(x + 8, y0 + 14, 14, 14); c.fillStyle = '#9fd0ea'; c.fillRect(x + 9.5, y0 + 15.5, 11, 11);
        c.fillStyle = '#ffffff'; c.fillRect(x + 14.5, y0 + 15.5, 1, 11);
        if (y1 - y0 > 40) { c.fillStyle = '#7a4a2a'; c.fillRect(x + w - 26, y1 - 22, 12, 22); }
      }
    }
    // bậc thang nhỏ giữa các nhà và dây phơi đồ
    c.fillStyle = '#d9cfc0'; for (let i = 0; i < 6; i++) c.fillRect(132 - i * 3, -i * 18 - 10, 14, 6);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1; c.beginPath(); c.moveTo(-80, -88); c.quadraticCurveTo(-50, -80, -20, -88); c.stroke();
    for (const [x, col] of [[-70, '#ff5d8f'], [-56, '#fff'], [-40, '#3f8ee0'], [-28, '#ffd24a']]) { c.fillStyle = col; c.fillRect(x, -85, 7, 9); }
    gcBird(c, 30, -178, 1.1);
  },
  skyDeck(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 4, 4, 100, 11); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-90, -130, 180, 130); c.fillStyle = '#e1e6ec'; c.fillRect(-90, -130, 180, 8);
    c.fillStyle = '#3f8ee0'; c.fillRect(-90, -70, 180, 6);
    c.fillStyle = '#9fd0ea'; for (let k = 0; k < 5; k++) c.fillRect(-80 + k * 34, -116, 26, 38);
    c.strokeStyle = '#2f3a55'; c.lineWidth = 2; c.beginPath(); c.moveTo(-94, -152); c.lineTo(94, -152); c.stroke(); for (let x = -90; x <= 90; x += 10) { c.beginPath(); c.moveTo(x, -152); c.lineTo(x, -130); c.stroke(); }
    c.fillStyle = '#5d6b7a'; c.fillRect(-46, -168, 3, 22); c.fillStyle = '#2f3a55'; rr(c, -56, -178, 22, 12, 4); c.fill(); c.fillStyle = '#9fd0ea'; circ(c, -38, -172, 3); c.fill();
    c.fillStyle = '#9aa7b5'; c.fillRect(60, -200, 2, 50); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(62, -200); c.lineTo(86, -194); c.lineTo(62, -186); c.closePath(); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, -64, -62, 128, 22, 4); c.fill(); c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('하늘마루 전망대', 0, -51);
    c.fillStyle = '#5a7fa6'; c.fillRect(-22, -36, 44, 36); c.fillStyle = '#9fd0ea'; c.fillRect(-18, -32, 17, 32); c.fillRect(1, -32, 17, 32);
    gcBird(c, 20, -152, 1);
  },
  eomukStall(c) {
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 3, 74, 8); c.fill();
    c.fillStyle = '#f3e2c4'; c.fillRect(-66, -54, 132, 54); c.fillStyle = '#c9a77a'; c.fillRect(-66, -54, 132, 6);
    c.fillStyle = '#c9402a'; c.beginPath(); c.moveTo(-74, -96); c.lineTo(74, -96); c.lineTo(66, -76); c.lineTo(-66, -76); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (let x = -62; x < 66; x += 16) { c.beginPath(); c.moveTo(x, -76); c.lineTo(x + 8, -76); c.lineTo(x + 4, -68); c.closePath(); c.fill(); }
    c.fillStyle = '#9aa7b5'; c.fillRect(-64, -76, 3, 24); c.fillRect(61, -76, 3, 24);
    c.fillStyle = '#5d6b7a'; rr(c, -50, -64, 70, 14, 3); c.fill(); c.fillStyle = '#d99a4a'; c.fillRect(-46, -62, 62, 8);
    for (let k = 0; k < 7; k++) { const x = -42 + k * 9; c.strokeStyle = '#c9a77a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, -60); c.lineTo(x - 3, -82); c.stroke(); c.fillStyle = '#e8b56a'; for (let j = 0; j < 3; j++) { ell(c, x - 1.4 - j * .4, -66 - j * 5, 3.4, 2); c.fill(); } }
    c.fillStyle = 'rgba(255,255,255,.55)'; for (const [x, y, r] of [[-30, -88, 6], [-14, -96, 8], [2, -90, 6]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#2f3a55'; rr(c, 24, -66, 40, 16, 3); c.fill(); c.fillStyle = '#ffd24a'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1,000원', 44, -58);
    c.fillStyle = '#7a4a2a'; rr(c, -48, -118, 96, 22, 5); c.fill(); c.fillStyle = '#fff8e8'; c.font = `15px ${KFONT}`; c.fillText('부산 어묵', 0, -107);
  },
  muralWall(c) {
    c.fillStyle = 'rgba(0,0,0,.16)'; ell(c, 0, 3, 124, 8); c.fill();
    c.fillStyle = '#fff8f0'; c.fillRect(-120, -104, 240, 104); c.fillStyle = '#d4cfc4'; c.fillRect(-122, -108, 244, 6);
    const g = c.createLinearGradient(0, -100, 0, 0); g.addColorStop(0, '#9fd0ea'); g.addColorStop(1, '#ffe0e6'); c.fillStyle = g; c.fillRect(-116, -100, 232, 96);
    // đôi cánh để chụp ảnh
    for (const s of [-1, 1]) {
      c.save(); c.translate(0, -56); c.scale(s, 1);
      for (let k = 0; k < 5; k++) { c.fillStyle = ['#ffffff', '#ffd6e6', '#ffffff', '#e6dcff', '#ffffff'][k]; c.beginPath(); c.ellipse(16 + k * 9, -14 + k * 8, 30 - k * 3, 9, -.5 + k * .18, 0, TAU); c.fill(); }
      c.restore();
    }
    c.fillStyle = '#ffd24a'; circ(c, -90, -82, 9); c.fill();
    gcFish(c, -84, -22, 1.2, '#ff7a8a'); gcFish(c, 86, -26, 1.2, '#3f8ee0', -1);
    c.fillStyle = '#2f3a55'; rr(c, -34, -18, 68, 16, 3); c.fill(); c.fillStyle = '#fff'; c.font = `12px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('포토존', 0, -10);
  },
  princeStatue(c) {
    c.fillStyle = 'rgba(0,0,0,.16)'; ell(c, 0, 3, 70, 7); c.fill();
    c.fillStyle = '#c9b9a0'; c.fillRect(-66, -40, 132, 40); c.fillStyle = '#b5a58c'; c.fillRect(-68, -44, 136, 6);
    c.strokeStyle = 'rgba(120,100,80,.35)'; c.lineWidth = 1; for (let x = -60; x < 66; x += 22) { c.beginPath(); c.moveTo(x, -38); c.lineTo(x, 0); c.stroke(); } c.beginPath(); c.moveTo(-66, -20); c.lineTo(66, -20); c.stroke();
    // Hoàng tử bé ngồi trên tường quay lưng lại, nhìn ra làng
    c.fillStyle = '#3f7a5a'; rr(c, -24, -74, 26, 32, 8); c.fill(); c.fillStyle = '#2f5d45'; c.fillRect(-24, -50, 26, 4);
    c.fillStyle = '#f0c8ab'; circ(c, -11, -84, 11); c.fill(); c.fillStyle = '#f2c34a'; c.beginPath(); c.arc(-11, -84, 11.6, Math.PI * .9, Math.PI * 2.1); c.fill();
    for (let k = 0; k < 5; k++) { c.fillStyle = '#f2c34a'; c.beginPath(); c.moveTo(-20 + k * 4.4, -92); c.lineTo(-18 + k * 4.4, -100 + (k % 2) * 3); c.lineTo(-15 + k * 4.4, -92); c.closePath(); c.fill(); }
    c.fillStyle = '#2f5d45'; c.fillRect(-20, -46, 7, 8); c.fillRect(-7, -46, 7, 8);
    // cáo sa mạc
    c.fillStyle = '#e8963c'; ell(c, 26, -54, 12, 11); c.fill(); circ(c, 26, -70, 8); c.fill();
    c.beginPath(); c.moveTo(19, -73); c.lineTo(16, -88); c.lineTo(24, -76); c.closePath(); c.fill(); c.beginPath(); c.moveTo(33, -73); c.lineTo(36, -88); c.lineTo(28, -76); c.closePath(); c.fill();
    c.fillStyle = '#ffe0c0'; c.beginPath(); c.moveTo(19.6, -75); c.lineTo(18, -84); c.lineTo(22.6, -76); c.closePath(); c.fill(); c.beginPath(); c.moveTo(32.4, -75); c.lineTo(34, -84); c.lineTo(29.4, -76); c.closePath(); c.fill();
    c.fillStyle = '#e8963c'; c.beginPath(); c.moveTo(36, -50); c.quadraticCurveTo(54, -52, 52, -40); c.quadraticCurveTo(44, -44, 34, -44); c.closePath(); c.fill(); c.fillStyle = '#fff'; circ(c, 51, -42, 3); c.fill();
  },
  craftShop(c) {
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 3, 82, 8); c.fill();
    c.fillStyle = '#c9b3ff'; c.fillRect(-76, -86, 152, 86); c.fillStyle = '#e8e4dc'; c.fillRect(-80, -90, 160, 6);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(-82, -84); c.lineTo(82, -84); c.lineTo(74, -66); c.lineTo(-74, -66); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (let x = -70; x < 74; x += 16) { c.beginPath(); c.moveTo(x, -66); c.lineTo(x + 8, -66); c.lineTo(x + 4, -58); c.closePath(); c.fill(); }
    c.fillStyle = '#7a4a2a'; c.fillRect(-66, -30, 80, 4); c.fillRect(-66, -46, 80, 4);
    for (const [x, y, col, h] of [[-58, -46, '#ff9f43', 12], [-42, -46, '#5ad1c8', 9], [-24, -46, '#ffffff', 14], [-4, -46, '#e5484d', 10], [-56, -30, '#ffd24a', 10], [-36, -30, '#8fd3c7', 13], [-14, -30, '#ff9ac1', 9]]) { c.fillStyle = col; c.beginPath(); c.moveTo(x - 5, y); c.quadraticCurveTo(x - 7, y - h * .6, x - 3, y - h); c.lineTo(x + 3, y - h); c.quadraticCurveTo(x + 7, y - h * .6, x + 5, y); c.closePath(); c.fill(); }
    c.fillStyle = '#7a4a2a'; c.fillRect(28, -50, 34, 50); c.fillStyle = '#ffd88a'; c.fillRect(32, -46, 26, 22);
    c.fillStyle = '#2f3a55'; rr(c, -40, -114, 80, 22, 4); c.fill(); c.fillStyle = '#fff'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('공예 공방', 0, -103);
  },
  weddingArch(c) {
    c.fillStyle = 'rgba(0,0,0,.14)'; ell(c, 0, 3, 110, 9); c.fill();
    c.fillStyle = '#f4eee6'; c.beginPath(); c.moveTo(-14, 0); c.lineTo(14, 0); c.lineTo(10, -60); c.lineTo(-10, -60); c.closePath(); c.fill();
    c.fillStyle = '#ffb3d1'; for (let y = -10; y > -60; y -= 12) { circ(c, 0, y, 2.4); c.fill(); }
    // ghế trắng hai bên
    for (const s of [-1, 1]) for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) {
      const x = s * (28 + k * 22), y = -6 - r * 18;
      c.fillStyle = '#ffffff'; c.fillRect(x - 7, y - 16, 14, 3); c.fillRect(x - 7, y - 8, 14, 3); c.fillRect(x - 7, y - 16, 2, 16); c.fillRect(x + 5, y - 16, 2, 16);
      c.fillStyle = '#ffd6e6'; c.fillRect(x - 3, y - 14, 6, 2);
    }
    // cổng vòm hoa
    c.strokeStyle = '#f4f6f8'; c.lineWidth = 5; c.beginPath(); c.moveTo(-44, -30); c.lineTo(-44, -96); c.arc(0, -96, 44, Math.PI, 0); c.lineTo(44, -30); c.stroke();
    const fl = ['#ff9ac1', '#ffffff', '#ff5d8f', '#ffd6e6', '#ffffff', '#c9b3ff'];
    for (let k = 0; k <= 20; k++) { const a = Math.PI + k / 20 * Math.PI; c.fillStyle = '#7bc47f'; ell(c, Math.cos(a) * 44 - 4, -96 + Math.sin(a) * 44, 4, 2.4); c.fill(); c.fillStyle = fl[k % 6]; circ(c, Math.cos(a) * 44, -96 + Math.sin(a) * 44, 6); c.fill(); }
    for (let y = -90; y < -34; y += 10) for (const x of [-44, 44]) { c.fillStyle = fl[(y / 10 | 0) & 3]; circ(c, x + (y % 20 ? 3 : -3), y, 4.6); c.fill(); }
    c.fillStyle = '#fff'; rr(c, -22, -150, 44, 14, 4); c.fill(); c.fillStyle = '#e5484d'; c.font = `10px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Just Married', 0, -143);
  },
  slowMailbox(c) {
    c.fillStyle = 'rgba(0,0,0,.16)'; ell(c, 0, 3, 36, 6); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-4, -30, 8, 30);
    c.fillStyle = '#e5484d'; rr(c, -24, -90, 48, 62, 6); c.fill(); c.beginPath(); c.arc(0, -90, 24, Math.PI, 0); c.fill();
    c.fillStyle = '#b8302a'; c.fillRect(-24, -40, 48, 4);
    c.fillStyle = '#2b2f38'; rr(c, -14, -86, 28, 5, 2); c.fill();
    c.fillStyle = '#fff'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('느린', 0, -70); c.fillText('우체통', 0, -56);
    // ốc sên trên nóc hòm thư
    c.fillStyle = '#c9a77a'; ell(c, 6, -114, 12, 3.6); c.fill(); c.beginPath(); c.moveTo(16, -116); c.lineTo(20, -126); c.lineTo(18, -116); c.closePath(); c.fill();
    c.fillStyle = '#ff9f43'; circ(c, 2, -122, 8); c.fill(); c.strokeStyle = '#c9702a'; c.lineWidth = 1.6; c.beginPath(); c.arc(2, -122, 4.4, 0, Math.PI * 1.6); c.stroke();
    c.fillStyle = '#1f1a16'; circ(c, 20, -127, 1.3); c.fill();
  },
  fishSign(c) {
    c.fillStyle = 'rgba(0,0,0,.14)'; ell(c, 0, 2, 16, 4); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(-2.5, -60, 5, 60);
    gcFish(c, 6, -54, 1.6, '#3f8ee0'); gcFish(c, -4, -34, 1.2, '#ff7a8a', -1);
  },
  hotteokCart(c) {
    c.fillStyle = 'rgba(0,0,0,.16)'; ell(c, 0, 3, 52, 7); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, -30, -6, 7); c.fill(); circ(c, 30, -6, 7); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, -30, -6, 2.6); c.fill(); circ(c, 30, -6, 2.6); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(-46, -50, 92, 40); c.fillStyle = '#e09a2a'; c.fillRect(-46, -16, 92, 4);
    c.fillStyle = '#5d6b7a'; c.fillRect(-40, -56, 80, 6);
    for (const x of [-26, -6, 14, 32]) { c.fillStyle = '#c9702a'; ell(c, x, -58, 8, 3.4); c.fill(); c.fillStyle = '#e8a050'; ell(c, x - 1, -59, 5, 1.6); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.5)'; for (const [x, y, r] of [[-20, -70, 5], [0, -76, 7], [18, -70, 5]]) { circ(c, x, y, r); c.fill(); }
    c.fillStyle = '#c9402a'; rr(c, -38, -44, 76, 20, 4); c.fill(); c.fillStyle = '#fff8e8'; c.font = `13px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('씨앗호떡', 0, -34);
    c.fillStyle = '#9aa7b5'; c.fillRect(-44, -96, 3, 46); c.fillRect(41, -96, 3, 46); c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(-52, -96); c.lineTo(52, -96); c.lineTo(46, -86); c.lineTo(-46, -86); c.closePath(); c.fill();
  }
});

// mèo con: lon ton chạy, ngồi yên thì vẫy đuôi, ngó nghiêng
Object.assign(ART, {
  kitten(c, t, moving) {
    const k = moving ? Math.sin(t * 12) : 0;
    c.fillStyle = 'rgba(0,0,0,.16)'; ell(c, 0, 1, 11, 3); c.fill();
    if (moving) {
      c.fillStyle = '#f4f0ea'; for (const [x, d] of [[-6, k], [-2, -k], [4, k], [7, -k]]) { rr(c, x - 1.4, -5 - Math.abs(d), 2.8, 5.6, 1.2); c.fill(); }
      c.strokeStyle = '#e8963c'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-8, -9); c.quadraticCurveTo(-15, -12 + k * 2, -14, -19); c.stroke();
      c.fillStyle = '#f4f0ea'; ell(c, 0, -9, 9, 5); c.fill(); c.fillStyle = '#e8963c'; ell(c, -3, -11, 5, 3); c.fill();
      c.fillStyle = '#f4f0ea'; circ(c, 9, -13, 5.4); c.fill(); c.fillStyle = '#e8963c'; c.beginPath(); c.arc(9, -13, 5.6, Math.PI, Math.PI * 1.7); c.fill();
      c.beginPath(); c.moveTo(5, -16); c.lineTo(5.6, -21); c.lineTo(9, -17); c.closePath(); c.fill(); c.fillStyle = '#f4f0ea'; c.beginPath(); c.moveTo(10, -17); c.lineTo(13.4, -21); c.lineTo(13.6, -15.6); c.closePath(); c.fill();
      c.fillStyle = '#1f1a16'; circ(c, 11.4, -13.4, .9); c.fill(); c.fillStyle = '#ff9ac1'; circ(c, 14, -11.6, .8); c.fill();
    } else {
      const w = Math.sin(t * 2.6), look = Math.sin(t * .7) > .6 ? 1.4 : 0;
      c.strokeStyle = '#e8963c'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-4, -3); c.quadraticCurveTo(-12, -2, -12 + w * 2, -10 - Math.abs(w) * 2); c.stroke();
      c.fillStyle = '#f4f0ea'; ell(c, 0, -8, 7, 8); c.fill(); c.fillStyle = '#e8963c'; ell(c, -3, -11, 4, 4); c.fill(); c.fillStyle = '#2b2f38'; ell(c, 3, -6, 2.6, 2.4); c.fill();
      c.fillStyle = '#f4f0ea'; circ(c, look, -19, 6.4); c.fill(); c.fillStyle = '#e8963c'; c.beginPath(); c.arc(look, -19, 6.6, Math.PI, Math.PI * 1.6); c.fill();
      c.beginPath(); c.moveTo(-5 + look, -22); c.lineTo(-5 + look, -28); c.lineTo(-1 + look, -24); c.closePath(); c.fill(); c.fillStyle = '#f4f0ea'; c.beginPath(); c.moveTo(5 + look, -22); c.lineTo(5 + look, -28); c.lineTo(1 + look, -24); c.closePath(); c.fill();
      const bl = (t % 3.6) < .15;
      c.fillStyle = '#1f1a16'; if (bl) { c.fillRect(-3.4 + look, -19.4, 2.4, .9); c.fillRect(1 + look, -19.4, 2.4, .9); } else { circ(c, -2.2 + look, -19, 1); c.fill(); circ(c, 2.2 + look, -19, 1); c.fill(); }
      c.fillStyle = '#ff9ac1'; circ(c, look, -16.6, .9); c.fill();
      c.fillStyle = '#f4f0ea'; ell(c, -2.6, -1.4, 2.2, 1.6); c.fill(); ell(c, 2.6, -1.4, 2.2, 1.6); c.fill();
    }
  }
});
