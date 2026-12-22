// Hình vẽ cho Vùng 2 (Chợ): người bán, biểu tượng đồ ăn, quần áo, món ăn, sạp hàng và mặt tiền cửa hàng
Object.assign(LOOK, {
  tteok: { skin: '#efc8ab', hair: '#d2cdc8', style: 'bald', top: '#e9e2d4', bot: '#4a4a52', apron: '#fffaf2', mustache: true },
  fruit: { skin: '#f3cbb0', hair: '#5a2f2a', style: 'curly', top: '#ff9f43', bot: '#3c4f8f', apron: '#e5484d' },
  soyeon: { skin: '#f9d8c2', hair: '#3a2420', style: 'pony', top: '#ff7ab0', bot: '#2e3a4f', clip: '#fff' },
  sikdang: { skin: '#f0c8ab', hair: '#1f1a1d', style: 'short', top: '#ffffff', bot: '#38404d', apron: '#2f5d9e' },
  choi: { skin: '#eec5a8', hair: '#c4bfb9', style: 'short', top: '#6b8fb5', bot: '#3a3f4b', glasses: true, vest: '#3d4656' }
});

// ───── biểu tượng (120×120) ─────
function leaf(c, x, y, a, s = 1, col = '#4f9a3f') { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(8, -8, 18, 0); c.quadraticCurveTo(8, 7, 0, 0); c.fill(); c.restore(); }
function shine(c, x, y, rx, ry) { c.fillStyle = 'rgba(255,255,255,.55)'; ell(c, x, y, rx, ry); c.fill(); }
Object.assign(ICONS, {
  apple(c, x = 60, y = 64, s = 1) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#d93b3b'; circ(c, -12, 4, 26); c.fill(); circ(c, 12, 4, 26); c.fill(); ell(c, 0, 14, 28, 22); c.fill();
    c.fillStyle = '#b52a2a'; ell(c, 8, 18, 20, 14); c.fill();
    shine(c, -16, -6, 6, 9);
    c.strokeStyle = '#6b4a2e'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -16); c.quadraticCurveTo(2, -28, 8, -32); c.stroke();
    leaf(c, 4, -26, -.5, 1.1);
    c.restore();
  },
  banana(c) {
    const one = (r, col) => { c.save(); c.translate(60, 60); c.rotate(r); c.fillStyle = col; c.beginPath(); c.moveTo(-40, -10); c.quadraticCurveTo(-10, 40, 40, 8); c.quadraticCurveTo(0, 22, -32, -14); c.closePath(); c.fill(); c.fillStyle = '#5a4630'; rr(c, -44, -16, 9, 9, 2); c.fill(); c.restore(); };
    one(-.35, '#f5c518'); one(0, '#ffd83b'); one(.35, '#ffe36b');
  },
  strawberry(c, x = 60, y = 64, s = 1) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e5304a'; c.beginPath(); c.moveTo(-30, -14); c.quadraticCurveTo(-34, 16, 0, 40); c.quadraticCurveTo(34, 16, 30, -14); c.quadraticCurveTo(0, -24, -30, -14); c.fill();
    shine(c, -14, -2, 5, 8);
    c.fillStyle = '#ffe36b'; for (let i = 0; i < 14; i++) { const a = i * 2.4, d = (i % 4) * 6 + 4; ell(c, Math.cos(a) * d * 1.1, 6 + Math.sin(a) * d * 1.2, 1.4, 2.2); c.fill(); }
    c.fillStyle = '#3f9a3f'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(0, -20); c.lineTo(i * 11 - 4, -14 + Math.abs(i) * 2); c.lineTo(i * 11 + 4, -12 + Math.abs(i) * 2); c.fill(); }
    rr(c, -2, -30, 4, 12, 2); c.fill();
    c.restore();
  },
  watermelon(c) {
    c.fillStyle = '#3f8f3f'; c.beginPath(); c.moveTo(10, 50); c.arc(60, 50, 50, 0, Math.PI); c.closePath(); c.translate(0, 0); c.fill();
    c.fillStyle = '#c9e8a8'; c.beginPath(); c.moveTo(16, 50); c.arc(60, 50, 44, 0, Math.PI); c.closePath(); c.fill();
    c.fillStyle = '#f2475a'; c.beginPath(); c.moveTo(20, 50); c.arc(60, 50, 40, 0, Math.PI); c.closePath(); c.fill();
    c.fillStyle = '#2b2128'; for (const [x, y] of [[40, 62], [54, 72], [70, 66], [82, 58], [60, 58], [48, 80], [74, 80]]) { ell(c, x, y, 2, 3.2); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(20, 50, 80, 3);
  },
  tangerine(c, x = 60, y = 66, s = 1) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#f59a1b'; ell(c, 0, 0, 34, 30); c.fill();
    c.fillStyle = '#e07f0c'; ell(c, 6, 6, 26, 22); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 16; i++) { circ(c, Math.cos(i) * 20, Math.sin(i * 1.7) * 16, 1.3); c.fill(); }
    shine(c, -14, -10, 6, 8);
    c.fillStyle = '#5a7a2e'; circ(c, 0, -28, 4); c.fill(); leaf(c, 2, -30, -.4, 1.1);
    c.restore();
  },
  grapes(c) {
    c.strokeStyle = '#6b4a2e'; c.lineWidth = 4; c.beginPath(); c.moveTo(60, 26); c.quadraticCurveTo(62, 16, 70, 12); c.stroke();
    leaf(c, 62, 22, -.9, 1.4, '#5a9a3f');
    const rows = [[5, 30], [4, 44], [4, 58], [3, 72], [2, 86], [1, 98]];
    for (const [n, y] of rows) for (let i = 0; i < n; i++) { const x = 60 + (i - (n - 1) / 2) * 15; c.fillStyle = '#7b3fa0'; circ(c, x, y, 9); c.fill(); c.fillStyle = '#9a5cc2'; circ(c, x - 2, y - 2, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, x - 3, y - 4, 2); c.fill(); }
  },
  bread(c) {
    c.fillStyle = 'rgba(80,50,20,.18)'; ell(c, 62, 92, 46, 8); c.fill();
    c.fillStyle = '#c98a3f'; c.beginPath(); c.moveTo(14, 88); c.quadraticCurveTo(10, 40, 60, 36); c.quadraticCurveTo(110, 40, 106, 88); c.closePath(); c.fill();
    c.fillStyle = '#e0a85a'; c.beginPath(); c.moveTo(22, 82); c.quadraticCurveTo(20, 46, 60, 44); c.quadraticCurveTo(100, 46, 98, 82); c.closePath(); c.fill();
    c.strokeStyle = '#f6d9a0'; c.lineWidth = 4; c.lineCap = 'round'; for (const x of [40, 58, 76]) { c.beginPath(); c.moveTo(x - 6, 56); c.lineTo(x + 6, 70); c.stroke(); }
  },
  milk(c) {
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(36, 40); c.lineTo(60, 22); c.lineTo(84, 40); c.lineTo(84, 104); c.lineTo(36, 104); c.closePath(); c.fill();
    c.strokeStyle = '#c9d6e3'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#e7eef5'; c.beginPath(); c.moveTo(60, 22); c.lineTo(84, 40); c.lineTo(60, 40); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(36, 56, 48, 34);
    c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('우유', 60, 73);
    c.fillStyle = '#eef3f8'; rr(c, 54, 16, 12, 8, 2); c.fill();
  },
  water(c) {
    c.fillStyle = 'rgba(150,200,240,.55)'; c.beginPath(); c.moveTo(46, 36); c.quadraticCurveTo(42, 44, 42, 54); c.lineTo(42, 102); c.quadraticCurveTo(60, 108, 78, 102); c.lineTo(78, 54); c.quadraticCurveTo(78, 44, 74, 36); c.closePath(); c.fill();
    c.strokeStyle = '#8fc3ea'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#4aa3df'; rr(c, 52, 20, 16, 16, 3); c.fill();
    c.fillStyle = '#2f8bd0'; c.fillRect(42, 62, 36, 18);
    c.fillStyle = '#fff'; c.font = `13px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('물', 60, 71);
    shine(c, 48, 90, 2.5, 8);
  },
  rice(c) {
    c.fillStyle = '#d9d2c2'; c.beginPath(); c.arc(60, 56, 35, Math.PI, 0); c.fill(); for (let i = 0; i < 9; i++) { circ(c, 34 + i * 6.5, 50 - Math.sin(i / 8 * Math.PI) * 18, 9); c.fill(); }
    c.fillStyle = '#fffdf6'; c.beginPath(); c.arc(60, 56, 32, Math.PI, 0); c.fill(); for (let i = 0; i < 9; i++) { circ(c, 34 + i * 6.5, 50 - Math.sin(i / 8 * Math.PI) * 18, 7); c.fill(); }
    c.fillStyle = '#e9e9e9'; for (let i = 0; i < 16; i++) { ell(c, 40 + (i * 13) % 42, 40 + (i * 7) % 14, 2, 1.2); c.fill(); }
    c.fillStyle = '#b84a3a'; c.beginPath(); c.moveTo(22, 56); c.lineTo(98, 56); c.quadraticCurveTo(96, 96, 60, 98); c.quadraticCurveTo(24, 96, 22, 56); c.fill();
    c.fillStyle = '#d9604f'; c.fillRect(22, 56, 76, 6);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.beginPath(); c.moveTo(34, 76); c.quadraticCurveTo(60, 84, 86, 76); c.stroke();
  },
  kimchi(c) {
    c.fillStyle = '#fff'; ell(c, 60, 80, 48, 18); c.fill(); c.strokeStyle = '#d8dde3'; c.lineWidth = 2; c.stroke();
    const P = [[42, 66, -.4], [62, 60, .2], [78, 68, .6], [52, 76, .1], [70, 78, -.3]];
    for (const [x, y, a] of P) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#d9483b'; rr(c, -14, -9, 28, 18, 6); c.fill(); c.fillStyle = '#f08a5e'; rr(c, -10, -5, 20, 6, 3); c.fill(); c.fillStyle = '#9ac46a'; rr(c, -14, 3, 12, 6, 3); c.fill(); c.restore(); }
  },
  meat(c) {
    c.fillStyle = '#e8eef3'; ell(c, 60, 82, 50, 16); c.fill();
    for (let i = 0; i < 3; i++) {
      c.save(); c.translate(36 + i * 22, 66 - i * 4); c.rotate(-.2);
      c.fillStyle = '#e9707a'; rr(c, -18, -14, 36, 28, 6); c.fill();
      c.fillStyle = '#fbe3e3'; rr(c, -18, -5, 36, 4, 2); c.fill(); rr(c, -18, 5, 36, 3, 1.5); c.fill();
      c.restore();
    }
    leaf(c, 92, 62, .4, 1.3, '#4f9a3f');
  },
  fruit(c) {
    c.fillStyle = '#b07a4f'; c.beginPath(); c.moveTo(14, 64); c.lineTo(106, 64); c.lineTo(94, 104); c.lineTo(26, 104); c.closePath(); c.fill();
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 2; for (let y = 72; y < 104; y += 9) { c.beginPath(); c.moveTo(18, y); c.lineTo(102, y); c.stroke(); }
    ICONS.grapesMini(c, 86, 50); ICONS.apple(c, 40, 52, .55); ICONS.tangerine(c, 64, 50, .5);
    c.save(); c.translate(70, 44); c.rotate(-.6); c.fillStyle = '#ffd83b'; c.beginPath(); c.moveTo(-26, -6); c.quadraticCurveTo(-6, 24, 26, 4); c.quadraticCurveTo(0, 12, -20, -10); c.fill(); c.restore();
  },
  grapesMini(c, x, y) { for (const [dx, dy] of [[-6, -6], [6, -6], [0, 0], [-6, 6], [6, 6], [0, 12]]) { c.fillStyle = '#7b3fa0'; circ(c, x + dx, y + dy, 6); c.fill(); } },
  coin(c) {
    c.fillStyle = '#b8860b'; circ(c, 62, 64, 40); c.fill();
    c.fillStyle = '#f2c230'; circ(c, 60, 60, 40); c.fill();
    c.strokeStyle = '#d9a514'; c.lineWidth = 4; circ(c, 60, 60, 31); c.stroke();
    c.fillStyle = '#a5740a'; c.font = `bold 38px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', 60, 62);
    shine(c, 40, 40, 6, 10);
  },
  money(c) {
    for (let i = 0; i < 3; i++) {
      c.save(); c.translate(60 + i * 4, 52 + i * 12); c.rotate(-.12 + i * .08);
      c.fillStyle = ['#7fbf8f', '#8cc9e0', '#e8c46a'][i]; rr(c, -44, -22, 88, 44, 4); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; rr(c, -38, -16, 76, 32, 3); c.stroke();
      c.fillStyle = 'rgba(0,0,0,.25)'; circ(c, 18, 0, 10); c.fill();
      c.fillStyle = 'rgba(0,0,0,.45)'; c.font = `bold 14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₩', -20, 1);
      c.restore();
    }
  },
  shirt(c) {
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(40, 22); c.lineTo(14, 38); c.lineTo(24, 60); c.lineTo(34, 54); c.lineTo(34, 102); c.lineTo(86, 102); c.lineTo(86, 54); c.lineTo(96, 60); c.lineTo(106, 38); c.lineTo(80, 22); c.quadraticCurveTo(60, 36, 40, 22); c.fill();
    c.fillStyle = '#2f6fb3'; c.beginPath(); c.moveTo(42, 22); c.quadraticCurveTo(60, 38, 78, 22); c.quadraticCurveTo(60, 30, 42, 22); c.fill();
    c.fillStyle = '#ffd24a'; star(c, 60, 64, 12, 5, '#ffd24a');
  },
  hat(c) {
    c.fillStyle = 'rgba(0,0,0,.12)'; ell(c, 60, 88, 46, 8); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(24, 76); c.quadraticCurveTo(24, 28, 62, 28); c.quadraticCurveTo(98, 28, 96, 76); c.closePath(); c.fill();
    c.fillStyle = '#c23a3f'; c.beginPath(); c.moveTo(90, 74); c.quadraticCurveTo(112, 74, 114, 84); c.lineTo(84, 84); c.closePath(); c.fill();
    c.fillStyle = '#fff'; rr(c, 22, 72, 76, 10, 4); c.fill();
    c.fillStyle = '#c23a3f'; circ(c, 61, 28, 5); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = 2; c.beginPath(); c.moveTo(61, 30); c.lineTo(61, 72); c.stroke();
  },
  shoes(c) {
    const shoe = (x, y, col) => {
      c.save(); c.translate(x, y);
      c.scale(1.15, 1.15);
      c.fillStyle = col; c.beginPath(); c.moveTo(-34, 0); c.lineTo(-34, -32); c.quadraticCurveTo(-22, -40, -12, -30); c.quadraticCurveTo(6, -26, 26, -14); c.quadraticCurveTo(38, -8, 36, 0); c.closePath(); c.fill();
      c.fillStyle = '#fff'; ell(c, -24, -30, 7, 3); c.fill();
      c.fillStyle = '#fff'; rr(c, -36, -4, 74, 8, 4); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-10 + i * 7, -20 + i * 2); c.lineTo(-4 + i * 7, -14 + i * 2); c.stroke(); }
      c.restore();
    };
    shoe(50, 66, '#7a5ea8'); shoe(66, 96, '#9a7fd0');
  },
  bag(c) {
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 6; c.beginPath(); c.moveTo(40, 50); c.quadraticCurveTo(60, 10, 80, 50); c.stroke();
    c.fillStyle = '#d98a3f'; rr(c, 22, 46, 76, 56, 10); c.fill();
    c.fillStyle = '#c27630'; rr(c, 22, 46, 76, 18, 8); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 54, 58, 12, 10, 2); c.fill();
  },
  skirt(c) {
    c.fillStyle = '#ff7ab0'; c.beginPath(); c.moveTo(38, 30); c.lineTo(82, 30); c.lineTo(104, 98); c.quadraticCurveTo(60, 106, 16, 98); c.closePath(); c.fill();
    c.fillStyle = '#e55d96'; rr(c, 36, 24, 48, 12, 4); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; for (const x of [44, 60, 76]) { c.beginPath(); c.moveTo(x, 38); c.lineTo(x + (x - 60) * .6, 100); c.stroke(); }
  },
  pants(c) {
    c.fillStyle = '#3e5f8f'; c.beginPath(); c.moveTo(34, 18); c.lineTo(86, 18); c.lineTo(94, 106); c.lineTo(66, 106); c.lineTo(60, 48); c.lineTo(54, 106); c.lineTo(26, 106); c.closePath(); c.fill();
    c.fillStyle = '#2f4a73'; c.fillRect(34, 18, 52, 10);
    c.fillStyle = '#c9a77a'; rr(c, 56, 19, 8, 7, 2); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(42, 34); c.lineTo(38, 100); c.moveTo(78, 34); c.lineTo(82, 100); c.stroke();
  },
  restaurant(c) {
    c.fillStyle = '#f2ead9'; c.fillRect(20, 44, 80, 58);
    c.fillStyle = '#d9483b'; c.beginPath(); c.moveTo(12, 48); c.lineTo(108, 48); c.lineTo(100, 26); c.lineTo(20, 26); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (let x = 24; x < 100; x += 16) c.fillRect(x, 26, 8, 22);
    c.fillStyle = '#6b4a2e'; rr(c, 50, 66, 22, 36, 2); c.fill();
    c.fillStyle = '#2f5d9e'; rr(c, 44, 60, 34, 14, 2); c.fill();
    c.fillStyle = '#bfe3f7'; c.fillRect(26, 60, 16, 18); c.fillRect(80, 60, 14, 18);
    c.fillStyle = '#ffd24a'; circ(c, 60, 14, 9); c.fill(); c.fillStyle = '#d9483b'; rr(c, 56, 4, 8, 4, 2); c.fill();
  },
  menu(c) {
    c.fillStyle = '#5b3a24'; rr(c, 20, 14, 80, 92, 6); c.fill();
    c.fillStyle = '#fff6e0'; rr(c, 26, 20, 68, 80, 4); c.fill();
    c.fillStyle = '#d9483b'; c.font = `14px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('메뉴', 60, 32);
    c.fillStyle = '#b9a98a'; for (let i = 0; i < 5; i++) { rr(c, 32, 44 + i * 11, 32, 4, 2); c.fill(); rr(c, 72, 44 + i * 11, 16, 4, 2); c.fill(); }
  },
  tteokbokki(c) {
    c.fillStyle = '#e8eef3'; ell(c, 60, 76, 50, 22); c.fill(); c.fillStyle = '#cfd8e0'; ell(c, 60, 80, 42, 14); c.fill();
    c.fillStyle = '#d93b2b'; ell(c, 60, 74, 42, 16); c.fill();
    const T = [[40, 66, .3], [56, 62, -.2], [72, 66, .5], [48, 78, -.4], [66, 78, .1], [82, 74, -.3], [36, 76, .6]];
    for (const [x, y, a] of T) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#f2734f'; rr(c, -11, -5, 22, 10, 5); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; rr(c, -8, -4, 14, 3, 1.5); c.fill(); c.restore(); }
    c.fillStyle = '#fff3c4'; ell(c, 76, 60, 8, 5); c.fill(); c.fillStyle = '#ffb21a'; circ(c, 76, 60, 3); c.fill();
    c.fillStyle = '#4f9a3f'; for (const [x, y] of [[50, 70], [64, 70], [58, 82]]) { c.fillRect(x, y, 6, 2); }
  },
  gimbap(c) {
    c.fillStyle = '#e8eef3'; rr(c, 10, 70, 100, 30, 8); c.fill();
    for (let i = 0; i < 4; i++) {
      const x = 26 + i * 23, y = 66 - (i % 2) * 4;
      c.fillStyle = '#1e2b22'; circ(c, x, y, 13); c.fill();
      c.fillStyle = '#fff'; circ(c, x, y, 10.5); c.fill();
      c.fillStyle = '#ffd24a'; c.fillRect(x - 6, y - 2, 5, 4); c.fillStyle = '#f28a2e'; c.fillRect(x, y - 5, 4, 4); c.fillStyle = '#4f9a3f'; c.fillRect(x - 2, y + 2, 6, 3); c.fillStyle = '#e9707a'; c.fillRect(x + 2, y, 4, 3);
    }
  },
  ramyeon(c) {
    c.fillStyle = '#f2ead9'; c.beginPath(); c.moveTo(16, 56); c.lineTo(104, 56); c.quadraticCurveTo(100, 102, 60, 104); c.quadraticCurveTo(20, 102, 16, 56); c.fill();
    c.fillStyle = '#d9483b'; c.fillRect(18, 70, 84, 6);
    c.fillStyle = '#e0702f'; ell(c, 60, 56, 44, 12); c.fill();
    c.strokeStyle = '#ffd98a'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); for (let x = 26; x < 94; x += 4) c.lineTo(x, 52 + i * 3 + Math.sin(x / 4 + i) * 2); c.stroke(); }
    c.fillStyle = '#fff'; ell(c, 70, 52, 10, 7); c.fill(); c.fillStyle = '#ffb21a'; circ(c, 70, 52, 4); c.fill();
    c.fillStyle = '#4f9a3f'; c.fillRect(40, 50, 6, 3); c.fillRect(48, 54, 5, 3);
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(84, 20); c.lineTo(60, 52); c.moveTo(94, 24); c.lineTo(66, 54); c.stroke();
  },
  bibimbap(c) {
    c.fillStyle = '#3a3f4b'; c.beginPath(); c.moveTo(14, 58); c.lineTo(106, 58); c.quadraticCurveTo(102, 102, 60, 104); c.quadraticCurveTo(18, 102, 14, 58); c.fill();
    c.fillStyle = '#fff'; ell(c, 60, 58, 46, 14); c.fill();
    const seg = ['#4f9a3f', '#f28a2e', '#8a5a3a', '#d9483b', '#ffd24a', '#9ac46a'];
    for (let i = 0; i < 6; i++) { c.fillStyle = seg[i]; c.beginPath(); c.moveTo(60, 58); c.ellipse(60, 58, 40, 11, 0, i / 6 * TAU, (i + 1) / 6 * TAU); c.fill(); }
    c.fillStyle = '#fff'; ell(c, 60, 55, 12, 7); c.fill(); c.fillStyle = '#ffb21a'; circ(c, 60, 55, 5); c.fill();
  }
});

