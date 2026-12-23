// Hình vẽ cho Vùng 16 (Phố truyền thông Sangam): chị Ha phóng viên cầm micro, anh Kang PD đeo tai nghe, chị Mina công ty quảng cáo, anh Jun làm video cầm gậy tự sướng, ông Bae giám đốc đài; người quay phim vác máy quay; đài truyền hình, trường quay, toà nhà có bảng điện tử lớn, lối xuống ga DMC, xe truyền hình lưu động, máy quay, sân khấu ngoài trời, đèn vòng, tua bin gió, cỏ lau, lửng chó
Object.assign(LOOK, {
  reporterha: { skin: '#f8d5bd', hair: '#2b2128', style: 'bob', top: '#e8eef5', bot: '#2f3a55', vest: '#3f6fb0', mic: true },
  pdkang: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#2b2f38', bot: '#3d4652', cap: '#e5484d', headset: true },
  minaad: { skin: '#f9d8c2', hair: '#4a2f2a', style: 'long', top: '#ff9ac1', bot: '#f4f6f8', dress: true, folder: '#ffd24a' },
  junyt: { skin: '#efc39f', hair: '#1f1a1d', style: 'spiky', top: '#ffd24a', bot: '#2b2f38', selfie: true },
  baedir: { skin: '#ecc3a3', hair: '#cfc9c2', style: 'short', top: '#3a3f4b', bot: '#2b2f38', tie: '#3f8ee0', glasses: true },
  sgcam: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#5d6b7a', bot: '#2b2f38', cap: '#2b2f38', camcorder: true },
  sg1: { skin: '#f8d5bd', hair: '#3a2420', style: 'pony', top: '#5ad1c8', bot: '#3a3f4b', lanyard: '#3f8ee0', cup: true },
  sg2: { skin: '#f0c8ab', hair: '#231c1c', style: 'short', top: '#3f6fb0', bot: '#2b2f38', lanyard: '#e5484d', phone: true },
  sg3: { skin: '#f9d8c2', hair: '#2b2128', style: 'long', top: '#b38cf0', bot: '#2f3a55', pack: '#ff9f43' }
});

// tai nghe của PD, máy quay vác vai, gậy tự sướng
const _chibiBase13 = drawChibi;
drawChibi = function (c, L, dir = 'down', t = 0, walk = false) {
  _chibiBase13(c, L, dir, t, walk);
  if (!(L.headset || L.camcorder || L.selfie)) return;
  const bob = walk ? Math.abs(Math.sin(t * 10)) * 1.6 : Math.sin(t * 2.2) * .5, hy = -38 - bob;
  c.save(); if (dir === 'left') c.scale(-1, 1);
  const side = dir === 'left' || dir === 'right', back = dir === 'up';
  if (L.headset) {
    c.strokeStyle = '#2b2f38'; c.lineWidth = 2.2; c.beginPath(); c.arc(0, hy - 2, 14.5, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.fillStyle = '#2b2f38'; if (!side || dir === 'right') { rr(c, 11.5, hy - 4, 4.5, 8, 2); c.fill(); } if (!side) { rr(c, -16, hy - 4, 4.5, 8, 2); c.fill(); }
    if (!back) { c.strokeStyle = '#2b2f38'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(13, hy + 2); c.quadraticCurveTo(10, hy + 10, 4, hy + 10); c.stroke(); c.fillStyle = '#e5484d'; circ(c, 4, hy + 10, 1.6); c.fill(); }
  }
  if (L.camcorder && !back) {
    c.save(); c.translate(10, hy + 14);
    c.fillStyle = '#2b2f38'; rr(c, -6, -8, 22, 12, 3); c.fill(); c.fillStyle = '#3d4652'; rr(c, 14, -6, 9, 8, 2); c.fill();
    c.fillStyle = '#5ad1ff'; circ(c, 22, -2, 2.6); c.fill(); c.fillStyle = '#e5484d'; circ(c, -2, -6, 1.3); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-2, -12, 12, 3);
    c.restore();
  }
  if (L.selfie && !back) {
    const k = Math.sin(t * 1.6) * .06;
    c.save(); c.translate(11, -22 - bob); c.rotate(-.55 + k);
    c.strokeStyle = '#3d4652'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -30); c.stroke();
    c.fillStyle = '#2b2f38'; rr(c, -4.5, -40, 9, 13, 2); c.fill(); c.fillStyle = '#5ad1ff'; rr(c, -3.4, -38.6, 6.8, 10, 1.5); c.fill();
    c.restore();
    c.fillStyle = L.skin; circ(c, 11, -22 - bob, 2.4); c.fill();
  }
  c.restore();
};

