// Hình vẽ cho Vùng 7 (Làng Hanok Jeonju): nhân vật, ngày lễ, cảm xúc, nấu ăn, làm khách, giếng, xích đu, quạt, chim ác là
Object.assign(LOOK, {
  sunja: { skin: '#f1cdb3', hair: '#d6d1cc', style: 'bun', top: '#fff0b8', bot: '#7a5ea8', hanbok: true },
  oksun: { skin: '#f3cbb0', hair: '#3a2420', style: 'bob', top: '#f08c6a', bot: '#5a4a70', apron: '#fffaf2', scarf: '#e5484d' },
  jiho: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#3f8ee0', bot: '#ffd24a', kid: true },
  han: { skin: '#eec5a8', hair: '#d2cdc8', style: 'short', top: '#f2ede2', bot: '#c8bfae', vest: '#4a6a8c', mustache: true, gat: true, iconS: 1.75 },
  bae: { skin: '#ecc3a3', hair: '#cfc9c2', style: 'bald', top: '#d9cbb0', bot: '#6b5a48', glasses: true, fan: true },
  hbk: { skin: '#f9d8c2', hair: '#2b2128', style: 'long', top: '#ff9ac1', bot: '#3f8ee0', hanbok: true, clip: '#ffd24a' },
  wk5: { skin: '#f8d5bd', hair: '#2b2128', style: 'bun', top: '#ffd24a', bot: '#e5484d', hanbok: true },
  wk6: { skin: '#f9d8c2', hair: '#4a2f2a', style: 'long', top: '#bfe6f5', bot: '#ff9ac1', hanbok: true, clip: '#ff5d8f' },
  wk7: { skin: '#f3cbb0', hair: '#231c1c', style: 'short', top: '#2bb35a', bot: '#2e3a4f', bag: '#ffd24a' }
});

// mũ gat, khăn trùm đầu, quạt cầm tay
const _chibiBase4 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase4(c, L, dir, t, walk);
  if (!(L.gat || L.scarf || L.fan)) return;
  c.save();
  if (dir === 'left') c.scale(-1, 1);
  if (L.kid) c.scale(.84, .84);
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5;
  const by = -bob, hy = -38 - bob, back = dir === 'up', side = dir === 'left' || dir === 'right';
  const hx = side ? .5 : 10, hyy = by - 15;
  if (L.scarf) {
    c.fillStyle = L.scarf; c.beginPath(); c.arc(0, hy - 1, 14.8, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
    c.fillStyle = shade(L.scarf, -.2); if (!back) { c.fillRect(-14, hy - 3, 28, 2.4); } else { circ(c, 0, hy + 2, 3.2); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.7)'; for (const [x, y] of [[-7, -9], [2, -12], [8, -6], [-2, -5]]) { circ(c, x, hy + y, 1.2); c.fill(); }
  }
  if (L.gat) {
    c.fillStyle = 'rgba(30,26,28,.78)'; ell(c, 0, hy - 9, 22, 4.6); c.fill();
    c.fillStyle = 'rgba(30,26,28,.9)'; rr(c, -7.5, hy - 26, 15, 17, 4); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-5, hy - 24, 2, 13); ell(c, -8, hy - 10, 8, 1.2); c.fill();
    if (!back) { c.strokeStyle = 'rgba(30,26,28,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-11, hy - 7); c.quadraticCurveTo(-12, hy + 10, -2, hy + 13); c.stroke(); }
  }
  if (L.fan && !back) {
    c.save(); c.translate(hx, hyy + 2); c.rotate(-.35 + Math.sin(t * 2) * .12);
    c.fillStyle = '#f7f1df'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 12, -Math.PI * .92, -Math.PI * .08); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(0, -6.5, 3.2, Math.PI, 0); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(0, -6.5, 3.2, 0, Math.PI); c.fill();
    c.strokeStyle = '#8a5a3a'; c.lineWidth = .7; for (let i = 0; i <= 6; i++) { const a = -Math.PI * .92 + i * Math.PI * .84 / 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 12, Math.sin(a) * 12); c.stroke(); }
    c.fillStyle = '#6b4a2e'; c.fillRect(-1, 0, 2, 4);
    c.restore();
  }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