// Ảnh lớn trong lời thoại: thực đơn, cái mũ
const _picBase = picCanvas;
picCanvas = function (kind) {
  if (kind !== 'menu' && kind !== 'hat') return _picBase(kind);
  const w = 300, h = 190, d = Math.min(2, window.devicePixelRatio || 1);
  const cv = document.createElement('canvas'); cv.width = w * d; cv.height = h * d;
  const c = cv.getContext('2d'); c.scale(d, d);
  if (kind === 'menu') {
    c.fillStyle = '#5b3a24'; rr(c, 0, 0, w, h, 12); c.fill();
    c.fillStyle = '#fff6e0'; rr(c, 8, 8, w - 16, h - 16, 8); c.fill();
    c.fillStyle = '#d9483b'; c.font = `20px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('메뉴', w / 2, 26);
    const items = [['tteokbokki', '떡볶이', '4,000'], ['gimbap', '김밥', '3,000'], ['ramyeon', '라면', '4,500'], ['bibimbap', '비빔밥', '8,000']];
    items.forEach(([ic, ko, p], i) => {
      const x = 14 + (i % 2) * 140, y = 44 + Math.floor(i / 2) * 70;
      c.save(); c.translate(x, y); c.scale(.52, .52); ICONS[ic](c); c.restore();
      c.fillStyle = '#2b2230'; c.textAlign = 'left'; c.font = `19px ${KFONT}`; c.fillText(ko, x + 66, y + 22);
      c.fillStyle = '#9a6a45'; c.font = `700 14px "Be Vietnam Pro",sans-serif`; c.fillText(p + '원', x + 66, y + 44);
    });
  } else {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffe6ef'); g.addColorStop(1, '#fff6ea');
    c.fillStyle = g; rr(c, 0, 0, w, h, 12); c.fill();
    c.save(); c.translate(w / 2 - 90, 0); c.scale(1.5, 1.5); ICONS.hat(c); c.restore();
    c.fillStyle = '#2b2230'; rr(c, 196, 120, 92, 40, 8); c.fill();
    c.fillStyle = '#fff'; c.font = `18px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('30,000원', 242, 141);
  }
  return cv;
};

