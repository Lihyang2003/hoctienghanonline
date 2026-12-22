// Hình vẽ bằng code: nhân vật chibi, biểu tượng từ vựng, nhà cửa và cây cối của làng
const TAU = Math.PI * 2;
const KFONT = '"Jua","Noto Sans KR",sans-serif';

function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); }
function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); }
function fillWith(c, col) { c.fillStyle = col; c.fill(); }
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
}

// ───────── Nhân vật ─────────
const LOOK = {
  mai: { skin: '#f8d5bd', hair: '#2b2128', style: 'long', top: '#ff7a8a', bot: '#3f6fb5', dress: true, pack: '#f2b33d', clip: '#ffd34d' },
  nam: { skin: '#f3cbb0', hair: '#231c1c', style: 'short', top: '#3f8ee0', bot: '#2e3a4f', pack: '#e0533d' },
  kim: { skin: '#f1cdb3', hair: '#d6d1cc', style: 'bun', top: '#f7a8c0', bot: '#3c4f8f', hanbok: true },
  minjun: { skin: '#f6d0b5', hair: '#1f1a1d', style: 'short', top: '#2c5e8f', bot: '#3a3f4b', glasses: true, pack: '#6b7f99' },
  jiwoo: { skin: '#f9d8c2', hair: '#3a2420', style: 'pig', top: '#ffd24a', bot: '#e5484d', dress: true, kid: true },
  ajumma: { skin: '#f0c9ad', hair: '#4a2f2a', style: 'curly', top: '#8bc4a0', bot: '#6a5a8a', apron: '#fffaf2' },
  ijang: { skin: '#eec5a8', hair: '#c4bfb9', style: 'short', top: '#efe6d6', bot: '#4a4038', mustache: true, vest: '#7a5236' },
  grandpa: { skin: '#efc8ab', hair: '#d2cdc8', style: 'bald', top: '#6f8f7a', bot: '#4a4a52', glasses: true },
  grandma: { skin: '#f1cdb3', hair: '#d6d1cc', style: 'bun', top: '#c98bb9', bot: '#4d4d6b', dress: true },
  dad: { skin: '#f0c8ab', hair: '#1f1a1d', style: 'short', top: '#e9eef5', tie: '#2f5d9e', bot: '#38404d' },
  mom: { skin: '#f8d3bc', hair: '#2a1d1d', style: 'bob', top: '#f08c6a', bot: '#5a4a70', dress: true },
  bro: { skin: '#f3cbb0', hair: '#241b1b', style: 'spiky', top: '#4cb08c', bot: '#2f3a4f' },
  sis: { skin: '#f8d5bd', hair: '#2e1f1f', style: 'pony', top: '#b38cf0', bot: '#3a4f7a', dress: true },
  kid: { skin: '#f9d8c2', hair: '#2b2020', style: 'short', top: '#ff9f43', bot: '#3e6db5', kid: true },
  student: { skin: '#f6d0b5', hair: '#1f1a1d', style: 'short', top: '#2c3e66', tie: '#d9483b', bot: '#3a3f4b', pack: '#e0533d' },
  teacher: { skin: '#f8d3bc', hair: '#3a2420', style: 'bob', top: '#7a5ea8', bot: '#3c3f55', glasses: true, book: true },
  office: { skin: '#f0c8ab', hair: '#1f1a1d', style: 'short', top: '#3d4656', tie: '#d9483b', bot: '#2f3540', shirt: true },
  doctor: { skin: '#f3cbb0', hair: '#2b2020', style: 'short', top: '#ffffff', bot: '#5d7fa3', steth: true }
};

function hairBack(c, L, hy, back) {
  c.fillStyle = L.hair;
  const s = L.style;
  if (s === 'long') { rr(c, -15, hy - 6, 30, 30, 9); c.fill(); }
  else if (s === 'bob') { rr(c, -15.5, hy - 6, 31, 20, 8); c.fill(); }
  else if (s === 'pig' && !back) { circ(c, -15, hy + 4, 5.5); c.fill(); circ(c, 15, hy + 4, 5.5); c.fill(); }
  else if (s === 'pony' && back) { ell(c, 0, hy + 12, 5, 10); c.fill(); }
}

function hairFront(c, L, hy, back, side) {
  const s = L.style, col = L.hair;
  c.fillStyle = col;
  if (back) {
    if (s === 'bald') { c.beginPath(); c.arc(0, hy + 2, 14, 0.1, Math.PI - 0.1); c.fill(); return; }
    circ(c, 0, hy, 14.8); c.fill();
    if (s === 'bun') { circ(c, 0, hy - 15, 6); c.fill(); }
    if (s === 'pig') { circ(c, -15, hy + 4, 5.5); c.fill(); circ(c, 15, hy + 4, 5.5); c.fill(); }
    if (s === 'curly') for (let a = 0; a < 10; a++) { circ(c, Math.cos(a / 10 * TAU) * 13, hy + Math.sin(a / 10 * TAU) * 13, 5); c.fill(); }
    return;
  }
  if (s === 'bald') {
    ell(c, -12.5, hy + 1, 3.6, 6); c.fill(); ell(c, 12.5, hy + 1, 3.6, 6); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, -4, hy - 9, 4, 2); c.fill();
    return;
  }
  if (s === 'curly') {
    for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; circ(c, Math.cos(a) * 13, hy - 1 + Math.sin(a) * 12, 5.4); c.fill(); }
    ell(c, -13, hy + 4, 4, 6); c.fill(); ell(c, 13, hy + 4, 4, 6); c.fill();
    return;
  }
  c.beginPath(); c.arc(0, hy + 1, 15, Math.PI * 1.0, Math.PI * 2.0); c.fill();
  const fr = side ? [-9, -4, 1] : [-9, -4.5, 0, 4.5, 9];
  for (const x of fr) { circ(c, x, hy - 4.5, 4.6); c.fill(); }
  if (side) { ell(c, -11, hy + 1, 5, 9); c.fill(); }
  else { ell(c, -12.5, hy + 1, 3.2, 7); c.fill(); ell(c, 12.5, hy + 1, 3.2, 7); c.fill(); }
  if (s === 'bun') { circ(c, 0, hy - 15, 6); c.fill(); c.fillStyle = '#c0392b'; rr(c, -6, hy - 13, 12, 2.4, 1); c.fill(); }
  if (s === 'spiky') { c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(i * 5 - 4, hy - 11); c.lineTo(i * 5 + 1, hy - 19 + Math.abs(i)); c.lineTo(i * 5 + 5, hy - 11); } c.fill(); }
  if (s === 'pony') { c.fillStyle = shade(col, .1); ell(c, 13, hy + 8, 4, 8); c.fill(); }
  if (s === 'pig') { c.fillStyle = '#ff6b8b'; circ(c, -12, hy - 2, 2); c.fill(); circ(c, 12, hy - 2, 2); c.fill(); }
  if (L.clip) { c.fillStyle = L.clip; rr(c, 4, hy - 9, 7, 3, 1.5); c.fill(); }
}

