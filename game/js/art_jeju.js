// Hình vẽ cho Vùng 8 (Đảo Jeju): nhân vật, thể thao, thuốc, việc nhà, thiên nhiên, nhà mái tranh, tượng ông đá, ngựa lùn, cối xay gió
Object.assign(LOOK, {
  dohyun: { skin: '#eec5a8', hair: '#1f1a1d', style: 'spiky', top: '#2bb35a', bot: '#2f3a55', whistle: true },
  seo: { skin: '#f8d5bd', hair: '#3a2420', style: 'bob', top: '#ffffff', bot: '#5d7fa3', glasses: true, pill: true },
  mira: { skin: '#f3cbb0', hair: '#4a2f2a', style: 'pony', top: '#ffb35c', bot: '#5a6a8a', apron: '#fffaf2', broom: true },
  taeho: { skin: '#e8bd9c', hair: '#2b2020', style: 'short', top: '#7ab0d9', bot: '#5a5048', cap: '#e07b39', pack: '#3f8ee0' },
  haenyeo: { skin: '#e3b591', hair: '#cfc9c2', style: 'bun', top: '#232836', bot: '#232836', divemask: true, tewak: true },
  player: { skin: '#f3cbb0', hair: '#231c1c', style: 'spiky', top: '#e5484d', bot: '#ffffff', jersey: '7', iconS: 1.7 },
  wk8: { skin: '#f8d5bd', hair: '#2b2128', style: 'long', top: '#ffd24a', bot: '#3f8ee0', sunhat: '#f2e3b3' },
  wk9: { skin: '#f3cbb0', hair: '#231c1c', style: 'short', top: '#ff7a5c', bot: '#38404d', pack: '#2bb35a', glasses: true },
  wk10: { skin: '#f9d8c2', hair: '#e5484d', style: 'bob', top: '#b38cf0', bot: '#f4f6f8', dress: true, sunhat: '#ffffff' },
  fp1: { skin: '#f0c8ab', hair: '#1f1a1d', style: 'short', top: '#3f8ee0', bot: '#ffffff', jersey: '9' },
  fp2: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#e5484d', bot: '#ffffff', jersey: '5' }
});