function faceIcon(c, kind) {
  const base = { angry: '#ff9a6b', scared: '#cfe3f2', tired: '#f2e3a0' }[kind] || '#ffd24a';
  c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, 108, 34, 5); c.fill();
  c.fillStyle = base; circ(c, 60, 60, 44); c.fill();
  c.fillStyle = 'rgba(255,255,255,.3)'; ell(c, 46, 38, 16, 10); c.fill();
  c.strokeStyle = shade(base, -.3); c.lineWidth = 3; circ(c, 60, 60, 44); c.stroke();
  c.strokeStyle = '#3a2a20'; c.fillStyle = '#3a2a20'; c.lineWidth = 4.5; c.lineCap = 'round'; c.lineJoin = 'round';
  const L = (pts) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
  const eyes = (r = 5) => { circ(c, 44, 54, r); c.fill(); circ(c, 76, 54, r); c.fill(); };
  const blush = () => { c.fillStyle = 'rgba(255,110,130,.35)'; ell(c, 34, 70, 8, 5); c.fill(); ell(c, 86, 70, 8, 5); c.fill(); c.fillStyle = '#3a2a20'; };
  if (kind === 'happy') {
    c.beginPath(); c.arc(44, 56, 7, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.beginPath(); c.arc(76, 56, 7, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    c.fillStyle = '#7a2a2a'; c.beginPath(); c.moveTo(38, 70); c.quadraticCurveTo(60, 98, 82, 70); c.closePath(); c.fill(); c.fillStyle = '#ff7a8a'; ell(c, 60, 84, 9, 5); c.fill(); blush();
  } else if (kind === 'sad') {
    L([[36, 42], [50, 38]]); L([[70, 38], [84, 42]]); eyes(4.5);
    c.beginPath(); c.arc(60, 88, 13, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.fillStyle = '#5bb5f0'; c.beginPath(); c.moveTo(78, 62); c.quadraticCurveTo(86, 76, 78, 80); c.quadraticCurveTo(70, 76, 78, 62); c.fill();
  } else if (kind === 'angry') {
    L([[34, 40], [52, 48]]); L([[68, 48], [86, 40]]); eyes(5);
    c.beginPath(); c.arc(60, 92, 14, Math.PI * 1.2, Math.PI * 1.8); c.stroke();
    c.fillStyle = '#e5484d'; for (const [x, y] of [[92, 22], [100, 30]]) { c.save(); c.translate(x, y); for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.fillRect(-1.5, 2, 3, 7); } c.restore(); }
  } else if (kind === 'tired') {
    L([[36, 56], [52, 56]]); L([[68, 56], [84, 56]]); c.lineWidth = 2.5; L([[36, 50], [52, 52]]); L([[68, 52], [84, 50]]); c.lineWidth = 4.5;
    ell(c, 60, 80, 6, 4); c.fill();
    c.fillStyle = '#6b7fa8'; c.font = 'bold 18px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('z', 92, 30); c.font = 'bold 13px "Be Vietnam Pro",sans-serif'; c.fillText('z', 102, 18);
  } else if (kind === 'bored') {
    L([[38, 54], [52, 54]]); L([[68, 54], [82, 54]]); c.fillStyle = '#3a2a20'; circ(c, 49, 57, 3); c.fill(); circ(c, 79, 57, 3); c.fill();
    L([[48, 80], [72, 78]]);
    c.fillStyle = '#fff'; rr(c, 80, 8, 34, 18, 9); c.fill(); c.fillStyle = '#9aa2ad'; for (let i = 0; i < 3; i++) { circ(c, 89 + i * 8, 17, 2.4); c.fill(); }
  } else if (kind === 'scared') {
    c.fillStyle = '#fff'; circ(c, 44, 52, 9); c.fill(); circ(c, 76, 52, 9); c.fill(); c.fillStyle = '#3a2a20'; circ(c, 44, 53, 3.5); c.fill(); circ(c, 76, 53, 3.5); c.fill();
    c.lineWidth = 3.5; L([[42, 82], [48, 76], [54, 82], [60, 76], [66, 82], [72, 76], [78, 82]]);
    c.strokeStyle = '#7fa8c9'; c.lineWidth = 3; for (const s of [-1, 1]) { L([[60 + s * 50, 46], [60 + s * 56, 52]]); L([[60 + s * 50, 66], [60 + s * 57, 66]]); }
  } else if (kind === 'love') {
    for (const x of [44, 76]) { c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(x, 62); c.bezierCurveTo(x - 14, 52, x - 8, 40, x, 48); c.bezierCurveTo(x + 8, 40, x + 14, 52, x, 62); c.fill(); }
    c.strokeStyle = '#3a2a20'; c.beginPath(); c.arc(60, 70, 14, Math.PI * .2, Math.PI * .8); c.stroke(); blush();
  } else if (kind === 'worried') {
    L([[36, 44], [50, 40]]); L([[70, 40], [84, 44]]); eyes(4.5);
    c.lineWidth = 3.5; L([[46, 82], [52, 78], [60, 82], [68, 78], [74, 82]]);
    c.fillStyle = '#7fd3ff'; c.beginPath(); c.moveTo(96, 34); c.quadraticCurveTo(104, 48, 96, 52); c.quadraticCurveTo(88, 48, 96, 34); c.fill();
  }
  c.lineCap = 'butt';
}
function steamWisps(c, xs, y) { c.strokeStyle = 'rgba(160,170,185,.7)'; c.lineWidth = 3; c.lineCap = 'round'; for (const x of xs) { c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - 7, y - 8, x + 7, y - 14, x, y - 22); c.stroke(); } c.lineCap = 'butt'; }
function kBowl(c, x, y, w, col, rim) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w + 4, y + w * .75, x, y + w * .78); c.quadraticCurveTo(x + w - 4, y + w * .75, x + w, y); c.closePath(); c.fill();
  c.fillStyle = shade(col, -.15); c.fillRect(x - w * .3, y + w * .72, w * .6, 6);
  c.fillStyle = rim; ell(c, x, y, w, w * .22); c.fill();
}
Object.assign(ICONS, {
  seollal(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, 108, 34, 5); c.fill();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(42, 34); c.quadraticCurveTo(16, 60, 22, 86); c.quadraticCurveTo(30, 106, 60, 106); c.quadraticCurveTo(90, 106, 98, 86); c.quadraticCurveTo(104, 60, 78, 34); c.closePath(); c.fill();
    c.fillStyle = '#c9302f'; c.beginPath(); c.moveTo(40, 34); c.lineTo(80, 34); c.lineTo(86, 22); c.lineTo(34, 22); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(38, 34, 44, 5);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 36); c.quadraticCurveTo(48, 50, 44, 58); c.moveTo(60, 36); c.quadraticCurveTo(72, 50, 76, 58); c.stroke();
    c.fillStyle = '#ffd24a'; circ(c, 44, 60, 4); c.fill(); circ(c, 76, 60, 4); c.fill();
    c.fillStyle = '#ffe9a8'; circ(c, 60, 80, 15); c.fill(); c.fillStyle = '#e5484d'; for (let i = 0; i < 5; i++) { const a = i * TAU / 5 - Math.PI / 2; circ(c, 60 + Math.cos(a) * 6, 80 + Math.sin(a) * 6, 4.4); c.fill(); } c.fillStyle = '#ffd24a'; circ(c, 60, 80, 3.4); c.fill();
  },
  fullmoon(c) {
    c.fillStyle = '#2f3a6b'; rr(c, 8, 8, 104, 104, 20); c.fill();
    c.fillStyle = 'rgba(255,240,180,.25)'; circ(c, 60, 50, 38); c.fill();
    c.fillStyle = '#ffe680'; circ(c, 60, 50, 28); c.fill(); c.fillStyle = 'rgba(200,170,80,.35)'; circ(c, 52, 44, 5); c.fill(); circ(c, 68, 56, 7); c.fill(); circ(c, 64, 38, 3); c.fill();
    c.fillStyle = '#fff'; for (const [x, y] of [[22, 22], [96, 28], [26, 60], [100, 70]]) { circ(c, x, y, 1.8); c.fill(); }
    c.fillStyle = '#4a5a3a'; c.beginPath(); c.moveTo(8, 112); c.lineTo(8, 92); c.quadraticCurveTo(40, 72, 66, 94); c.quadraticCurveTo(90, 78, 112, 90); c.lineTo(112, 92); c.lineTo(112, 112); c.closePath(); c.fill();
    c.fillStyle = '#2f3a2a'; c.fillRect(8, 104, 104, 8);
  },
  tteokguk(c) {
    steamWisps(c, [46, 60, 74], 40);
    kBowl(c, 60, 58, 46, '#f4f6f8', '#2f5d9e');
    c.fillStyle = '#f3e6c9'; ell(c, 60, 58, 40, 8); c.fill();
    c.fillStyle = '#fff'; for (const [x, y] of [[40, 57], [56, 55], [72, 58], [84, 56], [48, 60], [66, 61]]) { ell(c, x, y, 6, 3); c.fill(); c.strokeStyle = 'rgba(180,170,150,.6)'; c.lineWidth = 1; c.stroke(); }
    c.fillStyle = '#ffd24a'; c.fillRect(50, 52, 14, 2); c.fillRect(66, 54, 12, 2); c.fillStyle = '#4cb08c'; c.fillRect(42, 54, 6, 2); c.fillRect(76, 60, 6, 2);
    c.fillStyle = '#3a3f4b'; c.fillRect(54, 51, 10, 1.6);
  },
  songpyeon(c) {
    c.fillStyle = '#e9eef3'; ell(c, 60, 78, 50, 20); c.fill(); c.fillStyle = '#fff'; ell(c, 60, 74, 46, 16); c.fill();
    c.strokeStyle = '#4f8a3a'; c.lineWidth = 1.5; for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(20 + i * 6, 80); c.lineTo(24 + i * 6, 70 - (i % 3) * 2); c.stroke(); }
    for (const [x, y, col] of [[38, 66, '#fff'], [60, 62, '#ff9ac1'], [82, 66, '#a8d68a'], [48, 78, '#ffd98a'], [72, 78, '#fff']]) {
      c.fillStyle = col; c.beginPath(); c.arc(x, y + 4, 12, Math.PI, 0); c.quadraticCurveTo(x, y + 9, x - 12, y + 4); c.fill();
      c.strokeStyle = shade(col, -.15); c.lineWidth = 1.2; c.stroke();
    }
  },
  envelope(c) {
    c.save(); c.translate(60, 64); c.rotate(-.08);
    c.fillStyle = '#4cb08c'; rr(c, -26, -40, 46, 30, 3); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, 6, -25, 7); c.fill();
    c.fillStyle = 'rgba(0,0,0,.1)'; rr(c, -40, -16, 84, 56, 5); c.fill();
    c.fillStyle = '#fff'; rr(c, -44, -20, 84, 56, 5); c.fill();
    c.fillStyle = '#f2f2f2'; c.beginPath(); c.moveTo(-44, -18); c.lineTo(-2, 12); c.lineTo(40, -18); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(-44, 22, 84, 6); c.fillStyle = '#3f8ee0'; c.fillRect(-44, 28, 84, 4);
    c.fillStyle = '#c9302f'; circ(c, -2, 8, 10); c.fill(); c.fillStyle = '#ffd24a'; for (let i = 0; i < 5; i++) { const a = i * TAU / 5 - Math.PI / 2; circ(c, -2 + Math.cos(a) * 4, 8 + Math.sin(a) * 4, 2.6); c.fill(); }
    c.restore();
  },
  yut(c) {
    c.fillStyle = '#d9b46a'; ell(c, 60, 70, 52, 30); c.fill(); c.strokeStyle = '#b8924a'; c.lineWidth = 2; for (const k of [40, 28, 16]) { ell(c, 60, 70, k * 1.3, k * .75); c.stroke(); }
    for (const [x, y, r, flat] of [[40, 54, -.5, 1], [62, 50, .3, 0], [78, 70, -.2, 1], [50, 82, .6, 0]]) {
      c.save(); c.translate(x, y); c.rotate(r);
      c.fillStyle = 'rgba(0,0,0,.15)'; rr(c, -22, -3, 46, 12, 6); c.fill();
      c.fillStyle = flat ? '#fff4dc' : '#a8743f'; rr(c, -24, -6, 48, 12, 6); c.fill();
      if (!flat) { c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-20, -4, 40, 2); } else { c.strokeStyle = '#3a2a20'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-6, -3); c.lineTo(6, 3); c.moveTo(6, -3); c.lineTo(-6, 3); c.stroke(); }
      c.restore();
    }
  },
  f_happy(c) { faceIcon(c, 'happy'); },
  f_sad(c) { faceIcon(c, 'sad'); },
  f_angry(c) { faceIcon(c, 'angry'); },
  f_tired(c) { faceIcon(c, 'tired'); },
  f_bored(c) { faceIcon(c, 'bored'); },
  f_scared(c) { faceIcon(c, 'scared'); },
  f_love(c) { faceIcon(c, 'love'); },
  f_worried(c) { faceIcon(c, 'worried'); },
  pot(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, 104, 44, 6); c.fill();
    c.fillStyle = '#d9a72a'; rr(c, 18, 52, 84, 46, 10); c.fill(); c.fillStyle = '#f2c84a'; c.fillRect(22, 56, 76, 8); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(28, 66, 6, 26);
    c.fillStyle = '#b8861a'; rr(c, 4, 60, 16, 8, 4); c.fill(); rr(c, 100, 60, 16, 8, 4); c.fill();
    c.fillStyle = '#e8b83a'; ell(c, 60, 50, 46, 10); c.fill(); c.fillStyle = '#c9971f'; ell(c, 60, 50, 40, 7); c.fill();
    c.fillStyle = '#5b3a24'; rr(c, 50, 34, 20, 10, 4); c.fill();
  },
  bowl(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, 100, 40, 6); c.fill();
    kBowl(c, 60, 50, 46, '#f4f6f8', '#e9eef3');
    c.fillStyle = '#c9d6e3'; ell(c, 60, 50, 40, 7); c.fill();
    c.strokeStyle = '#2f5d9e'; c.lineWidth = 3; c.beginPath(); for (let x = 20; x <= 100; x += 10) c.lineTo(x, 66 + Math.sin(x / 5) * 3); c.stroke();
    c.fillStyle = '#2f5d9e'; circ(c, 60, 78, 5); c.fill();
  },
  spoon(c) {
    c.save(); c.translate(60, 60); c.rotate(-.75);
    c.fillStyle = 'rgba(0,0,0,.12)'; rr(c, -3, -36, 8, 92, 4); c.fill();
    c.fillStyle = '#b8c0ca'; rr(c, -4, -30, 8, 86, 4); c.fill(); c.fillStyle = '#dfe6ee'; rr(c, -2, -28, 3, 80, 2); c.fill();
    c.fillStyle = '#c9d2dc'; ell(c, 0, -40, 15, 19); c.fill(); c.fillStyle = '#9aa7b5'; ell(c, 0, -40, 11, 15); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -4, -46, 4, 6); c.fill();
    c.restore();
  },
  chopsticks(c) {
    for (const [r, dx] of [[-.62, -6], [-.48, 6]]) {
      c.save(); c.translate(60 + dx, 60); c.rotate(r);
      c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(-1, -50, 6, 104);
      c.fillStyle = '#b8c0ca'; c.beginPath(); c.moveTo(-3, -52); c.lineTo(3, -52); c.lineTo(1.6, 52); c.lineTo(-1.6, 52); c.closePath(); c.fill();
      c.fillStyle = '#e9eef3'; c.fillRect(-1.6, -50, 1.4, 96);
      c.fillStyle = '#8a929c'; c.fillRect(-3, -40, 6, 3); c.fillRect(-3, -34, 6, 3);
      c.restore();
    }
  },
  chop(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; rr(c, 14, 64, 96, 44, 8); c.fill();
    c.fillStyle = '#c99a5f'; rr(c, 10, 58, 96, 44, 8); c.fill(); c.fillStyle = '#b8874c'; c.fillRect(10, 92, 96, 10);
    c.fillStyle = '#ff9f43'; for (let i = 0; i < 4; i++) { ell(c, 30 + i * 12, 74, 6, 6); c.fill(); c.fillStyle = '#ffc27a'; circ(c, 30 + i * 12, 74, 2.4); c.fill(); c.fillStyle = '#ff9f43'; }
    c.fillStyle = '#ff9f43'; rr(c, 76, 66, 24, 14, 6); c.fill(); c.fillStyle = '#4cb08c'; c.beginPath(); c.moveTo(100, 72); c.lineTo(112, 62); c.lineTo(110, 76); c.closePath(); c.fill();
    c.save(); c.translate(64, 44); c.rotate(.35);
    c.fillStyle = '#dfe6ee'; c.beginPath(); c.moveTo(-34, -6); c.lineTo(14, -10); c.lineTo(14, 10); c.lineTo(-30, 8); c.quadraticCurveTo(-40, 2, -34, -6); c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-28, -6, 40, 3);
    c.fillStyle = '#3a2a20'; rr(c, 14, -6, 30, 12, 4); c.fill(); c.fillStyle = '#c9ced6'; circ(c, 24, 0, 1.6); c.fill(); circ(c, 34, 0, 1.6); c.fill();
    c.restore();
  },
  boil(c) {
    c.fillStyle = '#ff9f43'; for (const [x, h] of [[40, 16], [52, 22], [64, 18], [76, 22], [88, 14]]) { c.beginPath(); c.moveTo(x - 7, 112); c.quadraticCurveTo(x - 6, 112 - h, x, 108 - h - 6); c.quadraticCurveTo(x + 6, 112 - h, x + 7, 112); c.fill(); }
    c.fillStyle = '#ffd24a'; for (const x of [46, 64, 82]) { c.beginPath(); c.moveTo(x - 4, 112); c.quadraticCurveTo(x, 96, x + 4, 112); c.fill(); }
    c.fillStyle = '#5d6068'; rr(c, 20, 54, 80, 44, 8); c.fill(); c.fillStyle = '#7a7f89'; c.fillRect(24, 58, 72, 6);
    c.fillStyle = '#4a4e57'; rr(c, 8, 62, 14, 8, 4); c.fill(); rr(c, 98, 62, 14, 8, 4); c.fill();
    c.fillStyle = '#9fd0ea'; ell(c, 60, 54, 40, 8); c.fill();
    c.fillStyle = '#fff'; for (const [x, y, r] of [[44, 52, 4], [58, 50, 5], [74, 53, 3.5], [66, 46, 3], [50, 44, 2.5]]) { circ(c, x, y, r); c.fill(); }
    steamWisps(c, [46, 62, 78], 36);
  },
  mix(c) {
    c.fillStyle = 'rgba(0,0,0,.12)'; ell(c, 60, 104, 44, 6); c.fill();
    c.fillStyle = '#3a3f4b'; c.beginPath(); c.moveTo(14, 56); c.quadraticCurveTo(18, 100, 60, 100); c.quadraticCurveTo(102, 100, 106, 56); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; ell(c, 60, 56, 46, 12); c.fill();
    c.fillStyle = '#f4f0e4'; ell(c, 60, 56, 40, 9); c.fill();
    for (const [x, y, col] of [[40, 54, '#4cb08c'], [52, 51, '#ff9f43'], [70, 51, '#8a5a3a'], [80, 56, '#f2e6c9'], [48, 60, '#e5484d'], [64, 60, '#ffd24a']]) { c.fillStyle = col; ell(c, x, y, 7, 3.5); c.fill(); }
    c.fillStyle = '#ffd24a'; circ(c, 60, 55, 5); c.fill(); c.fillStyle = '#fff'; circ(c, 60, 55, 2.4); c.fill();
    c.save(); c.translate(84, 34); c.rotate(.6); c.fillStyle = '#b8c0ca'; rr(c, -3, -30, 6, 46, 3); c.fill(); c.fillStyle = '#c9d2dc'; ell(c, 0, 20, 8, 10); c.fill(); c.restore();
    c.strokeStyle = '#ff5d8f'; c.lineWidth = 3; c.beginPath(); c.arc(60, 56, 30, Math.PI * 1.1, Math.PI * 1.55); c.stroke(); c.beginPath(); c.arc(60, 56, 30, Math.PI * .1, Math.PI * .55); c.stroke();
  },
  gochujang(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 56, 104, 40, 6); c.fill();
    c.fillStyle = '#c9302f'; rr(c, 18, 44, 76, 58, 8); c.fill(); c.fillStyle = '#a82424'; rr(c, 14, 34, 84, 16, 6); c.fill();
    c.fillStyle = '#fff4dc'; rr(c, 26, 58, 60, 30, 4); c.fill();
    c.fillStyle = '#c9302f'; c.font = `17px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('고추장', 56, 74);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(92, 26); c.quadraticCurveTo(116, 40, 104, 70); c.quadraticCurveTo(100, 46, 86, 32); c.closePath(); c.fill();
    c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(86, 32); c.lineTo(84, 20); c.lineTo(94, 26); c.closePath(); c.fill();
  },
  t_sweet(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 50, 106, 34, 5); c.fill();
    c.fillStyle = '#f2a93d'; c.beginPath(); c.moveTo(26, 50); c.quadraticCurveTo(18, 104, 50, 104); c.quadraticCurveTo(82, 104, 74, 50); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; ell(c, 50, 50, 26, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(32, 60, 5, 30);
    c.fillStyle = '#8a5a3a'; c.fillRect(46, 18, 6, 40); c.fillStyle = '#c98a3f'; for (let i = 0; i < 3; i++) { rr(c, 42, 18 + i * 7, 14, 5, 2); c.fill(); }
    c.fillStyle = '#ffc21a'; c.beginPath(); c.moveTo(72, 52); c.quadraticCurveTo(80, 66, 76, 72); c.quadraticCurveTo(70, 66, 72, 52); c.fill();
    c.save(); c.translate(94, 34); c.rotate(.4); c.fillStyle = '#ff7ab0'; rr(c, -12, -8, 24, 16, 8); c.fill(); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 12, 0); c.lineTo(s * 22, -8); c.lineTo(s * 22, 8); c.closePath(); c.fill(); } c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(-6, -5, 4, 10); c.restore();
  },
  t_salty(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 50, 106, 30, 5); c.fill();
    c.fillStyle = '#f4f6f8'; rr(c, 28, 40, 44, 64, 10); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; rr(c, 28, 40, 44, 64, 10); c.stroke();
    c.fillStyle = '#9aa2ad'; rr(c, 30, 24, 40, 20, 8); c.fill(); c.fillStyle = '#3a3f4b'; for (const [x, y] of [[42, 32], [50, 30], [58, 32]]) { circ(c, x, y, 2); c.fill(); }
    c.fillStyle = '#3f8ee0'; rr(c, 34, 62, 32, 22, 4); c.fill(); c.fillStyle = '#fff'; for (const [x, y] of [[42, 70], [50, 76], [58, 70], [46, 78], [56, 79]]) c.fillRect(x, y, 3, 3);
    c.fillStyle = '#fff'; c.strokeStyle = '#9aa2ad'; c.lineWidth = 1; for (const [x, y] of [[84, 30], [92, 40], [86, 52], [98, 58], [90, 70], [102, 80], [94, 92]]) { c.fillRect(x, y, 4, 4); c.strokeRect(x, y, 4, 4); }
  },
  t_sour(c) {
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, 106, 44, 5); c.fill();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.ellipse(46, 66, 34, 26, -.3, 0, TAU); c.fill(); c.fillStyle = '#f2c230'; c.beginPath(); c.moveTo(16, 80); c.lineTo(8, 86); c.lineTo(18, 88); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, 36, 54, 10, 5); c.fill();
    c.fillStyle = '#ffe680'; circ(c, 86, 76, 24); c.fill(); c.fillStyle = '#fff4b0'; circ(c, 86, 76, 19); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.5; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(86, 76); c.lineTo(86 + Math.cos(a) * 18, 76 + Math.sin(a) * 18); c.stroke(); }
    c.strokeStyle = '#3a2a20'; c.lineWidth = 2.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(36, 62); c.lineTo(44, 66); c.lineTo(36, 70); c.moveTo(58, 60); c.lineTo(50, 64); c.lineTo(58, 68); c.stroke(); c.beginPath(); c.moveTo(42, 78); c.lineTo(46, 75); c.lineTo(50, 78); c.lineTo(54, 75); c.stroke(); c.lineCap = 'butt';
  },
  shoesoff(c) {
    c.fillStyle = '#c99a5f'; c.fillRect(0, 12, 120, 34); c.fillStyle = '#a8743f'; c.fillRect(0, 44, 120, 6);
    c.strokeStyle = 'rgba(90,60,30,.35)'; c.lineWidth = 1.5; for (let x = 10; x < 120; x += 22) { c.beginPath(); c.moveTo(x, 12); c.lineTo(x, 44); c.stroke(); }
    c.fillStyle = '#9aa2ad'; rr(c, 10, 60, 100, 36, 10); c.fill(); c.fillStyle = '#b8c0ca'; rr(c, 14, 60, 92, 14, 8); c.fill();
    for (const x of [44, 76]) { c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(x - 12, 74); c.quadraticCurveTo(x - 14, 86, x - 6, 88); c.lineTo(x + 8, 88); c.quadraticCurveTo(x + 16, 84, x + 12, 70); c.quadraticCurveTo(x + 2, 74, x - 12, 74); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = '#3a3f4b'; ell(c, x, 76, 8, 3); c.fill(); }
    c.strokeStyle = '#2bb35a'; c.lineWidth = 3; c.beginPath(); c.moveTo(96, 52); c.lineTo(102, 58); c.lineTo(114, 44); c.stroke();
  },
  tea(c) {
    steamWisps(c, [50, 64], 38);
    c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 58, 104, 44, 6); c.fill();
    c.fillStyle = '#9fc7b0'; ell(c, 58, 96, 44, 10); c.fill(); c.fillStyle = '#b8dcc6'; ell(c, 58, 94, 38, 7); c.fill();
    c.fillStyle = '#8fc4a8'; c.beginPath(); c.moveTo(30, 50); c.quadraticCurveTo(30, 90, 58, 92); c.quadraticCurveTo(86, 90, 86, 50); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(38, 58, 5, 24);
    c.fillStyle = '#c9a227'; ell(c, 58, 50, 28, 6); c.fill(); c.fillStyle = '#e0c060'; ell(c, 58, 51, 24, 4); c.fill();
    c.strokeStyle = '#6fa88a'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 70); c.quadraticCurveTo(58, 78, 76, 70); c.stroke();
    c.fillStyle = '#4cb08c'; c.beginPath(); c.ellipse(100, 40, 8, 4, -.6, 0, TAU); c.fill(); c.beginPath(); c.ellipse(92, 30, 7, 3.5, .5, 0, TAU); c.fill();
  },
  ondol(c) {
    c.fillStyle = '#8a929c'; c.fillRect(6, 72, 108, 34); c.fillStyle = '#6b7685'; for (let x = 10; x < 112; x += 26) { rr(c, x, 76, 22, 14, 3); c.fill(); }
    c.fillStyle = '#ff9f43'; for (const x of [22, 48, 74, 98]) { c.beginPath(); c.moveTo(x - 8, 106); c.quadraticCurveTo(x - 6, 92, x, 88); c.quadraticCurveTo(x + 6, 92, x + 8, 106); c.fill(); }
    c.fillStyle = '#e5484d'; for (const x of [22, 48, 74, 98]) { c.beginPath(); c.moveTo(x - 4, 106); c.quadraticCurveTo(x, 96, x + 4, 106); c.fill(); }
    c.fillStyle = '#e8c07a'; c.fillRect(6, 56, 108, 16); c.fillStyle = '#d9a95a'; c.fillRect(6, 68, 108, 4); c.strokeStyle = 'rgba(160,110,50,.4)'; c.lineWidth = 1; for (let x = 6; x < 114; x += 18) c.strokeRect(x, 56, 18, 12);
    c.strokeStyle = '#ff7a5c'; c.lineWidth = 3; c.lineCap = 'round'; for (const x of [30, 60, 90]) { c.beginPath(); c.moveTo(x, 48); c.bezierCurveTo(x - 7, 40, x + 7, 32, x, 22); c.stroke(); } c.lineCap = 'butt';
  },
  futon(c) {
    c.fillStyle = '#e8c07a'; c.fillRect(0, 70, 120, 44);
    c.fillStyle = 'rgba(0,0,0,.08)'; rr(c, 16, 44, 96, 62, 10); c.fill();
    c.fillStyle = '#ff9ac1'; rr(c, 12, 40, 96, 62, 10); c.fill();
    c.fillStyle = '#fff'; rr(c, 12, 40, 96, 12, 6); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; for (const [x, y] of [[40, 70], [70, 80], [90, 62]]) { circ(c, x, y, 6); c.stroke(); circ(c, x, y, 2); c.stroke(); }
    c.fillStyle = '#3f8ee0'; rr(c, 22, 22, 40, 20, 8); c.fill(); c.fillStyle = '#ffd24a'; for (const x of [22, 58]) { rr(c, x, 22, 4, 20, 2); c.fill(); }
    c.fillStyle = '#e5484d'; circ(c, 42, 32, 4); c.fill();
  }
});

// ───── đồ vật trong làng (gốc toạ độ = chân giữa) ─────
Object.assign(ART, {
  well(c) {
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 0, 3, 46, 10); c.fill();
    c.fillStyle = '#9c968c'; c.beginPath(); c.moveTo(-36, -34); c.lineTo(-36, 0); c.quadraticCurveTo(0, 12, 36, 0); c.lineTo(36, -34); c.closePath(); c.fill();
    const r = rng(9); for (let row = 0; row < 3; row++) for (let x = -34 + (row % 2) * 6; x < 32; x += 12) { ell(c, x + 6, -6 - row * 10, 6.5, 5); fillWith(c, ['#a8a39a', '#b8b2a8', '#8f897f'][Math.floor(r() * 3)]); }
    c.fillStyle = '#2b3a40'; ell(c, 0, -34, 36, 9); c.fill(); c.fillStyle = '#b8b2a8'; c.lineWidth = 5; c.strokeStyle = '#b8b2a8'; ell(c, 0, -34, 36, 9); c.stroke();
    c.fillStyle = '#7a4b2e'; c.fillRect(-34, -98, 6, 64); c.fillRect(28, -98, 6, 64);
    c.fillStyle = '#3d4652'; c.beginPath(); c.moveTo(-48, -92); c.quadraticCurveTo(0, -84, 48, -92); c.lineTo(34, -112); c.lineTo(-34, -112); c.closePath(); c.fill();
    c.fillStyle = '#2b323b'; c.fillRect(-36, -116, 72, 6);
    c.fillStyle = '#6b4a2e'; c.fillRect(-30, -84, 60, 5); c.strokeStyle = '#c9b48a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(8, -80); c.lineTo(8, -58); c.stroke();
    c.fillStyle = '#8a5a3a'; rr(c, 1, -60, 14, 14, 3); c.fill(); c.fillStyle = '#5b3a24'; c.fillRect(1, -56, 14, 2);
  },
  swing(c) {
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 0, 2, 56, 8); c.fill();
    c.strokeStyle = '#7a4b2e'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-54, 0); c.lineTo(-40, -150); c.lineTo(-26, 0); c.moveTo(54, 0); c.lineTo(40, -150); c.lineTo(26, 0); c.stroke();
    c.lineWidth = 8; c.beginPath(); c.moveTo(-50, -150); c.lineTo(50, -150); c.stroke(); c.lineCap = 'butt';
    c.strokeStyle = '#d9c89a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-14, -148); c.lineTo(-14, -26); c.moveTo(14, -148); c.lineTo(14, -26); c.stroke();
    c.fillStyle = '#a8743f'; rr(c, -18, -28, 36, 7, 2); c.fill();
    for (const [x, col] of [[-30, '#e5484d'], [0, '#ffd24a'], [30, '#3f8ee0']]) { c.fillStyle = col; c.beginPath(); c.moveTo(x - 6, -146); c.lineTo(x + 6, -146); c.lineTo(x, -128); c.closePath(); c.fill(); }
  },
  fanStand(c) {
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 0, 2, 40, 6); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(-36, -64, 4, 64); c.fillRect(32, -64, 4, 64); c.fillRect(-40, -66, 80, 5); c.fillRect(-40, -30, 80, 4);
    for (const [x, y, a, b] of [[-20, -44, '#e5484d', '#3f8ee0'], [6, -44, '#2bb35a', '#ffd24a'], [26, -46, '#ff9ac1', '#b38cf0'], [-10, -10, '#3f8ee0', '#e5484d'], [16, -10, '#ffd24a', '#2bb35a']]) {
      c.fillStyle = '#f7f1df'; c.beginPath(); c.moveTo(x, y + 12); c.arc(x, y + 12, 15, -Math.PI * .9, -Math.PI * .1); c.closePath(); c.fill();
      c.fillStyle = a; c.beginPath(); c.arc(x, y + 3, 4.2, Math.PI, 0); c.fill(); c.fillStyle = b; c.beginPath(); c.arc(x, y + 3, 4.2, 0, Math.PI); c.fill();
      c.strokeStyle = 'rgba(120,80,50,.6)'; c.lineWidth = .8; for (let i = 0; i <= 5; i++) { const t = -Math.PI * .9 + i * Math.PI * .8 / 5; c.beginPath(); c.moveTo(x, y + 12); c.lineTo(x + Math.cos(t) * 15, y + 12 + Math.sin(t) * 15); c.stroke(); }
    }
  },
  hanjiLine(c) {
    c.fillStyle = 'rgba(40,40,30,.16)'; ell(c, 0, 2, 60, 6); c.fill();
    c.fillStyle = '#7a4b2e'; c.fillRect(-60, -74, 5, 74); c.fillRect(55, -74, 5, 74);
    c.strokeStyle = '#5b3a24'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-58, -70); c.quadraticCurveTo(0, -62, 58, -70); c.stroke();
    const cols = ['#ffd9e4', '#fff4c4', '#d4ecd8', '#d8e4f6', '#f7e1c8', '#e8dcf6'];
    for (let i = 0; i < 6; i++) { const x = -48 + i * 17; c.fillStyle = cols[i]; c.fillRect(x, -66 + Math.abs(i - 2.5) * .8, 14, 30); c.fillStyle = 'rgba(160,140,110,.25)'; c.fillRect(x, -66 + Math.abs(i - 2.5) * .8, 14, 3); c.fillStyle = '#c98a3f'; c.fillRect(x + 6, -69 + Math.abs(i - 2.5) * .8, 2, 4); }
  },
  kite(c, x, y, t) {
    const sw = Math.sin(t * 2.4) * .12;
    c.save(); c.translate(x, y); c.rotate(.5 + sw);
    c.fillStyle = '#fff'; rr(c, -14, -18, 28, 34, 2); c.fill(); c.strokeStyle = '#8a5a3a'; c.lineWidth = 1.2; c.strokeRect(-14, -18, 28, 34);
    c.fillStyle = '#e5484d'; c.beginPath(); c.arc(0, -2, 7, Math.PI, 0); c.fill(); c.fillStyle = '#3f8ee0'; c.beginPath(); c.arc(0, -2, 7, 0, Math.PI); c.fill();
    c.strokeStyle = '#8a5a3a'; c.beginPath(); c.moveTo(-14, -18); c.lineTo(14, 16); c.moveTo(14, -18); c.lineTo(-14, 16); c.stroke();
    c.strokeStyle = 'rgba(80,60,40,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 16); c.bezierCurveTo(10, 30, -6, 40, 8 + Math.sin(t * 3) * 4, 54); c.stroke();
    c.restore();
  },
  kkachi(c, t, moving) {
    const hop = moving ? Math.abs(Math.sin(t * 9)) * 4 : Math.max(0, Math.sin(t * 2)) * 1.2;
    c.save(); c.translate(0, -hop);
    c.fillStyle = 'rgba(40,30,20,.18)'; ell(c, 0, hop + 1, 9, 2.4); c.fill();
    c.fillStyle = '#1f2430'; c.beginPath(); c.moveTo(-6, -10); c.lineTo(-24, -16 + Math.sin(t * 3) * 1.5); c.lineTo(-22, -11); c.lineTo(-6, -6); c.closePath(); c.fill();
    c.fillStyle = '#f4f6f8'; ell(c, 0, -8, 9, 6); c.fill();
    c.fillStyle = '#1f2430'; ell(c, -2, -11, 8, 4.5); c.fill();
    c.fillStyle = '#2f4a73'; ell(c, -3, -9, 6, 3); c.fill(); c.fillStyle = '#f4f6f8'; ell(c, -1, -9.5, 3, 1.4); c.fill();
    c.fillStyle = '#1f2430'; circ(c, 8, -16, 5); c.fill();
    c.fillStyle = '#fff'; circ(c, 9.5, -17, 1.2); c.fill();
    c.fillStyle = '#2b2b30'; c.beginPath(); c.moveTo(12, -16.5); c.lineTo(17, -15.5); c.lineTo(12, -14); c.fill();
    c.strokeStyle = '#2b2b30'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-1, -3); c.lineTo(-2, 0); c.moveTo(3, -3); c.lineTo(3, 0); c.stroke();
    c.restore();
  }
});
