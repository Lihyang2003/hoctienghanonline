// Hình vẽ cho Vùng 33 (Goheung thị trấn vũ trụ đầu xuân): chị Jian kỹ sư tên lửa mặc áo liền quần xanh có phù hiệu,
// anh Ijun nghiên cứu viên AI đeo tai nghe cùng robot Byeori, cô Eungyeong đội trưởng cứu hộ đội mũ cứu hỏa,
// thầy Haneul giáo viên phân hiệu ôm sách, ông Seokho người chỉ huy phóng mặc sơ mi đeo thẻ và tai nghe;
// trung tâm vũ trụ, nhà khoa học vũ trụ mái vòm, mô hình tên lửa, nhà trải nghiệm AI, trạm 119, lò gốm buncheong, phân hiệu ven biển,
// đài ngắm phóng, quán cá thu nướng, cây hoa mơ, cây yuja, bảng đếm ngược, tên lửa phóng thật, chim vành khuyên
Object.assign(LOOK, {
  rocketeerok: { skin: '#f8d5bd', hair: '#2b2128', style: 'pony', top: '#2f5aa8', bot: '#2f5aa8', jumpsuit: '#2f5aa8', lanyard: '#ffd24a', tablet: true },
  mentortak: { skin: '#efc39f', hair: '#3a2420', style: 'short', top: '#7a5ad0', bot: '#2b2f36', glasses: true, headset: true, lanyard: '#5ad1ff' },
  rescuechiefma: { skin: '#e2b08c', hair: '#1f1a1d', style: 'bob', top: '#d9572e', bot: '#2b2f36', jumpsuit: '#d9572e', firehelm: '#e5484d' },
  teachergeum: { skin: '#f1cdb3', hair: '#231c1c', style: 'short', top: '#5aa06a', bot: '#6b5a4a', shirt: true, book: true, lanyard: '#ff9f43' },
  directorban: { skin: '#d9a27a', hair: '#dcd6ce', style: 'short', top: '#ffffff', bot: '#2b3a55', shirt: true, tie: '#2f5aa8', glasses: true, headset: true },
  nrc1: { skin: '#f8d5bd', hair: '#2b2020', style: 'long', top: '#ffd1dc', bot: '#5a6a8a', bag: '#ffffff' },
  nrc2: { skin: '#e2b08c', hair: '#231c1c', style: 'short', top: '#3a5a7a', bot: '#3a4250', pack: '#ff9f43', phone: true },
  nrc3: { skin: '#e8b996', hair: '#1f1a1d', style: 'pony', top: '#8ac9a0', bot: '#2b2f36', pack: '#3f8ee0' },
  nrc4: { skin: '#d9a27a', hair: '#dcd6ce', style: 'bun', top: '#b38cc0', bot: '#5a4a5a', cane: true },
  nrc5: { skin: '#efc39f', hair: '#3a2420', style: 'bob', top: '#ff9f43', bot: '#3a4a6a', bag: '#6b4a30' },
  nrc6: { skin: '#c98f6a', hair: '#2b2020', style: 'short', top: '#e8e2d6', bot: '#4a5a6a', cap: '#2f5aa8' },
  nrc7: { skin: '#f9d8c2', hair: '#2b2020', style: 'pig', top: '#5ad1ff', bot: '#ff9ac1', kid: true },
  nrs1: { skin: '#e8b996', hair: '#3a3030', style: 'bun', top: '#c94a3a', bot: '#3a3440', apron: '#3f6fb0' },
  nrs2: { skin: '#d9a27a', hair: '#9a948a', style: 'short', top: '#8a7a6a', bot: '#4a4038', apron: '#c9a888' },
  nrs3: { skin: '#efc39f', hair: '#231c1c', style: 'short', top: '#d9572e', bot: '#2b2f36', jumpsuit: '#d9572e', firehelm: '#ffd24a' },
  nrk1: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#ffd24a', bot: '#3a5a8a', kid: true },
  nrk2: { skin: '#e8b996', hair: '#1f1a1d', style: 'pig', top: '#ff8aa8', bot: '#5a6a8a', kid: true },
  nrk3: { skin: '#e2b08c', hair: '#3a2420', style: 'short', top: '#5ad18a', bot: '#3a4250', kid: true, cap: '#e5484d' }
});

// thêm đồ: áo liền quần có phù hiệu, mũ cứu hỏa
const _chibiBaseNR = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBaseNR(c, L, dir, t, walk);
  if (!(L.jumpsuit || L.firehelm)) return;
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, by = -bob, hy = -38 - bob;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.jumpsuit) {
    c.fillStyle = shade(L.jumpsuit, -.28); c.fillRect(-7, by - 12, 14, 2.2); c.fillStyle = '#e8ecf0'; c.fillRect(-1.6, by - 12.2, 3.2, 2.6);
    if (!back && !side) { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = .8; c.beginPath(); c.moveTo(0, by - 21); c.lineTo(0, by - 13); c.stroke(); c.fillStyle = '#ffffff'; circ(c, 4.2, by - 18, 2.1); c.fill(); c.fillStyle = '#e5484d'; circ(c, 4.2, by - 18, 1.2); c.fill(); }
    if (back) { c.fillStyle = '#ffffff'; rr(c, -4.6, by - 20, 9.2, 4, 1); c.fill(); }
  }
  if (L.firehelm) {
    const col = L.firehelm;
    c.fillStyle = shade(col, -.25); ell(c, side ? -1.5 : 0, hy - 8, side ? 18 : 17.5, 4.6); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(side ? -1 : 0, hy - 8, 14.4, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = shade(col, .22); c.beginPath(); c.moveTo(-2.4, hy - 22.6); c.lineTo(2.4, hy - 22.6); c.lineTo(3, hy - 9); c.lineTo(-3, hy - 9); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.3)'; ell(c, -7, hy - 16, 3, 4.4); c.fill();
    if (!back) { const x = side ? 8 : 0; c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(x - 4, hy - 16); c.lineTo(x + 4, hy - 16); c.lineTo(x + 3.4, hy - 10); c.lineTo(x, hy - 8); c.lineTo(x - 3.4, hy - 10); c.closePath(); c.fill(); c.fillStyle = '#c9343f'; circ(c, x, hy - 12.8, 1.7); c.fill(); }
  }
  c.restore();
};