// còi, chổi, phao tewak, kính lặn, mũ rộng vành, áo số, hộp thuốc
const _chibiBase5 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase5(c, L, dir, t, walk);
  if (!(L.whistle || L.broom || L.tewak || L.divemask || L.sunhat || L.jersey || L.pill)) return;
  c.save();
  if (dir === 'left') c.scale(-1, 1);
  if (L.kid) c.scale(.84, .84);
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5;
  const by = -bob, hy = -38 - bob, back = dir === 'up', side = dir === 'left' || dir === 'right';
  const hx = side ? .5 : 10, hyy = by - 15;
  if (L.jersey && !back) {
    c.fillStyle = '#fff'; c.font = `bold 8px "Be Vietnam Pro",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(L.jersey, side ? 2 : 0, by - 20);
  }
  if (L.whistle && !back) {
    c.strokeStyle = '#f4f6f8'; c.lineWidth = .9; c.beginPath(); c.moveTo(-4, by - 27); c.lineTo(1, by - 19); c.lineTo(5, by - 27); c.stroke();
    c.fillStyle = '#c9d2dc'; rr(c, -1, by - 20, 6, 4, 2); c.fill(); c.fillStyle = '#8a96a3'; circ(c, 1.5, by - 18, 1.2); c.fill();
  }
  if (L.pill && !back) {
    c.save(); c.translate(hx, hyy + 2);
    c.fillStyle = '#fff'; rr(c, -5, -6, 10, 9, 2); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = .8; c.stroke();
    c.fillStyle = '#2bb35a'; c.fillRect(-1, -4.5, 2, 6); c.fillRect(-3, -2.5, 6, 2);
    c.restore();
  }
  if (L.broom && !back) {
    c.save(); c.translate(hx + 1, hyy + 4); c.rotate(.28);
    c.fillStyle = '#8a5a3a'; c.fillRect(-1.2, -26, 2.4, 30);
    c.fillStyle = '#d9b46a'; c.beginPath(); c.moveTo(-3, 3); c.lineTo(3, 3); c.lineTo(7, 16); c.lineTo(-7, 16); c.closePath(); c.fill();
    c.strokeStyle = '#b8924a'; c.lineWidth = .7; for (let i = -5; i <= 5; i += 2.5) { c.beginPath(); c.moveTo(i * .4, 4); c.lineTo(i, 16); c.stroke(); }
    c.fillStyle = '#e5484d'; c.fillRect(-3.2, 3, 6.4, 2);
    c.restore();
  }
  if (L.tewak && !back) {
    const x = side ? 8 : 14, y = by - 10;
    c.fillStyle = '#ff7a1a'; circ(c, x, y, 7.5); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, x - 2.5, y - 3, 3, 2); c.fill();
    c.strokeStyle = 'rgba(60,40,30,.55)'; c.lineWidth = .7; for (const k of [-4, 0, 4]) { c.beginPath(); c.moveTo(x + k, y - 7); c.quadraticCurveTo(x + k * 1.6, y, x + k, y + 7); c.stroke(); }
    c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x + 7, y); c.stroke();
    c.strokeStyle = '#3a3f4b'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + 7); c.lineTo(x - 2, y + 13); c.stroke();
  }
  if (L.divemask) {
    c.fillStyle = '#232836'; c.beginPath(); c.arc(0, hy - 1, 15, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    if (!back) {
      c.fillStyle = '#3a3f4b'; rr(c, -9, hy - 14, 18, 8, 4); c.fill();
      c.fillStyle = '#8fd3ee'; rr(c, -7.5, hy - 13, 15, 6, 3); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-5.5, hy - 12, 3, 1.4);
    }
  }
  if (L.sunhat) {
    c.fillStyle = L.sunhat; ell(c, 0, hy - 8, 21, 5); c.fill();
    c.beginPath(); c.arc(0, hy - 9, 11, Math.PI, 0); c.fill();
    c.fillStyle = '#ff7ab0'; c.fillRect(-11, hy - 12, 22, 3);
    c.fillStyle = 'rgba(0,0,0,.08)'; ell(c, 0, hy - 7, 19, 2); c.fill();
  }
  c.restore();
};

// ───── biểu tượng (120×120) ─────
function shadow(c, w = 40, y = 106) { c.fillStyle = 'rgba(0,0,0,.1)'; ell(c, 60, y, w, 5); c.fill(); }
function soccerBall(c, x, y, r) {
  c.fillStyle = '#fff'; circ(c, x, y, r); c.fill(); c.strokeStyle = '#3a3f4b'; c.lineWidth = r * .07; c.stroke();
  const pent = (px, py, s) => { c.fillStyle = '#2b2f38'; c.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; c.lineTo(px + Math.cos(a) * s, py + Math.sin(a) * s); } c.closePath(); c.fill(); };
  c.save(); circ(c, x, y, r); c.clip();
  pent(x, y, r * .3);
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; pent(x + Math.cos(a) * r * .86, y + Math.sin(a) * r * .86, r * .26); c.strokeStyle = '#3a3f4b'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .3, y + Math.sin(a) * r * .3); c.lineTo(x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62); c.stroke(); }
  c.restore();
  c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, x - r * .35, y - r * .4, r * .25, r * .15); c.fill();
}
function miniFace(c, x, y, r, skin = '#f6d0b5') {
  c.fillStyle = '#2b2020'; c.beginPath(); c.arc(x, y - 2, r + 2, Math.PI * .95, Math.PI * 2.05); c.fill();
  c.fillStyle = skin; circ(c, x, y + 2, r); c.fill();
  c.fillStyle = '#2b2020'; c.beginPath(); c.arc(x, y - 2, r + 1, Math.PI * 1.05, Math.PI * 1.95); c.fill();
}
function sparkle(c, x, y, s, col = '#fff') { c.fillStyle = col; c.beginPath(); c.moveTo(x, y - s); c.quadraticCurveTo(x, y, x + s, y); c.quadraticCurveTo(x, y, x, y + s); c.quadraticCurveTo(x, y, x - s, y); c.quadraticCurveTo(x, y, x, y - s); c.fill(); }
function arrowUD(c, x, y, up, col) {
  c.fillStyle = col; c.beginPath();
  if (up) { c.moveTo(x, y - 22); c.lineTo(x + 14, y - 6); c.lineTo(x + 5, y - 6); c.lineTo(x + 5, y + 18); c.lineTo(x - 5, y + 18); c.lineTo(x - 5, y - 6); c.lineTo(x - 14, y - 6); }
  else { c.moveTo(x, y + 22); c.lineTo(x + 14, y + 6); c.lineTo(x + 5, y + 6); c.lineTo(x + 5, y - 18); c.lineTo(x - 5, y - 18); c.lineTo(x - 5, y + 6); c.lineTo(x - 14, y + 6); }
  c.closePath(); c.fill();
}
Object.assign(ICONS, {
  ball(c) { shadow(c, 34); soccerBall(c, 60, 62, 40); },
  kick(c) {
    c.strokeStyle = 'rgba(120,150,180,.6)'; c.lineWidth = 3; c.lineCap = 'round'; for (const [y, l] of [[44, 18], [58, 24], [72, 16]]) { c.beginPath(); c.moveTo(70, y); c.lineTo(70 + l, y); c.stroke(); } c.lineCap = 'butt';
    c.fillStyle = '#2f3a55'; c.save(); c.translate(20, 6); c.rotate(-.5); rr(c, -9, 0, 20, 56, 8); c.fill(); c.restore();
    c.fillStyle = '#f4f6f8'; c.save(); c.translate(42, 54); c.rotate(-.5); rr(c, -9, 0, 18, 16, 3); c.fill(); c.fillStyle = '#e5484d'; c.fillRect(-9, 2, 18, 4); c.restore();
    c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(38, 74); c.quadraticCurveTo(40, 92, 58, 92); c.lineTo(70, 90); c.quadraticCurveTo(74, 82, 66, 78); c.lineTo(52, 72); c.closePath(); c.fill();
    c.fillStyle = '#fff'; for (let i = 0; i < 3; i++) c.fillRect(46 + i * 6, 80, 2, 6);
    soccerBall(c, 92, 84, 15);
  },
  throw(c) {
    c.strokeStyle = 'rgba(63,142,224,.6)'; c.lineWidth = 3; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(40, 70); c.quadraticCurveTo(70, 6, 100, 30); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#f6d0b5'; c.save(); c.translate(26, 100); c.rotate(-.9); rr(c, -9, -56, 18, 60, 9); c.fill(); c.restore();
    c.fillStyle = '#2bb35a'; c.save(); c.translate(26, 100); c.rotate(-.9); rr(c, -11, -14, 22, 24, 6); c.fill(); c.restore();
    c.fillStyle = '#f6d0b5'; circ(c, 46, 64, 11); c.fill();
    c.fillStyle = '#ff9f43'; circ(c, 100, 30, 13); c.fill(); c.strokeStyle = '#c96a1a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(87, 30); c.lineTo(113, 30); c.moveTo(100, 17); c.lineTo(100, 43); c.stroke();
  },
  run(c) {
    shadow(c, 30, 102);
    c.strokeStyle = 'rgba(120,150,180,.6)'; c.lineWidth = 4; c.lineCap = 'round'; for (const [y, l] of [[46, 22], [62, 30], [78, 18]]) { c.beginPath(); c.moveTo(8, y); c.lineTo(8 + l, y); c.stroke(); } c.lineCap = 'butt';
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(40, 56); c.quadraticCurveTo(46, 40, 60, 42); c.lineTo(74, 52); c.quadraticCurveTo(100, 58, 108, 70); c.quadraticCurveTo(110, 84, 96, 86); c.lineTo(42, 86); c.quadraticCurveTo(34, 76, 40, 56); c.fill();
    c.fillStyle = '#f4f6f8'; c.fillRect(38, 84, 72, 10); c.fillStyle = '#d0d6de'; c.fillRect(38, 92, 72, 3);
    c.strokeStyle = '#fff'; c.lineWidth = 2.5; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(58 + i * 7, 50 + i * 2); c.lineTo(66 + i * 7, 56 + i * 2); c.stroke(); }
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(48, 64); c.lineTo(78, 64); c.lineTo(72, 76); c.lineTo(44, 76); c.closePath(); c.fill();
  },
  win(c) {
    shadow(c, 30);
    c.fillStyle = '#8a5a3a'; rr(c, 36, 88, 48, 16, 3); c.fill(); c.fillStyle = '#6b4a2e'; c.fillRect(36, 100, 48, 4);
    c.fillStyle = '#e8b83a'; c.fillRect(52, 70, 16, 18); rr(c, 44, 82, 32, 8, 3); c.fill();
    c.strokeStyle = '#e8b83a'; c.lineWidth = 6; c.beginPath(); c.arc(30, 36, 12, Math.PI * .5, Math.PI * 1.5); c.stroke(); c.beginPath(); c.arc(90, 36, 12, -Math.PI * .5, Math.PI * .5); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(28, 18); c.lineTo(92, 18); c.quadraticCurveTo(92, 72, 60, 74); c.quadraticCurveTo(28, 72, 28, 18); c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(38, 24, 6, 34);
    star(c, 60, 42, 11, 5, '#fff4b0');
    for (const [x, y] of [[14, 70], [106, 64], [100, 12]]) sparkle(c, x, y, 7, '#ffd24a');
  },
  lose(c) {
    c.fillStyle = '#3a3f4b'; rr(c, 10, 20, 100, 58, 8); c.fill(); c.fillStyle = '#2b2f38'; rr(c, 16, 26, 88, 46, 5); c.fill();
    c.fillStyle = '#ffd24a'; c.font = 'bold 32px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1 : 3', 60, 50);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(18, 30); c.lineTo(30, 30); c.lineTo(24, 38); c.closePath(); c.fill();
    c.fillStyle = '#5d6068'; c.fillRect(34, 78, 6, 26); c.fillRect(80, 78, 6, 26);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(48, 104); c.quadraticCurveTo(60, 92, 72, 104); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#5bb5f0'; c.beginPath(); c.moveTo(96, 86); c.quadraticCurveTo(104, 100, 96, 104); c.quadraticCurveTo(88, 100, 96, 86); c.fill();
  },
  cheer(c) {
    const pom = (x, y, col) => { for (let i = 0; i < 18; i++) { const a = i * TAU / 18; c.fillStyle = i % 2 ? col : shade(col, .25); ell(c, x + Math.cos(a) * 12, y + Math.sin(a) * 12, 9, 6); c.fill(); } c.fillStyle = col; circ(c, x, y, 12); c.fill(); };
    pom(28, 40, '#e5484d'); pom(92, 40, '#3f8ee0');
    c.fillStyle = '#8a5a3a'; c.fillRect(26, 50, 5, 20); c.fillRect(90, 50, 5, 20);
    c.save(); c.translate(60, 84); c.rotate(-.2);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-26, -8); c.lineTo(18, -22); c.lineTo(18, 22); c.lineTo(-26, 8); c.closePath(); c.fill();
    c.fillStyle = '#f2b33d'; ell(c, 18, 0, 6, 22); c.fill(); c.fillStyle = '#e5484d'; rr(c, -34, -8, 10, 16, 3); c.fill();
    c.restore();
    c.strokeStyle = '#ff7ab0'; c.lineWidth = 3; c.lineCap = 'round'; for (const a of [-.5, 0, .5]) { c.beginPath(); c.moveTo(88 + Math.cos(a) * 10, 80 + Math.sin(a) * 10); c.lineTo(88 + Math.cos(a) * 22, 80 + Math.sin(a) * 22); c.stroke(); } c.lineCap = 'butt';
  },
  basketball(c) {
    c.fillStyle = '#e9eef3'; rr(c, 58, 8, 56, 40, 4); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 2.5; c.strokeRect(74, 20, 24, 18);
    c.strokeStyle = '#ff7a1a'; c.lineWidth = 3; ell(c, 86, 50, 16, 4); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 1.4; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(72 + i * 7, 52); c.lineTo(78 + i * 4, 70); c.stroke(); } c.beginPath(); c.moveTo(74, 60); c.lineTo(98, 60); c.stroke();
    shadow(c, 26, 108);
    c.fillStyle = '#ff8c2a'; circ(c, 42, 74, 30); c.fill();
    c.strokeStyle = '#5b2e10'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(12, 74); c.lineTo(72, 74); c.moveTo(42, 44); c.lineTo(42, 104); c.stroke();
    c.beginPath(); c.arc(16, 74, 22, -Math.PI * .45, Math.PI * .45); c.stroke(); c.beginPath(); c.arc(68, 74, 22, Math.PI * .55, Math.PI * 1.45); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.3)'; ell(c, 30, 60, 8, 5); c.fill();
  },
  baseball(c) {
    c.save(); c.translate(70, 54); c.rotate(.75);
    c.fillStyle = '#c98a3f'; c.beginPath(); c.moveTo(-5, 44); c.lineTo(5, 44); c.lineTo(9, -42); c.quadraticCurveTo(0, -52, -9, -42); c.closePath(); c.fill();
    c.fillStyle = '#e0a860'; c.fillRect(-2, -40, 3, 70); c.fillStyle = '#3a2a20'; rr(c, -6, 30, 12, 16, 3); c.fill(); ell(c, 0, 48, 8, 3); c.fill();
    c.restore();
    shadow(c, 22, 108);
    c.fillStyle = '#fff'; circ(c, 40, 80, 24); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 2; c.stroke();
    c.strokeStyle = '#e5484d'; c.lineWidth = 2; c.beginPath(); c.arc(18, 80, 16, -Math.PI * .4, Math.PI * .4); c.stroke(); c.beginPath(); c.arc(62, 80, 16, Math.PI * .6, Math.PI * 1.4); c.stroke();
    c.lineWidth = 1.4; for (let i = -2; i <= 2; i++) { const y = 80 + i * 6; c.beginPath(); c.moveTo(30, y - 2); c.lineTo(34, y + 1); c.moveTo(50, y - 2); c.lineTo(46, y + 1); c.stroke(); }
  },
  throat(c) {
    c.fillStyle = '#f6d0b5'; c.beginPath(); c.moveTo(44, 70); c.lineTo(44, 112); c.lineTo(76, 112); c.lineTo(76, 70); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(14, 120); c.quadraticCurveTo(22, 100, 44, 98); c.lineTo(76, 98); c.quadraticCurveTo(98, 100, 106, 120); c.closePath(); c.fill();
    c.fillStyle = '#f6d0b5'; circ(c, 60, 44, 32); c.fill();
    c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 38, 34, Math.PI * 1.02, Math.PI * 1.98); c.fill();
    c.fillStyle = '#3a2a20'; circ(c, 48, 46, 3.4); c.fill(); circ(c, 72, 46, 3.4); c.fill();
    c.strokeStyle = '#3a2a20'; c.lineWidth = 2.5; c.beginPath(); c.arc(60, 66, 7, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.fillStyle = 'rgba(229,72,77,.35)'; circ(c, 60, 86, 14); c.fill(); c.fillStyle = 'rgba(229,72,77,.7)'; circ(c, 60, 86, 7); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 2.5; c.lineCap = 'round'; for (const a of [-2.6, -.5, .5, 2.6]) { c.beginPath(); c.moveTo(60 + Math.cos(a) * 18, 86 + Math.sin(a) * 10); c.lineTo(60 + Math.cos(a) * 26, 86 + Math.sin(a) * 14); c.stroke(); } c.lineCap = 'butt';
  },
  cough(c) {
    c.fillStyle = '#f6d0b5'; circ(c, 46, 60, 34); c.fill();
    c.fillStyle = '#2b2020'; c.beginPath(); c.arc(46, 54, 36, Math.PI * 1.02, Math.PI * 1.98); c.fill();
    c.strokeStyle = '#3a2a20'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 58); c.lineTo(40, 62); c.moveTo(52, 62); c.lineTo(62, 58); c.stroke();
    c.fillStyle = 'rgba(255,110,130,.35)'; ell(c, 28, 72, 7, 4); c.fill(); ell(c, 66, 72, 7, 4); c.fill();
    c.fillStyle = '#efc2a3'; rr(c, 40, 72, 26, 16, 8); c.fill(); c.strokeStyle = '#d9a989'; c.lineWidth = 1.4; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(46 + i * 6, 74); c.lineTo(46 + i * 6, 84); c.stroke(); }
    c.fillStyle = '#cfe3f2'; for (const [x, y, r] of [[86, 70, 8], [100, 60, 6], [106, 78, 5], [94, 86, 4]]) { circ(c, x, y, r); c.fill(); }
    c.strokeStyle = '#9fbfd6'; c.lineWidth = 2.5; for (const [y, l] of [[54, 12], [94, 10]]) { c.beginPath(); c.moveTo(80, y); c.lineTo(80 + l, y + (y < 70 ? -6 : 6)); c.stroke(); } c.lineCap = 'butt';
  },
  runnynose(c) {
    c.fillStyle = '#f6d0b5'; circ(c, 56, 58, 36); c.fill();
    c.fillStyle = '#2b2020'; c.beginPath(); c.arc(56, 52, 38, Math.PI * 1.02, Math.PI * 1.98); c.fill();
    c.fillStyle = '#3a2a20'; circ(c, 42, 54, 3.6); c.fill(); circ(c, 70, 54, 3.6); c.fill();
    c.fillStyle = '#ff9a9a'; ell(c, 56, 66, 8, 6); c.fill(); c.fillStyle = 'rgba(255,110,130,.4)'; ell(c, 32, 70, 7, 4); c.fill(); ell(c, 80, 70, 7, 4); c.fill();
    c.fillStyle = '#7fd3ff'; c.beginPath(); c.moveTo(52, 70); c.quadraticCurveTo(48, 86, 52, 92); c.quadraticCurveTo(58, 92, 56, 70); c.fill();
    c.strokeStyle = '#3a2a20'; c.lineWidth = 2.5; c.beginPath(); c.arc(64, 84, 6, Math.PI * 1.2, Math.PI * 1.8); c.stroke();
    c.fillStyle = '#fff'; c.save(); c.translate(98, 88); c.rotate(.2); rr(c, -14, -12, 28, 24, 4); c.fill(); c.strokeStyle = '#c9d2dc'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(-6, -12); c.quadraticCurveTo(0, -26, 8, -14); c.closePath(); c.fill(); c.restore();
  },
  pill(c) {
    shadow(c, 44);
    c.save(); c.translate(50, 56); c.rotate(-.6);
    c.fillStyle = '#e5484d'; rr(c, -34, -14, 34, 28, 14); c.fill(); c.fillStyle = '#f4f6f8'; rr(c, 0, -14, 34, 28, 14); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(-4, -14, 8, 28); c.fillStyle = '#f4f6f8'; c.fillRect(0, -14, 4, 28);
    c.fillStyle = 'rgba(255,255,255,.5)'; rr(c, -28, -9, 20, 5, 2.5); c.fill();
    c.restore();
    for (const [x, y, col] of [[88, 88, '#ffd24a'], [64, 96, '#fff'], [100, 62, '#9fd3f0']]) { c.fillStyle = shade(col, -.15); circ(c, x, y + 2, 11); c.fill(); c.fillStyle = col; circ(c, x, y, 11); c.fill(); c.strokeStyle = shade(col, -.25); c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x + 7, y); c.stroke(); }
  },
  hurt(c) {
    c.fillStyle = '#2f3a55'; rr(c, 30, 0, 40, 46, 6); c.fill();
    c.fillStyle = '#f6d0b5'; c.beginPath(); c.moveTo(34, 44); c.lineTo(68, 44); c.quadraticCurveTo(74, 60, 70, 76); c.lineTo(72, 106); c.lineTo(40, 106); c.lineTo(36, 76); c.quadraticCurveTo(30, 60, 34, 44); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 34, 104, 46, 12, 5); c.fill();
    c.fillStyle = '#e5484d'; ell(c, 52, 62, 10, 7); c.fill(); c.fillStyle = '#ff8a8a'; ell(c, 50, 60, 6, 3.5); c.fill();
    c.strokeStyle = '#c9302f'; c.lineWidth = 1.2; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(48 + i * 2, 58); c.lineTo(46 + i * 2, 66); c.stroke(); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 3.5; c.lineCap = 'round'; for (const [x1, y1, x2, y2] of [[80, 50, 94, 42], [82, 62, 98, 62], [80, 74, 94, 82]]) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); } c.lineCap = 'butt';
    star(c, 98, 24, 10, 4.5, '#ffd24a');
  },
  bandage(c) {
    shadow(c, 40);
    c.save(); c.translate(60, 60); c.rotate(-.7);
    c.fillStyle = 'rgba(0,0,0,.08)'; rr(c, -46, -12, 96, 30, 15); c.fill();
    c.fillStyle = '#f2c79a'; rr(c, -48, -16, 96, 32, 16); c.fill();
    c.fillStyle = '#f8ddc0'; rr(c, -16, -12, 32, 24, 4); c.fill();
    c.fillStyle = '#e8b888'; for (const x of [-36, -26, 26, 36]) for (const y of [-6, 6]) { circ(c, x, y, 2); c.fill(); }
    c.restore();
    c.save(); c.translate(60, 60); c.rotate(.7); c.fillStyle = '#f2c79a'; rr(c, -48, -16, 96, 32, 16); c.fill(); c.fillStyle = '#f8ddc0'; rr(c, -16, -12, 32, 24, 4); c.fill();
    c.fillStyle = '#e8b888'; for (const x of [-36, -26, 26, 36]) for (const y of [-6, 6]) { circ(c, x, y, 2); c.fill(); }
    c.restore();
  },
  ointment(c) {
    shadow(c, 44);
    c.save(); c.translate(56, 60); c.rotate(-.35);
    c.fillStyle = '#e9eef3'; c.beginPath(); c.moveTo(-44, -16); c.lineTo(20, -20); c.lineTo(20, 20); c.lineTo(-44, 16); c.lineTo(-48, 20); c.lineTo(-48, -20); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.fillRect(-26, -15, 34, 30); c.fillStyle = '#fff'; c.fillRect(-13, -9, 8, 18); c.fillRect(-18, -4, 18, 8);
    c.fillStyle = '#c9d2dc'; c.fillRect(20, -10, 8, 20); c.fillStyle = '#e5484d'; rr(c, 28, -12, 16, 24, 4); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-42, -12, 60, 4);
    c.restore();
    c.fillStyle = '#fff'; c.strokeStyle = '#c9d2dc'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(96, 40); c.quadraticCurveTo(112, 44, 108, 32); c.quadraticCurveTo(104, 22, 98, 30); c.quadraticCurveTo(90, 32, 96, 40); c.fill(); c.stroke();
  },
  broom(c) {
    shadow(c, 46);
    c.save(); c.translate(48, 60); c.rotate(-.35);
    c.fillStyle = '#8a5a3a'; rr(c, -4, -56, 8, 70, 3); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(-7, 10, 14, 6);
    c.fillStyle = '#d9b46a'; c.beginPath(); c.moveTo(-7, 16); c.lineTo(7, 16); c.lineTo(22, 50); c.quadraticCurveTo(0, 56, -22, 50); c.closePath(); c.fill();
    c.strokeStyle = '#b8924a'; c.lineWidth = 1.4; for (let i = -6; i <= 6; i += 2) { c.beginPath(); c.moveTo(i * .9, 18); c.lineTo(i * 3.3, 50); c.stroke(); }
    c.restore();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(70, 104); c.lineTo(112, 104); c.lineTo(108, 82); c.lineTo(74, 82); c.closePath(); c.fill(); c.fillStyle = '#2f6db0'; c.fillRect(86, 70, 10, 14);
    c.fillStyle = '#a8a39a'; for (const [x, y] of [[80, 98], [90, 100], [98, 96], [60, 100]]) { circ(c, x, y, 2.4); c.fill(); }
  },
  laundry(c) {
    shadow(c, 42);
    c.fillStyle = '#e9eef3'; rr(c, 20, 14, 80, 90, 8); c.fill(); c.fillStyle = '#d0d8e2'; c.fillRect(20, 30, 80, 3);
    c.fillStyle = '#9aa7b5'; circ(c, 34, 22, 3); c.fill(); circ(c, 44, 22, 3); c.fill(); c.fillStyle = '#2bb35a'; rr(c, 72, 18, 20, 8, 3); c.fill();
    c.fillStyle = '#9aa7b5'; circ(c, 60, 66, 30); c.fill(); c.fillStyle = '#5fb3e0'; circ(c, 60, 66, 23); c.fill();
    c.save(); circ(c, 60, 66, 23); c.clip();
    c.fillStyle = '#ff7a8a'; c.beginPath(); c.moveTo(38, 70); c.quadraticCurveTo(52, 56, 66, 72); c.lineTo(66, 90); c.lineTo(38, 90); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; ell(c, 72, 78, 12, 8); c.fill();
    c.fillStyle = 'rgba(255,255,255,.75)'; for (const [x, y, r] of [[50, 54, 5], [64, 50, 4], [74, 60, 6], [56, 62, 3]]) { circ(c, x, y, r); c.fill(); }
    c.restore();
    c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, 50, 54, 8, 4); c.fill();
    for (const [x, y, r] of [[100, 12, 6], [110, 26, 4], [14, 20, 4]]) { c.strokeStyle = '#8fc8ea'; c.lineWidth = 2; circ(c, x, y, r); c.stroke(); }
  },
  dishes(c) {
    c.fillStyle = '#b8c0ca'; c.fillRect(70, 6, 8, 20); rr(c, 60, 6, 34, 8, 4); c.fill();
    c.fillStyle = 'rgba(127,211,255,.7)'; c.fillRect(71, 26, 6, 26);
    shadow(c, 46, 104);
    c.fillStyle = '#e9eef3'; ell(c, 56, 80, 46, 18); c.fill(); c.fillStyle = '#fff'; ell(c, 56, 78, 36, 13); c.fill(); c.strokeStyle = '#7fb2dd'; c.lineWidth = 2; ell(c, 56, 78, 42, 16); c.stroke();
    c.fillStyle = '#ffd24a'; c.save(); c.translate(80, 64); c.rotate(-.3); rr(c, -16, -9, 32, 18, 4); c.fill(); c.fillStyle = '#2bb35a'; c.fillRect(-16, -9, 32, 6); c.restore();
    c.fillStyle = 'rgba(255,255,255,.95)'; c.strokeStyle = '#a8d4f0'; c.lineWidth = 1.5; for (const [x, y, r] of [[38, 66, 7], [50, 58, 5], [96, 50, 6], [104, 62, 4], [28, 74, 4]]) { circ(c, x, y, r); c.fill(); c.stroke(); }
    sparkle(c, 24, 40, 7, '#7fd3ff');
  },
  trash(c) {
    shadow(c, 36);
    c.fillStyle = '#4a5160'; c.beginPath(); c.moveTo(28, 40); c.lineTo(92, 40); c.lineTo(86, 104); c.lineTo(34, 104); c.closePath(); c.fill();
    c.strokeStyle = '#5d6576'; c.lineWidth = 4; for (const x of [46, 60, 74]) { c.beginPath(); c.moveTo(x, 50); c.lineTo(x - (x - 60) * .1, 96); c.stroke(); }
    c.fillStyle = '#5d6576'; rr(c, 22, 30, 76, 12, 4); c.fill(); rr(c, 50, 22, 20, 10, 4); c.fill();
    c.fillStyle = '#f4f6f8'; c.save(); c.translate(36, 24); c.rotate(-.4); c.beginPath(); c.moveTo(-8, 4); c.lineTo(4, -8); c.lineTo(10, 0); c.lineTo(0, 10); c.closePath(); c.fill(); c.restore();
    c.fillStyle = '#ffd24a'; c.save(); c.translate(84, 22); c.rotate(.5); ell(c, 0, 0, 10, 4); c.fill(); c.restore();
  },
  recycle(c) {
    shadow(c, 50);
    for (const [x, col] of [[22, '#3f8ee0'], [60, '#2bb35a'], [98, '#ffb21a']]) {
      c.fillStyle = col; c.beginPath(); c.moveTo(x - 16, 56); c.lineTo(x + 16, 56); c.lineTo(x + 13, 104); c.lineTo(x - 13, 104); c.closePath(); c.fill();
      c.fillStyle = shade(col, -.2); rr(c, x - 18, 48, 36, 10, 3); c.fill();
    }
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(16, 70); c.lineTo(28, 70); c.lineTo(28, 90); c.lineTo(16, 90); c.closePath(); c.fill(); c.fillStyle = '#9fd3f0'; c.fillRect(18, 74, 8, 12);
    c.fillStyle = '#fff'; rr(c, 54, 66, 12, 26, 4); c.fill(); c.fillRect(57, 62, 6, 6);
    c.fillStyle = '#fff'; c.fillRect(90, 70, 16, 18); c.fillStyle = '#c98a3f'; c.fillRect(90, 70, 16, 4);
    c.strokeStyle = '#2bb35a'; c.lineWidth = 5; c.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * TAU / 3; c.beginPath(); c.arc(60, 24, 16, a + .25, a + 1.75); c.stroke(); const e = a + 1.85; c.fillStyle = '#2bb35a'; c.beginPath(); c.moveTo(60 + Math.cos(e) * 22, 24 + Math.sin(e) * 22); c.lineTo(60 + Math.cos(e) * 10, 24 + Math.sin(e) * 10); c.lineTo(60 + Math.cos(e - .45) * 16, 24 + Math.sin(e - .45) * 16); c.closePath(); c.fill(); }
    c.lineCap = 'butt';
  },
  tidy(c) {
    shadow(c, 48);
    c.fillStyle = '#c99a5f'; rr(c, 10, 18, 100, 88, 5); c.fill(); c.fillStyle = '#e8c07a'; c.fillRect(16, 24, 88, 36); c.fillRect(16, 64, 88, 36);
    c.fillStyle = '#b8874c'; c.fillRect(10, 58, 100, 6);
    const cols = ['#e5484d', '#3f8ee0', '#ffd24a', '#2bb35a', '#b38cf0', '#ff9f43'];
    for (let i = 0; i < 6; i++) { c.fillStyle = cols[i]; c.fillRect(20 + i * 9, 28, 8, 30); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(20 + i * 9, 34, 8, 2); }
    for (let i = 0; i < 3; i++) { c.fillStyle = ['#ff9ac1', '#9fd3f0', '#fff4c4'][i]; rr(c, 76, 50 - i * 8, 24, 8, 2); c.fill(); }
    for (let i = 0; i < 3; i++) { c.fillStyle = ['#f4f6f8', '#d9b46a', '#9aa7b5'][i]; rr(c, 22 + i * 28, 72, 24, 26, 3); c.fill(); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(30 + i * 28, 82, 8, 3); }
    sparkle(c, 104, 14, 8, '#ffd24a');
  },
  sparkle(c) {
    c.fillStyle = '#cfe9f7'; rr(c, 14, 14, 76, 92, 6); c.fill(); c.strokeStyle = '#8a5a3a'; c.lineWidth = 5; rr(c, 14, 14, 76, 92, 6); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(24, 50); c.lineTo(50, 24); c.lineTo(62, 24); c.lineTo(24, 62); c.closePath(); c.fill(); c.beginPath(); c.moveTo(40, 96); c.lineTo(80, 56); c.lineTo(80, 64); c.lineTo(48, 96); c.closePath(); c.fill();
    sparkle(c, 96, 30, 14, '#ffd24a'); sparkle(c, 106, 70, 9, '#ffd24a'); sparkle(c, 66, 44, 8, '#fff');
  },
  dirty(c) {
    c.fillStyle = '#f2ede2'; rr(c, 10, 30, 100, 76, 8); c.fill();
    const blob = (x, y, s, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10, rr2 = s * (i % 2 ? .7 : 1.05); c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2 * .8); } c.closePath(); c.fill(); };
    blob(40, 62, 18, '#8a6a4a'); blob(78, 82, 14, '#6b5040'); blob(84, 50, 9, '#a8875e'); blob(30, 92, 7, '#7a5a3a');
    for (const [x, y] of [[28, 18], [64, 12], [96, 22]]) { c.fillStyle = '#2b2f38'; ell(c, x, y, 4.5, 3.5); c.fill(); c.fillStyle = 'rgba(200,220,240,.85)'; ell(c, x - 4, y - 4, 4, 2.6); c.fill(); ell(c, x + 4, y - 4, 4, 2.6); c.fill(); }
    c.strokeStyle = 'rgba(60,60,60,.5)'; c.lineWidth = 1.4; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(28, 18); c.quadraticCurveTo(46, 30, 64, 12); c.quadraticCurveTo(80, 0, 96, 22); c.stroke(); c.setLineDash([]);
  },
  sky(c) {
    const g = c.createLinearGradient(0, 8, 0, 112); g.addColorStop(0, '#3f8ee0'); g.addColorStop(1, '#b8e2f8');
    c.fillStyle = g; rr(c, 8, 8, 104, 104, 20); c.fill();
    c.fillStyle = 'rgba(255,220,100,.35)'; circ(c, 84, 36, 22); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 84, 36, 14); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.lineCap = 'round'; for (const [x, y] of [[24, 70], [40, 86], [56, 72]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y - 6, x + 12, y); c.quadraticCurveTo(x + 18, y - 6, x + 24, y); c.stroke(); } c.lineCap = 'butt';
  },
  clouds(c) {
    c.fillStyle = '#d8eefa'; rr(c, 8, 8, 104, 104, 20); c.fill();
    const cloud = (x, y, s, col) => { c.fillStyle = col; circ(c, x, y, 12 * s); c.fill(); circ(c, x + 14 * s, y - 8 * s, 15 * s); c.fill(); circ(c, x + 30 * s, y - 2 * s, 12 * s); c.fill(); rr(c, x - 10 * s, y - 2 * s, 50 * s, 14 * s, 7 * s); c.fill(); };
    cloud(56, 46, 1.1, '#fff'); cloud(18, 84, .9, '#f4f8fb'); cloud(70, 92, .6, '#fff');
    c.fillStyle = 'rgba(160,190,215,.4)'; rr(c, 46, 54, 54, 6, 3); c.fill();
  },
  stars(c) {
    c.fillStyle = '#1f2a55'; rr(c, 8, 8, 104, 104, 20); c.fill();
    star(c, 60, 52, 22, 9, '#ffe680'); star(c, 28, 30, 10, 4, '#fff4b0'); star(c, 94, 28, 8, 3.5, '#fff4b0'); star(c, 90, 86, 11, 4.5, '#ffe680'); star(c, 30, 88, 7, 3, '#fff');
    c.fillStyle = '#fff'; for (const [x, y] of [[48, 20], [74, 96], [104, 56], [18, 60], [56, 86]]) { circ(c, x, y, 1.6); c.fill(); }
  },
  stone(c) {
    shadow(c, 48);
    for (const [x, y, rx, ry, col] of [[44, 74, 34, 28, '#4a4e57'], [84, 84, 24, 20, '#5d6068'], [30, 96, 16, 10, '#3a3f4b']]) {
      c.fillStyle = col; c.beginPath(); for (let i = 0; i < 9; i++) { const a = i * TAU / 9, k = .86 + ((i * 37) % 5) * .05; c.lineTo(x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k); } c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.14)'; ell(c, x - rx * .3, y - ry * .4, rx * .4, ry * .25); c.fill();
      c.fillStyle = 'rgba(20,20,25,.5)'; for (let i = 0; i < 6; i++) { circ(c, x + Math.cos(i * 2.1) * rx * .55, y + Math.sin(i * 2.7) * ry * .5, 2 + (i % 3)); c.fill(); }
    }
  },
  horse(c) { c.save(); c.translate(52, 100); c.scale(1.9, 1.9); ART.horse(c, 0, false); c.restore(); },
  tall(c) {
    c.fillStyle = '#d8eefa'; rr(c, 8, 8, 104, 104, 20); c.fill();
    c.fillStyle = '#6f9a6a'; c.beginPath(); c.moveTo(10, 108); c.lineTo(52, 20); c.lineTo(94, 108); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(52, 20); c.lineTo(62, 40); c.lineTo(56, 38); c.lineTo(50, 44); c.lineTo(44, 38); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.moveTo(52, 20); c.lineTo(94, 108); c.lineTo(66, 108); c.closePath(); c.fill();
    arrowUD(c, 98, 52, true, '#2bb35a');
  },
  low(c) {
    c.fillStyle = '#d8eefa'; rr(c, 8, 8, 104, 104, 20); c.fill();
    c.fillStyle = '#7fb069'; c.beginPath(); c.moveTo(10, 108); c.quadraticCurveTo(50, 70, 90, 108); c.closePath(); c.fill();
    c.fillStyle = '#9cc56f'; c.beginPath(); c.moveTo(30, 108); c.quadraticCurveTo(70, 84, 112, 108); c.closePath(); c.fill();
    arrowUD(c, 90, 46, false, '#e5484d');
  },
  quiet(c) {
    c.fillStyle = '#f6d0b5'; circ(c, 60, 62, 40); c.fill();
    c.fillStyle = '#2b2020'; c.beginPath(); c.arc(60, 56, 42, Math.PI * 1.02, Math.PI * 1.98); c.fill();
    c.strokeStyle = '#3a2a20'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(44, 60, 6, Math.PI * .1, Math.PI * .9); c.stroke(); c.beginPath(); c.arc(76, 60, 6, Math.PI * .1, Math.PI * .9); c.stroke();
    c.beginPath(); c.moveTo(52, 86); c.lineTo(68, 86); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = 'rgba(255,110,130,.3)'; ell(c, 34, 76, 7, 4); c.fill(); ell(c, 86, 76, 7, 4); c.fill();
    c.fillStyle = '#e0ad8c'; rr(c, 48, 98, 26, 20, 8); c.fill(); c.strokeStyle = '#b8805e'; c.lineWidth = 2; c.stroke(); c.fillStyle = '#efc2a3'; rr(c, 55, 70, 11, 36, 5.5); c.fill(); c.stroke(); c.fillStyle = '#fff2ea'; rr(c, 57, 72, 7, 6, 3); c.fill();
    c.fillStyle = '#9aa7b5'; c.font = 'bold 18px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.fillText('…', 98, 30);
  }
});

// ───── đồ vật trên đảo (gốc toạ độ = chân giữa) ─────
const _treeBase3 = ART.tree;
ART.tree = function (c, kind, seed) {
  if (kind === 'gyul') {
    const r = rng(seed);
    c.fillStyle = 'rgba(40,50,30,.2)'; ell(c, 2, 2, 34, 9); c.fill();
    c.fillStyle = '#6b4a3a'; c.fillRect(-3, -22, 6, 22);
    for (let i = 0; i < 9; i++) { const a = r() * TAU, d = r() * 18; circ(c, Math.cos(a) * d * 1.3, -52 + Math.sin(a) * d * .8, 17 + r() * 6); fillWith(c, ['#2f6b3a', '#3a7d44', '#4a8f50'][i % 3]); }
    for (let i = 0; i < 12; i++) { const x = (r() - .5) * 56, y = -52 + (r() - .5) * 40; c.fillStyle = '#ff9a1f'; circ(c, x, y, 4.2); c.fill(); c.fillStyle = '#ffc36b'; circ(c, x - 1.2, y - 1.2, 1.4); c.fill(); }
    return;
  }
  if (kind === 'palm') {
    c.fillStyle = 'rgba(40,50,30,.2)'; ell(c, 4, 2, 26, 7); c.fill();
    c.fillStyle = '#9a7a5a'; c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-2, -60, 4, -118); c.lineTo(10, -118); c.quadraticCurveTo(6, -60, 6, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(90,60,40,.4)'; c.lineWidth = 1.4; for (let y = -10; y > -112; y -= 9) { c.beginPath(); c.moveTo(-4 + (-y) * .06, y); c.lineTo(7 + (-y) * .03, y - 2); c.stroke(); }
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .55; c.strokeStyle = i % 2 ? '#3a8a4a' : '#4fa65a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(7, -118); c.quadraticCurveTo(7 + Math.cos(a) * 30, -118 + Math.sin(a) * 30 - 6, 7 + Math.cos(a) * 46, -118 + Math.sin(a) * 26 + 18); c.stroke(); }
    c.lineCap = 'butt';
    return;
  }
  return _treeBase3(c, kind, seed);
};
Object.assign(ART, {
  choga(c, o) {
    const w = o.w || 220, wh = 56;
    c.fillStyle = 'rgba(40,40,30,.2)'; ell(c, 6, 4, w / 2 + 18, 12); c.fill();
    // tường đá đen
    c.fillStyle = '#3d4049'; rr(c, -w / 2, -wh, w, wh, 6); c.fill();
    const r = rng(w); for (let row = 0; row < 4; row++) for (let x = -w / 2 + 6 + (row % 2) * 9; x < w / 2 - 8; x += 18) { ell(c, x + 4, -8 - row * 13, 8.5, 6); fillWith(c, ['#4a4e57', '#555a64', '#3a3d45'][Math.floor(r() * 3)]); c.fillStyle = 'rgba(20,20,25,.45)'; circ(c, x + 2 + r() * 4, -9 - row * 13, 1.4); c.fill(); }
    // cửa gỗ, cửa sổ
    c.fillStyle = '#8a5a3a'; rr(c, -18, -46, 36, 46, 3); c.fill(); c.fillStyle = '#6b4a2e'; c.fillRect(-1, -46, 2, 46);
    c.fillStyle = '#f2e6c9'; for (const x of [-w / 2 + 26, w / 2 - 54]) { c.fillRect(x, -42, 28, 22); c.strokeStyle = '#8a5a3a'; c.lineWidth = 2; c.strokeRect(x, -42, 28, 22); c.beginPath(); c.moveTo(x + 14, -42); c.lineTo(x + 14, -20); c.stroke(); }
    // mái tranh tròn có lưới thừng
    c.fillStyle = '#c9a868'; c.beginPath(); c.moveTo(-w / 2 - 16, -wh + 6); c.quadraticCurveTo(-w / 2 - 10, -wh - 62, 0, -wh - 70); c.quadraticCurveTo(w / 2 + 10, -wh - 62, w / 2 + 16, -wh + 6); c.quadraticCurveTo(0, -wh + 14, -w / 2 - 16, -wh + 6); c.fill();
    c.fillStyle = '#b8955a'; c.beginPath(); c.moveTo(-w / 2 - 16, -wh + 6); c.quadraticCurveTo(0, -wh + 14, w / 2 + 16, -wh + 6); c.lineTo(w / 2 + 12, -wh - 4); c.quadraticCurveTo(0, -wh + 4, -w / 2 - 12, -wh - 4); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.moveTo(-w / 2 - 16, -wh + 6); c.quadraticCurveTo(-w / 2 - 10, -wh - 62, 0, -wh - 70); c.quadraticCurveTo(w / 2 + 10, -wh - 62, w / 2 + 16, -wh + 6); c.closePath(); c.clip();
    c.strokeStyle = 'rgba(110,80,40,.55)'; c.lineWidth = 2; for (let k = -6; k <= 6; k++) { c.beginPath(); c.moveTo(k * (w / 12), -wh + 10); c.quadraticCurveTo(k * (w / 18), -wh - 40, 0, -wh - 72); c.stroke(); }
    for (let k = 1; k <= 4; k++) { c.beginPath(); c.moveTo(-w / 2 - 16, -wh + 6 - k * 15); c.quadraticCurveTo(0, -wh - k * 15 + 8 + k * 3, w / 2 + 16, -wh + 6 - k * 15); c.stroke(); }
    c.fillStyle = 'rgba(255,240,200,.25)'; ell(c, -w * .18, -wh - 48, w * .2, 10); c.fill();
    c.restore();
    if (o.sign) koSign(c, w / 2 - 34, -wh - 8, 52, 24, '#6b4a2e', '#fff4dc', o.sign, 15);
  },
  airport(c) {
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 0, 4, 128, 12); c.fill();
    c.fillStyle = '#e9eef3'; c.fillRect(96, -150, 22, 150); c.fillStyle = '#5d7fa3'; rr(c, 88, -172, 38, 24, 5); c.fill(); c.fillStyle = '#9fd3f0'; c.fillRect(92, -166, 30, 10); c.fillStyle = '#e5484d'; c.fillRect(105, -184, 4, 12);
    c.fillStyle = '#f4f6f8'; rr(c, -122, -92, 222, 92, 6); c.fill();
    c.fillStyle = '#7fb2dd'; c.beginPath(); c.moveTo(-126, -92); c.quadraticCurveTo(-10, -128, 104, -92); c.closePath(); c.fill();
    c.fillStyle = '#9fd3f0'; c.fillRect(-112, -80, 202, 40); c.strokeStyle = '#e9eef3'; c.lineWidth = 3; for (let x = -112; x < 90; x += 22) { c.beginPath(); c.moveTo(x, -80); c.lineTo(x, -40); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(-100, -80); c.lineTo(-80, -80); c.lineTo(-104, -40); c.lineTo(-112, -40); c.closePath(); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-34, -34, 48, 34); c.fillStyle = '#9fd3f0'; c.fillRect(-30, -30, 19, 30); c.fillRect(-7, -30, 19, 30);
    koSign(c, -10, -108, 70, 24, '#2f5d9e', '#fff', '공항', 17);
    c.save(); c.translate(-80, -128); c.rotate(-.18); c.fillStyle = '#fff'; rr(c, -24, -4, 48, 8, 4); c.fill(); c.beginPath(); c.moveTo(-6, 0); c.lineTo(4, -14); c.lineTo(10, -14); c.lineTo(6, 0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-6, 0); c.lineTo(4, 14); c.lineTo(10, 14); c.lineTo(6, 0); c.closePath(); c.fill(); c.fillStyle = '#3f8ee0'; c.fillRect(-22, -6, 6, 8); c.restore();
  },
  batdam(c, o) {
    const len = o.len, r = rng(len * 3 + 7);
    c.fillStyle = 'rgba(30,30,30,.2)'; c.fillRect(-len / 2, -2, len, 5);
    for (let row = 0; row < 3; row++) for (let x = -len / 2 + 6 + (row % 2) * 7; x < len / 2 - 4; x += 13 + r() * 4) {
      const s = 7 + r() * 3; c.beginPath(); for (let i = 0; i < 7; i++) { const a = i * TAU / 7, k = .8 + r() * .3; c.lineTo(x + Math.cos(a) * s * k, -7 - row * 10 + Math.sin(a) * s * .72 * k); } c.closePath();
      fillWith(c, ['#3a3d45', '#464a54', '#2f3239'][Math.floor(r() * 3)]); c.fillStyle = 'rgba(255,255,255,.1)'; ell(c, x - 2, -10 - row * 10, 3, 1.6); c.fill();
    }
  },
  hareubang(c) {
    c.fillStyle = 'rgba(30,30,30,.22)'; ell(c, 0, 3, 24, 6); c.fill();
    c.fillStyle = '#5d6068'; rr(c, -22, -12, 44, 14, 4); c.fill();
    c.fillStyle = '#6b6f78'; c.beginPath(); c.moveTo(-18, -12); c.quadraticCurveTo(-22, -46, -16, -56); c.lineTo(16, -56); c.quadraticCurveTo(22, -46, 18, -12); c.closePath(); c.fill();
    c.fillStyle = '#5d6068'; rr(c, -16, -84, 32, 30, 10); c.fill();
    c.fillStyle = '#545861'; ell(c, 0, -84, 16, 5); c.fill(); rr(c, -12, -98, 24, 16, 6); c.fill(); ell(c, 0, -98, 12, 4); c.fill();
    c.fillStyle = '#4a4e57'; ell(c, -7, -72, 5, 5.5); c.fill(); ell(c, 7, -72, 5, 5.5); c.fill(); c.fillStyle = '#7d828c'; ell(c, -7, -72, 2.5, 3); c.fill(); ell(c, 7, -72, 2.5, 3); c.fill();
    c.fillStyle = '#7d828c'; ell(c, 0, -64, 4.5, 6); c.fill(); c.strokeStyle = '#4a4e57'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-6, -58); c.quadraticCurveTo(0, -55, 6, -58); c.stroke();
    c.fillStyle = '#7d828c'; rr(c, -16, -44, 14, 7, 3.5); c.fill(); rr(c, 2, -34, 14, 7, 3.5); c.fill();
    c.fillStyle = 'rgba(20,20,25,.45)'; for (const [x, y] of [[-10, -30], [8, -48], [-4, -22], [12, -20], [-12, -66], [10, -80]]) { circ(c, x, y, 1.4); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, -12, -80, 6, 20, 3); c.fill();
  },
  jeongnang(c) {
    c.fillStyle = 'rgba(30,30,30,.18)'; ell(c, 0, 3, 50, 6); c.fill();
    for (const x of [-42, 42]) { c.fillStyle = '#4a4e57'; rr(c, x - 7, -62, 14, 62, 4); c.fill(); c.fillStyle = '#2b2f38'; for (const y of [-50, -36, -22]) { circ(c, x, y, 2.6); c.fill(); } }
    c.fillStyle = '#9a7a52'; for (const y of [-50, -36, -22]) { rr(c, -44, y - 2.5, 88, 5, 2.5); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.18)'; for (const y of [-50, -36, -22]) c.fillRect(-40, y - 2, 80, 1.4);
  },
  olleSign(c) {
    c.fillStyle = 'rgba(30,30,30,.18)'; ell(c, 0, 2, 14, 4); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(-3, -76, 6, 76);
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(3, -72); c.lineTo(22, -70 + Math.sin(1) * 2); c.lineTo(20, -64); c.lineTo(3, -66); c.closePath(); c.fill();
    c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(3, -64); c.lineTo(20, -60); c.lineTo(18, -54); c.lineTo(3, -58); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.save(); c.translate(0, -40); c.beginPath(); c.moveTo(-14, -6); c.lineTo(8, -6); c.lineTo(16, 0); c.lineTo(8, 6); c.lineTo(-14, 6); c.closePath(); c.fill(); c.restore();
    c.fillStyle = '#ff7a1a'; c.save(); c.translate(0, -26); c.beginPath(); c.moveTo(14, -5); c.lineTo(-8, -5); c.lineTo(-16, 0); c.lineTo(-8, 5); c.lineTo(14, 5); c.closePath(); c.fill(); c.restore();
  },
  laundryLine(c) {
    c.fillStyle = 'rgba(30,30,30,.16)'; ell(c, 0, 2, 62, 6); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(-64, -78, 5, 78); c.fillRect(59, -78, 5, 78);
    c.strokeStyle = '#5b3a24'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-62, -74); c.quadraticCurveTo(0, -64, 62, -74); c.stroke();
    // áo, khăn, quần
    c.fillStyle = '#ff9ac1'; c.beginPath(); c.moveTo(-50, -70); c.lineTo(-30, -69); c.lineTo(-24, -62); c.lineTo(-30, -58); c.lineTo(-30, -38); c.lineTo(-50, -38); c.lineTo(-50, -58); c.lineTo(-56, -62); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-18, -67, 22, 34); c.fillStyle = '#3f8ee0'; c.fillRect(-18, -40, 22, 4);
    c.fillStyle = '#5d7fa3'; c.beginPath(); c.moveTo(12, -67); c.lineTo(34, -68); c.lineTo(34, -36); c.lineTo(26, -36); c.lineTo(23, -52); c.lineTo(20, -36); c.lineTo(12, -36); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; c.fillRect(42, -70, 8, 14); c.fillRect(42, -58, 12, 5); c.fillStyle = '#2bb35a'; c.fillRect(54, -72, 6, 12);
    c.fillStyle = '#c98a3f'; for (const x of [-46, -34, -14, 0, 16, 30, 46]) c.fillRect(x, -72, 2.4, 5);
  },
  hoop(c) {
    c.fillStyle = 'rgba(30,30,30,.18)'; ell(c, 0, 2, 20, 5); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-3, -132, 6, 132); c.fillRect(-3, -132, 22, 5);
    c.fillStyle = '#f4f6f8'; rr(c, 12, -150, 46, 32, 3); c.fill(); c.strokeStyle = '#e5484d'; c.lineWidth = 2; c.strokeRect(26, -142, 18, 14);
    c.strokeStyle = '#ff7a1a'; c.lineWidth = 2.5; ell(c, 35, -116, 11, 3); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(25 + i * 5, -115); c.lineTo(28 + i * 3.5, -100); c.stroke(); }
  },
  tewak(c, x, y, t) {
    const b = Math.sin(t * 1.8) * 2;
    c.save(); c.translate(x, y + b);
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; ell(c, 0, 8, 20 + Math.sin(t * 1.8) * 2, 4); c.stroke();
    c.fillStyle = '#ff7a1a'; c.beginPath(); c.arc(0, 0, 13, Math.PI, 0); c.quadraticCurveTo(13, 8, 0, 8); c.quadraticCurveTo(-13, 8, -13, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, -5, -6, 4, 2.4); c.fill();
    c.strokeStyle = 'rgba(60,40,30,.5)'; c.lineWidth = .9; for (const k of [-7, 0, 7]) { c.beginPath(); c.moveTo(k, -12 + Math.abs(k) * .4); c.lineTo(k * 1.2, 7); c.stroke(); }
    c.fillStyle = '#2b2f38'; rr(c, -9, 6, 18, 6, 2); c.fill();
    c.restore();
  },
  turbine(c, x, y, t) {
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x - 1.6, y - 130); c.lineTo(x + 1.6, y - 130); c.lineTo(x + 4, y); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x + 1, y - 128, 3, 128);
    c.fillStyle = '#e9eef3'; rr(c, x - 6, y - 136, 12, 8, 3); c.fill();
    const a0 = t * 1.1 + x;
    for (let i = 0; i < 3; i++) { const a = a0 + i * TAU / 3; c.save(); c.translate(x, y - 132); c.rotate(a); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-2.4, 0); c.quadraticCurveTo(-3.6, -26, 0, -52); c.quadraticCurveTo(3, -26, 2.4, 0); c.closePath(); c.fill(); c.fillStyle = 'rgba(150,170,190,.35)'; c.fillRect(0, -50, 1.6, 48); c.restore(); }
    c.fillStyle = '#c9d2dc'; circ(c, x, y - 132, 3); c.fill();
  },
  horse(c, t, moving) {
    const step = moving ? Math.sin(t * 10) : 0, nod = moving ? Math.sin(t * 10) * 1.2 : Math.sin(t * 1.5) * 1.6;
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 1, 20, 4.5); c.fill();
    const body = '#9a5a30', dark = '#6b3a1e';
    c.fillStyle = dark; for (const [x, s] of [[-12, step], [-7, -step], [9, -step], [14, step]]) rr(c, x - 2 + s * 1.5, -16, 4, 16, 1.5), c.fill();
    c.fillStyle = '#2b2020'; for (const [x, s] of [[-12, step], [-7, -step], [9, -step], [14, step]]) c.fillRect(x - 2 + s * 1.5, -2.5, 4, 2.5);
    c.fillStyle = body; ell(c, 0, -20, 18, 9); c.fill();
    c.fillStyle = 'rgba(255,255,255,.14)'; ell(c, -2, -25, 12, 3); c.fill();
    c.strokeStyle = '#3a2418'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-17, -22); c.quadraticCurveTo(-24, -18 + step, -22, -8); c.stroke(); c.lineCap = 'butt';
    c.save(); c.translate(14, -24 + nod * .3); c.rotate(-.9 + nod * .03);
    c.fillStyle = body; rr(c, -4, -18, 10, 20, 5); c.fill();
    c.restore();
    c.save(); c.translate(22, -38 + nod * .6);
    c.fillStyle = body; c.beginPath(); c.ellipse(2, 0, 10, 6, .45, 0, TAU); c.fill();
    c.fillStyle = '#c98a5f'; ell(c, 9, 4, 4.4, 3.4); c.fill(); c.fillStyle = '#3a2418'; circ(c, 10, 3.4, .9); c.fill();
    c.fillStyle = '#2b2020'; circ(c, 1, -2, 1.6); c.fill(); c.fillStyle = '#fff'; circ(c, 1.5, -2.6, .6); c.fill();
    c.fillStyle = dark; c.beginPath(); c.moveTo(-6, -4); c.lineTo(-4, -12); c.lineTo(-1, -5); c.closePath(); c.fill();
    c.restore();
    c.fillStyle = '#3a2418'; for (let i = 0; i < 4; i++) { ell(c, 12 + i * 2.6, -40 + i * 4 + nod * .4, 3, 4); c.fill(); }
  }
});