function face(c, L, hy, side) {
  const eye = (x) => {
    c.fillStyle = '#2b2128'; ell(c, x, hy + 2.5, 1.9, 2.5); c.fill();
    c.fillStyle = '#fff'; circ(c, x + .6, hy + 1.6, .7); c.fill();
  };
  if (side) { eye(6); c.fillStyle = 'rgba(255,130,150,.45)'; ell(c, 8, hy + 7, 2.6, 1.5); c.fill(); }
  else {
    eye(-4.8); eye(4.8);
    c.fillStyle = 'rgba(255,130,150,.45)'; ell(c, -8.5, hy + 7, 2.6, 1.5); c.fill(); ell(c, 8.5, hy + 7, 2.6, 1.5); c.fill();
    c.strokeStyle = '#7a3b3b'; c.lineWidth = 1; c.beginPath(); c.arc(0, hy + 6.5, 2, .25, Math.PI - .25); c.stroke();
  }
  if (L.glasses) {
    c.strokeStyle = '#3a3a3a'; c.lineWidth = .9;
    const xs = side ? [6] : [-4.8, 4.8];
    for (const x of xs) { circ(c, x, hy + 2.5, 3.6); c.stroke(); }
    if (!side) { c.beginPath(); c.moveTo(-1.2, hy + 2.3); c.lineTo(1.2, hy + 2.3); c.stroke(); }
  }
  if (L.mustache) { c.fillStyle = L.hair; ell(c, side ? 5 : 0, hy + 5.4, 4, 1.4); c.fill(); }
}

function drawChibi(c, L, dir = 'down', t = 0, walk = false) {
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  c.save();
  if (dir === 'left') c.scale(-1, 1);
  if (L.kid) c.scale(.84, .84);
  const ph = t * 10;
  const bob = walk ? Math.abs(Math.sin(ph)) * 1.6 : Math.sin(t * 2.2) * .5;
  const sw = walk ? Math.sin(ph) : 0;
  const hy = -38 - bob, by = -bob;
  c.fillStyle = 'rgba(50,35,30,.22)'; ell(c, 0, 0, 12, 4); c.fill();
  // chân
  if (!L.hanbok) {
    const lc = L.dress ? L.skin : L.bot, shoe = '#3b3340';
    if (side) {
      c.fillStyle = lc; rr(c, -4 + sw * 3, -11, 5, 10, 2); c.fill(); rr(c, -1 - sw * 3, -11, 5, 10, 2); c.fill();
      c.fillStyle = shoe; rr(c, -4 + sw * 3, -3, 7, 3, 1.5); c.fill(); rr(c, -1 - sw * 3, -3, 7, 3, 1.5); c.fill();
    } else {
      const l1 = Math.max(0, sw) * 2, l2 = Math.max(0, -sw) * 2;
      c.fillStyle = lc; rr(c, -6.5, -11 - l1, 5, 10, 2); c.fill(); rr(c, 1.5, -11 - l2, 5, 10, 2); c.fill();
      c.fillStyle = shoe; rr(c, -7, -3 - l1, 6, 3, 1.5); c.fill(); rr(c, 1, -3 - l2, 6, 3, 1.5); c.fill();
    }
  }
  if (!back) hairBack(c, L, hy, false);
  // ba lô phía sau (nhìn nghiêng)
  if (L.pack && side) { c.fillStyle = L.pack; rr(c, -13, by - 26, 7, 14, 3); c.fill(); }
  // thân
  if (L.hanbok) {
    c.fillStyle = L.bot; c.beginPath(); c.moveTo(-8, by - 20); c.lineTo(8, by - 20); c.lineTo(13, -1); c.quadraticCurveTo(0, 2, -13, -1); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(-2, by - 19, 2, 17);
    c.fillStyle = L.top; rr(c, -9.5, by - 28, 19, 10, 4); c.fill();
    if (!back) {
      c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-4, by - 28); c.lineTo(1, by - 22); c.lineTo(4, by - 28); c.stroke();
      c.fillStyle = '#d9483b'; c.beginPath(); c.moveTo(1, by - 22); c.lineTo(-2, by - 14); c.lineTo(1.5, by - 15); c.lineTo(4, by - 13); c.closePath(); c.fill();
    }
  } else {
    if (L.dress) { c.fillStyle = L.bot; c.beginPath(); c.moveTo(-8, by - 17); c.lineTo(8, by - 17); c.lineTo(11, by - 8); c.quadraticCurveTo(0, by - 6, -11, by - 8); c.closePath(); c.fill(); }
    else { c.fillStyle = L.bot; rr(c, -8, by - 17, 16, 8, 2); c.fill(); }
    c.fillStyle = L.top; rr(c, -9, by - 28, 18, 13, 5); c.fill();
    if (!back) {
      if (L.shirt) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-3, by - 28); c.lineTo(3, by - 28); c.lineTo(0, by - 21); c.fill(); }
      if (L.tie) { c.fillStyle = L.tie; c.beginPath(); c.moveTo(-1.3, by - 27); c.lineTo(1.3, by - 27); c.lineTo(1.8, by - 18); c.lineTo(0, by - 16.5); c.lineTo(-1.8, by - 18); c.fill(); }
      if (L.vest) { c.fillStyle = L.vest; rr(c, -9, by - 27, 6, 12, 3); c.fill(); rr(c, 3, by - 27, 6, 12, 3); c.fill(); }
      if (L.apron) { c.fillStyle = L.apron; rr(c, -6.5, by - 22, 13, 14, 3); c.fill(); c.fillStyle = '#f3b8c4'; rr(c, -3, by - 17, 6, 4, 1.5); c.fill(); }
      if (L.steth) { c.strokeStyle = '#3a4250'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(-4, by - 27); c.quadraticCurveTo(-5, by - 19, 0, by - 18); c.quadraticCurveTo(5, by - 19, 4, by - 27); c.stroke(); c.fillStyle = '#9aa7b5'; circ(c, 0, by - 18, 1.8); c.fill(); }
      if (L.pack) { c.strokeStyle = shade(L.pack, -.25); c.lineWidth = 2; c.beginPath(); c.moveTo(-5, by - 27); c.lineTo(-5, by - 17); c.moveTo(5, by - 27); c.lineTo(5, by - 17); c.stroke(); }
    }
  }
  if (L.pack && back) { c.fillStyle = L.pack; rr(c, -8, by - 28, 16, 15, 4); c.fill(); c.fillStyle = shade(L.pack, -.2); rr(c, -6, by - 20, 12, 5, 2); c.fill(); }
  // tay
  const armY = by - 26;
  c.fillStyle = L.hanbok ? L.top : L.top;
  if (side) { rr(c, -2 - sw * 2.5, armY, 5, 11, 2.5); c.fill(); c.fillStyle = L.skin; circ(c, .5 - sw * 2.5, armY + 11, 2.3); c.fill(); }
  else {
    const a1 = sw * 1.8;
    rr(c, -12.5, armY + a1, 5, 11, 2.5); c.fill(); rr(c, 7.5, armY - a1, 5, 11, 2.5); c.fill();
    c.fillStyle = L.skin; circ(c, -10, armY + 11 + a1, 2.3); c.fill(); circ(c, 10, armY + 11 - a1, 2.3); c.fill();
    if (L.book && !back) { c.fillStyle = '#d9483b'; rr(c, 6, armY + 5, 8, 10, 1); c.fill(); c.fillStyle = '#fff'; c.fillRect(7, armY + 6, 1.2, 8); }
  }
  // đầu
  c.fillStyle = L.skin;
  if (!back && !side) { circ(c, -13.2, hy + 3, 2.6); c.fill(); circ(c, 13.2, hy + 3, 2.6); c.fill(); }
  circ(c, 0, hy, 13.5); c.fill();
  hairFront(c, L, hy, back, side);
  if (!back) face(c, L, hy, side);
  c.restore();
}

