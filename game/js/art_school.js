// Hình vẽ cho Vùng 3 (Trường tiếng Hàn): nhân vật, biểu tượng đồ dùng học tập và xe cộ, toà nhà, xe chạy, chim bồ câu
Object.assign(LOOK, {
  lee: { skin: '#f8d3bc', hair: '#2a1d1d', style: 'long', top: '#4cb08c', bot: '#3c3f55', dress: true, book: true },
  guard: { skin: '#eec5a8', hair: '#3a3a3a', style: 'short', top: '#2f4a73', bot: '#2b3445', mustache: true, vest: '#26395a' },
  yuki: { skin: '#f9d8c2', hair: '#2e1f1f', style: 'bob', top: '#ffd24a', bot: '#3a4f7a', pack: '#ff7ab0', clip: '#ff7ab0' },
  junho: { skin: '#f3cbb0', hair: '#241b1b', style: 'spiky', top: '#3f8ee0', bot: '#2f3a4f', vest: '#2f5d9e' },
  kang: { skin: '#efc8ab', hair: '#cfcac4', style: 'bald', top: '#4a4038', bot: '#3a3532', glasses: true, tie: '#b8352a', shirt: true }
});

// ───── biểu tượng (120×120) ─────
function bookShape(c, x, y, w, h, col, a = 0) {
  c.save(); c.translate(x, y); c.rotate(a);
  c.fillStyle = shade(col, -.3); rr(c, -w / 2, -h / 2 + 3, w, h, 3); c.fill();
  c.fillStyle = '#fff6e0'; c.fillRect(-w / 2 + 3, -h / 2 + 2, w - 5, h - 2);
  c.fillStyle = col; rr(c, -w / 2, -h / 2, w - 4, h - 2, 3); c.fill();
  c.fillStyle = shade(col, -.2); c.fillRect(-w / 2, -h / 2, 6, h - 2);
  c.restore();
}
function wheel(c, x, y, r) { c.fillStyle = '#2b2b30'; circ(c, x, y, r); c.fill(); c.fillStyle = '#9aa2ad'; circ(c, x, y, r * .42); c.fill(); }
Object.assign(ICONS, {
  school(c) {
    c.fillStyle = 'rgba(0,0,0,.12)'; ell(c, 60, 102, 50, 6); c.fill();
    c.fillStyle = '#f2e6d0'; c.fillRect(12, 52, 96, 48);
    c.fillStyle = '#e3d3b6'; c.fillRect(44, 30, 32, 70);
    c.fillStyle = '#b8352a'; c.beginPath(); c.moveTo(40, 32); c.lineTo(60, 16); c.lineTo(80, 32); c.closePath(); c.fill();
    c.fillStyle = '#fff'; circ(c, 60, 44, 8); c.fill(); c.strokeStyle = '#2b2230'; c.lineWidth = 1.6; c.stroke(); c.beginPath(); c.moveTo(60, 44); c.lineTo(60, 39); c.moveTo(60, 44); c.lineTo(64, 45); c.stroke();
    c.fillStyle = '#8ec6e6'; for (const x of [18, 32, 84, 98]) for (const y of [60, 78]) c.fillRect(x, y, 10, 10);
    c.fillStyle = '#6b4a2e'; c.fillRect(52, 74, 16, 26);
    c.fillStyle = '#4b5663'; c.fillRect(8, 48, 104, 6);
  },
  classroom(c) {
    c.fillStyle = '#2f5d4a'; rr(c, 14, 16, 92, 54, 4); c.fill();
    c.strokeStyle = '#b07a4f'; c.lineWidth = 5; rr(c, 14, 16, 92, 54, 4); c.stroke();
    c.fillStyle = '#fff'; c.font = `18px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('가나다', 60, 42);
    c.fillStyle = '#c9a77a'; for (const x of [22, 62]) { rr(c, x, 80, 36, 8, 2); c.fill(); c.fillRect(x + 4, 88, 4, 14); c.fillRect(x + 28, 88, 4, 14); }
  },
  book(c) {
    bookShape(c, 60, 62, 70, 84, '#e5484d', -.08);
    c.fillStyle = '#fff'; c.font = `16px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.save(); c.translate(62, 56); c.rotate(-.08); c.fillText('한국어', 0, 0); c.fillStyle = '#ffd24a'; c.fillRect(-20, 14, 40, 4); c.restore();
  },
  notebook(c) {
    c.save(); c.translate(60, 62); c.rotate(.06);
    c.fillStyle = '#4cb08c'; rr(c, -34, -44, 68, 88, 4); c.fill();
    c.fillStyle = '#fff'; rr(c, -24, -22, 48, 18, 3); c.fill();
    c.fillStyle = '#9aa2ad'; for (let i = 0; i < 3; i++) c.fillRect(-18, -18 + i * 5, 36, 1.5);
    c.fillStyle = '#2b2230'; for (let y = -38; y < 42; y += 10) { circ(c, -34, y, 3); c.fill(); }
    c.restore();
  },
  pencil(c) {
    c.save(); c.translate(60, 60); c.rotate(-.75);
    c.fillStyle = '#ffd24a'; c.fillRect(-40, -8, 64, 16); c.fillStyle = '#f2b33d'; c.fillRect(-40, 2, 64, 6);
    c.fillStyle = '#ff9aa8'; rr(c, -54, -8, 12, 16, 3); c.fill(); c.fillStyle = '#c9ced6'; c.fillRect(-44, -8, 6, 16);
    c.fillStyle = '#f2d3a8'; c.beginPath(); c.moveTo(24, -8); c.lineTo(46, 0); c.lineTo(24, 8); c.closePath(); c.fill();
    c.fillStyle = '#2b2230'; c.beginPath(); c.moveTo(39, -3); c.lineTo(46, 0); c.lineTo(39, 3); c.closePath(); c.fill();
    c.restore();
  },
  pen(c) {
    c.save(); c.translate(60, 60); c.rotate(-.75);
    c.fillStyle = '#3f8ee0'; rr(c, -46, -7, 70, 14, 6); c.fill();
    c.fillStyle = '#2f6fb3'; c.fillRect(-46, 1, 70, 4);
    c.fillStyle = '#d8dde3'; c.beginPath(); c.moveTo(24, -6); c.lineTo(42, 0); c.lineTo(24, 6); c.closePath(); c.fill();
    c.fillStyle = '#2b2230'; circ(c, 43, 0, 2); c.fill();
    c.fillStyle = '#2f6fb3'; rr(c, -40, -12, 34, 4, 2); c.fill();
    c.restore();
  },
  eraser(c) {
    c.save(); c.translate(60, 64); c.rotate(-.2);
    c.fillStyle = 'rgba(0,0,0,.12)'; rr(c, -38, 18, 80, 8, 4); c.fill();
    c.fillStyle = '#fff'; rr(c, -40, -20, 80, 40, 7); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#3f8ee0'; c.fillRect(-8, -20, 48, 40); c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(-8, -4, 48, 4); c.fillRect(-8, 4, 48, 2);
    c.restore();
  },
  clock(c, x = 60, y = 60, s = 1, h = 3, m = 0) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e5484d'; circ(c, -26, -38, 10); c.fill(); circ(c, 26, -38, 10); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 0, 4, 42); c.fill();
    c.fillStyle = '#fff'; circ(c, 0, 4, 34); c.fill();
    c.fillStyle = '#2b2230'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circ(c, Math.sin(a) * 28, 4 - Math.cos(a) * 28, i % 3 ? 1.5 : 3); c.fill(); }
    c.strokeStyle = '#2b2230'; c.lineCap = 'round';
    const ha = (h % 12 + m / 60) / 12 * TAU, ma = m / 60 * TAU;
    c.lineWidth = 5; c.beginPath(); c.moveTo(0, 4); c.lineTo(Math.sin(ha) * 16, 4 - Math.cos(ha) * 16); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(0, 4); c.lineTo(Math.sin(ma) * 25, 4 - Math.cos(ma) * 25); c.stroke();
    c.fillStyle = '#e5484d'; circ(c, 0, 4, 4); c.fill();
    c.fillStyle = '#b8352a'; c.fillRect(-30, 40, 8, 10); c.fillRect(22, 40, 8, 10);
    c.restore();
  },
  friends(c) {
    c.translate(60, 114);
    c.save(); c.translate(-22, 0); c.scale(1.45, 1.45); drawChibi(c, LOOK.yuki, 'down', .3); c.restore();
    c.save(); c.translate(22, 0); c.scale(1.45, 1.45); drawChibi(c, LOOK.nam, 'down', .3); c.restore();
    c.fillStyle = '#ff5d8f'; c.beginPath(); const hx = 0, hy = -96; c.moveTo(hx, hy + 6); c.bezierCurveTo(hx - 12, hy - 4, hx - 6, hy - 14, hx, hy - 6); c.bezierCurveTo(hx + 6, hy - 14, hx + 12, hy - 4, hx, hy + 6); c.fill();
  },
  exam(c) {
    c.save(); c.translate(58, 60);
    c.fillStyle = '#fff'; rr(c, -38, -46, 76, 92, 4); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#2b2230'; c.font = `12px ${KFONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('시험', -28, -32);
    for (let i = 0; i < 4; i++) { c.fillStyle = '#9aa2ad'; c.fillRect(-12, -14 + i * 14, 40, 3); c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-28, -14 + i * 14); c.lineTo(-24, -10 + i * 14); c.lineTo(-17, -20 + i * 14); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 4; circ(c, 22, -30, 13); c.stroke();
    c.fillStyle = '#e5484d'; c.font = `bold 13px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.fillText('100', 22, -29);
    c.restore();
  },
  library(c) {
    c.fillStyle = '#e9e2d4'; c.fillRect(14, 48, 92, 52);
    c.fillStyle = '#4b5663'; c.beginPath(); c.moveTo(8, 50); c.lineTo(60, 20); c.lineTo(112, 50); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (const x of [24, 44, 70, 90]) c.fillRect(x - 4, 56, 8, 40);
    c.fillStyle = '#c9c2b4'; c.fillRect(10, 96, 100, 6);
    const cs = ['#e5484d', '#3f8ee0', '#ffd24a', '#4cb08c'];
    for (let i = 0; i < 4; i++) { c.fillStyle = cs[i]; c.fillRect(52 + i * 4, 68, 4, 20); }
  },
  cafe(c) {
    c.fillStyle = '#f2e6d0'; c.fillRect(18, 46, 84, 56);
    stripes(c, 14, 34, 92, 14, '#6b4a2e', '#f2e6d0', 6);
    c.fillStyle = '#bfe3f7'; c.fillRect(26, 64, 28, 30); c.fillStyle = '#6b4a2e'; c.fillRect(66, 60, 26, 42);
    c.fillStyle = '#fff'; rr(c, 28, 74, 14, 14, 3); c.fill(); c.fillStyle = '#8a5a3a'; c.fillRect(30, 76, 10, 3);
  },
  coffee(c) {
    c.fillStyle = 'rgba(0,0,0,.12)'; ell(c, 60, 104, 40, 6); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(30, 40); c.lineTo(90, 40); c.lineTo(82, 104); c.lineTo(38, 104); c.closePath(); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#8a5a3a'; c.beginPath(); c.moveTo(33, 60); c.lineTo(87, 60); c.lineTo(84, 84); c.lineTo(36, 84); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.font = `bold 12px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('COFFEE', 60, 72);
    c.fillStyle = '#6b4a2e'; rr(c, 26, 30, 68, 12, 4); c.fill();
    c.strokeStyle = 'rgba(160,140,130,.7)'; c.lineWidth = 3; c.lineCap = 'round';
    for (const x of [48, 66]) { c.beginPath(); c.moveTo(x, 24); c.quadraticCurveTo(x - 6, 16, x, 8); c.stroke(); }
  },
  movie(c) {
    c.fillStyle = '#2b2230'; rr(c, 14, 40, 70, 60, 6); c.fill();
    c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { c.fillRect(18, 46 + i * 11, 6, 6); c.fillRect(74, 46 + i * 11, 6, 6); }
    c.fillStyle = '#8ec6e6'; c.fillRect(28, 46, 42, 48);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(42, 56); c.lineTo(60, 70); c.lineTo(42, 84); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(86, 62); c.lineTo(110, 50); c.lineTo(110, 102); c.lineTo(86, 90); c.closePath(); c.fill();
    c.fillStyle = '#2b2230'; c.save(); c.translate(48, 30); c.rotate(-.18); c.fillRect(-36, -8, 72, 12); c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) c.fillRect(-32 + i * 15, -8, 7, 12); c.restore();
  },
  bus(c) {
    c.fillStyle = 'rgba(0,0,0,.12)'; ell(c, 60, 98, 52, 6); c.fill();
    c.fillStyle = '#2bb35a'; rr(c, 8, 30, 104, 60, 10); c.fill();
    c.fillStyle = '#fff'; c.fillRect(8, 74, 104, 6);
    c.fillStyle = '#bfe3f7'; for (let i = 0; i < 4; i++) rr(c, 16 + i * 21, 40, 17, 22, 3), c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 100, 72, 10, 8, 2); c.fill();
    c.fillStyle = '#fff'; rr(c, 14, 28, 34, 10, 3); c.fill(); c.fillStyle = '#2bb35a'; c.font = `bold 9px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('7016', 31, 33.5);
    wheel(c, 30, 92, 10); wheel(c, 90, 92, 10);
  },
  subway(c) {
    c.fillStyle = '#c9ced6'; c.fillRect(6, 98, 108, 6);
    c.fillStyle = '#e9eef3'; rr(c, 20, 18, 80, 80, 14); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(20, 66, 80, 10);
    c.fillStyle = '#2b3445'; rr(c, 30, 28, 60, 30, 6); c.fill();
    c.fillStyle = '#ffd24a'; circ(c, 36, 84, 6); c.fill(); circ(c, 84, 84, 6); c.fill();
    c.fillStyle = '#fff'; rr(c, 46, 20, 28, 8, 3); c.fill(); c.fillStyle = '#3f8ee0'; c.font = `bold 7px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LINE 2', 60, 24.5);
  },
  taxi(c) {
    c.fillStyle = 'rgba(0,0,0,.12)'; ell(c, 60, 96, 52, 6); c.fill();
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(10, 86); c.lineTo(10, 64); c.lineTo(30, 60); c.lineTo(42, 40); c.lineTo(82, 40); c.lineTo(94, 60); c.lineTo(110, 64); c.lineTo(110, 86); c.closePath(); c.fill();
    c.fillStyle = '#bfe3f7'; c.beginPath(); c.moveTo(36, 60); c.lineTo(46, 46); c.lineTo(58, 46); c.lineTo(58, 60); c.closePath(); c.fill(); c.beginPath(); c.moveTo(64, 46); c.lineTo(78, 46); c.lineTo(88, 60); c.lineTo(64, 60); c.closePath(); c.fill();
    c.fillStyle = '#2b2230'; rr(c, 44, 28, 34, 12, 3); c.fill(); c.fillStyle = '#ffd24a'; c.font = `10px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('택시', 61, 34.5);
    c.fillStyle = '#ffd24a'; rr(c, 100, 68, 10, 6, 2); c.fill();
    wheel(c, 32, 88, 11); wheel(c, 88, 88, 11);
  },
  bike(c) {
    c.strokeStyle = '#2b2b30'; c.lineWidth = 5; circ(c, 30, 78, 20); c.stroke(); circ(c, 90, 78, 20); c.stroke();
    c.strokeStyle = '#e5484d'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); c.moveTo(30, 78); c.lineTo(52, 50); c.lineTo(82, 50); c.lineTo(90, 78); c.moveTo(52, 50); c.lineTo(60, 78); c.lineTo(82, 50); c.moveTo(30, 78); c.lineTo(60, 78); c.stroke();
    c.strokeStyle = '#2b2b30'; c.lineWidth = 4; c.beginPath(); c.moveTo(82, 50); c.lineTo(78, 36); c.lineTo(90, 34); c.moveTo(52, 50); c.lineTo(50, 40); c.stroke();
    c.fillStyle = '#2b2b30'; rr(c, 42, 36, 18, 6, 3); c.fill();
  },
  train(c) {
    c.fillStyle = '#9aa2ad'; c.fillRect(4, 98, 112, 5);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(6, 92); c.lineTo(6, 46); c.lineTo(80, 46); c.quadraticCurveTo(112, 50, 116, 92); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(6, 74, 108, 8);
    c.fillStyle = '#2b3445'; c.beginPath(); c.moveTo(84, 52); c.quadraticCurveTo(104, 56, 110, 70); c.lineTo(84, 70); c.closePath(); c.fill();
    c.fillStyle = '#bfe3f7'; for (let i = 0; i < 3; i++) rr(c, 14 + i * 22, 54, 16, 14, 3), c.fill();
    c.fillStyle = '#2b2b30'; for (const x of [24, 50, 92]) { circ(c, x, 94, 6); c.fill(); }
  },
  plane(c) {
    c.save(); c.translate(60, 60); c.rotate(-.35);
    c.fillStyle = '#e9eef3'; rr(c, -48, -9, 96, 18, 9); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(-6, 0); c.lineTo(-22, -42); c.lineTo(-10, -42); c.lineTo(16, 0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-6, 0); c.lineTo(-22, 42); c.lineTo(-10, 42); c.lineTo(16, 0); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-40, 0); c.lineTo(-50, -20); c.lineTo(-42, -20); c.lineTo(-30, 0); c.closePath(); c.fill();
    c.fillStyle = '#2b3445'; for (let i = 0; i < 6; i++) { circ(c, -24 + i * 9, -2, 2); c.fill(); }
    c.fillStyle = '#2b3445'; c.beginPath(); c.moveTo(48, 0); c.quadraticCurveTo(46, -8, 38, -7); c.lineTo(38, 0); c.fill();
    c.restore();
  }
});
// bài tập về nhà: tờ giấy và bút chì nhỏ
ICONS.homework = function (c) {
  c.save(); c.translate(56, 60); c.rotate(-.06);
  c.fillStyle = '#fff'; rr(c, -36, -46, 72, 92, 4); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#2b2230'; c.font = `13px ${KFONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('숙제', -26, -32);
  c.fillStyle = '#9aa2ad'; for (let i = 0; i < 5; i++) c.fillRect(-26, -16 + i * 12, 50 - (i % 2) * 14, 3);
  c.restore();
  c.save(); c.translate(52, 50); c.scale(.6, .6); ICONS.pencil(c); c.restore();
};

// Ảnh lớn trong lời thoại: lớp học, quyển sách, đồng hồ 3 giờ
const _picBase2 = picCanvas;
picCanvas = function (kind) {
  if (kind !== 'classroom' && kind !== 'book' && kind !== 'clock3') return _picBase2(kind);
  const w = 300, h = 190, d = Math.min(2, window.devicePixelRatio || 1);
  const cv = document.createElement('canvas'); cv.width = w * d; cv.height = h * d;
  const c = cv.getContext('2d'); c.scale(d, d);
  if (kind === 'classroom') {
    c.fillStyle = '#f6efe2'; c.fillRect(0, 0, w, 130); c.fillStyle = '#d9b98c'; c.fillRect(0, 130, w, 60);
    c.fillStyle = '#2f5d4a'; rr(c, 40, 16, 220, 74, 4); c.fill(); c.strokeStyle = '#b07a4f'; c.lineWidth = 6; rr(c, 40, 16, 220, 74, 4); c.stroke();
    c.fillStyle = '#fff'; c.font = `24px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('한국어 수업', 150, 44);
    c.font = `15px ${KFONT}`; c.fillText('가 나 다 라 마', 150, 72);
    c.save(); c.translate(250, 28); c.scale(.24, .24); ICONS.clock(c, 60, 60, 1, 9, 0); c.restore();
    c.save(); c.translate(56, 182); c.scale(1.5, 1.5); drawChibi(c, LOOK.lee, 'down', .3); c.restore();
    for (let i = 0; i < 3; i++) { const x = 110 + i * 62; c.fillStyle = '#c9a77a'; rr(c, x, 140, 50, 10, 2); c.fill(); c.fillStyle = '#8a5a3a'; c.fillRect(x + 4, 150, 4, 30); c.fillRect(x + 42, 150, 4, 30); bookShape(c, x + 22, 134, 20, 12, ['#e5484d', '#3f8ee0', '#4cb08c'][i]); }
  } else if (kind === 'book') {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fff2d6'); g.addColorStop(1, '#ffe6ef');
    c.fillStyle = g; rr(c, 0, 0, w, h, 12); c.fill();
    c.save(); c.translate(w / 2 - 75, 10); c.scale(1.4, 1.4); ICONS.book(c); c.restore();
    c.fillStyle = '#2b2230'; c.font = `22px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 250, 60);
  } else {
    c.fillStyle = '#e9eef3'; rr(c, 0, 0, w, h, 12); c.fill();
    c.fillStyle = '#d8dde3'; for (let x = 0; x < w; x += 20) c.fillRect(x, 0, 1, h);
    c.save(); c.translate(w / 2 - 78, 10); c.scale(1.3, 1.3); ICONS.clock(c, 60, 60, 1, 3, 0); c.restore();
  }
  return cv;
};

