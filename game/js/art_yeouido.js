// Hình vẽ cho Vùng 12 (Phố văn phòng Yeouido): dân văn phòng cầm cốc cà phê, kẹp tài liệu; toà nhà kính, quán cà phê, xe bán đồ ăn, quán thịt nướng, bàn nướng, trạm xe đạp, điểm đón taxi, toà Quốc hội ở xa, chó Jindo
Object.assign(LOOK, {
  kwon: { skin: '#f6d0b5', hair: '#2b2020', style: 'bob', top: '#2f3a55', bot: '#2f3a55', shirt: true, lanyard: '#3f8ee0', folder: '#3f8ee0' },
  jaewon: { skin: '#f0c8ab', hair: '#1f1a1d', style: 'short', top: '#4a5a78', bot: '#2b2f38', shirt: true, tie: '#e5484d', glasses: true, lanyard: '#3f8ee0' },
  sumin: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#efe3cf', bot: '#5d6b7a', lanyard: '#3f8ee0', cup: true },
  gobujang: { skin: '#efc39f', hair: '#77706b', style: 'short', top: '#2b2f38', bot: '#2b2f38', shirt: true, tie: '#3f6fb5', glasses: true },
  yang: { skin: '#f3cbb0', hair: '#2b2128', style: 'bun', top: '#8a2f4a', bot: '#2b2f38', shirt: true, glasses: true },
  of1: { skin: '#f8d5bd', hair: '#2b2020', style: 'pony', top: '#3d4656', bot: '#3d4656', shirt: true, lanyard: '#2bb35a', folder: '#e5484d' },
  of2: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#5d6b7a', bot: '#2b2f38', shirt: true, tie: '#ffd24a', cup: true },
  of3: { skin: '#f6d0b5', hair: '#4a2e24', style: 'long', top: '#e9eef3', bot: '#2f3a55', bag: '#e5484d', phone: true },
  of4: { skin: '#e8bd9c', hair: '#1f1a1d', style: 'short', top: '#2f3a55', bot: '#2f3a55', shirt: true, tie: '#2bb35a', lanyard: '#ff9f43' },
  of5: { skin: '#f8d5bd', hair: '#3a2420', style: 'bob', top: '#b38cf0', bot: '#3a3f4b', cup: true },
  cw1: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#e9eef3', bot: '#2b2f38', shirt: true, tie: '#e5484d' },
  cw2: { skin: '#f8d5bd', hair: '#3a2420', style: 'long', top: '#ffd9e6', bot: '#3a3f4b' },
  cw3: { skin: '#e8bd9c', hair: '#2b2020', style: 'short', top: '#dfe8f5', bot: '#2f3a55', shirt: true, tie: '#3f6fb5', glasses: true }
});

// đồ cầm tay: cốc cà phê mang đi, kẹp tài liệu kẹp nách
const _chibiBase9 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase9(c, L, dir, t, walk);
  if (dir === 'up' || !(L.cup || L.folder)) return;
  const by = walk ? -Math.abs(Math.sin(t * 10)) * 1.6 : -Math.sin(t * 2.2) * .5;
  c.save(); if (dir === 'left') c.scale(-1, 1); if (L.kid) c.scale(.84, .84);
  if (L.folder) { c.fillStyle = shade(L.folder, -.2); rr(c, 4, by - 31, 12, 15, 1.5); c.fill(); c.fillStyle = L.folder; rr(c, 5, by - 30, 11, 14, 1.5); c.fill(); c.fillStyle = '#fff'; c.fillRect(7, by - 27, 7, 1.4); c.fillStyle = L.skin; circ(c, 6, by - 21, 2.3); c.fill(); }
  if (L.cup) { c.fillStyle = L.skin; circ(c, 11, by - 22, 2.4); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(8, by - 33); c.lineTo(14.5, by - 33); c.lineTo(13.5, by - 22); c.lineTo(9, by - 22); c.closePath(); c.fill(); c.fillStyle = '#a8784e'; c.fillRect(8.6, by - 30, 5.6, 4); c.fillStyle = '#5d4d42'; rr(c, 7.4, by - 35, 7.8, 2.6, 1); c.fill(); }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
