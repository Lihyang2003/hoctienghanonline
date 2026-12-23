// Hình vẽ cho Vùng 17 (Thành phố khoa học Daejeon): tiến sĩ Noh cầm gậy phát sáng, chị Yoon kỹ sư cầm máy tính bảng, chị Yuri ôm bản đồ sao, anh Minjae áo blouse kính bảo hộ cầm ống nghiệm, giáo sư Seok; robot Ttokttoki; bảo tàng khoa học, viện nghiên cứu, nhà trải nghiệm robot, ga Daejeon, tiệm bánh, tháp Hanbit, đài phun nước theo nhạc, đài thiên văn, trạm xe đạp Tashu; rái cá
Object.assign(LOOK, {
  drnoh: { skin: '#f0c8ab', hair: '#cfc9c2', style: 'spiky', top: '#5a7fa6', bot: '#3d4652', vest: '#ff9f43', glasses: true, cane: true },
  engyoon: { skin: '#f8d5bd', hair: '#231c1c', style: 'pony', top: '#3d4652', bot: '#3d4652', lanyard: '#5ad1ff', tablet: true },
  astrosong: { skin: '#f9d8c2', hair: '#2b2128', style: 'long', top: '#2f3a55', bot: '#3a3f4b', starmap: true },
  labmin: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#ffffff', bot: '#5a6a8a', labcoat: true, labgoggles: true, tube: true },
  profseok: { skin: '#ecc3a3', hair: '#e8e4de', style: 'short', top: '#ffffff', bot: '#3d4652', labcoat: true, tie: '#3f8ee0', glasses: true },
  dj1: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#5ad1c8', bot: '#3a3f4b', pack: '#ff9f43' },
  dj2: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#ffd24a', bot: '#2f3a55', phone: true },
  dj3: { skin: '#f9d8c2', hair: '#2b2128', style: 'bob', top: '#ff9ac1', bot: '#3f6fb5', kid: true, pack: '#3f8ee0' }
});

// áo blouse dài, kính bảo hộ đeo trên trán, gậy phát sáng, máy tính bảng, bản đồ sao cuộn, ống nghiệm
const _chibiBase14 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  if (L.labcoat) {
    // vạt áo blouse phủ xuống quá hông (vẽ trước để thân vẽ đè lên)
    c.save(); if (dir === 'left') c.scale(-1, 1);
    c.fillStyle = '#f4f6f8';
    if (side) { c.beginPath(); c.moveTo(-8, by - 20); c.lineTo(6, by - 20); c.lineTo(7, by - 6); c.lineTo(-9, by - 6); c.closePath(); c.fill(); }
    else { c.beginPath(); c.moveTo(-9.5, by - 22); c.lineTo(9.5, by - 22); c.lineTo(11, by - 5); c.lineTo(-11, by - 5); c.closePath(); c.fill(); c.strokeStyle = 'rgba(150,160,175,.7)'; c.lineWidth = 1; if (!back) { c.beginPath(); c.moveTo(0, by - 20); c.lineTo(0, by - 5); c.stroke(); } }
    c.restore();
  }
  _chibiBase14(c, L, dir, t, walk);
  if (!(L.labcoat || L.labgoggles || L.cane || L.tablet || L.starmap || L.tube)) return;
  c.save(); if (dir === 'left') c.scale(-1, 1);
  if (L.labcoat && !back && !side) {
    c.strokeStyle = 'rgba(150,160,175,.9)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-4, by - 28); c.lineTo(-1, by - 20); c.moveTo(4, by - 28); c.lineTo(1, by - 20); c.stroke();
    c.fillStyle = '#3f8ee0'; c.fillRect(-7.5, by - 24, 3, 4); c.fillStyle = '#e5484d'; c.fillRect(-6.6, by - 26, 1, 3);
  }
  if (L.labgoggles) {
    const gy = hy - 9;
    c.fillStyle = '#5ad1c8'; c.globalAlpha = .85;
    if (side) { rr(c, 2, gy - 3, 12, 6, 3); c.fill(); }
    else if (!back) { rr(c, -11, gy - 3, 10, 6, 3); c.fill(); rr(c, 1, gy - 3, 10, 6, 3); c.fill(); }
    c.globalAlpha = 1; c.strokeStyle = '#2b2f38'; c.lineWidth = 1.4; c.beginPath(); c.arc(0, hy, 13.6, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    if (!back) { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(side ? 5 : -8, gy - 2, 3, 1.4); }
  }
  if (L.cane && !back) {
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(13, by - 16); c.lineTo(15, 0); c.stroke();
    c.beginPath(); c.arc(10.5, by - 16, 2.6, Math.PI, 0); c.stroke();
    const gl = .55 + Math.sin(t * 3) * .35; c.fillStyle = `rgba(255,214,90,${gl})`; circ(c, 15, -2, 3.4); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 15, -2, 1.6); c.fill();
  }
  if (L.tablet && !back) {
    c.save(); c.translate(side ? 6 : 9, by - 18); c.rotate(-.2);
    c.fillStyle = '#2b2f38'; rr(c, -5, -7, 11, 14, 2); c.fill(); c.fillStyle = '#5ad1ff'; rr(c, -4, -6, 9, 12, 1.4); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-2.5, -3, 6, 1.2); c.fillRect(-2.5, 0, 4, 1.2); c.fillStyle = '#ffd24a'; circ(c, 1, 3.6, 1.2); c.fill();
    c.restore();
  }
  if (L.starmap && !back) {
    c.save(); c.translate(-9, by - 18); c.rotate(.5);
    c.fillStyle = '#1f2a4a'; rr(c, -3, -10, 6, 20, 3); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 0, -5, .9); c.fill(); circ(c, -1, 1, .8); c.fill(); circ(c, 1, 6, .8); c.fill();
    c.fillStyle = '#c9ced6'; ell(c, 0, -10, 3, 1.4); c.fill();
    c.restore();
  }
  if (L.tube && !back) {
    c.save(); c.translate(11, by - 17); c.rotate(-.25);
    c.fillStyle = 'rgba(220,240,250,.85)'; rr(c, -1.8, -9, 3.6, 11, 1.8); c.fill();
    const k = (Math.sin(t * 2) + 1) / 2; c.fillStyle = `rgb(${90 + k * 40},${130 - k * 30},${230})`; rr(c, -1.8, -3, 3.6, 5, 1.8); c.fill();
    c.restore();
  }
  c.restore();
};