// ───── đồ vật trong phố trường học (gốc toạ độ = chân giữa) ─────
function winGrid(c, x0, y0, cols, rows, ww, wh, gx, gy, glass, frame) {
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const x = x0 + i * (ww + gx), y = y0 + j * (wh + gy);
    c.fillStyle = glass; c.fillRect(x, y, ww, wh);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + 2, y + 2, ww * .35, wh - 4);
    c.strokeStyle = frame; c.lineWidth = 2; c.strokeRect(x, y, ww, wh);
  }
}
Object.assign(ART, {
  school(c) {
    const w = 600, h = 250;
    c.fillStyle = 'rgba(40,40,30,.18)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    // hai cánh
    c.fillStyle = '#f2e6d0'; c.fillRect(-w / 2, -h + 50, w, h - 50);
    c.fillStyle = '#e6d6ba'; c.fillRect(-w / 2, -h + 50, w, 8);
    for (let f = 0; f < 3; f++) { c.fillStyle = '#d9c7a6'; c.fillRect(-w / 2, -h + 112 + f * 62, w, 4); }
    winGrid(c, -w / 2 + 18, -h + 66, 5, 3, 34, 38, 12, 24, '#9fd0ea', '#8a7a62');
    winGrid(c, w / 2 - 18 - 5 * 34 - 4 * 12, -h + 66, 5, 3, 34, 38, 12, 24, '#9fd0ea', '#8a7a62');
    // khối giữa có tháp đồng hồ
    c.fillStyle = '#e3d3b6'; c.fillRect(-80, -h, 160, h);
    c.fillStyle = '#b8352a'; c.beginPath(); c.moveTo(-92, -h + 2); c.lineTo(0, -h - 46); c.lineTo(92, -h + 2); c.closePath(); c.fill();
    c.fillStyle = '#8f281f'; c.fillRect(-92, -h, 184, 6);
    c.fillStyle = '#fff'; circ(c, 0, -h + 40, 26); c.fill(); c.strokeStyle = '#5b3a24'; c.lineWidth = 4; c.stroke();
    c.fillStyle = '#2b2230'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circ(c, Math.sin(a) * 20, -h + 40 - Math.cos(a) * 20, i % 3 ? 1.2 : 2.4); c.fill(); }
    koSign(c, 0, -h + 96, 140, 30, '#2f4a73', '#fff', '한국어 학교', 20);
    winGrid(c, -60, -h + 124, 3, 1, 30, 34, 15, 0, '#9fd0ea', '#8a7a62');
    // cửa chính
    c.fillStyle = '#5b3a24'; rr(c, -46, -78, 92, 78, 4); c.fill();
    c.fillStyle = '#bfe3f7'; c.fillRect(-40, -72, 38, 66); c.fillRect(2, -72, 38, 66);
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-36, -68, 10, 58); c.fillRect(6, -68, 10, 58);
    c.fillStyle = '#ffd24a'; c.fillRect(-6, -40, 3, 10); c.fillRect(4, -40, 3, 10);
    c.fillStyle = '#8f281f'; c.fillRect(-60, -88, 120, 10);
    // mái hai cánh
    c.fillStyle = '#4b5663'; c.fillRect(-w / 2 - 8, -h + 44, w / 2 - 72, 10); c.fillRect(88, -h + 44, w / 2 - 80, 10);
    // bậc thềm
    c.fillStyle = '#c9c2b4'; c.fillRect(-60, -8, 120, 8); c.fillStyle = '#bdb6aa'; c.fillRect(-70, -3, 140, 3);
  },
  library(c) {
    const w = 250, h = 180;
    c.fillStyle = 'rgba(40,40,30,.18)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    c.fillStyle = '#e9e2d4'; c.fillRect(-w / 2, -h + 40, w, h - 40);
    c.fillStyle = '#4b5663'; c.beginPath(); c.moveTo(-w / 2 - 14, -h + 44); c.lineTo(0, -h - 6); c.lineTo(w / 2 + 14, -h + 44); c.closePath(); c.fill();
    c.fillStyle = '#e9e2d4'; c.beginPath(); c.moveTo(-w / 2 + 14, -h + 38); c.lineTo(0, -h + 8); c.lineTo(w / 2 - 14, -h + 38); c.closePath(); c.fill();
    c.fillStyle = '#fff'; circ(c, 0, -h + 26, 8); c.fill();
    koSign(c, 0, -h + 64, 110, 28, '#5b3a24', '#ffe9b8', '도서관', 19);
    c.fillStyle = '#9fd0ea'; c.fillRect(-w / 2 + 16, -h + 86, w - 32, 70);
    const cs = ['#e5484d', '#3f8ee0', '#ffd24a', '#4cb08c', '#b38cf0', '#ff9f43'];
    for (let s = 0; s < 2; s++) { c.fillStyle = '#8a5a3a'; c.fillRect(-w / 2 + 16, -h + 118 + s * 30, w - 32, 3); for (let i = 0; i < 26; i++) { c.fillStyle = cs[(i + s * 3) % 6]; c.fillRect(-w / 2 + 20 + i * 8, -h + 100 + s * 30, 6, 18 - (i % 3) * 3); } }
    c.fillStyle = '#fff'; for (const x of [-w / 2 + 8, -w / 2 + 70, w / 2 - 78, w / 2 - 16]) { c.fillRect(x, -h + 44, 10, h - 48); c.fillStyle = '#d9d2c4'; c.fillRect(x + 7, -h + 44, 3, h - 48); c.fillStyle = '#fff'; }
    c.fillStyle = '#5b3a24'; rr(c, -18, -54, 36, 54, 3); c.fill(); c.fillStyle = '#bfe3f7'; c.fillRect(-14, -50, 28, 20);
    c.fillStyle = '#c9c2b4'; c.fillRect(-w / 2 - 4, -6, w + 8, 6);
  },
  station(c) {
    const w = 230;
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 0, w / 2 + 6, 10); c.fill();
    // toà nhà phía sau
    c.fillStyle = '#d6dde5'; c.fillRect(-w / 2, -200, w, 200);
    winGrid(c, -w / 2 + 14, -188, 6, 2, 26, 30, 10, 14, '#a9cbe0', '#8d99a6');
    // biển ga
    c.fillStyle = '#2b3445'; rr(c, -w / 2 + 10, -102, w - 20, 34, 4); c.fill();
    c.fillStyle = '#2bb35a'; circ(c, -w / 2 + 34, -85, 12); c.fill(); c.fillStyle = '#fff'; c.font = `bold 13px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('2', -w / 2 + 34, -84);
    c.fillStyle = '#fff'; c.font = `21px ${KFONT}`; c.fillText('봄역', 4, -85);
    c.fillStyle = '#9aa7b5'; c.font = `700 10px "Be Vietnam Pro",sans-serif`; c.fillText('Bom Station', 74, -84);
    // mái kính lối xuống
    c.fillStyle = '#5d6b7a'; c.fillRect(-70, -62, 5, 62); c.fillRect(65, -62, 5, 62);
    c.fillStyle = 'rgba(170,215,240,.75)'; c.beginPath(); c.moveTo(-80, -58); c.quadraticCurveTo(0, -78, 80, -58); c.lineTo(80, -50); c.quadraticCurveTo(0, -70, -80, -50); c.closePath(); c.fill();
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 2; c.stroke();
    // bậc thang đi xuống
    c.fillStyle = '#3a3f4b'; c.fillRect(-60, -50, 120, 50);
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#9aa2ad' : '#b8c0ca'; c.fillRect(-60 + i * 2, -50 + i * 8, 120 - i * 4, 8); }
    c.fillStyle = '#5d6b7a'; c.fillRect(-64, -50, 6, 50); c.fillRect(58, -50, 6, 50);
    c.fillStyle = '#ffd24a'; c.fillRect(-60, -3, 120, 3);
  },
  booth(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 34, 7); c.fill();
    c.fillStyle = '#e9eef3'; c.fillRect(-28, -60, 56, 60);
    c.fillStyle = '#9fd0ea'; c.fillRect(-22, -52, 44, 24);
    c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-20, -50, 10, 20);
    c.fillStyle = '#2f4a73'; c.fillRect(-32, -70, 64, 12);
    c.fillStyle = '#fff'; c.font = `10px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('경비실', 0, -64);
    c.fillStyle = '#c9ced6'; c.fillRect(-28, -6, 56, 6);
  },
  gatePillar(c, o) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 16, 5); c.fill();
    c.fillStyle = '#c9b89a'; c.fillRect(-12, -70, 24, 70); c.fillStyle = '#b4a384'; c.fillRect(-12, -70, 24, 6); c.fillRect(6, -64, 6, 64);
    c.fillStyle = '#8f281f'; rr(c, -15, -78, 30, 10, 3); c.fill();
    if (o.text) { c.fillStyle = '#2f4a73'; rr(c, -9, -60, 18, 46, 2); c.fill(); c.fillStyle = '#fff'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; [...o.text].forEach((ch, i) => c.fillText(ch, 0, -52 + i * 13)); }
  },
  schoolFence(c, o) {
    const len = o.len;
    if (o.v) {
      c.fillStyle = '#5d6b7a'; c.fillRect(-2, -len - 30, 4, len);
      c.fillStyle = '#5d6b7a'; for (let y = -len - 30; y <= -30; y += 26) c.fillRect(-3, y, 6, 30);
      c.fillStyle = '#2bb35a'; for (let y = -len - 22; y < -30; y += 13) { circ(c, 0, y, 4); c.fill(); }
      return;
    }
    c.fillStyle = '#5d6b7a'; c.fillRect(-len / 2, -30, len, 3); c.fillRect(-len / 2, -12, len, 3);
    for (let x = -len / 2; x <= len / 2; x += 8) c.fillRect(x - 1, -32, 2, 32);
    for (let x = -len / 2; x <= len / 2; x += 48) c.fillRect(x - 2.5, -36, 5, 36);
    c.fillStyle = '#ff9aa8'; for (let x = -len / 2 + 12; x < len / 2; x += 30) { circ(c, x, -29, 3); c.fill(); }
  },
  flagpole(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 22, 6); c.fill();
    c.fillStyle = '#c9c2b4'; rr(c, -20, -8, 40, 8, 2); c.fill();
    c.fillStyle = '#d8dde3'; c.fillRect(-2, -150, 4, 144); c.fillStyle = '#ffd24a'; circ(c, 0, -152, 4); c.fill();
    c.save(); c.translate(2, -146); c.scale(.56, .56); c.translate(-12, -28); ICONS.kr(c); c.restore();
  },
  podium(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 56, 9); c.fill();
    c.fillStyle = '#c9b89a'; c.fillRect(-52, -16, 104, 16); c.fillStyle = '#b4a384'; c.fillRect(-52, -16, 104, 4);
    c.fillStyle = '#8a5a3a'; c.fillRect(-12, -40, 24, 26); c.fillStyle = '#6b4a2e'; c.fillRect(-14, -42, 28, 4);
    c.fillStyle = '#ffd24a'; circ(c, 0, -28, 5); c.fill();
  },
  goalpost(c) {
    c.fillStyle = 'rgba(40,40,30,.15)'; c.fillRect(-40, -2, 80, 4);
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(-38, 0); c.lineTo(-38, -46); c.lineTo(38, -46); c.lineTo(38, 0); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1; for (let x = -32; x < 38; x += 8) { c.beginPath(); c.moveTo(x, -44); c.lineTo(x + 6, -4); c.stroke(); }
  },
  trafficPole(c, o) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 8, 3); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-2.5, -110, 5, 110);
    if (o.car) { c.fillRect(-2.5, -110, o.car * 46, 5); }
  },
  bikes(c) {
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 0, 2, 66, 7); c.fill();
    c.fillStyle = '#9aa2ad'; c.fillRect(-62, -14, 124, 3);
    const cs = ['#e5484d', '#3f8ee0', '#2bb35a', '#ffd24a'];
    for (let i = 0; i < 4; i++) {
      const x = -46 + i * 30;
      c.strokeStyle = '#2b2b30'; c.lineWidth = 2; circ(c, x - 9, -9, 8); c.stroke(); circ(c, x + 9, -9, 8); c.stroke();
      c.strokeStyle = cs[i]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 9, -9); c.lineTo(x - 2, -20); c.lineTo(x + 6, -20); c.lineTo(x + 9, -9); c.moveTo(x - 2, -20); c.lineTo(x, -9); c.stroke();
      c.fillStyle = '#2b2b30'; c.fillRect(x - 5, -24, 6, 2.5);
    }
  },
  apartment(c, o) {
    const w = o.w, h = o.h;
    c.fillStyle = 'rgba(40,40,30,.2)'; c.fillRect(-w / 2 - 6, -4, w + 12, 8);
    c.fillStyle = o.col; c.fillRect(-w / 2, -h, w, h);
    c.fillStyle = shade(o.col, -.1); c.fillRect(-w / 2, -h, w, 8);
    const rows = Math.floor((h - 60) / 34), cols = Math.floor((w - 20) / 40);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = -w / 2 + 14 + i * 40, y = -h + 18 + j * 34;
      c.fillStyle = '#a9cbe0'; c.fillRect(x, y, 28, 20); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + 2, y + 2, 8, 16);
      c.fillStyle = shade(o.col, -.18); c.fillRect(x - 3, y + 20, 34, 4);
      if ((i * 7 + j * 3) % 5 === 0) { c.fillStyle = ['#ff7ab0', '#4cb08c', '#ffd24a'][(i + j) % 3]; c.fillRect(x + 2, y + 14, 24, 5); }
    }
    c.fillStyle = shade(o.col, -.3); c.font = `bold 22px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.no, w / 2 - 30, -h + 40 + rows * 34 - 30);
    if (o.sign) koSign(c, 0, -44, 120, 24, '#fff', '#2f4a73', o.sign, 16);
    c.fillStyle = '#6b4a2e'; c.fillRect(-20, -30, 40, 30); c.fillStyle = '#bfe3f7'; c.fillRect(-16, -26, 32, 22);
    c.fillStyle = '#c9c2b4'; c.fillRect(-w / 2, -5, w, 5);
  },
  hedge(c, o) {
    const len = o.len, r = rng(len);
    c.fillStyle = 'rgba(40,40,30,.18)'; c.fillRect(-len / 2, -2, len, 5);
    c.fillStyle = '#4f8a3f'; rr(c, -len / 2, -22, len, 22, 8); c.fill();
    for (let x = -len / 2 + 8; x < len / 2; x += 12) { circ(c, x, -20 + r() * 3, 9); fillWith(c, r() < .5 ? '#5f9e4b' : '#6aab55'); }
  },
  flowerbed(c, seed = 1) {
    const r = rng(seed);
    c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, 2, 58, 9); c.fill();
    c.fillStyle = '#c9c2b4'; ell(c, 0, -6, 56, 16); c.fill(); c.fillStyle = '#7a5a3a'; ell(c, 0, -8, 50, 12); c.fill();
    const cs = ['#ff6b8b', '#ffd24a', '#ffffff', '#b38cf0', '#ff9f43', '#e5484d'];
    for (let i = 0; i < 34; i++) { const a = r() * TAU, d = r(); const x = Math.cos(a) * 44 * d, y = -8 + Math.sin(a) * 10 * d; c.fillStyle = '#4f7a3a'; c.fillRect(x - .5, y - 8, 1.2, 8); circ(c, x, y - 9, 3.2); fillWith(c, cs[Math.floor(r() * 6)]); }
  },
  car(c, o) {
    const dir = o.dir, kind = o.kind;
    c.save(); if (dir < 0) c.scale(-1, 1);
    if (kind === 'bus') {
      c.fillStyle = 'rgba(0,0,0,.25)'; ell(c, 0, 2, 70, 7); c.fill();
      c.fillStyle = o.col; rr(c, -68, -60, 136, 56, 8); c.fill();
      c.fillStyle = '#fff'; c.fillRect(-68, -22, 136, 5);
      c.fillStyle = '#bfe3f7'; for (let i = 0; i < 5; i++) { rr(c, -60 + i * 22, -52, 18, 22, 3); c.fill(); }
      c.fillStyle = '#2b3445'; rr(c, 50, -52, 16, 32, 3); c.fill();
      c.fillStyle = '#fff'; rr(c, -62, -68, 46, 10, 3); c.fill(); c.fillStyle = o.col; c.font = `bold 8px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('7016 봄역', -39, -63);
      c.fillStyle = '#ffd24a'; rr(c, 62, -16, 6, 6, 2); c.fill(); c.fillStyle = '#e5484d'; rr(c, -68, -16, 5, 6, 2); c.fill();
      wheel(c, -42, -4, 9); wheel(c, 42, -4, 9);
    } else {
      c.fillStyle = 'rgba(0,0,0,.25)'; ell(c, 0, 2, 40, 6); c.fill();
      c.fillStyle = o.col; c.beginPath(); c.moveTo(-38, -6); c.lineTo(-38, -22); c.lineTo(-22, -26); c.lineTo(-12, -40); c.lineTo(16, -40); c.lineTo(26, -26); c.lineTo(38, -22); c.lineTo(38, -6); c.closePath(); c.fill();
      c.fillStyle = shade(o.col, -.15); c.fillRect(-38, -14, 76, 4);
      c.fillStyle = '#bfe3f7'; c.beginPath(); c.moveTo(-18, -26); c.lineTo(-10, -36); c.lineTo(0, -36); c.lineTo(0, -26); c.closePath(); c.fill(); c.beginPath(); c.moveTo(4, -36); c.lineTo(14, -36); c.lineTo(22, -26); c.lineTo(4, -26); c.closePath(); c.fill();
      if (kind === 'taxi') { c.fillStyle = '#2b2230'; rr(c, -10, -48, 22, 8, 2); c.fill(); c.fillStyle = '#ffd24a'; c.font = `7px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('택시', 1, -44); }
      c.fillStyle = '#ffd24a'; rr(c, 33, -20, 5, 5, 2); c.fill(); c.fillStyle = '#e5484d'; rr(c, -38, -20, 4, 5, 2); c.fill();
      wheel(c, -22, -5, 7); wheel(c, 22, -5, 7);
    }
    c.restore();
  },
  pigeon(c, t, moving) {
    const one = (x, y, ph, col) => {
      const peck = !moving && Math.sin(t * 3 + ph) > .6 ? 3 : 0, hop = moving ? Math.abs(Math.sin(t * 14 + ph)) * 3 : 0;
      c.save(); c.translate(x, y - hop);
      c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, hop + 1, 7, 2.2); c.fill();
      c.fillStyle = col; ell(c, 0, -6, 7, 5); c.fill();
      c.fillStyle = shade(col, -.2); c.beginPath(); c.moveTo(-6, -6); c.lineTo(-11, -9); c.lineTo(-10, -4); c.closePath(); c.fill();
      if (moving) { const f = Math.sin(t * 30 + ph) * 6; c.fillStyle = shade(col, .12); c.beginPath(); c.moveTo(-3, -8); c.lineTo(-8, -14 - f); c.lineTo(3, -9); c.closePath(); c.fill(); }
      else { c.fillStyle = shade(col, -.1); ell(c, -1, -6, 4.5, 3); c.fill(); }
      c.fillStyle = '#6aa88a'; ell(c, 4, -10 + peck, 3, 2.4); c.fill();
      c.fillStyle = col; circ(c, 6, -13 + peck, 3.4); c.fill();
      c.fillStyle = '#2b2128'; circ(c, 7, -13.5 + peck, .9); c.fill();
      c.fillStyle = '#f2a65a'; c.beginPath(); c.moveTo(9, -13 + peck); c.lineTo(12, -12 + peck); c.lineTo(9, -11 + peck); c.closePath(); c.fill();
      c.fillStyle = '#e5735a'; c.fillRect(-1, -1, 1.2, 2); c.fillRect(2, -1, 1.2, 2);
      c.restore();
    };
    c.save(); c.scale(1.45, 1.45);
    one(-10, 0, 0, '#9aa3b0'); one(9, 5, 2, '#b4bcc7'); one(2, -9, 4, '#8a93a0');
    c.restore();
  }
});

// cây bạch quả (은행나무) vàng cho phố trường
const _treeBase2 = ART.tree;
ART.tree = function (c, kind, seed) {
  if (kind !== 'ginkgo') return _treeBase2(c, kind, seed);
  const r = rng(seed);
  c.fillStyle = 'rgba(30,40,30,.2)'; ell(c, 3, 2, 30, 9); c.fill();
  c.fillStyle = '#7a5a40'; c.fillRect(-4, -56, 8, 56);
  const gs = ['#f2c230', '#ffd84a', '#ffe680'];
  for (let l = 0; l < 3; l++) for (let i = 0; i < 7; i++) { const y = -60 - l * 18 - r() * 10, wdt = 34 - l * 9; circ(c, (r() - .5) * wdt * 1.4, y, 13 - l * 2); fillWith(c, gs[l]); }
};

// biểu tượng lớn: thêm đồng hồ trường (vẽ kim theo giờ thật)
ART.schoolClockHands = function (c, x, y, d) {
  const h = d.getHours(), m = d.getMinutes();
  const ha = (h % 12 + m / 60) / 12 * TAU, ma = m / 60 * TAU;
  c.strokeStyle = '#2b2230'; c.lineCap = 'round';
  c.lineWidth = 3.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ha) * 11, y - Math.cos(ha) * 11); c.stroke();
  c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ma) * 17, y - Math.cos(ma) * 17); c.stroke();
  c.fillStyle = '#e5484d'; circ(c, x, y, 2.6); c.fill();
};

// đèn giao thông: vẽ mỗi khung hình vì màu đổi theo nhịp
ART.lights = function (c, x, y, carState, walkGreen, flip) {
  // đèn xe treo trên cần
  const hx = x + flip * 46;
  c.fillStyle = '#2b3445'; rr(c, hx - 21, y - 118, 42, 16, 4); c.fill();
  const cols = ['#e5484d', '#ffd24a', '#2bb35a'];
  for (let i = 0; i < 3; i++) { const on = (carState === 'red' && i === 0) || (carState === 'yellow' && i === 1) || (carState === 'green' && i === 2); c.fillStyle = on ? cols[i] : 'rgba(255,255,255,.12)'; circ(c, hx - 12 + i * 12, y - 110, 4.6); c.fill(); if (on) { c.fillStyle = cols[i] + '55'; circ(c, hx - 12 + i * 12, y - 110, 9); c.fill(); } }
  // đèn người đi bộ trên cột
  c.fillStyle = '#2b3445'; rr(c, x - 9, y - 82, 18, 32, 3); c.fill();
  c.fillStyle = walkGreen ? 'rgba(255,255,255,.1)' : '#e5484d'; circ(c, x, y - 74, 5); c.fill();
  c.fillStyle = walkGreen ? '#2bb35a' : 'rgba(255,255,255,.1)'; circ(c, x, y - 58, 5); c.fill();
  if (walkGreen) { c.fillStyle = 'rgba(43,179,90,.3)'; circ(c, x, y - 58, 10); c.fill(); }
};

// cột rào dọc (sân trường) vẽ lại cho đúng gốc chân
ART.schoolFence = (function (base) {
  return function (c, o) {
    if (!o.v) return base(c, o);
    const len = o.len;
    c.fillStyle = '#5d6b7a'; c.fillRect(-1.5, -len - 30, 3, len); c.fillRect(-1.5, -len - 12, 3, len);
    for (let y = -len; y <= 0; y += 15) c.fillRect(-1, y - 32, 2, 32);
    c.fillRect(-2.5, -36, 5, 36);
  };
})(ART.schoolFence);

// cột cổng trường cao hơn để ghi chữ dọc
ART.gatePillar = function (c, o) {
  c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 2, 16, 5); c.fill();
  c.fillStyle = '#c9b89a'; c.fillRect(-12, -92, 24, 92); c.fillStyle = '#b4a384'; c.fillRect(6, -86, 6, 86);
  c.fillStyle = '#8f281f'; rr(c, -15, -100, 30, 10, 3); c.fill();
  if (o.text) { c.fillStyle = '#2f4a73'; rr(c, -9, -84, 18, 68, 2); c.fill(); c.fillStyle = '#fff'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; [...o.text].forEach((ch, i) => c.fillText(ch, 0, -76 + i * 12.6)); }
};

// cửa hàng mới: hiệu sách và quán cà phê
const _shopBase = ART.shopFront;
ART.shopFront = function (c, o) {
  _shopBase(c, o);
  if (o.kind !== 'books' && o.kind !== 'cafe') return;
  const w = o.w, h = o.h || 150, gy = -h + 106, L = -w / 2 + 16, R = 21, LW = w / 2 - 38;
  if (o.kind === 'books') {
    const cs = ['#e5484d', '#3f8ee0', '#ffd24a', '#4cb08c', '#b38cf0', '#ff9f43'];
    for (const x0 of [L, R]) for (let s = 0; s < 2; s++) {
      c.fillStyle = '#8a5a3a'; c.fillRect(x0, gy + 24 + s * 18, LW, 3);
      for (let i = 0; i * 5 < LW - 4; i++) { c.fillStyle = cs[(i + s) % 6]; c.fillRect(x0 + 2 + i * 5, gy + 12 + s * 18 + (i % 3), 4, 12 - (i % 3)); }
    }
  } else {
    c.fillStyle = '#6b4a2e'; c.fillRect(L, gy + 34, LW, 4); c.fillRect(R, gy + 34, LW, 4);
    for (let i = 0; i < 3; i++) { const x = L + 6 + i * (LW / 3); c.fillStyle = '#fff'; rr(c, x, gy + 24, 9, 10, 2); c.fill(); c.fillStyle = '#8a5a3a'; c.fillRect(x + 1, gy + 26, 7, 2); }
    c.fillStyle = '#2b2230'; rr(c, R + 4, gy + 6, LW - 8, 24, 2); c.fill(); c.fillStyle = '#fff'; c.font = `9px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('커피', R + LW / 2, gy + 13); c.fillStyle = '#ffd24a'; c.fillText('3,500', R + LW / 2, gy + 23);
  }
};