// Vẽ chân dung lớn ra canvas riêng
function portraitCanvas(look, w, h, scale, dir = 'down') {
  const cv = document.createElement('canvas');
  const d = Math.min(2, window.devicePixelRatio || 1);
  cv.width = w * d; cv.height = h * d;
  const c = cv.getContext('2d');
  c.scale(d, d); c.translate(w / 2, h - 6); c.scale(scale, scale);
  drawChibi(c, look, dir, .3, false);
  return cv;
}

// ───────── Biểu tượng từ vựng (120×120) ─────────
const ICON_CACHE = {};
function iconURL(id) {
  if (ICON_CACHE[id]) return ICON_CACHE[id];
  const cv = document.createElement('canvas'); cv.width = cv.height = 240;
  const c = cv.getContext('2d'); c.scale(2, 2);
  const [kind, name] = id.split(':');
  if (kind === 'p') {
    if (name === 'family') {
      const fam = [['grandpa', -38, 1], ['grandma', -13, 1], ['dad', 13, 1], ['mom', 38, 1]];
      c.translate(60, 112);
      for (const [k, x] of fam) { c.save(); c.translate(x, -8); c.scale(.92, .92); drawChibi(c, LOOK[k], 'down', .3); c.restore(); }
      c.save(); c.translate(-24, 0); c.scale(.8, .8); drawChibi(c, LOOK.bro, 'down', .3); c.restore();
      c.save(); c.translate(24, 0); c.scale(.8, .8); drawChibi(c, LOOK.kid, 'down', .3); c.restore();
    } else { const sc = LOOK[name].iconS || 2.05; c.translate(60, 117); c.scale(sc, sc); drawChibi(c, LOOK[name], 'down', .3); }
  } else ICONS[name](c);
  return (ICON_CACHE[id] = cv.toDataURL());
}