function paper(c, x, y, w, h, col = '#fff') {
  c.fillStyle = 'rgba(0,0,0,.12)'; rr(c, x + 3, y + 3, w, h, 4); c.fill();
  c.fillStyle = col; rr(c, x, y, w, h, 4); c.fill();
}
function lines(c, x, y, w, n, gap = 10, col = '#c9d2dc') { c.fillStyle = col; for (let k = 0; k < n; k++) c.fillRect(x, y + k * gap, w * (k % 3 === 2 ? .6 : 1), 4); }
function suitPerson(c, x, y, s, top, tie, hair = '#2b2020', skin = '#f6d0b5') {
  c.fillStyle = top; rr(c, x - 14 * s, y - 34 * s, 28 * s, 34 * s, 10 * s); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - 5 * s, y - 34 * s); c.lineTo(x + 5 * s, y - 34 * s); c.lineTo(x, y - 22 * s); c.closePath(); c.fill();
  if (tie) { c.fillStyle = tie; c.beginPath(); c.moveTo(x - 2 * s, y - 32 * s); c.lineTo(x + 2 * s, y - 32 * s); c.lineTo(x + 3 * s, y - 16 * s); c.lineTo(x, y - 13 * s); c.lineTo(x - 3 * s, y - 16 * s); c.closePath(); c.fill(); }
  c.fillStyle = skin; circ(c, x, y - 45 * s, 12 * s); c.fill();
  c.fillStyle = hair; c.beginPath(); c.arc(x, y - 48 * s, 12.5 * s, Math.PI, 0); c.fill();
}
function bubble(c, x, y, w, h, col = '#fff', tail = -1) {
  c.fillStyle = col; rr(c, x, y, w, h, 12); c.fill();
  c.beginPath(); c.moveTo(x + w / 2 + tail * 6, y + h - 1); c.lineTo(x + w / 2 + tail * 20, y + h + 14); c.lineTo(x + w / 2 + tail * 18, y + h - 1); c.closePath(); c.fill();
}
function ktext(c, t, x, y, size, col, font = KFONT) { c.fillStyle = col; c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, x, y); }
Object.assign(ICONS, {
  jobinterview(c) {
    shadow(c, 54);
    suitPerson(c, 34, 74, 1, '#2f3a55', null, '#2b2020');
    suitPerson(c, 88, 74, 1, '#4a5a78', '#e5484d', '#1f1a1d', '#f0c8ab');
    c.fillStyle = '#a8784e'; rr(c, 8, 70, 104, 12, 3); c.fill(); c.fillStyle = '#7a5434'; c.fillRect(16, 82, 6, 24); c.fillRect(98, 82, 6, 24);
    paper(c, 46, 58, 26, 16); lines(c, 50, 62, 18, 2, 5);
  },
  resume(c) {
    shadow(c, 40);
    paper(c, 24, 8, 72, 98);
    c.fillStyle = '#9fc6dc'; rr(c, 32, 18, 24, 30, 3); c.fill(); c.fillStyle = '#f6d0b5'; circ(c, 44, 30, 7); c.fill(); c.fillStyle = '#2f3a55'; rr(c, 34, 38, 20, 10, 4); c.fill();
    lines(c, 62, 20, 26, 3, 9); lines(c, 32, 58, 56, 5, 9);
  },
  applyjob(c) {
    shadow(c, 46);
    c.fillStyle = '#ffd24a'; rr(c, 14, 54, 92, 52, 6); c.fill(); c.fillStyle = '#e8b81e'; c.beginPath(); c.moveTo(14, 56); c.lineTo(60, 86); c.lineTo(106, 56); c.closePath(); c.fill();
    paper(c, 34, 10, 52, 56); lines(c, 42, 20, 36, 3, 9); ktext(c, '지원서', 60, 52, 13, '#2f5d9e');
    c.strokeStyle = '#2bb35a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(104, 14); c.lineTo(104, 44); c.moveTo(94, 34); c.lineTo(104, 46); c.lineTo(114, 34); c.stroke(); c.lineCap = 'butt';
  },
  selfintro(c) {
    shadow(c, 40);
    suitPerson(c, 40, 108, 1.4, '#3f8ee0', null);
    c.fillStyle = '#f6d0b5'; rr(c, 44, 62, 18, 8, 4); c.fill();
    bubble(c, 62, 8, 54, 38, '#fff', -1); ktext(c, '저는…', 89, 27, 15, '#2b2f38');
  },
  career(c) {
    shadow(c, 50);
    for (let k = 0; k < 4; k++) { c.fillStyle = ['#9fc6dc', '#7fb5d8', '#5a9bd0', '#3f8ee0'][k]; c.fillRect(14 + k * 22, 86 - k * 18, 22, 20 + k * 18); }
    c.fillStyle = '#8a5a3a'; rr(c, 58, 18, 46, 32, 5); c.fill(); c.fillStyle = '#6b4a2e'; rr(c, 72, 10, 18, 10, 3); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(78, 30, 6, 6);
    c.strokeStyle = '#e5484d'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(20, 70); c.lineTo(46, 52); c.lineTo(36, 50); c.moveTo(46, 52); c.lineTo(44, 62); c.stroke(); c.lineCap = 'butt';
  },
  strongpt(c) {
    shadow(c, 40);
    star(c, 60, 56, 40, 18, '#ffd24a');
    c.fillStyle = '#2bb35a'; circ(c, 92, 24, 16); c.fill(); c.fillStyle = '#fff'; c.fillRect(84, 22, 16, 4); c.fillRect(90, 16, 4, 16);
  },
  weakpt(c) {
    shadow(c, 40);
    c.fillStyle = '#e9eef3'; rr(c, 20, 30, 72, 52, 8); c.fill(); c.fillStyle = '#9aa7b5'; rr(c, 92, 46, 8, 20, 2); c.fill();
    c.fillStyle = '#e5484d'; rr(c, 26, 36, 16, 40, 4); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 92, 94, 14); c.fill(); c.fillStyle = '#fff'; c.fillRect(84, 92, 16, 4);
  },
  diligent(c) {
    shadow(c, 46);
    paper(c, 50, 14, 58, 84); for (let k = 0; k < 4; k++) { c.fillStyle = '#c9d2dc'; c.fillRect(74, 26 + k * 18, 26, 4); c.strokeStyle = '#2bb35a'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(58, 28 + k * 18); c.lineTo(62, 32 + k * 18); c.lineTo(68, 22 + k * 18); c.stroke(); }
    c.fillStyle = '#e5484d'; circ(c, 30, 70, 22); c.fill(); c.fillStyle = '#fff'; circ(c, 30, 70, 16); c.fill();
    c.strokeStyle = '#2b2f38'; c.lineWidth = 3; c.beginPath(); c.moveTo(30, 70); c.lineTo(30, 59); c.moveTo(30, 70); c.lineTo(38, 74); c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 16, 50, 6); c.fill(); circ(c, 44, 50, 6); c.fill();
  },
  hired(c) {
    shadow(c, 44);
    paper(c, 18, 14, 84, 92); lines(c, 28, 26, 62, 3, 10);
    c.save(); c.translate(64, 74); c.rotate(-.2); c.strokeStyle = '#e5484d'; c.lineWidth = 4; circ(c, 0, 0, 24); c.stroke(); ktext(c, '합격', 0, 1, 17, '#e5484d'); c.restore();
  },
  meetingtbl(c) {
    c.fillStyle = '#e6dccb'; c.fillRect(0, 0, 120, 120);
    c.fillStyle = '#a8784e'; rr(c, 22, 34, 76, 52, 10); c.fill(); c.fillStyle = '#c9925a'; rr(c, 26, 38, 68, 44, 8); c.fill();
    const heads = [[38, 22], [60, 22], [82, 22], [38, 98], [60, 98], [82, 98], [10, 60], [110, 60]], hair = ['#2b2020', '#3a2420', '#77706b', '#1f1a1d'];
    heads.forEach(([x, y], k) => { c.fillStyle = ['#3f8ee0', '#2f3a55', '#e5484d', '#2bb35a'][k % 4]; circ(c, x, y, 9); c.fill(); c.fillStyle = hair[k % 4]; circ(c, x, y, 6); c.fill(); });
    for (const [x, y] of [[40, 46], [60, 46], [80, 46], [40, 66], [60, 66], [80, 66]]) { c.fillStyle = '#fff'; c.fillRect(x - 6, y - 4, 12, 10); }
  },
  meetroom(c) {
    shadow(c, 50);
    c.fillStyle = '#e9eef3'; c.fillRect(10, 14, 100, 92); c.fillStyle = '#9fc6dc'; c.fillRect(18, 22, 52, 84);
    c.fillStyle = '#a8784e'; rr(c, 24, 70, 40, 10, 3); c.fill(); c.fillStyle = '#3f8ee0'; circ(c, 30, 64, 5); c.fill(); circ(c, 58, 64, 5); c.fill();
    c.fillStyle = '#8a6a4a'; c.fillRect(76, 34, 28, 72); c.fillStyle = '#ffd24a'; circ(c, 98, 72, 2.6); c.fill();
    koSign(c, 60, 8, 64, 16, '#2f5d9e', '#fff', '회의실', 11);
  },
  docs(c) {
    shadow(c, 44);
    paper(c, 32, 20, 66, 84, '#f2f4f7'); paper(c, 24, 14, 66, 84);
    lines(c, 32, 30, 48, 6, 10);
    c.fillStyle = '#9aa7b5'; rr(c, 50, 6, 20, 16, 3); c.fill(); c.fillStyle = '#5d6b7a'; c.fillRect(54, 10, 12, 4);
  },
  present(c) {
    shadow(c, 50);
    c.fillStyle = '#fff'; rr(c, 34, 8, 78, 58, 4); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; rr(c, 34, 8, 78, 58, 4); c.stroke();
    for (const [x, h, col] of [[46, 20, '#3f8ee0'], [62, 32, '#2bb35a'], [78, 26, '#ffd24a'], [94, 40, '#e5484d']]) { c.fillStyle = col; c.fillRect(x, 58 - h, 10, h); }
    c.fillStyle = '#5d6b7a'; c.fillRect(70, 66, 4, 18);
    suitPerson(c, 22, 112, 1, '#2f3a55', '#e5484d');
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(32, 76); c.lineTo(52, 50); c.stroke();
  },
  opinion(c) {
    bubble(c, 6, 10, 66, 48, '#9fc6dc', 1);
    c.fillStyle = '#ffd24a'; circ(c, 39, 30, 12); c.fill(); c.fillStyle = '#9aa7b5'; c.fillRect(34, 41, 10, 6);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.5; for (const a of [-2.4, -1.57, -.7]) { c.beginPath(); c.moveTo(39 + Math.cos(a) * 16, 30 + Math.sin(a) * 16); c.lineTo(39 + Math.cos(a) * 22, 30 + Math.sin(a) * 22); c.stroke(); }
    bubble(c, 50, 62, 64, 40, '#ffe39a', -1); lines(c, 60, 74, 44, 2, 10, '#c99a1a');
  },
  attend(c) {
    shadow(c, 46);
    paper(c, 16, 10, 64, 94); for (let k = 0; k < 4; k++) { c.fillStyle = '#c9d2dc'; c.fillRect(38, 26 + k * 20, 34, 4); c.fillStyle = '#2bb35a'; rr(c, 22, 20 + k * 20, 12, 12, 3); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(25, 26 + k * 20); c.lineTo(28, 29 + k * 20); c.lineTo(32, 23 + k * 20); c.stroke(); }
    c.fillStyle = '#f6d0b5'; rr(c, 88, 20, 14, 36, 7); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, 82, 52, 26, 44, 8); c.fill(); c.fillStyle = '#f6d0b5'; circ(c, 95, 18, 7); c.fill();
  },
  planner(c) {
    shadow(c, 46);
    paper(c, 12, 14, 96, 90); c.fillStyle = '#3f8ee0'; rr(c, 12, 14, 96, 18, 4); c.fill();
    c.fillStyle = '#9aa7b5'; for (const x of [30, 60, 90]) { c.fillRect(x - 2, 8, 4, 12); }
    for (let i = 0; i < 5; i++) { c.fillStyle = '#e9eef3'; c.fillRect(18 + i * 18, 38, 16, 60); }
    for (const [i, y, h, col] of [[0, 42, 16, '#ffd24a'], [1, 60, 22, '#ff9ac1'], [2, 44, 12, '#7fd3ff'], [3, 70, 18, '#2bb35a'], [4, 50, 30, '#b38cf0']]) { c.fillStyle = col; rr(c, 19 + i * 18, y, 14, h, 3); c.fill(); }
  },
  postpone(c) {
    shadow(c, 50);
    paper(c, 8, 26, 50, 58); c.fillStyle = '#e5484d'; c.fillRect(8, 26, 50, 14); ktext(c, '3', 33, 64, 26, '#2b2f38', '"Be Vietnam Pro",sans-serif');
    paper(c, 64, 26, 50, 58); c.fillStyle = '#2bb35a'; c.fillRect(64, 26, 50, 14); ktext(c, '10', 89, 64, 26, '#2b2f38', '"Be Vietnam Pro",sans-serif');
    c.strokeStyle = '#ff9f43'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(26, 18); c.quadraticCurveTo(60, -2, 92, 16); c.moveTo(82, 8); c.lineTo(93, 17); c.lineTo(80, 22); c.stroke(); c.lineCap = 'butt';
    c.strokeStyle = 'rgba(229,72,77,.8)'; c.lineWidth = 4; c.beginPath(); c.moveTo(16, 50); c.lineTo(50, 78); c.moveTo(50, 50); c.lineTo(16, 78); c.stroke();
  },
  decide(c) {
    shadow(c, 46);
    c.fillStyle = '#a8784e'; rr(c, 18, 88, 84, 14, 4); c.fill();
    c.save(); c.translate(58, 52); c.rotate(-.6);
    c.fillStyle = '#8a5a3a'; rr(c, -6, 0, 12, 50, 4); c.fill(); c.fillStyle = '#6b4a2e'; rr(c, -26, -16, 52, 22, 6); c.fill(); c.fillStyle = '#c9925a'; c.fillRect(-26, -9, 52, 6);
    c.restore();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.lineCap = 'round'; for (const [x1, y1, x2, y2] of [[80, 80, 92, 72], [84, 90, 100, 88], [74, 74, 78, 62]]) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); } c.lineCap = 'butt';
  },
  reportdoc(c) {
    shadow(c, 42);
    paper(c, 22, 8, 76, 100); c.fillStyle = '#2f5d9e'; c.fillRect(30, 18, 44, 7); lines(c, 30, 32, 60, 2, 9);
    for (const [x, h, col] of [[34, 20, '#9fc6dc'], [50, 34, '#3f8ee0'], [66, 26, '#2bb35a'], [82, 42, '#e5484d']]) { c.fillStyle = col; c.fillRect(x, 96 - h, 10, h); }
    c.fillStyle = '#c9d2dc'; c.fillRect(30, 96, 64, 3);
  },
  deadline(c) {
    shadow(c, 46);
    c.fillStyle = '#e5484d'; circ(c, 60, 62, 40); c.fill(); c.fillStyle = '#fff'; circ(c, 60, 62, 32); c.fill();
    c.fillStyle = 'rgba(229,72,77,.25)'; c.beginPath(); c.moveTo(60, 62); c.arc(60, 62, 32, -Math.PI / 2, -Math.PI / 2 + TAU * .9); c.closePath(); c.fill();
    c.strokeStyle = '#2b2f38'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 62); c.lineTo(60, 38); c.moveTo(60, 62); c.lineTo(46, 54); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#e5484d'; circ(c, 30, 26, 10); c.fill(); circ(c, 90, 26, 10); c.fill();
    ktext(c, '!', 104, 98, 30, '#e5484d', '"Be Vietnam Pro",sans-serif');
  },
  submit(c) {
    shadow(c, 50);
    c.fillStyle = '#9aa7b5'; c.beginPath(); c.moveTo(10, 78); c.lineTo(110, 78); c.lineTo(100, 106); c.lineTo(20, 106); c.closePath(); c.fill(); c.fillStyle = '#c9d2dc'; c.fillRect(10, 76, 100, 6);
    paper(c, 36, 8, 48, 58); lines(c, 44, 18, 32, 4, 9);
    c.strokeStyle = '#2bb35a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(96, 20); c.lineTo(96, 60); c.moveTo(86, 50); c.lineTo(96, 62); c.lineTo(106, 50); c.stroke(); c.lineCap = 'butt';
  },
  overtime(c) {
    c.fillStyle = '#25305a'; rr(c, 4, 4, 112, 112, 14); c.fill();
    c.fillStyle = '#fff4b0'; circ(c, 92, 24, 12); c.fill(); c.fillStyle = '#25305a'; circ(c, 86, 20, 11); c.fill();
    c.fillStyle = '#3d4a78'; c.fillRect(22, 30, 52, 86);
    for (let r = 0; r < 7; r++) for (let k = 0; k < 4; k++) { c.fillStyle = (r * 3 + k) % 5 === 0 ? '#ffe36b' : '#2f3a66'; c.fillRect(28 + k * 12, 38 + r * 11, 8, 7); }
    c.fillStyle = '#ffe36b'; c.fillRect(40, 60, 8, 7); c.fillRect(64, 82, 8, 7);
    for (const [x, y] of [[14, 20], [104, 60], [98, 96]]) { c.fillStyle = '#fff'; circ(c, x, y, 1.6); c.fill(); }
  },
  gotowork(c) {
    c.fillStyle = '#ffe7c4'; rr(c, 4, 4, 112, 112, 14); c.fill();
    c.fillStyle = '#ffb347'; circ(c, 92, 30, 14); c.fill();
    c.fillStyle = '#9fc6dc'; c.fillRect(60, 40, 48, 70); c.fillStyle = '#7fb5d8'; for (let r = 0; r < 5; r++) c.fillRect(64, 46 + r * 12, 40, 4);
    suitPerson(c, 32, 108, 1.1, '#2f3a55', '#e5484d');
    c.fillStyle = '#8a5a3a'; rr(c, 44, 82, 14, 12, 2); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, 24); c.lineTo(44, 24); c.moveTo(36, 16); c.lineTo(46, 24); c.lineTo(36, 32); c.stroke(); c.lineCap = 'butt';
  },
  offwork(c) {
    const g = c.createLinearGradient(0, 0, 0, 120); g.addColorStop(0, '#ff9f6b'); g.addColorStop(1, '#ffd9a0'); c.fillStyle = g; rr(c, 4, 4, 112, 112, 14); c.fill();
    c.fillStyle = '#ff6b4a'; c.beginPath(); c.arc(30, 70, 16, Math.PI, 0); c.fill();
    c.fillStyle = '#6b7a9a'; c.fillRect(12, 70, 46, 46); c.fillStyle = '#ffe36b'; for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) c.fillRect(16 + k * 14, 76 + r * 12, 8, 6);
    suitPerson(c, 86, 110, 1.1, '#2f3a55', '#e5484d');
    c.fillStyle = '#8a5a3a'; rr(c, 96, 84, 14, 12, 2); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(70, 24); c.lineTo(104, 24); c.moveTo(96, 16); c.lineTo(106, 24); c.lineTo(96, 32); c.stroke(); c.lineCap = 'butt';
  },
  emailmsg(c) {
    shadow(c, 50);
    c.fillStyle = '#fff'; rr(c, 10, 28, 100, 70, 8); c.fill(); c.strokeStyle = '#3f8ee0'; c.lineWidth = 4; rr(c, 10, 28, 100, 70, 8); c.stroke();
    c.beginPath(); c.moveTo(14, 32); c.lineTo(60, 66); c.lineTo(106, 32); c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 100, 28, 14); c.fill(); ktext(c, '@', 100, 28, 18, '#fff', '"Be Vietnam Pro",sans-serif');
  },
  attach(c) {
    shadow(c, 42);
    paper(c, 26, 14, 68, 90); lines(c, 34, 50, 52, 4, 11);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(44, 46); c.lineTo(44, 14); c.arc(54, 14, 10, Math.PI, 0); c.lineTo(64, 40); c.arc(58, 40, 6, 0, Math.PI); c.lineTo(52, 20); c.stroke(); c.lineCap = 'butt';
  },
  savefile(c) {
    shadow(c, 44);
    c.fillStyle = '#3f6fb5'; rr(c, 16, 12, 88, 92, 8); c.fill();
    c.fillStyle = '#c9d2dc'; c.fillRect(34, 12, 50, 32); c.fillStyle = '#3f6fb5'; c.fillRect(68, 16, 10, 24);
    c.fillStyle = '#fff'; rr(c, 28, 58, 64, 40, 4); c.fill(); lines(c, 36, 66, 48, 3, 9);
  },
  teamdinner(c) {
    c.fillStyle = '#5a3a2e'; rr(c, 4, 4, 112, 112, 14); c.fill();
    c.fillStyle = '#9aa7b5'; ell(c, 60, 64, 46, 32); c.fill(); c.fillStyle = '#2b2f38'; ell(c, 60, 64, 28, 18); c.fill();
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 2; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(36, 64 + k * 6); c.lineTo(84, 64 + k * 6); c.stroke(); }
    for (const [x, y] of [[50, 60], [64, 66], [72, 58]]) { c.fillStyle = '#e8a08a'; rr(c, x - 7, y - 3, 14, 6, 2); c.fill(); c.fillStyle = '#fff3e8'; c.fillRect(x - 6, y - 1, 12, 1.4); }
    for (const [x, y] of [[16, 30], [104, 30], [16, 98], [104, 98]]) { c.fillStyle = '#2bb35a'; rr(c, x - 4, y - 16, 8, 18, 3); c.fill(); c.fillStyle = '#e9f7ee'; c.fillRect(x - 3, y - 10, 6, 5); }
    c.fillStyle = 'rgba(255,255,255,.35)'; circ(c, 50, 30, 6); c.fill(); circ(c, 60, 20, 8); c.fill(); circ(c, 70, 30, 5); c.fill();
  },
  bossman(c) {
    shadow(c, 40);
    suitPerson(c, 60, 112, 1.6, '#2b2f38', '#3f6fb5', '#77706b', '#efc39f');
    c.strokeStyle = '#2b2f38'; c.lineWidth = 2.5; circ(c, 52, 40, 6); c.stroke(); circ(c, 68, 40, 6); c.stroke(); c.beginPath(); c.moveTo(58, 40); c.lineTo(62, 40); c.stroke();
    star(c, 98, 18, 12, 5, '#ffd24a');
  },
  coworker(c) {
    shadow(c, 52);
    suitPerson(c, 38, 110, 1.25, '#3f8ee0', null, '#3a2420');
    suitPerson(c, 82, 110, 1.25, '#2f3a55', '#e5484d');
    for (const x of [38, 82]) { c.strokeStyle = '#2bb35a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 6, 70); c.lineTo(x, 84); c.lineTo(x + 6, 70); c.stroke(); c.fillStyle = '#fff'; c.fillRect(x - 6, 84, 12, 10); }
  },
  grillmeat(c) {
    shadow(c, 50);
    c.fillStyle = '#5d6b7a'; ell(c, 60, 74, 50, 30); c.fill(); c.fillStyle = '#2b2f38'; ell(c, 60, 70, 42, 24); c.fill();
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 2; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(22, 70 + k * 6); c.lineTo(98, 70 + k * 6); c.stroke(); }
    for (const [x, y, a] of [[44, 64, -.2], [64, 72, .1], [80, 62, -.1]]) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#d98a6a'; rr(c, -12, -5, 24, 10, 3); c.fill(); c.fillStyle = '#fff1e6'; c.fillRect(-11, -1, 22, 2); c.fillStyle = 'rgba(90,40,20,.6)'; c.fillRect(-8, -5, 2, 10); c.fillRect(4, -5, 2, 10); c.restore(); }
    c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, 46, 30, 7); c.fill(); circ(c, 56, 18, 9); c.fill(); circ(c, 70, 28, 6); c.fill();
    c.strokeStyle = '#c9d2dc'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(96, 22); c.lineTo(76, 60); c.moveTo(104, 26); c.lineTo(80, 62); c.stroke(); c.lineCap = 'butt';
  },
  pourdrink(c) {
    shadow(c, 40);
    c.save(); c.translate(56, 38); c.rotate(.9);
    c.fillStyle = '#2bb35a'; rr(c, -12, -30, 24, 52, 6); c.fill(); c.fillRect(-5, -44, 10, 16); c.fillStyle = '#e9f7ee'; c.fillRect(-9, -12, 18, 14);
    c.restore();
    c.strokeStyle = '#d6efff'; c.lineWidth = 4; c.beginPath(); c.moveTo(82, 58); c.quadraticCurveTo(86, 70, 84, 80); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(70, 78); c.lineTo(98, 78); c.lineTo(94, 104); c.lineTo(74, 104); c.closePath(); c.fill(); c.fillStyle = '#d6efff'; c.fillRect(74, 86, 20, 16);
  },
  twohands(c) {
    shadow(c, 44);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(46, 24); c.lineTo(74, 24); c.lineTo(70, 54); c.lineTo(50, 54); c.closePath(); c.fill(); c.fillStyle = '#d6efff'; c.fillRect(50, 32, 20, 20);
    c.fillStyle = '#f6d0b5'; rr(c, 18, 44, 36, 20, 10); c.fill(); rr(c, 66, 44, 36, 20, 10); c.fill();
    c.fillStyle = '#f6d0b5'; rr(c, 40, 52, 14, 12, 6); c.fill(); rr(c, 66, 52, 14, 12, 6); c.fill();
    c.fillStyle = '#2f3a55'; c.fillRect(4, 48, 18, 14); c.fillRect(98, 48, 18, 14);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(60, 96); c.bezierCurveTo(40, 80, 44, 68, 60, 78); c.bezierCurveTo(76, 68, 80, 80, 60, 96); c.fill();
  },
  softdrink(c) {
    shadow(c, 40);
    c.fillStyle = '#e5484d'; rr(c, 34, 30, 44, 74, 8); c.fill(); c.fillStyle = '#c9d2dc'; ell(c, 56, 30, 22, 6); c.fill(); c.fillStyle = '#fff'; rr(c, 40, 54, 32, 18, 4); c.fill();
    c.fillStyle = '#e5484d'; ktext(c, '사이다', 56, 63, 11, '#e5484d');
    c.strokeStyle = '#2bb35a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(62, 30); c.lineTo(74, 6); c.lineTo(86, 6); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#9fd4ff'; for (const [x, y, r] of [[92, 40, 5], [100, 56, 3.4], [90, 68, 4]]) { circ(c, x, y, r); c.fill(); }
  },
  adapt(c) {
    shadow(c, 46);
    c.fillStyle = '#3f8ee0'; rr(c, 10, 34, 50, 50, 6); c.fill(); circ(c, 60, 59, 10); c.fill();
    c.fillStyle = '#2bb35a'; rr(c, 62, 34, 50, 50, 6); c.fill(); c.fillStyle = '#3f8ee0'; circ(c, 62, 59, 10); c.fill();
    c.fillStyle = '#ffd24a'; star(c, 96, 22, 10, 4.5, '#ffd24a');
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(24, 60); c.lineTo(32, 68); c.lineTo(46, 50); c.stroke();
  },
  cheers(c) {
    shadow(c, 44);
    c.save(); c.translate(42, 60); c.rotate(.28); c.fillStyle = '#ffd24a'; rr(c, -14, -26, 28, 48, 5); c.fill(); c.fillStyle = '#fff'; rr(c, -14, -32, 28, 12, 6); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 4; c.beginPath(); c.arc(-16, -2, 9, Math.PI / 2, Math.PI * 1.5); c.stroke(); c.restore();
    c.save(); c.translate(78, 60); c.rotate(-.28); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-10, -22); c.lineTo(10, -22); c.lineTo(8, 18); c.lineTo(-8, 18); c.closePath(); c.fill(); c.fillStyle = '#d6efff'; c.fillRect(-8, -10, 16, 26); c.restore();
    c.strokeStyle = '#ff9f43'; c.lineWidth = 3; c.lineCap = 'round'; for (const [x1, y1, x2, y2] of [[60, 22, 60, 10], [48, 26, 42, 16], [72, 26, 78, 16]]) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); } c.lineCap = 'butt';
  }
});