// ───── đồ vật trong chợ (gốc toạ độ = chân giữa) ─────
function koSign(c, x, y, w, h, bg, fg, text, size) {
  c.fillStyle = shade(bg, -.35); rr(c, x - w / 2 - 2, y - h / 2 - 2, w + 4, h + 4, 5); c.fill();
  c.fillStyle = bg; rr(c, x - w / 2, y - h / 2, w, h, 4); c.fill();
  c.fillStyle = fg; c.font = `${size || Math.round(h * .66)}px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + 1);
}
function stripes(c, x, y, w, h, a, b, n) {
  const sw = w / n;
  for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(x + i * sw, y, sw + .5, h); }
  for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.beginPath(); c.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI); c.fill(); }
}
Object.assign(ART, {
  shopFront(c, o) {
    const w = o.w, h = o.h || 150, col = o.col || '#f2ead9';
    c.fillStyle = 'rgba(40,40,30,.18)'; c.fillRect(-w / 2 - 4, -4, w + 8, 8);
    // tường tầng 2
    c.fillStyle = col; c.fillRect(-w / 2, -h, w, h);
    c.fillStyle = shade(col, -.12); c.fillRect(-w / 2, -h, w, 6); c.fillRect(-w / 2, -h, 6, h); c.fillRect(w / 2 - 6, -h, 6, h);
    // cửa sổ tầng 2
    for (let i = 0; i < Math.max(2, Math.round(w / 80)); i++) {
      const n = Math.max(2, Math.round(w / 80)), x = -w / 2 + (i + .5) * (w / n) - 18;
      c.fillStyle = '#bcd9ea'; c.fillRect(x, -h + 14, 36, 26); c.strokeStyle = shade(col, -.35); c.lineWidth = 2.5; c.strokeRect(x, -h + 14, 36, 26);
      c.beginPath(); c.moveTo(x + 18, -h + 14); c.lineTo(x + 18, -h + 40); c.stroke();
      if (o.kind === 'flower') { c.fillStyle = '#8a5a3a'; c.fillRect(x - 2, -h + 40, 40, 5); for (let k = 0; k < 5; k++) { circ(c, x + 3 + k * 8, -h + 38, 3.5); fillWith(c, ['#ff6b8b', '#ffd24a', '#fff', '#b38cf0', '#ff9f43'][k]); } }
    }
    // biển hiệu
    const sy = -h + 62;
    koSign(c, 0, sy, w - 20, 30, o.sb || '#2b2230', o.sf || '#fff', o.sign, 21);
    if (o.kind === 'pharm') { c.fillStyle = '#2bb35a'; rr(c, w / 2 - 34, sy - 13, 26, 26, 4); c.fill(); c.fillStyle = '#fff'; c.fillRect(w / 2 - 25, sy - 9, 8, 18); c.fillRect(w / 2 - 30, sy - 4, 18, 8); }
    // mái hiên sọc
    const ay = sy + 18;
    if (o.awn) stripes(c, -w / 2 + 4, ay, w - 8, 16, o.awn[0], o.awn[1], Math.round(w / 18));
    // tầng trệt: kính + cửa
    const gy = ay + 26, gh = -gy;
    c.fillStyle = '#d8ecf5'; c.fillRect(-w / 2 + 10, gy, w - 20, gh - 4);
    c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(-w / 2 + 14, gy + 4); c.lineTo(-w / 2 + 34, gy + 4); c.lineTo(-w / 2 + 14, gy + 30); c.fill();
    c.fillStyle = shade(col, -.4); c.fillRect(-w / 2 + 10, gy, w - 20, 3); for (const x of [-w / 2 + 10, w / 2 - 13]) c.fillRect(x, gy, 3, gh);
    c.fillStyle = o.door || '#6b4a2e'; c.fillRect(-15, gy + 4, 30, gh - 4);
    c.fillStyle = '#d8ecf5'; c.fillRect(-11, gy + 8, 22, 20);
    c.fillStyle = '#ffd24a'; c.fillRect(7, gy + gh / 2, 3, 6);
    // đồ bày trong kính
    const shelf = (x, wid) => { c.fillStyle = '#c9a77a'; c.fillRect(x, gy + 26, wid, 3); c.fillRect(x, gy + 44, wid, 3); };
    const L = -w / 2 + 16, R = 21, LW = w / 2 - 38;
    if (o.kind === 'pyeon') { shelf(L, LW); shelf(R, LW); for (let i = 0; i < 14; i++) { const x = (i < 7 ? L : R) + 3 + (i % 7) * (LW / 7); c.fillStyle = ['#ff6b8b', '#ffd24a', '#3f8ee0', '#4cb08c'][i % 4]; c.fillRect(x, gy + 14 + (i % 2) * 18, 7, 11); } }
    else if (o.kind === 'bakery') { shelf(L, LW); shelf(R, LW); for (let i = 0; i < 8; i++) { const x = (i < 4 ? L : R) + 8 + (i % 4) * (LW / 4); ell(c, x, gy + 22 + (i % 2) * 18, 7, 5); fillWith(c, i % 3 ? '#d9963f' : '#b8742a'); } }
    else if (o.kind === 'pharm') { shelf(L, LW); shelf(R, LW); for (let i = 0; i < 10; i++) { const x = (i < 5 ? L : R) + 4 + (i % 5) * (LW / 5); c.fillStyle = ['#fff', '#cfe6f5', '#ffd1dc'][i % 3]; rr(c, x, gy + 14 + (i % 2) * 18, 8, 11, 2); c.fill(); } }
    else if (o.kind === 'bank') { c.fillStyle = '#e9e2d4'; for (const x of [L + 6, L + LW - 10, R + 4, R + LW - 12]) c.fillRect(x, gy, 8, gh); c.fillStyle = '#2f5d9e'; c.font = `bold 13px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.fillText('ATM', R + LW / 2, gy + 30); }
    else if (o.kind === 'flower') { for (let i = 0; i < 6; i++) { const x = (i < 3 ? L : R) + 8 + (i % 3) * (LW / 3); c.fillStyle = '#6b8f4a'; c.fillRect(x - 1, gy + 26, 2, 18); circ(c, x, gy + 24, 6); fillWith(c, ['#ff6b8b', '#ffd24a', '#b38cf0'][i % 3]); } }
    else if (o.kind === 'resto') {
      c.fillStyle = '#2f5d9e'; c.fillRect(-15, gy + 4, 30, 20); c.fillStyle = '#fff'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('식당', 0, gy + 14);
      for (const x of [-w / 2 + 22, w / 2 - 22]) { c.strokeStyle = '#3a3f4b'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, ay + 16); c.lineTo(x, ay + 22); c.stroke(); c.fillStyle = '#e5484d'; ell(c, x, ay + 32, 9, 11); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(x - 5, ay + 21, 10, 3); c.fillRect(x - 5, ay + 41, 10, 3); }
      c.fillStyle = '#fff6e0'; rr(c, L + 4, gy + 14, 40, 30, 3); c.fill(); c.fillStyle = '#d9483b'; c.font = `11px ${KFONT}`; c.fillText('메뉴', L + 24, gy + 22); c.fillStyle = '#b9a98a'; c.fillRect(L + 10, gy + 30, 28, 3); c.fillRect(L + 10, gy + 37, 28, 3);
    }
    else if (o.kind === 'office') { c.fillStyle = '#fff'; circ(c, w / 2 - 40, gy + 24, 12); c.fill(); c.strokeStyle = '#2b2230'; c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(w / 2 - 40, gy + 24); c.lineTo(w / 2 - 40, gy + 16); c.moveTo(w / 2 - 40, gy + 24); c.lineTo(w / 2 - 34, gy + 26); c.stroke(); }
    // bậc thềm
    c.fillStyle = '#bdb6aa'; c.fillRect(-w / 2, -5, w, 5);
  },

  stall(c, o) {
    const w = o.w || 150, r = rng(o.seed || 3);
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, w / 2 + 10, 9); c.fill();
    // cột và mái
    c.fillStyle = '#8a8f99'; for (const x of [-w / 2 + 4, w / 2 - 8]) c.fillRect(x, -104, 4, 104);
    const ah = 22, ay = -114;
    c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(-w / 2 - 8, ay + ah, w + 16, 10);
    stripes(c, -w / 2 - 8, ay, w + 16, ah, o.awn[0], o.awn[1], Math.round((w + 16) / 16));
    c.fillStyle = shade(o.awn[0], -.25); c.beginPath(); c.moveTo(-w / 2 - 8, ay); c.lineTo(w / 2 + 8, ay); c.lineTo(w / 2 - 6, ay - 14); c.lineTo(-w / 2 + 6, ay - 14); c.closePath(); c.fill();
    // hàng treo phía sau
    if (o.goods === 'clothes') {
      c.strokeStyle = '#6b6f78'; c.lineWidth = 2; c.beginPath(); c.moveTo(-w / 2 + 6, -82); c.lineTo(w / 2 - 6, -82); c.stroke();
      const cs = ['#ff7ab0', '#3f8ee0', '#ffd24a', '#4cb08c', '#b38cf0', '#e5484d'];
      for (let i = 0; i < Math.floor(w / 26); i++) { const x = -w / 2 + 18 + i * 26; c.fillStyle = cs[i % 6]; c.beginPath(); c.moveTo(x - 9, -80); c.lineTo(x + 9, -80); c.lineTo(x + 11, -54); c.lineTo(x - 11, -54); c.closePath(); c.fill(); c.fillStyle = shade(cs[i % 6], -.2); c.fillRect(x - 9, -80, 18, 3); }
    }
    if (o.goods === 'tteok' || o.goods === 'fish') { c.fillStyle = '#e9e2d4'; c.fillRect(-w / 2 + 10, -78, w - 20, 26); c.fillStyle = '#c9c2b4'; for (let x = -w / 2 + 16; x < w / 2 - 14; x += 22) c.fillRect(x, -74, 16, 18); }
    // quầy
    c.fillStyle = o.counter || '#b07a4f'; rr(c, -w / 2, -44, w, 44, 3); c.fill();
    c.fillStyle = shade(o.counter || '#b07a4f', -.2); for (let y = -34; y < 0; y += 11) c.fillRect(-w / 2, y, w, 2);
    c.fillStyle = shade(o.counter || '#b07a4f', .15); c.fillRect(-w / 2 - 4, -48, w + 8, 6);
    // hàng hoá trên quầy
    const top = -50;
    if (o.goods === 'fruit') {
      const crates = [['#d93b3b', 'apple'], ['#ffd83b', 'banana'], ['#f59a1b', 'tang'], ['#7b3fa0', 'grape'], ['#3f8f3f', 'melon']];
      const n = Math.floor(w / 30);
      for (let i = 0; i < n; i++) {
        const x = -w / 2 + 6 + i * (w - 12) / n, cw = (w - 12) / n - 3, [col, k] = crates[i % crates.length];
        c.fillStyle = '#8a5a3a'; c.fillRect(x, top - 6, cw, 8);
        if (k === 'melon') { c.fillStyle = col; ell(c, x + cw / 2, top - 14, cw / 2, 10); c.fill(); c.strokeStyle = '#2f6f2f'; c.lineWidth = 1.5; for (let s = -2; s <= 2; s++) { c.beginPath(); c.moveTo(x + cw / 2 + s * 4, top - 23); c.quadraticCurveTo(x + cw / 2 + s * 5, top - 14, x + cw / 2 + s * 4, top - 5); c.stroke(); } }
        else for (let j = 0; j < 6; j++) { circ(c, x + 5 + (j % 3) * (cw - 10) / 2, top - 9 - Math.floor(j / 3) * 6, k === 'grape' ? 3.5 : 5); fillWith(c, col); }
        c.fillStyle = '#fff'; rr(c, x + cw / 2 - 9, top + 4, 18, 9, 2); c.fill(); c.fillStyle = '#d9483b'; c.font = `700 7px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(['1,000', '3,000', '5,000', '4,000', '9,000'][i % 5], x + cw / 2, top + 8.5);
      }
    } else if (o.goods === 'veg') {
      for (let i = 0; i < Math.floor(w / 14); i++) { const x = -w / 2 + 8 + i * 14; const k = i % 3; if (k === 0) { c.fillStyle = '#9ac46a'; ell(c, x, top - 8, 8, 9); c.fill(); c.fillStyle = '#c9e8a8'; ell(c, x, top - 8, 4, 6); c.fill(); } else if (k === 1) { c.fillStyle = '#f28a2e'; c.beginPath(); c.moveTo(x - 4, top - 14); c.lineTo(x + 4, top - 14); c.lineTo(x, top + 2); c.fill(); c.fillStyle = '#4f9a3f'; c.fillRect(x - 3, top - 20, 6, 6); } else { c.fillStyle = '#f5f0e0'; ell(c, x, top - 8, 6, 9); c.fill(); c.fillStyle = '#6b8f4a'; c.fillRect(x - 2, top - 22, 4, 8); } }
    } else if (o.goods === 'fish') {
      c.fillStyle = '#dff1f8'; c.fillRect(-w / 2 + 4, top - 8, w - 8, 9);
      for (let i = 0; i < Math.floor(w / 26); i++) { const x = -w / 2 + 16 + i * 26; c.save(); c.translate(x, top - 9); c.rotate((i % 2 ? .15 : -.15)); c.fillStyle = i % 3 ? '#7a8fa6' : '#d9604f'; ell(c, 0, 0, 12, 5); c.fill(); c.beginPath(); c.moveTo(10, 0); c.lineTo(17, -5); c.lineTo(17, 5); c.fill(); c.fillStyle = '#fff'; circ(c, -7, -1, 1.6); c.fill(); c.restore(); }
    } else if (o.goods === 'tteok') {
      const cs = ['#ffd1dc', '#fff', '#c9e8a8', '#ffe36b', '#e7c6f2'];
      for (let i = 0; i < Math.floor(w / 24); i++) { const x = -w / 2 + 6 + i * 24; c.fillStyle = '#d9b98c'; c.fillRect(x, top - 3, 20, 4); for (let j = 0; j < 4; j++) { c.fillStyle = cs[(i + j) % 5]; rr(c, x + 1 + (j % 2) * 9, top - 10 - Math.floor(j / 2) * 7, 8, 6, 2); c.fill(); } }
    } else if (o.goods === 'clothes') {
      const cs = ['#ff7ab0', '#3f8ee0', '#ffd24a', '#4cb08c'];
      for (let i = 0; i < Math.floor(w / 22); i++) { const x = -w / 2 + 6 + i * 22; for (let j = 0; j < 3; j++) { c.fillStyle = shade(cs[(i + j) % 4], -j * .08); rr(c, x, top - 5 - j * 5, 18, 5, 1.5); c.fill(); } }
      c.fillStyle = '#e5484d'; c.beginPath(); c.arc(w / 2 - 22, top - 10, 10, Math.PI, 0); c.fill(); c.fillRect(w / 2 - 32, top - 10, 24, 3);
    }
    if (o.sign) koSign(c, 0, ay - 22, 18 + o.sign.length * 20, 24, '#fff6e0', '#5b3a24', o.sign, 17);
  },

  cart(c) {
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 50, 8); c.fill();
    c.fillStyle = '#3a3f4b'; circ(c, -32, -8, 9); c.fill(); circ(c, 32, -8, 9); c.fill(); c.fillStyle = '#9aa2ad'; circ(c, -32, -8, 3); c.fill(); circ(c, 32, -8, 3); c.fill();
    c.fillStyle = '#e5484d'; rr(c, -46, -50, 92, 38, 4); c.fill(); c.fillStyle = '#c23a3f'; c.fillRect(-46, -24, 92, 4);
    koSign(c, 0, -34, 52, 20, '#fff6e0', '#c23a3f', '호떡', 15);
    c.fillStyle = '#2b2b2b'; rr(c, -40, -58, 80, 8, 2); c.fill();
    for (let i = 0; i < 4; i++) { ell(c, -27 + i * 18, -60, 7, 3.5); fillWith(c, '#d9963f'); }
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2.5; c.lineCap = 'round';
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-18 + i * 18, -66); c.quadraticCurveTo(-24 + i * 18, -76, -16 + i * 18, -86); c.stroke(); }
    c.fillStyle = '#6b6f78'; c.fillRect(-2, -118, 4, 60);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-50, -100); c.quadraticCurveTo(0, -136, 50, -100); c.closePath(); c.fill();
    c.fillStyle = '#ff9f43'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, -122); c.lineTo(-50 + i * 25, -100); c.lineTo(-38 + i * 25, -100); c.closePath(); c.fill(); }
  },

  tent(c) {
    c.fillStyle = 'rgba(40,30,20,.22)'; ell(c, 0, 2, 88, 12); c.fill();
    c.fillStyle = '#e0702f'; c.beginPath(); c.moveTo(-80, 0); c.lineTo(-80, -80); c.lineTo(-60, -110); c.lineTo(60, -110); c.lineTo(80, -80); c.lineTo(80, 0); c.closePath(); c.fill();
    c.fillStyle = '#f08a4b'; c.beginPath(); c.moveTo(-80, -80); c.lineTo(-60, -110); c.lineTo(60, -110); c.lineTo(80, -80); c.closePath(); c.fill();
    const g = c.createLinearGradient(0, -78, 0, 0); g.addColorStop(0, 'rgba(255,240,190,.95)'); g.addColorStop(1, 'rgba(255,214,150,.85)');
    c.fillStyle = g; c.fillRect(-66, -74, 132, 74);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; for (let x = -60; x < 66; x += 16) { c.beginPath(); c.moveTo(x, -74); c.lineTo(x, 0); c.stroke(); }
    c.fillStyle = '#8a5a3a'; c.fillRect(-56, -30, 112, 6);
    for (let i = 0; i < 5; i++) { c.fillStyle = ['#2bb35a', '#fff', '#2bb35a', '#d9483b', '#fff'][i]; rr(c, -48 + i * 22, -42, 7, 12, 2); c.fill(); }
    koSign(c, 0, -94, 96, 22, '#2b2230', '#ffd24a', '포장마차', 15);
  },

  ptable(c, seed = 1) {
    const r = rng(seed), cs = ['#e5484d', '#3f8ee0', '#2bb35a', '#ff9f43'];
    c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, 2, 34, 8); c.fill();
    const stool = (x, y, col) => { c.fillStyle = shade(col, -.2); c.fillRect(x - 6, y - 10, 3, 10); c.fillRect(x + 3, y - 10, 3, 10); c.fillStyle = col; ell(c, x, y - 11, 8, 4); c.fill(); };
    stool(-24, -6, cs[Math.floor(r() * 4)]); stool(24, -6, cs[Math.floor(r() * 4)]);
    c.fillStyle = '#c4c9d1'; c.fillRect(-2, -22, 4, 18);
    c.fillStyle = cs[Math.floor(r() * 4)]; ell(c, 0, -24, 22, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; ell(c, -4, -26, 12, 3); c.fill();
    c.fillStyle = '#fff'; ell(c, -6, -26, 5, 2); c.fill(); c.fillStyle = '#2bb35a'; rr(c, 6, -34, 4, 9, 1.5); c.fill();
    stool(0, 6, cs[Math.floor(r() * 4)]);
  },

  planter(c, seed = 1) {
    const r = rng(seed);
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 28, 6); c.fill();
    c.fillStyle = '#8a5a3a'; rr(c, -24, -18, 48, 18, 3); c.fill(); c.fillStyle = '#a8734a'; c.fillRect(-24, -18, 48, 4);
    const cs = ['#ff6b8b', '#ffd24a', '#ffffff', '#b38cf0', '#ff9f43'];
    for (let i = 0; i < 14; i++) { const x = (r() - .5) * 40, y = -22 - r() * 10; c.fillStyle = '#4f7a3a'; c.fillRect(x - .5, y, 1, 6); circ(c, x, y, 3); fillWith(c, cs[Math.floor(r() * 5)]); }
  },

  crates(c, seed = 2) {
    const r = rng(seed);
    c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, 2, 26, 6); c.fill();
    const box = (x, y, col) => { c.fillStyle = '#b07a4f'; c.fillRect(x - 14, y - 16, 28, 16); c.fillStyle = '#8a5a3a'; c.fillRect(x - 14, y - 9, 28, 2); for (let i = 0; i < 4; i++) { circ(c, x - 9 + i * 6, y - 18, 3.4); fillWith(c, col); } };
    box(-12, 0, ['#d93b3b', '#f59a1b', '#9ac46a'][Math.floor(r() * 3)]); box(14, 0, '#ffd83b'); box(0, -16, ['#7b3fa0', '#d93b3b'][Math.floor(r() * 2)]);
  },

  arch(c, text) {
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 3, 90, 10); c.fill();
    c.fillStyle = '#b8352a'; for (const x of [-74, 66]) { c.fillRect(x, -150, 9, 150); c.fillStyle = '#8f281f'; c.fillRect(x, -150, 3, 150); c.fillStyle = '#b8352a'; }
    c.fillStyle = '#7a8490'; for (const x of [-78, 62]) c.fillRect(x, -8, 17, 8);
    c.fillStyle = '#2f8f83'; c.fillRect(-88, -158, 176, 10);
    c.fillStyle = '#4b5663'; c.beginPath(); c.moveTo(-104, -156); c.quadraticCurveTo(0, -146, 104, -156); c.lineTo(88, -180); c.lineTo(-88, -180); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(30,35,45,.45)'; c.lineWidth = 2; for (let x = -96; x <= 96; x += 9) { c.beginPath(); c.moveTo(x * .9, -180); c.lineTo(x, -152); c.stroke(); }
    c.fillStyle = '#2b323b'; rr(c, -92, -186, 184, 8, 3); c.fill();
    koSign(c, 0, -132, 120, 30, '#5b3a24', '#ffe9b8', text, 20);
    for (const x of [-52, 52]) { c.strokeStyle = '#3a3f4b'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, -148); c.lineTo(x, -138); c.stroke(); c.fillStyle = '#e5484d'; ell(c, x, -126, 10, 13); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(x - 5, -140, 10, 3); c.fillRect(x - 5, -114, 10, 3); }
  },

  dog(c, t, moving) {
    const b = moving ? Math.abs(Math.sin(t * 12)) * 1.4 : 0, wag = Math.sin(t * (moving ? 14 : 8)) * 4;
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 1, 12, 3.5); c.fill();
    c.fillStyle = '#fff6ea'; ell(c, 0, -8 - b, 11, 6.5); c.fill();
    c.fillStyle = '#e9d6bf'; for (const x of [-6, -2, 4, 8]) c.fillRect(x - 1.2, -5 - b, 2.6, 5 + b);
    c.strokeStyle = '#fff6ea'; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, -10 - b); c.quadraticCurveTo(-16, -18, -14 + wag * .3, -22); c.stroke();
    c.fillStyle = '#fff6ea'; circ(c, 9, -15 - b, 7); c.fill();
    c.fillStyle = '#d9b48a'; ell(c, 4.5, -16 - b, 3, 5.5); c.fill(); ell(c, 14, -16 - b, 3, 5.5); c.fill();
    c.fillStyle = '#2b2128'; circ(c, 7, -15 - b, 1); c.fill(); circ(c, 11.5, -15 - b, 1); c.fill(); circ(c, 9.5, -12 - b, 1.3); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(4, -10 - b, 10, 2);
  }
});

// cây liễu bên kênh
const _treeBase = ART.tree;
ART.tree = function (c, kind, seed) {
  if (kind !== 'willow') return _treeBase(c, kind, seed);
  const r = rng(seed);
  c.fillStyle = 'rgba(30,40,30,.2)'; ell(c, 4, 2, 44, 12); c.fill();
  c.fillStyle = '#6e5440'; c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-2, -50, -10, -96); c.lineTo(-2, -98); c.quadraticCurveTo(6, -50, 7, 0); c.fill();
  const gs = ['#7fb862', '#8cc66c', '#a6d27a'];
  for (let l = 0; l < 3; l++) for (let i = 0; i < 6; i++) { circ(c, (r() - .5) * 60, -104 - r() * 20 - l * 4, 20 - l * 3); fillWith(c, gs[l]); }
  c.strokeStyle = '#7fb862'; c.lineWidth = 2.4; c.lineCap = 'round';
  for (let i = 0; i < 18; i++) { const x = -40 + i * 4.7 + (r() - .5) * 4, y = -100 + r() * 10, len = 30 + r() * 40; c.strokeStyle = gs[i % 3]; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 3, y + len / 2, x - 1, y + len); c.stroke(); }
};

// cột đèn lồng đứng
ART.lanternPost = function (c) {
  c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 10, 3); c.fill();
  c.fillStyle = '#5b3a24'; c.fillRect(-2.5, -86, 5, 86); c.fillRect(-2.5, -86, 22, 4);
  c.strokeStyle = '#3a3f4b'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(16, -82); c.lineTo(16, -74); c.stroke();
  c.fillStyle = 'rgba(255,200,120,.35)'; circ(c, 16, -60, 18); c.fill();
  c.fillStyle = '#e5484d'; ell(c, 16, -60, 10, 13); c.fill();
  c.fillStyle = '#ffd24a'; c.fillRect(11, -74, 10, 3); c.fillRect(11, -48, 10, 3);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(12, -68); c.quadraticCurveTo(10, -60, 12, -52); c.stroke();
};