const ICONS = {
  vn(c) { c.fillStyle = '#da251d'; rr(c, 12, 28, 96, 64, 6); c.fill(); star(c, 60, 61, 18, 7.5, '#ffdd00'); },
  kr(c) {
    c.fillStyle = '#fff'; rr(c, 12, 28, 96, 64, 6); c.fill(); c.strokeStyle = '#d8d8d8'; c.lineWidth = 1.5; c.stroke();
    const cx = 60, cy = 60, r = 16;
    c.save(); c.translate(cx, cy); c.rotate(Math.atan2(64, 96));
    c.fillStyle = '#cd2e3a'; c.beginPath(); c.arc(0, 0, r, Math.PI, 0); c.fill();
    c.fillStyle = '#0047a0'; c.beginPath(); c.arc(0, 0, r, 0, Math.PI); c.fill();
    c.fillStyle = '#cd2e3a'; circ(c, -r / 2, 0, r / 2); c.fill();
    c.fillStyle = '#0047a0'; circ(c, r / 2, 0, r / 2); c.fill();
    c.restore();
    const tri = (x, y, ang, pat) => {
      c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = '#111';
      pat.forEach((p, i) => { const yy = -6 + i * 5; if (p) c.fillRect(-7, yy, 14, 3.2); else { c.fillRect(-7, yy, 6, 3.2); c.fillRect(1, yy, 6, 3.2); } });
      c.restore();
    };
    const a = Math.atan2(64, 96);
    tri(30, 40, -a + Math.PI / 2, [1, 1, 1]); tri(90, 80, -a + Math.PI / 2, [0, 0, 0]);
    tri(90, 40, a + Math.PI / 2, [0, 1, 0]); tri(30, 80, a + Math.PI / 2, [1, 0, 1]);
  },
  house(c) {
    c.fillStyle = '#efe7d6'; rr(c, 26, 58, 68, 40, 3); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(26, 58, 68, 5); c.fillRect(26, 94, 68, 4);
    c.fillStyle = '#c9a77a'; rr(c, 52, 70, 16, 28, 2); c.fill();
    c.fillStyle = '#4b5663'; c.beginPath(); c.moveTo(14, 62); c.quadraticCurveTo(60, 52, 106, 62); c.lineTo(88, 34); c.lineTo(32, 34); c.closePath(); c.fill();
    c.strokeStyle = '#2f363f'; c.lineWidth = 4; c.beginPath(); c.moveTo(28, 34); c.lineTo(92, 34); c.stroke();
  },
  room(c) {
    c.fillStyle = '#f6efe2'; c.fillRect(14, 18, 92, 58); c.fillStyle = '#d9b98c'; c.beginPath(); c.moveTo(14, 76); c.lineTo(106, 76); c.lineTo(114, 104); c.lineTo(6, 104); c.fill();
    ICONS._win(c, 66, 28, 28, 24);
    c.fillStyle = '#8ab6e8'; rr(c, 18, 66, 44, 22, 4); c.fill(); c.fillStyle = '#fff'; rr(c, 18, 62, 14, 10, 3); c.fill();
  },
  _win(c, x, y, w, h) { c.fillStyle = '#bfe3f7'; c.fillRect(x, y, w, h); c.strokeStyle = '#8a5a3a'; c.lineWidth = 3; c.strokeRect(x, y, w, h); c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke(); },
  living(c) {
    c.fillStyle = '#e07b5a'; rr(c, 16, 52, 88, 32, 10); c.fill(); c.fillStyle = '#f29c7e'; rr(c, 24, 44, 72, 26, 8); c.fill();
    c.fillStyle = '#c4613f'; rr(c, 10, 56, 16, 30, 6); c.fill(); rr(c, 94, 56, 16, 30, 6); c.fill();
    c.fillStyle = '#6b4a3a'; c.fillRect(22, 84, 5, 10); c.fillRect(93, 84, 5, 10);
    c.fillStyle = '#ffd24a'; rr(c, 34, 50, 18, 14, 4); c.fill();
  },
  kitchen(c) {
    c.fillStyle = '#d9dde3'; rr(c, 14, 60, 92, 40, 4); c.fill(); c.fillStyle = '#b6bcc6'; c.fillRect(14, 60, 92, 6);
    c.fillStyle = '#9aa2ad'; rr(c, 22, 72, 34, 22, 3); c.fill(); rr(c, 64, 72, 34, 22, 3); c.fill();
    c.fillStyle = '#d9483b'; rr(c, 30, 38, 36, 22, 6); c.fill(); c.fillRect(24, 42, 48, 4); c.fillStyle = '#b13a2f'; rr(c, 42, 32, 12, 6, 3); c.fill();
    c.strokeStyle = 'rgba(160,170,180,.8)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(42, 28); c.quadraticCurveTo(38, 20, 44, 14); c.moveTo(54, 28); c.quadraticCurveTo(50, 20, 56, 12); c.stroke();
  },
  toilet(c) {
    c.fillStyle = '#e9eef3'; rr(c, 34, 16, 40, 30, 5); c.fill(); c.strokeStyle = '#b8c3cf'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#fff'; ell(c, 58, 64, 30, 14); c.fill(); c.stroke();
    c.fillStyle = '#cfe6f5'; ell(c, 58, 64, 20, 8); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(36, 68); c.quadraticCurveTo(40, 100, 50, 102); c.lineTo(66, 102); c.quadraticCurveTo(76, 100, 80, 68); c.fill(); c.stroke();
  },
  bed(c) {
    c.fillStyle = '#8a5a3a'; rr(c, 10, 40, 12, 58, 3); c.fill(); c.fillRect(100, 66, 8, 32);
    c.fillStyle = '#fff'; rr(c, 20, 60, 86, 18, 4); c.fill();
    c.fillStyle = '#ffd1dc'; rr(c, 24, 50, 22, 14, 6); c.fill();
    c.fillStyle = '#7cb7e8'; rr(c, 44, 56, 64, 26, 6); c.fill(); c.fillStyle = '#5d9fd8'; c.fillRect(44, 70, 64, 4);
    c.fillStyle = '#6b4a2e'; c.fillRect(16, 80, 92, 8);
  },
  desk(c) {
    c.fillStyle = '#b07a4f'; rr(c, 10, 54, 100, 10, 3); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(16, 64, 8, 36); c.fillRect(96, 64, 8, 36); rr(c, 64, 64, 32, 26, 2); c.fill();
    c.fillStyle = '#d9b98c'; c.fillRect(70, 72, 20, 3);
    c.fillStyle = '#2f5d9e'; rr(c, 24, 44, 28, 10, 2); c.fill(); c.fillStyle = '#d9483b'; rr(c, 28, 36, 24, 8, 2); c.fill();
    c.strokeStyle = '#3a3f4b'; c.lineWidth = 3; c.beginPath(); c.moveTo(84, 54); c.lineTo(84, 30); c.lineTo(72, 22); c.stroke();
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(64, 26); c.lineTo(78, 16); c.lineTo(82, 30); c.fill();
  },
  chair(c) {
    c.fillStyle = '#b07a4f'; rr(c, 36, 14, 48, 40, 6); c.fill(); c.fillStyle = '#c98f5f'; rr(c, 42, 20, 36, 26, 4); c.fill();
    c.fillStyle = '#8a5a3a'; rr(c, 30, 56, 60, 12, 4); c.fill(); c.fillRect(36, 68, 7, 36); c.fillRect(77, 68, 7, 36);
  },
  window(c) {
    c.fillStyle = '#bfe3f7'; rr(c, 22, 18, 76, 72, 4); c.fill();
    c.fillStyle = '#fff'; ell(c, 46, 40, 14, 6); c.fill(); ell(c, 56, 37, 10, 6); c.fill();
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 6; rr(c, 22, 18, 76, 72, 4); c.stroke();
    c.lineWidth = 4; c.beginPath(); c.moveTo(60, 18); c.lineTo(60, 90); c.moveTo(22, 54); c.lineTo(98, 54); c.stroke();
    c.fillStyle = '#ff9aa8'; c.beginPath(); c.moveTo(16, 14); c.lineTo(34, 14); c.quadraticCurveTo(26, 60, 18, 98); c.lineTo(16, 98); c.fill();
    c.beginPath(); c.moveTo(104, 14); c.lineTo(86, 14); c.quadraticCurveTo(94, 60, 102, 98); c.lineTo(104, 98); c.fill();
    c.fillStyle = '#8a5a3a'; rr(c, 12, 94, 96, 8, 3); c.fill();
  },
  photo(c) {
    c.fillStyle = '#c98f5f'; rr(c, 18, 18, 84, 84, 6); c.fill(); c.fillStyle = '#ffeef2'; c.fillRect(26, 26, 68, 68);
    c.save(); c.beginPath(); c.rect(26, 26, 68, 68); c.clip();
    c.translate(60, 100); for (const [k, x] of [['dad', -16], ['mom', 16]]) { c.save(); c.translate(x, 0); c.scale(1.05, 1.05); drawChibi(c, LOOK[k], 'down', .3); c.restore(); }
    c.restore();
  }
};
function star(c, x, y, R, r, col) {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r : R; c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
  c.closePath(); c.fillStyle = col; c.fill();
}