// robot hướng dẫn Ttokttoki: thân tròn, mặt màn hình chớp mắt, tay vẫy
function djRobot(c, x, y, t, s = 1, wave = true) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const hov = Math.sin(t * 2.4) * 1.5;
  c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 0, 11, 3.4); c.fill();
  c.fillStyle = '#c9ced6'; ell(c, 0, -3, 9, 3); c.fill();
  c.fillStyle = '#f4f6f8'; rr(c, -10, -26 + hov, 20, 22, 9); c.fill(); c.fillStyle = '#e1e6ec'; rr(c, -10, -12 + hov, 20, 8, 4); c.fill();
  c.fillStyle = '#5ad1ff'; circ(c, 0, -15 + hov, 3); c.fill();
  const wv = wave ? Math.sin(t * 5) * .5 : 0;
  c.strokeStyle = '#c9ced6'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-10, -20 + hov); c.lineTo(-15, -14 + hov); c.stroke();
  c.save(); c.translate(10, -21 + hov); c.rotate(-1 + wv); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -8); c.stroke(); c.restore();
  c.fillStyle = '#f4f6f8'; rr(c, -12, -44 + hov, 24, 18, 8); c.fill();
  c.fillStyle = '#1f2a3a'; rr(c, -9, -41 + hov, 18, 12, 5); c.fill();
  const blink = (t % 3.2) < .14;
  c.fillStyle = '#5ad1ff';
  if (blink) { c.fillRect(-6, -35 + hov, 4, 1.4); c.fillRect(2, -35 + hov, 4, 1.4); }
  else { circ(c, -4, -35 + hov, 2.2); c.fill(); circ(c, 4, -35 + hov, 2.2); c.fill(); }
  c.strokeStyle = '#5ad1ff'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, -33 + hov, 3, .2 * Math.PI, .8 * Math.PI); c.stroke();
  c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -44 + hov); c.lineTo(0, -49 + hov); c.stroke();
  c.fillStyle = (t % 1) < .5 ? '#ff5d8f' : '#ffd24a'; circ(c, 0, -50 + hov, 2); c.fill();
  c.restore();
}

// robot giao hàng chạy trên quảng trường
function djDelivery(c, x, y, t, dirv) {
  c.save(); c.translate(x, y); c.scale(dirv, 1);
  c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 1, 14, 3.4); c.fill();
  c.fillStyle = '#2b2f38'; for (const wx of [-9, 0, 9]) { circ(c, wx, -2, 3); c.fill(); }
  c.fillStyle = '#f4f6f8'; rr(c, -13, -20, 26, 17, 5); c.fill(); c.fillStyle = '#3f8ee0'; c.fillRect(-13, -10, 26, 3);
  c.fillStyle = '#1f2a3a'; rr(c, 5, -17, 7, 5, 2); c.fill(); c.fillStyle = '#5ad1ff'; circ(c, 8.5, -14.5, 1.3); c.fill();
  c.strokeStyle = '#9aa7b5'; c.lineWidth = 1; c.beginPath(); c.moveTo(-9, -20); c.lineTo(-9, -30); c.stroke();
  c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(-9, -30); c.lineTo(-2, -28); c.lineTo(-9, -26); c.closePath(); c.fill();
  c.restore();
}

// đài phun nước theo nhạc: các vòi nước lên xuống theo nhịp, đổi màu
function djFountain(c, x, y, t) {
  c.save(); c.translate(x, y);
  const cols = ['#9fe3ff', '#ffb3d1', '#fff2a8', '#c7b3ff'];
  const col = cols[Math.floor(t / 3) % 4];
  for (let k = 0; k < 9; k++) {
    const dx = (k - 4) * 22, ph = t * 3 + k * .7, h = 24 + (Math.sin(ph) * .5 + .5) * 46 * (1 - Math.abs(k - 4) / 7);
    const g = c.createLinearGradient(0, -h - 20, 0, -18); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, col);
    c.fillStyle = g; c.beginPath(); c.moveTo(dx - 6, -18); c.quadraticCurveTo(dx - 3.5, -h - 8, dx, -h - 20); c.quadraticCurveTo(dx + 3.5, -h - 8, dx + 6, -18); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(dx, -18, 9 + Math.sin(ph * 1.6) * 2, 3, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.8)'; for (let d = 0; d < 3; d++) { const a = ph * 2 + d * 2.1; circ(c, dx + Math.cos(a) * 5, -h - 18 + Math.abs(Math.sin(a)) * 8, 1.2); c.fill(); }
  }
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5;
  for (let k = 0; k < 3; k++) { const p = (t * .6 + k / 3) % 1; c.globalAlpha = 1 - p; c.beginPath(); c.ellipse(0, -16, 40 + p * 70, 6 + p * 9, 0, 0, 7); c.stroke(); }
  c.globalAlpha = 1;
  c.restore();
}

// tàu đệm từ chạy trên đường ray trên cao (ở nền xa)
function djMaglev(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (let k = 0; k < 2; k++) {
    const ox = k * -92;
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(ox - 44, 0); c.lineTo(ox + 30, 0); c.quadraticCurveTo(ox + 46, 0, ox + 46, -10); c.quadraticCurveTo(ox + 44, -24, ox + 26, -24); c.lineTo(ox - 44, -24); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(ox - 44, -8, 88, 4);
    c.fillStyle = '#2f3a55'; for (let w = 0; w < 5; w++) c.fillRect(ox - 38 + w * 14, -19, 10, 7);
    if (k === 0) { c.fillStyle = '#5ad1ff'; c.beginPath(); c.moveTo(ox + 30, -21); c.quadraticCurveTo(ox + 42, -20, ox + 43, -11); c.lineTo(ox + 30, -11); c.closePath(); c.fill(); }
  }
  c.restore();
}

function djStars(c, x0, y0, w, h, t, n = 14) {
  const r = rng(5);
  for (let i = 0; i < n; i++) { const x = x0 + r() * w, y = y0 + r() * h, tw = .4 + (Math.sin(t * 2 + i) * .5 + .5) * .6; c.fillStyle = `rgba(255,244,190,${tw})`; star(c, x, y, 3, 1.2, c.fillStyle); }
}