// ───── hàm vẽ dùng chung ─────
// tên lửa đẩy: gốc (0,0) ở chân, cao 100 đơn vị nhân s; thân trắng, khoang xanh thẫm, mũi nhọn, bốn vòi phun
function nrRocketBody(c, s) {
  c.save(); c.scale(s, s);
  c.fillStyle = '#5a6270'; for (const x of [-6, 0, 6]) { c.beginPath(); c.moveTo(x - 1.8, -7); c.lineTo(x + 1.8, -7); c.lineTo(x + 3, 0); c.lineTo(x - 3, 0); c.closePath(); c.fill(); }
  c.fillStyle = '#2f4a8a'; c.beginPath(); c.moveTo(-9, -18); c.lineTo(-15, -4); c.lineTo(-9, -7); c.closePath(); c.fill(); c.beginPath(); c.moveTo(9, -18); c.lineTo(15, -4); c.lineTo(9, -7); c.closePath(); c.fill();
  c.fillStyle = '#f4f6f8'; c.fillRect(-9, -52, 18, 46); c.fillStyle = '#2f4a8a'; c.fillRect(-9, -12, 18, 4); c.fillRect(-9, -54, 18, 5);
  c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(-9, -54); c.lineTo(-7.4, -60); c.lineTo(7.4, -60); c.lineTo(9, -54); c.closePath(); c.fill(); c.fillRect(-7.4, -78, 14.8, 18);
  c.fillStyle = '#e5484d'; c.fillRect(-7.4, -64, 14.8, 2.4); c.fillStyle = '#c9ced6'; c.fillRect(-7.4, -79, 14.8, 2);
  c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(-7.4, -79); c.quadraticCurveTo(-7.4, -93, 0, -101); c.quadraticCurveTo(7.4, -93, 7.4, -79); c.closePath(); c.fill();
  c.fillStyle = 'rgba(40,60,100,.16)'; c.beginPath(); c.moveTo(3, -6); c.lineTo(9, -6); c.lineTo(9, -54); c.lineTo(7.4, -60); c.lineTo(7.4, -79); c.quadraticCurveTo(7.4, -93, 0, -101); c.quadraticCurveTo(4, -90, 3.4, -79); c.closePath(); c.fill();
  star(c, -1, -32, 5, 2.2, '#2f4a8a');
  c.restore();
}
function nrFlame(c, s, k) {
  c.save(); c.scale(s, s);
  for (const [w, h, col] of [[11, 46, 'rgba(255,140,40,.85)'], [7.4, 34, '#ffd24a'], [4, 20, '#ffffff']]) { c.fillStyle = col; c.beginPath(); c.moveTo(-w, 0); c.quadraticCurveTo(-w * .8, h * .5 * k, 0, h * k); c.quadraticCurveTo(w * .8, h * .5 * k, w, 0); c.closePath(); c.fill(); }
  c.restore();
}
// robot Byeori: đầu vuông bo tròn màn hình đen mắt sáng, thân trắng, ăng ten ngôi sao, tay vẫy
function nrBot(c, t, s = 1) {
  c.save(); c.scale(s, s); const b = Math.sin(t * 2.4) * 1.2, w = Math.sin(t * 5) * .5;
  c.fillStyle = 'rgba(30,30,50,.2)'; ell(c, 0, 1, 14, 3.6); c.fill();
  c.fillStyle = '#4a4f6a'; rr(c, -10, -6, 20, 6, 3); c.fill();
  c.translate(0, b);
  c.fillStyle = '#f4f6fa'; rr(c, -10, -25, 20, 19, 7); c.fill(); c.fillStyle = 'rgba(60,70,110,.14)'; c.fillRect(4, -23, 5, 15); c.fillStyle = '#7a5ad0'; circ(c, 0, -15, 3.6); c.fill(); c.fillStyle = '#ffffff'; circ(c, 0, -15, 1.6); c.fill();
  c.strokeStyle = '#c9d0de'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-11, -20); c.lineTo(-16, -11); c.stroke(); c.beginPath(); c.moveTo(11, -20); c.lineTo(18, -26 + w * 6); c.stroke(); c.lineCap = 'butt';
  c.fillStyle = '#f4f6fa'; rr(c, -15, -47, 30, 23, 9); c.fill(); c.fillStyle = '#23284a'; rr(c, -12, -44, 24, 16, 6); c.fill();
  c.fillStyle = '#5ad1ff'; const bl = Math.sin(t * 1.3) > .97 ? .6 : 3; ell(c, -5, -37, 2.2, bl); c.fill(); ell(c, 5, -37, 2.2, bl); c.fill(); c.strokeStyle = '#5ad1ff'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, -34, 2.6, .3, Math.PI - .3); c.stroke();
  c.fillStyle = '#c9d0de'; c.fillRect(-.8, -53, 1.6, 6); star(c, 0, -55, 4.4, 2, '#ffd24a');
  c.restore();
}
// Trái Đất nhỏ
function nrEarth(c, x, y, R) {
  c.fillStyle = '#4a9ae0'; circ(c, x, y, R); c.fill(); c.save(); circ(c, x, y, R); c.clip();
  c.fillStyle = '#5ac98a'; for (const [dx, dy, w, h] of [[-.4, -.35, .42, .28], [.35, .2, .34, .4], [-.3, .5, .26, .2], [.5, -.5, .2, .16]]) { ell(c, x + dx * R, y + dy * R, w * R, h * R); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, x - R * .1, y - R * .7, R * .5, R * .12); c.fill(); c.fillStyle = 'rgba(20,40,90,.22)'; ell(c, x + R * .55, y + R * .3, R * .6, R); c.fill(); c.restore();
}
// vệ tinh nhỏ
function nrSat(c, x, y, s, a = 0) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
  for (const k of [-1, 1]) { c.fillStyle = '#2f5ab8'; c.fillRect(k < 0 ? -30 : 10, -6, 20, 12); c.strokeStyle = '#8ab8f0'; c.lineWidth = 1; for (let i = 1; i < 4; i++) { const xx = (k < 0 ? -30 : 10) + i * 5; c.beginPath(); c.moveTo(xx, -6); c.lineTo(xx, 6); c.stroke(); } c.beginPath(); c.moveTo(k < 0 ? -30 : 10, 0); c.lineTo(k < 0 ? -10 : 30, 0); c.stroke(); }
  c.fillStyle = '#e8b83a'; rr(c, -9, -10, 18, 20, 3); c.fill(); c.fillStyle = '#c9922a'; c.fillRect(3, -9, 5, 18); c.fillStyle = '#eef2f6'; c.beginPath(); c.arc(0, 14, 7, Math.PI, 0); c.fill(); c.fillStyle = '#5a6270'; c.fillRect(-.8, 12, 1.6, 7);
  c.restore();
}
// tờ giấy có dòng kẻ
function nrPaper(c, x, y, w, h, n = 4, col = '#ffffff') {
  c.fillStyle = 'rgba(0,0,0,.08)'; rr(c, x + 2, y + 3, w, h, 4); c.fill(); c.fillStyle = col; rr(c, x, y, w, h, 4); c.fill(); c.strokeStyle = 'rgba(80,90,110,.4)'; c.lineWidth = 2;
  for (let i = 0; i < n; i++) { const yy = y + h * (i + 1) / (n + 1); c.beginPath(); c.moveTo(x + w * .16, yy); c.lineTo(x + w * (i % 2 ? .66 : .84), yy); c.stroke(); }
}
// mũi tên đậm
function nrArrow(c, x0, y0, x1, y1, w, col) {
  const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); c.save(); c.translate(x0, y0); c.rotate(a); c.fillStyle = col;
  c.beginPath(); c.moveTo(0, -w / 2); c.lineTo(L - w * 1.4, -w / 2); c.lineTo(L - w * 1.4, -w * 1.2); c.lineTo(L, 0); c.lineTo(L - w * 1.4, w * 1.2); c.lineTo(L - w * 1.4, w / 2); c.lineTo(0, w / 2); c.closePath(); c.fill(); c.restore();
}
// nhà nhỏ trong biểu tượng
function nrHome(c, x, y, w, h, wall, roof) {
  c.fillStyle = wall; c.fillRect(x - w / 2, y - h, w, h); c.fillStyle = roof; c.beginPath(); c.moveTo(x - w * .64, y - h + 1); c.lineTo(x, y - h - w * .42); c.lineTo(x + w * .64, y - h + 1); c.closePath(); c.fill();
  c.fillStyle = '#6b4a30'; c.fillRect(x - w * .1, y - h * .52, w * .22, h * .52); c.fillStyle = '#9cc3dd'; c.fillRect(x - w * .38, y - h * .72, w * .2, h * .26); c.fillRect(x + w * .2, y - h * .72, w * .2, h * .26);
}
// cờ Thái Cực giản lược dùng ở sân trường
const nrTaegeuk = (c, x, y, w) => mpTaegeuk(c, x, y, w);
// hoa mơ năm cánh
function nrBlossom(c, x, y, r, col = '#ffffff') {
  c.fillStyle = col; for (let k = 0; k < 5; k++) { const a = k * TAU / 5 - Math.PI / 2; circ(c, x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, r * .5); c.fill(); }
  c.fillStyle = '#f08aa0'; circ(c, x, y, r * .3); c.fill(); c.fillStyle = '#ffd24a'; circ(c, x, y, r * .14); c.fill();
}

// ───── chu kỳ phóng (64 giây): 0–30 chờ, 30–40 đếm ngược, 40–43 khai hỏa, 43–57 bay lên, 62–64 dựng tên lửa mới ─────
const NRL = { T: 64, ign: 40, go: 43, x: 1525, y: 424 };
const nrLaunchT = t => ((t % NRL.T) + NRL.T) % NRL.T;
const nrRise = u => u < NRL.go ? 0 : 3.6 * (u - NRL.go) * (u - NRL.go);
// tên lửa ở (0,0), kèm lửa phụt khi khai hỏa
function nrLaunchRocket(c, u, t) {
  if (u > 57 && u < 62) return;
  c.save(); if (u >= 62) c.globalAlpha = Math.min(1, (u - 62) / 1.6);
  if (u >= NRL.ign && u < 57) { c.translate(Math.sin(t * 60) * .5, 0); nrFlame(c, .8, (u < NRL.go ? .35 + (u - NRL.ign) * .2 : 1.25) * (1 + Math.sin(t * 41) * .12)); }
  nrRocketBody(c, .8); c.restore();
  if (u < NRL.ign) { c.fillStyle = 'rgba(255,255,255,.5)'; for (let k = 0; k < 4; k++) { const p = (t * .5 + k * .25) % 1; c.globalAlpha = (1 - p) * .6; circ(c, 9 + p * 16, -40 + k * 6 + p * 8, 2 + p * 5); c.fill(); } c.globalAlpha = 1; }
}
// khói dưới bệ và vệt khói dọc đường bay
function nrLaunchSmoke(c, u) {
  if (u < NRL.ign || u > 63) return;
  const fade = u > 57 ? Math.max(0, 1 - (u - 57) / 6) : 1;
  for (let k = 0; k < 26; k++) {
    const born = NRL.ign + k * .22, age = u - born; if (age < 0) continue;
    const s = k % 2 ? 1 : -1, d = Math.min(96, age * (10 + (k * 7) % 12)), r = 7 + Math.min(20, age * 2.6);
    c.globalAlpha = Math.max(0, .8 - age * .045) * fade; c.fillStyle = k % 3 ? '#ffffff' : '#f3e2d2'; circ(c, s * d, -4 - ((k * 5) % 9) - age * .9, r); c.fill();
  }
  for (let k = 0; k < 34; k++) {
    const born = NRL.go + .6 + k * .3, age = u - born; if (age < 0) break; const y = -nrRise(born) + 6; if (y < -560) break;
    c.globalAlpha = Math.max(0, .85 - age * .075) * fade; if (c.globalAlpha <= 0) continue; c.fillStyle = age < .8 ? '#ffe6b8' : '#ffffff'; circ(c, Math.sin(k * 1.7) * (2 + age * 1.1), y - age * .6, 5 + Math.min(18, age * 2.3)); c.fill();
  }
  c.globalAlpha = 1;
}
// bảng đếm ngược ở lan can: chỉ hiện số
function nrCountBoard(c, u) {
  c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 2, 30, 4); c.fill(); c.fillStyle = '#5a6270'; c.fillRect(-22, -40, 4, 40); c.fillRect(18, -40, 4, 40);
  c.fillStyle = '#2b2f36'; rr(c, -40, -84, 80, 46, 5); c.fill(); c.fillStyle = '#10142a'; rr(c, -36, -80, 72, 38, 3); c.fill();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `22px ${KFONT}`;
  if (u < NRL.go) { const n = Math.ceil(NRL.go - u); c.fillStyle = n <= 10 ? '#ff6a4a' : '#ffd24a'; c.fillText('T-' + String(n).padStart(2, '0'), 0, -60); }
  else if (u < 62) { c.fillStyle = '#5ad18a'; nrArrow(c, 0, -46, 0, -76, 9, '#5ad18a'); for (const x of [-24, 24]) star(c, x, -61, 7, 3, '#ffd24a'); }
  else { c.fillStyle = '#5ad1ff'; for (const x of [-16, 0, 16]) { circ(c, x, -61, 3); c.fill(); } }
}