// bảng điện tử lớn: quảng cáo máy hút bụi chạy chữ, đổi cảnh
function sgLED(c, x, y, w, h, t) {
  c.save(); c.translate(x, y);
  const scene = Math.floor(t / 4) % 3, u = (t % 4) / 4;
  const bg = ['#2a2350', '#1f3f5c', '#4a1f3a'][scene];
  c.fillStyle = bg; c.fillRect(-w / 2, -h, w, h);
  c.save(); c.beginPath(); c.rect(-w / 2, -h, w, h); c.clip();
  if (scene === 0) {
    const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#ff5d8f'); g.addColorStop(1, '#ffd24a');
    c.fillStyle = g; for (let i = 0; i < 5; i++) { c.globalAlpha = .25; circ(c, -w / 2 + ((i * 47 + u * 80) % w), -h * .5 + Math.sin(i + t) * 12, 18 + i * 3); c.fill(); }
    c.globalAlpha = 1; c.fillStyle = '#e8eef3'; rr(c, -20, -h * .78, 26, h * .55, 5); c.fill(); c.fillStyle = '#3f8ee0'; rr(c, -16, -h * .32, 18, 8, 3); c.fill();
    c.strokeStyle = '#c9ced6'; c.lineWidth = 3; c.beginPath(); c.moveTo(-7, -h * .78); c.lineTo(10, -h * .95); c.stroke();
    c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('가볍고 조용하게', 18, -h * .62);
    c.fillStyle = '#ffd24a'; c.font = `bold 13px sans-serif`; c.fillText('NEW', 18, -h * .36);
  } else if (scene === 1) {
    c.fillStyle = '#ffd24a'; c.font = `bold 34px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('20%', -w * .18, -h * .52);
    c.fillStyle = '#fff'; c.font = `16px ${KFONT}`; c.fillText('이번 주만 할인', w * .2, -h * .62); c.fillText('후기 이벤트', w * .2, -h * .38);
    c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(-w / 2 + ((u * w * 2) % (w + 60)) - 30, -h, 30, h);
  } else {
    c.fillStyle = '#ffcf9e'; circ(c, -w * .22, -h * .55, 15); c.fill(); c.fillStyle = '#2b2128'; ell(c, -w * .22, -h * .65, 16, 9); c.fill();
    c.fillStyle = '#ff5d8f'; rr(c, -w * .22 - 14, -h * .42, 28, 20, 6); c.fill();
    c.fillStyle = '#fff'; c.font = `15px ${KFONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('한빛 청소기', -w * .04, -h * .6); c.font = `12px ${KFONT}`; c.fillText('누르기만 하면 끝!', -w * .04, -h * .36);
    for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(255,255,255,${.3 + .4 * Math.abs(Math.sin(t * 3 + i))})`; star(c, -w / 2 + 14 + i * (w - 28) / 5, -h + 10, 3, 1.2); c.fill(); }
  }
  c.restore();
  c.fillStyle = 'rgba(0,0,0,.18)'; for (let yy = -h + 2; yy < 0; yy += 3) c.fillRect(-w / 2, yy, w, 1);
  c.restore();
}
// màn hình sân khấu: kênh của anh Jun đang phát trực tiếp, cột nhạc nhảy
function sgStage(c, x, y, w, h, t) {
  c.save(); c.translate(x, y);
  const g = c.createLinearGradient(-w / 2, -h, w / 2, 0); g.addColorStop(0, '#3a1f5c'); g.addColorStop(1, '#1f3f5c');
  c.fillStyle = g; c.fillRect(-w / 2, -h, w, h);
  for (let i = 0; i < 16; i++) { const bh = 8 + Math.abs(Math.sin(t * 4 + i * .7)) * 34; c.fillStyle = ['#ff5d8f', '#ffd24a', '#5ad1ff', '#b38cf0'][i % 4]; c.globalAlpha = .75; c.fillRect(-w / 2 + 8 + i * (w - 16) / 16, -6 - bh, (w - 16) / 16 - 3, bh); }
  c.globalAlpha = 1; c.fillStyle = '#e5484d'; rr(c, -w / 2 + 8, -h + 8, 44, 16, 4); c.fill();
  c.fillStyle = '#fff'; c.font = `bold 10px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('● LIVE', -w / 2 + 30, -h + 16.5);
  c.font = `18px ${KFONT}`; c.fillText('준TV 맛집 탐방', 14, -h + 30);
  c.fillStyle = 'rgba(0,0,0,.16)'; for (let yy = -h + 2; yy < 0; yy += 3) c.fillRect(-w / 2, yy, w, 1);
  c.restore();
}
// cánh tua bin gió quay
function sgBlades(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(t * 1.4);
  c.fillStyle = '#f4f6f8'; for (let k = 0; k < 3; k++) { c.rotate(TAU / 3); c.beginPath(); c.moveTo(-2.4, 0); c.quadraticCurveTo(-4, -26, 0, -44); c.quadraticCurveTo(3, -24, 2.4, 0); c.closePath(); c.fill(); }
  c.fillStyle = '#c9ced6'; circ(c, 0, 0, 3.4); c.fill();
  c.restore();
}

// ───── biểu tượng (120×120) ─────
Object.assign(ICONS, {
  newscast(c) {
    shadow(c, 46);
    c.fillStyle = '#3d4652'; rr(c, 10, 20, 100, 72, 8); c.fill(); c.fillStyle = '#1f3f5c'; rr(c, 16, 26, 88, 58, 4); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(16, 70, 88, 14); c.fillStyle = '#fff'; c.font = `bold 11px sans-serif`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('NEWS', 20, 77); c.fillRect(56, 75, 42, 3);
    c.fillStyle = '#f3cbb0'; circ(c, 46, 44, 9); c.fill(); c.fillStyle = '#2b2128'; ell(c, 46, 38, 10, 5); c.fill(); c.fillStyle = '#3f6fb0'; rr(c, 34, 53, 24, 17, 5); c.fill();
    c.fillStyle = '#5a7fa6'; rr(c, 66, 34, 30, 24, 3); c.fill(); c.fillStyle = '#ffd24a'; circ(c, 81, 46, 6); c.fill();
    c.fillStyle = '#3d4652'; c.fillRect(52, 92, 16, 8); c.fillRect(38, 100, 44, 4);
  },
  reportmic(c) {
    shadow(c, 34);
    c.save(); c.translate(60, 60); c.rotate(-.5);
    c.fillStyle = '#2b2f38'; rr(c, -6, -2, 12, 52, 5); c.fill();
    c.fillStyle = '#3f6fb0'; rr(c, -14, -6, 28, 18, 3); c.fill(); c.fillStyle = '#fff'; c.font = `bold 10px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NEWS', 0, 3);
    c.fillStyle = '#9aa7b5'; circ(c, 0, -18, 16); c.fill(); c.strokeStyle = '#7a8796'; c.lineWidth = 1; for (let k = -12; k <= 12; k += 4) { c.beginPath(); c.moveTo(k, -32); c.lineTo(k, -4); c.stroke(); }
    c.restore();
    c.strokeStyle = '#ff5d8f'; c.lineWidth = 3; c.lineCap = 'round'; for (const r of [10, 18]) { c.beginPath(); c.arc(86, 30, r, -1.4, .2); c.stroke(); }
  },
  incident(c) {
    shadow(c, 44);
    c.fillStyle = '#ffd24a'; c.fillRect(8, 64, 104, 12); c.fillStyle = '#2b2f38'; for (let x = 8; x < 112; x += 20) { c.beginPath(); c.moveTo(x, 76); c.lineTo(x + 10, 64); c.lineTo(x + 18, 64); c.lineTo(x + 8, 76); c.closePath(); c.fill(); }
    c.fillStyle = '#2b2f38'; c.font = `bold 9px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#2f3a55'; rr(c, 34, 18, 52, 42, 6); c.fill(); c.fillStyle = '#fff'; c.font = `bold 26px sans-serif`; c.fillText('!', 60, 40);
    c.fillStyle = '#e5484d'; circ(c, 22, 92, 8); c.fill(); c.fillStyle = '#3f8ee0'; circ(c, 98, 92, 8); c.fill();
  },
  accident(c) {
    shadow(c, 46);
    c.fillStyle = '#e5484d'; rr(c, 6, 54, 50, 28, 7); c.fill(); c.fillStyle = '#9fd0ea'; rr(c, 14, 46, 30, 14, 4); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 64, 54, 50, 28, 7); c.fill(); c.fillStyle = '#9fd0ea'; rr(c, 76, 46, 30, 14, 4); c.fill();
    c.fillStyle = '#2b2f38'; for (const x of [18, 46, 74, 102]) { circ(c, x, 84, 7); c.fill(); }
    c.fillStyle = '#ffd24a'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, r = k % 2 ? 9 : 20; c.lineTo(60 + Math.cos(a) * r, 46 + Math.sin(a) * r); } c.closePath(); c.fill();
  },
  blaze(c) {
    shadow(c, 40);
    c.fillStyle = '#8a7060'; c.fillRect(24, 54, 72, 46); c.fillStyle = '#5a4030'; c.beginPath(); c.moveTo(16, 56); c.lineTo(60, 26); c.lineTo(104, 56); c.closePath(); c.fill();
    c.fillStyle = '#3d2a20'; c.fillRect(50, 72, 20, 28);
    for (const [x, s] of [[40, 1], [64, .9], [84, .75]]) { c.fillStyle = '#ff7a2a'; c.beginPath(); c.moveTo(x - 14 * s, 60); c.quadraticCurveTo(x - 16 * s, 30, x, 12 + (1 - s) * 30); c.quadraticCurveTo(x + 16 * s, 30, x + 14 * s, 60); c.closePath(); c.fill(); c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(x - 7 * s, 60); c.quadraticCurveTo(x - 8 * s, 42, x, 30 + (1 - s) * 30); c.quadraticCurveTo(x + 8 * s, 42, x + 7 * s, 60); c.closePath(); c.fill(); }
  },
  happen(c) {
    shadow(c, 40);
    c.fillStyle = '#fff'; rr(c, 22, 22, 76, 78, 8); c.fill(); c.fillStyle = '#e5484d'; rr(c, 22, 22, 76, 20, 8); c.fill(); c.fillRect(22, 34, 76, 8);
    c.fillStyle = '#c9ced6'; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) c.fillRect(30 + j * 16, 50 + i * 15, 10, 9);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(80, 52); c.lineTo(66, 80); c.lineTo(78, 80); c.lineTo(70, 104); c.lineTo(94, 72); c.lineTo(82, 72); c.lineTo(90, 52); c.closePath(); c.fill();
  },
  cause(c) {
    shadow(c, 40);
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 9; c.beginPath(); c.arc(52, 52, 26, 0, TAU); c.stroke();
    c.fillStyle = '#d4ebf8'; circ(c, 52, 52, 22); c.fill();
    c.fillStyle = '#5d6b7a'; c.save(); c.translate(52, 52); c.rotate(.78); rr(c, 24, -6, 40, 12, 5); c.restore(); c.fill();
    c.fillStyle = '#3f6fb0'; c.font = `bold 30px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 52, 54);
  },
  downpour(c) {
    shadow(c, 44);
    c.fillStyle = '#7a8796'; circ(c, 40, 38, 20); c.fill(); circ(c, 64, 30, 24); c.fill(); circ(c, 86, 40, 18); c.fill(); c.fillRect(30, 38, 66, 20);
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 3.4; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const x = 26 + i * 11; c.beginPath(); c.moveTo(x, 64 + (i % 2) * 6); c.lineTo(x - 7, 92 + (i % 2) * 6); c.stroke(); }
    c.fillStyle = 'rgba(63,142,224,.35)'; ell(c, 60, 104, 40, 5); c.fill();
  },
  witness(c) {
    shadow(c, 38);
    c.fillStyle = '#f3cbb0'; circ(c, 50, 46, 22); c.fill(); c.fillStyle = '#2b2128'; ell(c, 50, 30, 24, 11); c.fill();
    c.fillStyle = '#fff'; ell(c, 42, 48, 6, 7); c.fill(); ell(c, 58, 48, 6, 7); c.fill(); c.fillStyle = '#2b2f38'; circ(c, 44, 49, 3.4); c.fill(); circ(c, 60, 49, 3.4); c.fill();
    c.fillStyle = '#e5484d'; ell(c, 50, 61, 4, 3); c.fill();
    c.fillStyle = '#3f8ee0'; rr(c, 30, 70, 40, 30, 10); c.fill();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; for (const [a, b] of [[80, 40], [86, 52], [80, 64]]) { c.beginPath(); c.moveTo(74, 50); c.lineTo(a + 14, b); c.stroke(); }
  },
  tvshow(c) {
    shadow(c, 46);
    c.fillStyle = '#3d4652'; rr(c, 12, 28, 96, 66, 8); c.fill(); c.fillStyle = '#ff9ac1'; rr(c, 18, 34, 84, 54, 4); c.fill();
    c.fillStyle = '#fff'; c.font = `bold 20px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('방송', 60, 62);
    c.strokeStyle = '#3d4652'; c.lineWidth = 3; c.beginPath(); c.moveTo(48, 28); c.lineTo(36, 10); c.moveTo(72, 28); c.lineTo(84, 10); c.stroke();
    c.fillStyle = '#3d4652'; c.fillRect(30, 94, 10, 8); c.fillRect(80, 94, 10, 8);
  },
  ontv(c) {
    shadow(c, 40);
    c.fillStyle = '#e8eef3'; rr(c, 20, 16, 80, 62, 8); c.fill(); c.fillStyle = '#5ad1c8'; rr(c, 26, 22, 68, 50, 4); c.fill();
    c.fillStyle = '#f8d5bd'; circ(c, 60, 42, 12); c.fill(); c.fillStyle = '#2b2128'; ell(c, 60, 34, 13, 6); c.fill(); c.fillStyle = '#ff7a8a'; rr(c, 46, 54, 28, 18, 7); c.fill();
    c.fillStyle = '#ffd24a'; star(c, 30, 30, 7, 3); c.fill(); star(c, 90, 64, 5, 2); c.fill();
    c.fillStyle = '#3d4652'; c.fillRect(54, 78, 12, 14); c.fillRect(36, 92, 48, 6);
  },
  viewers(c) {
    shadow(c, 46);
    c.fillStyle = '#3d4652'; rr(c, 30, 10, 60, 40, 5); c.fill(); c.fillStyle = '#9fd0ea'; rr(c, 34, 14, 52, 32, 3); c.fill();
    for (const [x, col, h] of [[24, '#ff7a8a', '#2b2128'], [60, '#3f8ee0', '#4a2f2a'], [96, '#2bb35a', '#231c1c']]) { c.fillStyle = col; rr(c, x - 15, 82, 30, 24, 9); c.fill(); c.fillStyle = h; circ(c, x, 70, 13); c.fill(); }
  },
  host(c) {
    shadow(c, 36);
    c.fillStyle = '#f0c8ab'; circ(c, 56, 34, 16); c.fill(); c.fillStyle = '#231c1c'; ell(c, 56, 24, 17, 8); c.fill();
    c.fillStyle = '#2f3a55'; c.beginPath(); c.moveTo(30, 102); c.lineTo(34, 60); c.lineTo(78, 60); c.lineTo(82, 102); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(48, 60); c.lineTo(56, 76); c.lineTo(64, 60); c.closePath(); c.fill(); c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(56, 64); c.lineTo(52, 80); c.lineTo(56, 86); c.lineTo(60, 80); c.closePath(); c.fill();
    c.fillStyle = '#2b2f38'; rr(c, 84, 52, 7, 24, 3); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, 87.5, 48, 7); c.fill();
    c.fillStyle = '#f0c8ab'; circ(c, 84, 70, 5); c.fill();
  },
  recording(c) {
    shadow(c, 42);
    c.fillStyle = '#2b2f38'; rr(c, 14, 40, 62, 42, 7); c.fill(); c.beginPath(); c.moveTo(76, 52); c.lineTo(104, 40); c.lineTo(104, 82); c.lineTo(76, 70); c.closePath(); c.fill();
    c.fillStyle = '#5a7fa6'; circ(c, 32, 30, 12); c.fill(); circ(c, 58, 30, 12); c.fill(); c.fillStyle = '#3d4652'; circ(c, 32, 30, 5); c.fill(); circ(c, 58, 30, 5); c.fill();
    c.fillStyle = '#e5484d'; circ(c, 26, 52, 6); c.fill(); c.fillStyle = '#fff'; c.font = `bold 11px sans-serif`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('REC', 36, 53);
  },
  liveshow(c) {
    shadow(c, 44);
    c.fillStyle = '#e5484d'; rr(c, 16, 38, 88, 44, 10); c.fill();
    c.fillStyle = '#fff'; circ(c, 34, 60, 7); c.fill(); c.font = `bold 24px sans-serif`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('LIVE', 46, 61);
    c.strokeStyle = '#e5484d'; c.lineWidth = 3.4; c.lineCap = 'round'; for (const r of [10, 18]) { c.beginPath(); c.arc(60, 26, r, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
  },
  script(c) {
    shadow(c, 36);
    c.fillStyle = '#c9ced6'; rr(c, 30, 18, 62, 84, 4); c.fill(); c.fillStyle = '#fff'; rr(c, 24, 14, 62, 84, 4); c.fill();
    c.fillStyle = '#2b2f38'; c.font = `bold 12px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('대본', 55, 28);
    c.fillStyle = '#c9ced6'; for (let i = 0; i < 6; i++) c.fillRect(32, 42 + i * 9, i % 2 ? 30 : 44, 3);
    c.fillStyle = '#ffd24a'; c.globalAlpha = .7; c.fillRect(32, 50, 40, 6); c.globalAlpha = 1;
    c.fillStyle = '#5d6b7a'; for (const y of [30, 60, 88]) { circ(c, 24, y, 3); c.fill(); }
  },
  interview(c) {
    shadow(c, 46);
    c.fillStyle = '#f3cbb0'; circ(c, 30, 52, 13); c.fill(); c.fillStyle = '#2b2128'; ell(c, 30, 44, 14, 7); c.fill(); c.fillStyle = '#3f6fb0'; rr(c, 16, 66, 28, 34, 9); c.fill();
    c.fillStyle = '#f9d8c2'; circ(c, 90, 52, 13); c.fill(); c.fillStyle = '#4a2f2a'; ell(c, 90, 44, 14, 7); c.fill(); c.fillStyle = '#ff9ac1'; rr(c, 76, 66, 28, 34, 9); c.fill();
    c.fillStyle = '#2b2f38'; c.save(); c.translate(58, 62); c.rotate(.9); rr(c, -3, -2, 6, 24, 3); c.restore(); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, 62, 58, 6); c.fill();
    c.fillStyle = '#fff'; rr(c, 44, 14, 34, 22, 6); c.fill(); c.fillStyle = '#5d6b7a'; c.font = `bold 14px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 61, 25);
  },
  thoughts(c) {
    shadow(c, 36);
    c.fillStyle = '#f8d5bd'; circ(c, 42, 70, 18); c.fill(); c.fillStyle = '#2b2128'; ell(c, 42, 58, 19, 9); c.fill();
    c.fillStyle = '#2b2f38'; circ(c, 36, 72, 2.2); c.fill(); circ(c, 48, 72, 2.2); c.fill(); c.strokeStyle = '#2b2f38'; c.lineWidth = 1.6; c.beginPath(); c.arc(42, 76, 5, .2, Math.PI - .2); c.stroke();
    c.fillStyle = '#dfe8f0'; circ(c, 62, 46, 4); c.fill(); circ(c, 70, 36, 6); c.fill(); ell(c, 86, 22, 24, 15); c.fill();
    c.fillStyle = '#ff5d8f'; c.beginPath(); c.moveTo(86, 32); c.bezierCurveTo(70, 22, 78, 10, 86, 18); c.bezierCurveTo(94, 10, 102, 22, 86, 32); c.fill();
  },
  advert(c) {
    shadow(c, 44);
    c.fillStyle = '#5d6b7a'; c.fillRect(56, 76, 8, 28);
    c.fillStyle = '#3d4652'; rr(c, 10, 14, 100, 64, 6); c.fill(); c.fillStyle = '#ff5d8f'; rr(c, 16, 20, 88, 52, 3); c.fill();
    c.fillStyle = '#ffd24a'; c.font = `bold 22px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SALE', 60, 40);
    c.fillStyle = '#fff'; c.font = `bold 13px ${KFONT}`; c.fillText('광고', 60, 60);
  },
  promote(c) {
    shadow(c, 40);
    c.save(); c.translate(54, 60); c.rotate(-.35);
    c.fillStyle = '#ff9f43'; c.beginPath(); c.moveTo(-30, -10); c.lineTo(20, -34); c.lineTo(20, 34); c.lineTo(-30, 10); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; rr(c, -38, -12, 12, 24, 3); c.fill(); c.fillStyle = '#c9402a'; rr(c, -26, 8, 10, 20, 3); c.fill();
    c.fillStyle = '#ffcf9e'; ell(c, 22, 0, 6, 34); c.fill();
    c.restore();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 4; c.lineCap = 'round'; for (const [a, b, d, e] of [[86, 28, 100, 18], [92, 50, 110, 48], [86, 72, 100, 82]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); }
  },
  product(c) {
    shadow(c, 40);
    c.fillStyle = '#c98b52'; c.beginPath(); c.moveTo(24, 44); c.lineTo(60, 30); c.lineTo(96, 44); c.lineTo(96, 92); c.lineTo(60, 106); c.lineTo(24, 92); c.closePath(); c.fill();
    c.fillStyle = '#e0a868'; c.beginPath(); c.moveTo(24, 44); c.lineTo(60, 58); c.lineTo(96, 44); c.lineTo(60, 30); c.closePath(); c.fill();
    c.fillStyle = '#a8784e'; c.beginPath(); c.moveTo(60, 58); c.lineTo(96, 44); c.lineTo(96, 92); c.lineTo(60, 106); c.closePath(); c.fill();
    c.fillStyle = '#fff'; rr(c, 30, 62, 22, 16, 3); c.fill(); c.fillStyle = '#2b2f38'; for (let i = 0; i < 6; i++) c.fillRect(33 + i * 3, 65, 1.6, 10);
    c.fillStyle = '#ffd24a'; star(c, 94, 26, 10, 4); c.fill();
  },
  consumer(c) {
    shadow(c, 38);
    c.fillStyle = '#f9d8c2'; circ(c, 46, 32, 15); c.fill(); c.fillStyle = '#4a2f2a'; ell(c, 46, 22, 16, 8); c.fill();
    c.fillStyle = '#5ad1c8'; rr(c, 28, 48, 36, 40, 10); c.fill(); c.fillStyle = '#3a3f4b'; c.fillRect(32, 86, 10, 18); c.fillRect(50, 86, 10, 18);
    c.fillStyle = '#ff7a8a'; rr(c, 68, 58, 34, 34, 4); c.fill(); c.strokeStyle = '#d9447a'; c.lineWidth = 3; c.beginPath(); c.arc(85, 58, 9, Math.PI, 0); c.stroke();
    c.fillStyle = '#ffd24a'; rr(c, 76, 44, 22, 18, 3); c.fill();
  },
  effect(c) {
    shadow(c, 42);
    c.fillStyle = '#e8eef3'; rr(c, 14, 20, 92, 76, 6); c.fill();
    c.fillStyle = '#c9ced6'; c.fillRect(24, 84, 74, 2);
    for (const [x, h, col] of [[28, 16, '#9aa7b5'], [46, 28, '#5ad1c8'], [64, 42, '#3f8ee0'], [82, 58, '#2bb35a']]) { c.fillStyle = col; c.fillRect(x, 84 - h, 12, h); }
    c.strokeStyle = '#e5484d'; c.lineWidth = 3.4; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(28, 64); c.lineTo(52, 52); c.lineTo(68, 56); c.lineTo(94, 28); c.stroke();
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(98, 22); c.lineTo(86, 26); c.lineTo(96, 36); c.closePath(); c.fill();
  },
  purchase(c) {
    shadow(c, 42);
    c.strokeStyle = '#3d4652'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); c.moveTo(10, 26); c.lineTo(26, 26); c.lineTo(38, 78); c.lineTo(94, 78); c.lineTo(104, 40); c.lineTo(30, 40); c.stroke();
    c.fillStyle = '#3d4652'; circ(c, 44, 92, 7); c.fill(); circ(c, 88, 92, 7); c.fill();
    c.fillStyle = '#ff9f43'; rr(c, 42, 46, 18, 26, 3); c.fill(); c.fillStyle = '#5ad1c8'; rr(c, 64, 52, 24, 20, 3); c.fill();
  },
  impulsebuy(c) {
    shadow(c, 44);
    for (const [x, y, col, r] of [[34, 70, '#ff7a8a', -.2], [62, 64, '#3f8ee0', .05], [88, 72, '#ffd24a', .25]]) { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = col; rr(c, -16, -18, 32, 36, 4); c.fill(); c.strokeStyle = shade(col, -.3); c.lineWidth = 2.6; c.beginPath(); c.arc(0, -18, 8, Math.PI, 0); c.stroke(); c.restore(); }
    c.fillStyle = '#e5484d'; c.font = `bold 26px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!!', 62, 26);
  },
  review(c) {
    shadow(c, 40);
    c.fillStyle = '#e8eef3'; rr(c, 16, 22, 88, 70, 10); c.fill(); c.beginPath(); c.moveTo(34, 90); c.lineTo(30, 106); c.lineTo(48, 90); c.closePath(); c.fill();
    for (let i = 0; i < 5; i++) { c.fillStyle = i < 4 ? '#ffc83d' : '#e0e4e8'; star(c, 32 + i * 14, 42, 7, 3); c.fill(); }
    c.fillStyle = '#c9ced6'; c.fillRect(26, 60, 66, 4); c.fillRect(26, 72, 46, 4);
  },
  quality(c) {
    shadow(c, 36);
    c.fillStyle = '#e5484d'; c.beginPath(); c.moveTo(42, 66); c.lineTo(32, 106); c.lineTo(48, 98); c.lineTo(56, 112); c.lineTo(62, 72); c.closePath(); c.fill();
    c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(78, 66); c.lineTo(88, 106); c.lineTo(72, 98); c.lineTo(64, 112); c.lineTo(58, 72); c.closePath(); c.fill();
    c.fillStyle = '#ffc83d'; c.beginPath(); for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, r = k % 2 ? 30 : 34; c.lineTo(60 + Math.cos(a) * r, 46 + Math.sin(a) * r); } c.closePath(); c.fill();
    c.fillStyle = '#fff4d4'; circ(c, 60, 46, 22); c.fill();
    c.strokeStyle = '#2bb35a'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(48, 46); c.lineTo(57, 55); c.lineTo(73, 37); c.stroke();
  },
  video(c) {
    shadow(c, 44);
    c.fillStyle = '#e5484d'; rr(c, 14, 28, 92, 62, 18); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(50, 44); c.lineTo(78, 59); c.lineTo(50, 74); c.closePath(); c.fill();
  },
  upload(c) {
    shadow(c, 40);
    c.fillStyle = '#9fd0ea'; circ(c, 40, 58, 22); c.fill(); circ(c, 66, 46, 28); c.fill(); circ(c, 88, 62, 18); c.fill(); c.fillRect(30, 60, 64, 22);
    c.fillStyle = '#3f6fb0'; c.fillRect(56, 58, 12, 34); c.beginPath(); c.moveTo(44, 62); c.lineTo(62, 40); c.lineTo(80, 62); c.closePath(); c.fill();
    c.fillStyle = '#3f6fb0'; rr(c, 36, 96, 52, 8, 3); c.fill();
  },
  subscriber(c) {
    shadow(c, 42);
    c.fillStyle = '#e5484d'; rr(c, 14, 40, 70, 36, 10); c.fill();
    c.fillStyle = '#fff'; c.font = `bold 15px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('구독', 49, 59);
    c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(98, 34); c.quadraticCurveTo(84, 36, 84, 56); c.lineTo(80, 66); c.lineTo(116, 66); c.lineTo(112, 56); c.quadraticCurveTo(112, 36, 98, 34); c.fill(); circ(c, 98, 70, 5); c.fill();
    c.fillStyle = '#f3cbb0'; circ(c, 60, 92, 7); c.fill(); c.fillStyle = '#5d6b7a'; c.beginPath(); c.moveTo(52, 104); c.lineTo(56, 84); c.lineTo(64, 84); c.lineTo(68, 104); c.closePath(); c.fill();
  },
  viewcount(c) {
    shadow(c, 42);
    c.fillStyle = '#dfe8f0'; c.beginPath(); c.moveTo(10, 50); c.quadraticCurveTo(60, 0, 110, 50); c.quadraticCurveTo(60, 100, 10, 50); c.fill();
    c.fillStyle = '#3f8ee0'; circ(c, 60, 50, 20); c.fill(); c.fillStyle = '#2b2f38'; circ(c, 60, 50, 9); c.fill(); c.fillStyle = '#fff'; circ(c, 64, 46, 3.4); c.fill();
    c.fillStyle = '#2b2f38'; c.font = `bold 16px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1,000,000', 60, 96);
  },
  comment(c) {
    shadow(c, 40);
    c.fillStyle = '#5ad1c8'; rr(c, 12, 18, 70, 46, 12); c.fill(); c.beginPath(); c.moveTo(26, 62); c.lineTo(22, 78); c.lineTo(40, 62); c.closePath(); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 40, 52, 70, 42, 12); c.fill(); c.beginPath(); c.moveTo(94, 92); c.lineTo(100, 106); c.lineTo(80, 92); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.fillRect(22, 32, 48, 4); c.fillRect(22, 44, 32, 4);
    c.fillStyle = '#8a6a1a'; for (const x of [60, 75, 90]) { circ(c, x, 73, 4); c.fill(); }
  },
  share(c) {
    shadow(c, 40);
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 5; c.beginPath(); c.moveTo(36, 60); c.lineTo(84, 30); c.moveTo(36, 60); c.lineTo(84, 90); c.stroke();
    for (const [x, y, col] of [[34, 60, '#ff5d8f'], [86, 30, '#3f8ee0'], [86, 90, '#2bb35a']]) { c.fillStyle = col; circ(c, x, y, 15); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; circ(c, x - 4, y - 4, 5); c.fill(); }
  },
  hatecomment(c) {
    shadow(c, 40);
    c.fillStyle = '#3d4652'; rr(c, 14, 20, 92, 60, 14); c.fill(); c.beginPath(); c.moveTo(34, 78); c.lineTo(28, 100); c.lineTo(52, 78); c.closePath(); c.fill();
    c.strokeStyle = '#e5484d'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 40); c.lineTo(40, 56); c.lineTo(52, 36); c.lineTo(62, 56); c.stroke();
    c.fillStyle = '#e5484d'; c.font = `bold 22px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('#@!', 82, 50);
  },
  editing(c) {
    shadow(c, 44);
    c.fillStyle = '#3d4652'; rr(c, 10, 22, 100, 70, 6); c.fill();
    c.fillStyle = '#5a7fa6'; c.fillRect(16, 28, 54, 34); c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(36, 36); c.lineTo(52, 45); c.lineTo(36, 54); c.closePath(); c.fill();
    for (const [x, w, col] of [[16, 30, '#ff7a8a'], [48, 22, '#5ad1c8'], [72, 32, '#b38cf0']]) { c.fillStyle = col; c.fillRect(x, 70, w, 8); }
    c.fillStyle = '#2bb35a'; c.fillRect(20, 82, 60, 5); c.fillStyle = '#fff'; c.fillRect(58, 66, 2, 24);
    c.fillStyle = '#c9ced6'; for (let i = 0; i < 3; i++) c.fillRect(76, 30 + i * 10, 28, 5);
  },
  privacy(c) {
    shadow(c, 38);
    c.fillStyle = '#e8eef3'; rr(c, 12, 30, 72, 50, 6); c.fill(); c.fillStyle = '#3f6fb0'; c.fillRect(12, 30, 72, 12);
    c.fillStyle = '#f3cbb0'; rr(c, 18, 48, 20, 24, 3); c.fill(); c.fillStyle = '#c9ced6'; c.fillRect(44, 50, 32, 4); c.fillRect(44, 60, 24, 4);
    c.strokeStyle = '#5d6b7a'; c.lineWidth = 6; c.beginPath(); c.arc(88, 64, 12, Math.PI, 0); c.stroke();
    c.fillStyle = '#ffc83d'; rr(c, 70, 62, 36, 34, 6); c.fill(); c.fillStyle = '#8a6a1a'; circ(c, 88, 76, 5); c.fill(); c.fillRect(86, 76, 4, 12);
  }
});

// ───── công trình ─────
Object.assign(ART, {
  broadcastHQ(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 6, 4, 156, 13); c.fill();
    const g = c.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#6f9fc0'); g.addColorStop(.5, '#a9d4ec'); g.addColorStop(1, '#5d86a8');
    c.fillStyle = g; c.fillRect(-150, -150, 210, 150);
    c.fillStyle = '#e8eef3'; c.fillRect(60, -176, 90, 176);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1; for (let x = -140; x < 60; x += 20) { c.beginPath(); c.moveTo(x, -150); c.lineTo(x, -40); c.stroke(); } for (let y = -140; y < -40; y += 18) { c.beginPath(); c.moveTo(-150, y); c.lineTo(60, y); c.stroke(); }
    c.fillStyle = '#9fd0ea'; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) c.fillRect(68 + j * 27, -166 + i * 22, 20, 14);
    c.fillStyle = '#3f6fb0'; circ(c, -46, -112, 26); c.fill(); c.fillStyle = '#ffd24a'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU - Math.PI / 2, r = k % 2 ? 7 : 17; c.lineTo(-46 + Math.cos(a) * r, -112 + Math.sin(a) * r); } c.closePath(); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, -136, -70, 150, 24, 4); c.fill(); c.fillStyle = '#fff'; c.font = `17px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('한빛방송국 HBS', -61, -58);
    c.fillStyle = '#3d4652'; c.fillRect(-154, -40, 308, 6);
    c.fillStyle = '#5a7fa6'; c.fillRect(-90, -34, 100, 34); c.fillStyle = '#9fd0ea'; c.fillRect(-86, -30, 44, 30); c.fillRect(-38, -30, 44, 30);
    c.fillStyle = '#2b2f38'; rr(c, 70, -64, 70, 22, 4); c.fill(); c.fillStyle = '#ff3b4a'; c.font = `bold 14px sans-serif`; c.fillText('ON AIR', 105, -53);
    c.fillStyle = '#c9ced6'; c.fillRect(102, -196, 4, 20); c.fillStyle = '#e5484d'; circ(c, 104, -198, 3); c.fill();
  },
  publicHall(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 4, 4, 136, 12); c.fill();
    c.fillStyle = '#e8dccb'; c.fillRect(-128, -110, 256, 110);
    c.fillStyle = '#b38cf0'; c.beginPath(); c.moveTo(-136, -108); c.quadraticCurveTo(0, -170, 136, -108); c.lineTo(136, -98); c.lineTo(-136, -98); c.closePath(); c.fill();
    c.fillStyle = '#8c6ac8'; c.fillRect(-136, -100, 272, 8);
    c.fillStyle = '#2f3a55'; rr(c, -70, -88, 140, 24, 4); c.fill(); c.fillStyle = '#fff'; c.font = `17px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('공개홀 STUDIO 3', 0, -76);
    c.fillStyle = '#5a4a6a'; c.fillRect(-40, -54, 80, 54); c.fillStyle = '#ffd88a'; c.fillRect(-36, -50, 34, 50); c.fillRect(2, -50, 34, 50);
    for (const x of [-104, 74]) { c.fillStyle = '#fff'; rr(c, x, -62, 30, 42, 3); c.fill(); c.fillStyle = '#ff5d8f'; rr(c, x + 3, -59, 24, 22, 2); c.fill(); c.fillStyle = '#2b2f38'; c.fillRect(x + 5, -32, 20, 3); c.fillRect(x + 5, -26, 14, 3); }
    c.strokeStyle = '#c9402a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-70, -16); c.quadraticCurveTo(-56, -8, -44, -16); c.stroke(); c.beginPath(); c.moveTo(44, -16); c.quadraticCurveTo(56, -8, 70, -16); c.stroke();
    c.fillStyle = '#c9a74a'; for (const x of [-70, -44, 44, 70]) { c.fillRect(x - 1.5, -22, 3, 22); circ(c, x, -22, 3); c.fill(); }
  },
  adTower(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 6, 4, 132, 12); c.fill();
    c.fillStyle = '#3d4652'; c.fillRect(-122, -182, 244, 182);
    c.fillStyle = '#2b2f38'; c.fillRect(-112, -176, 224, 112);
    c.fillStyle = '#9fd0ea'; for (let j = 0; j < 8; j++) c.fillRect(-110 + j * 28, -54, 20, 20);
    c.fillStyle = '#5a7fa6'; c.fillRect(-30, -30, 60, 30); c.fillStyle = '#9fd0ea'; c.fillRect(-26, -26, 24, 26); c.fillRect(2, -26, 24, 26);
    c.fillStyle = '#ffd24a'; rr(c, -60, -62, 120, 6, 2); c.fill();
  },
  dmcEntrance(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 2, 3, 70, 9); c.fill();
    c.fillStyle = '#c9ced6'; c.fillRect(-64, -60, 128, 60); c.fillStyle = '#3d4652'; c.fillRect(-52, -50, 104, 50);
    c.fillStyle = '#5d6266'; for (let k = 0; k < 6; k++) c.fillRect(-48, -44 + k * 8, 96, 4);
    c.fillStyle = '#e8eef3'; c.beginPath(); c.moveTo(-70, -60); c.quadraticCurveTo(0, -96, 70, -60); c.closePath(); c.fill();
    c.fillStyle = '#2f3a55'; rr(c, -60, -112, 120, 26, 5); c.fill();
    c.fillStyle = '#fff'; c.font = `13px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('디지털미디어시티역', 0, -99);
    for (const [x, col, t] of [[-46, '#cd7c2f', '6'], [-28, '#77c4a3', '경'], [-10, '#0090d2', '공']]) { c.fillStyle = col; circ(c, x, -76, 7); c.fill(); c.fillStyle = '#fff'; c.font = `bold 9px ${KFONT}`; c.fillText(t, x, -75.5); }
  },
  obVan(c) {
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 3, 80, 8); c.fill();
    c.fillStyle = '#f4f6f8'; rr(c, -76, -58, 120, 54, 6); c.fill(); c.fillStyle = '#e8eef3'; c.beginPath(); c.moveTo(44, -48); c.lineTo(62, -48); c.lineTo(76, -26); c.lineTo(76, -4); c.lineTo(44, -4); c.closePath(); c.fill();
    c.fillStyle = '#9fd0ea'; c.beginPath(); c.moveTo(50, -44); c.lineTo(60, -44); c.lineTo(70, -28); c.lineTo(50, -28); c.closePath(); c.fill();
    c.fillStyle = '#3f6fb0'; c.fillRect(-76, -30, 152, 8); c.fillStyle = '#ffd24a'; c.fillRect(-76, -22, 152, 3);
    c.fillStyle = '#2f3a55'; c.font = `bold 13px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HBS', -40, -44); c.font = `12px ${KFONT}`; c.fillText('중계차', 6, -44);
    c.fillStyle = '#2b2f38'; for (const x of [-50, 50]) { circ(c, x, -4, 10); c.fill(); c.fillStyle = '#9aa7b5'; circ(c, x, -4, 4); c.fill(); c.fillStyle = '#2b2f38'; }
    c.fillStyle = '#9aa7b5'; c.fillRect(-36, -70, 6, 12); c.save(); c.translate(-33, -78); c.rotate(-.5); c.fillStyle = '#e8eef3'; ell(c, 0, 0, 18, 7); c.fill(); c.strokeStyle = '#9aa7b5'; c.lineWidth = 1.4; c.stroke(); c.fillStyle = '#5d6b7a'; c.fillRect(-1, -12, 2, 12); c.restore();
  },
  camRig(c) {
    c.fillStyle = 'rgba(0,0,0,.16)'; ell(c, 0, 2, 22, 5); c.fill();
    c.strokeStyle = '#3d4652'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -30); c.lineTo(-16, 0); c.moveTo(0, -30); c.lineTo(16, 0); c.moveTo(0, -30); c.lineTo(2, 0); c.stroke();
    c.fillStyle = '#2b2f38'; rr(c, -16, -50, 30, 20, 4); c.fill(); c.fillStyle = '#3d4652'; rr(c, 12, -47, 14, 14, 3); c.fill();
    c.fillStyle = '#5ad1ff'; circ(c, 25, -40, 4); c.fill(); c.fillStyle = '#e5484d'; circ(c, -10, -46, 2); c.fill();
    c.fillStyle = '#5d6b7a'; c.fillRect(-12, -58, 18, 6);
  },
  outdoorStage(c) {
    c.fillStyle = 'rgba(30,40,60,.2)'; ell(c, 0, 4, 146, 12); c.fill();
    c.fillStyle = '#3d4652'; c.fillRect(-140, -30, 280, 30); c.fillStyle = '#5d6b7a'; c.fillRect(-140, -34, 280, 6);
    c.fillStyle = '#2b2f38'; for (let k = 0; k < 7; k++) c.fillRect(-134 + k * 44, -28, 30, 2);
    c.strokeStyle = '#9aa7b5'; c.lineWidth = 3; for (const x of [-134, 134]) { c.beginPath(); c.moveTo(x, -34); c.lineTo(x, -166); c.stroke(); }
    c.beginPath(); c.moveTo(-134, -166); c.lineTo(134, -166); c.stroke();
    c.lineWidth = 1; for (let x = -134; x < 134; x += 12) { c.beginPath(); c.moveTo(x, -166); c.lineTo(x + 12, -158); c.lineTo(x + 12, -166); c.stroke(); }
    c.fillStyle = '#1f2a3a'; c.fillRect(-96, -140, 192, 96);
    for (const [x, col] of [[-110, '#ff5d8f'], [-60, '#ffd24a'], [60, '#5ad1c8'], [110, '#b38cf0']]) { c.fillStyle = '#2b2f38'; rr(c, x - 7, -164, 14, 12, 3); c.fill(); c.fillStyle = col; circ(c, x, -151, 4); c.fill(); }
    c.fillStyle = '#2b2f38'; for (const x of [-124, 112]) { rr(c, x, -70, 14, 36, 3); c.fill(); c.fillStyle = '#5d6b7a'; circ(c, x + 7, -60, 4); c.fill(); circ(c, x + 7, -44, 5); c.fill(); c.fillStyle = '#2b2f38'; }
  },
  ringLight(c) {
    c.fillStyle = 'rgba(0,0,0,.16)'; ell(c, 0, 2, 18, 4); c.fill();
    c.strokeStyle = '#3d4652'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -46); c.lineTo(-12, 0); c.moveTo(0, -46); c.lineTo(12, 0); c.moveTo(0, -46); c.lineTo(0, -66); c.stroke();
    c.strokeStyle = '#fffbe8'; c.lineWidth = 5; c.beginPath(); c.arc(0, -66, 12, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(255,236,160,.6)'; c.lineWidth = 1.4; c.beginPath(); c.arc(0, -66, 15.5, 0, TAU); c.stroke();
    c.fillStyle = '#2b2f38'; rr(c, -4, -73, 8, 14, 2); c.fill();
  },
  turbineTower(c) {
    c.fillStyle = 'rgba(0,0,0,.14)'; ell(c, 0, 2, 12, 4); c.fill();
    c.fillStyle = '#e8eef3'; c.beginPath(); c.moveTo(-6, 0); c.lineTo(-2.4, -140); c.lineTo(2.4, -140); c.lineTo(6, 0); c.closePath(); c.fill();
    c.fillStyle = '#c9ced6'; c.fillRect(1, -140, 1.4, 140); c.fillStyle = '#f4f6f8'; rr(c, -6, -146, 16, 9, 3); c.fill();
  },
  eoksaeClump(c, o) {
    const r = rng(o.seed || 7);
    for (let i = 0; i < 14; i++) {
      const x = (r() - .5) * 60, h = 30 + r() * 22, lean = (r() - .5) * 10;
      c.strokeStyle = '#9a9a6a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + lean * .4, -h * .6, x + lean, -h); c.stroke();
      c.fillStyle = 'rgba(244,240,228,.95)'; c.save(); c.translate(x + lean, -h); c.rotate(lean / 40); ell(c, 0, -5, 3.4, 8); c.fill(); c.restore();
    }
  }
});

// lửng chó: lon ton đi, đứng yên thì ngồi khịt mũi
Object.assign(ART, {
  raccoon(c, t, moving) {
    const k = moving ? Math.sin(t * 9) : 0, sn = moving ? 0 : Math.sin(t * 3) * .8;
    c.fillStyle = 'rgba(0,0,0,.18)'; ell(c, 0, 1, 15, 4); c.fill();
    c.fillStyle = '#6a5848'; for (const [x, d] of [[-9, k], [-3, -k], [5, k], [10, -k]]) { rr(c, x - 1.6, -6 + Math.abs(d) * -1, 3.4, 7, 1.4); c.fill(); }
    c.fillStyle = '#9a8670'; ell(c, -1, -10, 14, 8); c.fill();
    c.fillStyle = '#7a6656'; c.beginPath(); c.moveTo(-13, -12); c.quadraticCurveTo(-24, -14 + k * 2, -22, -4); c.quadraticCurveTo(-16, -8, -12, -8); c.closePath(); c.fill();
    c.fillStyle = '#c9b9a2'; circ(c, 12, -14 + sn * .3, 7.4); c.fill();
    c.fillStyle = '#3d3028'; ell(c, 11, -14 + sn * .3, 6, 3.2); c.fill();
    c.fillStyle = '#9a8670'; c.beginPath(); c.moveTo(7, -19); c.lineTo(8, -25); c.lineTo(12, -20); c.closePath(); c.fill(); c.beginPath(); c.moveTo(13, -20); c.lineTo(16, -25); c.lineTo(17, -18); c.closePath(); c.fill();
    c.fillStyle = '#fff'; circ(c, 10, -14.6 + sn * .3, 1.3); c.fill(); circ(c, 15, -14.6 + sn * .3, 1.3); c.fill(); c.fillStyle = '#1f1a16'; circ(c, 10.3, -14.4 + sn * .3, .8); c.fill(); circ(c, 15.3, -14.4 + sn * .3, .8); c.fill();
    c.fillStyle = '#2b2018'; circ(c, 19 + sn * .3, -12.4, 1.6); c.fill();
  }
});