// ───── biểu tượng từ ─────
Object.assign(ICONS, {
  invent(c) {
    shadow(c, 34);
    c.fillStyle = '#9aa7b5'; for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; rr(c, 82 + Math.cos(a) * 15 - 4, 76 + Math.sin(a) * 15 - 4, 8, 8, 2); c.fill(); }
    circ(c, 82, 76, 14); c.fill(); c.fillStyle = '#e8eef3'; circ(c, 82, 76, 6); c.fill();
    c.fillStyle = 'rgba(255,214,90,.35)'; circ(c, 50, 44, 32); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 50, 44, 22); c.fill(); c.fillRect(41, 58, 18, 10);
    c.fillStyle = '#9aa7b5'; rr(c, 40, 68, 20, 12, 3); c.fill(); c.fillStyle = '#5d6b7a'; c.fillRect(40, 72, 20, 2); c.fillRect(40, 76, 20, 2);
    c.strokeStyle = '#e09a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(44, 58); c.lineTo(47, 44); c.lineTo(50, 52); c.lineTo(53, 44); c.lineTo(56, 58); c.stroke();
  },
  idea(c) {
    shadow(c, 26);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 4; c.lineCap = 'round'; for (let k = 0; k < 7; k++) { const a = Math.PI + k / 6 * Math.PI; c.beginPath(); c.moveTo(60 + Math.cos(a) * 34, 50 + Math.sin(a) * 34); c.lineTo(60 + Math.cos(a) * 44, 50 + Math.sin(a) * 44); c.stroke(); }
    c.fillStyle = '#fff2a8'; circ(c, 60, 50, 24); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 60, 50, 18); c.fill(); c.fillRect(50, 64, 20, 12);
    c.fillStyle = '#fff'; ell(c, 52, 42, 5, 8); c.fill();
    c.fillStyle = '#9aa7b5'; rr(c, 49, 76, 22, 14, 3); c.fill(); c.fillStyle = '#5d6b7a'; c.fillRect(49, 81, 22, 2); c.fillRect(49, 86, 22, 2);
  },
  gadget(c) {
    shadow(c, 38);
    c.fillStyle = '#3d4652'; rr(c, 24, 34, 72, 60, 12); c.fill(); c.fillStyle = '#5d6b7a'; rr(c, 24, 34, 72, 12, 8); c.fill();
    c.fillStyle = '#1f2a3a'; rr(c, 32, 50, 36, 24, 4); c.fill(); c.strokeStyle = '#5ad1c8'; c.lineWidth = 2; c.beginPath(); c.moveTo(34, 64); c.lineTo(42, 64); c.lineTo(46, 54); c.lineTo(52, 70); c.lineTo(56, 62); c.lineTo(66, 62); c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 82, 58, 7); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 82, 78, 5); c.fill(); c.fillStyle = '#2bb35a'; circ(c, 40, 84, 3); c.fill(); circ(c, 50, 84, 3); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(84, 34); c.lineTo(92, 16); c.stroke(); c.fillStyle = '#e5484d'; circ(c, 92, 15, 3); c.fill();
  },
  feature(c) {
    shadow(c, 36);
    c.fillStyle = '#fff'; rr(c, 22, 20, 60, 78, 6); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 2; c.stroke();
    for (let k = 0; k < 4; k++) { const y = 34 + k * 16; c.fillStyle = '#2bb35a'; rr(c, 30, y - 5, 10, 10, 2); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(32, y); c.lineTo(35, y + 3); c.lineTo(39, y - 3); c.stroke(); c.fillStyle = '#9aa7b5'; c.fillRect(46, y - 2, 28 - k * 3, 4); }
    c.fillStyle = '#3f8ee0'; for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; rr(c, 86 + Math.cos(a) * 13 - 4, 80 + Math.sin(a) * 13 - 4, 8, 8, 2); c.fill(); } circ(c, 86, 80, 12); c.fill(); c.fillStyle = '#fff'; circ(c, 86, 80, 5); c.fill();
  },
  principle(c) {
    shadow(c, 40);
    c.fillStyle = '#2f5d8a'; rr(c, 14, 20, 92, 76, 6); c.fill(); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1; for (let x = 22; x < 106; x += 12) { c.beginPath(); c.moveTo(x, 20); c.lineTo(x, 96); c.stroke(); } for (let y = 28; y < 96; y += 12) { c.beginPath(); c.moveTo(14, y); c.lineTo(106, y); c.stroke(); }
    c.strokeStyle = '#fff'; c.lineWidth = 2.4; circ(c, 40, 50, 14); c.stroke(); circ(c, 76, 66, 10); c.stroke();
    c.beginPath(); c.moveTo(54, 50); c.lineTo(70, 58); c.stroke(); c.beginPath(); c.moveTo(66, 54); c.lineTo(70, 58); c.lineTo(64, 60); c.stroke();
    c.beginPath(); c.moveTo(40, 64); c.lineTo(40, 84); c.lineTo(76, 84); c.lineTo(76, 76); c.stroke();
    c.fillStyle = '#ffd24a'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('A', 40, 50); c.fillText('B', 76, 66);
  },
  develop(c) {
    shadow(c, 40);
    c.fillStyle = '#3f6fb0'; rr(c, 16, 24, 78, 62, 4); c.fill(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1.6; c.strokeRect(28, 36, 30, 22); c.beginPath(); c.moveTo(28, 70); c.lineTo(80, 70); c.moveTo(66, 36); c.lineTo(66, 62); c.lineTo(84, 62); c.stroke(); circ(c, 74, 44, 6); c.stroke();
    c.save(); c.translate(76, 76); c.rotate(-.75);
    c.fillStyle = '#9aa7b5'; rr(c, -4, -6, 8, 40, 3); c.fill();
    c.beginPath(); c.arc(0, -10, 11, 0, TAU); c.fill(); c.fillStyle = '#3f6fb0'; c.fillRect(-4, -24, 8, 14);
    c.restore();
  },
  prototype(c) {
    shadow(c, 38);
    c.fillStyle = '#d9b98a'; c.beginPath(); c.moveTo(24, 50); c.lineTo(60, 34); c.lineTo(96, 50); c.lineTo(96, 88); c.lineTo(60, 102); c.lineTo(24, 88); c.closePath(); c.fill();
    c.fillStyle = '#c9a26a'; c.beginPath(); c.moveTo(60, 66); c.lineTo(96, 50); c.lineTo(96, 88); c.lineTo(60, 102); c.closePath(); c.fill();
    c.fillStyle = '#e8d3a8'; c.beginPath(); c.moveTo(24, 50); c.lineTo(60, 34); c.lineTo(96, 50); c.lineTo(60, 66); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,214,90,.9)'; c.save(); c.translate(42, 58); c.rotate(.42); c.fillRect(-16, -4, 32, 8); c.restore();
    c.fillStyle = '#2f3a55'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.fillText('v0.1', 78, 80);
    c.strokeStyle = '#2f3a55'; c.lineWidth = 1.6; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(30, 74); c.lineTo(54, 84); c.stroke(); c.setLineDash([]);
  },
  improve(c) {
    shadow(c, 38);
    c.fillStyle = '#e8eef3'; rr(c, 16, 24, 88, 70, 6); c.fill();
    for (const [x, h, col] of [[28, 20, '#c9ced6'], [48, 34, '#9fd0ea'], [68, 48, '#5aa0e0'], [88, 60, '#2bb35a']]) { c.fillStyle = col; rr(c, x - 7, 88 - h, 14, h, 2); c.fill(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(26, 62); c.lineTo(48, 50); c.lineTo(66, 42); c.lineTo(86, 22); c.stroke();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(92, 16); c.lineTo(78, 20); c.lineTo(88, 30); c.closePath(); c.fill();
  },
  patent(c) {
    shadow(c, 40);
    c.fillStyle = '#fff8e8'; rr(c, 16, 20, 88, 72, 4); c.fill(); c.strokeStyle = '#c9a74a'; c.lineWidth = 3; c.strokeRect(22, 26, 76, 60);
    c.fillStyle = '#2f3a55'; c.font = `bold 14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('특허증', 60, 40);
    c.fillStyle = '#9aa7b5'; c.fillRect(32, 52, 56, 3); c.fillRect(32, 60, 44, 3); c.fillRect(32, 68, 50, 3);
    c.fillStyle = '#e5484d'; circ(c, 84, 82, 13); c.fill(); c.fillStyle = '#ff7a7a'; star(c, 84, 82, 7, 3, '#ffd24a');
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(78, 92); c.lineTo(74, 106); c.lineTo(80, 102); c.lineTo(84, 108); c.lineTo(86, 94); c.closePath(); c.fill();
  },
  robot(c) {
    shadow(c, 30);
    c.save(); c.translate(60, 104); c.scale(1.9, 1.9); djRobot(c, 0, 0, .5, 1, false); c.restore();
  },
  machine(c) {
    shadow(c, 40);
    const gear = (x, y, r, n, col, a0) => { c.fillStyle = col; c.save(); c.translate(x, y); c.rotate(a0); for (let k = 0; k < n; k++) { c.rotate(TAU / n); rr(c, -r * .2, -r - 6, r * .4, 10, 2); c.fill(); } circ(c, 0, 0, r); c.fill(); c.fillStyle = '#e8eef3'; circ(c, 0, 0, r * .35); c.fill(); c.restore(); };
    gear(46, 62, 24, 10, '#5d6b7a', 0); gear(84, 44, 15, 8, '#ff9f43', .3); gear(86, 82, 12, 7, '#3f8ee0', .1);
  },
  operate(c) {
    shadow(c, 34);
    c.fillStyle = '#3d4652'; rr(c, 26, 26, 68, 68, 14); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 60, 60, 24); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; ell(c, 54, 50, 12, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(60, 62, 11, -Math.PI * .3, Math.PI * 1.3); c.stroke(); c.beginPath(); c.moveTo(60, 46); c.lineTo(60, 60); c.stroke();
  },
  voicerec(c) {
    shadow(c, 30);
    c.strokeStyle = '#5ad1ff'; c.lineWidth = 3.4; c.lineCap = 'round'; for (let k = 1; k <= 3; k++) { c.beginPath(); c.arc(60, 48, 16 + k * 10, -.5, .5); c.stroke(); c.beginPath(); c.arc(60, 48, 16 + k * 10, Math.PI - .5, Math.PI + .5); c.stroke(); }
    c.fillStyle = '#3d4652'; rr(c, 50, 22, 20, 40, 10); c.fill(); c.fillStyle = '#5d6b7a'; for (let y = 30; y < 56; y += 6) c.fillRect(53, y, 14, 2);
    c.strokeStyle = '#3d4652'; c.lineWidth = 3; c.beginPath(); c.arc(60, 50, 16, .1 * Math.PI, .9 * Math.PI); c.stroke(); c.beginPath(); c.moveTo(60, 66); c.lineTo(60, 80); c.moveTo(48, 82); c.lineTo(72, 82); c.stroke();
  },
  ai(c) {
    shadow(c, 36);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; for (let k = 0; k < 4; k++) { const x = 38 + k * 15; c.beginPath(); c.moveTo(x, 20); c.lineTo(x, 32); c.moveTo(x, 88); c.lineTo(x, 100); c.stroke(); const y = 38 + k * 15; c.beginPath(); c.moveTo(16, y); c.lineTo(28, y); c.moveTo(92, y); c.lineTo(104, y); c.stroke(); }
    c.fillStyle = '#2f3a55'; rr(c, 28, 32, 64, 56, 8); c.fill(); c.fillStyle = '#3f6fb0'; rr(c, 34, 38, 52, 44, 6); c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AI', 60, 61);
  },
  data(c) {
    shadow(c, 34);
    for (let k = 2; k >= 0; k--) { const y = 40 + k * 20; c.fillStyle = ['#3f8ee0', '#5aa0e0', '#9fd0ea'][k]; c.fillRect(30, y, 60, 18); ell(c, 60, y + 18, 30, 8); c.fill(); c.fillStyle = shade(['#3f8ee0', '#5aa0e0', '#9fd0ea'][k], .25); ell(c, 60, y, 30, 8); c.fill(); }
    c.fillStyle = '#fff'; c.font = 'bold 11px monospace'; c.textAlign = 'center'; c.fillText('0101', 60, 74); c.fillText('1100', 60, 94);
  },
  learnai(c) {
    shadow(c, 38);
    c.fillStyle = '#ff9ac1'; ell(c, 48, 50, 22, 24); c.fill(); ell(c, 72, 50, 22, 24); c.fill();
    c.strokeStyle = '#d9608f'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(60, 28); c.lineTo(60, 74); c.stroke(); c.beginPath(); c.moveTo(38, 44); c.quadraticCurveTo(46, 50, 40, 58); c.moveTo(82, 44); c.quadraticCurveTo(74, 50, 80, 58); c.stroke();
    c.fillStyle = '#5ad1ff'; for (const [x, y] of [[44, 36], [76, 36], [52, 62], [70, 62]]) { circ(c, x, y, 3); c.fill(); }
    c.fillStyle = '#3f6fb0'; c.beginPath(); c.moveTo(24, 84); c.lineTo(60, 92); c.lineTo(96, 84); c.lineTo(96, 100); c.lineTo(60, 106); c.lineTo(24, 100); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.fillRect(59, 92, 2, 14);
  },
  automate(c) {
    shadow(c, 40);
    c.fillStyle = '#5d6b7a'; c.fillRect(14, 92, 92, 8); c.fillStyle = '#2b2f38'; for (let x = 18; x < 106; x += 12) { circ(c, x, 96, 3); c.fill(); }
    c.fillStyle = '#d9b98a'; rr(c, 64, 76, 22, 16, 2); c.fill();
    c.fillStyle = '#ff9f43'; rr(c, 22, 78, 24, 14, 3); c.fill();
    c.strokeStyle = '#ff9f43'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, 78); c.lineTo(44, 40); c.lineTo(74, 48); c.stroke();
    c.fillStyle = '#3d4652'; circ(c, 44, 40, 7); c.fill(); circ(c, 34, 78, 6); c.fill();
    c.strokeStyle = '#3d4652'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(74, 48); c.lineTo(76, 64); c.moveTo(72, 64); c.lineTo(68, 72); c.moveTo(80, 64); c.lineTo(84, 72); c.moveTo(70, 64); c.lineTo(82, 64); c.stroke();
  },
  workplace(c) {
    shadow(c, 38);
    c.fillStyle = '#7a4a2a'; rr(c, 22, 42, 76, 52, 8); c.fill(); c.fillStyle = '#5a3a20'; rr(c, 22, 60, 76, 4, 1); c.fill();
    c.strokeStyle = '#5a3a20'; c.lineWidth = 5; c.beginPath(); c.moveTo(46, 42); c.lineTo(46, 32); c.lineTo(74, 32); c.lineTo(74, 42); c.stroke();
    c.fillStyle = '#ffd24a'; rr(c, 54, 56, 12, 12, 2); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, 92, 34, 14); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(85, 34); c.lineTo(90, 39); c.lineTo(99, 29); c.stroke();
  },
  cosmos(c) {
    c.fillStyle = '#1f2a4a'; rr(c, 10, 10, 100, 100, 14); c.fill();
    for (let k = 0; k < 2; k++) { c.strokeStyle = k ? 'rgba(255,154,193,.8)' : 'rgba(159,208,234,.85)'; c.lineWidth = 5; c.beginPath(); for (let a = 0; a < 9; a += .2) { const r = 4 + a * 4.4, an = a + k * Math.PI; c.lineTo(60 + Math.cos(an) * r, 60 + Math.sin(an) * r * .62); } c.stroke(); }
    c.fillStyle = '#fff8d0'; circ(c, 60, 60, 7); c.fill();
    const r = rng(9); for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(255,255,255,.9)'; circ(c, 14 + r() * 92, 14 + r() * 92, r() * 1.4 + .4); c.fill(); }
  },
  skywatch(c) {
    c.fillStyle = '#1f2a4a'; rr(c, 10, 10, 100, 100, 14); c.fill();
    star(c, 30, 30, 6, 2.4, '#fff2a8'); star(c, 54, 22, 4, 1.6, '#fff'); star(c, 88, 30, 5, 2, '#fff2a8'); star(c, 72, 44, 3, 1.2, '#fff');
    c.fillStyle = '#3d4652'; c.beginPath(); c.moveTo(10, 96); c.quadraticCurveTo(60, 70, 110, 96); c.lineTo(110, 110); c.lineTo(10, 110); c.closePath(); c.fill();
    c.save(); c.translate(54, 86); c.rotate(-.6); c.fillStyle = '#e8eef3'; rr(c, -6, -26, 12, 34, 4); c.fill(); c.fillStyle = '#9aa7b5'; rr(c, -8, -30, 16, 7, 2); c.fill(); c.restore();
    c.strokeStyle = '#e8eef3'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(54, 86); c.lineTo(44, 102); c.moveTo(54, 86); c.lineTo(64, 102); c.stroke();
    c.fillStyle = '#f3cbb0'; circ(c, 76, 82, 7); c.fill(); c.fillStyle = '#ff9f43'; rr(c, 69, 89, 14, 14, 5); c.fill();
  },
  scope(c) {
    shadow(c, 34);
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(58, 66); c.lineTo(38, 104); c.moveTo(58, 66); c.lineTo(78, 104); c.moveTo(58, 66); c.lineTo(58, 104); c.stroke();
    c.save(); c.translate(58, 58); c.rotate(-.55);
    c.fillStyle = '#f4f6f8'; rr(c, -40, -10, 72, 20, 8); c.fill(); c.fillStyle = '#3f6fb0'; rr(c, 22, -13, 18, 26, 5); c.fill(); c.fillStyle = '#5ad1ff'; ell(c, 40, 0, 3, 11); c.fill();
    c.fillStyle = '#9aa7b5'; rr(c, -46, -5, 8, 10, 2); c.fill(); c.fillStyle = '#3d4652'; c.fillRect(-10, -14, 6, 6);
    c.restore();
    star(c, 98, 18, 6, 2.4, '#ffd24a');
  },
  constellation(c) {
    c.fillStyle = '#1f2a4a'; rr(c, 10, 10, 100, 100, 14); c.fill();
    const pts = [[24, 80], [40, 60], [58, 66], [74, 44], [92, 36], [84, 76], [64, 90]];
    c.strokeStyle = 'rgba(159,208,234,.75)'; c.lineWidth = 1.6; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.beginPath(); c.moveTo(58, 66); c.lineTo(84, 76); c.stroke();
    for (const [x, y] of pts) star(c, x, y, 5, 2, '#fff2a8');
  },
  planet(c) {
    shadow(c, 36);
    c.fillStyle = '#e8a35a'; circ(c, 60, 58, 28); c.fill();
    c.save(); c.beginPath(); c.arc(60, 58, 28, 0, TAU); c.clip(); c.fillStyle = '#c97a3a'; for (const [y, h] of [[40, 6], [52, 5], [64, 7], [76, 4]]) c.fillRect(30, y, 60, h); c.fillStyle = '#d94a3a'; ell(c, 70, 66, 6, 4); c.fill(); c.restore();
    c.strokeStyle = '#f4e2b8'; c.lineWidth = 5; c.beginPath(); c.ellipse(60, 60, 48, 12, -.25, .1 * Math.PI, .9 * Math.PI); c.stroke();
    c.strokeStyle = 'rgba(244,226,184,.6)'; c.beginPath(); c.ellipse(60, 60, 48, 12, -.25, 1.05 * Math.PI, 1.95 * Math.PI); c.stroke();
  },
  satellite(c) {
    shadow(c, 32);
    c.save(); c.translate(60, 56); c.rotate(-.4);
    c.fillStyle = '#3f6fb0'; for (const x of [-48, 18]) { c.fillRect(x, -10, 30, 20); c.strokeStyle = '#9fd0ea'; c.lineWidth = 1; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x + k * 7.5, -10); c.lineTo(x + k * 7.5, 10); c.stroke(); } }
    c.fillStyle = '#9aa7b5'; c.fillRect(-18, -2, 36, 4);
    c.fillStyle = '#ffd24a'; rr(c, -12, -14, 24, 28, 4); c.fill(); c.fillStyle = '#e8eef3'; ell(c, 0, -22, 9, 4); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -14); c.lineTo(0, -22); c.stroke();
    c.restore();
    c.strokeStyle = '#5ad1ff'; c.lineWidth = 2.4; c.beginPath(); c.arc(30, 92, 10, -1.6, -.2); c.stroke(); c.beginPath(); c.arc(30, 92, 18, -1.6, -.2); c.stroke();
  },
  rocket(c) {
    shadow(c, 26);
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(52, 86); c.quadraticCurveTo(60, 110, 68, 86); c.closePath(); c.fill(); c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(55, 86); c.quadraticCurveTo(60, 102, 65, 86); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(46, 66); c.lineTo(34, 88); c.lineTo(48, 84); c.closePath(); c.fill(); c.beginPath(); c.moveTo(74, 66); c.lineTo(86, 88); c.lineTo(72, 84); c.closePath(); c.fill();
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(60, 14); c.quadraticCurveTo(78, 34, 74, 86); c.lineTo(46, 86); c.quadraticCurveTo(42, 34, 60, 14); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 14); c.quadraticCurveTo(70, 24, 72, 34); c.lineTo(48, 34); c.quadraticCurveTo(50, 24, 60, 14); c.closePath(); c.fill();
    c.fillStyle = '#3f6fb0'; circ(c, 60, 50, 7); c.fill(); c.fillStyle = '#9fd0ea'; circ(c, 60, 50, 4.4); c.fill();
  },
  spaceship(c) {
    shadow(c, 36);
    c.fillStyle = '#9fd0ea'; ell(c, 60, 50, 18, 16); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, 54, 44, 5, 6); c.fill();
    c.fillStyle = '#c9ced6'; ell(c, 60, 62, 46, 14); c.fill(); c.fillStyle = '#9aa7b5'; ell(c, 60, 66, 40, 8); c.fill();
    for (let k = 0; k < 5; k++) { c.fillStyle = ['#ffd24a', '#ff5d8f', '#5ad1c8', '#ffd24a', '#ff5d8f'][k]; circ(c, 30 + k * 15, 64, 3); c.fill(); }
    c.fillStyle = 'rgba(255,242,168,.45)'; c.beginPath(); c.moveTo(48, 72); c.lineTo(36, 104); c.lineTo(84, 104); c.lineTo(72, 72); c.closePath(); c.fill();
  },
  astronaut(c) {
    shadow(c, 34);
    c.fillStyle = '#e8eef3'; rr(c, 34, 66, 52, 38, 12); c.fill(); c.fillStyle = '#e5484d'; rr(c, 52, 76, 16, 10, 2); c.fill();
    c.fillStyle = '#f4f6f8'; circ(c, 60, 46, 30); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#2f3a55'; ell(c, 60, 48, 21, 17); c.fill(); c.fillStyle = 'rgba(159,208,234,.6)'; ell(c, 53, 42, 7, 5); c.fill();
    c.fillStyle = '#ffd24a'; ell(c, 67, 54, 5, 3); c.fill();
  },
  experiment(c) {
    shadow(c, 32);
    c.fillStyle = 'rgba(220,240,250,.9)'; c.beginPath(); c.moveTo(50, 22); c.lineTo(70, 22); c.lineTo(70, 46); c.lineTo(92, 96); c.quadraticCurveTo(94, 104, 86, 104); c.lineTo(34, 104); c.quadraticCurveTo(26, 104, 28, 96); c.lineTo(50, 46); c.closePath(); c.fill();
    c.fillStyle = '#5ad18a'; c.beginPath(); c.moveTo(40, 72); c.lineTo(80, 72); c.lineTo(92, 96); c.quadraticCurveTo(94, 104, 86, 104); c.lineTo(34, 104); c.quadraticCurveTo(26, 104, 28, 96); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)'; for (const [x, y, r] of [[50, 86, 4], [64, 94, 3], [70, 80, 2.4], [60, 58, 3], [56, 40, 2.4], [64, 28, 3.4]]) { circ(c, x, y, r); c.fill(); }
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; c.strokeRect(48, 18, 24, 4);
  },
  scientist(c) {
    c.save(); c.translate(60, 117); c.scale(2.05, 2.05); drawChibi(c, LOOK.labmin, 'down', .3); c.restore();
  },
  safetyglass(c) {
    shadow(c, 40);
    c.strokeStyle = '#2b2f38'; c.lineWidth = 5; c.beginPath(); c.moveTo(12, 56); c.quadraticCurveTo(60, 40, 108, 56); c.stroke();
    c.fillStyle = 'rgba(90,209,200,.75)'; rr(c, 18, 44, 40, 30, 12); c.fill(); rr(c, 62, 44, 40, 30, 12); c.fill();
    c.strokeStyle = '#3d4652'; c.lineWidth = 3; rr(c, 18, 44, 40, 30, 12); c.stroke(); rr(c, 62, 44, 40, 30, 12); c.stroke();
    c.fillStyle = '#3d4652'; c.fillRect(56, 52, 8, 8);
    c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(26, 50, 10, 3); c.fillRect(70, 50, 10, 3);
  },
  hypothesis(c) {
    shadow(c, 34);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(18, 18); c.lineTo(78, 18); c.quadraticCurveTo(86, 18, 86, 26); c.lineTo(86, 54); c.quadraticCurveTo(86, 62, 78, 62); c.lineTo(42, 62); c.lineTo(30, 74); c.lineTo(32, 62); c.lineTo(18, 62); c.quadraticCurveTo(10, 62, 10, 54); c.lineTo(10, 26); c.quadraticCurveTo(10, 18, 18, 18); c.closePath(); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#3f6fb0'; c.font = 'bold 30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 34, 41); c.fillStyle = '#2bb35a'; c.fillText('!', 62, 41);
    c.fillStyle = 'rgba(220,240,250,.9)'; c.beginPath(); c.moveTo(80, 64); c.lineTo(92, 64); c.lineTo(92, 78); c.lineTo(104, 102); c.lineTo(68, 102); c.lineTo(80, 78); c.closePath(); c.fill();
    c.fillStyle = '#b38cf0'; c.beginPath(); c.moveTo(75, 90); c.lineTo(97, 90); c.lineTo(104, 102); c.lineTo(68, 102); c.closePath(); c.fill();
  },
  measure(c) {
    shadow(c, 38);
    c.fillStyle = '#ffd24a'; rr(c, 14, 76, 92, 22, 3); c.fill(); c.fillStyle = '#2f3a55'; for (let k = 0; k <= 16; k++) c.fillRect(18 + k * 5.4, 76, 1.4, k % 4 ? 6 : 11);
    c.fillStyle = '#e8eef3'; rr(c, 52, 14, 16, 58, 8); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; rr(c, 52, 14, 16, 58, 8); c.stroke();
    c.fillStyle = '#e5484d'; c.fillRect(57.5, 32, 5, 34); circ(c, 60, 66, 9); c.fill();
    c.fillStyle = '#9aa7b5'; for (let y = 22; y < 60; y += 7) c.fillRect(68, y, 6, 1.6);
  },
  solution(c) {
    shadow(c, 34);
    c.fillStyle = 'rgba(220,240,250,.9)'; c.beginPath(); c.moveTo(32, 26); c.lineTo(88, 26); c.lineTo(84, 30); c.lineTo(84, 100); c.quadraticCurveTo(84, 106, 78, 106); c.lineTo(42, 106); c.quadraticCurveTo(36, 106, 36, 100); c.lineTo(36, 30); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(36, 58, 48, 42); ell(c, 60, 58, 24, 4); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(40, 62, 6, 34);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.6; for (let y = 40; y < 100; y += 12) { c.beginPath(); c.moveTo(70, y); c.lineTo(80, y); c.stroke(); }
    c.fillStyle = '#fff'; circ(c, 52, 76, 3); c.fill(); circ(c, 62, 88, 2); c.fill();
  },
  testtube(c) {
    shadow(c, 40);
    c.fillStyle = '#a8784e'; rr(c, 16, 70, 88, 10, 3); c.fill(); rr(c, 16, 96, 88, 8, 3); c.fill(); c.fillRect(20, 70, 6, 34); c.fillRect(94, 70, 6, 34);
    for (const [x, col, h] of [[36, '#ff5d8f', 30], [54, '#5ad18a', 22], [72, '#3f8ee0', 36], [88, '#ffd24a', 18]]) { c.fillStyle = 'rgba(220,240,250,.9)'; rr(c, x - 6, 30, 12, 70, 6); c.fill(); c.fillStyle = col; rr(c, x - 6, 100 - h, 12, h, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x - 4, 34, 2, 60); }
  },
  reaction(c) {
    c.fillStyle = 'rgba(255,214,90,.3)'; circ(c, 60, 50, 34); c.fill();
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(60 + Math.cos(a) * 26, 50 + Math.sin(a) * 26); c.lineTo(60 + Math.cos(a) * 36, 50 + Math.sin(a) * 36); c.stroke(); }
    c.fillStyle = 'rgba(220,240,250,.95)'; c.beginPath(); c.moveTo(52, 34); c.lineTo(68, 34); c.lineTo(68, 52); c.lineTo(86, 96); c.lineTo(34, 96); c.lineTo(52, 52); c.closePath(); c.fill();
    const g = c.createLinearGradient(40, 66, 80, 96); g.addColorStop(0, '#ff5d8f'); g.addColorStop(1, '#3f8ee0');
    c.fillStyle = g; c.beginPath(); c.moveTo(46, 68); c.lineTo(74, 68); c.lineTo(86, 96); c.lineTo(34, 96); c.closePath(); c.fill();
    c.fillStyle = '#fff'; star(c, 60, 20, 7, 3, '#fff'); star(c, 90, 30, 4, 1.6, '#fff'); star(c, 28, 34, 4, 1.6, '#fff');
  },
  failure(c) {
    shadow(c, 34);
    c.fillStyle = 'rgba(220,240,250,.9)'; c.beginPath(); c.moveTo(38, 44); c.lineTo(54, 30); c.lineTo(58, 46); c.lineTo(74, 34); c.lineTo(82, 52); c.lineTo(86, 96); c.lineTo(34, 96); c.closePath(); c.fill();
    c.fillStyle = '#9a8a6a'; c.beginPath(); c.moveTo(36, 80); c.lineTo(84, 80); c.lineTo(86, 96); c.lineTo(34, 96); c.closePath(); c.fill();
    c.fillStyle = 'rgba(90,90,90,.5)'; for (const [x, y, r] of [[48, 22, 8], [62, 14, 10], [76, 22, 7]]) { circ(c, x, y, r); c.fill(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(78, 70); c.lineTo(102, 94); c.moveTo(102, 70); c.lineTo(78, 94); c.stroke();
  }
});

// ───── công trình ─────
Object.assign(ART, {
  scienceMuseum(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 6, 4, 156, 13); c.fill();
    c.fillStyle = '#e8e4dc'; c.fillRect(-150, -96, 300, 96);
    c.fillStyle = '#d4cfc4'; c.fillRect(-150, -100, 300, 8);
    const g = c.createLinearGradient(-70, -190, 70, -100); g.addColorStop(0, '#f4f6f8'); g.addColorStop(1, '#b9c6d4');
    c.fillStyle = g; c.beginPath(); c.arc(0, -100, 74, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(120,140,160,.45)'; c.lineWidth = 1; for (let k = 1; k < 6; k++) { c.beginPath(); c.ellipse(0, -100, 74 * k / 6, 74, 0, Math.PI, 0); c.stroke(); } for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(-74 * Math.cos(k / 8 * Math.PI) , -100 - 74 * Math.sin(k / 8 * Math.PI)); c.lineTo(74 * Math.cos(k / 8 * Math.PI), -100 - 74 * Math.sin(k / 8 * Math.PI)); c.stroke(); }
    c.fillStyle = '#3f6fb0'; for (let k = 0; k < 9; k++) { const x = -136 + k * 34; if (Math.abs(x) < 40) continue; c.fillRect(x, -80, 22, 40); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + 2, -78, 4, 36); c.fillStyle = '#3f6fb0'; }
    c.fillStyle = '#2f3a55'; rr(c, -84, -32, 168, 24, 4); c.fill(); c.fillStyle = '#fff'; c.font = `16px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('국립중앙과학관', 0, -20);
    c.fillStyle = '#5a7fa6'; c.fillRect(-30, -8, 60, 8);
    for (const [x, col] of [[-110, '#ff5d8f'], [110, '#5ad1c8']]) { c.fillStyle = '#9aa7b5'; c.fillRect(x - 1, -150, 2, 52); c.fillStyle = col; c.beginPath(); c.moveTo(x + 1, -150); c.lineTo(x + 26, -144); c.lineTo(x + 1, -136); c.closePath(); c.fill(); }
  },
  researchLab(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 4, 4, 136, 12); c.fill();
    const g = c.createLinearGradient(-130, 0, 130, 0); g.addColorStop(0, '#7fa8c8'); g.addColorStop(.5, '#b9dcef'); g.addColorStop(1, '#6a94b6');
    c.fillStyle = g; c.fillRect(-130, -160, 260, 160);
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1; for (let x = -120; x < 130; x += 26) { c.beginPath(); c.moveTo(x, -160); c.lineTo(x, -36); c.stroke(); } for (let y = -150; y < -36; y += 20) { c.beginPath(); c.moveTo(-130, y); c.lineTo(130, y); c.stroke(); }
    c.fillStyle = '#e8eef3'; c.fillRect(-136, -166, 272, 8); c.fillRect(-136, -38, 272, 6);
    c.fillStyle = '#c9ced6'; c.fillRect(70, -186, 34, 20); c.fillStyle = '#9aa7b5'; c.fillRect(80, -200, 3, 14); c.save(); c.translate(60, -176); c.rotate(-.5); c.fillStyle = '#f4f6f8'; ell(c, 0, 0, 16, 7); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.4; c.stroke(); c.restore();
    c.fillStyle = '#2f3a55'; rr(c, -100, -32, 150, 22, 4); c.fill(); c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('대덕연구소 LAB', -25, -21);
    c.fillStyle = '#3d4652'; c.fillRect(60, -32, 54, 32); c.fillStyle = '#9fd0ea'; c.fillRect(64, -28, 22, 28); c.fillRect(88, -28, 22, 28);
  },
  robotHall(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 4, 4, 132, 12); c.fill();
    c.fillStyle = '#f4f6f8'; rr(c, -126, -130, 252, 130, 10); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(-126, -46, 252, 8); c.fillStyle = '#ffd24a'; c.fillRect(-126, -38, 252, 3);
    c.fillStyle = '#1f2a3a'; rr(c, -110, -118, 120, 64, 8); c.fill();
    c.fillStyle = '#5ad1ff'; circ(c, -70, -88, 9); c.fill(); circ(c, -30, -88, 9); c.fill(); c.strokeStyle = '#5ad1ff'; c.lineWidth = 3; c.beginPath(); c.arc(-50, -78, 12, .2 * Math.PI, .8 * Math.PI); c.stroke();
    c.fillStyle = '#2f3a55'; rr(c, 24, -118, 92, 30, 5); c.fill(); c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('로봇 체험관', 70, -103);
    c.fillStyle = '#9fd0ea'; for (let k = 0; k < 3; k++) c.fillRect(28 + k * 30, -80, 24, 28);
    c.fillStyle = '#5a7fa6'; c.fillRect(-40, -34, 80, 34); c.fillStyle = '#9fd0ea'; c.fillRect(-36, -30, 34, 30); c.fillRect(2, -30, 34, 30);
    c.fillStyle = '#c9ced6'; for (let k = 0; k < 6; k++) { circ(c, -100 + k * 40, -130, 6); c.fill(); }
  },
  ktxStation(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 2, 3, 92, 10); c.fill();
    c.fillStyle = '#c9ced6'; c.fillRect(-86, -74, 172, 74); c.fillStyle = '#9fd0ea'; c.fillRect(-80, -66, 160, 40);
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1; for (let x = -80; x < 80; x += 20) { c.beginPath(); c.moveTo(x, -66); c.lineTo(x, -26); c.stroke(); }
    c.fillStyle = '#e8eef3'; c.beginPath(); c.moveTo(-96, -72); c.quadraticCurveTo(0, -116, 96, -72); c.lineTo(96, -66); c.lineTo(-96, -66); c.closePath(); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, -56, -112, 112, 24, 5); c.fill(); c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('대전역 KTX', 0, -100);
    c.fillStyle = '#3d4652'; c.fillRect(-30, -26, 60, 26); c.fillStyle = '#9fd0ea'; c.fillRect(-26, -22, 24, 22); c.fillRect(2, -22, 24, 22);
    c.fillStyle = '#2f3a55'; rr(c, 54, -24, 30, 18, 3); c.fill(); c.fillStyle = '#ffd24a'; c.font = 'bold 10px sans-serif'; c.fillText('KTX', 69, -15);
  },
  breadShop(c) {
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 3, 70, 8); c.fill();
    c.fillStyle = '#f3e2c4'; c.fillRect(-64, -78, 128, 78);
    c.fillStyle = '#c9402a'; c.beginPath(); c.moveTo(-72, -78); c.lineTo(72, -78); c.lineTo(64, -60); c.lineTo(-64, -60); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (let x = -60; x < 64; x += 16) { c.beginPath(); c.moveTo(x, -60); c.lineTo(x + 8, -60); c.lineTo(x + 4, -52); c.closePath(); c.fill(); }
    c.fillStyle = '#7a4a2a'; rr(c, -52, -104, 104, 24, 5); c.fill(); c.fillStyle = '#fff8e8'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('빵집 BAKERY', 0, -92);
    c.fillStyle = '#9fd0ea'; c.fillRect(-56, -48, 64, 38); c.fillStyle = '#a8784e'; c.fillRect(-56, -16, 64, 6);
    for (const [x, y, w] of [[-46, -22, 12], [-30, -24, 14], [-12, -22, 12]]) { c.fillStyle = '#d99a4a'; ell(c, x, y, w / 2, 5); c.fill(); c.fillStyle = '#f3c27a'; ell(c, x - 1, y - 2, w / 3, 2); c.fill(); }
    c.fillStyle = '#7a4a2a'; c.fillRect(20, -48, 34, 48); c.fillStyle = '#ffd24a'; circ(c, 48, -24, 2); c.fill();
  },
  hanbitTower(c) {
    c.fillStyle = 'rgba(30,40,60,.22)'; ell(c, 0, 4, 66, 10); c.fill();
    c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(-60, 0); c.lineTo(-40, -30); c.lineTo(40, -30); c.lineTo(60, 0); c.closePath(); c.fill(); c.fillStyle = '#9aa7b5'; c.fillRect(-46, -36, 92, 8);
    const g = c.createLinearGradient(-18, 0, 18, 0); g.addColorStop(0, '#d9dee5'); g.addColorStop(.5, '#ffffff'); g.addColorStop(1, '#aab6c4');
    c.fillStyle = g; c.beginPath(); c.moveTo(-18, -34); c.lineTo(-9, -240); c.lineTo(9, -240); c.lineTo(18, -34); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(120,140,160,.4)'; c.lineWidth = 1; for (let y = -60; y > -236; y -= 18) { const w = 18 - (-34 - y) / 206 * 9; c.beginPath(); c.moveTo(-w, y); c.lineTo(w, y); c.stroke(); }
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(-10, -232); c.lineTo(10, -232); c.lineTo(16, -250); c.lineTo(-16, -250); c.closePath(); c.fill();
    const sg = c.createLinearGradient(-30, -300, 30, -250); sg.addColorStop(0, '#fff2a8'); sg.addColorStop(1, '#ffb35a');
    c.fillStyle = sg; c.beginPath(); c.moveTo(0, -300); c.quadraticCurveTo(26, -282, 22, -256); c.lineTo(-22, -256); c.quadraticCurveTo(-26, -282, 0, -300); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, -7, -278, 5, 12); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, -30, -26, 60, 18, 3); c.fill(); c.fillStyle = '#fff'; c.font = `13px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('한빛탑', 0, -17);
  },
  fountainPool(c) {
    c.fillStyle = '#9aa7b5'; ell(c, 0, -2, 118, 26); c.fill();
    c.fillStyle = '#5ab0d8'; ell(c, 0, -4, 110, 21); c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; c.fillRect(Math.cos(a) * 80 - 5, -4 + Math.sin(a) * 14, 10, 1.4); }
    c.fillStyle = '#c9ced6'; for (let k = 0; k < 9; k++) { circ(c, (k - 4) * 22, -10, 3); c.fill(); }
  },
  observatory(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 4, 4, 92, 11); c.fill();
    c.fillStyle = '#e8e4dc'; c.fillRect(-84, -86, 168, 86); c.fillStyle = '#d4cfc4'; c.fillRect(-88, -90, 176, 8);
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.arc(0, -90, 58, Math.PI, 0); c.closePath(); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#1f2a4a'; c.beginPath(); c.moveTo(-9, -147); c.lineTo(9, -147); c.lineTo(14, -90); c.lineTo(-14, -90); c.closePath(); c.fill();
    c.save(); c.translate(0, -112); c.rotate(-.7); c.fillStyle = '#c9ced6'; rr(c, -5, -26, 10, 30, 3); c.fill(); c.fillStyle = '#5ad1ff'; ell(c, 0, -26, 4.6, 2); c.fill(); c.restore();
    c.fillStyle = '#2f3a55'; rr(c, -62, -60, 124, 22, 4); c.fill(); c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('시민천문대', 0, -49);
    c.fillStyle = '#5a4a6a'; c.fillRect(-20, -32, 40, 32); c.fillStyle = '#ffd88a'; c.fillRect(-16, -28, 15, 28); c.fillRect(1, -28, 15, 28);
    c.fillStyle = '#9fd0ea'; c.fillRect(-72, -30, 34, 20); c.fillRect(38, -30, 34, 20);
  },
  bikeRack(c) {
    c.fillStyle = 'rgba(0,0,0,.14)'; ell(c, 0, 2, 60, 6); c.fill();
    c.fillStyle = '#9aa7b5'; c.fillRect(-58, -6, 116, 4);
    for (let k = 0; k < 3; k++) {
      const x = -38 + k * 38;
      c.strokeStyle = '#2b2f38'; c.lineWidth = 2.2; circ(c, x - 11, -11, 9); c.stroke(); circ(c, x + 11, -11, 9); c.stroke();
      c.strokeStyle = '#2bb35a'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x - 11, -11); c.lineTo(x - 2, -26); c.lineTo(x + 8, -26); c.lineTo(x + 11, -11); c.moveTo(x - 2, -26); c.lineTo(x, -11); c.lineTo(x + 8, -26); c.stroke();
      c.fillStyle = '#2b2f38'; rr(c, x - 6, -30, 8, 3, 1.4); c.fill(); c.strokeStyle = '#2b2f38'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 8, -26); c.lineTo(x + 6, -32); c.lineTo(x + 11, -32); c.stroke();
      c.fillStyle = '#ffd24a'; rr(c, x + 7, -24, 7, 5, 1); c.fill();
    }
    c.fillStyle = '#2bb35a'; rr(c, -22, -52, 44, 16, 3); c.fill(); c.fillStyle = '#fff'; c.font = `12px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('타슈', 0, -44);
    c.fillStyle = '#9aa7b5'; c.fillRect(-1.5, -36, 3, 30);
  }
});

