// Hình vẽ cho Vùng 28 (thành phố công nghiệp Ulsan cuối hè): chị Mina nhà nghiên cứu kinh tế cầm tập hồ sơ, chú Dongsu quản lý an toàn đội mũ bảo hộ mặc áo phản quang,
// anh Jihoon kỹ sư ô tô tương lai mặc áo blouse cầm máy tính bảng, cô Eunsuk thuyết minh sinh thái đội mũ rộng vành đeo ống nhòm, ông Manseok thuyền trưởng tàu ngắm cá voi;
// viện kinh tế có bảng điện tử biểu đồ, cổng xưởng đóng tàu với cần cẩu khổng lồ và khối thân tàu, viện ô tô tương lai, trạm nạp hydro, bảo tàng cá voi, chồng container,
// vách đá khắc hình Bangudae, đài phun nước đuôi cá voi, lầu Taehwaru, rừng tre, cá hồi nhảy trên sông, cò trắng
Object.assign(LOOK, {
  ecojoo: { skin: '#f8d5bd', hair: '#2b2020', style: 'bob', top: '#3a4250', bot: '#3a4250', glasses: true, folder: '#3f8ee0', lanyard: '#3f8ee0' },
  safetykwak: { skin: '#e2b08c', hair: '#2b2020', style: 'short', top: '#3f6fb0', bot: '#2b3a55', hardhat: '#ffffff', vest: '#ff7a1a', hivis: true, clipboard: true },
  engineerseol: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#ffffff', bot: '#3a4250', labcoat: true, tablet: true, glasses: true },
  riverbong: { skin: '#e8b996', hair: '#3a2420', style: 'bun', top: '#2bb35a', bot: '#5a4a3a', sunhat: '#e8d8a0', bino: true, nametag: true },
  whalego: { skin: '#d9a27a', hair: '#dcd6ce', style: 'short', top: '#2f4a73', bot: '#2b2f36', captHat: true, mustache: true },
  ulc1: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#ffffff', bot: '#3a4250', folder: '#e5484d' },
  ulc2: { skin: '#e2b08c', hair: '#231c1c', style: 'short', top: '#3f6fb0', bot: '#2b3a55', hardhat: '#ffd24a', vest: '#ff7a1a', hivis: true },
  ulc3: { skin: '#f9d8c2', hair: '#4a2e24', style: 'pony', top: '#ff9ac1', bot: '#f4efe4', pack: '#3f8ee0' },
  ulc4: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#8a9aa8', bot: '#3a4250', hardhat: '#ffffff', vest: '#c8f06a', hivis: true },
  ulc5: { skin: '#e2b08c', hair: '#dcd6ce', style: 'bald', top: '#c9b48a', bot: '#5a4a3a', cap: '#2f6b4f' },
  ulc6: { skin: '#f6d3bb', hair: '#2b2020', style: 'curly', top: '#ffd24a', bot: '#3f8ee0', sunhat: '#ffffff', pack: '#e5484d' },
  ulc7: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#7ac0e8', bot: '#3a4250', kid: true, cap: '#e5484d' },
  uls1: { skin: '#f9d8c2', hair: '#2b2020', style: 'pig', top: '#ffd24a', bot: '#ff9ac1', kid: true },
  uls2: { skin: '#efc39f', hair: '#1f1a1d', style: 'short', top: '#2bb35a', bot: '#3f8ee0', kid: true, cap: '#3f8ee0' },
  uls3: { skin: '#e8b996', hair: '#2b2020', style: 'short', top: '#b38cf0', bot: '#3a4250', pack: '#2bb35a' },
  uls4: { skin: '#f8d5bd', hair: '#4a2e24', style: 'bob', top: '#7ac0e8', bot: '#f4efe4' }
});

// thêm đồ: mũ bảo hộ (vòm, gờ giữa, vành), dải phản quang trên áo bảo hộ
const _chibiBaseUL = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBaseUL(c, L, dir, t, walk);
  if (!(L.hardhat || L.hivis)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5;
  const hy = -38 - bob, by = -bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.hivis) {
    c.fillStyle = '#eef3f6';
    if (!side && !back) { for (const x of [-9, 3]) { c.fillRect(x, by - 20.5, 6, 2); c.fillRect(x, by - 25, 6, 1.6); } }
    else c.fillRect(-9, by - 20.5, 18, 2);
  }
  if (L.hardhat) {
    const col = L.hardhat, dk = shade(col, -.2), cx = side ? 1 : 0;
    c.fillStyle = col; c.beginPath(); c.ellipse(cx, hy - 3.5, 14, 13, 0, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = dk; rr(c, cx - 1.8, hy - 16.6, 3.6, 13, 1.6); c.fill();
    c.fillStyle = col;
    if (side) { c.beginPath(); c.moveTo(cx - 14, hy - 4.5); c.lineTo(cx + 20, hy - 4.5); c.quadraticCurveTo(cx + 20, hy - 1.6, cx + 15, hy - 1.8); c.lineTo(cx - 14, hy - 2); c.closePath(); c.fill(); }
    else { ell(c, cx, hy - 3.6, 16.5, 3); c.fill(); }
    c.fillStyle = dk; c.fillRect(cx - 14, hy - 5.2, 28, 1.2);
    c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, cx - 5.5, hy - 11, 4, 2.2); c.fill();
  }
  c.restore();
};

// ───── hàm vẽ dùng chung ─────
function ulArrow(c, x0, y0, x1, y1, col, w) {
  const a = Math.atan2(y1 - y0, x1 - x0), h = w * 2.4;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - Math.cos(a) * h * .6, y1 - Math.sin(a) * h * .6); c.stroke();
  c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - Math.cos(a - .5) * h, y1 - Math.sin(a - .5) * h); c.lineTo(x1 - Math.cos(a + .5) * h, y1 - Math.sin(a + .5) * h); c.closePath(); c.fill();
}
// khung giàn thép: hai đường viền và các thanh chéo
function ulTruss(c, x, y, w, h, col, vertical) {
  c.strokeStyle = col; c.lineWidth = 3; c.strokeRect(x, y, w, h);
  c.lineWidth = 1.6; c.beginPath();
  if (vertical) { const n = Math.max(2, Math.round(h / w)); for (let k = 0; k < n; k++) { const y0 = y + k * h / n, y1 = y + (k + 1) * h / n; c.moveTo(x, y0); c.lineTo(x + w, y1); c.moveTo(x + w, y0); c.lineTo(x, y1); } }
  else { const n = Math.max(2, Math.round(w / h)); for (let k = 0; k < n; k++) { const x0 = x + k * w / n, x1 = x + (k + 1) * w / n; c.moveTo(x0, y + h); c.lineTo(x1, y); } }
  c.stroke();
}
// xe con (dùng ở viện ô tô và trạm hydro)
function ulCar(c, x, y, s, body) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 2, 46, 6); c.fill();
  c.fillStyle = body; c.beginPath(); c.moveTo(-44, -6); c.lineTo(-42, -18); c.quadraticCurveTo(-30, -22, -22, -22); c.lineTo(-12, -34); c.quadraticCurveTo(8, -38, 22, -32); c.lineTo(34, -22); c.quadraticCurveTo(44, -20, 46, -12); c.lineTo(46, -6); c.closePath(); c.fill();
  c.fillStyle = '#cfe6f4'; c.beginPath(); c.moveTo(-18, -22); c.lineTo(-10, -32); c.quadraticCurveTo(6, -35, 10, -33); c.lineTo(10, -22); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(14, -22); c.lineTo(14, -33); c.quadraticCurveTo(22, -31, 30, -22); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(-40, -16, 82, 2);
  c.fillStyle = '#2b2f36'; circ(c, -26, -6, 8); c.fill(); circ(c, 28, -6, 8); c.fill(); c.fillStyle = '#9aa3ad'; circ(c, -26, -6, 3.6); c.fill(); circ(c, 28, -6, 3.6); c.fill();
  c.fillStyle = '#fff6c0'; ell(c, 43, -14, 3, 2); c.fill(); c.fillStyle = '#ff6b6b'; c.fillRect(-45, -16, 3, 4);
  c.restore();
}
// cần cẩu: xe con chạy dọc dầm trên, cáp và móc thả xuống, kéo theo một tấm thép
function ulCraneTrolley(c, x, y, t) {
  const p = (Math.sin(t * .35) + 1) / 2, tx = x - 120 + p * 240, drop = 36 + Math.sin(t * .5 + 1) * 11;
  c.fillStyle = '#3a4250'; rr(c, tx - 16, y, 32, 14, 2); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(tx - 16, y + 10, 32, 3);
  c.strokeStyle = '#2b2f36'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(tx - 6, y + 14); c.lineTo(tx - 6, y + drop); c.moveTo(tx + 6, y + 14); c.lineTo(tx + 6, y + drop); c.stroke();
  c.fillStyle = '#ffd24a'; rr(c, tx - 10, y + drop, 20, 8, 2); c.fill();
  c.strokeStyle = '#2b2f36'; c.beginPath(); c.moveTo(tx - 8, y + drop + 8); c.lineTo(tx - 22, y + drop + 22); c.moveTo(tx + 8, y + drop + 8); c.lineTo(tx + 22, y + drop + 22); c.stroke();
  c.fillStyle = '#7a8692'; c.fillRect(tx - 30, y + drop + 22, 60, 7); c.fillStyle = '#5a6470'; c.fillRect(tx - 30, y + drop + 27, 60, 2);
}
// tia lửa hàn lóe lên
function ulSparks(c, x, y, t) {
  const on = Math.sin(t * 2.3) > -.2;
  if (!on) return;
  const f = (t * 30) | 0;
  c.fillStyle = 'rgba(190,225,255,.9)'; circ(c, x, y, 3 + (f % 3)); c.fill();
  c.fillStyle = 'rgba(255,255,255,.95)'; circ(c, x, y, 1.6); c.fill();
  for (let k = 0; k < 9; k++) { const s = Math.sin(f * 7.1 + k * 13.3), a = -Math.PI / 2 + s * 1.3, d = 4 + ((f + k * 5) % 11); c.fillStyle = k % 2 ? '#ffd24a' : '#fff3a0'; circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d + d * d * .02, 1); c.fill(); }
}
// tia nước phun từ lỗ thở của cá voi
function ulSpray(c, x, y, t) {
  for (let k = 0; k < 14; k++) {
    const p = (t * .9 + k / 14) % 1, a = -Math.PI / 2 + (k % 7 - 3) * .16, v = 70 + (k % 3) * 14;
    const px = x + Math.cos(a) * v * p * .9, py = y + Math.sin(a) * v * p + 120 * p * p;
    c.fillStyle = 'rgba(220,240,255,' + (.85 * (1 - p)).toFixed(3) + ')'; circ(c, px, py, 2.4 - p); c.fill();
  }
}
// cá hồi nhảy lên khỏi mặt sông rồi rơi xuống, để lại vòng sóng
function ulSalmon(c, x, y, t, seed) {
  const T = 5.2, q = (t + seed * 1.7) % T;
  if (q < 1.1) {
    const p = q / 1.1, px = x - 26 + p * 52, py = y - Math.sin(p * Math.PI) * 46, a = (p - .5) * 2.4;
    c.save(); c.translate(px, py); c.rotate(a);
    c.fillStyle = '#c96a5a'; ell(c, 0, 0, 13, 5); c.fill(); c.fillStyle = '#e8a08a'; ell(c, 1, 1.6, 10, 2.4); c.fill();
    c.fillStyle = '#7a4a4a'; c.beginPath(); c.moveTo(-12, 0); c.lineTo(-20, -6); c.lineTo(-19, 6); c.closePath(); c.fill();
    c.fillStyle = '#1f1a1d'; circ(c, 9, -1.4, 1.2); c.fill();
    c.restore();
    if (p < .2 || p > .8) { const sx = p < .5 ? x - 26 : x + 26; c.fillStyle = 'rgba(230,245,255,.85)'; for (let k = 0; k < 5; k++) { circ(c, sx + (k - 2) * 4, y - 3 - (k % 2) * 5, 1.6); c.fill(); } }
  } else if (q < 2.6) {
    const p = (q - 1.1) / 1.5; c.strokeStyle = 'rgba(255,255,255,' + (.7 * (1 - p)).toFixed(3) + ')'; c.lineWidth = 1.4;
    ell(c, x + 26, y, 6 + p * 20, 2 + p * 6); c.stroke(); ell(c, x - 26, y, 4 + p * 12, 1.6 + p * 4); c.stroke();
  }
}
// cây du xanh mùa hè
function ulCanopyTree(c) {
  c.fillStyle = 'rgba(30,50,30,.2)'; ell(c, 0, 2, 36, 7); c.fill();
  c.fillStyle = '#6b4a30'; c.fillRect(-6, -62, 12, 62); c.fillStyle = '#8a6242'; c.fillRect(-6, -62, 4, 62);
  c.strokeStyle = '#6b4a30'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -54); c.lineTo(-20, -82); c.moveTo(0, -58); c.lineTo(18, -88); c.stroke();
  for (const [x, y, r, col] of [[-28, -96, 26, '#3f8a3a'], [26, -100, 26, '#3f8a3a'], [0, -122, 31, '#4f9a44'], [-16, -112, 22, '#5aaa4a'], [18, -126, 21, '#6ab852'], [-4, -138, 18, '#7ac45a']]) { c.fillStyle = col; circ(c, x, y, r); c.fill(); }
  c.fillStyle = 'rgba(255,255,220,.25)'; for (const [x, y] of [[-14, -128], [8, -142], [26, -112], [-30, -100]]) { ell(c, x, y, 6, 3); c.fill(); }
}