// ───── đồ vật phố văn phòng (gốc toạ độ = chân giữa) ─────
Object.assign(ART, {
  officeTower(c, o) {
    const w = o.w, h = o.h, tint = o.tint || '#7fb5d8', acc = o.acc || '#2f5d9e', r = rng(w * 13 + h);
    c.fillStyle = 'rgba(30,40,50,.22)'; c.fillRect(-w / 2 - 6, -4, w + 12, 9);
    // mặt kính: dải màu trời phản chiếu
    const g = c.createLinearGradient(-w / 2, -h, w / 2, 0); g.addColorStop(0, shade(tint, .25)); g.addColorStop(.5, tint); g.addColorStop(1, shade(tint, -.18));
    c.fillStyle = g; c.fillRect(-w / 2, -h, w, h - 60);
    c.fillStyle = shade(tint, -.12); c.fillRect(w / 2 - 26, -h, 26, h - 60);
    c.save(); c.beginPath(); c.rect(-w / 2, -h, w, h - 60); c.clip();
    for (let k = 0; k < 3; k++) { const x0 = -w / 2 + 30 + k * w * .34; c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.moveTo(x0, -h); c.lineTo(x0 + 30, -h); c.lineTo(x0 - 50, -60); c.lineTo(x0 - 80, -60); c.closePath(); c.fill(); }
    c.restore();
    // khung kính: vạch tầng, vạch dọc, vài ô sáng đèn
    const fh = 18, cw = 24;
    for (let y = -h + 40; y < -64; y += fh) {
      c.fillStyle = 'rgba(40,60,80,.28)'; c.fillRect(-w / 2, y, w, 2);
      for (let x = -w / 2 + cw; x < w / 2; x += cw) { if (r() < .07) { c.fillStyle = 'rgba(255,240,180,.55)'; c.fillRect(x - cw + 2, y + 3, cw - 4, fh - 5); } else if (r() < .05) { c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x - cw + 2, y + 3, cw - 4, 5); } }
    }
    c.fillStyle = 'rgba(40,60,80,.22)'; for (let x = -w / 2 + cw; x < w / 2; x += cw) c.fillRect(x - 1, -h + 34, 2, h - 98);
    // đỉnh toà, tên công ty
    c.fillStyle = shade(acc, -.15); c.fillRect(-w / 2 - 4, -h - 10, w + 8, 12); c.fillStyle = '#e9eef3'; c.fillRect(-w / 2, -h + 2, w, 32);
    c.fillStyle = acc; c.font = `bold ${o.fs || 17}px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.name, 0, -h + 19);
    if (o.logo) { c.fillStyle = o.logo; circ(c, -w / 2 + 18, -h + 18, 8); c.fill(); c.fillStyle = '#fff'; circ(c, -w / 2 + 18, -h + 18, 3.5); c.fill(); }
    // tầng trệt: sảnh kính, mái che, cửa xoay
    c.fillStyle = '#d9dee6'; c.fillRect(-w / 2, -60, w, 60); c.fillStyle = '#b8c2cf'; c.fillRect(-w / 2, -62, w, 4);
    c.fillStyle = '#cfe6f3'; c.fillRect(-w / 2 + 12, -50, w - 24, 50);
    c.fillStyle = 'rgba(80,100,120,.35)'; for (let x = -w / 2 + 12; x < w / 2 - 12; x += 30) c.fillRect(x, -50, 2, 50);
    c.fillStyle = acc; rr(c, -56, -64, 112, 10, 3); c.fill();
    if (o.door === 'rev') {
      // cửa xoay: trụ kính mái tròn, các cánh cửa xếp theo phối cảnh
      c.fillStyle = '#5d6b7a'; rr(c, -30, -58, 60, 8, 4); c.fill();
      c.fillStyle = 'rgba(190,225,245,.95)'; c.fillRect(-26, -50, 52, 50);
      c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-22, -48, 8, 46);
      c.fillStyle = '#5d6b7a'; c.fillRect(-28, -50, 4, 50); c.fillRect(24, -50, 4, 50); c.fillRect(-1.5, -50, 3, 50);
      c.fillStyle = 'rgba(93,107,122,.75)'; c.fillRect(-15, -50, 2.4, 50); c.fillRect(11, -50, 2.4, 50);
      c.fillStyle = '#c9d2dc'; c.fillRect(-26, -3, 52, 3);
    } else { c.fillStyle = '#9fc6dc'; c.fillRect(-22, -46, 44, 46); c.fillStyle = '#5d6b7a'; c.fillRect(-1, -46, 2, 46); }
    // chậu cây hai bên
    for (const x of [-w / 2 + 22, w / 2 - 22]) { c.fillStyle = '#5d6370'; rr(c, x - 11, -18, 22, 18, 3); c.fill(); c.fillStyle = '#4f8f45'; circ(c, x, -24, 12); c.fill(); c.fillStyle = '#62a852'; circ(c, x - 3, -27, 7); c.fill(); }
  },
  officeCafe(c) {
    const w = 250, h = 130;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 9);
    c.fillStyle = '#e9dcc7'; c.fillRect(-w / 2, -h, w, h); c.fillStyle = '#5a3a2e'; c.fillRect(-w / 2 - 6, -h - 10, w + 12, 12);
    koSign(c, 0, -h + 18, 120, 24, '#5a3a2e', '#fff3d6', '카페 오후', 16);
    stripes(c, -w / 2 + 6, -h + 34, w - 12, 16, '#2bb35a', '#fff', 14);
    c.fillStyle = '#ffe9c4'; c.fillRect(-w / 2 + 14, -86, 120, 62); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-w / 2 + 20, -82, 14, 54);
    c.fillStyle = '#8a5a3a'; c.fillRect(-w / 2 + 14, -54, 120, 4);
    for (const [x, col] of [[-w / 2 + 30, '#fff'], [-w / 2 + 50, '#a8784e'], [-w / 2 + 70, '#fff']]) { c.fillStyle = col; rr(c, x, -66, 10, 12, 2); c.fill(); }
    c.fillStyle = '#8a6a4a'; c.fillRect(w / 2 - 74, -86, 44, 86); c.fillStyle = '#bfe3f7'; c.fillRect(w / 2 - 68, -80, 32, 44); c.fillStyle = '#ffd24a'; circ(c, w / 2 - 38, -40, 2.4); c.fill();
    // bảng phấn trước quán
    c.fillStyle = '#8a6a4a'; c.beginPath(); c.moveTo(w / 2 - 14, 0); c.lineTo(w / 2 - 4, -36); c.lineTo(w / 2 + 6, 0); c.stroke();
    c.fillStyle = '#2f3b33'; rr(c, w / 2 - 18, -40, 26, 30, 2); c.fill(); c.fillStyle = '#fff'; c.font = `bold 7px ${KFONT}`; c.textAlign = 'center'; c.fillText('아메리카노', w / 2 - 5, -30); c.fillText('2,500', w / 2 - 5, -20);
  },
  cafeTable(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 26, 6); c.fill();
    c.fillStyle = '#5d6370'; c.fillRect(-2, -62, 4, 62); c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(-34, -56); c.quadraticCurveTo(0, -84, 34, -56); c.closePath(); c.fill(); c.fillStyle = '#fff'; for (const x of [-18, 6]) { c.beginPath(); c.moveTo(x, -70); c.lineTo(x + 10, -71); c.lineTo(x + 10, -58); c.lineTo(x, -58); c.closePath(); c.fill(); }
    c.fillStyle = '#e9eef3'; ell(c, 0, -22, 20, 6); c.fill(); c.fillStyle = '#9aa7b5'; c.fillRect(-2, -22, 4, 22);
    c.fillStyle = '#fff'; rr(c, -9, -32, 6, 9, 1); c.fill(); c.fillStyle = '#a8784e'; c.fillRect(-9, -29, 6, 3);
    for (const x of [-26, 22]) { c.fillStyle = '#8a6a4a'; c.fillRect(x - 6, -14, 12, 3); c.fillRect(x - 5, -11, 2, 11); c.fillRect(x + 3, -11, 2, 11); }
  },
  foodTruck(c, o) {
    const col = o.col || '#ff9f43';
    c.fillStyle = 'rgba(40,40,30,.25)'; ell(c, 0, 2, 92, 8); c.fill();
    c.fillStyle = col; rr(c, -90, -106, 140, 96, 8); c.fill(); c.fillStyle = shade(col, -.15); c.fillRect(-90, -24, 140, 14);
    // cửa bán hàng mở, mái che
    c.fillStyle = '#4a3a33'; c.fillRect(-74, -82, 104, 40); c.fillStyle = '#ffe9a8'; c.fillRect(-70, -78, 96, 32);
    c.fillStyle = shade(col, -.25); c.beginPath(); c.moveTo(-80, -86); c.lineTo(40, -86); c.lineTo(48, -100); c.lineTo(-88, -100); c.closePath(); c.fill();
    c.fillStyle = '#c9d2dc'; c.fillRect(-78, -44, 112, 6);
    for (const [x, k] of [[-56, 0], [-30, 1], [-4, 0]]) { c.fillStyle = k ? '#fff' : '#e5484d'; rr(c, x, -54, 14, 10, 3); c.fill(); }
    koSign(c, -20, -116, 108, 20, '#fff', shade(col, -.4), o.name, 13);
    c.fillStyle = shade(col, .2); rr(c, 50, -86, 44, 76, 8); c.fill(); c.fillStyle = '#bfe3f7'; rr(c, 60, -80, 28, 22, 4); c.fill();
    wheel(c, -58, -8, 11); wheel(c, 66, -8, 11);
    // bảng thực đơn
    c.fillStyle = '#2f3b33'; rr(c, -108, -60, 22, 34, 2); c.fill(); c.fillStyle = '#fff'; c.font = `bold 6px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; (o.menu || []).forEach((m, k) => c.fillText(m, -97, -52 + k * 9));
    c.fillStyle = '#5d6370'; c.fillRect(-98, -26, 2, 26);
  },
  gogijip(c) {
    const w = 290, h = 140;
    c.fillStyle = 'rgba(40,30,20,.22)'; c.fillRect(-w / 2 - 6, -4, w + 12, 9);
    c.fillStyle = '#5a3a2e'; c.fillRect(-w / 2, -h, w, h); c.fillStyle = '#3e2820'; c.fillRect(-w / 2 - 8, -h - 12, w + 16, 14);
    for (const x of [-w / 2 + 40, w / 2 - 50]) { c.fillStyle = '#9aa7b5'; c.fillRect(x, -h - 40, 10, 30); c.fillRect(x - 4, -h - 44, 18, 6); }
    koSign(c, -36, -h + 26, 150, 30, '#e5484d', '#fff', '고깃집 화로', 19);
    c.fillStyle = '#ffd24a'; rr(c, 64, -h + 12, 62, 26, 4); c.fill(); c.fillStyle = '#e5484d'; c.font = `bold 13px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('삼겹살', 95, -h + 26);
    // cửa trượt sáng đèn ấm, rèm vải
    c.fillStyle = '#ffd9a0'; c.fillRect(-w / 2 + 16, -88, w - 32, 76);
    c.fillStyle = '#3e2820'; for (let x = -w / 2 + 16; x <= w / 2 - 16; x += 43) c.fillRect(x - 2, -88, 4, 76);
    c.fillStyle = '#2b2f38'; c.fillRect(-w / 2 + 16, -88, w - 32, 16); c.fillStyle = '#fff'; c.font = `bold 10px ${KFONT}`; for (let x = -w / 2 + 38; x < w / 2 - 16; x += 43) c.fillText('화로', x, -80);
    // bóng người bên trong
    for (const [x, y] of [[-90, -40], [-60, -42], [20, -40], [52, -44], [96, -40]]) { c.fillStyle = 'rgba(90,50,30,.35)'; circ(c, x, y - 12, 7); c.fill(); rr(c, x - 9, y - 4, 18, 20, 6); c.fill(); }
    c.fillStyle = '#3e2820'; c.fillRect(-w / 2 + 12, -14, w - 24, 6);
    // két nước ngọt và bình ga ngoài cửa
    for (let k = 0; k < 2; k++) { c.fillStyle = '#2bb35a'; c.fillRect(w / 2 - 36, -22 - k * 14, 28, 13); c.fillStyle = '#1f8a45'; for (let i = 0; i < 4; i++) { circ(c, w / 2 - 32 + i * 7, -25 - k * 14, 2.2); c.fill(); } }
  },
  grillTable(c) {
    c.fillStyle = 'rgba(40,30,20,.25)'; ell(c, 0, 2, 44, 8); c.fill();
    c.fillStyle = '#9aa7b5'; c.fillRect(-4, -26, 8, 26); c.fillStyle = '#c9d2dc'; ell(c, 0, -28, 40, 12); c.fill(); c.fillStyle = '#9aa7b5'; ell(c, 0, -26, 40, 12); c.fill(); c.fillStyle = '#c9d2dc'; ell(c, 0, -29, 38, 11); c.fill();
    c.fillStyle = '#2b2f38'; ell(c, 0, -30, 18, 6); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 1; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(-16, -30 + k * 2); c.lineTo(16, -30 + k * 2); c.stroke(); }
    for (const [x, y] of [[-6, -31], [5, -29]]) { c.fillStyle = '#d98a6a'; rr(c, x - 5, y - 2, 10, 4, 1.5); c.fill(); }
    for (const [x, y] of [[-28, -32], [26, -30]]) { c.fillStyle = '#fff'; ell(c, x, y, 6, 2.4); c.fill(); c.fillStyle = '#4f9e4b'; ell(c, x, y - .6, 4, 1.4); c.fill(); }
    for (const x of [-18, 18]) { c.fillStyle = '#2bb35a'; rr(c, x - 2.5, -44, 5, 12, 1.5); c.fill(); }
  },
  bikeStation(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-90, -3, 180, 6);
    c.fillStyle = '#5d6370'; c.fillRect(-84, -6, 150, 4);
    for (let k = 0; k < 4; k++) {
      const x = -66 + k * 36;
      c.strokeStyle = '#2b2f38'; c.lineWidth = 2.4; circ(c, x - 10, -12, 9); c.stroke(); circ(c, x + 12, -12, 9); c.stroke();
      c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 10, -12); c.lineTo(x - 2, -28); c.lineTo(x + 10, -28); c.lineTo(x + 12, -12); c.moveTo(x - 2, -28); c.lineTo(x + 2, -12); c.moveTo(x + 10, -28); c.lineTo(x + 8, -34); c.stroke();
      c.fillStyle = '#2b2f38'; c.fillRect(x - 6, -32, 9, 3); c.fillStyle = '#ffd24a'; rr(c, x + 6, -36, 7, 4, 1); c.fill();
    }
    c.fillStyle = '#2bb35a'; rr(c, 76, -70, 22, 70, 4); c.fill(); c.fillStyle = '#2b2f38'; rr(c, 79, -64, 16, 20, 2); c.fill(); c.fillStyle = '#7fe0a0'; c.fillRect(81, -62, 12, 8);
    koSign(c, 0, -52, 110, 18, '#2bb35a', '#fff', '자전거 대여소', 12);
    c.fillStyle = '#5d6370'; c.fillRect(-2, -43, 4, 10);
  },
  taxiStand(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 10, 3); c.fill();
    c.fillStyle = '#5d6370'; c.fillRect(-2, -86, 4, 86);
    c.fillStyle = '#ffd24a'; rr(c, -30, -110, 60, 28, 5); c.fill(); c.strokeStyle = '#2b2f38'; c.lineWidth = 2; rr(c, -30, -110, 60, 28, 5); c.stroke();
    c.fillStyle = '#2b2f38'; c.font = `bold 11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('택시', 0, -101); c.font = `bold 8px ${KFONT}`; c.fillText('승강장', 0, -89);
  },
  jindo(c, t, moving) {
    const step = moving ? Math.sin(t * 12) * 2 : 0, wag = Math.sin(t * (moving ? 9 : 4)) * .3;
    c.fillStyle = 'rgba(40,40,30,.22)'; ell(c, 0, 1, 16, 4); c.fill();
    c.fillStyle = '#f7f1e6'; c.fillRect(-12 + step, -6, 4, 7); c.fillRect(6 - step, -6, 4, 7); c.fillRect(-7 - step, -6, 4, 7); c.fillRect(1 + step, -6, 4, 7);
    c.save(); c.translate(-13, -15); c.rotate(wag); c.strokeStyle = '#f7f1e6'; c.lineWidth = 4.4; c.lineCap = 'round'; c.beginPath(); c.arc(2, -5, 5, Math.PI * .6, Math.PI * 2.1); c.stroke(); c.lineCap = 'butt'; c.restore();
    c.fillStyle = '#f7f1e6'; ell(c, -1, -12, 14, 8); c.fill(); c.fillStyle = 'rgba(200,180,150,.35)'; ell(c, -2, -9, 12, 4); c.fill();
    c.fillStyle = '#f7f1e6'; circ(c, 12, -20, 7.5); c.fill(); ell(c, 17, -17, 5, 3.4); c.fill();
    c.beginPath(); c.moveTo(7, -25); c.lineTo(8, -33); c.lineTo(12, -26); c.closePath(); c.fill(); c.beginPath(); c.moveTo(13, -26); c.lineTo(17, -33); c.lineTo(18, -24); c.closePath(); c.fill();
    c.fillStyle = '#ffc2c8'; c.beginPath(); c.moveTo(9, -26); c.lineTo(9.6, -30); c.lineTo(11, -26.4); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, 11, -21, 1.2); c.fill(); circ(c, 15.5, -21, 1.2); c.fill(); circ(c, 21, -17.4, 1.6); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(6, -15, 9, 2);
  },
  // toà Quốc hội ở xa (vẽ trong nền)
  assemblyBg(c) {
    c.fillStyle = '#d9d4c7'; c.fillRect(-150, -70, 300, 70); c.fillStyle = '#c9c3b4'; c.fillRect(-160, -6, 320, 8);
    c.fillStyle = '#e8e3d6'; for (let x = -134; x <= 134; x += 22) c.fillRect(x - 4, -66, 8, 60);
    c.fillStyle = '#c9c3b4'; c.fillRect(-156, -78, 312, 10); c.fillRect(-120, -92, 240, 14);
    c.fillStyle = '#7fae98'; c.beginPath(); c.ellipse(0, -92, 92, 56, 0, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-24, -110, 30, 26, -.4, 0, TAU); c.fill();
    c.fillStyle = '#6c9a85'; c.fillRect(-92, -94, 184, 4);
  }
});