Object.assign(ICONS, {
  // ── Phát triển vũ trụ ──
  nrspacedev(c) {
    c.fillStyle = '#23305a'; rr(c, 8, 8, 104, 100, 16); c.fill(); c.fillStyle = '#ffffff'; for (const [x, y, r] of [[22, 24, 1.6], [96, 20, 2], [88, 58, 1.4], [30, 60, 1.6], [70, 16, 1.4], [18, 88, 1.4], [102, 86, 1.6]]) { circ(c, x, y, r); c.fill(); }
    nrEarth(c, 34, 88, 26); nrSat(c, 32, 38, .6, -.4); c.save(); c.translate(70, 88); c.rotate(.42); nrFlame(c, .7, .6); nrRocketBody(c, .74); c.restore();
  },
  nrlauncher(c) { shadow(c, 34, 112); c.fillStyle = '#9aa3ad'; c.fillRect(28, 104, 64, 6); c.fillStyle = '#c9573a'; c.fillRect(30, 20, 8, 84); c.strokeStyle = '#8a3a24'; c.lineWidth = 1.6; for (let y = 24; y < 100; y += 12) { c.beginPath(); c.moveTo(30, y); c.lineTo(38, y + 12); c.moveTo(38, y); c.lineTo(30, y + 12); c.stroke(); } c.fillStyle = '#c9573a'; c.fillRect(38, 40, 16, 4); c.fillRect(38, 66, 16, 4); c.save(); c.translate(64, 104); nrRocketBody(c, .98); c.restore(); },
  nrsatellite(c) { c.fillStyle = '#e8f2fb'; circ(c, 60, 60, 52); c.fill(); nrSat(c, 60, 50, 1.5, -.35); c.strokeStyle = '#3f8ee0'; c.lineWidth = 3; for (const r of [10, 18, 26]) { c.beginPath(); c.arc(66, 82, r, .5, 1.5); c.stroke(); } },
  nrorbit(c) { c.fillStyle = '#23305a'; rr(c, 6, 10, 108, 96, 16); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 2.6; c.setLineDash([7, 5]); c.beginPath(); c.ellipse(60, 58, 46, 20, -.3, Math.PI, TAU); c.stroke(); nrEarth(c, 60, 58, 24); c.beginPath(); c.ellipse(60, 58, 46, 20, -.3, 0, Math.PI); c.stroke(); c.setLineDash([]); nrSat(c, 98, 57, .5, .8); },
  nrfuel(c) { shadow(c, 40, 112); c.fillStyle = '#e8913a'; rr(c, 24, 24, 52, 84, 12); c.fill(); c.fillStyle = 'rgba(0,0,0,.12)'; rr(c, 60, 24, 16, 84, 10); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(24, 46, 52, 34); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(50, 48); c.quadraticCurveTo(64, 62, 58, 72); c.quadraticCurveTo(50, 80, 42, 72); c.quadraticCurveTo(36, 62, 50, 48); c.fill(); c.fillStyle = '#ffd24a'; ell(c, 50, 70, 5, 6); c.fill(); c.fillStyle = '#5a6270'; c.fillRect(42, 14, 16, 12); c.strokeStyle = '#3a3f48'; c.lineWidth = 5; c.beginPath(); c.moveTo(76, 40); c.quadraticCurveTo(100, 40, 98, 66); c.quadraticCurveTo(96, 86, 104, 96); c.stroke(); c.fillStyle = '#3a3f48'; rr(c, 96, 92, 16, 10, 3); c.fill(); },
  nrignite(c) { c.fillStyle = '#fff1e0'; circ(c, 60, 58, 52); c.fill(); c.fillStyle = '#5a6270'; c.beginPath(); c.moveTo(46, 12); c.lineTo(74, 12); c.lineTo(84, 42); c.lineTo(36, 42); c.closePath(); c.fill(); c.fillStyle = '#7a8290'; c.fillRect(40, 8, 40, 8); c.save(); c.translate(60, 42); nrFlame(c, 2, .72); c.restore(); c.fillStyle = '#ffffff'; for (const [x, r] of [[24, 12], [40, 10], [80, 11], [98, 12]]) { circ(c, x, 104, r); c.fill(); } },
  nrcomm(c) { shadow(c, 40, 112); c.fillStyle = '#7a8692'; c.beginPath(); c.moveTo(44, 108); c.lineTo(54, 72); c.lineTo(62, 72); c.lineTo(72, 108); c.closePath(); c.fill(); c.save(); c.translate(56, 62); c.rotate(-.7); c.fillStyle = '#eef2f6'; c.beginPath(); c.arc(0, 0, 30, 0, Math.PI); c.closePath(); c.fill(); c.fillStyle = '#c9d2dc'; ell(c, 0, 0, 30, 7); c.fill(); c.fillStyle = '#5a6270'; c.fillRect(-1.4, -20, 2.8, 20); circ(c, 0, -21, 3.6); c.fill(); c.restore(); c.strokeStyle = '#3f8ee0'; c.lineWidth = 3.6; for (const r of [14, 24, 34]) { c.beginPath(); c.arc(38, 44, r, Math.PI * 1.08, Math.PI * 1.42); c.stroke(); } nrSat(c, 94, 24, .62, .5); },
  nrlocal(c) { shadow(c, 46, 112); c.fillStyle = '#5a6a8a'; c.save(); c.translate(48, 60); for (let k = 0; k < 8; k++) { c.rotate(TAU / 8); rr(c, -7, -40, 14, 16, 3); c.fill(); } circ(c, 0, 0, 30); c.fill(); c.restore(); c.fillStyle = '#ffffff'; circ(c, 48, 60, 20); c.fill(); nrTaegeuk(c, 32, 49, 32); c.fillStyle = '#5ac98a'; circ(c, 90, 88, 19); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(81, 88); c.lineTo(88, 96); c.lineTo(100, 80); c.stroke(); c.lineCap = 'butt'; },
  nrleap(c) { shadow(c, 48, 112); c.fillStyle = '#c9d2dc'; for (const [x, h] of [[14, 14], [38, 26], [62, 40]]) { rr(c, x, 108 - h, 20, h, 3); c.fill(); } c.strokeStyle = '#ff9f43'; c.lineWidth = 4; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(24, 84); c.quadraticCurveTo(50, 20, 84, 34); c.stroke(); c.setLineDash([]); cjMan(c, 90, 26, '#3f8ee0', '#f8d5bd', '#2b2020', 1.15); c.strokeStyle = '#f8d5bd'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(82, 42); c.lineTo(70, 28); c.moveTo(98, 42); c.lineTo(110, 28); c.stroke(); c.strokeStyle = '#2b3a55'; c.beginPath(); c.moveTo(85, 54); c.lineTo(76, 68); c.moveTo(95, 54); c.lineTo(108, 62); c.stroke(); c.lineCap = 'butt'; star(c, 28, 26, 10, 4.4, '#ffd24a'); },

  // ── Trí tuệ nhân tạo và xã hội ──
  nralgo(c) { c.fillStyle = '#eef1fb'; rr(c, 8, 8, 104, 102, 14); c.fill(); c.strokeStyle = '#7a86a8'; c.lineWidth = 3; for (const p of [[60, 30, 60, 44], [60, 72, 32, 84], [60, 72, 88, 84]]) { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.stroke(); } c.fillStyle = '#5ac98a'; rr(c, 38, 14, 44, 17, 8); c.fill(); c.fillStyle = '#ffb83a'; c.beginPath(); c.moveTo(60, 40); c.lineTo(86, 57); c.lineTo(60, 74); c.lineTo(34, 57); c.closePath(); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, 14, 84, 38, 18, 4); c.fill(); c.fillStyle = '#e56a8a'; rr(c, 68, 84, 38, 18, 4); c.fill(); c.fillStyle = '#ffffff'; c.font = `17px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 60, 58); },
  nrgenai(c) { shadow(c, 46, 112); c.save(); c.translate(38, 106); nrBot(c, 0, 1.5); c.restore(); c.fillStyle = '#8a5a3a'; c.fillRect(70, 26, 42, 52); c.fillStyle = '#ffffff'; c.fillRect(74, 30, 34, 44); c.fillStyle = '#9cd0f0'; c.fillRect(74, 30, 34, 26); c.fillStyle = '#ffd24a'; circ(c, 98, 40, 5); c.fill(); c.fillStyle = '#5ac98a'; c.beginPath(); c.moveTo(74, 62); c.lineTo(86, 46); c.lineTo(96, 58); c.lineTo(102, 52); c.lineTo(108, 60); c.lineTo(108, 74); c.lineTo(74, 74); c.closePath(); c.fill(); for (const [x, y, r] of [[78, 14, 7], [100, 14, 5], [62, 20, 4]]) star(c, x, y, r, r * .4, '#ffb83a'); c.fillStyle = '#8a5a3a'; c.fillRect(74, 78, 4, 30); c.fillRect(104, 78, 4, 30); },
  nrjudge(c) { shadow(c, 44, 112); cjMan(c, 60, 62, '#5a6a8a', '#f1cdb3', '#2b2020', 1.7); c.strokeStyle = '#8a94a6'; c.lineWidth = 3; c.beginPath(); c.moveTo(44, 44); c.quadraticCurveTo(30, 40, 26, 34); c.moveTo(76, 44); c.quadraticCurveTo(90, 40, 94, 34); c.stroke(); c.fillStyle = '#5ac98a'; circ(c, 24, 22, 16); c.fill(); c.fillStyle = '#e5484d'; circ(c, 96, 22, 16); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 4.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(17, 22); c.lineTo(23, 28); c.lineTo(32, 15); c.moveTo(90, 16); c.lineTo(102, 28); c.moveTo(102, 16); c.lineTo(90, 28); c.stroke(); c.lineCap = 'butt'; },
  nrerror(c) { shadow(c, 46, 112); c.fillStyle = '#3a4258'; rr(c, 10, 18, 100, 68, 7); c.fill(); c.fillStyle = '#e8f0fa'; c.fillRect(16, 24, 88, 56); c.fillStyle = '#5a6278'; c.fillRect(52, 86, 16, 12); c.fillRect(38, 98, 44, 7); c.fillStyle = '#ffb83a'; c.beginPath(); c.moveTo(60, 29); c.lineTo(86, 73); c.lineTo(34, 73); c.closePath(); c.fill(); c.fillStyle = '#3a2a10'; rr(c, 57, 42, 6, 17, 3); c.fill(); circ(c, 60, 65.5, 3.4); c.fill(); },
  nrwatch(c) { shadow(c, 44, 112); c.fillStyle = '#7a8692'; c.fillRect(12, 14, 9, 94); c.fillRect(12, 26, 32, 6); c.save(); c.translate(54, 36); c.rotate(.22); c.fillStyle = '#f4f6f8'; rr(c, -18, -13, 52, 26, 6); c.fill(); c.fillStyle = '#3a3f48'; rr(c, 28, -11, 10, 22, 3); c.fill(); c.fillStyle = '#e5484d'; circ(c, -9, -5, 3); c.fill(); c.restore(); c.fillStyle = 'rgba(255,90,80,.2)'; c.beginPath(); c.moveTo(88, 46); c.lineTo(112, 104); c.lineTo(38, 104); c.closePath(); c.fill(); cjMan(c, 74, 78, '#3f8ee0', '#efc39f', '#2b2020', 1); },
  nrdepend(c) { shadow(c, 48, 112); c.save(); c.translate(78, 107); nrBot(c, 0, 1.55); c.restore(); c.save(); c.translate(36, 66); c.rotate(.4); cjMan(c, 0, -8, '#ff9f43', '#f8d5bd', '#3a2420', 1.35); c.fillStyle = '#3a4a6a'; rr(c, -12, 20, 9, 26, 4); c.fill(); rr(c, 1, 20, 9, 26, 4); c.fill(); c.restore(); c.fillStyle = '#7a86a8'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.fillText('z', 26, 28); c.fillText('Z', 38, 17); },
  nrregulate(c) { shadow(c, 44, 112); nrPaper(c, 24, 12, 66, 88, 5); c.fillStyle = '#3f6fb0'; c.fillRect(24, 14, 66, 12); c.fillStyle = '#e5484d'; circ(c, 84, 84, 25); c.fill(); c.fillStyle = '#ffffff'; circ(c, 84, 84, 18); c.fill(); c.save(); c.translate(84, 84); c.rotate(.78); c.fillStyle = '#e5484d'; c.fillRect(-20, -4, 40, 8); c.restore(); },
  nrclear(c) { c.fillStyle = '#e6f4fa'; circ(c, 58, 56, 50); c.fill(); c.fillStyle = 'rgba(120,190,225,.4)'; rr(c, 24, 32, 56, 56, 5); c.fill(); c.strokeStyle = '#5aa6cc'; c.lineWidth = 3; rr(c, 24, 32, 56, 56, 5); c.stroke(); nrPaper(c, 36, 42, 32, 38, 3); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 4; c.beginPath(); c.moveTo(30, 54); c.lineTo(44, 38); c.stroke(); c.strokeStyle = '#6b4a30'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(94, 88); c.lineTo(108, 104); c.stroke(); c.lineCap = 'butt'; c.strokeStyle = '#3a4258'; c.lineWidth = 5; circ(c, 82, 74, 17); c.fillStyle = 'rgba(255,255,255,.45)'; c.fill(); c.stroke(); },
  nrcreative(c) { c.fillStyle = '#fff6d8'; circ(c, 60, 54, 50); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 60, 48, 27); c.fill(); c.beginPath(); c.moveTo(44, 66); c.lineTo(76, 66); c.lineTo(71, 82); c.lineTo(49, 82); c.closePath(); c.fill(); c.fillStyle = '#8a94a6'; rr(c, 48, 82, 24, 7, 3); c.fill(); rr(c, 50, 91, 20, 6, 3); c.fill(); for (const [x, y, col] of [[50, 42, '#e5484d'], [70, 40, '#3f8ee0'], [60, 56, '#5ac98a']]) { c.fillStyle = col; circ(c, x, y, 6.4); c.fill(); } c.strokeStyle = '#ffb83a'; c.lineWidth = 4; c.lineCap = 'round'; for (const a of [-2.7, -2.1, -1.57, -1.04, -.44]) { c.beginPath(); c.moveTo(60 + Math.cos(a) * 34, 48 + Math.sin(a) * 34); c.lineTo(60 + Math.cos(a) * 43, 48 + Math.sin(a) * 43); c.stroke(); } c.lineCap = 'butt'; },

  // ── Thảm họa và an toàn ──
  nrdisaster(c) { c.fillStyle = '#5a6478'; rr(c, 6, 8, 108, 102, 14); c.fill(); c.fillStyle = '#8a94a6'; for (const [x, y, r] of [[36, 30, 14], [54, 24, 18], [76, 28, 16], [92, 34, 11]]) { circ(c, x, y, r); c.fill(); } c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(66, 36); c.lineTo(52, 60); c.lineTo(62, 60); c.lineTo(56, 80); c.lineTo(76, 54); c.lineTo(66, 54); c.lineTo(74, 36); c.closePath(); c.fill(); c.save(); c.translate(32, 92); c.rotate(-.16); nrHome(c, 0, 0, 28, 20, '#f4efe4', '#c9573a'); c.restore(); c.fillStyle = '#4a9ae0'; c.beginPath(); c.moveTo(6, 96); for (let x = 6; x <= 114; x += 6) c.lineTo(x, 92 + Math.sin(x / 9) * 4); c.lineTo(114, 104); c.quadraticCurveTo(112, 110, 100, 110); c.lineTo(20, 110); c.quadraticCurveTo(8, 110, 6, 100); c.closePath(); c.fill(); },
  nrquake(c) { shadow(c, 50, 114); c.save(); c.translate(38, 84); c.rotate(-.14); nrHome(c, 0, 0, 40, 34, '#f4e6d0', '#c9573a'); c.restore(); c.save(); c.translate(86, 86); c.rotate(.16); nrHome(c, 0, 0, 34, 42, '#dfe7ef', '#4a6a9a'); c.restore(); c.fillStyle = '#a8794a'; c.fillRect(6, 86, 108, 22); c.fillStyle = '#3a2418'; c.beginPath(); c.moveTo(56, 84); c.lineTo(66, 84); c.lineTo(60, 92); c.lineTo(68, 98); c.lineTo(62, 108); c.lineTo(54, 108); c.lineTo(60, 99); c.lineTo(52, 93); c.closePath(); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 3.6; c.beginPath(); c.moveTo(18, 16); c.lineTo(32, 16); c.lineTo(38, 6); c.lineTo(48, 28); c.lineTo(58, 4); c.lineTo(68, 26); c.lineTo(76, 12); c.lineTo(82, 16); c.lineTo(102, 16); c.stroke(); },
  nrdrill(c) { shadow(c, 50, 112); for (const [x, y, col, sk] of [[28, 58, '#ffd24a', '#f9d8c2'], [58, 58, '#ff8aa8', '#efc39f'], [88, 58, '#5ad18a', '#e2b08c']]) { cjMan(c, x, y, col, sk, '#2b2020', 1.25); c.fillStyle = '#e8913a'; ell(c, x, y - 11, 13, 5); c.fill(); c.fillStyle = '#ffb83a'; rr(c, x - 12, y - 20, 24, 9, 4); c.fill(); c.fillStyle = '#3a4a6a'; c.fillRect(x - 8, y + 28, 6, 18); c.fillRect(x + 2, y + 28, 6, 18); } nrArrow(c, 24, 18, 98, 18, 10, '#5ac98a'); },
  nrshelter(c) { shadow(c, 46, 112); c.fillStyle = '#2f9a5a'; rr(c, 14, 12, 92, 92, 10); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 22); c.lineTo(98, 50); c.lineTo(88, 50); c.lineTo(88, 94); c.lineTo(32, 94); c.lineTo(32, 50); c.lineTo(22, 50); c.closePath(); c.fill(); c.fillStyle = '#2f9a5a'; circ(c, 58, 52, 6.4); c.fill(); c.strokeStyle = '#2f9a5a'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(56, 62); c.lineTo(52, 76); c.lineTo(62, 82); c.lineTo(58, 91); c.moveTo(52, 76); c.lineTo(42, 86); c.moveTo(56, 64); c.lineTo(68, 70); c.moveTo(56, 64); c.lineTo(44, 68); c.stroke(); c.lineCap = 'butt'; c.lineJoin = 'miter'; },
  nrmanual(c) { shadow(c, 42, 112); c.fillStyle = '#c9343f'; rr(c, 24, 12, 72, 94, 5); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(90, 16, 5, 86); c.fillStyle = '#a82a34'; c.fillRect(24, 12, 9, 94); c.fillStyle = '#ffffff'; rr(c, 42, 24, 44, 30, 3); c.fill(); c.fillStyle = '#c9343f'; c.beginPath(); c.moveTo(64, 28); c.lineTo(77, 50); c.lineTo(51, 50); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(62.6, 35, 3, 8); circ(c, 64, 46.4, 1.7); c.fill(); for (let k = 0; k < 3; k++) { rr(c, 42, 64 + k * 12, 7, 7, 1.5); c.fill(); c.fillRect(53, 66 + k * 12, 32 - k * 5, 3); } },
  nrvictim(c) { shadow(c, 48, 112); c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(60, 10); c.lineTo(114, 92); c.lineTo(6, 92); c.closePath(); c.fill(); c.fillStyle = '#d97a24'; c.beginPath(); c.moveTo(60, 10); c.lineTo(114, 92); c.lineTo(82, 92); c.closePath(); c.fill(); c.fillStyle = '#5a3418'; c.beginPath(); c.moveTo(60, 34); c.lineTo(84, 92); c.lineTo(36, 92); c.closePath(); c.fill(); cjMan(c, 48, 72, '#8a94a6', '#efc39f', '#dcd6ce', 1.15); cjMan(c, 71, 79, '#5aa6cc', '#f9d8c2', '#2b2020', .9); c.fillStyle = '#c9a888'; c.fillRect(28, 94, 64, 14); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(28, 100, 64, 3); },
  nrrelief(c) { shadow(c, 46, 112); c.fillStyle = '#c99a62'; c.fillRect(18, 48, 84, 58); c.fillStyle = '#b08450'; c.beginPath(); c.moveTo(18, 48); c.lineTo(6, 36); c.lineTo(44, 36); c.lineTo(52, 48); c.closePath(); c.fill(); c.beginPath(); c.moveTo(102, 48); c.lineTo(114, 36); c.lineTo(76, 36); c.lineTo(68, 48); c.closePath(); c.fill(); c.fillStyle = '#9cd0f0'; rr(c, 34, 16, 13, 34, 4); c.fill(); c.fillStyle = '#3f8ee0'; c.fillRect(36, 11, 9, 7); c.fillRect(34, 28, 13, 8); c.fillStyle = '#e56a8a'; rr(c, 52, 28, 22, 22, 5); c.fill(); c.fillStyle = '#ffd24a'; rr(c, 77, 22, 14, 28, 3); c.fill(); c.fillStyle = '#c99a62'; c.fillRect(18, 48, 84, 10); c.fillStyle = '#ffffff'; circ(c, 60, 80, 17); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 91); c.bezierCurveTo(42, 78, 50, 66, 60, 75); c.bezierCurveTo(70, 66, 78, 78, 60, 91); c.fill(); },
  nrrebuild(c) { shadow(c, 48, 112); nrHome(c, 56, 104, 64, 50, '#f4e6d0', '#4a8a6a'); c.strokeStyle = '#c9922a'; c.lineWidth = 3; for (const x of [84, 104]) { c.beginPath(); c.moveTo(x, 106); c.lineTo(x, 30); c.stroke(); } for (const y of [44, 66, 88]) { c.beginPath(); c.moveTo(80, y); c.lineTo(108, y); c.stroke(); } c.beginPath(); c.moveTo(84, 88); c.lineTo(104, 66); c.stroke(); c.save(); c.translate(26, 34); c.rotate(-.6); c.fillStyle = '#8a5a3a'; c.fillRect(-3, -4, 6, 34); c.fillStyle = '#5a6270'; rr(c, -14, -14, 28, 12, 3); c.fill(); c.restore(); cjMan(c, 94, 20, '#ff9f43', '#efc39f', '#ffd24a', .9); },
  nrcareless(c) { shadow(c, 48, 112); c.fillStyle = '#8a94a6'; c.fillRect(8, 92, 104, 14); cjMan(c, 42, 48, '#5aa6cc', '#f8d5bd', '#3a2420', 1.5); c.fillStyle = '#2b3a55'; c.fillRect(32, 80, 8, 14); c.fillRect(45, 80, 8, 14); c.fillStyle = '#2b2f36'; rr(c, 56, 66, 8, 13, 2); c.fill(); c.strokeStyle = '#2b2020'; c.lineWidth = 1.8; c.beginPath(); c.arc(42, 50, 5, .3, Math.PI - .3); c.stroke(); c.fillStyle = '#3a3f48'; c.fillRect(74, 90, 32, 6); c.fillStyle = '#1f2228'; ell(c, 90, 94, 17, 6); c.fill(); c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(90, 20); c.lineTo(110, 54); c.lineTo(70, 54); c.closePath(); c.fill(); c.fillStyle = '#3a2a10'; rr(c, 87.6, 30, 5, 13, 2.4); c.fill(); circ(c, 90, 48.5, 2.8); c.fill(); c.strokeStyle = '#7a86a8'; c.lineWidth = 3; c.beginPath(); c.arc(16, 22, 5, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(21, 23); c.lineTo(24, 34); c.stroke(); c.fillStyle = '#7a86a8'; ell(c, 20, 35, 4.6, 3.4); c.fill(); },

  // ── Chế độ giáo dục ──
  nrpublic(c) { shadow(c, 50, 112); c.fillStyle = '#f4ead4'; c.fillRect(14, 54, 92, 52); c.fillStyle = '#e6d8b8'; c.fillRect(42, 38, 36, 68); c.fillStyle = '#4a8a6a'; c.beginPath(); c.moveTo(36, 40); c.lineTo(60, 22); c.lineTo(84, 40); c.closePath(); c.fill(); c.fillRect(10, 50, 32, 6); c.fillRect(78, 50, 32, 6); c.fillStyle = '#ffffff'; circ(c, 60, 52, 9); c.fill(); c.strokeStyle = '#2b2f36'; c.lineWidth = 2; c.beginPath(); c.moveTo(60, 46); c.lineTo(60, 52); c.lineTo(64.6, 54); c.stroke(); c.fillStyle = '#7ab8dc'; for (const x of [20, 88]) for (const y of [64, 84]) c.fillRect(x, y, 13, 12); c.fillStyle = '#8a5a3a'; rr(c, 50, 74, 20, 32, 3); c.fill(); c.fillStyle = '#7a8692'; c.fillRect(59, 3, 2, 20); nrTaegeuk(c, 61, 4, 20); },
  nrprivate(c) { shadow(c, 48, 112); c.fillStyle = '#2f5a48'; rr(c, 10, 10, 72, 48, 5); c.fill(); c.strokeStyle = '#b08450'; c.lineWidth = 4; rr(c, 10, 10, 72, 48, 5); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(20, 24); c.lineTo(48, 24); c.moveTo(20, 34); c.lineTo(40, 34); c.moveTo(20, 44); c.lineTo(52, 44); c.stroke(); cjMan(c, 90, 44, '#7a5ad0', '#efc39f', '#2b2020', 1.4); cjMan(c, 38, 76, '#ffd24a', '#f9d8c2', '#3a2420', 1.1); c.fillStyle = '#c9a070'; c.fillRect(16, 94, 50, 7); c.fillRect(20, 101, 4, 9); c.fillRect(58, 101, 4, 9); c.fillStyle = '#ffd24a'; circ(c, 100, 96, 11); c.fill(); c.fillStyle = '#c9922a'; c.font = `13px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 100, 97); },
  nrentrance(c) { shadow(c, 46, 112); nrPaper(c, 16, 14, 68, 90, 0); c.fillStyle = '#e5484d'; c.font = `20px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('100', 62, 28); for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) { c.strokeStyle = '#7a86a8'; c.lineWidth = 1.6; circ(c, 30 + k * 13, 46 + r * 11.4, 4); c.stroke(); if (k === (r * 3 + 1) % 4) { c.fillStyle = '#2b2f36'; circ(c, 30 + k * 13, 46 + r * 11.4, 4); c.fill(); } } c.save(); c.translate(92, 62); c.rotate(.5); c.fillStyle = '#ffb83a'; c.fillRect(-5, -36, 10, 56); c.fillStyle = '#f4d8b0'; c.beginPath(); c.moveTo(-5, 20); c.lineTo(5, 20); c.lineTo(0, 32); c.closePath(); c.fill(); c.fillStyle = '#2b2f36'; c.beginPath(); c.moveTo(-1.8, 28); c.lineTo(1.8, 28); c.lineTo(0, 32); c.closePath(); c.fill(); c.fillStyle = '#e56a8a'; c.fillRect(-5, -42, 10, 8); c.restore(); },
  nrcram(c) { shadow(c, 46, 112); c.fillStyle = '#f1cdb3'; circ(c, 58, 78, 27); c.fill(); c.fillStyle = '#2b2020'; c.beginPath(); c.arc(58, 76, 28, Math.PI * .96, Math.PI * 1.32); c.lineTo(58, 70); c.closePath(); c.fill(); c.beginPath(); c.arc(58, 76, 28, Math.PI * 1.68, Math.PI * 2.04); c.lineTo(58, 70); c.closePath(); c.fill(); c.strokeStyle = '#2b2020'; c.lineWidth = 2.4; for (const x of [47, 69]) { c.beginPath(); c.arc(x, 82, 4.4, 0, TAU); c.stroke(); } c.beginPath(); c.moveTo(50, 95); c.quadraticCurveTo(54, 91, 58, 95); c.quadraticCurveTo(62, 99, 66, 95); c.stroke(); c.fillStyle = '#c9d2dc'; c.beginPath(); c.moveTo(36, 26); c.lineTo(80, 26); c.lineTo(65, 46); c.lineTo(65, 58); c.lineTo(51, 58); c.lineTo(51, 46); c.closePath(); c.fill(); for (const [x, y, a, col] of [[42, 14, -.3, '#e5484d'], [60, 8, .15, '#3f8ee0'], [78, 15, .4, '#5ac98a'], [58, 22, -.1, '#ffb83a']]) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.fillRect(-9, -6, 18, 12); c.fillStyle = '#ffffff'; c.fillRect(6, -5, 2.4, 10); c.restore(); } },
  nrdebate(c) { shadow(c, 50, 112); cjMan(c, 26, 66, '#3f8ee0', '#f8d5bd', '#2b2020', 1.45); cjMan(c, 94, 66, '#e56a8a', '#d9a27a', '#3a2420', 1.45); c.fillStyle = '#a8794a'; ell(c, 60, 104, 40, 7); c.fill(); c.fillStyle = '#d8eaff'; rr(c, 8, 12, 50, 32, 10); c.fill(); c.beginPath(); c.moveTo(20, 42); c.lineTo(24, 54); c.lineTo(34, 42); c.fill(); c.fillStyle = '#ffe0ea'; rr(c, 62, 18, 50, 28, 10); c.fill(); c.beginPath(); c.moveTo(88, 44); c.lineTo(97, 55); c.lineTo(100, 44); c.fill(); c.fillStyle = '#3f8ee0'; for (const x of [22, 33, 44]) { circ(c, x, 28, 3.6); c.fill(); } c.fillStyle = '#e56a8a'; rr(c, 84.6, 23, 5, 12, 2.4); c.fill(); circ(c, 87, 40, 2.7); c.fill(); },
  nraptitude(c) { c.fillStyle = '#f3eefb'; circ(c, 60, 60, 52); c.fill(); cjMan(c, 60, 50, '#7a5ad0', '#f1cdb3', '#2b2020', 1.6); for (const [x, y, f] of [[22, 30, 0], [98, 30, 1], [18, 80, 2], [102, 80, 3]]) { c.fillStyle = '#ffffff'; circ(c, x, y, 15); c.fill(); if (f === 0) { c.fillStyle = '#e5484d'; ell(c, x - 3, y + 6, 4.4, 3.4); c.fill(); c.fillRect(x, y - 8, 2, 14); c.beginPath(); c.moveTo(x + 2, y - 8); c.quadraticCurveTo(x + 9, y - 4, x + 5, y + 2); c.lineTo(x + 2, y - 3); c.fill(); } else if (f === 1) { c.fillStyle = '#3f8ee0'; circ(c, x, y, 9); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x + 9, y); c.moveTo(x, y - 9); c.lineTo(x, y + 9); c.stroke(); } else if (f === 2) { c.fillStyle = '#c99a62'; ell(c, x, y, 10, 8); c.fill(); for (const [dx, dy, col] of [[-5, -2, '#e5484d'], [0, -4, '#ffd24a'], [5, -1, '#3f8ee0'], [2, 4, '#5ac98a']]) { c.fillStyle = col; circ(c, x + dx, y + dy, 2.2); c.fill(); } } else { c.save(); c.translate(x, y + 10); nrRocketBody(c, .2); c.restore(); } } },
  nrcareer(c) { shadow(c, 46, 112); c.fillStyle = '#c9e2b8'; c.fillRect(6, 88, 108, 20); c.fillStyle = '#e8d8b0'; c.beginPath(); c.moveTo(46, 108); c.lineTo(74, 108); c.lineTo(66, 88); c.lineTo(54, 88); c.closePath(); c.fill(); c.fillStyle = '#8a5a3a'; c.fillRect(56, 10, 8, 82); for (const [y, dir, col] of [[18, 1, '#3f8ee0'], [38, -1, '#ff9f43'], [58, 1, '#5ac98a']]) { c.fillStyle = col; c.beginPath(); const x0 = 60 - dir * 12, x1 = 60 + dir * 40; c.moveTo(x0, y); c.lineTo(x1, y); c.lineTo(x1 + dir * 10, y + 8); c.lineTo(x1, y + 16); c.lineTo(x0, y + 16); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(Math.min(60 + dir * 6, 60 + dir * 34), y + 6.4, 28, 3.4); } cjMan(c, 26, 74, '#e56a8a', '#f8d5bd', '#2b2020', 1.05); },
  nrclosed(c) { shadow(c, 50, 112); c.fillStyle = '#c9c4b8'; c.fillRect(14, 52, 92, 54); c.fillStyle = '#8a8478'; c.beginPath(); c.moveTo(8, 54); c.lineTo(60, 28); c.lineTo(112, 54); c.closePath(); c.fill(); c.fillStyle = '#5a5a60'; for (const x of [22, 84]) c.fillRect(x, 64, 15, 15); c.strokeStyle = '#a89a7a'; c.lineWidth = 3; for (const x of [22, 84]) { c.beginPath(); c.moveTo(x, 64); c.lineTo(x + 15, 79); c.moveTo(x + 15, 64); c.lineTo(x, 79); c.stroke(); } c.fillStyle = '#6b5a4a'; c.fillRect(48, 68, 24, 38); c.strokeStyle = '#7a8692'; c.lineWidth = 3; c.beginPath(); c.moveTo(48, 78); c.lineTo(72, 92); c.moveTo(72, 78); c.lineTo(48, 92); c.stroke(); c.fillStyle = '#d9a020'; rr(c, 54, 80, 12, 11, 2); c.fill(); c.strokeStyle = '#d9a020'; c.lineWidth = 2.4; c.beginPath(); c.arc(60, 80, 4, Math.PI, 0); c.stroke(); c.fillStyle = '#7aa05a'; for (const [x, w] of [[16, 9], [36, 6], [82, 7], [104, 9]]) for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(x + k * 3 - 1.6, 108); c.lineTo(x + k * 5, 108 - w * 1.6); c.lineTo(x + k * 3 + 1.6, 108); c.fill(); } },
  nrgap(c) { shadow(c, 50, 114); c.fillStyle = '#a8c98a'; c.fillRect(6, 94, 40, 16); c.fillStyle = '#9aa3ad'; c.fillRect(72, 44, 42, 66); c.fillStyle = '#5aa6e0'; c.fillRect(46, 102, 26, 8); cjMan(c, 26, 64, '#5ac98a', '#efc39f', '#2b2020', 1.15); cjMan(c, 92, 12, '#3f8ee0', '#f8d5bd', '#3a2420', 1.15); c.fillStyle = '#e5484d'; c.fillRect(34, 86, 11, 8); for (const [k, col] of [[0, '#e5484d'], [1, '#ffb83a'], [2, '#5ac98a']]) { c.fillStyle = col; c.fillRect(104, 38 - k * 7, 10, 6); } c.strokeStyle = '#e5484d'; c.lineWidth = 3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(48, 90); c.lineTo(70, 90); c.moveTo(48, 44); c.lineTo(70, 44); c.stroke(); c.setLineDash([]); nrArrow(c, 59, 62, 59, 48, 6, '#e5484d'); nrArrow(c, 59, 72, 59, 86, 6, '#e5484d'); }
});

Object.assign(ART, {
  // cây hoa mơ: cành đen gầy khẳng khiu, hoa trắng hồng nở dày trước khi ra lá
  nrPlumTree(c) {
    c.fillStyle = 'rgba(50,40,50,.18)'; ell(c, 0, 2, 38, 7); c.fill();
    c.strokeStyle = '#4a3530'; c.lineCap = 'round'; const br = [[0, 0, -6, -44, 11], [-6, -44, -30, -74, 7], [-6, -44, 16, -78, 7], [-30, -74, -52, -86, 4], [-30, -74, -26, -106, 4], [16, -78, 44, -90, 4], [16, -78, 10, -116, 4.4], [44, -90, 58, -84, 2.6], [10, -116, 24, -132, 2.6], [-26, -106, -38, -122, 2.4]];
    for (const [x0, y0, x1, y1, w] of br) { c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + 5, (y0 + y1) / 2, x1, y1); c.stroke(); }
    c.lineCap = 'butt'; const r = rng(77);
    for (const [col, n, sz] of [['rgba(246,190,206,.75)', 60, 7.5], ['rgba(255,240,244,.92)', 80, 6]]) for (let i = 0; i < n; i++) { const b = br[1 + ((r() * 9) | 0)], k = r(); c.fillStyle = col; circ(c, b[0] + (b[2] - b[0]) * k + (r() - .5) * 26, b[1] + (b[3] - b[1]) * k + (r() - .5) * 20, sz * (.5 + r() * .7)); c.fill(); }
    for (let i = 0; i < 34; i++) { const b = br[1 + ((r() * 9) | 0)], k = r(); nrBlossom(c, b[0] + (b[2] - b[0]) * k + (r() - .5) * 30, b[1] + (b[3] - b[1]) * k + (r() - .5) * 24, 4.4 + r() * 1.6); }
    c.fillStyle = '#ffe6ec'; for (let i = 0; i < 16; i++) { ell(c, (r() - .5) * 76, 2 + (r() - .5) * 12, 2.2, 1.3); c.fill(); }
  },
  // cây yuja: tán tròn xanh thẫm quanh năm, lác đác quả vàng còn sót lại sau mùa đông
  nrYujaTree(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 30, 6); c.fill(); c.fillStyle = '#6b4a30'; c.fillRect(-4, -24, 8, 25);
    const r = rng(41); for (const [col, n, w] of [['#2f6b3a', 9, 1], ['#3f8248', 9, .82], ['#57994f', 8, .6]]) for (let i = 0; i < n; i++) { c.fillStyle = col; circ(c, (r() - .5) * 50 * w - (1 - w) * 6, -48 + (r() - .5) * 38 * w - (1 - w) * 9, 12 + r() * 5); c.fill(); }
    for (const [x, y] of [[-18, -40], [10, -34], [20, -52], [-6, -60], [-22, -56], [4, -48], [15, -66]]) { c.fillStyle = '#c98a10'; circ(c, x + .8, y + 1, 5); c.fill(); c.fillStyle = '#ffc42a'; circ(c, x, y, 4.7); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; circ(c, x - 1.5, y - 1.6, 1.3); c.fill(); }
  },
  // lan can gỗ nhìn ra bệ phóng
  nrFence(c) {
    c.fillStyle = 'rgba(30,30,30,.14)'; ell(c, 0, 2, 156, 4); c.fill(); c.fillStyle = '#e6e9ee'; for (let x = -150; x <= 150; x += 30) { c.fillRect(x - 2.5, -30, 5, 31); c.fillStyle = '#2f5aa8'; circ(c, x, -31, 3.6); c.fill(); c.fillStyle = '#e6e9ee'; }
    c.fillStyle = '#f4f6f8'; c.fillRect(-152, -26, 304, 4); c.fillRect(-152, -13, 304, 3); c.fillStyle = 'rgba(40,60,90,.16)'; c.fillRect(-152, -23, 304, 1.4);
  },
  // trung tâm vũ trụ: khối kính cong, cánh nhà trắng, ăng ten chảo trên mái, quỹ đạo vàng trên tường; biển 우주센터
  nrSpaceCenter(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 158, 12); c.fill();
    c.fillStyle = '#e8ecf1'; c.fillRect(-146, -86, 292, 86); c.fillStyle = '#cfd6df'; c.fillRect(120, -86, 26, 86); c.fillStyle = '#2f5aa8'; c.fillRect(-146, -92, 292, 7);
    c.fillStyle = '#5a86b8'; for (const x of [-136, -108, 72, 100]) for (const y of [-76, -44]) { rr(c, x, y, 22, 22, 2); c.fill(); } c.fillStyle = 'rgba(255,255,255,.35)'; for (const x of [-136, -108, 72, 100]) for (const y of [-76, -44]) c.fillRect(x + 2, y + 2, 6, 18);
    const g = c.createLinearGradient(0, -140, 0, 0); g.addColorStop(0, '#5a9ad0'); g.addColorStop(1, '#d6ebf6'); c.fillStyle = g; c.beginPath(); c.moveTo(-74, 0); c.lineTo(-74, -104); c.quadraticCurveTo(0, -156, 60, -104); c.lineTo(60, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.4; for (let x = -74; x <= 60; x += 22.3) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, -106 - 22 * Math.sin((x + 74) / 134 * Math.PI)); c.stroke(); } for (const y of [-34, -64]) { c.beginPath(); c.moveTo(-74, y); c.lineTo(60, y); c.stroke(); }
    c.strokeStyle = '#f4f6f8'; c.lineWidth = 6; c.beginPath(); c.moveTo(-77, -102); c.quadraticCurveTo(0, -160, 63, -102); c.stroke();
    c.fillStyle = 'rgba(255,240,200,.85)'; c.fillRect(-24, -32, 36, 32); c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.strokeRect(-24, -32, 36, 32); c.beginPath(); c.moveTo(-6, -32); c.lineTo(-6, 0); c.stroke();
    c.fillStyle = '#7a8692'; c.fillRect(104, -110, 5, 20); c.save(); c.translate(106, -114); c.rotate(-.6); c.fillStyle = '#f4f6f8'; c.beginPath(); c.arc(0, 0, 21, 0, Math.PI); c.closePath(); c.fill(); c.fillStyle = '#c9d2dc'; ell(c, 0, 0, 21, 5); c.fill(); c.fillStyle = '#5a6270'; c.fillRect(-1, -14, 2, 14); circ(c, 0, -15, 2.6); c.fill(); c.restore();
    c.fillStyle = '#7a8692'; c.fillRect(-122, -128, 2.4, 38); c.fillStyle = '#e5484d'; circ(c, -121, -129, 2.6); c.fill();
    koSign(c, -7, -82, 104, 25, '#1f3a7a', '#ffffff', '우주센터', 17);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.beginPath(); c.ellipse(-7, -112, 25, 8, -.24, 0, TAU); c.stroke(); nrEarth(c, -7, -112, 8);
  },
  // nhà khoa học vũ trụ: mái vòm chiếu sao trắng, thân tròn màu cam đất, cửa kính, hành tinh trên bậc; biển 우주과학관
  nrMuseum(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 126, 11); c.fill();
    c.fillStyle = '#3a4478'; c.beginPath(); c.arc(0, -66, 62, Math.PI, 0); c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1.2; for (const a of [.2, .4, .6, .8]) { c.beginPath(); c.ellipse(0, -66, 62 * Math.abs(1 - a * 2) + .1, 62, 0, Math.PI, TAU); c.stroke(); } for (const [x, y, s] of [[-34, -96, 4.4], [-8, -112, 3.4], [22, -92, 5], [40, -80, 3], [-46, -78, 3]]) star(c, x, y, s, s * .42, '#ffe9a8');
    c.fillStyle = '#f0ece2'; c.fillRect(-116, -66, 232, 66); c.fillStyle = '#d8d0c0'; c.fillRect(92, -66, 24, 66); c.fillStyle = '#e8913a'; c.fillRect(-116, -72, 232, 8);
    c.fillStyle = '#6a9ac8'; for (const x of [-104, -70, 46, 80]) { rr(c, x, -42, 24, 34, 3); c.fill(); } c.fillStyle = 'rgba(255,255,255,.35)'; for (const x of [-104, -70, 46, 80]) c.fillRect(x + 3, -40, 6, 30);
    c.fillStyle = '#4a5a7a'; c.fillRect(-32, -40, 64, 40); c.fillStyle = 'rgba(255,240,200,.85)'; c.fillRect(-28, -36, 26, 36); c.fillRect(2, -36, 26, 36);
    koSign(c, 0, -54, 116, 23, '#e8913a', '#ffffff', '우주과학관', 16);
    c.fillStyle = '#e8b86a'; circ(c, -50, -14, 9); c.fill(); c.strokeStyle = '#c98a4a'; c.lineWidth = 2; c.beginPath(); c.ellipse(-50, -14, 15, 4, -.3, 0, TAU); c.stroke();
  },
  // mô hình tên lửa cao trưng bày ngoài sân, đứng trên bệ bê tông có sọc vàng đen
  nrRocketModel(c) {
    c.fillStyle = 'rgba(30,40,60,.22)'; ell(c, 2, 2, 34, 7); c.fill(); c.fillStyle = '#b4bac2'; c.fillRect(-28, -10, 56, 11); c.fillStyle = '#c9ced6'; ell(c, 0, -10, 28, 5); c.fill(); for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? '#2b2f36' : '#ffd24a'; c.fillRect(-28 + k * 8, -5, 8, 5); }
    c.save(); c.translate(0, -10); nrRocketBody(c, 1.62); c.restore();
  },
  // nhà trải nghiệm trí tuệ nhân tạo: khối tím than bo góc, mặt tiền là màn hình có gương mặt robot, dải đèn; biển 인공지능 체험관
  nrAiCenter(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 122, 11); c.fill();
    c.fillStyle = '#4a4478'; rr(c, -112, -128, 224, 128, 14); c.fill(); c.fillRect(-112, -20, 224, 20); c.fillStyle = '#3a3462'; c.fillRect(88, -116, 24, 116);
    c.fillStyle = '#1f2446'; rr(c, -94, -116, 172, 48, 8); c.fill(); c.fillStyle = '#5ad1ff'; for (const x of [-32, 16]) { rr(c, x, -106, 12, 18, 6); c.fill(); } c.strokeStyle = '#5ad1ff'; c.lineWidth = 3; c.beginPath(); c.arc(-4, -88, 9, .3, Math.PI - .3); c.stroke();
    c.strokeStyle = 'rgba(90,209,255,.55)'; c.lineWidth = 1.4; for (const [x0, y0, x1, y1] of [[-86, -106, -66, -106], [-66, -106, -56, -96], [-86, -80, -60, -80], [40, -104, 70, -104], [40, -84, 54, -84], [54, -84, 66, -76]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } c.fillStyle = '#ffd24a'; for (const [x, y] of [[-56, -96], [-60, -80], [70, -104], [66, -76]]) { circ(c, x, y, 2.4); c.fill(); }
    koSign(c, -8, -53, 156, 23, '#7a5ad0', '#ffffff', '인공지능 체험관', 16);
    c.fillStyle = '#8a9ad8'; for (const x of [-98, -66, 38, 66]) { rr(c, x, -34, 24, 34, 3); c.fill(); } c.fillStyle = 'rgba(255,240,200,.85)'; c.fillRect(-32, -36, 48, 36); c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.strokeRect(-32, -36, 48, 36); c.beginPath(); c.moveTo(-8, -36); c.lineTo(-8, 0); c.stroke();
    c.strokeStyle = '#ff8ad0'; c.lineWidth = 2.4; rr(c, -108, -124, 216, 120, 12); c.stroke();
  },
  // trạm 119: tường gạch sáng, hai cửa ga ra đỏ, một cửa mở thấy xe cứu hỏa, tháp tập có còi báo động; biển 119안전센터
  nrFireStation(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 142, 12); c.fill();
    c.fillStyle = '#f0e6d8'; c.fillRect(-132, -104, 214, 104); c.fillStyle = '#e0d2c0'; c.fillRect(82, -150, 48, 150); c.fillStyle = '#c9343f'; c.fillRect(-136, -110, 222, 8); c.fillRect(78, -156, 56, 8);
    c.fillStyle = '#7ab0d0'; for (const y of [-138, -104, -70]) { rr(c, 94, y, 24, 20, 2); c.fill(); } c.fillStyle = '#5a6270'; c.fillRect(104, -172, 4, 16); c.fillStyle = '#e8913a'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(106 + s * 2, -172); c.lineTo(106 + s * 16, -178); c.lineTo(106 + s * 16, -164); c.closePath(); c.fill(); }
    c.fillStyle = '#2b2f36'; c.fillRect(-124, -62, 92, 62); c.fillStyle = '#e5333d'; rr(c, -114, -50, 72, 40, 5); c.fill(); c.fillStyle = '#bfe0f0'; rr(c, -108, -45, 60, 14, 3); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(-114, -26, 72, 5); c.fillStyle = '#ffd24a'; circ(c, -106, -17, 4); c.fill(); circ(c, -50, -17, 4); c.fill(); c.fillStyle = '#3a8ee0'; rr(c, -92, -56, 28, 6, 3); c.fill(); c.fillStyle = '#1f2228'; rr(c, -110, -11, 15, 11, 2); c.fill(); rr(c, -61, -11, 15, 11, 2); c.fill();
    c.fillStyle = '#d9434c'; c.fillRect(-22, -62, 92, 62); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.6; for (let y = -52; y < 0; y += 10) { c.beginPath(); c.moveTo(-22, y); c.lineTo(70, y); c.stroke(); } c.fillStyle = '#bfe0f0'; for (const x of [-14, 8, 30, 52]) c.fillRect(x, -48, 12, 8);
    koSign(c, -26, -83, 146, 27, '#c9343f', '#ffffff', '119안전센터', 18);
    c.fillStyle = '#6b7280'; c.fillRect(94, -36, 24, 36); c.fillStyle = 'rgba(255,240,200,.8)'; c.fillRect(97, -33, 18, 16);
  },
  // xưởng gốm buncheong: nhà ngói thấp, kệ gốm men trắng xanh xám trước hiên, lò nung vòm khói nhẹ; biển 분청사기
  nrKiln(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 98, 10); c.fill();
    c.fillStyle = '#a8583a'; c.beginPath(); c.arc(68, 0, 26, Math.PI, 0); c.closePath(); c.fill(); c.fillStyle = '#2b1a14'; c.beginPath(); c.arc(68, 0, 11, Math.PI, 0); c.closePath(); c.fill(); c.fillStyle = '#ff8a3a'; c.beginPath(); c.arc(68, 0, 7, Math.PI, 0); c.closePath(); c.fill(); c.strokeStyle = 'rgba(60,20,10,.3)'; c.lineWidth = 1.2; for (const r of [15, 20]) { c.beginPath(); c.arc(68, 0, r, Math.PI, 0); c.stroke(); } c.fillStyle = '#8a4a30'; c.fillRect(80, -44, 9, 30);
    c.fillStyle = '#e8dcc6'; c.fillRect(-82, -58, 124, 58); c.fillStyle = '#6b4a30'; for (const x of [-82, -42, -2, 38]) c.fillRect(x, -58, 4, 58); c.fillStyle = '#5a3f2a'; c.fillRect(-34, -40, 28, 40);
    c.fillStyle = '#4a505c'; c.beginPath(); c.moveTo(-100, -54); c.quadraticCurveTo(-80, -62, -72, -84); c.lineTo(32, -84); c.quadraticCurveTo(40, -62, 60, -54); c.quadraticCurveTo(-20, -66, -100, -54); c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 1.2; for (let x = -68; x <= 28; x += 9) { c.beginPath(); c.moveTo(x, -84); c.lineTo(x * 1.18, -61); c.stroke(); } c.fillStyle = '#363b45'; c.fillRect(-75, -88, 110, 5);
    koSign(c, -20, -51, 88, 22, '#5a4a3a', '#fff3d8', '분청사기', 15);
    c.fillStyle = '#8a6242'; c.fillRect(-80, -8, 44, 4); c.fillRect(4, -8, 36, 4);
    for (const [x, w, h, k] of [[-70, 7, 18, 0], [-54, 8, 13, 1], [-41, 5, 20, 2], [12, 8, 15, 1], [29, 6, 20, 0]]) { c.fillStyle = '#c9cfc8'; c.beginPath(); c.moveTo(x - w * .5, -8 - h); c.quadraticCurveTo(x - w * 1.5, -8 - h * .5, x - w * .7, -8); c.lineTo(x + w * .7, -8); c.quadraticCurveTo(x + w * 1.5, -8 - h * .5, x + w * .5, -8 - h); c.closePath(); c.fill(); c.strokeStyle = '#4a6a7a'; c.lineWidth = 1.3; c.beginPath(); if (k === 0) { c.moveTo(x - w * .5, -8 - h * .4); c.quadraticCurveTo(x, -8 - h * .8, x + w * .5, -8 - h * .4); } else if (k === 1) { c.arc(x, -8 - h * .5, w * .4, 0, TAU); } else { c.moveTo(x - 3, -8 - h * .3); c.lineTo(x + 3, -8 - h * .6); } c.stroke(); }
  },
  // phân hiệu ven biển: nhà một tầng tường kem mái xanh, cột cờ, chuông đồng, tranh tường hành tinh; biển 분교
  nrFlag(c) { c.fillStyle = 'rgba(30,50,40,.2)'; ell(c, 0, 2, 8, 3); c.fill(); c.fillStyle = '#9aa3ad'; c.fillRect(-1.5, -120, 3, 122); c.fillStyle = '#d9a020'; circ(c, 0, -121, 2.6); c.fill(); nrTaegeuk(c, 1.5, -117, 32); },
  nrSchool(c) {
    c.fillStyle = 'rgba(30,50,40,.18)'; ell(c, 0, 4, 142, 11); c.fill();
    c.fillStyle = '#fbf0d8'; c.fillRect(-130, -66, 240, 66); c.fillStyle = '#e6d8b8'; c.fillRect(-130, -10, 240, 10); c.fillStyle = '#4a9a8a'; c.beginPath(); c.moveTo(-142, -64); c.lineTo(-118, -94); c.lineTo(98, -94); c.lineTo(122, -64); c.closePath(); c.fill(); c.strokeStyle = 'rgba(0,0,0,.1)'; c.lineWidth = 1.4; for (let x = -126; x < 112; x += 13) { c.beginPath(); c.moveTo(x, -64); c.lineTo(x * .86 - 2, -94); c.stroke(); }
    c.fillStyle = '#fbf0d8'; c.beginPath(); c.moveTo(-40, -64); c.lineTo(-40, -86); c.lineTo(-8, -112); c.lineTo(24, -86); c.lineTo(24, -64); c.closePath(); c.fill(); c.strokeStyle = '#3a7a6c'; c.lineWidth = 6; c.beginPath(); c.moveTo(-46, -84); c.lineTo(-8, -115); c.lineTo(30, -84); c.stroke();
    koSign(c, -8, -78, 54, 24, '#2f6b5a', '#ffffff', '분교', 18);
    c.fillStyle = '#7ab8dc'; for (const x of [-118, -84, 36, 72]) { rr(c, x, -52, 26, 26, 2); c.fill(); } c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; for (const x of [-118, -84, 36, 72]) { c.strokeRect(x, -52, 26, 26); c.beginPath(); c.moveTo(x + 13, -52); c.lineTo(x + 13, -26); c.stroke(); }
    c.fillStyle = '#c98a4a'; c.fillRect(-28, -46, 40, 46); c.fillStyle = '#bfe0f0'; c.fillRect(-24, -42, 15, 24); c.fillRect(-7, -42, 15, 24);
    for (const [x, y, r, col] of [[-104, -17, 5, '#e8913a'], [-84, -15, 4, '#5aa6e0'], [-64, -18, 4.6, '#e56a8a'], [44, -16, 5, '#7a5ad0'], [66, -18, 4, '#5ac98a'], [88, -15, 4.6, '#ffc42a']]) { c.fillStyle = col; circ(c, x, y, r); c.fill(); } star(c, 100, -20, 4, 1.8, '#ffc42a');
    c.strokeStyle = '#6b4a30'; c.lineWidth = 3; c.beginPath(); c.moveTo(-138, 0); c.lineTo(-138, -42); c.lineTo(-122, -42); c.stroke(); c.fillStyle = '#d9a020'; c.beginPath(); c.moveTo(-132, -25); c.quadraticCurveTo(-132, -39, -126, -39); c.quadraticCurveTo(-120, -39, -120, -25); c.closePath(); c.fill(); circ(c, -126, -24, 2); c.fill();
  },
  // đài ngắm phóng: sàn gỗ cao có cầu thang, mái che trắng, ống nhòm, cờ hình ngôi sao
  nrDeck(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 100, 10); c.fill();
    c.fillStyle = '#7a5a3a'; for (const x of [-84, -40, 4, 48, 80]) c.fillRect(x, -40, 6, 41); c.strokeStyle = '#8a6a48'; c.lineWidth = 3; for (const x of [-81, 7]) { c.beginPath(); c.moveTo(x, -2); c.lineTo(x + 44, -38); c.moveTo(x + 44, -2); c.lineTo(x, -38); c.stroke(); }
    c.fillStyle = '#c99a62'; c.fillRect(-92, -48, 184, 9); c.fillStyle = '#a87a48'; c.fillRect(-92, -41, 184, 3); c.fillStyle = '#b08450'; for (let k = 0; k < 5; k++) c.fillRect(82 + k * 5, -40 + k * 8, 14, 5);
    c.fillStyle = '#e6e9ee'; for (let x = -88; x <= 70; x += 22) c.fillRect(x, -76, 3, 28); c.fillStyle = '#ffffff'; c.fillRect(-90, -78, 164, 4); c.fillRect(-90, -63, 164, 2.4);
    c.fillStyle = '#9aa3ad'; c.fillRect(-70, -128, 4, 80); c.fillRect(52, -128, 4, 80); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-92, -124); c.quadraticCurveTo(-8, -168, 78, -124); c.quadraticCurveTo(-8, -136, -92, -124); c.closePath(); c.fill(); c.fillStyle = '#2f5aa8'; c.beginPath(); c.moveTo(-92, -124); c.quadraticCurveTo(-8, -136, 78, -124); c.lineTo(78, -120); c.quadraticCurveTo(-8, -132, -92, -120); c.closePath(); c.fill();
    c.fillStyle = '#5a6270'; c.fillRect(-26, -70, 4, 22); c.save(); c.translate(-24, -74); c.rotate(-.35); c.fillStyle = '#2f6fb0'; rr(c, -12, -6, 26, 12, 5); c.fill(); c.fillStyle = '#9cc3dd'; ell(c, 14, 0, 2, 5); c.fill(); c.restore();
    c.fillStyle = '#7a8692'; c.fillRect(66, -170, 2.4, 50); c.fillStyle = '#2f5aa8'; c.beginPath(); c.moveTo(68, -170); c.lineTo(94, -164); c.lineTo(68, -154); c.closePath(); c.fill(); star(c, 76, -162.6, 4, 1.8, '#ffd24a');
  },
  // quán cá thu nướng: bếp than, cá samchi nướng xếp vỉ, mái bạt sọc xanh trắng, thùng đá cá tươi; biển 삼치구이
  nrSamchi(c) {
    c.fillStyle = 'rgba(30,30,30,.2)'; ell(c, 0, 3, 66, 8); c.fill(); c.fillStyle = '#9aa3ad'; c.fillRect(-58, -106, 4, 106); c.fillRect(54, -106, 4, 106);
    c.fillStyle = '#6a7a8a'; c.fillRect(-56, -40, 112, 40); c.fillStyle = '#8a9aa8'; c.fillRect(-60, -44, 120, 6); c.fillStyle = '#2b2f36'; c.fillRect(-52, -52, 62, 9); c.fillStyle = '#ff7a3a'; for (let x = -48; x < 8; x += 8) { circ(c, x, -46, 2.4); c.fill(); }
    c.strokeStyle = '#c9ced6'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-54, -54); c.lineTo(12, -54); c.stroke();
    for (const x of [-42, -22, -2]) { c.save(); c.translate(x, -58); c.fillStyle = '#c98a4a'; ell(c, 0, 0, 10, 4.2); c.fill(); c.fillStyle = '#8a5428'; for (const d of [-5, 0, 5]) c.fillRect(d - .8, -3.4, 1.6, 6.6); c.fillStyle = '#6a7a92'; c.beginPath(); c.moveTo(-8, 0); c.lineTo(-14, -4); c.lineTo(-14, 4); c.closePath(); c.fill(); c.restore(); }
    c.fillStyle = '#e8f4fa'; rr(c, 18, -58, 36, 15, 3); c.fill(); mpFish(c, 32, -57, .9, '#7a90ac'); mpFish(c, 44, -53, .8, '#8aa0ba', -1);
    c.save(); c.beginPath(); c.moveTo(-70, -102); c.lineTo(70, -102); c.lineTo(60, -122); c.lineTo(-60, -122); c.closePath(); c.clip(); for (let k = 0; k < 10; k++) { c.fillStyle = k % 2 ? '#ffffff' : '#3f8ac0'; c.fillRect(-70 + k * 14, -122, 14, 20); } c.restore();
    koSign(c, 0, -88, 90, 24, '#2f5a8a', '#ffffff', '삼치구이', 16);
  },
  // chim vành khuyên: lông xanh vàng, vòng trắng quanh mắt, bụng trắng; hay nhảy và rỉa cánh
  nrwhiteeye(c, t, moving) {
    const hop = moving ? Math.abs(Math.sin(t * 11)) * 5 : 0, peck = !moving && Math.sin(t * 1.6) > .5 ? Math.abs(Math.sin(t * 7)) * .35 : 0;
    c.fillStyle = 'rgba(40,40,40,.18)'; ell(c, 0, 1, 9, 2.6); c.fill(); c.save(); c.translate(0, -hop);
    c.strokeStyle = '#6b5a4a'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(-2, -4); c.lineTo(-2.4, 0); c.moveTo(2, -4); c.lineTo(2.4, 0); c.stroke(); c.translate(0, -9); c.rotate(peck);
    c.fillStyle = '#5a7a2a'; c.beginPath(); c.moveTo(-7, -1); c.lineTo(-18, 3 - (moving ? Math.sin(t * 22) * 2 : 0)); c.lineTo(-7, 4); c.closePath(); c.fill();
    c.fillStyle = '#8ab03a'; ell(c, 0, 0, 10, 7.6); c.fill(); c.fillStyle = '#f4f2e6'; ell(c, 2, 3.4, 7.4, 4.2); c.fill(); c.fillStyle = '#6f942e'; c.save(); c.translate(-2, -1); c.rotate(moving ? Math.sin(t * 22) * .6 : .16); ell(c, -2, 0, 7.4, 4); c.fill(); c.restore();
    c.fillStyle = '#98be42'; circ(c, 8, -7, 6.4); c.fill(); c.fillStyle = '#e2d24a'; ell(c, 9, -3, 4, 2.4); c.fill(); c.fillStyle = '#ffffff'; circ(c, 9.8, -7.8, 3.1); c.fill(); c.fillStyle = '#1f1a1d'; circ(c, 10.2, -7.8, 1.7); c.fill(); c.fillStyle = '#ffffff'; circ(c, 10.8, -8.4, .6); c.fill();
    c.fillStyle = '#3a3f48'; c.beginPath(); c.moveTo(13.6, -8); c.lineTo(19, -6); c.lineTo(13.6, -5.4); c.closePath(); c.fill(); c.restore();
  }
});