Object.assign(ICONS, {
  // ── Kinh tế và giá cả ──
  ulprices(c) {
    shadow(c, 44, 108);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(18, 52); c.lineTo(86, 52); c.lineTo(78, 100); c.lineTo(26, 100); c.closePath(); c.fill();
    c.strokeStyle = '#a8343a'; c.lineWidth = 2; for (const x of [36, 52, 68]) { c.beginPath(); c.moveTo(x, 56); c.lineTo(x - 2, 96); c.stroke(); }
    c.strokeStyle = '#8a6242'; c.lineWidth = 5; c.beginPath(); c.arc(52, 52, 24, Math.PI, 0); c.stroke();
    c.fillStyle = '#ffd24a'; circ(c, 34, 46, 9); c.fill(); c.fillStyle = '#2bb35a'; ell(c, 62, 44, 10, 7); c.fill();
    c.fillStyle = '#ffffff'; c.save(); c.translate(90, 40); c.rotate(.3); rr(c, -12, -9, 24, 18, 3); c.fill(); c.fillStyle = '#3a4250'; circ(c, -7, 0, 2); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(-2, -4, 10, 3); c.fillRect(-2, 2, 7, 3); c.restore();
    ulArrow(c, 98, 104, 98, 64, '#e5484d', 5);
  },
  ulinterest(c) {
    shadow(c, 46, 108);
    c.fillStyle = '#d8d2c6'; c.beginPath(); c.moveTo(14, 44); c.lineTo(60, 16); c.lineTo(106, 44); c.closePath(); c.fill();
    c.fillStyle = '#b8b0a0'; c.fillRect(18, 44, 84, 7); c.fillRect(16, 94, 88, 10);
    c.fillStyle = '#efe9dd'; for (const x of [26, 46, 66, 86]) c.fillRect(x - 4, 52, 9, 42);
    c.fillStyle = '#3f8ee0'; circ(c, 60, 32, 9); c.fill();
    c.fillStyle = '#ffffff'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('%', 60, 33);
    c.fillStyle = '#ffd24a'; circ(c, 96, 84, 14); c.fill(); c.strokeStyle = '#c9a230'; c.lineWidth = 2; circ(c, 96, 84, 10); c.stroke();
  },
  ulexrate(c) {
    shadow(c, 42, 108);
    c.fillStyle = '#ffd24a'; circ(c, 40, 50, 24); c.fill(); c.strokeStyle = '#c9a230'; c.lineWidth = 3; circ(c, 40, 50, 18); c.stroke();
    c.fillStyle = '#c9cfd6'; circ(c, 80, 74, 24); c.fill(); c.strokeStyle = '#8a95a3'; c.lineWidth = 3; circ(c, 80, 74, 18); c.stroke();
    c.fillStyle = '#8a6a1a'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 40, 51);
    c.fillStyle = '#4a5562'; c.fillText('$', 80, 75);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 4; c.beginPath(); c.arc(60, 62, 44, -1.9, -1.1); c.stroke(); c.beginPath(); c.arc(60, 62, 44, 1.2, 2.0); c.stroke();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(82, 22); c.lineTo(86, 34); c.lineTo(74, 32); c.closePath(); c.fill(); c.beginPath(); c.moveTo(38, 102); c.lineTo(34, 90); c.lineTo(46, 92); c.closePath(); c.fill();
  },
  ulexport(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#3f8ee0'; c.fillRect(0, 92, 120, 18);
    c.fillStyle = '#c94a3a'; c.beginPath(); c.moveTo(10, 72); c.lineTo(96, 72); c.lineTo(88, 96); c.lineTo(20, 96); c.closePath(); c.fill(); c.fillStyle = '#3a4250'; c.fillRect(14, 72, 80, 6);
    for (const [x, y, col] of [[22, 56, '#2bb35a'], [42, 56, '#ffd24a'], [62, 56, '#3f8ee0'], [32, 40, '#e5484d'], [52, 40, '#b38cf0']]) { c.fillStyle = col; c.fillRect(x, y, 18, 15); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1; for (let k = 3; k < 18; k += 4) { c.beginPath(); c.moveTo(x + k, y); c.lineTo(x + k, y + 15); c.stroke(); } }
    c.fillStyle = '#ffffff'; c.fillRect(78, 46, 14, 26); c.fillStyle = '#7ac0e8'; c.fillRect(81, 50, 8, 6);
    ulArrow(c, 90, 26, 114, 26, '#2bb35a', 5); ulArrow(c, 60, 26, 84, 26, '#2bb35a', 5);
  },
  ulrecession(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#8a95a3'; ell(c, 46, 30, 24, 14); c.fill(); ell(c, 70, 26, 22, 15); c.fill(); ell(c, 60, 38, 30, 11); c.fill();
    c.strokeStyle = '#7ac0e8'; c.lineWidth = 2.4; for (const x of [42, 56, 70, 84]) { c.beginPath(); c.moveTo(x, 50); c.lineTo(x - 4, 60); c.stroke(); }
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, 70); c.lineTo(14, 104); c.lineTo(108, 104); c.stroke();
    c.strokeStyle = '#e5484d'; c.lineWidth = 4.4; c.lineJoin = 'round'; c.beginPath(); c.moveTo(20, 72); c.lineTo(40, 80); c.lineTo(56, 76); c.lineTo(76, 92); c.lineTo(96, 96); c.stroke();
    ulArrow(c, 86, 92, 104, 100, '#e5484d', 4);
  },
  ulrise(c) {
    shadow(c, 44, 108);
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.beginPath(); c.moveTo(16, 18); c.lineTo(16, 104); c.lineTo(108, 104); c.stroke();
    for (const [x, h] of [[28, 22], [50, 38], [72, 56], [94, 76]]) { c.fillStyle = '#2bb35a'; c.fillRect(x - 8, 104 - h, 16, h); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x - 8, 104 - h, 5, h); }
    ulArrow(c, 24, 70, 98, 16, '#e5484d', 5);
  },
  ulfall(c) {
    shadow(c, 44, 108);
    c.strokeStyle = '#3a4250'; c.lineWidth = 3; c.beginPath(); c.moveTo(16, 18); c.lineTo(16, 104); c.lineTo(108, 104); c.stroke();
    for (const [x, h] of [[28, 76], [50, 56], [72, 38], [94, 20]]) { c.fillStyle = '#3f8ee0'; c.fillRect(x - 8, 104 - h, 16, h); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x - 8, 104 - h, 5, h); }
    ulArrow(c, 24, 16, 100, 72, '#e5484d', 5);
  },
  ulspend(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#8a5a3a'; rr(c, 20, 54, 70, 46, 8); c.fill(); c.fillStyle = '#a8744a'; rr(c, 20, 54, 70, 14, 7); c.fill();
    c.fillStyle = '#6b4226'; rr(c, 68, 70, 26, 18, 5); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 80, 79, 4); c.fill();
    c.fillStyle = '#2bb35a'; c.fillRect(30, 44, 36, 14);
    c.fillStyle = '#ffffff'; ell(c, 82, 30, 24, 16); c.fill(); circ(c, 64, 46, 4); c.fill(); circ(c, 58, 54, 2.4); c.fill();
    c.fillStyle = '#ff6b8a'; c.beginPath(); c.moveTo(82, 40); c.bezierCurveTo(68, 30, 72, 18, 82, 25); c.bezierCurveTo(92, 18, 96, 30, 82, 40); c.fill();
  },
  uldebt(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#f4efe4'; c.fillRect(20, 50, 60, 52); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(12, 54); c.lineTo(50, 24); c.lineTo(88, 54); c.closePath(); c.fill();
    c.fillStyle = '#8a6242'; c.fillRect(42, 74, 16, 28); c.fillStyle = '#7ac0e8'; c.fillRect(26, 62, 12, 12); c.fillRect(62, 62, 12, 12);
    c.strokeStyle = '#5a6470'; c.lineWidth = 3; for (let k = 0; k < 4; k++) { ell(c, 84 + k * 6, 60 + k * 10, 4, 6); c.stroke(); }
    c.fillStyle = '#3a4250'; c.beginPath(); c.moveTo(92, 92); c.lineTo(116, 92); c.lineTo(112, 110); c.lineTo(96, 110); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 104, 102);
  },
  // ── Lao động và việc làm ──
  ulworker(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#ff7a1a'; rr(c, 30, 70, 60, 40, 14); c.fill(); c.fillStyle = '#3f6fb0'; c.fillRect(54, 70, 12, 40);
    c.fillStyle = '#eef3f6'; c.fillRect(30, 88, 24, 4); c.fillRect(66, 88, 24, 4);
    c.fillStyle = '#e2b08c'; circ(c, 60, 50, 20); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 53, 54, 2.2); c.fill(); circ(c, 67, 54, 2.2); c.fill(); c.strokeStyle = '#8a4a3a'; c.lineWidth = 2; c.beginPath(); c.arc(60, 58, 6, .3, Math.PI - .3); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.ellipse(60, 44, 22, 20, 0, Math.PI, 0); c.closePath(); c.fill(); ell(c, 60, 44, 28, 5); c.fill();
    c.fillStyle = '#d9a830'; c.fillRect(57, 24, 6, 20);
  },
  ulhire(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#ffffff'; rr(c, 28, 10, 54, 66, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, 28, 10, 54, 66, 4); c.stroke();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(36, 22 + k * 10); c.lineTo(74, 22 + k * 10); c.stroke(); }
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(56, 64); c.quadraticCurveTo(62, 56, 66, 64); c.quadraticCurveTo(70, 70, 76, 62); c.stroke();
    c.fillStyle = '#3a4250'; rr(c, 6, 78, 40, 18, 6); c.fill(); c.fillStyle = '#7a8692'; rr(c, 74, 78, 40, 18, 6); c.fill();
    c.fillStyle = '#f8d5bd'; rr(c, 36, 76, 26, 20, 9); c.fill(); c.fillStyle = '#e2b08c'; rr(c, 56, 80, 28, 18, 9); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = 1.4; for (const x of [62, 68, 74]) { c.beginPath(); c.moveTo(x, 82); c.lineTo(x, 94); c.stroke(); }
  },
  ultemp(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#ffffff'; rr(c, 18, 14, 56, 76, 4); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; rr(c, 18, 14, 56, 76, 4); c.stroke();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(26, 28 + k * 10); c.lineTo(66, 28 + k * 10); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 2; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(18, 80); c.lineTo(74, 80); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(70, 50); c.lineTo(104, 50); c.lineTo(90, 76); c.lineTo(104, 102); c.lineTo(70, 102); c.lineTo(84, 76); c.closePath(); c.fill();
    c.strokeStyle = '#8a6242'; c.lineWidth = 4; c.beginPath(); c.moveTo(66, 48); c.lineTo(108, 48); c.moveTo(66, 104); c.lineTo(108, 104); c.stroke();
    c.fillStyle = '#c9a230'; c.beginPath(); c.moveTo(78, 100); c.lineTo(96, 100); c.lineTo(87, 88); c.closePath(); c.fill();
  },
  ulaccident(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(60, 12); c.lineTo(108, 98); c.lineTo(12, 98); c.closePath(); c.fill();
    c.strokeStyle = '#2b2f36'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); c.moveTo(60, 12); c.lineTo(108, 98); c.lineTo(12, 98); c.closePath(); c.stroke();
    c.fillStyle = '#2b2f36'; rr(c, 55, 38, 10, 36, 4); c.fill(); circ(c, 60, 86, 6); c.fill();
  },
  ulsafety(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#8a6242'; rr(c, 20, 16, 64, 88, 5); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(26, 26, 52, 72);
    c.fillStyle = '#7a8692'; rr(c, 40, 10, 24, 12, 3); c.fill();
    for (let k = 0; k < 4; k++) { c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(31, 38 + k * 15); c.lineTo(35, 42 + k * 15); c.lineTo(42, 33 + k * 15); c.stroke(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(48, 38 + k * 15); c.lineTo(72, 38 + k * 15); c.stroke(); }
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(92, 56); c.lineTo(112, 64); c.quadraticCurveTo(112, 92, 92, 104); c.quadraticCurveTo(72, 92, 72, 64); c.closePath(); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(84, 78); c.lineTo(90, 86); c.lineTo(102, 70); c.stroke();
  },
  ulshift(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#ffffff'; circ(c, 60, 58, 44); c.fill(); c.strokeStyle = '#3a4250'; c.lineWidth = 4; circ(c, 60, 58, 44); c.stroke();
    c.fillStyle = '#ffe58a'; c.beginPath(); c.moveTo(60, 58); c.arc(60, 58, 40, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill();
    c.fillStyle = '#2f3a5a'; c.beginPath(); c.moveTo(60, 58); c.arc(60, 58, 40, Math.PI / 2, Math.PI * 1.5); c.closePath(); c.fill();
    c.fillStyle = '#ff9f43'; circ(c, 82, 44, 8); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(38, 44, 9, 0, TAU); c.fill(); c.fillStyle = '#2f3a5a'; circ(c, 42, 41, 8); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 58); c.lineTo(60, 30); c.moveTo(60, 58); c.lineTo(78, 70); c.stroke();
  },
  ulunion(c) {
    shadow(c, 48, 110);
    for (const [x, col, sk] of [[34, '#3f8ee0', '#f8d5bd'], [86, '#2bb35a', '#e2b08c'], [60, '#ff7a1a', '#efc39f']]) { c.fillStyle = col; rr(c, x - 16, 74, 32, 36, 12); c.fill(); c.fillStyle = sk; circ(c, x, 60, 13); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(x, 58, 13.5, Math.PI * 1.05, Math.PI * 1.95); c.fill(); }
    c.strokeStyle = '#8a6242'; c.lineWidth = 3; c.beginPath(); c.moveTo(74, 74); c.lineTo(74, 14); c.stroke();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(74, 14); c.lineTo(110, 22); c.lineTo(74, 34); c.closePath(); c.fill();
    c.fillStyle = '#efc39f'; circ(c, 74, 72, 5); c.fill();
  },
  ulminwage(c) {
    shadow(c, 44, 110);
    c.fillStyle = '#7ad19a'; rr(c, 14, 40, 70, 36, 4); c.fill(); c.fillStyle = '#5ab87a'; rr(c, 20, 46, 58, 24, 3); c.fill(); c.fillStyle = '#ffffff'; circ(c, 49, 58, 8); c.fill();
    c.fillStyle = '#2f7a4a'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 49, 59);
    for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? '#e8b830' : '#ffd24a'; ell(c, 92, 100 - k * 8, 16, 5); c.fill(); c.fillRect(76, 92 - k * 8, 32, 8); }
    c.fillStyle = '#ffd24a'; ell(c, 92, 68, 16, 5); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(8, 88); c.lineTo(112, 88); c.stroke(); c.setLineDash([]);
    ulArrow(c, 30, 104, 30, 90, '#e5484d', 4);
  },
  ulhardhat(c) {
    shadow(c, 46, 104);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.ellipse(60, 80, 40, 46, 0, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = '#e0b030'; rr(c, 52, 34, 16, 46, 6); c.fill();
    c.fillStyle = '#ffd24a'; ell(c, 60, 82, 52, 10); c.fill(); c.fillStyle = '#d9a830'; ell(c, 60, 84, 52, 7); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 60, 80, 44, 6); c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, 40, 56, 9, 5); c.fill();
  },
  // ── Công nghiệp và đổi mới ──
  ulmanufact(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#8a95a3'; c.beginPath(); c.moveTo(10, 104); c.lineTo(10, 58); c.lineTo(34, 72); c.lineTo(34, 58); c.lineTo(58, 72); c.lineTo(58, 58); c.lineTo(82, 72); c.lineTo(82, 104); c.closePath(); c.fill();
    c.fillStyle = '#6a7480'; c.fillRect(84, 30, 14, 74); c.fillStyle = '#e5484d'; c.fillRect(84, 34, 14, 5);
    c.fillStyle = 'rgba(220,226,232,.9)'; circ(c, 92, 22, 7); c.fill(); circ(c, 100, 14, 6); c.fill();
    c.fillStyle = '#ffe38a'; for (const x of [16, 40, 64]) c.fillRect(x, 80, 12, 10);
    c.save(); c.translate(48, 40); c.fillStyle = '#ffd24a'; for (let k = 0; k < 8; k++) { c.rotate(Math.PI / 4); c.fillRect(-4, -18, 8, 8); } circ(c, 0, 0, 13); c.fill(); c.fillStyle = '#c9a230'; circ(c, 0, 0, 5); c.fill(); c.restore();
  },
  ulhightech(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#c9a230'; for (let k = 0; k < 5; k++) { const p = 30 + k * 15; c.fillRect(p - 2, 12, 4, 14); c.fillRect(p - 2, 94, 4, 14); c.fillRect(12, p - 2, 14, 4); c.fillRect(94, p - 2, 14, 4); }
    c.fillStyle = '#2b2f36'; rr(c, 24, 24, 72, 72, 8); c.fill(); c.fillStyle = '#3a4250'; rr(c, 34, 34, 52, 52, 4); c.fill();
    c.strokeStyle = '#5ad1ff'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 46); c.lineTo(56, 46); c.lineTo(56, 60); c.lineTo(80, 60); c.moveTo(40, 74); c.lineTo(64, 74); c.lineTo(64, 66); c.stroke();
    c.fillStyle = '#5ad1ff'; for (const [x, y] of [[40, 46], [80, 60], [40, 74], [64, 66]]) { circ(c, x, y, 3); c.fill(); }
  },
  ulcompete(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#c9cfd6'; c.fillRect(14, 70, 30, 36); c.fillStyle = '#ffd24a'; c.fillRect(44, 52, 32, 54); c.fillStyle = '#d9a06a'; c.fillRect(76, 80, 30, 26);
    c.fillStyle = '#3a4250'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1', 60, 76); c.fillText('2', 29, 88); c.fillText('3', 91, 93);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(48, 20); c.lineTo(72, 20); c.lineTo(68, 38); c.quadraticCurveTo(60, 44, 52, 38); c.closePath(); c.fill(); c.fillRect(57, 40, 6, 6); c.fillRect(52, 46, 16, 4);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.beginPath(); c.arc(46, 28, 5, Math.PI * .5, Math.PI * 1.5); c.stroke(); c.beginPath(); c.arc(74, 28, 5, -Math.PI * .5, Math.PI * .5); c.stroke();
  },
  ulhydrogen(c) {
    shadow(c, 44, 108);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 8; c.beginPath(); c.moveTo(40, 58); c.lineTo(80, 58); c.stroke();
    for (const x of [36, 84]) { c.fillStyle = '#5ad1ff'; circ(c, x, 58, 24); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; circ(c, x - 8, 50, 7); c.fill(); c.fillStyle = '#ffffff'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('H', x, 60); }
    c.fillStyle = '#7ac0e8'; for (const [x, y, r] of [[60, 98, 5], [48, 104, 3], [74, 102, 3.6]]) { c.beginPath(); c.moveTo(x, y - r * 1.8); c.quadraticCurveTo(x + r, y - r * .2, x + r, y + r * .3); c.arc(x, y + r * .3, r, 0, Math.PI); c.quadraticCurveTo(x - r, y - r * .2, x, y - r * 1.8); c.fill(); }
  },
  ulproductivity(c) {
    shadow(c, 44, 110);
    c.save(); c.translate(42, 68); c.fillStyle = '#8a95a3'; for (let k = 0; k < 8; k++) { c.rotate(Math.PI / 4); c.fillRect(-5, -30, 10, 10); } circ(c, 0, 0, 22); c.fill(); c.fillStyle = '#f4f6f8'; circ(c, 0, 0, 9); c.fill(); c.restore();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); c.moveTo(56, 92); c.lineTo(72, 74); c.lineTo(84, 82); c.lineTo(104, 50); c.stroke();
    ulArrow(c, 96, 62, 108, 40, '#2bb35a', 5);
  },
  ulretrain(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#3f8ee0'; rr(c, 34, 70, 52, 40, 14); c.fill();
    c.fillStyle = '#efc39f'; circ(c, 60, 50, 18); c.fill(); c.fillStyle = '#1f1a1d'; c.beginPath(); c.arc(60, 48, 19, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2b2f36'; c.beginPath(); c.moveTo(30, 30); c.lineTo(60, 18); c.lineTo(90, 30); c.lineTo(60, 42); c.closePath(); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.beginPath(); c.moveTo(86, 32); c.lineTo(86, 46); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 104); c.quadraticCurveTo(44, 96, 26, 100); c.lineTo(28, 78); c.quadraticCurveTo(46, 74, 60, 82); c.closePath(); c.fill(); c.beginPath(); c.moveTo(60, 104); c.quadraticCurveTo(76, 96, 94, 100); c.lineTo(92, 78); c.quadraticCurveTo(74, 74, 60, 82); c.closePath(); c.fill();
    c.save(); c.translate(98, 72); c.fillStyle = '#ff9f43'; for (let k = 0; k < 6; k++) { c.rotate(Math.PI / 3); c.fillRect(-3, -14, 6, 6); } circ(c, 0, 0, 10); c.fill(); c.fillStyle = '#ffffff'; circ(c, 0, 0, 4); c.fill(); c.restore();
  },
  ulinnovate(c) {
    shadow(c, 36, 110);
    c.fillStyle = '#ffe38a'; circ(c, 60, 46, 30); c.fill(); c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(44, 66); c.lineTo(76, 66); c.lineTo(72, 82); c.lineTo(48, 82); c.closePath(); c.fill();
    c.fillStyle = '#8a95a3'; rr(c, 46, 82, 28, 8, 3); c.fill(); rr(c, 48, 92, 24, 7, 3); c.fill(); c.fillStyle = '#5a6470'; rr(c, 54, 100, 12, 6, 3); c.fill();
    c.save(); c.translate(60, 46); c.fillStyle = '#e0a830'; for (let k = 0; k < 6; k++) { c.rotate(Math.PI / 3); c.fillRect(-2.6, -14, 5.2, 5); } circ(c, 0, 0, 10); c.fill(); c.fillStyle = '#ffe38a'; circ(c, 0, 0, 4); c.fill(); c.restore();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3.4; c.lineCap = 'round'; for (const a of [-2.6, -2, -1.57, -1.1, -.5]) { c.beginPath(); c.moveTo(60 + Math.cos(a) * 38, 46 + Math.sin(a) * 38); c.lineTo(60 + Math.cos(a) * 48, 46 + Math.sin(a) * 48); c.stroke(); }
  },
  ulev(c) {
    shadow(c, 50, 104);
    ulCar(c, 56, 98, 1.05, '#3f8ee0');
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(62, 10); c.lineTo(48, 36); c.lineTo(60, 36); c.lineTo(54, 56); c.lineTo(74, 28); c.lineTo(62, 28); c.lineTo(70, 10); c.closePath(); c.fill();
    c.strokeStyle = '#2b2f36'; c.lineWidth = 3; c.beginPath(); c.moveTo(104, 72); c.quadraticCurveTo(116, 60, 108, 46); c.stroke(); c.fillStyle = '#2b2f36'; rr(c, 100, 36, 16, 12, 3); c.fill(); c.fillRect(103, 30, 3, 7); c.fillRect(110, 30, 3, 7);
  },
  ulreplace(c) {
    shadow(c, 48, 110);
    c.fillStyle = '#c9cfd6'; rr(c, 14, 54, 34, 34, 8); c.fill(); c.fillStyle = '#8a95a3'; rr(c, 18, 90, 26, 18, 5); c.fill();
    c.fillStyle = '#3a4250'; rr(c, 20, 62, 22, 12, 4); c.fill(); c.fillStyle = '#5ad1ff'; circ(c, 26, 68, 2.6); c.fill(); circ(c, 36, 68, 2.6); c.fill();
    c.strokeStyle = '#8a95a3'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(31, 54); c.lineTo(31, 44); c.stroke(); c.fillStyle = '#e5484d'; circ(c, 31, 42, 3.4); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 76, 76, 32, 32, 12); c.fill(); c.fillStyle = '#efc39f'; circ(c, 92, 62, 13); c.fill(); c.fillStyle = '#1f1a1d'; c.beginPath(); c.arc(92, 60, 13.5, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.strokeStyle = '#ff9f43'; c.lineWidth = 4; c.beginPath(); c.arc(60, 46, 26, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.beginPath(); c.arc(60, 84, 22, Math.PI * .1, Math.PI * .9); c.stroke();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(84, 36); c.lineTo(88, 48); c.lineTo(76, 46); c.closePath(); c.fill(); c.beginPath(); c.moveTo(38, 94); c.lineTo(36, 82); c.lineTo(46, 86); c.closePath(); c.fill();
  },
  // ── Hồi sinh dòng sông ──
  ulstream(c) {
    shadow(c, 50, 110);
    c.fillStyle = '#7ac45a'; c.beginPath(); c.moveTo(0, 50); c.quadraticCurveTo(30, 20, 60, 40); c.quadraticCurveTo(90, 16, 120, 44); c.lineTo(120, 110); c.lineTo(0, 110); c.closePath(); c.fill();
    c.fillStyle = '#5aaa4a'; c.beginPath(); c.moveTo(0, 70); c.quadraticCurveTo(40, 52, 70, 66); c.quadraticCurveTo(100, 54, 120, 66); c.lineTo(120, 110); c.lineTo(0, 110); c.closePath(); c.fill();
    c.fillStyle = '#5ab8e8'; c.beginPath(); c.moveTo(58, 46); c.quadraticCurveTo(70, 60, 50, 72); c.quadraticCurveTo(28, 86, 52, 110); c.lineTo(86, 110); c.quadraticCurveTo(58, 88, 76, 74); c.quadraticCurveTo(90, 60, 64, 46); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(56, 80); c.quadraticCurveTo(50, 88, 60, 98); c.stroke();
  },
  ulbiodiv(c) {
    shadow(c, 48, 110);
    c.strokeStyle = '#2bb35a'; c.lineWidth = 4; circ(c, 60, 60, 44); c.stroke();
    c.fillStyle = '#e8f6ec'; circ(c, 60, 60, 41); c.fill();
    // cá
    c.fillStyle = '#3f8ee0'; ell(c, 42, 80, 12, 6); c.fill(); c.beginPath(); c.moveTo(30, 80); c.lineTo(22, 73); c.lineTo(22, 87); c.closePath(); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, 49, 78, 1.6); c.fill();
    // chim
    c.fillStyle = '#ffffff'; ell(c, 72, 40, 11, 6); c.fill(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1.2; ell(c, 72, 40, 11, 6); c.stroke(); c.fillStyle = '#ffffff'; circ(c, 83, 33, 4.4); c.fill(); c.fillStyle = '#e8b830'; c.beginPath(); c.moveTo(87, 33); c.lineTo(94, 34); c.lineTo(87, 35); c.closePath(); c.fill();
    // ếch
    c.fillStyle = '#5aca5a'; ell(c, 80, 80, 11, 8); c.fill(); circ(c, 75, 73, 3.6); c.fill(); circ(c, 85, 73, 3.6); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, 75, 73, 1.4); c.fill(); circ(c, 85, 73, 1.4); c.fill();
    // hoa và lá
    c.strokeStyle = '#2bb35a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(40, 54); c.lineTo(40, 34); c.stroke(); c.fillStyle = '#5aca5a'; c.beginPath(); c.ellipse(34, 46, 6, 3, -.6, 0, TAU); c.fill();
    c.fillStyle = '#ff6b8a'; for (let k = 0; k < 5; k++) { const a = k * TAU / 5; circ(c, 40 + Math.cos(a) * 5, 30 + Math.sin(a) * 5, 3.6); c.fill(); } c.fillStyle = '#ffd24a'; circ(c, 40, 30, 3); c.fill();
    // bướm
    c.fillStyle = '#ff9f43'; c.beginPath(); c.ellipse(58, 58, 5, 7, -.5, 0, TAU); c.fill(); c.beginPath(); c.ellipse(66, 58, 5, 7, .5, 0, TAU); c.fill(); c.fillStyle = '#3a4250'; c.fillRect(61, 52, 2, 12);
  },
  ulwater(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#5ab8e8'; c.beginPath(); c.moveTo(52, 10); c.quadraticCurveTo(84, 50, 84, 70); c.arc(52, 70, 32, 0, Math.PI); c.quadraticCurveTo(20, 50, 52, 10); c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, 40, 62, 7, 12); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 88, 86, 18); c.fill(); c.strokeStyle = '#2bb35a'; c.lineWidth = 4; circ(c, 88, 86, 18); c.stroke();
    c.beginPath(); c.moveTo(79, 86); c.lineTo(86, 93); c.lineTo(98, 79); c.stroke();
  },
  ulwaste(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#7a8692'; c.fillRect(6, 30, 50, 16); c.fillStyle = '#5a6470'; c.fillRect(52, 26, 10, 24);
    c.fillStyle = '#6b5a3a'; c.beginPath(); c.moveTo(60, 42); c.quadraticCurveTo(76, 50, 76, 76); c.lineTo(64, 76); c.quadraticCurveTo(64, 54, 56, 46); c.closePath(); c.fill();
    c.fillStyle = '#5a6a4a'; ell(c, 70, 92, 40, 12); c.fill(); c.fillStyle = '#4a5a3a'; ell(c, 76, 90, 22, 6); c.fill();
    c.fillStyle = '#8a9a6a'; for (const [x, y] of [[52, 90], [88, 94], [70, 86]]) { circ(c, x, y, 3); c.fill(); }
    c.fillStyle = '#c9cfd6'; c.beginPath(); c.moveTo(90, 76); c.lineTo(104, 82); c.lineTo(90, 88); c.closePath(); c.fill(); c.fillStyle = '#e5484d'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('×', 100, 62);
  },
  ulrevive(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#8a6242'; ell(c, 60, 98, 34, 10); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 5; c.beginPath(); c.moveTo(60, 96); c.quadraticCurveTo(58, 70, 62, 48); c.stroke();
    c.fillStyle = '#5aca5a'; c.beginPath(); c.ellipse(44, 58, 18, 9, -.6, 0, TAU); c.fill(); c.beginPath(); c.ellipse(78, 46, 20, 10, .6, 0, TAU); c.fill();
    c.fillStyle = '#7ad87a'; c.beginPath(); c.ellipse(62, 36, 8, 13, 0, 0, TAU); c.fill();
    const star = (x, y, r) => { c.fillStyle = '#ffd24a'; c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? r * .35 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
    star(24, 30, 9); star(100, 22, 8); star(98, 76, 6);
  },
  ulstench(c) {
    shadow(c, 40, 110);
    c.fillStyle = '#5a6470'; rr(c, 32, 50, 56, 56, 6); c.fill(); c.fillStyle = '#7a8692'; rr(c, 26, 42, 68, 12, 4); c.fill(); c.fillStyle = '#4a5562'; c.fillRect(52, 34, 16, 8);
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 3; for (const x of [44, 60, 76]) { c.beginPath(); c.moveTo(x, 60); c.lineTo(x, 98); c.stroke(); }
    c.strokeStyle = '#8ac43a'; c.lineWidth = 4; c.lineCap = 'round';
    for (const x of [36, 60, 84]) { c.beginPath(); c.moveTo(x, 32); c.bezierCurveTo(x - 10, 24, x + 10, 16, x, 6); c.stroke(); }
  },
  ulpurify(c) {
    shadow(c, 42, 110);
    c.fillStyle = '#6b5a3a'; ell(c, 60, 22, 34, 9); c.fill();
    c.fillStyle = '#c9cfd6'; c.beginPath(); c.moveTo(24, 24); c.lineTo(96, 24); c.lineTo(68, 64); c.lineTo(68, 80); c.lineTo(52, 80); c.lineTo(52, 64); c.closePath(); c.fill();
    c.fillStyle = '#8a95a3'; for (let k = 0; k < 3; k++) c.fillRect(38 + k * 4, 34 + k * 10, 44 - k * 8, 4);
    c.fillStyle = '#5ab8e8'; for (const y of [88, 100]) { c.beginPath(); c.moveTo(60, y - 6); c.quadraticCurveTo(66, y, 66, y + 3); c.arc(60, y + 3, 6, 0, Math.PI); c.quadraticCurveTo(54, y, 60, y - 6); c.fill(); }
    c.fillStyle = '#ffd24a'; c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? 3 : 8; c.lineTo(90 + Math.cos(a) * q, 94 + Math.sin(a) * q); } c.closePath(); c.fill();
  },
  ulspawn(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#c9b48a'; ell(c, 60, 92, 46, 14); c.fill(); c.fillStyle = '#a89a6a'; for (const [x, y] of [[26, 92], [94, 90], [60, 100]]) { ell(c, x, y, 8, 4); c.fill(); }
    for (let k = 0; k < 16; k++) { const x = 34 + (k % 6) * 10 + (k > 5 ? 5 : 0) + (k > 11 ? -5 : 0), y = 88 - Math.floor(k / 6) * 9; c.fillStyle = '#ff9f43'; circ(c, x, y, 5); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; circ(c, x - 1.6, y - 1.6, 1.6); c.fill(); c.fillStyle = '#c94a2a'; circ(c, x + 1, y + 1, 1.2); c.fill(); }
    c.save(); c.translate(64, 34); c.fillStyle = '#c96a5a'; ell(c, 0, 0, 26, 10); c.fill(); c.fillStyle = '#e8a08a'; ell(c, 2, 3, 20, 5); c.fill();
    c.fillStyle = '#7a4a4a'; c.beginPath(); c.moveTo(-24, 0); c.lineTo(-38, -10); c.lineTo(-36, 10); c.closePath(); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, 18, -2, 2); c.fill(); c.restore();
  },
  ulhoming(c) {
    shadow(c, 46, 110);
    c.fillStyle = '#5ab8e8'; c.beginPath(); c.moveTo(0, 104); c.quadraticCurveTo(50, 70, 120, 60); c.lineTo(120, 86); c.quadraticCurveTo(60, 92, 20, 112); c.closePath(); c.fill();
    c.fillStyle = '#7ac45a'; c.beginPath(); c.moveTo(78, 52); c.lineTo(98, 22); c.lineTo(120, 50); c.closePath(); c.fill();
    c.save(); c.translate(54, 70); c.rotate(-.3); c.fillStyle = '#c96a5a'; ell(c, 0, 0, 22, 8); c.fill(); c.fillStyle = '#e8a08a'; ell(c, 2, 2.6, 17, 4); c.fill();
    c.fillStyle = '#7a4a4a'; c.beginPath(); c.moveTo(-20, 0); c.lineTo(-32, -9); c.lineTo(-30, 9); c.closePath(); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, 15, -2, 1.8); c.fill(); c.restore();
    c.strokeStyle = '#e5484d'; c.lineWidth = 4; c.setLineDash([7, 5]); c.beginPath(); c.moveTo(20, 50); c.quadraticCurveTo(50, 14, 92, 34); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(96, 36); c.lineTo(82, 40); c.lineTo(88, 28); c.closePath(); c.fill();
  }
});