// Ảnh gia đình Jiwoo và căn phòng (hiện trong lời thoại)
function picCanvas(kind) {
  const w = 300, h = 190, d = Math.min(2, window.devicePixelRatio || 1);
  const cv = document.createElement('canvas'); cv.width = w * d; cv.height = h * d;
  const c = cv.getContext('2d'); c.scale(d, d);
  if (kind === 'family') {
    c.fillStyle = '#b07a4f'; rr(c, 0, 0, w, h, 12); c.fill();
    const g = c.createLinearGradient(0, 10, 0, h - 10); g.addColorStop(0, '#ffe2ea'); g.addColorStop(1, '#fff6ea');
    c.fillStyle = g; rr(c, 10, 10, w - 20, h - 20, 6); c.fill();
    c.save(); c.beginPath(); rr(c, 10, 10, w - 20, h - 20, 6); c.clip();
    c.fillStyle = '#ffc4d4'; for (let i = 0; i < 18; i++) { circ(c, 20 + i * 16, 22 + (i % 3) * 6, 7); c.fill(); }
    const back = [['grandpa', 60], ['grandma', 115], ['dad', 185], ['mom', 240]];
    for (const [k, x] of back) { c.save(); c.translate(x, 132); c.scale(1.55, 1.55); drawChibi(c, LOOK[k], 'down', .3); c.restore(); }
    c.save(); c.translate(115, 182); c.scale(1.45, 1.45); drawChibi(c, LOOK.bro, 'down', .3); c.restore();
    c.save(); c.translate(185, 182); c.scale(1.45, 1.45); drawChibi(c, LOOK.jiwoo, 'down', .3); c.restore();
    c.restore();
  } else {
    c.fillStyle = '#f6efe2'; c.fillRect(0, 0, w, 120); c.fillStyle = '#e8dcc6'; c.fillRect(0, 112, w, 8);
    c.fillStyle = '#d9b98c'; c.fillRect(0, 120, w, 70);
    c.strokeStyle = 'rgba(160,120,80,.25)'; c.lineWidth = 1; for (let x = -40; x < w; x += 30) { c.beginPath(); c.moveTo(x, 120); c.lineTo(x + 30, 190); c.stroke(); }
    c.save(); c.translate(118, 14); c.scale(.6, .6); ICONS.window(c); c.restore();
    c.save(); c.translate(8, 70); c.scale(1.1, 1.1); ICONS.bed(c); c.restore();
    c.save(); c.translate(170, 70); c.scale(1.05, 1.05); ICONS.desk(c); c.restore();
    c.save(); c.translate(150, 92); c.scale(.8, .8); ICONS.chair(c); c.restore();
  }
  return cv;
}