// rái cá: bò lạch bạch, đứng yên thì đứng thẳng lên ngó nghiêng, rửa mặt
Object.assign(ART, {
  otter(c, t, moving) {
    const k = moving ? Math.sin(t * 9) : 0;
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 1, 15, 4); c.fill();
    if (moving) {
      c.fillStyle = '#6a4a32'; c.beginPath(); c.moveTo(-14, -6); c.quadraticCurveTo(-26, -4 + k * 2, -28, -2); c.quadraticCurveTo(-22, -1, -13, -2); c.closePath(); c.fill();
      for (const [x, d] of [[-9, k], [-3, -k], [5, k], [10, -k]]) { rr(c, x - 1.6, -5 + Math.abs(d) * -1, 3.4, 6, 1.4); c.fill(); }
      c.fillStyle = '#8a6244'; ell(c, -1, -9, 15, 7); c.fill(); c.fillStyle = '#c9a37a'; ell(c, 2, -6, 10, 3); c.fill();
      c.fillStyle = '#8a6244'; circ(c, 13, -12, 6.6); c.fill(); c.fillStyle = '#d9b892'; ell(c, 16, -10, 4.4, 3.2); c.fill();
      c.fillStyle = '#1f1a16'; circ(c, 14, -14, 1.1); c.fill(); circ(c, 19.6, -11, 1.3); c.fill();
      c.fillStyle = '#6a4a32'; circ(c, 9, -17, 1.8); c.fill();
    } else {
      const w = Math.sin(t * 3);
      c.fillStyle = '#6a4a32'; c.beginPath(); c.moveTo(-4, -2); c.quadraticCurveTo(-16, 0, -20, -4); c.quadraticCurveTo(-14, -6, -4, -6); c.closePath(); c.fill();
      c.fillStyle = '#8a6244'; ell(c, 0, -12, 8, 12); c.fill(); c.fillStyle = '#c9a37a'; ell(c, 1, -10, 5, 8); c.fill();
      c.fillStyle = '#8a6244'; circ(c, 0, -26, 7); c.fill(); c.fillStyle = '#d9b892'; ell(c, 1.5, -23.6, 4.4, 3.2); c.fill();
      c.fillStyle = '#1f1a16'; circ(c, -2.4, -27.4, 1.1); c.fill(); circ(c, 3.6, -27.4, 1.1); c.fill(); circ(c, 1.5, -24.6, 1.2); c.fill();
      c.fillStyle = '#6a4a32'; circ(c, -5.4, -31, 1.8); c.fill(); circ(c, 5.4, -31, 1.8); c.fill();
      c.fillStyle = '#7a5638'; ell(c, -3, -18 + w * 1.6, 2.2, 3.4); c.fill(); ell(c, 4, -18 - w * 1.6, 2.2, 3.4); c.fill();
    }
  }
});