Object.assign(ART, {
  ulTree(c) { ulCanopyTree(c); },
  // cây tử vi (배롱나무) nở hoa hồng tím cuối hè, trồng trong bồn đá tròn
  ulCrape(c) {
    c.fillStyle = 'rgba(30,40,30,.18)'; ell(c, 0, 3, 44, 9); c.fill();
    c.fillStyle = '#b8b0a2'; ell(c, 0, -2, 40, 13); c.fill(); c.fillRect(-40, -16, 80, 14); c.fillStyle = '#cfc8bb'; ell(c, 0, -16, 40, 12); c.fill(); c.fillStyle = '#6b5a40'; ell(c, 0, -17, 34, 9); c.fill();
    c.strokeStyle = '#c9a888'; c.lineCap = 'round'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -18); c.quadraticCurveTo(-4, -44, -16, -66); c.moveTo(0, -24); c.quadraticCurveTo(8, -48, 18, -70); c.stroke();
    c.strokeStyle = '#e0c4a4'; c.lineWidth = 2; c.beginPath(); c.moveTo(-1, -22); c.quadraticCurveTo(-5, -44, -15, -64); c.stroke();
    for (const [x, y, r] of [[-26, -84, 20], [24, -88, 21], [0, -104, 24], [-12, -96, 16], [14, -106, 16]]) { c.fillStyle = '#4f9a44'; circ(c, x, y, r); c.fill(); }
    for (let k = 0; k < 22; k++) { const a = k * 2.4, d = 6 + (k * 7) % 26, x = Math.cos(a) * d * 1.2, y = -94 + Math.sin(a) * d * .8; c.fillStyle = k % 3 ? '#e0559a' : '#f08cc0'; circ(c, x, y, 3.6 + (k % 3) * .9); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; for (const [x, y] of [[-20, -96], [6, -114], [24, -96]]) { circ(c, x, y, 2); c.fill(); }
  },
  // viện nghiên cứu kinh tế: tháp kính, khối đá bên cạnh, bảng điện tử biểu đồ trên cửa vào
  ulEconLab(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 128, 10); c.fill();
    const g = c.createLinearGradient(-110, -206, 50, 0); g.addColorStop(0, '#9cc8e8'); g.addColorStop(1, '#5f8fb8'); c.fillStyle = g; c.fillRect(-112, -206, 164, 206);
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.2; for (let x = -96; x < 52; x += 16) { c.beginPath(); c.moveTo(x, -206); c.lineTo(x, 0); c.stroke(); }
    c.strokeStyle = 'rgba(40,70,100,.35)'; for (let y = -184; y < 0; y += 22) { c.beginPath(); c.moveTo(-112, y); c.lineTo(52, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(-112, -206); c.lineTo(-70, -206); c.lineTo(-112, -130); c.closePath(); c.fill();
    c.fillStyle = '#4a5562'; c.fillRect(-116, -212, 172, 8);
    c.fillStyle = '#ddd6c8'; c.fillRect(52, -154, 66, 154); c.fillStyle = '#c4bcac'; c.fillRect(52, -154, 66, 6);
    c.fillStyle = '#7a96a6'; for (let r0 = 0; r0 < 5; r0++) for (let k = 0; k < 2; k++) c.fillRect(62 + k * 28, -140 + r0 * 26, 18, 14);
    // bảng điện tử
    c.fillStyle = '#1f2a3a'; rr(c, -100, -128, 136, 46, 4); c.fill(); c.fillStyle = '#0f1824'; c.fillRect(-94, -122, 124, 34);
    c.strokeStyle = 'rgba(90,209,255,.25)'; c.lineWidth = 1; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-94, -114 + k * 8); c.lineTo(30, -114 + k * 8); c.stroke(); }
    c.strokeStyle = '#4fe08a'; c.lineWidth = 2.2; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-90, -94); c.lineTo(-74, -100); c.lineTo(-60, -96); c.lineTo(-44, -108); c.lineTo(-30, -104); c.lineTo(-16, -116); c.stroke();
    c.fillStyle = '#4fe08a'; c.beginPath(); c.moveTo(-4, -104); c.lineTo(4, -116); c.lineTo(12, -104); c.closePath(); c.fill(); c.fillStyle = '#ff5a5a'; c.beginPath(); c.moveTo(16, -104); c.lineTo(24, -92); c.lineTo(32, -104); c.closePath(); c.fill();
    for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#ffd24a' : '#5ad1ff'; c.fillRect(-90 + k * 7, -90 + 0, 4, -((k * 5) % 9) - 3); }
    // cửa vào sáng đèn
    c.fillStyle = '#3a4a56'; c.fillRect(-58, -66, 60, 66); c.fillStyle = 'rgba(255,224,160,.55)'; c.fillRect(-54, -62, 24, 62); c.fillRect(-26, -62, 24, 62);
    c.fillStyle = '#4a5562'; c.fillRect(-64, -72, 72, 6);
    c.fillStyle = '#8a8f96'; for (const x of [-96, 22, 80]) { rr(c, x - 12, -14, 26, 14, 2); c.fill(); }
    c.fillStyle = '#3f8a3a'; for (const x of [-96, 22, 80]) { circ(c, x - 4, -16, 7); c.fill(); circ(c, x + 5, -18, 7); c.fill(); }
  },
  // cổng xưởng đóng tàu: cần cẩu khổng lồ màu đỏ trắng phía sau, khối thân tàu đang đóng, nhà bảo vệ và barie, biển 조선소
  ulShipyard(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 170, 12); c.fill();
    // thân tàu đang đóng: phần trên xanh than, phần dưới đỏ, mũi tàu cong bên phải, giàn giáo bên trái
    c.fillStyle = '#2f4a6a'; c.beginPath(); c.moveTo(-146, -70); c.lineTo(-146, -160); c.lineTo(104, -160); c.quadraticCurveTo(150, -160, 162, -126); c.lineTo(130, -70); c.closePath(); c.fill();
    c.fillStyle = '#b8402e'; c.beginPath(); c.moveTo(-146, -70); c.lineTo(-146, -112); c.lineTo(152, -112); c.lineTo(130, -70); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-146, -116); c.lineTo(153, -116); c.lineTo(152, -112); c.lineTo(-146, -112); c.closePath(); c.fill();
    c.fillStyle = '#e8ecf0'; c.fillRect(-146, -164, 252, 4);
    c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 1; for (let x = -130; x < 130; x += 22) { c.beginPath(); c.moveTo(x, -158); c.lineTo(x, -72); c.stroke(); }
    c.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) c.fillRect(120 + k * 6, -150 + k * 9, 4, 3);
    c.strokeStyle = '#c9a230'; c.lineWidth = 1.6; for (const x of [-142, -118, -94]) { c.beginPath(); c.moveTo(x, -70); c.lineTo(x, -172); c.stroke(); } for (let y = -164; y < -70; y += 22) { c.beginPath(); c.moveTo(-146, y); c.lineTo(-90, y); c.stroke(); }
    // cần cẩu cổng: hai chân giàn đỏ, dầm trên sọc trắng đỏ, cabin
    for (const x of [-170, 146]) { ulTruss(c, x, -180, 24, 180, '#c8402e', true); c.fillStyle = '#c8402e'; c.fillRect(x - 6, -8, 36, 8); }
    c.fillStyle = '#d8462e'; c.fillRect(-184, -202, 368, 24); c.fillStyle = '#ffffff'; for (let x = -176; x < 180; x += 46) c.fillRect(x, -195, 22, 10);
    c.fillStyle = '#3a4250'; rr(c, 118, -222, 46, 22, 3); c.fill(); c.fillStyle = '#9cc8e8'; c.fillRect(124, -218, 34, 10);
    c.fillStyle = '#e5484d'; circ(c, -180, -206, 3); c.fill(); circ(c, 180, -206, 3); c.fill();
    // nhà bảo vệ và cổng
    c.fillStyle = '#e8ecf0'; c.fillRect(-100, -80, 200, 80); c.fillStyle = '#c9d0d8'; c.fillRect(-100, -80, 200, 5);
    c.fillStyle = '#4a5a6a'; c.fillRect(-40, -58, 80, 58); c.fillStyle = 'rgba(160,190,210,.5)'; c.fillRect(-36, -54, 72, 54);
    c.fillStyle = '#7ac0e8'; for (const x of [-88, -66, 50, 72]) c.fillRect(x, -62, 16, 18);
    c.fillStyle = '#1f3a6a'; c.fillRect(-106, -100, 212, 22);
    koSign(c, 0, -89, 100, 20, '#1f3a6a', '#ffffff', '조선소', 15);
    c.fillStyle = '#ffd24a'; c.fillRect(48, -30, 90, 6); c.fillStyle = '#2b2f36'; for (let x = 54; x < 138; x += 18) c.fillRect(x, -30, 9, 6);
    c.fillStyle = '#5a6470'; c.fillRect(44, -36, 8, 36);
    c.fillStyle = '#ff7a1a'; for (const x of [-130, -116]) { c.beginPath(); c.moveTo(x - 6, 0); c.lineTo(x, -18); c.lineTo(x + 6, 0); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(x - 3, -10, 6, 3); c.fillStyle = '#ff7a1a'; }
  },
  // viện ô tô tương lai: khối trắng, mặt kính lớn thấy xe hydro trên bệ xoay và tay robot, dải đèn xanh
  ulCarLab(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 124, 10); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(-118, -164, 236, 164); c.fillStyle = '#e0e6ec'; c.fillRect(70, -164, 48, 164);
    c.fillStyle = '#2b3a4a'; c.fillRect(-122, -170, 244, 10); c.fillStyle = '#5ad1ff'; c.fillRect(-118, -148, 236, 4);
    c.fillStyle = '#5ad1ff'; circ(c, -94, -156, 6); c.fill(); c.fillStyle = '#2bb35a'; c.beginPath(); c.ellipse(-90, -158, 5, 3, -.6, 0, TAU); c.fill();
    c.fillStyle = '#3a4a5a'; c.fillRect(-104, -130, 172, 126); c.fillStyle = '#4f6476'; c.fillRect(-100, -126, 164, 118);
    c.fillStyle = 'rgba(255,255,255,.12)'; for (const x of [-60, -10, 40]) { c.beginPath(); c.moveTo(x - 20, -126); c.lineTo(x + 10, -126); c.lineTo(x - 30, -8); c.lineTo(x - 50, -8); c.closePath(); c.fill(); }
    c.fillStyle = 'rgba(255,240,200,.25)'; for (const x of [-60, 20]) { c.beginPath(); c.moveTo(x - 4, -126); c.lineTo(x + 4, -126); c.lineTo(x + 30, -24); c.lineTo(x - 30, -24); c.closePath(); c.fill(); }
    c.fillStyle = '#c9d0d8'; ell(c, -18, -14, 62, 10); c.fill(); c.fillStyle = '#e8ecf0'; ell(c, -18, -16, 58, 8); c.fill();
    ulCar(c, -18, -18, .95, '#2f7ad0');
    c.fillStyle = '#ff9f43'; c.fillRect(40, -24, 14, 16); c.strokeStyle = '#ff9f43'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(47, -24); c.lineTo(36, -56); c.lineTo(52, -78); c.stroke();
    c.strokeStyle = '#5a6470'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(52, -78); c.lineTo(58, -84); c.moveTo(52, -78); c.lineTo(60, -74); c.stroke();
    c.strokeStyle = '#2b3a4a'; c.lineWidth = 3; c.strokeRect(-104, -130, 172, 126);
    c.fillStyle = '#5f6b78'; c.fillRect(80, -90, 28, 90); c.fillStyle = '#d6a650'; circ(c, 85, -46, 2); c.fill();
  },
  // trạm nạp hydro: mái che mỏng trên hai cột, cột bơm có vòi, ô tô đang nạp, biển 수소 충전소
  ulH2Station(c) {
    c.fillStyle = 'rgba(30,40,50,.18)'; ell(c, 0, 4, 92, 9); c.fill();
    c.fillStyle = '#c9d0d8'; c.fillRect(-84, -4, 168, 6);
    c.fillStyle = '#8a95a3'; for (const x of [-70, 70]) c.fillRect(x - 4, -116, 8, 112);
    c.fillStyle = '#f4f6f8'; c.fillRect(-90, -126, 180, 14); c.fillStyle = '#2b6cb0'; c.fillRect(-90, -114, 180, 4);
    koSign(c, 0, -140, 106, 20, '#2b6cb0', '#ffffff', '수소 충전소', 12);
    c.fillStyle = '#ffffff'; rr(c, -58, -72, 30, 70, 4); c.fill(); c.fillStyle = '#2b6cb0'; c.fillRect(-58, -72, 30, 14); c.fillStyle = '#5ad1ff'; c.fillRect(-52, -52, 18, 12);
    c.fillStyle = '#2bb35a'; circ(c, -43, -30, 3); c.fill();
    c.strokeStyle = '#2b2f36'; c.lineWidth = 3; c.beginPath(); c.moveTo(-30, -46); c.quadraticCurveTo(-6, -20, 12, -40); c.stroke(); c.fillStyle = '#2b2f36'; rr(c, 10, -46, 10, 8, 2); c.fill();
    ulCar(c, 32, -2, .9, '#ffffff');
    c.fillStyle = '#5ad1ff'; c.fillRect(6, -26, 10, 3);
  },
  // bảo tàng cá voi: tầng dưới kính xanh biển, tượng cá voi lớn trên mái, cửa vào, biển 고래박물관
  ulWhaleMuseum(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 140, 11); c.fill();
    c.fillStyle = '#f4f1ea'; c.fillRect(-132, -150, 264, 150); c.fillStyle = '#e4ded2'; c.fillRect(-132, -150, 264, 8);
    c.fillStyle = '#2f6b9a'; c.fillRect(-124, -80, 248, 80); c.fillStyle = 'rgba(160,210,240,.35)'; for (let x = -120; x < 124; x += 31) c.fillRect(x, -76, 27, 72);
    c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.moveTo(-124, -80); c.lineTo(-96, -80); c.lineTo(-124, -40); c.closePath(); c.fill();
    c.fillStyle = '#1f4a6a'; c.fillRect(-26, -64, 52, 64); c.fillStyle = 'rgba(255,226,170,.5)'; c.fillRect(-22, -60, 20, 60); c.fillRect(2, -60, 20, 60);
    c.fillStyle = '#2f6b9a'; c.fillRect(-132, -86, 264, 6);
    koSign(c, 0, -112, 126, 24, '#ffffff', '#1f4a6a', '고래박물관', 15);
    // tượng cá voi
    c.fillStyle = '#4a6a86'; c.beginPath(); c.moveTo(-118, -150); c.quadraticCurveTo(-110, -214, -20, -214); c.quadraticCurveTo(60, -214, 90, -176); c.quadraticCurveTo(104, -158, 120, -150); c.closePath(); c.fill();
    c.fillStyle = '#e8ecf0'; c.beginPath(); c.moveTo(-112, -152); c.quadraticCurveTo(-60, -168, 0, -160); c.quadraticCurveTo(60, -156, 112, -152); c.closePath(); c.fill();
    c.strokeStyle = '#3a5672'; c.lineWidth = 1.4; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(-96 + k * 10, -156); c.lineTo(-90 + k * 10, -166); c.stroke(); }
    c.fillStyle = '#4a6a86'; c.beginPath(); c.moveTo(96, -170); c.quadraticCurveTo(110, -196, 136, -214); c.quadraticCurveTo(128, -190, 140, -176); c.quadraticCurveTo(118, -184, 108, -166); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; circ(c, -86, -182, 4); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, -86, -182, 2); c.fill();
    c.fillStyle = '#3a5672'; c.beginPath(); c.moveTo(-30, -170); c.quadraticCurveTo(-14, -150, 6, -158); c.quadraticCurveTo(-10, -170, -30, -170); c.fill();
  },
  // chồng container nhiều màu ở cảng
  ulContainers(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 120, 9); c.fill();
    const box = (x, y, w, col) => { c.fillStyle = col; c.fillRect(x, y, w, 28); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1.2; for (let k = 4; k < w; k += 5) { c.beginPath(); c.moveTo(x + k, y + 2); c.lineTo(x + k, y + 26); c.stroke(); } c.fillStyle = shade(col, -.25); c.fillRect(x, y, w, 3); c.fillRect(x, y, 3, 28); c.fillRect(x + w - 3, y, 3, 28); };
    box(-112, -28, 74, '#c94a3a'); box(-36, -28, 74, '#2f6bb0'); box(40, -28, 74, '#2f8a5a');
    box(-90, -56, 74, '#ff9f43'); box(-14, -56, 74, '#8a95a3'); box(62, -56, 52, '#e5c84a');
    box(-50, -84, 74, '#5ab8c8');
    c.fillStyle = '#ffffff'; c.fillRect(-26, -76, 26, 4); c.fillRect(8, -48, 22, 4);
  },
  // vách đá khắc hình tiền sử: cá voi, hươu, rùa, người cầm giáo, thuyền; hàng rào cọc dây thừng phía trước
  ulPetroglyph(c) {
    c.fillStyle = 'rgba(30,40,30,.2)'; ell(c, 0, 4, 84, 9); c.fill();
    c.fillStyle = '#9a8a76'; c.beginPath(); c.moveTo(-82, 0); c.lineTo(-78, -70); c.quadraticCurveTo(-62, -112, -20, -116); c.quadraticCurveTo(30, -122, 62, -104); c.quadraticCurveTo(84, -84, 80, 0); c.closePath(); c.fill();
    c.fillStyle = '#86786a'; c.beginPath(); c.moveTo(-82, 0); c.lineTo(-78, -40); c.quadraticCurveTo(-40, -30, 0, -36); c.quadraticCurveTo(50, -42, 80, -30); c.lineTo(80, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(70,60,50,.3)'; c.lineWidth = 1.4; for (const y of [-92, -64, -48]) { c.beginPath(); c.moveTo(-70, y); c.quadraticCurveTo(0, y - 8, 70, y + 2); c.stroke(); }
    c.strokeStyle = '#5a4436'; c.fillStyle = '#5a4436'; c.lineWidth = 2;
    const whale = (x, y, s, a) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.beginPath(); c.moveTo(-14, 0); c.quadraticCurveTo(-10, -7, 4, -6); c.quadraticCurveTo(14, -4, 16, 0); c.quadraticCurveTo(10, 5, -8, 4); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(-14, 0); c.lineTo(-20, -5); c.moveTo(-14, 0); c.lineTo(-20, 5); c.stroke(); c.restore(); };
    whale(-46, -88, 1, -.3); whale(-14, -96, .9, -.5); whale(20, -84, 1.1, -.2); whale(-30, -66, .8, .1); whale(48, -70, .9, -.6);
    c.beginPath(); c.moveTo(4, -58); c.lineTo(14, -58); c.moveTo(6, -58); c.lineTo(4, -50); c.moveTo(12, -58); c.lineTo(14, -50); c.moveTo(14, -58); c.lineTo(18, -64); c.lineTo(16, -70); c.moveTo(18, -64); c.lineTo(22, -68); c.stroke();
    c.beginPath(); c.arc(-56, -54, 1, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(-58, -50); c.lineTo(-58, -38); c.moveTo(-58, -46); c.lineTo(-52, -52); c.moveTo(-58, -38); c.lineTo(-62, -30); c.moveTo(-58, -38); c.lineTo(-54, -30); c.stroke(); c.beginPath(); c.moveTo(-50, -56); c.lineTo(-52, -28); c.stroke();
    c.beginPath(); c.moveTo(30, -52); c.quadraticCurveTo(48, -44, 66, -52); c.stroke(); for (const x of [38, 46, 54]) { c.beginPath(); c.moveTo(x, -50); c.lineTo(x, -56); c.stroke(); }
    c.beginPath(); c.ellipse(-4, -40, 6, 4, 0, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(-70, -80); c.quadraticCurveTo(-50, -108, -10, -110); c.lineTo(-20, -100); c.quadraticCurveTo(-50, -96, -66, -72); c.closePath(); c.fill();
    c.fillStyle = '#8a6242'; for (const x of [-70, -24, 24, 70]) c.fillRect(x - 2.4, 6, 4.8, 18);
    c.strokeStyle = '#c9b48a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-70, 10); c.quadraticCurveTo(-47, 16, -24, 10); c.quadraticCurveTo(0, 16, 24, 10); c.quadraticCurveTo(47, 16, 70, 10); c.stroke();
  },
  // đài phun nước: bể tròn, đuôi cá voi bằng đồng xanh nhô lên khỏi mặt nước
  ulWhaleTail(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 66, 12); c.fill();
    c.fillStyle = '#b8b4ac'; ell(c, 0, -2, 64, 20); c.fill(); c.fillStyle = '#5ab8d8'; ell(c, 0, -6, 56, 15); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, -18, -9, 18, 3); c.fill();
    c.fillStyle = '#3a6a7a'; c.beginPath(); c.moveTo(-10, -8); c.quadraticCurveTo(-8, -40, 0, -58); c.quadraticCurveTo(8, -40, 10, -8); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0, -56); c.quadraticCurveTo(-26, -66, -46, -96); c.quadraticCurveTo(-22, -84, -4, -80); c.quadraticCurveTo(0, -74, 4, -80); c.quadraticCurveTo(22, -84, 46, -96); c.quadraticCurveTo(26, -66, 0, -56); c.fill();
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(-4, -60); c.quadraticCurveTo(-24, -70, -38, -88); c.quadraticCurveTo(-20, -78, -4, -66); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.4; ell(c, 0, -8, 16, 4); c.stroke();
  },
  // lầu Taehwaru: bệ đá, lan can gỗ, cột đỏ, dải hoa văn, mái ngói cong
  ulTaehwaru(c) {
    c.fillStyle = 'rgba(30,40,50,.2)'; ell(c, 0, 4, 128, 11); c.fill();
    c.fillStyle = '#b9b2a6'; c.fillRect(-116, -30, 232, 30); c.strokeStyle = 'rgba(90,80,70,.35)'; c.lineWidth = 1; for (let x = -104; x < 116; x += 24) { c.beginPath(); c.moveTo(x, -30); c.lineTo(x, 0); c.stroke(); } c.beginPath(); c.moveTo(-116, -15); c.lineTo(116, -15); c.stroke();
    c.fillStyle = '#cfc8bb'; c.fillRect(-120, -34, 240, 5);
    c.fillStyle = '#7a4b2e'; c.fillRect(-106, -52, 212, 4); for (let x = -104; x < 106; x += 10) c.fillRect(x, -52, 2.4, 18);
    c.fillStyle = '#b8402e'; for (const x of [-98, -50, 0, 50, 98]) c.fillRect(x - 4, -112, 8, 78);
    c.fillStyle = '#6b3a24'; c.fillRect(-100, -80, 200, 3);
    gjBand(c, -110, 110, -122, 12);
    gjRoof(c, 0, -116, 270, 60, '#3d4652');
    c.fillStyle = '#8a6242'; c.fillRect(-10, -30, 20, 30); c.fillStyle = '#a07a52'; for (let k = 0; k < 4; k++) c.fillRect(-12, -26 + k * 7, 24, 3);
  },
  // bụi tre: thân xanh có đốt, nghiêng nhẹ, chùm lá hẹp trên ngọn
  ulBamboo(c) {
    c.fillStyle = 'rgba(30,50,30,.2)'; ell(c, 0, 2, 34, 6); c.fill();
    for (let k = 0; k < 8; k++) {
      const x = -24 + k * 7, h = 112 + ((k * 37) % 5) * 9, lean = ((k * 5) % 7 - 3) * 3;
      c.strokeStyle = k % 2 ? '#5a9a3a' : '#6aaa44'; c.lineWidth = 4.4; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + lean * .4, -h * .5, x + lean, -h); c.stroke();
      c.strokeStyle = '#3f7a2a'; c.lineWidth = 1.4; for (let y = 22; y < h; y += 24) { const xx = x + lean * (y / h) * (y / h) * .9 + lean * .4 * (y / h); c.beginPath(); c.moveTo(xx - 2.6, -y); c.lineTo(xx + 2.6, -y); c.stroke(); }
    }
    for (let k = 0; k < 16; k++) {
      const x = -34 + (k * 23) % 70, y = -84 - ((k * 31) % 66), a = ((k * 13) % 7 - 3) * .4;
      c.fillStyle = k % 3 ? '#4f9a3a' : '#6ab852'; c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 14, 3.4, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(8, 5, 12, 3, .5, 0, TAU); c.fill(); c.restore();
    }
  },
  // cò trắng: cổ dài cong chữ S, mỏ đen, chân đen bàn chân vàng; khi đi cổ nhún, khi đứng yên co một chân và rỉa lông
  ulegret(c, t, moving) {
    const step = moving ? Math.sin(t * 8) : 0, still = !moving, preen = still && Math.sin(t * .9) > .6;
    c.fillStyle = 'rgba(30,50,40,.2)'; ell(c, 0, 1, 12, 3); c.fill();
    c.strokeStyle = '#2b2f36'; c.lineWidth = 1.6; c.beginPath();
    c.moveTo(-2, -16); c.lineTo(-3 + step * 4, 0); if (!still) { c.moveTo(2, -16); c.lineTo(3 - step * 4, 0); } else { c.moveTo(2, -16); c.lineTo(5, -10); c.lineTo(1, -8); } c.stroke();
    c.fillStyle = '#e8c030'; ell(c, -3 + step * 4, 0, 2.4, 1); c.fill(); if (!still) { ell(c, 3 - step * 4, 0, 2.4, 1); c.fill(); }
    const bob = moving ? Math.abs(step) * 1.4 : 0;
    c.save(); c.translate(0, -bob);
    c.fillStyle = '#f8f8f4'; c.beginPath(); c.ellipse(0, -21, 11, 6.4, -.15, 0, TAU); c.fill();
    c.fillStyle = '#e6e8e2'; c.beginPath(); c.moveTo(-8, -20); c.quadraticCurveTo(-18, -18, -20, -14); c.quadraticCurveTo(-12, -16, -6, -17); c.closePath(); c.fill();
    c.strokeStyle = '#f8f8f4'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath();
    if (preen) { c.moveTo(7, -24); c.quadraticCurveTo(14, -30, 6, -30); c.stroke(); c.fillStyle = '#f8f8f4'; circ(c, 4, -28, 3.2); c.fill(); c.strokeStyle = '#2b2f36'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(2, -27); c.lineTo(-4, -23); c.stroke(); }
    else { const nx = moving ? Math.sin(t * 8) * 1.6 : 0; c.moveTo(7, -24); c.quadraticCurveTo(14, -30, 9 + nx, -34); c.quadraticCurveTo(5 + nx, -38, 10 + nx, -42); c.stroke(); c.fillStyle = '#f8f8f4'; circ(c, 11 + nx, -42, 3.4); c.fill(); c.strokeStyle = '#2b2f36'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(13 + nx, -42); c.lineTo(22 + nx, -41); c.stroke(); c.fillStyle = '#1f1a1d'; circ(c, 11.6 + nx, -43, .9); c.fill(); c.fillStyle = '#e8d060'; circ(c, 13 + nx, -43.4, .8); c.fill(); }
    c.restore();
  }
});