// ───────── Đồ vật trong làng (gốc toạ độ = chân giữa của vật) ─────────
const ART = {
  hanok(c, w, o = {}) {
    const wallH = o.wallH || 62, base = 16, eave = 30;
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 6, 4, w / 2 + 28, 16); c.fill();
    // nền đá
    c.fillStyle = '#b9b2a6'; rr(c, -w / 2, -base, w, base, 3); c.fill();
    c.strokeStyle = 'rgba(90,80,70,.35)'; c.lineWidth = 1;
    for (let x = -w / 2 + 14; x < w / 2; x += 22) { c.beginPath(); c.moveTo(x, -base); c.lineTo(x, 0); c.stroke(); }
    c.beginPath(); c.moveTo(-w / 2, -base / 2); c.lineTo(w / 2, -base / 2); c.stroke();
    // bậc
    c.fillStyle = '#cfc8bb'; rr(c, -22, -6, 44, 8, 2); c.fill();
    // tường
    const wy = -base - wallH, wl = -w / 2 + 12, ww = w - 24;
    c.fillStyle = '#f4efe4'; c.fillRect(wl, wy, ww, wallH);
    const cols = Math.max(3, Math.round(ww / 46));
    const step = ww / cols;
    for (let i = 0; i < cols; i++) {
      const x = wl + i * step;
      const door = i === Math.floor(cols / 2) || (o.doors && i % 2 === 1);
      if (door) {
        c.fillStyle = '#efe0c2'; c.fillRect(x + 7, wy + 8, step - 14, wallH - 8);
        c.strokeStyle = '#9a6a45'; c.lineWidth = 1.4;
        c.strokeRect(x + 7, wy + 8, step - 14, wallH - 8);
        for (let yy = wy + 16; yy < -base - 4; yy += 9) { c.beginPath(); c.moveTo(x + 7, yy); c.lineTo(x + step - 7, yy); c.stroke(); }
        for (let xx = x + 7 + (step - 14) / 3; xx < x + step - 8; xx += (step - 14) / 3) { c.beginPath(); c.moveTo(xx, wy + 8); c.lineTo(xx, -base); c.stroke(); }
      } else {
        c.fillStyle = '#e9dcc4'; c.fillRect(x + 10, wy + 14, step - 20, 22);
        c.strokeStyle = '#9a6a45'; c.lineWidth = 1.2; c.strokeRect(x + 10, wy + 14, step - 20, 22);
        c.beginPath(); c.moveTo(x + step / 2, wy + 14); c.lineTo(x + step / 2, wy + 36); c.moveTo(x + 10, wy + 25); c.lineTo(x + step - 10, wy + 25); c.stroke();
      }
    }
    c.fillStyle = '#7a4b2e';
    for (let i = 0; i <= cols; i++) c.fillRect(wl + i * step - 3.5, wy, 7, wallH);
    c.fillRect(wl - 3, wy, ww + 6, 6); c.fillRect(wl - 3, -base - 4, ww + 6, 4);
    // mái cong
    const ey = wy + 8, rh = o.roofH || 58, ex = w / 2 + eave;
    c.fillStyle = '#2f8f83'; c.beginPath(); c.moveTo(-ex + 8, ey - 6); c.quadraticCurveTo(0, ey + 8, ex - 8, ey - 6); c.lineTo(ex - 14, ey - 13); c.quadraticCurveTo(0, ey - 2, -ex + 14, ey - 13); c.fill();
    const g = c.createLinearGradient(0, ey - rh, 0, ey);
    g.addColorStop(0, '#5a6573'); g.addColorStop(1, '#3d4652');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(-ex, ey - 16); c.quadraticCurveTo(0, ey + 4, ex, ey - 16);
    c.quadraticCurveTo(ex - 18, ey - rh * .45, w / 2 - 22, ey - rh); c.lineTo(-w / 2 + 22, ey - rh);
    c.quadraticCurveTo(-ex + 18, ey - rh * .45, -ex, ey - 16); c.closePath(); c.fill();
    c.save(); c.clip();
    c.strokeStyle = 'rgba(30,35,45,.45)'; c.lineWidth = 2;
    for (let x = -ex; x < ex; x += 9) { c.beginPath(); c.moveTo(x * .78, ey - rh); c.lineTo(x, ey + 4); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(-ex, ey - rh, ex, rh);
    c.restore();
    c.strokeStyle = '#2b323b'; c.lineWidth = 3; c.beginPath(); c.moveTo(-ex, ey - 16); c.quadraticCurveTo(0, ey + 4, ex, ey - 16); c.stroke();
    // nóc
    c.fillStyle = '#2b323b'; rr(c, -w / 2 + 16, ey - rh - 7, w - 32, 10, 4); c.fill();
    c.beginPath(); c.moveTo(-w / 2 + 16, ey - rh - 7); c.quadraticCurveTo(-w / 2 + 6, ey - rh - 10, -w / 2 + 2, ey - rh - 18); c.lineTo(-w / 2 + 20, ey - rh + 2); c.fill();
    c.beginPath(); c.moveTo(w / 2 - 16, ey - rh - 7); c.quadraticCurveTo(w / 2 - 6, ey - rh - 10, w / 2 - 2, ey - rh - 18); c.lineTo(w / 2 - 20, ey - rh + 2); c.fill();
    if (o.sign) {
      const tw = 22 + o.sign.length * 19;
      c.fillStyle = '#5b3a24'; rr(c, -tw / 2 - 3, ey - 6, tw + 6, 30, 4); c.fill();
      c.fillStyle = '#7a4b2e'; rr(c, -tw / 2, ey - 3, tw, 24, 3); c.fill();
      c.fillStyle = '#ffe9b8'; c.font = `19px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.sign, 0, ey + 10);
    }
  },

  tinHouse(c, w, roof) {
    const wallH = 56;
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 6, 4, w / 2 + 18, 14); c.fill();
    c.fillStyle = '#a9a196'; c.fillRect(-w / 2, -10, w, 10);
    c.fillStyle = '#f2ead9'; c.fillRect(-w / 2 + 6, -10 - wallH, w - 12, wallH);
    c.fillStyle = '#e4d6bc'; c.fillRect(-w / 2 + 6, -24, w - 12, 14);
    c.fillStyle = '#6d8aa6'; rr(c, -16, -10 - 44, 32, 44, 2); c.fill(); c.fillStyle = '#89a7c2'; c.fillRect(-12, -50, 11, 36); c.fillRect(1, -50, 11, 36);
    const win = x => { c.fillStyle = '#bfe3f7'; c.fillRect(x, -56, 30, 22); c.strokeStyle = '#7a6a5a'; c.lineWidth = 2.5; c.strokeRect(x, -56, 30, 22); c.beginPath(); c.moveTo(x + 15, -56); c.lineTo(x + 15, -34); c.stroke(); };
    win(-w / 2 + 22); win(w / 2 - 52);
    const ry = -10 - wallH;
    c.fillStyle = roof;
    c.beginPath(); c.moveTo(-w / 2 - 16, ry + 8); c.lineTo(w / 2 + 16, ry + 8); c.lineTo(w / 2 - 14, ry - 48); c.lineTo(-w / 2 + 14, ry - 48); c.closePath(); c.fill();
    c.save(); c.clip();
    c.strokeStyle = shade(roof, -.2); c.lineWidth = 2.2;
    for (let x = -w / 2 - 16; x < w / 2 + 16; x += 8) { c.beginPath(); c.moveTo(x * .86, ry - 48); c.lineTo(x, ry + 8); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-w, ry - 48, w * 2, 18);
    c.restore();
    c.fillStyle = shade(roof, -.3); c.fillRect(-w / 2 - 16, ry + 5, w + 32, 4);
    c.fillStyle = '#8b8b8b'; c.fillRect(w / 2 - 40, ry - 62, 10, 22);
  },

  pavilion(c) {
    c.fillStyle = 'rgba(40,40,30,.18)'; ell(c, 4, 3, 78, 14); c.fill();
    c.fillStyle = '#9a6a45'; rr(c, -62, -22, 124, 14, 3); c.fill();
    c.fillStyle = '#b8845a'; rr(c, -62, -28, 124, 8, 2); c.fill();
    c.fillStyle = '#7a3e2a'; for (const x of [-56, 50]) c.fillRect(x, -96, 7, 70);
    c.fillStyle = '#c0533d'; c.fillRect(-58, -96, 116, 6);
    c.fillStyle = '#2f8f83'; c.fillRect(-58, -90, 116, 3);
    c.fillStyle = '#4b5663'; c.beginPath(); c.moveTo(-90, -96); c.quadraticCurveTo(0, -80, 90, -96); c.quadraticCurveTo(52, -122, 0, -142); c.quadraticCurveTo(-52, -122, -90, -96); c.fill();
    c.strokeStyle = 'rgba(30,35,45,.45)'; c.lineWidth = 2; for (let x = -80; x <= 80; x += 10) { c.beginPath(); c.moveTo(x * .1, -140); c.lineTo(x, -92); c.stroke(); }
    c.fillStyle = '#2b323b'; circ(c, 0, -144, 5); c.fill();
    c.strokeStyle = '#2b323b'; c.lineWidth = 3; c.beginPath(); c.moveTo(-90, -96); c.quadraticCurveTo(0, -80, 90, -96); c.stroke();
  },

  tree(c, kind, seed) {
    const r = rng(seed);
    if (kind === 'cherry') {
      c.fillStyle = 'rgba(60,40,40,.2)'; ell(c, 4, 2, 40, 12); c.fill();
      c.fillStyle = '#6b4a3a'; c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-4, -30, -14, -52); c.lineTo(-8, -54); c.quadraticCurveTo(0, -40, 2, -56); c.lineTo(8, -54); c.quadraticCurveTo(4, -30, 7, 0); c.fill();
      const pk = ['#f2a7bd', '#f7bfd0', '#fbd3df', '#fde6ee'];
      for (let l = 0; l < 4; l++) for (let i = 0; i < 7; i++) {
        const a = r() * TAU, d = r() * (28 - l * 5);
        circ(c, Math.cos(a) * d * 1.15, -70 + Math.sin(a) * d * .8 - l * 4, 18 - l * 2.5 + r() * 5); fillWith(c, pk[l]);
      }
      c.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { circ(c, (r() - .5) * 60, -70 + (r() - .5) * 44, 1.4); c.fill(); }
    } else if (kind === 'pine') {
      c.fillStyle = 'rgba(30,40,30,.22)'; ell(c, 4, 2, 32, 10); c.fill();
      c.fillStyle = '#8a4f36'; c.beginPath(); c.moveTo(-4, 0); c.quadraticCurveTo(-8, -40, 2, -80); c.lineTo(6, -78); c.quadraticCurveTo(0, -40, 5, 0); c.fill();
      const gs = ['#2a5c41', '#34704f', '#438a5f'];
      for (let i = 0; i < 4; i++) { const y = -40 - i * 20, w = 36 - i * 5; for (let k = 0; k < 3; k++) { ell(c, (r() - .5) * 14 + (i % 2 ? 8 : -8), y - k * 3, w - k * 6, 10 - k * 2); fillWith(c, gs[k]); } }
    } else if (kind === 'big') {
      c.fillStyle = 'rgba(30,40,30,.2)'; ell(c, 8, 4, 90, 26); c.fill();
      c.fillStyle = '#6e5440'; c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(-10, -50, -40, -100); c.lineTo(-26, -104); c.quadraticCurveTo(-2, -70, 0, -110); c.lineTo(10, -108); c.quadraticCurveTo(8, -70, 34, -100); c.lineTo(44, -94); c.quadraticCurveTo(14, -50, 18, 0); c.fill();
      const gs = ['#4f8a3f', '#5f9e4b', '#74b35a', '#8cc66c'];
      for (let l = 0; l < 4; l++) for (let i = 0; i < 9; i++) { const a = r() * TAU, d = r() * (70 - l * 12); circ(c, Math.cos(a) * d * 1.1, -140 + Math.sin(a) * d * .6 - l * 6, 34 - l * 5 + r() * 8); fillWith(c, gs[l]); }
    } else if (kind === 'persimmon') {
      c.fillStyle = 'rgba(30,40,30,.2)'; ell(c, 4, 2, 34, 10); c.fill();
      c.fillStyle = '#5e4636'; c.fillRect(-4, -46, 8, 46);
      const gs = ['#5a8f45', '#6aa352', '#7fb862'];
      for (let l = 0; l < 3; l++) for (let i = 0; i < 6; i++) { const a = r() * TAU, d = r() * 22; circ(c, Math.cos(a) * d * 1.2, -64 + Math.sin(a) * d * .8 - l * 4, 16 - l * 3 + r() * 4); fillWith(c, gs[l]); }
      for (let i = 0; i < 9; i++) { circ(c, (r() - .5) * 56, -64 + (r() - .5) * 36, 3.6); fillWith(c, '#f28a2e'); }
    } else {
      c.fillStyle = 'rgba(30,40,30,.18)'; ell(c, 2, 2, 22, 7); c.fill();
      for (let i = 0; i < 5; i++) { circ(c, (r() - .5) * 26, -12 - r() * 10, 10 + r() * 4); fillWith(c, ['#4f8a3f', '#5f9e4b', '#74b35a'][i % 3]); }
      const fc = ['#fff', '#ffd24a', '#ff9aa8'][seed % 3];
      for (let i = 0; i < 6; i++) { circ(c, (r() - .5) * 30, -10 - r() * 16, 2); fillWith(c, fc); }
    }
  },

  signPost(c, text) {
    const tw = 26 + text.length * 17;
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 2, 2, tw / 2, 5); c.fill();
    c.fillStyle = '#6b4a2e'; c.fillRect(-3, -40, 6, 40);
    c.fillStyle = '#5b3a24'; rr(c, -tw / 2 - 3, -64, tw + 6, 30, 5); c.fill();
    c.fillStyle = '#c99a63'; rr(c, -tw / 2, -61, tw, 24, 4); c.fill();
    c.fillStyle = '#4a2c18'; c.font = `17px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, -48);
  },

  busStop(c) {
    c.fillStyle = 'rgba(40,40,40,.2)'; ell(c, 4, 2, 56, 9); c.fill();
    c.fillStyle = '#7a8490'; c.fillRect(-48, -62, 5, 62); c.fillRect(43, -62, 5, 62);
    c.fillStyle = 'rgba(190,225,245,.55)'; c.fillRect(-43, -58, 86, 44);
    c.fillStyle = '#2f6fb3'; rr(c, -56, -72, 112, 14, 4); c.fill(); c.fillStyle = '#4a8bd0'; c.fillRect(-56, -72, 112, 4);
    c.fillStyle = '#9a6a45'; rr(c, -34, -24, 68, 8, 2); c.fill(); c.fillRect(-30, -16, 4, 16); c.fillRect(26, -16, 4, 16);
    c.fillStyle = '#fff'; c.font = `11px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BUS', 0, -65);
  },
  vending(c) {
    c.fillStyle = 'rgba(40,40,40,.2)'; ell(c, 2, 2, 20, 6); c.fill();
    c.fillStyle = '#d9483b'; rr(c, -16, -56, 32, 56, 4); c.fill();
    c.fillStyle = '#eaf6fb'; c.fillRect(-12, -50, 24, 26);
    const cs = ['#ffd24a', '#4cb08c', '#3f8ee0', '#ff9aa8'];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { c.fillStyle = cs[(i + r) % 4]; rr(c, -10 + i * 5.6, -47 + r * 8, 4, 6, 1); c.fill(); }
    c.fillStyle = '#2b2b2b'; c.fillRect(-10, -14, 20, 6);
  },
  mailbox(c) {
    c.fillStyle = 'rgba(40,40,40,.2)'; ell(c, 2, 2, 12, 4); c.fill();
    c.fillStyle = '#d9483b'; rr(c, -10, -40, 20, 40, 8); c.fill();
    c.fillStyle = '#b8352a'; c.fillRect(-10, -26, 20, 3); c.fillStyle = '#2b2b2b'; c.fillRect(-6, -34, 12, 3);
    c.fillStyle = '#fff'; circ(c, 0, -15, 3); c.fill();
  },
  jars(c) {
    c.fillStyle = '#a9a196'; rr(c, -46, -10, 92, 14, 3); c.fill();
    const J = [[-30, -8, 14], [-6, -8, 17], [20, -8, 13], [-18, 0, 10], [8, 0, 12], [32, 0, 9]];
    for (const [x, y, r] of J) {
      c.fillStyle = 'rgba(40,30,20,.25)'; ell(c, x + 2, y + 2, r, r * .35); c.fill();
      c.fillStyle = '#6b3f25'; c.beginPath(); c.moveTo(x - r * .55, y); c.quadraticCurveTo(x - r * 1.15, y - r * 1.1, x - r * .5, y - r * 1.9); c.lineTo(x + r * .5, y - r * 1.9); c.quadraticCurveTo(x + r * 1.15, y - r * 1.1, x + r * .55, y); c.fill();
      c.fillStyle = '#4e2c18'; ell(c, x, y - r * 1.95, r * .62, r * .2); c.fill();
      c.fillStyle = 'rgba(255,230,200,.35)'; ell(c, x - r * .45, y - r * 1.2, r * .18, r * .45); c.fill();
    }
  },
  bench(c) { c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 2, 2, 30, 5); c.fill(); c.fillStyle = '#9a6a45'; rr(c, -28, -16, 56, 7, 2); c.fill(); rr(c, -28, -26, 56, 6, 2); c.fill(); c.fillStyle = '#6b4a2e'; c.fillRect(-24, -10, 4, 10); c.fillRect(20, -10, 4, 10); },
  barrier(c) {
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 60, 8); c.fill();
    c.fillStyle = '#6b4a2e'; c.fillRect(-52, -36, 7, 36); c.fillRect(45, -36, 7, 36);
    for (const y of [-32, -18]) { c.fillStyle = '#e9e2d4'; rr(c, -58, y, 116, 9, 3); c.fill(); c.fillStyle = '#d9483b'; for (let x = -50; x < 56; x += 24) c.fillRect(x, y, 12, 9); }
  },
  scarecrow(c) {
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 14, 4); c.fill();
    c.fillStyle = '#8a5a3a'; c.fillRect(-2, -60, 4, 60); c.fillRect(-22, -44, 44, 4);
    c.fillStyle = '#3f8ee0'; rr(c, -12, -46, 24, 22, 4); c.fill();
    c.fillStyle = '#f2dfb2'; circ(c, 0, -56, 9); c.fill();
    c.fillStyle = '#d9b45a'; ell(c, 0, -63, 16, 4); c.fill(); ell(c, 0, -66, 8, 5); c.fill();
    c.fillStyle = '#2b2128'; circ(c, -3, -56, 1.2); c.fill(); circ(c, 3, -56, 1.2); c.fill();
  },
  lamp(c) { c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 2, 8, 3); c.fill(); c.fillStyle = '#3a3f4b'; c.fillRect(-2, -64, 4, 64); c.fillStyle = '#fff3c4'; rr(c, -7, -76, 14, 14, 3); c.fill(); c.fillStyle = '#3a3f4b'; c.fillRect(-9, -79, 18, 4); },
  wall(c, len) {
    c.fillStyle = 'rgba(40,40,30,.15)'; c.fillRect(-len / 2, -2, len, 6);
    const r = rng(len);
    for (let row = 0; row < 3; row++) for (let x = -len / 2 + (row % 2) * 7; x < len / 2 - 4; x += 14) {
      ell(c, x + 7, -6 - row * 9, 8, 6); fillWith(c, ['#a8a39a', '#b8b2a8', '#9c968c'][Math.floor(r() * 3)]);
    }
    c.fillStyle = '#4b5663'; rr(c, -len / 2 - 2, -34, len + 4, 8, 3); c.fill();
  },
  fence(c, len) {
    c.fillStyle = '#b07a4f';
    for (let x = -len / 2; x <= len / 2; x += 14) rr(c, x - 2, -24, 5, 24, 2), c.fill();
    c.fillRect(-len / 2, -18, len, 3); c.fillRect(-len / 2, -9, len, 3);
  },
  flowers(c, seed) {
    const r = rng(seed);
    c.fillStyle = '#8a6a4a'; ell(c, 0, -4, 34, 12); c.fill();
    c.fillStyle = '#6b8f4a'; ell(c, 0, -6, 30, 9); c.fill();
    const cs = ['#ff6b8b', '#ffd24a', '#ffffff', '#b38cf0', '#ff9f43'];
    for (let i = 0; i < 22; i++) { const x = (r() - .5) * 52, y = -6 + (r() - .5) * 12; c.fillStyle = '#4f7a3a'; c.fillRect(x - .5, y - 6, 1, 6); circ(c, x, y - 7, 2.6); fillWith(c, cs[Math.floor(r() * 5)]); }
  },
  cat(c, t, moving) {
    const b = moving ? Math.abs(Math.sin(t * 12)) * 1.2 : 0;
    c.fillStyle = 'rgba(40,30,20,.2)'; ell(c, 0, 1, 10, 3); c.fill();
    c.fillStyle = '#f2a65a'; ell(c, 0, -7 - b, 10, 6); c.fill();
    circ(c, 8, -13 - b, 6); c.fill();
    c.beginPath(); c.moveTo(4, -17 - b); c.lineTo(5, -23 - b); c.lineTo(8, -18 - b); c.moveTo(9, -18 - b); c.lineTo(12, -23 - b); c.lineTo(13, -16 - b); c.fill();
    c.strokeStyle = '#f2a65a'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-9, -8 - b); c.quadraticCurveTo(-16, -14, -13, -20 + Math.sin(t * 3) * 2); c.stroke();
    c.fillStyle = '#d9843a'; c.fillRect(-4, -12 - b, 2, 5); c.fillRect(0, -12 - b, 2, 5);
    c.fillStyle = '#2b2128'; circ(c, 7, -13 - b, .9); c.fill(); circ(c, 11, -13 - b, .9); c.fill();
  }
};
