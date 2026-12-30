// Làng Hoa Anh Đào: bản đồ, va chạm, vẽ, camera, hạt hiệu ứng
const World = (() => {
  const PATHS = [
    [[1000, 1300], [1000, 1120], [1000, 820]],
    [[870, 690], [700, 700], [520, 725], [480, 770]],
    [[1000, 560], [1010, 450], [1090, 410], [1170, 425]],
    [[1140, 690], [1350, 655], [1520, 670], [1550, 720]],
    [[1090, 800], [1250, 930], [1420, 1060], [1440, 1090]],
    [[1440, 1080], [1700, 1045], [2000, 1045]]
  ];
  const PLAZA = { x: 1000, y: 690, r: 150 };
  const POND = { x: 980, y: 300, rx: 200, ry: 95 };
  const STREAM = [[800, 270], [720, 210], [660, 160], [640, 100]];
  const PADDY = { x: 1450, y: 190, w: 430, h: 225 };

  const objs = [];   // vật tĩnh (có sprite)
  const rects = [];  // va chạm hình chữ nhật [x,y,w,h]
  const circs = [];  // va chạm hình tròn [x,y,r]
  const signs = [];  // vật đọc được
  const npcs = [];
  const gates = [];  // cổng sang vùng khác
  const parts = [];
  const cars = [];  // xe chạy trên đường (Vùng 3)
  const dyn = [];   // vật vẽ lại mỗi khung hình: đèn giao thông, kim đồng hồ
  const TL = { t: 0 };
  let REV = 0; // tăng mỗi lần dựng lại bản đồ
  let pet, ground, GS = 1, S = 1, RID = 'village', WW = 2000, WH = 1300, B = { x0: 55, x1: 1945, y0: 200, y1: 1255 };
  const sprites = {};

  function add(kind, x, y, o = {}) { objs.push({ kind, x, y, o }); }
  const T = (k, x, y, r) => { add('tree', x, y, { k, seed: (x * 7 + y * 13) | 0 }); circs.push([x, y - 2, r]); };
  const SG = (id, x, y, text) => { if (text) { add('signPost', x, y, { text }); circs.push([x, y - 2, 6]); } signs.push({ type: 'sign', id, x, y }); };
  const N = (id, x, y, dir = 'down') => npcs.push({ type: 'npc', id, x, y, dir, look: LOOK[id], t: Math.random() * 9 });

  function layoutVillage() {
    // nhà
    add('hanok', 430, 690, { w: 250, sign: '하숙집' }); rects.push([300, 610, 260, 80]);
    add('tin', 1580, 640, { w: 210, roof: '#3d7fc1' }); rects.push([1468, 585, 224, 55]);
    add('hanok', 1460, 1030, { w: 300, sign: '마을 회관', doors: true, wallH: 66, roofH: 64 }); rects.push([1300, 945, 320, 85]);
    add('tin', 650, 1010, { w: 190, roof: '#e07b39' }); rects.push([548, 958, 204, 52]);
    add('tin', 300, 1000, { w: 170, roof: '#4a9a5b' }); rects.push([208, 948, 184, 52]);
    add('hanok', 700, 480, { w: 200 }); rects.push([590, 412, 220, 68]);
    add('pavilion', 1275, 405); rects.push([1212, 380, 126, 25]);
    // cây
    T('big', 1000, 640, 24);
    for (const [x, y] of [[915, 880], [1085, 905], [915, 1010], [1085, 1030], [760, 250], [1195, 215], [830, 440], [850, 560], [1160, 560], [560, 600], [200, 700], [1760, 560], [1250, 560]]) T('cherry', x, y, 9);
    for (const [x, y] of [[1240, 1130], [1690, 1150], [1720, 960], [1250, 985], [120, 1150], [400, 1180], [1880, 820], [1880, 680]]) T('pine', x, y, 9);
    for (const [x, y] of [[1400, 770], [1720, 760], [560, 880], [250, 850]]) T('persimmon', x, y, 8);
    for (let x = 70; x < 1950; x += 72) if (x < 590 || x > 700) T(x % 3 ? 'pine' : 'cherry', x + (x % 5) * 3, 178 + (x % 4) * 4, 0);
    for (let y = 250; y < 1260; y += 78) { T('pine', 34, y, 0); if (Math.abs(y - 1045) > 60) T('pine', 1968, y + 20, 0); }
    for (let x = 80; x < 1960; x += 76) if (Math.abs(x - 1000) > 70) T(x % 2 ? 'pine' : 'cherry', x, 1292, 0);
    for (const [x, y, s] of [[380, 770, 1], [1660, 710, 2], [760, 640, 3], [1220, 820, 4], [130, 420, 5], [300, 440, 6], [1350, 480, 7], [1800, 1180, 8], [560, 1150, 9], [1130, 470, 10]]) add('tree', x, y, { k: 'bush', seed: s });
    // đồ vật
    add('busStop', 1090, 1185); rects.push([1034, 1170, 112, 16]);
    add('vending', 1165, 1180); rects.push([1149, 1168, 32, 14]);
    add('mailbox', 905, 790); circs.push([905, 788, 9]);
    add('jars', 1450, 695); rects.push([1404, 672, 92, 26]);
    add('bench', 905, 700); rects.push([877, 688, 56, 12]);
    add('lanternPost', 1890, 1000); circs.push([1890, 998, 5]);
    add('lanternPost', 1890, 1110); circs.push([1890, 1108, 5]);
    add('scarecrow', 1660, 320);
    add('fence', 1665, 438, { len: 430 });
    add('wall', 300, 770, { len: 110 }); rects.push([245, 752, 110, 20]);
    add('wall', 720, 790, { len: 90 }); rects.push([675, 772, 90, 20]);
    add('lamp', 1045, 1100); circs.push([1045, 1098, 5]);
    add('lamp', 955, 860); circs.push([955, 858, 5]);
    add('flowers', 880, 850, { seed: 3 }); rects.push([848, 838, 64, 16]);
    add('flowers', 1120, 850, { seed: 8 }); rects.push([1088, 838, 64, 16]);
    add('flowers', 1640, 760, { seed: 11 });
    // biển hiệu đọc được
    SG('x_bus', 935, 1240, '정류장');
    SG('x_maeul', 940, 1095, '벚꽃 마을');
    SG('x_hasuk', 355, 712);
    SG('x_yeonmot', 770, 385, '연못');
    SG('x_uche', 905, 792);
    SG('x_hoegwan', 1580, 1048);
    SG('x_sijang', 1800, 1020, '시장 →');
    SG('x_japangi', 1165, 1182);
    SG('x_kkot', 1120, 852);
    SG('x_namu', 1000, 660);
    // nhân vật
    N('kim', 1080, 735); N('minjun', 1170, 432); N('jiwoo', 1535, 712); N('ajumma', 505, 742); N('ijang', 1400, 1085);
    gates.push({ type: 'gate', id: 'go_market', to: 'market', x: 1922, y: 1050, label: 'Khu chợ →', lx: -24, ly: 112, arrow: '→', act: 'Đi chợ' });
    pet = { type: 'pet', kind: 'cat', id: 'x_goyangi', x: 820, y: 760, home: [840, 740, 170], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Chợ: dãy cửa hàng phía bắc, hàng sạp giữa phố, kênh và công viên phía nam
  const SHOPS = [
    [380, 200, 150, 'pyeon', '편의점', '#f4f6f8', ['#2bb35a', '#fff'], '#2f5d9e'],
    [610, 180, 140, 'bakery', '빵집', '#fbe9d0', ['#c98a3f', '#fff6e0'], '#8a5a3a', '#ffe9b8'],
    [860, 240, 160, 'resto', '맛나 식당', '#f2ead9', ['#d9483b', '#fff'], '#d9483b'],
    [1120, 180, 145, 'pharm', '약국', '#eef6ef', ['#2bb35a', '#fff'], '#fff', '#2bb35a'],
    [1370, 220, 170, 'bank', '은행', '#e9e2d4', null, '#2f5d9e'],
    [1610, 170, 140, 'flower', '꽃집', '#fde6ee', ['#ff7ab0', '#fff'], '#ff7ab0'],
    [1880, 230, 150, 'office', '시장 관리실', '#e4e9ef', ['#3f8ee0', '#fff'], '#2b2230']
  ];
  const STALLS = [
    [420, 170, 'fruit', '과일', ['#e5484d', '#fff']],
    [640, 150, 'veg', '채소', ['#2bb35a', '#fff']],
    [860, 160, 'tteok', '떡', ['#ff7ab0', '#fff']],
    [1080, 150, 'fish', '생선', ['#3f8ee0', '#fff']],
    [1330, 190, 'clothes', '옷', ['#b38cf0', '#fff']]
  ];
  const CANAL = { y0: 985, y1: 1065, bx0: 1452, bx1: 1548 };
  function layoutMarket() {
    for (const [x, w, h, kind, sign, col, awn, sb, sf] of SHOPS) add('shopFront', x, 440, { w, h, kind, sign, col, awn, sb, sf });
    add('arch', 150, 520, { text: '벚꽃 시장' }); rects.push([74, 506, 16, 16], [214, 506, 16, 16]);
    for (const [x, w, goods, sign, awn] of STALLS) { add('stall', x, 760, { w, goods, sign, awn, seed: x }); rects.push([x - w / 2, 716, w, 46]); }
    add('cart', 1560, 770); rects.push([1512, 752, 96, 22]);
    add('tent', 1820, 762); rects.push([1740, 726, 160, 38]);
    for (const [x, y, s] of [[1760, 862, 1], [1880, 870, 2]]) { add('ptable', x, y, { seed: s }); rects.push([x - 28, y - 14, 56, 18]); }
    for (const [x, y, s] of [[300, 905, 1], [760, 915, 2], [1210, 905, 3], [1660, 935, 4]]) { add('planter', x, y, { seed: s }); rects.push([x - 24, y - 16, 48, 18]); }
    add('crates', 300, 770, { seed: 4 }); rects.push([274, 752, 52, 20]);
    add('crates', 1450, 780, { seed: 7 }); rects.push([1424, 762, 52, 20]);
    for (const x of [560, 1250, 1990]) { add('lamp', x, 950); circs.push([x, 948, 5]); }
    add('lanternPost', 300, 610); circs.push([300, 608, 5]);
    add('lanternPost', 1985, 612); circs.push([1985, 610, 5]);
    // cây và nền xa phía bắc
    for (let x = 40; x < 300; x += 46) T('pine', x, 300 + (x % 3) * 30, 0);
    for (let x = 2010; x < 2200; x += 50) T(x % 2 ? 'cherry' : 'pine', x, 330 + (x % 4) * 20, 0);
    for (const [x, y] of [[240, 965], [1000, 965], [1760, 965], [2110, 790], [70, 760]]) T('cherry', x, y, 9);
    for (const [x, y] of [[560, 1130], [880, 1160], [1270, 1120], [1930, 1140], [180, 1150]]) T('willow', x, y, 8);
    add('bench', 1700, 1125); rects.push([1672, 1113, 56, 12]);
    add('bench', 1080, 1140); rects.push([1052, 1128, 56, 12]);
    add('flowers', 700, 1110, { seed: 21 }); add('flowers', 1620, 1150, { seed: 22 });
    for (let x = 40; x < 2200; x += 70) T(x % 3 ? 'willow' : 'cherry', x + (x % 4) * 4, 1205, 0);
    // biển hiệu đọc được
    SG('k_ipgu', 262, 560, '입구');
    for (const [id, x] of [['k_pyeon', 380], ['k_ppangjip', 610], ['k_yakguk', 1120], ['k_eunhaeng', 1370], ['k_kkotjip', 1610]]) SG(id, x, 452);
    SG('k_chaeso', 640, 772); SG('k_saengseon', 1080, 772); SG('k_hotteok', 1560, 782);
    SG('k_dari', 1420, 962, '다리');
    SG('k_deung', 300, 612);
    // người bán
    N('fruit', 420, 795); N('tteok', 860, 795); N('soyeon', 1330, 795); N('sikdang', 860, 470); N('choi', 1880, 470);
    gates.push({ type: 'gate', id: 'go_village', to: 'village', x: 150, y: 498, label: '← Về làng', lx: 0, ly: 150, arrow: '←', act: 'Về làng' });
    gates.push({ type: 'gate', id: 'go_school', to: 'school', x: 2128, y: 560, label: 'Trường học →', lx: -44, ly: 104, arrow: '→', act: 'Đến trường' });
    pet = { type: 'pet', kind: 'dog', id: 'k_ganggaji', x: 1150, y: 880, home: [1150, 880, 190], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }


  // Trường tiếng Hàn: dãy nhà phía bắc (thư viện, hiệu sách, trường, quán cà phê, ga), đường có xe chạy, công viên và chung cư phía nam
  const ROAD = { y0: 870, y1: 990, cx0: 1500, cx1: 1580 };
  const YARD = { x0: 815, x1: 1385, y0: 470, y1: 770, g0: 1060, g1: 1140 };
  function layoutSchool() {
    add('library', 300, 470); add('shopFront', 575, 470, { w: 170, h: 160, kind: 'books', sign: '서점', col: '#eef1f6', awn: ['#3f8ee0', '#fff'], sb: '#2f5d9e' });
    add('school', 1100, 470);
    add('shopFront', 1620, 470, { w: 170, h: 160, kind: 'cafe', sign: '카페', col: '#f2e6d0', awn: ['#6b4a2e', '#f2e6d0'], sb: '#6b4a2e', sf: '#ffe9b8' });
    add('station', 1930, 470);
    dyn.push({ x: 1100, y: 470.5, f: c => ART.schoolClockHands(c, 1100, 260, new Date()) });
    // sân trường: rào, cổng, cột cờ, bục, khung thành
    for (let y = YARD.y0 + 45; y <= YARD.y1; y += 45) { add('schoolFence', YARD.x0, y, { v: 1, len: 45 }); add('schoolFence', YARD.x1, y, { v: 1, len: 45 }); }
    for (const [a, b] of [[YARD.x0, YARD.g0 - 8], [YARD.g1 + 8, YARD.x1]]) for (let x = a; x < b; x += 60) { const e = Math.min(b, x + 60); add('schoolFence', (x + e) / 2, YARD.y1, { len: e - x }); }
    rects.push([YARD.x0 - 4, 480, 8, YARD.y1 - 476], [YARD.x1 - 4, 480, 8, YARD.y1 - 476], [YARD.x0, YARD.y1 - 6, YARD.g0 - YARD.x0, 10], [YARD.g1, YARD.y1 - 6, YARD.x1 - YARD.g1, 10]);
    add('gatePillar', YARD.g0 - 8, YARD.y1 + 2, { text: '한국어학교' }); add('gatePillar', YARD.g1 + 8, YARD.y1 + 2, {});
    circs.push([YARD.g0 - 8, YARD.y1, 12], [YARD.g1 + 8, YARD.y1, 12]);
    add('flagpole', 1330, 560); circs.push([1330, 558, 12]);
    add('podium', 1210, 540); rects.push([1158, 526, 104, 16]);
    add('goalpost', 900, 610); rects.push([860, 604, 80, 8]);
    T('ginkgo', 850, 520, 8); T('cherry', 1360, 720, 0); T('cherry', 845, 740, 0);
    add('booth', 1240, 802); rects.push([1212, 786, 56, 18]);
    // vỉa hè phía bắc
    for (const x of [250, 470, 690, 1460, 1780, 2090]) T('ginkgo', x, 858, 7);
    for (const x of [60, 2110, 2150]) T('pine', x, 520, 0);
    T('ginkgo', 2090, 600, 8); T('ginkgo', 720, 560, 8);
    for (const x of [380, 1700, 2010]) { add('lamp', x, 856); circs.push([x, 854, 5]); }
    add('bench', 470, 560); rects.push([442, 548, 56, 12]);
    add('flowers', 1700, 560, { seed: 31 });
    // phía nam đường: trạm xe buýt, công viên, chung cư
    add('busStop', 900, 1032); rects.push([844, 1018, 112, 16]);
    add('apartment', 290, 1250, { w: 300, h: 220, col: '#eae2d6', no: '101' }); rects.push([140, 1030, 300, 220]);
    add('apartment', 1960, 1250, { w: 300, h: 220, col: '#dfe6ee', no: '102' }); rects.push([1810, 1030, 300, 220]);
    add('bikes', 680, 1070); rects.push([616, 1056, 128, 16]);
    add('flowerbed', 1150, 1115, { seed: 5 }); rects.push([1096, 1100, 108, 22]);
    for (const [x, y] of [[560, 1200], [1430, 1220], [1700, 1100], [1000, 1220]]) T('cherry', x, y, 9);
    for (const [x, y] of [[520, 1060], [1300, 1060], [1650, 1210], [800, 1230]]) T('ginkgo', x, y, 8);
    add('bench', 1350, 1150); rects.push([1322, 1138, 56, 12]);
    add('bench', 830, 1140); rects.push([802, 1128, 56, 12]);
    add('hedge', 1150, 1262, { len: 1300 });
    add('lamp', 1250, 1040); circs.push([1250, 1038, 5]);
    // biển hiệu đọc được
    SG('z_hakgyo', YARD.g0 - 8, YARD.y1 + 4);
    SG('z_seojeom', 575, 482);
    SG('z_unjang', 980, 740, '운동장');
    SG('z_taegeukgi', 1330, 562);
    SG('z_sinho', 1490, 864);
    SG('z_hoengdan', 1640, 862, '횡단보도');
    SG('z_bomyeok', 1990, 484);
    SG('z_chulgu', 2080, 520, '출구');
    SG('z_apateu', 480, 1030, '아파트');
    SG('z_hwadan', 1150, 1124);
    // đèn giao thông (vẽ động)
    dyn.push({ x: 1490, y: 864, f: c => { const s = lightState(); c.save(); c.translate(1490, 864); ART.trafficPole(c, { car: -1 }); c.restore(); ART.lights(c, 1490, 864, s.car, s.walk, -1); } });
    dyn.push({ x: 1590, y: 1000, f: c => { const s = lightState(); c.save(); c.translate(1590, 1000); ART.trafficPole(c, { car: 1 }); c.restore(); ART.lights(c, 1590, 1000, s.car, s.walk, 1); } });
    circs.push([1490, 862, 6], [1590, 998, 6]);
    // xe: làn đi sang phải (y 922) và làn đi sang trái (y 978)
    const CV = [['car', '#e5484d'], ['taxi', '#ff9f43'], ['bus', '#2bb35a'], ['car', '#3f8ee0'], ['car', '#f4f6f8'], ['taxi', '#ff9f43'], ['car', '#4a4f5a']];
    CV.forEach(([kind, col], i) => { const dir = i % 2 ? -1 : 1; cars.push({ kind, col, dir, x: 120 + i * 330, y: dir > 0 ? 922 : 978, v: kind === 'bus' ? 80 : 105 + (i % 3) * 12, half: kind === 'bus' ? 70 : 40 }); });
    // nhân vật
    N('yuki', 300, 532); N('lee', 1030, 528); N('kang', 1240, 612); N('guard', 1180, 822); N('junho', 1860, 540);
    gates.push({ type: 'gate', id: 'go_market', to: 'market', x: 60, y: 820, label: '← Khu chợ', lx: 44, ly: 100, arrow: '←', act: 'Về chợ' });
    gates.push({ type: 'gate', id: 'go_river', to: 'river', x: 2140, y: 820, label: 'Sông Hàn →', lx: -44, ly: 100, arrow: '→', act: 'Ra sông Hàn' });
    pet = { type: 'pet', kind: 'pigeon', id: 'z_bidulgi', x: 1000, y: 1160, home: [1020, 1160, 190], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }
  function lightState() {
    const p = TL.t % 16;
    return { car: p < 9 ? 'green' : p < 10.5 ? 'yellow' : 'red', walk: p >= 11 && p < 15.5 };
  }
  function onCrosswalk(b, m = 0) { return b.y > ROAD.y0 - 12 - m && b.y < ROAD.y1 + 12 + m && b.x > ROAD.cx0 - m && b.x < ROAD.cx1 + m; }
  function updateCars(dt, P) {
    TL.t += dt;
    const L = lightState(), stopAll = L.car !== 'green' || onCrosswalk(P, 6);
    for (const car of cars) {
      const front = car.x + car.dir * car.half;
      let step = car.v * dt * car.dir;
      const line = car.dir > 0 ? ROAD.cx0 - 12 : ROAD.cx1 + 12;
      const before = car.dir > 0 ? front <= line : front >= line;
      if (stopAll && before && (car.dir > 0 ? front + step > line - 2 : front + step < line + 2)) step = 0;
      for (const o of cars) {
        if (o === car || o.y !== car.y) continue;
        const gap = car.dir > 0 ? (o.x - o.half) - front : front - (o.x + o.half);
        if (gap >= 0 && gap < 18 + Math.abs(step)) { step = 0; break; }
      }
      car.x += step; car.moving = step !== 0;
      if (car.dir > 0 && car.x - car.half > WW + 60) car.x = -car.half - 60 - Math.random() * 200;
      if (car.dir < 0 && car.x + car.half < -60) car.x = WW + car.half + 60 + Math.random() * 200;
    }
  }

  // Công viên sông Hàn: dãy quầy phía bắc, đường xe đạp, bãi cỏ có đài phun nước, lối đi gỗ, lan can, sông có cầu và bến thuyền
  const PIER = { x0: 1898, x1: 2002, y1: 1072 };
  const RB = { x: 700 };
  const CRUISE = { kind: 'boat', o: { col: '#e5484d', w: 200, big: true } };
  function layoutRiver() {
    add('shopFront', 650, 470, { w: 160, h: 130, kind: 'pyeon', sign: '매점', col: '#f4f6f8', awn: ['#ff9f43', '#fff'], sb: '#2f5d9e' }); rects.push([570, 430, 160, 40]);
    add('aidTent', 1000, 470); rects.push([922, 440, 156, 30]);
    add('infoCenter', 1500, 470); rects.push([1390, 420, 220, 50]);
    // cây phía bắc
    for (let x = 30; x < 2400; x += 76) T(x % 3 ? 'pine' : 'cherry', x + (x % 5) * 4, 400 + (x % 4) * 6, 0);
    for (const x of [140, 300, 820, 1210, 1320, 1720, 2280]) T('cherry', x, 452, 0);
    for (const x of [460, 1860, 2070]) T('willow', x, 452, 0);
    // bãi cỏ
    add('fountainBase', 1200, 700); rects.push([1100, 676, 200, 38]);
    dyn.push({ x: 1200, y: 701, f: c => ART.fountainWater(c, 1200, 700, performance.now() / 1000) });
    add('domeTent', 1780, 660, { col: '#ff9f43', mat: '#3f8ee0' }); rects.push([1738, 646, 84, 16]);
    add('domeTent', 1950, 720, { col: '#2bb35a', mat: '#ffd24a' }); rects.push([1908, 706, 84, 16]);
    for (const [x, y] of [[560, 610], [790, 620]]) { add('kioskBench', x, y); rects.push([x - 30, y - 14, 60, 14]); }
    add('busk', 930, 735); rects.push([906, 724, 54, 12]);
    dyn.push({ x: 560, y: 724, f: c => { c.fillStyle = '#8a5a3a'; c.fillRect(557, 708, 6, 16); c.fillStyle = '#e5484d'; circ(c, 560, 712, 5); c.fill(); ART.kiteFly(c, 560, 708, performance.now() / 1000); } });
    circs.push([560, 720, 6]);
    for (const [x, y] of [[300, 770], [1560, 610], [2200, 640]]) T('cherry', x, y, 9);
    for (const x of [150, 1000, 1450, 2250]) T('willow', x, 842, 8);
    add('flowers', 1060, 822, { seed: 41 }); add('flowers', 1340, 822, { seed: 42 });
    // lối đi gỗ ven sông
    add('trashBin', 1380, 872); circs.push([1380, 866, 10]);
    for (const x of [650, 1250, 1720]) { add('bench', x, 895); rects.push([x - 28, 883, 56, 12]); }
    for (const x of [200, 900, 1560, 2150]) { add('lamp', x, 898); circs.push([x, 896, 5]); }
    for (let x = 0; x < PIER.x0 - 10; x += 120) { const e = Math.min(PIER.x0 - 10, x + 120); add('railing', (x + e) / 2, 935, { len: e - x }); }
    for (let x = PIER.x1 + 10; x < 2400; x += 120) { const e = Math.min(2400, x + 120); add('railing', (x + e) / 2, 935, { len: e - x }); }
    rects.push([0, 926, PIER.x0 - 6, 10], [PIER.x1 + 6, 926, 2400 - PIER.x1, 10]);
    add('warnSign', 1640, 925); circs.push([1640, 922, 6]);
    // sông: cầu, thuyền neo, du thuyền
    add('bridge', 300, 1150, { len: 212 });
    add('boat', 2110, 1058, { col: '#3f8ee0', w: 150, big: true });
    dyn.push({ get x() { return RB.x; }, y: 1128, f: c => {
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.lineCap = 'round';
      for (let i = 1; i < 5; i++) { const wx = RB.x - 100 - i * 26; c.globalAlpha = 1 - i * .2; c.beginPath(); c.moveTo(wx, 1124 - i * 3); c.lineTo(wx - 18, 1124 - i * 5); c.moveTo(wx, 1132 + i * 2); c.lineTo(wx - 18, 1134 + i * 4); c.stroke(); }
      c.globalAlpha = 1; const sp = spriteOf(CRUISE); c.drawImage(sp.cv, RB.x + sp.bx, 1128 + sp.by, sp.bw, sp.bh);
    } });
    // biển hiệu đọc được
    SG('h_gongwon', 210, 588, '한강 공원');
    SG('h_jajeongeogil', 380, 580, '자전거 길');
    SG('h_maejeom', 650, 482);
    SG('h_annaeso', 1500, 482);
    SG('h_bunsu', 1200, 742);
    SG('h_yeon', 560, 724);
    SG('h_tenteu', 1780, 672);
    SG('h_sseuregi', 1380, 872);
    SG('h_geumji', 1640, 925);
    SG('h_hangang', 1100, 912, '한강');
    SG('h_yuramseon', 2040, 1056);
    // nhân vật
    N('oh', 480, 700); N('hyun', 880, 728); N('nurse', 1000, 530); N('min', 1500, 530); N('sora', 1950, 1000);
    gates.push({ type: 'gate', id: 'go_school', to: 'school', x: 60, y: 600, label: '← Trường học', lx: 44, ly: 100, arrow: '←', act: 'Về trường' });
    gates.push({ type: 'gate', id: 'go_beach', to: 'beach', x: 2340, y: 530, label: 'Biển Haeundae →', lx: -60, ly: 100, arrow: '→', act: 'Ra biển' });
    pet = { type: 'pet', kind: 'ducks', id: 'h_ori', x: 1450, y: 790, home: [1450, 780, 170], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Bãi biển Haeundae: khách sạn, bưu điện, quán, quầy vé phía bắc; vỉa hè, lối gỗ, bãi cát, biển; đê chắn sóng có hải đăng và bến cảng phía đông
  const SHORE = 915, BW = { x0: 2150, x1: 2262, y1: 1040 };
  function layoutBeach() {
    add('hotelTall', 480, 470); rects.push([350, 430, 260, 40]);
    add('postOffice', 1000, 470); rects.push([895, 430, 210, 40]);
    add('mailbox', 1132, 500); circs.push([1132, 498, 9]);
    add('shopFront', 1400, 470, { w: 170, h: 150, kind: 'resto', sign: '횟집', col: '#e9f2f6', awn: ['#3f8ee0', '#fff'], sb: '#2f5d9e' }); rects.push([1315, 430, 170, 40]);
    add('shopFront', 1660, 470, { w: 140, h: 130, kind: 'bakery', sign: '케이크', col: '#fde6ee', awn: ['#ff7ab0', '#fff'], sb: '#ff7ab0', sf: '#fff' }); rects.push([1590, 430, 140, 40]);
    add('ticketBooth', 1960, 470); rects.push([1910, 440, 100, 30]);
    for (let x = 30; x < 2400; x += 70) T(x % 3 ? 'pine' : 'cherry', x + (x % 5) * 4, 396 + (x % 4) * 6, 0);
    for (const x of [200, 730, 1200, 1530, 1830, 2110, 2330]) T('pine', x, 452, 0);
    for (const x of [250, 760, 1240, 1800, 2200]) { add('lamp', x, 550); circs.push([x, 548, 5]); }
    // bãi cát
    for (const [x, y, col] of [[380, 720, '#e5484d'], [700, 800, '#2bb35a'], [1550, 720, '#3f8ee0'], [1980, 820, '#ff9f43']]) { add('parasol', x, y, { col }); rects.push([x - 36, y - 10, 72, 12]); }
    add('lifeguard', 1800, 690); rects.push([1772, 680, 56, 12]);
    add('sandcastle', 880, 870); rects.push([848, 860, 64, 12]);
    dyn.push({ x: 1300, y: 826, f: c => ART.balloons(c, 1300, 826, performance.now() / 1000) });
    // đê chắn sóng, hải đăng, thuyền trong cảng
    add('lighthouse', 2206, 1068); circs.push([2206, 1060, 26]);
    for (const [x, y, sd] of [[2140, 950, 1], [2142, 1010, 2], [2150, 1070, 3], [2272, 960, 4], [2270, 1020, 5], [2262, 1078, 6]]) add('rockPile', x, y, { seed: sd });
    add('boat', 2330, 760, { col: '#e5484d', w: 100 });
    add('boat', 2335, 945, { col: '#2bb35a', w: 100 });
    // biển hiệu đọc được
    SG('b_haeundae', 200, 596, '해운대');
    SG('b_haebyeon', 1060, 612, '해변');
    SG('b_parasol', 700, 802);
    SG('b_morae', 880, 872);
    SG('b_jogae', 560, 900);
    SG('b_pado', 1480, 908);
    SG('b_gujodae', 1800, 692);
    SG('b_hoetjip', 1400, 482);
    SG('b_maepyoso', 1960, 482);
    SG('b_hanggu', 2120, 600, '항구');
    SG('b_deungdae', 2206, 1072);
    // nhân vật
    N('park', 480, 540); N('jung', 1000, 540); N('yuna', 1960, 540); N('dami', 1232, 812); N('captain', 2206, 790);
    gates.push({ type: 'gate', id: 'go_river', to: 'river', x: 60, y: 560, label: '← Sông Hàn', lx: 44, ly: 100, arrow: '←', act: 'Về sông Hàn' });
    gates.push({ type: 'gate', id: 'go_city', to: 'city', x: 2340, y: 520, label: 'Tàu KTX lên Seoul →', lx: -70, ly: 100, arrow: '→', act: 'Đi tàu lên Seoul' });
    pet = { type: 'pet', kind: 'gull', id: 'b_galmaegi', x: 1500, y: 860, home: [1500, 850, 200], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Phố Myeongdong: ngân hàng, quầy đổi tiền, mỹ phẩm, cửa hàng quần áo, bách hoá phía bắc; phố đi bộ có xe đồ ăn; ngã tư; quảng trường và ga tàu điện phía nam
  const CX = { x0: 1130, x1: 1270 };
  const WALK = [{ look: 'wk1', x: 300, y: 602, v: 38 }, { look: 'wk2', x: 1500, y: 608, v: -34 }, { look: 'wk3', x: 900, y: 796, v: -30 }, { look: 'wk4', x: 2000, y: 790, v: 42 }];
  function layoutCity() {
    add('bankHall', 330, 470); rects.push([195, 430, 270, 40]);
    add('exchangeBooth', 610, 470); rects.push([564, 445, 92, 25]);
    add('shopFront', 860, 470, { w: 170, h: 150, kind: 'beauty', sign: '화장품', col: '#fff0f5', awn: ['#ff9ac1', '#fff'], sb: '#ff5d8f' }); rects.push([775, 430, 170, 40]);
    add('clothesShop', 1500, 470); rects.push([1380, 430, 240, 40]);
    add('deptStore', 1990, 470); rects.push([1800, 430, 380, 40]);
    for (const [x, cols] of [[1350, ['#e5484d', '#ffd24a', '#3f8ee0']], [1650, ['#2bb35a', '#ffffff', '#2b2b30']]]) { add('clothesRack', x, 560, { cols }); rects.push([x - 40, 548, 80, 14]); }
    for (let x = 30; x < 2400; x += 64) if (x < CX.x0 - 30 || x > CX.x1 + 30) T(x % 3 ? 'ginkgo' : 'cherry', x + (x % 5) * 3, 392 + (x % 4) * 6, 0);
    for (const x of [990, 1060, 1340, 2260, 2350]) T('ginkgo', x, 470, 0);
    // phố đi bộ: xe đồ ăn, đèn, chậu cây
    for (const [x, kind, sign, roof] of [[560, 'tteok', '떡볶이', '#e5484d'], [860, 'eomuk', '어묵', '#ff9f43'], [1720, 'tteok', '떡볶이', '#e5484d'], [2020, 'eomuk', '어묵', '#2bb35a']]) {
      add('foodCart', x, 720, { kind, sign, roof }); rects.push([x - 56, 694, 112, 28]);
      dyn.push({ x, y: 721, f: c => ART.steam(c, x, 658, performance.now() / 1000) });
    }
    for (const x of [200, 1020, 1440, 1800, 2260]) { add('lamp', x, 592); circs.push([x, 590, 5]); }
    for (const [x, s] of [[380, 51], [1270, 52], [2200, 53]]) { add('planter', x, 724, { seed: s }); rects.push([x - 24, 708, 48, 18]); }
    add('bench', 1000, 735); rects.push([972, 723, 56, 12]);
    // quảng trường phía tây nam
    add('statue', 420, 960); rects.push([380, 934, 80, 28]);
    add('easel', 800, 1000); rects.push([776, 990, 48, 12]);
    for (const [x, y] of [[150, 880], [960, 880], [150, 1140], [960, 1140], [600, 1160]]) T('cherry', x, y, 9);
    for (const [x, y] of [[300, 1090], [560, 1090]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    add('flowers', 420, 1060, { seed: 61 }); add('flowers', 260, 900, { seed: 62 }); add('flowers', 700, 880, { seed: 63 });
    // phía đông nam: đồn cảnh sát, ga tàu điện, cây
    add('policeBox', 1420, 860); rects.push([1335, 822, 170, 38]);
    add('subwayEntrance', 1880, 990); rects.push([1810, 930, 140, 60]);
    for (const [x, y] of [[1600, 880], [2240, 880], [1600, 1140], [2240, 1140], [2060, 1150]]) T('ginkgo', x, y, 8);
    add('flowerbed', 2100, 1000, { seed: 7 }); rects.push([2046, 985, 108, 22]);
    add('bench', 1700, 1060); rects.push([1672, 1048, 56, 12]);
    for (const x of [1330, 1980]) { add('lamp', x, 1110); circs.push([x, 1108, 5]); }
    // người đi đường
    for (const w of WALK) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('m_myeongdong', 230, 640, '명동');
    SG('m_hwanjeonso', 610, 482);
    SG('m_hwajangpum', 860, 482);
    SG('m_baekhwajeom', 1990, 482);
    SG('m_namsan', 1200, 520, '남산 타워');
    SG('m_nojeom', 560, 732);
    SG('m_eomuk', 860, 732);
    SG('m_gwangjang', 250, 850, '광장');
    SG('m_dongsang', 420, 962);
    SG('m_pachulso', 1420, 872);
    SG('m_yeok', 1880, 1000);
    // nhân vật
    N('yoon', 330, 540); N('hana', 1880, 640); N('ara', 1500, 540); N('cho', 1420, 920); N('shin', 740, 1010);
    gates.push({ type: 'gate', id: 'go_beach', to: 'beach', x: 60, y: 640, label: '← Tàu về Busan', lx: 50, ly: 100, arrow: '←', act: 'Đi tàu về Busan' });
    gates.push({ type: 'gate', id: 'go_hanok', to: 'hanok', x: 2340, y: 640, label: 'Tàu KTX đi Jeonju →', lx: -76, ly: 100, arrow: '→', act: 'Đi tàu xuống Jeonju' });
    pet = { type: 'pet', kind: 'sparrows', id: 'm_chamsae', x: 600, y: 1050, home: [560, 1040, 170], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Làng Hanok Jeonju: dãy nhà mái ngói phía bắc (giấy hanji, quán cơm trộn, nhà nghỉ, xưởng quạt); phố đá ở giữa; sân chum tương, xích đu, cây hồng, giếng, hồ sen và đình phía nam
  const LP = { x: 1720, y: 1020, rx: 200, ry: 82 };
  const WALKH = [{ look: 'wk5', x: 500, y: 612, v: 30 }, { look: 'wk6', x: 1300, y: 700, v: -26 }, { look: 'wk7', x: 2000, y: 640, v: -34 }];
  function layoutHanok() {
    for (const [x, w, sign, o] of [[420, 230, '한지', {}], [900, 280, '비빔밥', { doors: true }], [1460, 300, '민박', { wallH: 66, roofH: 64 }], [2050, 240, '부채', {}]]) {
      add('hanok', x, 470, { w, sign, ...o }); rects.push([x - w / 2 - 6, 430, w + 12, 40]);
    }
    add('hanjiLine', 600, 560); rects.push([540, 552, 120, 10]);
    add('jars', 1130, 552); rects.push([1084, 530, 92, 24]);
    add('fanStand', 2230, 560); rects.push([2192, 548, 80, 14]);
    for (let x = 30; x < 2400; x += 66) T(x % 3 ? 'pine' : 'persimmon', x + (x % 5) * 3, 392 + (x % 4) * 6, 0);
    for (const x of [170, 660, 1190, 1720, 2290]) T('pine', x, 468, 0);
    for (const x of [260, 760, 1300, 1840, 2300]) { add('lanternPost', x, 590); circs.push([x, 588, 5]); }
    // sân chum tương và tường đá phía tây nam
    add('wall', 200, 800, { len: 240 }); rects.push([80, 782, 240, 20]);
    add('wall', 620, 800, { len: 200 }); rects.push([520, 782, 200, 20]);
    add('jars', 300, 900); rects.push([254, 876, 92, 26]);
    add('jars', 200, 960); rects.push([154, 936, 92, 26]);
    add('swing', 780, 960); rects.push([722, 952, 30, 10], [808, 952, 30, 10]);
    // cây hồng, giếng
    T('persimmon', 1040, 880, 8); T('persimmon', 1190, 1000, 8); T('persimmon', 900, 1120, 8);
    dyn.push({ x: 1040, y: 881, f: c => ART.kite(c, 1052, 790, performance.now() / 1000) });
    add('well', 1390, 900); circs.push([1390, 894, 36]);
    add('wall', 1390, 800, { len: 180 }); rects.push([1300, 782, 180, 20]);
    // hồ sen và đình
    add('pavilion', 2150, 930); rects.push([2087, 905, 126, 25]);
    add('fanStand', 2000, 1000); rects.push([1962, 988, 80, 14]);
    for (const [x, y] of [[1480, 1130], [1960, 1140], [2300, 1060], [2290, 800], [1980, 820]]) T('pine', x, y, 9);
    for (const [x, y] of [[100, 1120], [420, 1150], [640, 1110], [1250, 1150]]) T('persimmon', x, y, 8);
    for (let x = 40; x < 2400; x += 72) T(x % 2 ? 'pine' : 'persimmon', x + (x % 4) * 4, 1210, 0);
    add('bench', 1560, 900); rects.push([1532, 888, 56, 12]);
    add('flowers', 560, 1000, { seed: 71 }); add('flowers', 1200, 820, { seed: 72 }); add('flowers', 1900, 900, { seed: 73 });
    // người đi đường mặc hanbok
    for (const w of WALKH) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('j_jeonju', 230, 650, '전주');
    SG('j_hanokmaeul', 1210, 760, '한옥마을');
    SG('j_hanji', 420, 482);
    SG('j_minbak', 1460, 482);
    SG('j_buchae', 2050, 482);
    SG('j_jangdokdae', 300, 902);
    SG('j_doldam', 620, 802);
    SG('j_geune', 780, 962);
    SG('j_hongsi', 1190, 1002);
    SG('j_umul', 1390, 902);
    SG('j_yeonkkot', 1720, 930);
    SG('j_jeongja', 2150, 932);
    // nhân vật
    N('sunja', 430, 910); N('oksun', 900, 545); N('jiho', 1070, 945); N('han', 1460, 548); N('bae', 2150, 990);
    gates.push({ type: 'gate', id: 'go_city', to: 'city', x: 60, y: 640, label: '← Tàu KTX về Seoul', lx: 60, ly: 100, arrow: '←', act: 'Đi tàu về Seoul' });
    gates.push({ type: 'gate', id: 'go_jeju', to: 'jeju', x: 2340, y: 640, label: 'Bay ra đảo Jeju →', lx: -70, ly: 100, arrow: '→', act: 'Bay ra đảo Jeju' });
    pet = { type: 'pet', kind: 'kkachi', id: 'j_kkachi', x: 1000, y: 1060, home: [980, 1060, 160], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Đảo Jeju: sân bay, nhà nghỉ mái tranh, hiệu thuốc, nhà tranh có cổng 정낭, vườn quýt phía bắc; đường Olle ở giữa; sân bóng phía tây nam, ruộng hoa cải giữa tường đá, bãi ngựa; bờ đá đen và biển phía đông nam
  const seaY = x => x < 1460 ? 1e9 : 1196 - (x - 1460) * .27;
  const WALKJ = [{ look: 'wk8', x: 600, y: 612, v: 30 }, { look: 'wk9', x: 1800, y: 706, v: -28 }, { look: 'wk10', x: 1200, y: 660, v: 34 }, { look: 'fp1', x: 260, y: 1000, v: 46, x0: 190, x1: 690 }, { look: 'fp2', x: 600, y: 900, v: -40, x0: 190, x1: 690 }];
  function layoutJeju() {
    add('airport', 260, 470); rects.push([136, 430, 230, 40], [340, 440, 40, 30]);
    add('choga', 720, 470, { w: 250, sign: '민박' }); rects.push([585, 425, 270, 45]);
    add('laundryLine', 950, 560); rects.push([886, 552, 12, 10], [1004, 552, 12, 10]);
    add('shopFront', 1200, 470, { w: 170, h: 150, kind: 'pharm', sign: '약국', col: '#eef8f2', awn: ['#2bb35a', '#fff'], sb: '#2bb35a' }); rects.push([1115, 430, 170, 40]);
    add('choga', 1560, 470, { w: 220 }); rects.push([1440, 425, 240, 45]);
    add('jeongnang', 1560, 548); rects.push([1508, 538, 16, 12], [1596, 538, 16, 12]);
    for (let x = 30; x < 2400; x += 64) T(x % 3 ? 'gyul' : 'palm', x + (x % 5) * 3, 392 + (x % 4) * 6, 0);
    for (const [x, y] of [[1800, 470], [1900, 520], [2000, 470], [2100, 520], [1850, 560], [2050, 565]]) T('gyul', x, y, 18);
    for (const x of [460, 1340, 1700]) T('palm', x, 560, 8);
    // tượng ông đá bên cổng sân bay
    add('hareubang', 180, 574); circs.push([180, 568, 18]);
    add('hareubang', 180, 742); circs.push([180, 736, 18]);
    // sân bóng phía tây nam
    for (const y of [826, 1104]) { add('goalpost', 440, y); rects.push([398, y - 6, 8, 8], [474, y - 6, 8, 8]); }
    add('hoop', 840, 1000); circs.push([840, 996, 6]);
    add('bench', 820, 1120); rects.push([792, 1108, 56, 12]);
    // ruộng hoa cải giữa tường đá
    for (const [x, y, len] of [[1020, 810, 200], [1400, 810, 180], [960, 1090, 120], [1330, 1090, 160]]) { add('batdam', x, y, { len }); rects.push([x - len / 2, y - 18, len, 18]); }
    add('olleSign', 1250, 770); circs.push([1250, 766, 5]);
    // bãi ngựa
    add('fence', 1700, 830, { len: 300 }); rects.push([1550, 816, 300, 14]);
    T('palm', 1560, 1000, 8); T('palm', 1900, 900, 8);
    // bờ đá và biển
    for (const [x, sd] of [[1560, 11], [1760, 12], [1980, 13], [2200, 14], [2330, 15]]) add('rockPile', x, seaY(x) - 24, { seed: sd });
    for (const [x, y] of [[2200, 500], [2320, 560]]) { dyn.push({ x, y, f: c => ART.turbine(c, x, y, performance.now() / 1000) }); circs.push([x, y - 2, 8]); }
    dyn.push({ x: 2250, y: 1120, f: c => ART.tewak(c, 2250, 1112, performance.now() / 1000) });
    dyn.push({ x: 2010, y: 1150, f: c => ART.tewak(c, 2010, 1142, performance.now() / 1000 + 2) });
    for (const w of WALKJ) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    add('flowers', 560, 760, { seed: 81 }); add('flowers', 1680, 760, { seed: 82 });
    // biển hiệu đọc được
    SG('u_gonghang', 260, 482);
    SG('u_dolhareubang', 230, 752);
    SG('u_choga', 720, 482);
    SG('u_jeongnang', 1560, 552);
    SG('u_gyulbat', 1960, 600, '귤밭');
    SG('u_hallasan', 1000, 600, '한라산');
    SG('u_olle', 1250, 772);
    SG('u_batdam', 1020, 812);
    SG('u_yuchae', 1180, 960, '유채꽃');
    SG('u_pungcha', 2230, 560, '풍차');
    SG('u_bawi', 1760, seaY(1760) - 22);
    // nhân vật
    N('mira', 720, 545); N('seo', 1200, 545); N('taeho', 1330, 766); N('dohyun', 560, 960); N('haenyeo', 2150, 990);
    gates.push({ type: 'gate', id: 'go_hanok', to: 'hanok', x: 60, y: 640, label: '← Bay về Jeonju', lx: 50, ly: 100, arrow: '←', act: 'Bay về Jeonju' });
    gates.push({ type: 'gate', id: 'go_campus', to: 'campus', x: 2340, y: 640, label: 'Bay về Seoul (Sinchon) →', lx: -92, ly: 100, arrow: '→', act: 'Bay về Seoul (Sinchon)' });
    pet = { type: 'pet', kind: 'horse', id: 'u_jorangmal', x: 1700, y: 930, home: [1700, 930, 130], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Phố đại học Sinchon: văn phòng nhà đất, cửa hàng điện thoại, tiệm tóc, thư viện, giảng đường, ký túc xá phía bắc; phố đi bộ gạch đỏ ở giữa; hội chợ câu lạc bộ phía tây nam; cổng chính dẫn vào bãi cỏ có tháp đồng hồ, cây ngân hạnh, nhà ăn sinh viên phía đông nam
  const WALKC = [{ look: 'wk11', x: 500, y: 612, v: 32 }, { look: 'wk12', x: 1700, y: 700, v: -28 }, { look: 'wk13', x: 1100, y: 660, v: 36 }, { look: 'st1', x: 1500, y: 1000, v: 30, x0: 1320, x1: 2000 }, { look: 'st2', x: 1900, y: 1100, v: -26, x0: 1320, x1: 2300 }];
  function layoutCampus() {
    add('shopFront', 250, 470, { w: 180, h: 150, kind: 'realty', sign: '부동산', col: '#fff6e0', awn: ['#e07b39', '#fff'], sb: '#8a5a3a' }); rects.push([160, 430, 180, 40]);
    add('shopFront', 490, 470, { w: 170, h: 150, kind: 'phone', sign: '휴대폰', col: '#eef4fb', awn: ['#3f8ee0', '#fff'], sb: '#2f5d9e' }); rects.push([405, 430, 170, 40]);
    add('shopFront', 730, 470, { w: 180, h: 150, kind: 'salon', sign: '미용실', col: '#fdeef3', awn: ['#ff7ab0', '#fff'], sb: '#d94f8a' }); rects.push([640, 430, 180, 40]);
    add('library', 1080, 470); rects.push([945, 430, 270, 40]);
    add('univ', 1600, 470); rects.push([1370, 430, 460, 40]);
    add('apartment', 2130, 470, { w: 280, h: 230, col: '#efe3cf', sign: '기숙사', no: '' }); rects.push([1990, 430, 280, 40]);
    for (let x = 30; x < 2400; x += 64) T(x % 3 ? 'ginkgo' : 'gold', x + (x % 5) * 3, 392 + (x % 4) * 6, 0);
    for (const x of [870, 1290, 1910, 2330]) T('gold', x, 470, 0);
    for (const x of [370, 610, 1000, 1500, 1980]) { add('lamp', x, 592); circs.push([x, 590, 5]); }
    // hội chợ câu lạc bộ, bảng tin, xe đạp phía tây nam
    for (const [x, col, club] of [[300, '#3f8ee0', 'music'], [540, '#ff7ab0', 'photo'], [780, '#2bb35a', 'ball']]) { add('clubBooth', x, 880, { col, club }); rects.push([x - 54, 852, 108, 30]); }
    add('noticeBoard', 1020, 850); rects.push([980, 842, 80, 10]);
    add('bikes', 1120, 1000); rects.push([1052, 984, 136, 18]);
    for (const [x, y] of [[420, 1090], [700, 1090]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    add('flowers', 560, 1000, { seed: 91 }); add('flowers', 900, 1120, { seed: 92 }); add('flowers', 200, 960, { seed: 93 });
    for (const [x, y] of [[120, 1130], [960, 960], [1180, 1140], [140, 840]]) T('gold', x, y, 9);
    // hàng rào cây, cổng chính, bãi cỏ trong trường
    add('hedge', 1306, 790, { len: 100 }); rects.push([1256, 776, 100, 14]);
    add('hedge', 1950, 790, { len: 830 }); rects.push([1535, 776, 830, 14]);
    add('uniGate', 1450, 792); rects.push([1364, 778, 32, 16], [1504, 778, 32, 16]);
    add('clockTower', 1800, 960); circs.push([1800, 954, 26]);
    add('shopFront', 2180, 930, { w: 200, h: 150, kind: 'resto', sign: '학생 식당', col: '#f2ead9', awn: ['#2bb35a', '#fff'], sb: '#2f5d9e' }); rects.push([2080, 890, 200, 40]);
    for (const [x, y] of [[1340, 900], [1340, 1130], [1600, 880], [1600, 1120], [2000, 880], [2020, 1150], [2330, 1010], [2330, 1150]]) T('gold', x, y, 9);
    for (const [x, y] of [[1700, 1150], [2200, 1060]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    add('flowers', 1900, 900, { seed: 94 }); add('flowers', 1480, 1000, { seed: 95 });
    for (const w of WALKC) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('c_sinchon', 240, 770, '신촌');
    SG('c_daehakgyo', 1600, 482);
    SG('c_gisuksa', 2130, 482);
    SG('c_gangeuisil', 1880, 600, '강의실');
    SG('c_dongari', 540, 882);
    SG('c_gesipan', 1020, 852);
    SG('c_jeongmun', 1450, 794);
    SG('c_sigyetap', 1800, 962);
    SG('c_haksaengsikdang', 2180, 942);
    SG('c_jandibat', 1700, 1040, '잔디밭');
    SG('c_eunhaengnamu', 1600, 1122);
    // nhân vật
    N('jang', 250, 545); N('yuri', 490, 545); N('ryu', 730, 545); N('song', 1080, 548); N('gyosu', 1990, 1040);
    gates.push({ type: 'gate', id: 'go_jeju', to: 'jeju', x: 60, y: 640, label: '← Bay về Jeju', lx: 50, ly: 100, arrow: '←', act: 'Bay về Jeju' });
    gates.push({ type: 'gate', id: 'go_ski', to: 'ski', x: 2340, y: 640, label: 'Tàu KTX lên Pyeongchang →', lx: -92, ly: 100, arrow: '→', act: 'Đi tàu lên Pyeongchang' });
    pet = { type: 'pet', kind: 'squirrel', id: 'c_daramjwi', x: 1500, y: 1050, home: [1480, 1040, 130], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Khu trượt tuyết Pyeongchang: nhà nghỉ, tiệm thuê đồ, phòng y tế, nhà trượt tuyết (có quầy đồ thất lạc), nhà nghỉ trên núi phía bắc; đường tuyết ở giữa; công viên tuyết và hồ băng phía tây nam; dốc trượt có cáp treo ghế phía đông nam
  const WALKS = [{ look: 'wk14', x: 500, y: 612, v: 30 }, { look: 'wk15', x: 1700, y: 700, v: -26 }, { look: 'wk16', x: 1100, y: 664, v: 34 }, { look: 'kd1', x: 300, y: 1150, v: 24, x0: 120, x1: 1150 }];
  const SKIERS = [{ look: 'sk1', ph: 0 }, { look: 'sk2', ph: .36 }, { look: 'sk3', ph: .7 }];
  const LIFT = { a: [1476, 955], b: [2330, 620], n: 9, riders: ['wk15', null, 'sk2', 'wk14', null, 'sk1', null, 'kd2', 'sk3'] };
  function skierPos(k, t) {
    const s = ((t / 17) + SKIERS[k].ph) % 1;
    return { x: 2240 - 680 * s + Math.sin(s * TAU * 2.5) * 80, y: 826 + 300 * s, dx: -680 + 80 * 2.5 * TAU * Math.cos(s * TAU * 2.5) };
  }
  function layoutSki() {
    for (let x = 20; x < 2400; x += 58) T('snowpine', x + (x % 7) * 3, 390 + (x % 4) * 7, 0);
    add('chalet', 260, 470, { w: 200, h: 120, sign: '눈꽃 펜션', kind: 'pension' }); rects.push([160, 430, 200, 40]);
    add('skiRack', 412, 502); rects.push([368, 490, 88, 12]);
    add('chalet', 560, 470, { w: 190, h: 120, sign: '장비 대여', kind: 'rental', col: '#b8794a', roof: '#4b5663', sb: '#2f5d9e' }); rects.push([465, 430, 190, 40]);
    add('chalet', 860, 470, { w: 190, h: 120, sign: '의무실', kind: 'clinic', col: '#e9e2d4', roof: '#b8352a', sb: '#b8352a' }); rects.push([765, 430, 190, 40]);
    add('skiHouse', 1250, 470); rects.push([1060, 430, 380, 40]);
    add('chalet', 1700, 470, { w: 220, h: 126, sign: '산장', kind: 'lodge', col: '#a8784e', roof: '#5a3a24' }); rects.push([1590, 430, 220, 40]);
    add('chalet', 2080, 470, { w: 190, h: 120, sign: '카페', kind: 'lodge', col: '#d9a070', roof: '#7a4a32', sb: '#e5484d' }); rects.push([1985, 430, 190, 40]);
    for (const x of [1490, 1900, 2290]) T('snowpine', x, 474, 0);
    for (const x of [380, 700, 1010, 1520, 1880, 2250]) { add('lamp', x, 592); circs.push([x, 590, 5]); }
    // công viên tuyết, hồ băng phía tây nam
    add('snowman', 480, 900); circs.push([480, 895, 18]);
    add('sled', 610, 960); rects.push([588, 950, 44, 10]);
    for (const [x, y] of [[120, 1120], [300, 1000], [140, 860], [960, 800], [1200, 1130], [1220, 850], [620, 1150]]) T('snowpine', x, y, 9);
    for (const [x, y] of [[230, 1130], [1000, 1150]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    // hai bạn nhỏ ném tuyết
    const kids = [[1040, 900, 'right', 'kd1'], [1170, 950, 'left', 'kd2']];
    for (const [x, y, d, lk] of kids) { circs.push([x, y, 10]); dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, performance.now() / 1000 + x, false); c.restore(); } }); }
    dyn.push({ x: 1105, y: 960, f: c => { const tt = (performance.now() / 1000) % 1.6, back = Math.floor(performance.now() / 1600) % 2, u = Math.min(1, tt / 1.1); if (tt > 1.1) return; const [ax, ay, bx, by] = back ? [1160, 920, 1050, 870] : [1050, 870, 1160, 920]; const x = ax + (bx - ax) * u, y = ay + (by - ay) * u - Math.sin(u * Math.PI) * 46; c.fillStyle = 'rgba(60,80,110,.2)'; ell(c, x, ay + (by - ay) * u + 30, 4, 1.6); c.fill(); c.fillStyle = '#fff'; circ(c, x, y, 4.4); c.fill(); c.fillStyle = 'rgba(160,190,220,.6)'; circ(c, x + 1.2, y + 1.2, 2.2); c.fill(); } });
    // dốc trượt phía đông nam: lưới chắn, cáp treo ghế
    add('slopeFence', 1385, 778, { len: 190 }); rects.push([1290, 770, 190, 10]);
    add('slopeFence', 1980, 778, { len: 760 }); rects.push([1600, 770, 760, 10]);
    add('liftStation', 1420, 1110); rects.push([1350, 1090, 140, 22]);
    for (const [x, y] of [[1760, 1033], [2050, 920], [2330, 810]]) { add('liftPole', x, y); circs.push([x, y - 2, 8]); }
    add('trailSign', 1690, 830); circs.push([1690, 828, 5]);
    for (const [x, y] of [[2340, 1150], [2180, 1160], [1320, 1000], [2340, 980]]) T('snowpine', x, y, 9);
    for (const w of WALKS) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    SKIERS.forEach((sk, k) => dyn.push({ get x() { return skierPos(k, performance.now() / 1000).x; }, get y() { return skierPos(k, performance.now() / 1000).y; }, f: c => { const t = performance.now() / 1000, p = skierPos(k, t); c.save(); c.translate(p.x, p.y); ART.skierShape(c, LOOK[sk.look], p.dx > 0 ? 1 : -1, t); c.restore(); } }));
    // biển hiệu đọc được
    SG('p_pyeongchang', 200, 790, '평창');
    SG('p_seukijang', 1540, 800, '스키장');
    SG('p_ripeuteu', 1420, 1112);
    SG('p_seullopeu', 2000, 820, '슬로프');
    SG('p_nunsaram', 480, 902);
    SG('p_sseolmae', 610, 962);
    SG('p_sanjang', 1700, 482);
    SG('p_godeureum', 1780, 600, '고드름');
    SG('p_eoreum', 820, 1062);
    SG('p_nunssaum', 1105, 1010);
    SG('p_sonamu', 300, 1002);
    // nhân vật
    N('hwang', 260, 545); N('woojin', 560, 545); N('moon', 860, 545); N('eunji', 1140, 548); N('baek', 1660, 1120);
    gates.push({ type: 'gate', id: 'go_campus', to: 'campus', x: 60, y: 640, label: '← Tàu về Seoul (Sinchon)', lx: 60, ly: 100, arrow: '←', act: 'Đi tàu về Sinchon' });
    gates.push({ type: 'gate', id: 'go_apt', to: 'apt', x: 2340, y: 640, label: 'Xe buýt đến Ilsan →', lx: -76, ly: 100, arrow: '→', act: 'Đi xe buýt đến Ilsan' });
    pet = { type: 'pet', kind: 'rabbit', id: 'p_tokki', x: 380, y: 1080, home: [380, 1070, 130], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }
  // cáp treo: hai dây, ghế chạy lên một bên và xuống một bên, vẽ phía trên mọi thứ
  function liftOverlay(c, t) {
    const [ax, ay] = LIFT.a, [bx, by] = LIFT.b;
    for (const off of [-22, 22]) { c.strokeStyle = 'rgba(40,46,56,.85)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(ax + off * .3, ay + off * .4); c.lineTo(bx + off, by + off * .2); c.stroke(); }
    for (let i = 0; i < LIFT.n; i++) for (const up of [1, 0]) {
      let u = ((t / 30) + i / LIFT.n) % 1; if (!up) u = 1 - u;
      const off = up ? 22 : -22, x = ax + off * .3 + (bx + off - ax - off * .3) * u, y = ay + off * .4 + (by + off * .2 - ay - off * .4) * u;
      c.save(); c.translate(x, y); ART.liftChair(c, up ? (LIFT.riders[i] && LOOK[LIFT.riders[i]]) : null, t + i); c.restore();
    }
  }

  // Khu chung cư Ilsan: toà 101 (có xe thang đang chuyển nhà), phòng bảo vệ, toà 102, văn phòng ban quản lý, toà 103, 104 phía bắc; đường nội khu ở giữa; sân chơi phía tây nam; nhà người cao tuổi ở giữa; bãi đỗ xe và vườn hoa phía đông nam
  const WALKA = [{ look: 'wk17', x: 700, y: 616, v: 28 }, { look: 'wk18', x: 1700, y: 712, v: -42 }, { look: 'wk19', x: 1200, y: 660, v: 18 }, { look: 'mv1', x: 380, y: 584, v: 22, x0: 330, x1: 425 }];
  const LADDER = { tx: -210, ty: -350 };
  function scooterPos(t) { const s = (t / 26) % 1, u = s < .5 ? s * 2 : 2 - s * 2; return { x: 120 + 2160 * u, dir: s < .5 ? 1 : -1 }; }
  function layoutApt() {
    add('aptTower', 250, 470, { w: 300, h: 330, no: '101', acc: '#3f8ee0', open: [36, 2] }); rects.push([100, 430, 300, 40]);
    add('moveBoxes', 175, 505); rects.push([143, 491, 66, 16]);
    add('ladderTruck', 520, 596, LADDER); rects.push([436, 572, 172, 24]);
    dyn.push({ x: 520, y: 597, f: c => { const t = performance.now() / 1000, s = (t / 9) % 1, up = s < .5, u = up ? s * 2 : 2 - s * 2; c.save(); c.translate(520, 596); ART.ladderLift(c, { tx: LADDER.tx, ty: LADDER.ty, full: up }, .04 + u * .9); c.restore(); } });
    add('guardBooth', 770, 500); rects.push([712, 470, 116, 30], [688, 480, 30, 20]);
    add('aptTower', 1080, 470, { w: 320, h: 300, no: '102', acc: '#2bb35a' }); rects.push([920, 430, 320, 40]);
    add('mailboxes', 1196, 500); rects.push([1164, 488, 64, 12]);
    add('mgmtOffice', 1450, 470); rects.push([1335, 430, 230, 40]);
    add('aptTower', 1810, 470, { w: 300, h: 320, no: '103', acc: '#ff9f43' }); rects.push([1660, 430, 300, 40]);
    add('aptTower', 2185, 470, { w: 260, h: 290, no: '104', acc: '#b38cf0' }); rects.push([2055, 430, 260, 40]);
    for (const x of [880, 1270, 1610, 2010, 2350]) T('zelkova', x, 478, 0);
    for (const x of [700, 1000, 1330, 1900, 2250]) { add('lamp', x, 592); circs.push([x, 590, 5]); }
    // xe giao hàng đỗ bên đường
    add('deliveryTruck', 1690, 612); rects.push([1576, 590, 190, 22]);
    dyn.push({ get x() { return scooterPos(performance.now() / 1000).x; }, y: 706, f: c => { const t = performance.now() / 1000, p = scooterPos(t); c.save(); c.translate(p.x, 706); ART.scooterShape(c, LOOK.rider, p.dir, t); c.restore(); } });
    // sân chơi phía tây nam
    add('slide', 330, 940); rects.push([262, 928, 104, 14]);
    dyn.push({ x: 330, y: 941, f: c => { const t = performance.now() / 1000, p = ART.slidePos((t / 5.5) % 1); c.save(); c.translate(330 + p.x, 940 + p.y); drawChibi(c, LOOK.kd3, p.y > -71 && p.x > -10 ? 'right' : 'up', t, false); c.restore(); } });
    dyn.push({ x: 600, y: 1010, f: c => { c.save(); c.translate(600, 1010); ART.seesawKids(c, performance.now() / 1000, LOOK.kd4, LOOK.kd5); c.restore(); } });
    rects.push([534, 1002, 132, 10]);
    add('springHorse', 470, 1070); circs.push([470, 1066, 12]);
    for (const [x, y] of [[200, 1110], [740, 1120]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    add('flowers', 820, 840, { seed: 111 }); add('flowers', 120, 960, { seed: 112 });
    for (const [x, y] of [[110, 1140], [800, 960], [880, 1150], [1290, 1140], [1300, 870], [900, 850]]) T('zelkova', x, y, 9);
    // nhà người cao tuổi ở giữa
    add('seniorCenter', 1110, 930); rects.push([1010, 900, 200, 30]);
    add('bench', 1250, 1000); rects.push([1222, 988, 56, 12]);
    // bãi đỗ xe phía đông nam
    for (const [x, col, d] of [[1480, '#e9eef3', 1], [1600, '#2b2f38', 1], [1720, '#e5484d', -1], [1960, '#9aa7b5', 1], [2080, '#3f8ee0', -1], [2320, '#ffffff', 1]]) { add('car', x, 884, { kind: 'car', col, dir: d }); rects.push([x - 40, 868, 80, 16]); }
    // vườn hoa
    add('flowers', 1520, 1060, { seed: 113 }); add('flowers', 1760, 1130, { seed: 114 }); add('flowers', 2220, 1060, { seed: 115 }); add('flowers', 2300, 1140, { seed: 116 });
    for (const [x, y] of [[1420, 1140], [1640, 1010], [2150, 1150], [2350, 990], [1880, 1160]]) T('zelkova', x, y, 9);
    for (const [x, y] of [[1840, 1040], [2140, 1000]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    for (const w of WALKA) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('a_ilsan', 230, 790, '일산');
    SG('a_danji', 1250, 790, '아파트 단지');
    SG('a_dong', 250, 482);
    SG('a_sadaricha', 520, 598);
    SG('a_upyeonham', 1196, 502);
    SG('a_gwallisamuso', 1450, 482);
    SG('a_nolliteo', 160, 820, '놀이터');
    SG('a_mikkeureomteul', 330, 942);
    SG('a_siso', 600, 1014);
    SG('a_gyeongnodang', 1110, 932);
    SG('a_juchajang', 1420, 800, '주차장');
    // nhân vật
    N('seokjin', 300, 548); N('chagran', 1080, 548); N('bora', 1450, 548); N('taeyang', 1820, 644); N('na', 2000, 1080);
    gates.push({ type: 'gate', id: 'go_ski', to: 'ski', x: 60, y: 640, label: '← Xe buýt về Pyeongchang', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt về Pyeongchang' });
    gates.push({ type: 'gate', id: 'go_yeouido', to: 'yeouido', x: 2340, y: 640, label: 'Tàu điện đến Yeouido →', lx: -76, ly: 100, arrow: '→', act: 'Đi tàu điện ngầm đến Yeouido' });
    pet = { type: 'pet', kind: 'streetcat', id: 'a_gilgoyangi', x: 960, y: 1080, home: [960, 1070, 120], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Phố văn phòng Yeouido: hàng toà nhà kính phía bắc (công ty Hanbit có cửa xoay, công ty chứng khoán, quán cà phê thấp với toà Quốc hội phía sau, ngân hàng, Yeouido Tower, điểm đón taxi); đại lộ có xe chạy ở giữa; quảng trường xe bán đồ ăn phía tây nam; quán thịt nướng ở giữa; công viên Yeouido và đường hoa anh đào phía đông nam
  const WALKY = [{ look: 'of1', x: 700, y: 574, v: 30 }, { look: 'of2', x: 1400, y: 570, v: -36 }, { look: 'of3', x: 1000, y: 764, v: 26 }, { look: 'of4', x: 1900, y: 770, v: -30 }];
  const VEH = [{ kind: 'car', col: '#e5484d', x: 200, y: 678, v: 95 }, { kind: 'taxi', col: '#ff9f43', x: 900, y: 678, v: 95 }, { kind: 'bus', col: '#2bb35a', x: 1700, y: 678, v: 70 }, { kind: 'car', col: '#e9eef3', x: 500, y: 722, v: -85 }, { kind: 'car', col: '#2b2f38', x: 1350, y: 722, v: -85 }, { kind: 'taxi', col: '#ff9f43', x: 2150, y: 722, v: -90 }];
  function layoutYeouido() {
    add('officeTower', 330, 470, { w: 340, h: 400, tint: '#8cc4e6', acc: '#2f5d9e', name: '한빛무역', door: 'rev', logo: '#e5484d' }); rects.push([160, 430, 340, 40]);
    add('officeTower', 780, 470, { w: 280, h: 440, tint: '#9ab8d0', acc: '#e5484d', name: '여의도증권', fs: 16 }); rects.push([640, 430, 280, 40]);
    add('officeCafe', 1150, 470); rects.push([1025, 430, 250, 40]);
    for (const x of [1060, 1250]) { add('cafeTable', x, 540); rects.push([x - 32, 528, 64, 12]); }
    add('officeTower', 1540, 470, { w: 300, h: 380, tint: '#a6d0c4', acc: '#1f8a45', name: '새봄은행', logo: '#2bb35a' }); rects.push([1390, 430, 300, 40]);
    add('officeTower', 1990, 470, { w: 320, h: 470, tint: '#b3c4e8', acc: '#5a4bb5', name: '여의도 타워' }); rects.push([1830, 430, 320, 40]);
    add('taxiStand', 2265, 588); circs.push([2265, 586, 6]);
    add('car', 2190, 628, { kind: 'taxi', col: '#ff9f43', dir: -1 }); rects.push([2150, 612, 80, 16]);
    for (const x of [590, 975, 1335, 1765, 2195]) T('zelkova', x, 478, 0);
    for (const x of [450, 900, 1420, 1880]) { add('lamp', x, 592); circs.push([x, 590, 5]); }
    // xe chạy trên đại lộ
    for (const v of VEH) dyn.push({ get x() { return v.x; }, y: v.y, f: c => { c.save(); c.translate(v.x, v.y); ART.car(c, { kind: v.kind, col: v.col, dir: v.v > 0 ? 1 : -1 }); c.restore(); } });
    // quảng trường xe bán đồ ăn phía tây nam
    add('foodTruck', 300, 900, { col: '#ff9f43', name: '떡볶이 트럭', menu: ['떡볶이 3,000', '어묵 1,000', '순대 4,000'] }); rects.push([210, 876, 140, 24], [184, 870, 26, 30]);
    add('foodTruck', 660, 900, { col: '#3f8ee0', name: '커피 트럭', menu: ['커피 2,000', '라떼 3,000', '쿠키 1,500'] }); rects.push([570, 876, 140, 24], [544, 870, 26, 30]);
    for (const [lk, x, y] of [['of5', 262, 930], ['cw2', 292, 958], ['of2', 620, 930]]) { const L = LOOK[lk]; dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, L, 'up', performance.now() / 1000 + x, false); c.restore(); } }); circs.push([x, y - 4, 9]); }
    for (const x of [170, 470, 800]) { add('cafeTable', x, 1100); rects.push([x - 32, 1088, 64, 12]); }
    T('zelkova', 90, 1150, 9); T('zelkova', 880, 1150, 9); T('zelkova', 460, 840, 9);
    // quán thịt nướng ở giữa, bàn nướng ngoài trời
    add('gogijip', 1150, 930); rects.push([1005, 900, 290, 30]);
    for (const x of [1060, 1240]) { add('grillTable', x, 1040); rects.push([x - 36, 1028, 72, 12]); dyn.push({ x, y: 1000, f: c => { const t = performance.now() / 1000; for (let k = 0; k < 4; k++) { const u = (t * .35 + k / 4) % 1; c.fillStyle = `rgba(240,240,240,${.45 * (1 - u)})`; circ(c, x + Math.sin(t * 2 + k) * 6, 1006 - u * 70, 6 + u * 10); c.fill(); } } }); }
    for (const [lk, x, y, d] of [['cw1', 1016, 1040, 'right'], ['cw3', 1104, 1040, 'left'], ['cw2', 1240, 1012, 'down']]) { const L = LOOK[lk]; dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, L, d, performance.now() / 1000 + x, false); c.restore(); } }); circs.push([x, y - 4, 9]); }
    T('zelkova', 960, 1150, 9); T('zelkova', 1360, 1150, 9);
    // công viên Yeouido, đường hoa anh đào
    add('bikeStation', 1650, 880); rects.push([1560, 868, 180, 12], [1720, 850, 30, 30]);
    for (const x of [1500, 1740, 2110, 2330]) T('cherry', x, 1000, 10);
    for (const x of [1620, 1860, 2220]) T('cherry', x, 1150, 10);
    for (const [x, y] of [[1560, 1096], [1760, 1096], [2140, 1096]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    add('flowers', 1500, 920, { seed: 121 }); add('flowers', 2340, 880, { seed: 122 }); add('flowers', 2080, 900, { seed: 123 });
    for (const w of WALKY) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('y_yeouido', 120, 800, '여의도');
    SG('y_hoejeonmun', 330, 482);
    SG('y_jeunggwon', 780, 482);
    SG('y_bilding', 1990, 482);
    SG('y_taeksi', 2265, 590);
    SG('y_gukhoe', 930, 800, '국회의사당');
    SG('y_foodtruck', 300, 902);
    SG('y_gogijip', 1150, 932);
    SG('y_daeyeoso', 1650, 882);
    SG('y_gongwon', 1480, 800, '여의도 공원');
    SG('y_yunjungno', 2330, 1010, '윤중로');
    // nhân vật
    N('kwon', 330, 548); N('jaewon', 520, 556); N('sumin', 1150, 556); N('gobujang', 1310, 1050); N('yang', 1985, 1066);
    gates.push({ type: 'gate', id: 'go_apt', to: 'apt', x: 60, y: 640, label: '← Tàu điện về Ilsan', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu điện ngầm về Ilsan' });
    gates.push({ type: 'gate', id: 'go_gyeongju', to: 'gyeongju', x: 2340, y: 640, label: 'Tàu KTX đi Gyeongju →', lx: -76, ly: 100, arrow: '→', act: 'Đi tàu KTX xuống Gyeongju' });
    pet = { type: 'pet', kind: 'jindo', id: 'y_jindotgae', x: 1930, y: 930, home: [1930, 930, 110], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Cố đô Gyeongju: chùa Bulguksa với tháp Seokga, phố hanok Hwangnidan (thuê hanbok, bánh Gyeongju, đồ lưu niệm), Bảo tàng và gác chuông phía bắc; phố đá ở giữa; lăng vua Daereungwon và đài Cheomseongdae giữa ruộng hoa cải phía tây nam; khu lễ hội đèn lồng ở giữa; hồ Wolji và đình Donggung phía đông nam
  const GP = { x: 2110, y: 1086, rx: 225, ry: 74 };
  const WALKG = [{ look: 'gj1', x: 600, y: 610, v: 28 }, { look: 'gj2', x: 1500, y: 700, v: -26 }, { look: 'gj3', x: 1100, y: 650, v: 34 }, { look: 'gj4', x: 1900, y: 620, v: -30 }];
  function layoutGyeongju() {
    add('bulguksa', 330, 470); rects.push([98, 380, 464, 90]);
    add('seokgatap', 650, 540); circs.push([650, 534, 30]);
    for (const [x, w, sign, o] of [[900, 230, '한복 대여', {}], [1190, 240, '경주빵', { doors: true }], [1480, 250, '기념품', {}], [1890, 340, '박물관', { wallH: 70, roofH: 70, doors: true }]]) {
      add('hanok', x, 470, { w, sign, ...o }); rects.push([x - w / 2 - 6, 430, w + 12, 40]);
    }
    add('souvenirTable', 1630, 548); rects.push([1582, 524, 96, 24]);
    add('bellPavilion', 2240, 500); rects.push([2160, 474, 160, 28]);
    for (let x = 20; x < 2400; x += 70) if (x < 80 || x > 580) T(x % 3 ? 'pine' : 'persimmon', x + (x % 5) * 3, 392 + (x % 4) * 6, 0);
    for (const x of [760, 1045, 1335, 1660, 2100]) T('pine', x, 468, 0);
    for (const x of [470, 1040, 1740, 2130]) { add('lanternPost', x, 590); circs.push([x, 588, 5]); }
    // lăng vua Daereungwon phía tây nam
    add('tombMound', 230, 935, { w: 300, h: 120 }); rects.push([90, 860, 280, 75]);
    add('tombMound', 560, 1090, { w: 250, h: 100 }); rects.push([445, 1030, 230, 60]);
    add('tombMound', 90, 1150, { w: 150, h: 58 }); rects.push([25, 1112, 130, 38]);
    for (const [x, y] of [[420, 860], [700, 940], [330, 1160], [760, 1150], [60, 1000]]) T('pine', x, y, 9);
    // đài Cheomseongdae giữa ruộng hoa cải
    add('cheomseongdae', 940, 960); circs.push([940, 952, 34]);
    // khu lễ hội đèn lồng
    add('infoBooth', 1250, 900); rects.push([1188, 880, 124, 20]);
    add('festStage', 1530, 900); rects.push([1394, 868, 272, 32]);
    const posts = [[1170, 816], [1400, 802], [1660, 802], [1880, 816]];
    for (const [x, y] of posts) { add('lanternPost', x, y); circs.push([x, y - 2, 5]); }
    for (let i = 0; i < posts.length - 1; i++) { const [x0, y0] = posts[i], [x1, y1] = posts[i + 1]; dyn.push({ x: (x0 + x1) / 2, y: Math.max(y0, y1) + 1, f: c => gjLanternString(c, x0, y0 - 86, x1, y1 - 86, performance.now() / 1000, i) }); }
    for (const [lk, x, y] of [['ln1', 1430, 990], ['ln3', 1462, 1004], ['ln2', 1600, 992], ['gj2', 1660, 1010]]) { const L = LOOK[lk]; dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, L, 'up', performance.now() / 1000 + x, false); c.restore(); } }); circs.push([x, y - 4, 9]); }
    // hồ Wolji và đình Donggung
    add('palacePavilion', 2060, 1018); rects.push([1936, 990, 248, 28]);
    for (const [x, y] of [[1900, 960], [2340, 980], [2330, 1170], [1880, 1170]]) T('pine', x, y, 9);
    T('willow', 2348, 1000, 9);
    add('bench', 1780, 1150); rects.push([1752, 1138, 56, 12]);
    add('flowers', 1300, 1120, { seed: 131 }); add('flowers', 1720, 1100, { seed: 132 }); add('flowers', 820, 820, { seed: 133 });
    for (const w of WALKG) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('q_gyeongju', 120, 800, '경주');
    SG('q_bulguksa', 330, 482);
    SG('q_seokgatap', 650, 542);
    SG('q_hanbokdaeyeo', 900, 482);
    SG('q_gyeongjuppang', 1190, 482);
    SG('q_bangmulgwan', 1890, 482);
    SG('q_sinjong', 2240, 502);
    SG('q_hwangnidan', 1060, 790, '황리단길');
    SG('q_daereungwon', 420, 790, '대릉원');
    SG('q_cheomseongdae', 940, 962);
    SG('q_kkotbat', 820, 1060);
    SG('q_mudae', 1530, 902);
    SG('q_wolji', 1820, 900, '동궁과 월지');
    // nhân vật
    N('seoguide', 420, 556); N('moongr', 400, 1010); N('dohyunv', 1250, 960); N('yerin', 1480, 548); N('gwanjang', 1890, 556);
    gates.push({ type: 'gate', id: 'go_yeouido', to: 'yeouido', x: 60, y: 640, label: '← Tàu KTX về Seoul', lx: 60, ly: 100, arrow: '←', act: 'Đi tàu KTX về Seoul (Yeouido)' });
    gates.push({ type: 'gate', id: 'go_suncheon', to: 'suncheon', x: 2340, y: 640, label: 'Xe buýt đi Suncheon →', lx: -76, ly: 100, arrow: '→', act: 'Đi xe buýt xuống Suncheon' });
    pet = { type: 'pet', kind: 'tortoise', id: 'q_geobugi', x: 1790, y: 1080, home: [1790, 1080, 60], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Vịnh sinh thái Suncheon: bảo tàng sinh thái, khu vứt rác phân loại, trạm khí tượng, vườn quốc gia và đài quan sát phía bắc; đồng lúa chín phía tây nam; bãi bùn có cua và cá thòi lòi ở giữa; ruộng lau sậy có đường gỗ và chòi xem chim phía đông nam
  const MF = { x: 1200, y: 1050, rx: 240, ry: 92 };
  const RF = { x0: 1560, y0: 776 };
  const BWK = [[1580, 736], [1580, 840], [1760, 890], [1760, 1010], [2010, 1050], [2010, 1120], [2330, 1130]];
  const HIDE = { x0: 1760, y0: 912, x1: 1990, y1: 1006 };
  const PDY = [[50, 800, 240, 160], [340, 800, 240, 160], [630, 800, 230, 160], [50, 1010, 240, 158], [340, 1010, 240, 158], [630, 1010, 230, 158]];
  const WALKN = [{ look: 'sc1', x: 500, y: 620, v: 26 }, { look: 'sc2', x: 1400, y: 700, v: -28 }, { look: 'sc3', x: 1000, y: 660, v: 30 }];
  function bwkDist(x, y) { let d = 1e9; for (let i = 0; i < BWK.length - 1; i++) d = Math.min(d, distSeg(x, y, BWK[i], BWK[i + 1])); return d; }
  function onBoardwalk(x, y) { return (x > HIDE.x0 && x < HIDE.x1 && y > HIDE.y0 && y < HIDE.y1) || bwkDist(x, y) < 18; }
  function layoutSuncheon() {
    add('ecoCenter', 330, 480); rects.push([172, 410, 316, 70]);
    add('recycleStation', 770, 500); rects.push([652, 474, 236, 26]);
    add('weatherStation', 1180, 490); rects.push([1066, 440, 240, 50]);
    dyn.push({ x: 1340, y: 490, f: c => ART.anemometer(c, 1340, 490, performance.now() / 1000) }); circs.push([1340, 488, 6]);
    add('lookoutTower', 2110, 500); rects.push([2056, 484, 112, 18]);
    add('flowerbed', 1560, 540, { seed: 141 }); add('flowerbed', 1760, 540, { seed: 142 }); rects.push([1502, 516, 116, 24], [1702, 516, 116, 24]);
    for (let x = 20; x < 2400; x += 70) T(x % 3 ? 'ginkgo' : 'pine', x + (x % 5) * 3, 396 + (x % 4) * 6, 0);
    for (const x of [560, 960, 1440, 1900, 2300]) T('ginkgo', x, 470, 0);
    add('bench', 1660, 600); rects.push([1632, 588, 56, 12]);
    // đồng lúa phía tây nam
    for (const p of PDY) rects.push(p);
    add('scarecrow', 460, 890); add('scarecrow', 745, 1090);
    for (const [x, y] of [[92, 1060], [160, 1104], [226, 1052], [112, 1146], [246, 1132], [190, 1150]]) add('riceStack', x, y);
    add('wondumak', 930, 880); rects.push([878, 864, 104, 18]);
    add('bench', 960, 1000); rects.push([932, 988, 56, 12]);
    // bãi bùn: thuyền chờ nước lên, cua và cá thòi lòi
    add('ecoBoat', 1415, 1002); circs.push([1415, 996, 34]);
    for (const [x, y, sd] of [[1150, 985, 1], [1190, 1002, 2], [1240, 990, 3], [1290, 1012, 4], [1110, 1082, 5], [1260, 1104, 6], [1340, 1040, 7]]) dyn.push({ x, y, f: c => scCrab(c, x, y, performance.now() / 1000, sd) });
    for (const [x, y, sd] of [[1000, 1050, .1], [1030, 1076, .5], [1080, 1030, .8], [1330, 1084, .3], [1060, 1110, .65]]) dyn.push({ x, y, f: c => scSkipper(c, x, y, performance.now() / 1000, sd) });
    // ruộng lau sậy và chòi xem chim
    const rr2 = rng(77); let nr = 0;
    for (let i = 0; i < 900 && nr < 80; i++) {
      const x = 1576 + rr2() * 800, y = 800 + rr2() * 380, s = i;
      if (bwkDist(x, y) < 34 || (x > HIDE.x0 - 20 && x < HIDE.x1 + 20 && y > HIDE.y0 - 40 && y < HIDE.y1 + 24)) continue;
      nr++; const h = 40 + (i % 4) * 7; dyn.push({ x, y, f: c => scReeds(c, x, y, h, performance.now() / 1000, s) });
    }
    add('birdHide', 1880, 918); rects.push([1796, 900, 168, 18]);
    add('telescope', 1800, 994); circs.push([1800, 992, 6]); add('telescope', 1962, 992); circs.push([1962, 990, 6]);
    for (const [lk, x, y] of [['sc4', 1830, 952], ['sc5', 1940, 958]]) { const L = LOOK[lk]; dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, L, 'up', performance.now() / 1000 + x, false); c.restore(); } }); circs.push([x, y - 4, 9]); }
    // đàn sếu bay qua vịnh, thuyền sinh thái chạy trên lạch nước
    const flockX = () => ((performance.now() / 1000) * 34) % (WW + 900) - 450;
    dyn.push({ get x() { return flockX(); }, y: 330, f: c => { const t = performance.now() / 1000, fx = flockX(); for (const [dx, dy] of [[0, 0], [-26, -12], [-52, -24], [-78, -36], [-26, 12], [-52, 24], [-78, 36]]) scCraneFly(c, fx + dx, 230 + dy + Math.sin(t * .4) * 10, 1.1, t + dx * .05); } });
    const boatX = () => { const u = (performance.now() / 1000 / 90) % 1; return 300 + (u < .5 ? u * 2 : 2 - u * 2) * 1800; };
    dyn.push({ get x() { return boatX(); }, y: 362, f: c => { const u = (performance.now() / 1000 / 90) % 1; c.save(); c.translate(boatX(), 360); c.scale(u < .5 ? .55 : -.55, .55); ART.ecoBoat(c); c.restore(); } });
    add('flowers', 1200, 800, { seed: 143 }); add('flowers', 1480, 790, { seed: 144 }); add('flowers', 560, 560, { seed: 145 });
    for (const w of WALKN) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('w_suncheon', 120, 800, '순천');
    SG('w_saengtaegwan', 330, 492);
    SG('w_bunlijang', 770, 502);
    SG('w_gisang', 1180, 492);
    SG('w_jeongwon', 1660, 556, '순천만 국가정원');
    SG('w_jeonmangdae', 2110, 502);
    SG('w_suncheonman', 1460, 800, '순천만 습지');
    SG('w_galdaebat', 1510, 900, '갈대밭');
    SG('w_dekeugil', 1580, 800);
    SG('w_tamsaseon', 1415, 1004);
    SG('w_wondumak', 930, 882);
    SG('w_jjangttungeo', 945, 1050);
    SG('w_nongge', 1210, 945);
    // nhân vật
    N('hanjang', 400, 556); N('nari', 700, 556); N('taehow', 1150, 556); N('ryubird', 1882, 996); N('ohfarm', 315, 985);
    gates.push({ type: 'gate', id: 'go_gyeongju', to: 'gyeongju', x: 60, y: 640, label: '← Xe buýt về Gyeongju', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt về Gyeongju' });
    gates.push({ type: 'gate', id: 'go_incheon', to: 'incheon', x: 2340, y: 640, label: 'Xe buýt đi Incheon →', lx: -70, ly: 100, arrow: '→', act: 'Đi xe buýt cao tốc lên Incheon' });
    pet = { type: 'pet', kind: 'crane', id: 'w_heukdurumi', x: 1480, y: 1120, home: [1480, 1120, 50], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Thành phố sân bay Incheon: Cục xuất nhập cảnh, bệnh viện, trung tâm đa văn hoá, lối xuống tàu sân bay và nhà ga phía bắc; công viên Songdo có kênh nước biển ở phía tây nam; sân bay rào lưới có đường băng ở phía đông nam
  const CAN = { x1: 1440, hw: 34 };
  const CY = x => 930 + 26 * Math.sin(x / 240);
  const BRG = [[500, 560], [1040, 1100]];
  const AF = { x0: 1520, y0: 790 };
  const WALKI = [{ look: 'ic1', x: 500, y: 620, v: 26 }, { look: 'ic2', x: 1400, y: 694, v: -28 }, { look: 'ic3', x: 1000, y: 656, v: 30 }];
  function layoutIncheon() {
    add('immigration', 330, 490); rects.push([180, 420, 300, 70]);
    add('bigHospital', 790, 490); rects.push([668, 420, 296, 70]);
    add('multiCenter', 1210, 490); rects.push([1080, 430, 260, 60]);
    add('railEntrance', 1530, 500); rects.push([1468, 472, 124, 30]);
    add('terminal', 2090, 500); rects.push([1818, 400, 548, 100]);
    add('luggageCarts', 1810, 566); circs.push([1810, 562, 20]);
    for (const x of [570, 1010, 1390, 1690]) T('ginkgo', x, 478, 0);
    add('flowerbed', 560, 560, { seed: 151 }); add('flowerbed', 1680, 560, { seed: 152 }); rects.push([502, 536, 116, 24], [1622, 536, 116, 24]);
    // công viên Songdo
    for (const [x, y] of [[60, 770], [260, 780], [420, 1150], [640, 1150], [900, 1160], [1200, 1150], [1460, 1160], [40, 1150], [1460, 1010], [930, 790], [1180, 1020], [210, 1010]]) T(x % 3 ? 'cherry' : 'pine', x, y, 9);
    add('bench', 330, 1110); rects.push([302, 1098, 56, 12]); add('bench', 800, 1110); rects.push([772, 1098, 56, 12]); add('bench', 860, 800); rects.push([832, 788, 56, 12]);
    add('flowers', 700, 1030, { seed: 153 }); add('flowers', 1300, 1040, { seed: 154 }); add('flowers', 150, 1060, { seed: 155 }); add('flowers', 400, 820, { seed: 156 });
    add('limoStop', 1450, 760); circs.push([1450, 758, 6]);
    add('limoBus', 1330, 792); rects.push([1252, 742, 156, 52]);
    // taxi nước đậu ở bến và taxi nước chạy dọc kênh
    dyn.push({ x: 1250, y: CY(1250) - 8, f: c => icWaterTaxi(c, 1250, CY(1250) - 8, .9, -1, performance.now() / 1000) });
    const taxiX = () => { const u = (performance.now() / 1000 / 60) % 1; return 90 + (u < .5 ? u * 2 : 2 - u * 2) * 1000; };
    dyn.push({ get x() { return taxiX(); }, get y() { return CY(taxiX()) + 14; }, f: c => { const u = (performance.now() / 1000 / 60) % 1, x = taxiX(); icWaterTaxi(c, x, CY(x) + 14, .8, u < .5 ? 1 : -1, performance.now() / 1000); } });
    // sân bay: tháp điều khiển, máy bay đỗ, máy bay chạy trên đường băng, máy bay bay trên trời
    add('controlTower', 1600, 900);
    add('airplane', 2060, 898);
    const runX = () => { const u = (performance.now() / 1000 / 26) % 1; return u < .7 ? 1580 + (u / .7) ** 2 * 900 : -999; };
    dyn.push({ get x() { return runX(); }, y: 990, f: c => { const u = (performance.now() / 1000 / 26) % 1; if (u >= .7) return; const x = runX(), lift = Math.max(0, (u / .7 - .7) / .3) * 46; icPlane(c, x, 982 - lift, .8); } });
    const skyX = () => ((performance.now() / 1000) * 46) % (WW + 600) - 300;
    dyn.push({ get x() { return skyX(); }, y: 300, f: c => { const x = skyX(); icPlane(c, x, 150 - (x / WW) * 60, .34); } });
    for (const [lk, x, y] of [['ic5', 1880, 778], ['ic2', 2160, 776]]) { const L = LOOK[lk]; dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, L, 'up', performance.now() / 1000 + x, false); c.restore(); } }); circs.push([x, y - 4, 9]); }
    { const L = LOOK.ic4; dyn.push({ x: 2290, y: 566, f: c => { c.save(); c.translate(2290, 566); drawChibi(c, L, 'down', performance.now() / 1000, false); c.restore(); } }); circs.push([2290, 562, 9]); }
    for (const w of WALKI) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('n_incheon', 120, 800, '인천');
    SG('n_songdo', 700, 800, '송도 센트럴파크');
    SG('n_suro', 300, CY(300));
    SG('n_sutaek', 1250, CY(1250) - 10);
    SG('n_churipguk', 330, 492);
    SG('n_eungeupsil', 885, 494);
    SG('n_jiwonsenteo', 1210, 492);
    SG('n_cheoldo', 1530, 502);
    SG('n_rimujin', 1450, 762);
    SG('n_teomineol', 2090, 502);
    SG('n_kateu', 1810, 568);
    SG('n_gwanjetap', 1740, 776, '관제탑');
    SG('n_hwallyuro', 2040, 776, '활주로');
    // nhân vật
    N('jangofc', 420, 556); N('drlim', 760, 556); N('soheevol', 1170, 556); N('minjiair', 2010, 556); N('kwonjang', 330, 1060);
    gates.push({ type: 'gate', id: 'go_suncheon', to: 'suncheon', x: 60, y: 640, label: '← Xe buýt về Suncheon', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt về Suncheon' });
    gates.push({ type: 'gate', id: 'go_sangam', to: 'sangam', x: 2340, y: 640, label: 'Tàu sân bay đến DMC →', lx: -70, ly: 100, arrow: '→', act: 'Đi tàu sân bay đến ga DMC (Sangam)' });
    pet = { type: 'pet', kind: 'seal', id: 'n_mulbeom', x: 820, y: 1040, home: [820, 1040, 60], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Phố truyền thông Sangam: đài truyền hình, trường quay, toà nhà bảng điện tử và lối xuống ga DMC ở phía bắc; quảng trường có xe truyền hình lưu động và sân khấu ngoài trời; Công viên Bầu Trời đầy cỏ lau và tua bin gió ở phía nam
  const WALKD = [{ look: 'sg1', x: 700, y: 636, v: 26 }, { look: 'sg2', x: 1700, y: 676, v: -28 }, { look: 'sg3', x: 1100, y: 652, v: 30 }];
  const PARK_Y = 890;
  function layoutSangam() {
    add('broadcastHQ', 380, 490); rects.push([226, 420, 308, 70]);
    add('publicHall', 820, 494); rects.push([688, 430, 266, 64]);
    add('adTower', 1260, 490); rects.push([1134, 420, 252, 70]);
    dyn.push({ x: 1260, y: 491, f: c => sgLED(c, 1260, 426, 224, 112, performance.now() / 1000) });
    add('dmcEntrance', 1640, 500); rects.push([1572, 468, 136, 32]);
    add('foodTruck', 1900, 600); rects.push([1790, 574, 206, 28]);
    for (const x of [1010, 1450, 1770, 2300]) T('ginkgo', x, 478, 0);
    add('flowerbed', 1010, 560, { seed: 161 }); add('flowerbed', 2300, 560, { seed: 162 }); rects.push([952, 536, 116, 24], [2242, 536, 116, 24]);
    // quảng trường: phóng viên với người quay phim, xe truyền hình, máy quay, sân khấu
    { const L = LOOK.sgcam; dyn.push({ x: 548, y: 566, f: c => { c.save(); c.translate(548, 566); drawChibi(c, L, 'left', performance.now() / 1000, false); c.restore(); } }); circs.push([548, 562, 9]); }
    add('obVan', 700, 700); rects.push([624, 676, 152, 26]);
    add('camRig', 600, 712); circs.push([600, 710, 10]);
    add('outdoorStage', 1500, 820); rects.push([1360, 790, 280, 32]);
    dyn.push({ x: 1500, y: 821, f: c => sgStage(c, 1500, 776, 192, 96, performance.now() / 1000) });
    add('ringLight', 1376, 858); circs.push([1376, 856, 6]);
    for (const [x, y] of [[1000, 760], [1720, 760], [2120, 830]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    for (const [x, y] of [[2040, 770], [2180, 720]]) { add('cafeTable', x, y); circs.push([x, y - 4, 16]); }
    for (const [x, y] of [[900, 700], [1300, 700], [1840, 700]]) { add('lamp', x, y); circs.push([x, y - 2, 5]); }
    add('flowers', 300, 820, { seed: 163 }); add('flowers', 1100, 840, { seed: 164 }); add('flowers', 1960, 850, { seed: 165 });
    // Công viên Bầu Trời: cỏ lau, đình nghỉ, tua bin gió
    add('pavilion', 300, 1060); rects.push([237, 1035, 126, 25]);
    for (const [x, y, s] of [[480, 950, 1], [860, 1000, 2], [1180, 960, 3], [1300, 1110, 4], [560, 1130, 5], [1480, 990, 6], [120, 1000, 7], [960, 1150, 8], [1560, 1120, 9], [2180, 980, 10], [1980, 1010, 11], [1760, 960, 12], [760, 1110, 13], [140, 1150, 14]]) add('eoksaeClump', x, y, { seed: 170 + s });
    for (const [x, y] of [[1660, 1150], [1860, 1140], [2060, 1152], [2260, 1142]]) { add('turbineTower', x, y); circs.push([x, y - 2, 7]); const ph = x / 97; dyn.push({ x, y: y + 1, f: c => sgBlades(c, x, y - 142, .9, performance.now() / 1000 + ph) }); }
    for (const [x, y] of [[40, 920], [2360, 930], [1150, 1170]]) T('pine', x, y, 0);
    for (const w of WALKD) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('o_sangam', 130, 800, '상암 DMC');
    SG('o_bangsongguk', 330, 492);
    SG('o_onair', 485, 492);
    SG('o_gonggaehol', 820, 496);
    SG('o_jeongwangpan', 1260, 492);
    SG('o_dmcyeok', 1640, 502);
    SG('o_junggyecha', 700, 702);
    SG('o_kamera', 600, 714);
    SG('o_yaoemudae', 1500, 822);
    SG('o_haneul', 700, 960, '하늘공원');
    SG('o_eoksae', 860, 1002);
    SG('o_pungnyeok', 1860, 1142);
    SG('o_worldcup', 2220, 800, '월드컵경기장');
    // nhân vật
    N('reporterha', 470, 560); N('pdkang', 820, 560); N('minaad', 1180, 560); N('junyt', 1430, 856); N('baedir', 300, 1100);
    gates.push({ type: 'gate', id: 'go_incheon', to: 'incheon', x: 60, y: 640, label: '← Tàu sân bay về Incheon', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu sân bay về Incheon' });
    gates.push({ type: 'gate', id: 'go_daejeon', to: 'daejeon', x: 2340, y: 640, label: 'Tàu KTX đi Daejeon →', lx: -70, ly: 100, arrow: '→', act: 'Đi tàu KTX xuống Daejeon' });
    pet = { type: 'pet', kind: 'raccoon', id: 'o_neoguri', x: 1000, y: 1080, home: [1000, 1080, 70], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Thành phố khoa học Daejeon: bảo tàng khoa học, viện nghiên cứu, nhà trải nghiệm robot, ga Daejeon, tiệm bánh ở phía bắc; quảng trường Expo có đài phun nước, tháp Hanbit, đài thiên văn; công viên ven sông Gapcheon có cầu Expo ở phía nam
  const WALKE = [{ look: 'dj1', x: 700, y: 636, v: 26 }, { look: 'dj2', x: 1700, y: 660, v: -28 }, { look: 'dj3', x: 1100, y: 980, v: 22, x0: 120, x1: 1100 }];
  const MAG_Y = 318, RIVP = 880, RY0 = 1060, EXB = { x0: 1180, x1: 1300 };
  function layoutDaejeon() {
    add('scienceMuseum', 380, 490); rects.push([226, 420, 308, 70]);
    add('researchLab', 820, 494); rects.push([688, 430, 264, 64]);
    add('robotHall', 1240, 490); rects.push([1112, 430, 256, 60]);
    add('ktxStation', 1660, 500); rects.push([1572, 450, 176, 50]);
    add('breadShop', 2000, 600); rects.push([1934, 562, 132, 38]);
    for (const x of [600, 1030, 1450, 1830, 2280]) T('ginkgo', x, 478, 0);
    add('flowerbed', 1030, 560, { seed: 171 }); add('flowerbed', 2280, 560, { seed: 172 }); rects.push([972, 536, 116, 24], [2222, 536, 116, 24]);
    // tàu đệm từ chạy trên ray cao ở nền xa
    const magX = () => { const u = (performance.now() / 1000 / 40) % 1; return -200 + u * (WW + 400); };
    dyn.push({ get x() { return magX(); }, y: MAG_Y, f: c => djMaglev(c, magX(), MAG_Y, .9) });
    // robot Ttokttoki trước nhà trải nghiệm
    dyn.push({ x: 1296, y: 568, f: c => djRobot(c, 1296, 568, performance.now() / 1000) }); circs.push([1296, 566, 10]);
    // quảng trường: đài phun nước theo nhạc, tháp Hanbit, robot giao hàng, đài thiên văn
    add('fountainPool', 820, 800); rects.push([706, 778, 228, 26]);
    dyn.push({ x: 820, y: 801, f: c => djFountain(c, 820, 800, performance.now() / 1000) });
    add('hanbitTower', 1500, 842); rects.push([1440, 812, 120, 30]);
    add('observatory', 2120, 820); rects.push([2034, 772, 172, 48]);
    add('bikeRack', 300, 742); rects.push([242, 728, 116, 14]);
    const delX = () => { const u = (performance.now() / 1000 / 30) % 1; return 400 + (u < .5 ? u * 2 : 2 - u * 2) * 700; };
    dyn.push({ get x() { return delX(); }, y: 744, f: c => { const u = (performance.now() / 1000 / 30) % 1; djDelivery(c, delX(), 744, performance.now() / 1000, u < .5 ? 1 : -1); } });
    for (const [x, y] of [[1060, 760], [1760, 760], [560, 840]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    for (const [x, y] of [[620, 700], [1060, 700], [1900, 700], [2300, 800]]) { add('lamp', x, y); circs.push([x, y - 2, 5]); }
    add('flowers', 1180, 840, { seed: 173 }); add('flowers', 1820, 850, { seed: 174 }); add('flowers', 420, 820, { seed: 175 });
    // công viên ven sông
    for (const [x, y] of [[80, 950], [420, 930], [980, 940], [1560, 950], [1900, 930], [2320, 960], [200, 1000], [1700, 1000]]) T(x % 3 ? 'zelkova' : 'pine', x, y, 9);
    for (const [x, y] of [[700, 960], [1420, 980], [2060, 980]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    for (const x of [EXB.x0 - 6, EXB.x1 + 6]) for (const y of [1080, 1150]) { add('lamp', x, y); circs.push([x, y - 2, 4]); }
    for (const w of WALKE) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('e_daejeon', 130, 800, '대전');
    SG('e_gwahakgwan', 380, 492);
    SG('e_yeonguso', 820, 496);
    SG('e_robotgwan', 1240, 492);
    SG('e_daejeonyeok', 1660, 502);
    SG('e_ppangjip', 2000, 602);
    SG('e_bunsu', 820, 802);
    SG('e_hanbittap', 1500, 844);
    SG('e_cheonmundae', 2120, 822);
    SG('e_tashu', 300, 744);
    SG('e_jagibusang', 1060, 860, '자기부상열차');
    SG('e_gapcheon', 560, 1036, '갑천');
    SG('e_expodari', 1240, 1120);
    // nhân vật
    N('drnoh', 470, 560); N('labmin', 820, 560); N('engyoon', 1190, 560); N('astrosong', 2120, 866); N('profseok', 1240, 1010);
    gates.push({ type: 'gate', id: 'go_sangam', to: 'sangam', x: 60, y: 640, label: '← Tàu KTX về Sangam', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu KTX về Sangam' });
    gates.push({ type: 'gate', id: 'go_gamcheon', to: 'gamcheon', x: 2340, y: 640, label: 'Tàu KTX đi Busan →', lx: -70, ly: 100, arrow: '→', act: 'Đi tàu KTX xuống Busan' });
    pet = { type: 'pet', kind: 'otter', id: 'e_sudal', x: 760, y: 1030, home: [760, 1020, 70], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Làng văn hoá Gamcheon (Busan): bảo tàng mỹ thuật nhỏ, quán cà phê bậc thang, dãy nhà nhiều màu, đài ngắm cảnh, quầy chả cá ở phía bắc; quảng trường có bức tường chụp ảnh, tượng Hoàng tử bé, xưởng thủ công, cổng hoa cưới, hòm thư chậm; hẻm dưới có lan can nhìn xuống mái nhà và cảng Gamcheon
  const WALKV = [{ look: 'gc1', x: 700, y: 636, v: 24 }, { look: 'gc2', x: 1800, y: 660, v: -26 }, { look: 'gc3', x: 1000, y: 980, v: 20, x0: 200, x1: 1400 }];
  const GCST = 880, GCR0 = 1060;
  function layoutGamcheon() {
    add('artGallery', 380, 490); rects.push([240, 410, 280, 80]);
    add('stairCafe', 820, 494); rects.push([690, 410, 250, 84]);
    add('colorHouses', 1240, 490); rects.push([1090, 400, 300, 90]);
    add('skyDeck', 1660, 500); rects.push([1570, 440, 180, 60]);
    add('eomukStall', 2000, 600); rects.push([1934, 560, 132, 40]);
    for (const x of [600, 1030, 1450, 1840, 2280]) T(x % 3 ? 'cherry' : 'zelkova', x, 478, 0);
    add('flowerbed', 1030, 560, { seed: 181 }); add('flowerbed', 2280, 560, { seed: 182 }); rects.push([972, 536, 116, 24], [2222, 536, 116, 24]);
    // quảng trường
    add('muralWall', 300, 742); rects.push([180, 724, 240, 18]);
    add('princeStatue', 820, 800); rects.push([754, 770, 132, 30]);
    dyn.push({ x: 820, y: 801, f: c => gcScarf(c, 809, 726, performance.now() / 1000) });
    add('craftShop', 1180, 780); rects.push([1104, 750, 152, 30]);
    add('weddingArch', 1500, 842); rects.push([1421, 808, 58, 34], [1521, 808, 58, 34]); circs.push([1500, 836, 12]);
    dyn.push({ x: 1500, y: 843, f: c => gcPetals(c, 1500, 842, performance.now() / 1000) });
    add('slowMailbox', 2120, 820); circs.push([2120, 816, 12]);
    add('fishSign', 1060, 866); circs.push([1060, 864, 4]);
    add('hotteokCart', 1880, 760); rects.push([1830, 730, 100, 30]);
    for (const [x, y] of [[560, 840], [1760, 760], [2300, 760]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    for (const [x, y] of [[620, 700], [1060, 700], [1960, 700], [2300, 820]]) { add('lamp', x, y); circs.push([x, y - 2, 5]); }
    add('flowers', 980, 840, { seed: 183 }); add('flowers', 1700, 850, { seed: 184 }); add('flowers', 440, 820, { seed: 185 });
    // hẻm dưới ven lan can
    for (const [x, y] of [[80, 950], [420, 930], [1560, 950], [1900, 930], [2320, 960], [200, 1010], [1380, 1010]]) T(x % 2 ? 'cherry' : 'pine', x, y, 9);
    for (const [x, y] of [[700, 960], [1200, 990], [2060, 980]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    for (const [x, y] of [[880, 1000], [1460, 960], [2200, 1000]]) { add('flowers', x, y, { seed: x }); }
    // tàu chở hàng chạy chậm ngoài cảng
    const shipX = () => { const u = (performance.now() / 1000 / 70) % 1; return -150 + u * (WW + 300); };
    dyn.push({ get x() { return shipX(); }, y: 1186, f: c => gcShip(c, shipX(), 1186, .8) });
    for (const w of WALKV) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('v_gamcheon', 130, 800, '감천');
    SG('v_photozone', 300, 744);
    SG('v_wangja', 820, 802);
    SG('v_saekjip', 1240, 492);
    SG('v_jeonmangdae', 1660, 502);
    SG('v_eomuk', 2000, 602);
    SG('v_gongbang', 1180, 782);
    SG('v_hotteok', 1880, 762);
    SG('v_mulgogi', 1060, 868);
    SG('v_uchetong', 2120, 822);
    SG('v_stamp', 2280, 868, '스탬프 투어');
    SG('v_miro', 560, 1036, '미로 골목');
    SG('v_gamcheonhang', 1700, 1036, '감천항');
    // nhân vật
    N('painterkim', 470, 560); N('cafehan', 840, 562); N('elderpark', 1660, 566); N('bridehana', 1500, 884); N('yerinfr', 2060, 866);
    gates.push({ type: 'gate', id: 'go_daejeon', to: 'daejeon', x: 60, y: 640, label: '← Tàu KTX về Daejeon', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu KTX về Daejeon' });
    gates.push({ type: 'gate', id: 'go_gwangalli', to: 'gwangalli', x: 2340, y: 640, label: 'Tàu điện ngầm đi Gwangalli →', lx: -70, ly: 100, arrow: '→', act: 'Đi tàu điện ngầm tới bãi biển Gwangalli' });
    pet = { type: 'pet', kind: 'kitten', id: 'v_agigoyangi', x: 960, y: 1000, home: [960, 990, 110], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Bãi biển Gwangalli (Busan) lúc chạng vạng: chợ cá sống Millak, quán cà phê view biển, quán gà rán có màn hình lớn, khách sạn ven biển, quầy vé du thuyền ở phía bắc; đường dạo có sân khấu hát rong, khán đài pháo hoa, biển chỉ màn drone; bãi cát có chòi cứu hộ, cờ đỏ, ô che nắng, chiếu giữ chỗ, tượng cát, bến du thuyền; ngoài biển là cầu Gwangan đổi màu, pháo hoa và drone
  const WALKL = [{ look: 'gw1', x: 700, y: 636, v: 24 }, { look: 'gw3', x: 1800, y: 722, v: -26, x0: 1300, x1: 2200 }, { look: 'gw2', x: 300, y: 1024, v: 18, x0: 160, x1: 1300 }];
  const GLWALL = 884, GLSH = 1066;
  function layoutGwangalli() {
    add('hoeCenter', 380, 490); rects.push([250, 410, 260, 80]);
    add('oceanCafe', 820, 494); rects.push([700, 410, 240, 84]);
    add('chimaekPub', 1240, 490); rects.push([1110, 410, 260, 80]);
    dyn.push({ x: 1240, y: 491, f: c => glScreen(c, 1240, 490, performance.now() / 1000) });
    add('beachHotel', 1660, 500); rects.push([1560, 420, 200, 80]);
    add('yachtKiosk', 2040, 600); rects.push([1990, 570, 100, 30]);
    for (const x of [600, 1030, 1450, 1860, 2280]) T('palm', x, 478, 0);
    // đường dạo ven biển
    add('buskStage', 420, 800); rects.push([340, 770, 160, 30]);
    dyn.push({ x: 420, y: 801, f: c => { const t = performance.now() / 1000; c.save(); c.translate(420, 786); drawChibi(c, LOOK.gwbusker, 'down', t, false); c.restore(); glNotes(c, 420, 786, t); } });
    add('fireSeats', 1000, 820); rects.push([900, 790, 200, 30]);
    add('trashBin', 1430, 864); circs.push([1430, 860, 14]);
    for (const [x, y] of [[560, 840], [1760, 760], [2020, 840]]) { add('bench', x, y); rects.push([x - 28, y - 12, 56, 12]); }
    for (const [x, y] of [[620, 700], [1060, 700], [1960, 700], [2140, 720]]) { add('lamp', x, y); circs.push([x, y - 2, 5]); }
    for (const [x, y] of [[230, 868], [760, 870], [1220, 868], [1640, 870], [2320, 868]]) T('palm', x, y, 9);
    // bãi cát
    add('lifeguard', 640, 980); rects.push([612, 970, 56, 12]);
    for (const x of [240, 460]) { dyn.push({ x, y: 1046, f: c => glFlag(c, x, 1046, performance.now() / 1000) }); circs.push([x, 1044, 4]); }
    for (const [x, y, col] of [[320, 950, '#ff9f43'], [1050, 930, '#3f8ee0'], [1640, 950, '#2bb35a'], [1880, 962, '#ff5d8f']]) { add('parasol', x, y, { col }); rects.push([x - 36, y - 10, 72, 12]); }
    add('picnicMat', 1150, 948);
    add('sandSculpt', 1420, 1000); rects.push([1360, 984, 120, 16]);
    add('yachtDock', 2080, 1062);
    // sóng vỗ bờ, cầu Gwangan đổi màu, pháo hoa và drone ngoài biển
    for (let x0 = 0; x0 < WW; x0 += 400) {
      dyn.push({ x: x0 + 200, y: 1060, f: c => glFoam(c, x0, x0 + 400, GLSH, performance.now() / 1000) });
      dyn.push({ x: x0 + 200, y: 1240, f: c => glBridgeLights(c, x0, x0 + 400, performance.now() / 1000) });
    }
    for (const [x, y, k] of [[520, 1120, 0], [760, 1150, 1], [1640, 1130, 2], [1900, 1110, 3], [300, 1150, 4], [2200, 1140, 5]]) dyn.push({ x, y: 1300, f: c => glBurst(c, x, y, performance.now() / 1000, k) });
    dyn.push({ x: 1200, y: 1300, f: c => glDrones(c, 1200, 1118, performance.now() / 1000) });
    for (const w of WALKL) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('l_gwangalli', 130, 800, '광안리');
    SG('l_hoesenteo', 380, 492);
    SG('l_oceanview', 820, 496);
    SG('l_chimaek', 1200, 492);
    SG('l_busking', 420, 802);
    SG('l_gwallamseok', 1000, 822);
    SG('l_sseuregi', 1300, 864, '쓰레기는 가져가세요');
    SG('l_droneshow', 1500, 770, '드론 쇼');
    SG('l_minrak', 2240, 800, '민락 수변공원');
    SG('l_mangru', 640, 982);
    SG('l_moraejogak', 1420, 1002);
    SG('l_gwangandaegyo', 1250, 1040, '광안대교');
    SG('l_yacht', 2080, 1040);
    // nhân vật
    N('fansua', 1330, 566); N('frontkang', 1660, 566); N('festjeon', 1150, 966); N('rescuejo', 740, 1000); N('yachtchoi', 1980, 1020);
    gates.push({ type: 'gate', id: 'go_gamcheon', to: 'gamcheon', x: 60, y: 640, label: '← Tàu điện ngầm về Gamcheon', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu điện ngầm về Gamcheon' });
    gates.push({ type: 'gate', id: 'go_hahoe', to: 'hahoe', x: 2340, y: 640, label: 'Xe buýt đi làng Hahoe →', lx: -70, ly: 100, arrow: '→', act: 'Đi xe buýt liên tỉnh tới làng Hahoe (Andong)' });
    pet = { type: 'pet', kind: 'hermit', id: 'l_sorage', x: 960, y: 1020, home: [960, 1010, 100], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Làng Hahoe (Andong) chiều thu dịp Chuseok: bảo tàng mặt nạ, nhà trưởng tộc, nhà Đông y, nhà tranh của bà Okja, nhà ngói ở phía bắc; giữa làng có cặp trụ jangseung, sân múa mặt nạ, cây zelkova thiêng, cây hồng, tường đất; phía nam là ruộng lúa đã gặt có bù nhìn, bãi cát, rặng thông và bến đò trên sông Nakdong; xa xa là vách đá Buyongdae
  const WALKHH = [{ look: 'hh1', x: 700, y: 640, v: 22 }, { look: 'hh3', x: 1800, y: 730, v: -16, x0: 1300, x1: 2200 }, { look: 'hh2', x: 900, y: 1032, v: 18, x0: 760, x1: 1760 }];
  const HHF = 884, HHB = 1010, HHR = 1066;
  function layoutHahoe() {
    add('talMuseum', 380, 490); rects.push([240, 410, 280, 80]);
    add('hanok', 820, 490, { w: 240, sign: '종갓집' }); rects.push([694, 446, 252, 44]);
    add('hanok', 1240, 490, { w: 220, doors: true }); rects.push([1124, 446, 232, 44]);
    add('herbRack', 1360, 590); rects.push([1318, 572, 100, 18]);
    add('hhChoga', 1660, 490); rects.push([1530, 430, 260, 60]);
    dyn.push({ x: 1546, y: 491, f: c => hhSmoke(c, 1546, 384, performance.now() / 1000) });
    add('songpyeonTable', 1580, 604); rects.push([1544, 590, 72, 14]);
    add('jars', 1810, 592); rects.push([1770, 572, 80, 20]);
    add('hanok', 2040, 490, { w: 210 }); rects.push([1929, 446, 222, 44]);
    T('ginkgo', 600, 478, 0); add('mapleTree', 1030, 478); T('persimmon', 1450, 478, 0); T('ginkgo', 2280, 478, 0);
    // giữa làng
    add('jangseung', 250, 740); rects.push([222, 730, 56, 12]);
    add('talStage', 440, 800); rects.push([346, 756, 190, 52]);
    dyn.push({ x: 440, y: 801, f: c => hhDance(c, 440, 800, performance.now() / 1000) });
    add('sacredTree', 1100, 780); rects.push([1034, 764, 132, 24]);
    dyn.push({ x: 1100, y: 781, f: c => hhWish(c, 1100, 780, performance.now() / 1000) });
    T('persimmon', 1760, 800, 9);
    add('mapleTree', 2000, 760); circs.push([2000, 758, 8]);
    for (const x of [820, 1500, 2160]) { add('mudWall', x, 878); rects.push([x - 120, 864, 240, 14]); }
    add('flowers', 980, 700, { seed: 201 }); add('flowers', 1600, 720, { seed: 202 }); add('flowers', 2240, 760, { seed: 203 }); add('flowers', 700, 760, { seed: 204 });
    // ruộng lúa đã gặt
    for (const [x, y] of [[200, 950], [600, 934], [980, 960], [1720, 944], [2100, 962]]) { add('ricePatch', x, y); rects.push([x - 72, y - 22, 144, 24]); }
    add('hhStack', 1460, 950); circs.push([1460, 946, 22]); add('hhStack', 2300, 940); circs.push([2300, 936, 22]);
    add('scarecrow', 1300, 950); circs.push([1300, 946, 8]);
    // bãi cát, rặng thông, bến đò và sông Nakdong
    for (const [x, y] of [[160, 1040], [330, 1030], [480, 1044], [2280, 1040]]) T('pine', x, y, 9);
    add('ferryDock', 2080, 1060);
    dyn.push({ x: 2160, y: 1130, f: c => hhFerry(c, 2160, 1108, performance.now() / 1000) });
    for (let x0 = 0; x0 < WW; x0 += 400) dyn.push({ x: x0 + 200, y: 1050, f: c => hhRiver(c, x0, x0 + 400, HHR, performance.now() / 1000) });
    for (const w of WALKHH) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('f_hahoe', 130, 820, '하회마을');
    SG('f_talbangmulgwan', 380, 492);
    SG('f_jonggatjip', 820, 492);
    SG('f_giwajip', 2040, 492);
    SG('f_buyongdae', 1840, 1040, '부용대');
    SG('f_jangseung', 250, 742);
    SG('f_talchumjang', 440, 806);
    SG('f_samsindang', 1100, 792);
    SG('f_gamnamu', 1760, 804);
    SG('f_heukdam', 1500, 882);
    SG('f_heosuabi', 1300, 954);
    SG('f_nakdonggang', 700, 1040, '낙동강');
    SG('f_narutbae', 2160, 1046);
    // nhân vật
    N('elderryu', 900, 566); N('hanuiheo', 1240, 566); N('grandokja', 1660, 566); N('talminjae', 600, 836); N('ferryjang', 1980, 1030);
    gates.push({ type: 'gate', id: 'go_gwangalli', to: 'gwangalli', x: 60, y: 640, label: '← Xe buýt về Gwangalli', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt về bãi biển Gwangalli' });
    gates.push({ type: 'gate', id: 'go_chuncheon', to: 'chuncheon', x: 2340, y: 640, label: 'Xe buýt đi Chuncheon →', lx: -70, ly: 100, arrow: '→', act: 'Đi xe buýt liên tỉnh tới thành phố hồ Chuncheon' });
    pet = { type: 'pet', kind: 'jamjari', id: 'f_jamjari', x: 1150, y: 960, home: [1150, 960, 100], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Chuncheon cuối đông, mùa lễ tốt nghiệp: dãy phía bắc có ngân hàng, phố dakgalbi và makguksu, trường tiếng Hàn, trường dạy lái xe; giữa là công viên tuyết có người tuyết, cây phủ tuyết, khung ảnh tốt nghiệp và sân tập lái có xe chạy vòng; phía nam là đường ray xe đạp, lối đi gỗ ven hồ Uiam, cầu kính Soyang đi ra được, bến đò đảo Nami, ga cáp treo; xa xa là đảo Nami
  const WALKCC = [{ look: 'cc3', x: 600, y: 648, v: 22 }, { look: 'cc1', x: 1000, y: 742, v: -14, x0: 640, x1: 1420 }, { look: 'cc4', x: 820, y: 1032, v: 18, x0: 720, x1: 1240 }];
  const CCR = 1066, CCRAIL = 980, SKX = 640;
  const CCY = { x0: 1560, x1: 2160, y0: 716, y1: 924 };
  function layoutChuncheon() {
    add('ccBank', 330, 490); rects.push([200, 410, 260, 80]);
    add('ccFoodStreet', 800, 490); rects.push([640, 410, 320, 80]);
    dyn.push({ x: 718, y: 491, f: c => hhSmoke(c, 700, 352, performance.now() / 1000) });
    add('ccHakdang', 1300, 490); rects.push([1144, 410, 312, 80]);
    add('ccDrivingOffice', 1760, 490); rects.push([1668, 420, 184, 70]);
    add('snowPine', 560, 480); circs.push([560, 478, 12]); add('snowPine', 1030, 480); circs.push([1030, 478, 12]);
    add('snowPine', 2060, 486); circs.push([2060, 484, 12]); add('snowTree', 2200, 482); circs.push([2200, 480, 9]); add('snowPine', 2310, 488); circs.push([2310, 486, 12]);
    for (const x of [470, 1100, 1530, 2010]) { add('ccLamp', x, 600); circs.push([x, 598, 6]); }
    // công viên tuyết
    add('snowman', 330, 770); circs.push([330, 766, 18]);
    add('snowTree', 500, 800); circs.push([500, 798, 9]);
    add('snowPine', 220, 712); circs.push([220, 710, 12]);
    add('snowPine', 700, 904); circs.push([700, 902, 12]);
    add('snowTree', 860, 760); circs.push([860, 758, 9]);
    add('snowPine', 2290, 900); circs.push([2290, 898, 12]);
    // khung ảnh tốt nghiệp, tân sinh viên tung mũ
    add('haksamoFrame', 1180, 800); circs.push([1133, 798, 5]); circs.push([1227, 798, 5]);
    dyn.push({ x: 1180, y: 801, f: c => ccCapToss(c, 1180, 800, performance.now() / 1000) });
    for (const [lk, x, y, d] of [['cc2', 1120, 836, 'right'], ['cc1', 1246, 842, 'left']]) dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, performance.now() / 1000 + x, false); c.restore(); } });
    // sân tập lái
    for (const [x, y] of [[CCY.x0 + 14, CCY.y0 + 14], [CCY.x1 - 14, CCY.y0 + 14], [CCY.x0 + 14, CCY.y1 - 14], [CCY.x1 - 14, CCY.y1 - 14], [1760, 820], [1860, 820], [1960, 820]]) { add('ccCone', x, y); circs.push([x, y - 2, 6]); }
    add('ccSignal', CCY.x0 + 40, CCY.y0 + 6); circs.push([CCY.x0 + 40, CCY.y0 + 4, 5]);
    dyn.push({ get x() { return 1860 + Math.cos(performance.now() / 1000 * .45) * 230; }, get y() { return 820 + Math.sin(performance.now() / 1000 * .45) * 62; }, f: c => ccCar(c, 1860, 820, performance.now() / 1000) });
    // đường ray xe đạp
    add('railStation', 240, 958); rects.push([180, 930, 120, 28]);
    dyn.push({ get x() { return 380 + 1920 * (.5 - .5 * Math.cos(performance.now() / 1000 * .11)); }, y: CCRAIL + 6, f: c => ccRailBike(c, 380, 2300, CCRAIL + 6, performance.now() / 1000) });
    // hồ Uiam: cầu kính, bến đò, cáp treo
    for (let x0 = 0; x0 < WW; x0 += 400) dyn.push({ x: x0 + 200, y: CCR - 20, f: c => ccLake(c, x0, x0 + 400, CCR, performance.now() / 1000) });
    add('skywalk', SKX, CCR - 8); circs.push([SKX - 30, CCR - 10, 5]); circs.push([SKX + 30, CCR - 10, 5]);
    add('namiDock', 1460, CCR - 6); circs.push([1410, CCR - 8, 6]);
    dyn.push({ x: 1540, y: CCR + 70, f: c => ccFerry(c, 1540, CCR + 66, performance.now() / 1000) });
    add('cableStation', 2190, CCR - 8); rects.push([2098, 1010, 184, 46]);
    dyn.push({ x: 1900, y: 1400, f: c => ccCable(c, 2114, CCR - 139, 1600, 1320, performance.now() / 1000) });
    for (const w of WALKCC) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', performance.now() / 1000 + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('r_chuncheon', 130, 820, '춘천');
    SG('r_dakgalbi', 718, 492);
    SG('r_makguksu', 882, 492);
    SG('r_hakdang', 1340, 492);
    SG('r_unjeonhagwon', 1760, 492);
    SG('r_nunkkot', 500, 802);
    SG('r_haksamo', 1180, 802);
    SG('r_reilbaikeu', 240, 960);
    SG('r_skywalk', SKX, CCR - 6);
    SG('r_uiamho', 900, 1040, '의암호');
    SG('r_namiseom', 1410, CCR - 4);
    SG('r_keibeulka', 2190, CCR - 6);
    // nhân vật
    N('bankseo', 330, 568); N('teacherim', 1220, 572); N('driveback', 1520, 700); N('principal', 1360, 806); N('guidekang', 1310, 1022);
    gates.push({ type: 'gate', id: 'go_hahoe', to: 'hahoe', x: 60, y: 640, label: '← Xe buýt về làng Hahoe', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt về làng Hahoe' });
    gates.push({ type: 'gate', id: 'go_seongsu', to: 'seongsu', x: 2340, y: 640, label: 'Tàu ITX đi Seoul (Seongsu) →', lx: -70, ly: 100, arrow: '→', act: 'Đi tàu ITX-Cheongchun về Seoul, tới phố Seongsu' });
    pet = { type: 'pet', kind: 'cheongdungori', id: 'r_cheongdungori', x: 1100, y: 1030, home: [1100, 1030, 80], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Seongsu đầu hè: dãy phía bắc có văn phòng chia sẻ, tiệm giày thủ công, quán cà phê xưởng gạch đỏ, cửa hàng pop-up và ga Seongsu trên cao có tàu chạy; giữa là chợ đồ cũ, đài phun nước dưới sàn, sân chơi cho chó; phía nam là rừng Seoul có vườn bướm và bãi cỏ hươu sao, đường xe đạp ven sông Hàn, cầu Seongsu
  const WALKSS = [{ look: 'ss1', x: 700, y: 648, v: 20 }, { look: 'ss2', x: 900, y: 930, v: -16, x0: 300, x1: 1500 }, { look: 'ss3', x: 800, y: 1030, v: 18, x0: 700, x1: 1100 }];
  const SSR = 1066, SSD = { x0: 1600, x1: 2240, y0: 716, y1: 900 };
  function layoutSeongsu() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // dãy phía bắc
    add('ssShareOffice', 300, 490); rects.push([180, 410, 240, 80]);
    add('ssShoeShop', 690, 490); rects.push([596, 420, 188, 70]);
    add('ssBrickCafe', 1090, 490); rects.push([936, 410, 308, 80]);
    dyn.push({ x: 968, y: 491, f: c => hhSmoke(c, 968, 212, now()) });
    add('ssPopup', 1540, 490); rects.push([1426, 420, 228, 70]);
    dyn.push({ x: 1432, y: 491, f: c => ssBalloons(c, 1432, 452, now()) });
    // đường ray trên cao và ga Seongsu, tàu chạy qua
    for (const [x, end] of [[1580, 1], [1820, 0], [2060, 0], [2300, 0]]) add('ssRail', x, 470, { len: 244, end });
    add('ssStation', 2010, 470); rects.push([1890, 400, 240, 74]);
    dyn.push({ x: 1900, y: 471, f: c => ssTrain(c, now()) });
    T('zelkova', 500, 482, 12); T('zelkova', 860, 482, 12); T('zelkova', 1335, 482, 12); T('zelkova', 1740, 484, 12); T('zelkova', 2266, 484, 12);
    // vỉa hè: bàn cà phê ngoài trời, hàng người xếp hàng ở cửa hàng pop-up, trạm Ttareungi, đèn đường
    add('cafeTable', 990, 566); circs.push([990, 562, 14]); add('cafeTable', 1130, 574); circs.push([1130, 570, 14]);
    still('ss5', 1600, 548, 'up'); still('ss6', 1626, 572, 'up');
    add('ssBikeRack', 1790, 590); rects.push([1740, 576, 124, 16]);
    for (const x of [560, 1300, 1700, 2200]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // chợ đồ cũ
    add('ssFleaMarket', 500, 790); rects.push([210, 752, 580, 40]);
    still('ss4', 380, 850, 'up');
    // quảng trường đài phun nước dưới sàn, em bé chạy chơi
    for (let j = 0; j < 3; j++) dyn.push({ x: 1250, y: 764 + j * 36 + 1, f: c => ssJets(c, 1250, 800, now(), j, j) });
    dyn.push({ get x() { return 1250 + Math.cos(now() * .5) * 120; }, get y() { return 806 + Math.sin(now() * .5) * 54; }, f: c => { const a = now() * .5; c.save(); c.translate(1250 + Math.cos(a) * 120, 806 + Math.sin(a) * 54); drawChibi(c, LOOK.ss7, -Math.sin(a) > 0 ? 'right' : 'left', now(), true); c.restore(); } });
    for (const x of [1060, 1440]) { add('bench', x, 902); rects.push([x - 28, 888, 56, 14]); }
    add('flowers', 1100, 720, { seed: 3 }); circs.push([1100, 716, 16]); add('flowers', 1400, 720, { seed: 7 }); circs.push([1400, 716, 16]);
    T('zelkova', 880, 944, 12); T('bush', 1560, 770, 14); T('zelkova', 2320, 770, 12);
    // sân chơi cho chó: hàng rào trắng, cổng mở ở giữa phía nam, rào chắn nhảy, đường hầm, ba chú chó
    add('ssDogFence', 1920, SSD.y0, { len: 640 }); rects.push([SSD.x0, SSD.y0 - 8, 640, 10]);
    for (let y = SSD.y0 + 46; y <= SSD.y1; y += 46) for (const x of [SSD.x0, SSD.x1]) add('ssDogFence', x, y, { len: 46, v: 1 });
    rects.push([SSD.x0 - 6, SSD.y0, 12, SSD.y1 - SSD.y0]); rects.push([SSD.x1 - 6, SSD.y0, 12, SSD.y1 - SSD.y0]);
    add('ssDogFence', 1740, SSD.y1, { len: 280 }); add('ssDogFence', 2100, SSD.y1, { len: 280 });
    rects.push([SSD.x0, SSD.y1 - 8, 280, 10]); rects.push([1960, SSD.y1 - 8, 280, 10]);
    add('ssHurdle', 1760, 800); circs.push([1740, 798, 4]); circs.push([1780, 798, 4]);
    add('ssDogTunnel', 2080, 834); rects.push([2042, 822, 80, 12]);
    dyn.push({ get x() { return 1920 + Math.cos(now() * .7) * 200; }, get y() { return 808 + Math.sin(now() * .7) * 60; }, f: c => { const a = now() * .7; c.save(); c.translate(1920 + Math.cos(a) * 200, 808 + Math.sin(a) * 60); c.scale(-Math.sin(a) >= 0 ? 1 : -1, 1); ssPup(c, 0, 0, now(), true, '#f4e0c4'); c.restore(); } });
    dyn.push({ get x() { return 1770 + Math.sin(now() * .9) * 80; }, y: 864, f: c => { const t = now(), bx = 1770 + Math.sin(t * .9) * 80, d = Math.cos(t * .9) >= 0 ? 1 : -1, hop = Math.abs(Math.sin(t * 5)) * 6; c.fillStyle = 'rgba(0,0,0,.15)'; ell(c, bx, 865, 4, 1.6); c.fill(); c.fillStyle = '#e5484d'; circ(c, bx, 859 - hop, 4); c.fill(); c.fillStyle = '#fff'; circ(c, bx - 1.2, 857.6 - hop, 1.2); c.fill(); c.save(); c.translate(bx - d * 22, 866); c.scale(d, 1); ssPup(c, 0, 0, t, true, '#5a4a42'); c.restore(); } });
    dyn.push({ x: 2160, y: 856, f: c => { c.save(); c.translate(2160, 856); c.scale(-1, 1); ssPup(c, 0, 0, now(), false, '#e8a04a'); c.restore(); } });
    // rừng Seoul: vườn bướm, cây lớn, bãi cỏ hươu sao có hàng rào gỗ phía bắc
    add('ssNabiHouse', 560, 1010); rects.push([462, 960, 196, 50]);
    T('zelkova', 250, 1000, 12); T('willow', 900, 1000, 10); T('zelkova', 1700, 1000, 12); T('zelkova', 2300, 1000, 12);
    add('fence', 1325, 962, { len: 360 }); rects.push([1145, 952, 360, 10]);
    // sông Hàn: mặt nước, cầu Seongsu có xe chạy, du thuyền
    for (let x0 = 0; x0 < WW; x0 += 400) dyn.push({ x: x0 + 200, y: SSR - 30, f: c => ssRiver(c, x0, x0 + 400, SSR, now()) });
    add('ssBridge', 2100, SSR);
    dyn.push({ x: 2100, y: SSR + 1, f: c => ssBridgeCars(c, 2100, SSR + 6, WH, now()) });
    dyn.push({ get x() { return ssCruiseX(now()); }, y: 1196, f: c => ssCruise(c, now()) });
    for (const w of WALKSS) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('g_seongsudong', 130, 820, '성수동');
    SG('g_gongyu', 300, 492);
    SG('g_sujehwa', 666, 492);
    SG('g_byeokdol', 1100, 492);
    SG('g_popup', 1540, 492);
    SG('g_seongsuyeok', 2010, 476);
    SG('g_ttareungi', 1849, 592);
    SG('g_peullimaket', 500, 794);
    SG('g_seoulsup', 960, 830, '서울숲');
    SG('g_badakbunsu', 1250, 802);
    SG('g_nabi', 560, 1012);
    SG('g_seongsudaegyo', 1990, 1046, '성수대교');
    // nhân vật
    N('founderyoon', 400, 572); N('shoemakeroh', 770, 578); N('remotekim', 1240, 584); N('secondpark', 650, 862); N('dogjung', 1990, 946);
    gates.push({ type: 'gate', id: 'go_chuncheon', to: 'chuncheon', x: 60, y: 640, label: '← Tàu ITX về Chuncheon', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu ITX-Cheongchun về Chuncheon' });
    gates.push({ type: 'gate', id: 'go_daegu', to: 'daegu', x: 2340, y: 640, label: 'Tàu KTX đi Daegu →', lx: -70, ly: 100, arrow: '→', act: 'Đi tàu cao tốc KTX xuống thành phố Daegu' });
    pet = { type: 'pet', kind: 'kkotsasum', id: 'g_kkotsasum', x: 1320, y: 1010, home: [1320, 1010, 90], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Daegu giữa mùa hè: dãy phía bắc có trung tâm khám sức khỏe, cổng và hai tiệm của chợ thuốc Bắc, trung tâm tư vấn tâm lý, trung tâm phường có điểm tránh nóng; vỉa hè có ô che nắng ở chỗ qua đường và cột phun sương;
  // giữa là công viên: dụng cụ tập ngoài trời có cô Kim đang đi máy, gác chuông Dalgubeol có chày đánh chuông, quầy bánh bao dẹt bốc hơi; phía nam là đường đi bộ ven suối Sincheon, cầu đá, cò trắng đứng rình cá, đàn vịt bơi, cò xám lội trên bãi cát
  const WALKDG = [{ look: 'dg1', x: 700, y: 548, v: 18, x0: 200, x1: 1400 }, { look: 'dg2', x: 2000, y: 552, v: -16, x0: 1450, x1: 2300 }, { look: 'dg3', x: 1300, y: 934, v: 14, x0: 1150, x1: 1600 }, { look: 'dg5', x: 600, y: 1012, v: 46, x0: 160, x1: 2300 }, { look: 'dg6', x: 1800, y: 1032, v: -10, x0: 1200, x1: 2300 }];
  const DGR = 1080;
  function layoutDaegu() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // dãy phía bắc
    add('dgCheckupCenter', 300, 490); rects.push([176, 412, 248, 78]);
    add('dgHerbGate', 690, 490); rects.push([596, 478, 20, 12]); rects.push([764, 478, 20, 12]);
    add('dgHerbShop', 930, 490); rects.push([822, 420, 216, 70]);
    add('dgHerbShop2', 1160, 490); rects.push([1052, 420, 216, 70]);
    add('dgCounselCenter', 1520, 490); rects.push([1404, 420, 232, 70]);
    add('dgShelter', 2000, 490); rects.push([1854, 410, 292, 80]);
    T('zelkova', 500, 482, 12); T('zelkova', 1336, 482, 12); T('zelkova', 1745, 482, 12); T('zelkova', 2270, 482, 12);
    // vỉa hè: ô che nắng ở chỗ qua đường, cột phun sương, đèn đường
    for (const [x, y] of [[900, 596], [1960, 596], [1020, 700], [1820, 700]]) { add('dgParasol', x, y); circs.push([x, y - 2, 7]); }
    for (const x of [780, 1430, 2200]) { add('dgFogPole', x, 597); circs.push([x, 595, 5]); dyn.push({ x, y: 598, f: c => dgMist(c, x, 597, now()) }); }
    for (const x of [560, 1290, 1700]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // dụng cụ tập ngoài trời trên thảm cao su
    add('dgTwister', 760, 800); circs.push([760, 798, 12]); add('dgTwister', 830, 800); circs.push([830, 798, 12]);
    add('dgPullup', 990, 800); rects.push([952, 794, 76, 10]);
    add('dgSitup', 1050, 874); rects.push([1018, 862, 64, 14]);
    dyn.push({ x: 760, y: 872, f: c => dgWalker(c, 760, 872, now()) }); circs.push([760, 868, 16]);
    // gác chuông Dalgubeol trên quảng trường đá
    add('dgBellPavilion', 1320, 880); rects.push([1240, 868, 160, 14]);
    dyn.push({ x: 1320, y: 881, f: c => dgBell(c, 1320, 880, now()) });
    for (const x of [1150, 1490]) { add('bench', x, 906); rects.push([x - 28, 892, 56, 14]); }
    add('flowers', 1160, 724, { seed: 5 }); circs.push([1160, 720, 16]); add('flowers', 1480, 724, { seed: 9 }); circs.push([1480, 720, 16]);
    // quầy bánh bao dẹt, cô bán hàng, hơi nước bốc lên
    still('dg7', 1690, 760, 'down');
    add('dgManduStall', 1700, 802); rects.push([1622, 768, 156, 34]);
    dyn.push({ x: 1680, y: 803, f: c => dgSteam(c, 1680, 736, now()) });
    T('bush', 1560, 770, 14); T('zelkova', 2000, 900, 12); T('zelkova', 2300, 770, 12); T('zelkova', 600, 930, 12); T('big', 300, 760, 16);
    // ven suối Sincheon: liễu, sậy, cầu đá, cò, vịt
    for (const x of [420, 1600, 1880, 2290]) T('willow', x, 994, 10);
    for (const x of [250, 620, 860, 1180, 1660, 2120, 2340]) add('dgReeds', x, 1074);
    for (let x0 = 0; x0 < WW; x0 += 400) dyn.push({ x: x0 + 200, y: DGR + 1, f: c => dgStream(c, x0, x0 + 400, DGR, now()) });
    add('dgStones', 1500, DGR + 2);
    dyn.push({ x: 1516, y: 1129, f: c => dgHeron(c, 1516, 1128, now()) });
    dyn.push({ get x() { return dgDucksX(now()); }, y: 1157, f: c => dgDucks(c, now()) });
    for (const w of WALKDG) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('dg_daegu', 130, 820, '대구');
    SG('dg_geomjinsenteo', 300, 492);
    SG('dg_yangnyeongsi', 690, 492);
    SG('dg_yakjae', 930, 492);
    SG('dg_sangdamsenteo', 1520, 492);
    SG('dg_swimteo', 2000, 492);
    SG('dg_geuneulmak', 900, 600);
    SG('dg_undonggigu', 830, 804);
    SG('dg_daejong', 1320, 884);
    SG('dg_napjakmandu', 1700, 806);
    SG('dg_sincheon', 700, 992, '신천');
    SG('dg_jinggeomdari', 1500, 1060);
    // nhân vật
    N('drseo', 400, 572); N('herbmaster', 1040, 578); N('counselmin', 1620, 580); N('shelterkang', 2100, 584); N('trainerbae', 900, 884);
    gates.push({ type: 'gate', id: 'go_seongsu', to: 'seongsu', x: 60, y: 640, label: '← Tàu KTX về Seoul (Seongsu)', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu KTX về Seoul, tới phố Seongsu' });
    gates.push({ type: 'gate', id: 'go_sokcho', to: 'sokcho', x: 2340, y: 640, label: 'Xe buýt đi Sokcho →', lx: -70, ly: 100, arrow: '→', act: 'Đi xe buýt cao tốc lên Sokcho, dưới chân núi Seorak' });
    pet = { type: 'pet', kind: 'waegari', id: 'dg_waegari', x: 1960, y: 1050, home: [1960, 1046, 80], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Sokcho mùa thu: dãy phía bắc có cổng núi Seorak, biển cẩn thận cháy rừng, trạm quan trắc khí hậu, cổng chợ hải sản, tiệm gà sốt, giàn phơi mực, nhà nghỉ lợp pin mặt trời, điểm thu gom rác;
  // phía tây là khu chân núi: tảng đá rung, đường mòn có rào dây, cây phong đỏ, sơn dương; giữa là làng Abai có cổng gỗ, quán dồi bốc hơi; bờ hồ có bến phà kéo dây; phía đông là hải đăng và đình Yeonggeumjeong trên ghềnh đá ngoài biển
  const WALKSK = [{ look: 'skc1', x: 600, y: 548, v: 18, x0: 200, x1: 1300 }, { look: 'skc2', x: 2000, y: 552, v: -14, x0: 1350, x1: 2300 }, { look: 'skc3', x: 1100, y: 752, v: 12, x0: 900, x1: 1700 }, { look: 'skc4', x: 600, y: 1012, v: 30, x0: 160, x1: 2300 }, { look: 'skc5', x: 1900, y: 1032, v: -12, x0: 1200, x1: 2300 }, { look: 'skc7', x: 1300, y: 975, v: 10, x0: 1000, x1: 1800 }];
  const SKR = 1080;
  function layoutSokcho() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // dãy phía bắc
    add('skSeorakGate', 300, 490); rects.push([168, 476, 264, 16]);
    add('skFireSign', 540, 520); rects.push([510, 512, 60, 10]);
    add('skWeatherStation', 860, 490); rects.push([752, 420, 230, 70]);
    dyn.push({ x: 944, y: 491, f: c => skAnemo(c, 944, 292, now()) });
    add('skMarketGate', 1220, 490); rects.push([1086, 478, 28, 12]); rects.push([1326, 478, 28, 12]);
    add('skChickenShop', 1500, 490); rects.push([1392, 420, 216, 70]);
    add('skSquidRack', 1740, 522); rects.push([1656, 510, 168, 14]);
    dyn.push({ x: 1740, y: 523, f: c => skSquids(c, 1740, 522, now()) });
    add('skPension', 2000, 490); rects.push([1886, 420, 228, 70]);
    dyn.push({ x: 2000, y: 491, f: c => skGlint(c, 2000, 490, now()) });
    add('skRecycleStation', 2260, 520); rects.push([2150, 470, 240, 52]);
    T('ginkgo', 1040, 482, 0); T('ginkgo', 2140, 482, 0);
    // vỉa hè: đèn đường
    for (const x of [700, 1300, 1620]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // khu chân núi: tảng đá rung, đường mòn rào dây, biển cấm vào, cây phong
    add('skRockingRock', 420, 830); rects.push([340, 800, 168, 32]);
    add('skRopeFence', 600, 790); rects.push([534, 784, 132, 8]);
    add('skRopeFence', 260, 930); rects.push([194, 924, 132, 8]);
    add('skNoEntry', 800, 950); circs.push([800, 948, 5]);
    add('mapleTree', 230, 800); circs.push([230, 798, 8]);
    add('mapleTree', 700, 830); circs.push([700, 828, 8]);
    add('mapleTree', 960, 960); circs.push([960, 958, 8]);
    T('ginkgo', 860, 760, 10);
    still('skc6', 300, 870, 'right');
    // làng Abai: cổng gỗ, ba nhà thấp, quán dồi có nồi hấp bốc hơi
    add('skAbaiArch', 1260, 790); circs.push([1198, 788, 7]); circs.push([1322, 788, 7]);
    add('skAbaiHouse', 1080, 900); rects.push([994, 830, 172, 70]);
    add('skAbaiHouse2', 1440, 900); rects.push([1366, 830, 148, 70]);
    dyn.push({ x: 1497, y: 901, f: c => dgSteam(c, 1497, 858, now()) });
    add('skAbaiHouse', 1720, 900); rects.push([1646, 830, 148, 70]);
    T('persimmon', 1580, 780, 10);
    // bờ hồ: bến phà kéo dây, phà chạy qua lại
    add('skFerryDock', 1560, 1076);
    dyn.push({ x: 1560, get y() { return skFerryY(now()) + 1; }, f: c => skFerry(c, 1560, now()) });
    // phía đông: ghế ngắm biển, hải đăng, đình Yeonggeumjeong trên ghềnh đá
    for (const x of [1960, 2100]) { add('bench', x, 960); rects.push([x - 28, 946, 56, 14]); }
    add('mapleTree', 1880, 800); circs.push([1880, 798, 8]);
    T('ginkgo', 2200, 790, 10);
    add('lighthouse', 2320, 990); circs.push([2320, 982, 24]);
    add('rockPile', 2290, 1078, { seed: 3 });
    add('skYeonggeumjeong', 2160, 1244);
    dyn.push({ x: 2160, y: 1245, f: c => skSplash(c, 2160, 1244, now()) });
    for (let k = 0; k < 4; k++) dyn.push({ get x() { return skGullX(k, now()); }, y: 1300, f: c => skGull(c, k, now()) });
    for (const w of WALKSK) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('sk_sokcho', 130, 820, '속초');
    SG('sk_seoraksan', 300, 492);
    SG('sk_sanbuljosim', 540, 522);
    SG('sk_susansijang', 1220, 492);
    SG('sk_dakgangjeong', 1500, 492);
    SG('sk_ojingeo', 1740, 524);
    SG('sk_heundeulbawi', 420, 832);
    SG('sk_danpung', 700, 832);
    SG('sk_abaimaeul', 1260, 792);
    SG('sk_gaetbae', 1592, 1076);
    SG('sk_cheongchoho', 300, 992, '청초호');
    SG('sk_yeonggeumjeong', 2160, 1062);
    // nhân vật
    N('rangerchoi', 420, 578); N('climateyoon', 960, 580); N('pensionlee', 1980, 582); N('cleanerjo', 2200, 584); N('abaigran', 1440, 930);
    gates.push({ type: 'gate', id: 'go_daegu', to: 'daegu', x: 60, y: 640, label: '← Xe buýt về Daegu', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt cao tốc về thành phố Daegu' });
    gates.push({ type: 'gate', id: 'go_gwanghwamun', to: 'gwanghwamun', x: 2340, y: 640, label: 'Xe buýt đi Seoul →', lx: -50, ly: 100, arrow: '→', act: 'Đi xe buýt cao tốc về Seoul, tới quảng trường Gwanghwamun' });
    pet = { type: 'pet', kind: 'sanyang', id: 'sk_sanyang', x: 560, y: 900, home: [560, 890, 90], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Gwanghwamun mùa tuyết: dãy phía bắc có tòa soạn báo, sạp báo, phòng tiếp dân với máy cấp giấy tờ, tường cung và cổng Gwanghwamun có lính gác, mái điện Geunjeongjeon sau tường, tượng haechi, xe bánh cá, xe hạt dẻ, điểm sẻ chia than;
  // giữa là quảng trường lát đá có tượng vua Sejong, tượng đô đốc Yi Sun-sin, cổng đèn lễ hội ánh sáng, người tuyết, dây chuyền chuyền than; phía nam là đường đi bộ ven suối Cheonggyecheon
  const WALKGH = [{ look: 'ghc1', x: 1300, y: 760, v: 14, x0: 1020, x1: 1480 }, { look: 'ghc2', x: 1272, y: 768, v: 14, x0: 992, x1: 1452 }, { look: 'ghc3', x: 500, y: 552, v: 20, x0: 150, x1: 840 }, { look: 'ghc4', x: 1900, y: 556, v: -12, x0: 1760, x1: 2120 }, { look: 'ghc5', x: 800, y: 1022, v: 8, x0: 300, x1: 1200 }, { look: 'ghc6', x: 1700, y: 1028, v: -16, x0: 1300, x1: 2300 }, { look: 'ghc7', x: 2150, y: 950, v: 10, x0: 1900, x1: 2320 }];
  const GHR = 1080;
  function layoutGwanghwamun() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // dãy phía bắc: tòa soạn, sạp báo, phòng tiếp dân, máy cấp giấy tờ
    add('ghNewsBuilding', 300, 490); rects.push([182, 420, 236, 70]);
    dyn.push({ x: 300, y: 491, f: c => ghTicker(c, 300, 453, now()) });
    add('ghNewsstand', 470, 540); rects.push([434, 520, 72, 22]);
    add('ghCivilOffice', 720, 490); rects.push([608, 420, 224, 70]);
    add('ghKiosk', 860, 534); circs.push([860, 530, 16]);
    // tường cung, cổng Gwanghwamun, mái điện Geunjeongjeon sau tường
    add('ghHallRoof', 1600, 470);
    add('ghWall', 928, 490); add('ghWall', 1472, 490); add('ghWall', 1636, 490); rects.push([846, 440, 164, 50]); rects.push([1390, 440, 328, 50]);
    add('ghGate', 1200, 490); rects.push([1010, 440, 380, 50]);
    dyn.push({ x: 1030, y: 533, f: c => ghBanner(c, 1030, 532, now(), '#ffd24a') }); circs.push([1030, 530, 4]);
    dyn.push({ x: 1370, y: 533, f: c => ghBanner(c, 1370, 532, now(), '#3f6fb0') }); circs.push([1370, 530, 4]);
    still('ghg1', 1150, 548, 'down'); still('ghg2', 1250, 548, 'down');
    add('ghHaechi', 1440, 548); rects.push([1408, 526, 64, 24]);
    // xe bánh cá, xe hạt dẻ, điểm sẻ chia than
    add('ghBungeoStall', 1830, 490); rects.push([1770, 448, 120, 44]);
    dyn.push({ x: 1830, y: 491, f: c => ghWarm(c, 1800, 436, now()) });
    add('ghGunbamStall', 2010, 520); rects.push([1962, 486, 96, 36]);
    dyn.push({ x: 2010, y: 521, f: c => ghWarm(c, 1995, 460, now()) });
    add('ghBriquettePoint', 2240, 490); rects.push([2126, 420, 228, 70]);
    // vỉa hè: đèn đường
    for (const x of [580, 1720, 2110]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // quảng trường: tượng vua Sejong, tượng đô đốc Yi Sun-sin, cổng đèn, người tuyết, cây phủ tuyết
    add('ghSejong', 900, 860); rects.push([816, 840, 168, 22]); rects.push([828, 756, 144, 84]);
    add('ghIsunsin', 1600, 860); rects.push([1536, 840, 128, 22]); rects.push([1562, 744, 76, 96]);
    add('ghLightArch', 1250, 980); circs.push([1159, 976, 9]); circs.push([1341, 976, 9]);
    dyn.push({ x: 1250, y: 981, f: c => ghBulbs(c, 1250, 980, now()) });
    add('ghSnowman', 330, 820); circs.push([330, 812, 16]);
    add('snowPine', 560, 790); circs.push([560, 788, 12]); add('snowTree', 180, 930); circs.push([180, 928, 9]);
    add('snowTree', 2000, 760); circs.push([2000, 758, 9]); add('snowPine', 2270, 800); circs.push([2270, 798, 12]);
    add('snowTree', 2330, 990); circs.push([2330, 988, 9]);
    for (const x of [420, 1440]) { add('bench', x, 960); rects.push([x - 28, 946, 56, 14]); }
    dyn.push({ x: 1900, y: 881, f: c => ghChain(c, 1900, 880, now()) }); rects.push([1844, 866, 226, 18]);
    for (const w of WALKGH) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('gh_gapandae', 470, 542);
    SG('gh_gyeongbokgung', 980, 556, '경복궁');
    SG('gh_gwanghwamun', 1200, 492);
    SG('gh_sumunjang', 1200, 556);
    SG('gh_geunjeongjeon', 1600, 492);
    SG('gh_haechi', 1440, 550);
    SG('gh_bungeoppang', 1830, 492);
    SG('gh_gunbam', 2010, 522);
    SG('gh_sejong', 900, 862);
    SG('gh_isunsin', 1600, 862);
    SG('gh_bitchukje', 1250, 982);
    SG('gh_cheonggyecheon', 600, 1040, '청계천');
    // nhân vật
    N('deskjin', 330, 578); N('minwonyu', 720, 580); N('palacehan', 1060, 580); N('sumunjang', 1330, 584); N('shareoh', 2240, 584);
    gates.push({ type: 'gate', id: 'go_sokcho', to: 'sokcho', x: 60, y: 640, label: '← Xe buýt về Sokcho', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt cao tốc về Sokcho, dưới chân núi Seorak' });
    gates.push({ type: 'gate', id: 'go_boseong', to: 'boseong', x: 2340, y: 640, label: 'Xe buýt đi Boseong →', lx: -60, ly: -58, arrow: '→', act: 'Đi xe buýt cao tốc xuống Boseong, tới đồi chè xanh mùa xuân' });
    pet = { type: 'pet', kind: 'jikbakguri', id: 'gh_jikbakguri', x: 2140, y: 840, home: [2140, 830, 90], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Boseong mùa xuân: dãy phía bắc có hàng tuyết tùng, quán trà mái ngói, bàn trà, lán sao chè có chảo gang, cửa hàng sản phẩm trà và bộ phát trực tiếp, quán kem trà xanh;
  // bên kia đường quê là đồi chè xếp luống có lối đất, cổng lễ hội trà, người hái chè; phía tây là cối xay nước, phía đông là đồi đỗ quyên, chiếu rau rừng; phía nam là đường ven suối
  const WALKBS = [{ look: 'bsc1', x: 300, y: 552, v: 14, x0: 150, x1: 560 }, { look: 'bsc2', x: 1300, y: 560, v: -12, x0: 1100, x1: 1500 }, { look: 'bsc3', x: 2000, y: 548, v: -12, x0: 1700, x1: 2250 }, { look: 'bsc4', x: 700, y: 1060, v: 8, x0: 460, x1: 1100 }, { look: 'bsc5', x: 1800, y: 1056, v: -14, x0: 1300, x1: 2300 }, { look: 'bsc6', x: 1000, y: 778, v: 10, x0: 880, x1: 1200 }, { look: 'bsc7', x: 2150, y: 870, v: 12, x0: 2000, x1: 2320 }];
  const BSR = 1080;
  const BSROWS = [760, 820, 880, 940, 1000], BSSEG = [[660, 'bsTeaRow', 260], [1040, 'bsTeaRowL', 340], [1460, 'bsTeaRowL', 340], [1840, 'bsTeaRow', 260]];
  function layoutBoseong() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // hàng tuyết tùng hai bên đường vào
    for (const x of [150, 230, 310, 390]) { add('bsCedar', x, 500); circs.push([x, 498, 9]); }
    for (const [x, y] of [[110, 930], [200, 1000]]) { add('bsCedar', x, y); circs.push([x, y - 2, 10]); }
    // dãy phía bắc: quán trà, bàn trà, lán sao chè
    add('bsTeaHouse', 640, 490); rects.push([528, 436, 224, 54]);
    add('bsTeaTable', 830, 556); rects.push([794, 540, 72, 18]);
    add('bsRoastShed', 1050, 490); rects.push([936, 440, 228, 50]);
    dyn.push({ x: 1050, y: 491, f: c => { bsSteam(c, 1020, 446, now()); bsSteam(c, 1080, 446, now() + 1.7); } });
    // cửa hàng sản phẩm trà, bộ phát trực tiếp, quán kem
    add('bsGoodsShop', 1500, 490); rects.push([1394, 436, 212, 54]);
    add('bsLiveSet', 1690, 548); rects.push([1660, 530, 70, 20]);
    dyn.push({ x: 1690, y: 549, f: c => bsLiveRec(c, 1680, 440, now()) });
    add('bsIceShop', 1920, 490); rects.push([1836, 440, 168, 50]);
    for (const x of [2120, 2270]) T('cherry', x, 500, 9);
    for (const x of [1220, 1770]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // đồi chè xếp luống: lối đất giữa các khoảnh, cổng lễ hội ở lối giữa
    for (const y of BSROWS) for (const [x, k, w] of BSSEG) { add(k, x, y); rects.push([x - w / 2, y - 24, w, 24]); }
    add('bsFestArch', 1250, 716); circs.push([1190, 714, 6]); circs.push([1310, 714, 6]);
    still('bsp1', 640, 898, 'down'); still('bsp2', 1420, 778, 'left'); still('bsp3', 1800, 958, 'right');
    add('bsBaskets', 480, 960); circs.push([480, 956, 18]);
    add('bsAzalea', 430, 890); circs.push([430, 886, 22]);
    // cối xay nước bên suối
    add('bsWaterWheel', 330, 1050); rects.push([272, 992, 162, 60]);
    dyn.push({ x: 326, y: 1051, f: c => bsWheel(c, 326, 1050, now()) });
    // đồi đỗ quyên phía đông, chiếu rau rừng
    for (const [x, y] of [[2060, 760], [2180, 820], [2290, 760], [2120, 950], [2270, 940]]) { add('bsAzalea', x, y); circs.push([x, y - 4, 22]); }
    add('bsNamulMat', 2080, 1012); rects.push([2034, 996, 92, 18]); still('bsg1', 2016, 1004, 'right');
    add('bench', 1200, 1046); rects.push([1172, 1032, 56, 14]);
    for (const w of WALKBS) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('bs_samnamugil', 470, 556, '삼나무 길');
    SG('bs_chatjip', 640, 492);
    SG('bs_dagi', 830, 558);
    SG('bs_gamasot', 1050, 492);
    SG('bs_icecream', 1920, 492);
    SG('bs_nokchabat', 560, 716, '녹차밭');
    SG('bs_chukje', 1250, 718);
    SG('bs_chatbaguni', 480, 962);
    SG('bs_cheoljjuk', 2180, 822);
    SG('bs_mullebanga', 330, 1052);
    SG('bs_bomnamul', 2080, 1014);
    SG('bs_yulpo', 2290, 1034, '율포 해변');
    // nhân vật
    N('teamaster', 640, 580); N('farmerkang', 1050, 584); N('livepark', 1630, 582); N('icecreamkim', 1920, 584); N('grandmajeong', 1000, 838);
    gates.push({ type: 'gate', id: 'go_gwanghwamun', to: 'gwanghwamun', x: 60, y: 640, label: '← Xe buýt về Seoul', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt cao tốc về Seoul, tới quảng trường Gwanghwamun' });
    gates.push({ type: 'gate', id: 'go_paju', to: 'paju', x: 2340, y: 640, label: 'Xe buýt đi Paju →', lx: -60, ly: -58, arrow: '→', act: 'Đi xe buýt cao tốc lên Paju, tới thành phố sách mùa mưa' });
    pet = { type: 'pet', kind: 'gorani', id: 'bs_gorani', x: 2170, y: 880, home: [2170, 880, 110], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Paju mùa mưa: dãy phía bắc có bia 출판도시, nhà xuất bản, hiệu sách cũ, quán cà phê sách mái hiên sâu có nước nhỏ giọt, xưởng vẽ webtoon, xưởng in có máy in quay;
  // bên kia đường là quảng trường lát đá ướt: tủ kính chữ in kim loại, vũng nước có trẻ con mặc áo mưa, tượng sách mở, kệ sách tranh; phía nam là lối gỗ ven đầm lau sậy
  const WALKPJ = [{ look: 'pjc1', x: 300, y: 552, v: 13, x0: 150, x1: 560 }, { look: 'pjc2', x: 1300, y: 562, v: -11, x0: 1090, x1: 1500 }, { look: 'pjc3', x: 2000, y: 548, v: -12, x0: 1700, x1: 2250 }, { look: 'pjc4', x: 700, y: 1060, v: 9, x0: 300, x1: 1100 }, { look: 'pjc5', x: 1800, y: 1058, v: -13, x0: 1300, x1: 2300 }, { look: 'pjc6', x: 1300, y: 900, v: 10, x0: 1240, x1: 1400 }, { look: 'pjc7', x: 2000, y: 960, v: -9, x0: 1900, x1: 2200 }];
  const PJR = 1090;
  function layoutPaju() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // cây ướt mưa hai đầu phố
    for (const x of [160, 290, 2190, 2310]) { add('pjTree', x, 500); circs.push([x, 498, 10]); }
    for (const [x, y] of [[150, 900], [260, 990], [2290, 880]]) { add('pjTree', x, y); circs.push([x, y - 2, 11]); }
    // dãy phía bắc: bia thành phố sách, nhà xuất bản, hiệu sách cũ
    add('pjCityMon', 430, 494); rects.push([380, 474, 100, 22]);
    add('pjPubHouse', 680, 490); rects.push([552, 436, 256, 54]);
    add('pjUsedBooks', 960, 490); rects.push([852, 440, 216, 50]);
    // quán cà phê sách: khách trú mưa dưới mái hiên, nước nhỏ giọt từ mép hiên
    add('pjBookCafe', 1320, 490); rects.push([1184, 436, 272, 54]);
    still('pjs1', 1226, 512, 'down'); still('pjs2', 1414, 514, 'down');
    dyn.push({ x: 1320, y: 524, f: c => pjDrips(c, 1166, 1474, 392, 522, now()) });
    // xưởng vẽ webtoon, xưởng in có máy in đang chạy
    add('pjStudio', 1640, 490); rects.push([1546, 440, 188, 50]);
    add('pjPrintShop', 1960, 490); rects.push([1842, 436, 236, 54]);
    dyn.push({ x: 1960, y: 491, f: c => pjPress(c, 1904, 420, now()) });
    for (const x of [1110, 1790]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // quảng trường phía nam
    add('pjTypeCase', 560, 780); rects.push([506, 758, 108, 24]); still('pjs4', 600, 826, 'up');
    dyn.push({ x: 860, y: 878, f: c => pjRipples(c, 860, 900, 66, 20, now()) });
    still('pjk1', 800, 906, 'right'); still('pjk2', 924, 898, 'left');
    add('pjBookSculpt', 1160, 800); rects.push([1112, 776, 96, 26]);
    add('pjPicStand', 1500, 790); rects.push([1446, 772, 108, 20]); still('pjs3', 1478, 826, 'up');
    add('bench', 1820, 820); rects.push([1792, 806, 56, 14]);
    add('bench', 1000, 1046); rects.push([972, 1032, 56, 14]);
    // lau sậy mép đầm
    for (const x of [80, 230, 420, 610, 790, 980, 1170, 1380, 1560, 1740, 1930, 2120, 2310]) add('pjReeds', x + ((x * 7) % 40) - 20, 1150);
    for (const w of WALKPJ) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('pj_chulpandosi', 430, 496);
    SG('pj_heonchaekbang', 960, 492);
    SG('pj_bukkape', 1320, 492);
    SG('pj_cheoma', 1190, 520);
    SG('pj_inswaeso', 1960, 492);
    SG('pj_hwalja', 560, 782);
    SG('pj_murungdeongi', 860, 902);
    SG('pj_ubi', 800, 908);
    SG('pj_jogaksang', 1160, 802);
    SG('pj_geurimchaek', 1500, 792);
    SG('pj_heyri', 2250, 760, '헤이리 마을');
    SG('pj_galdae', 1840, 1030, '갈대 습지');
    // nhân vật
    N('editoryoo', 680, 580); N('latebloomer', 960, 584); N('bookcafeshin', 1320, 584); N('authorbaek', 1640, 584); N('printerjung', 1960, 584);
    gates.push({ type: 'gate', id: 'go_boseong', to: 'boseong', x: 60, y: 640, label: '← Xe buýt về Boseong', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt cao tốc về Boseong, tới đồi chè xanh' });
    gates.push({ type: 'gate', id: 'go_ulsan', to: 'ulsan', x: 2340, y: 640, label: 'Tàu KTX đi Ulsan →', lx: -60, ly: 100, arrow: '→', act: 'Đi tàu KTX xuống Ulsan, thành phố công nghiệp cuối hè' });
    pet = { type: 'pet', kind: 'pjfrog', id: 'pj_cheonggaeguri', x: 1560, y: 990, home: [1560, 980, 110], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Ulsan cuối hè: dãy phía bắc có viện kinh tế, cổng xưởng đóng tàu với cần cẩu khổng lồ, viện ô tô tương lai, trạm nạp hydro, bảo tàng cá voi, chồng container;
  // bên kia đường là quảng trường đá sáng: vách đá khắc Bangudae, đài phun đuôi cá voi, lầu Taehwaru, rừng tre phía đông; phía nam là đường chạy bộ đỏ ven sông Taehwa có cá hồi nhảy
  const WALKUL = [{ look: 'ulc1', x: 300, y: 552, v: 13, x0: 150, x1: 560 }, { look: 'ulc2', x: 1300, y: 562, v: -11, x0: 1060, x1: 1500 }, { look: 'ulc3', x: 2000, y: 548, v: -12, x0: 1700, x1: 2250 }, { look: 'ulc4', x: 700, y: 1060, v: 9, x0: 300, x1: 1100 }, { look: 'ulc5', x: 1800, y: 1058, v: -13, x0: 1300, x1: 2300 }, { look: 'ulc6', x: 1100, y: 940, v: 10, x0: 1000, x1: 1350 }, { look: 'ulc7', x: 600, y: 992, v: -9, x0: 500, x1: 690 }];
  const ULR = 1090;
  function layoutUlsan() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // cây hai đầu phố và bồn cỏ phía tây
    for (const x of [160, 290, 2250, 2330]) { add('ulTree', x, 500); circs.push([x, 498, 10]); }
    for (const [x, y] of [[140, 880], [250, 990]]) { add('ulTree', x, y); circs.push([x, y - 2, 11]); }
    // dãy phía bắc: viện kinh tế, xưởng đóng tàu có cần cẩu chạy, viện ô tô, trạm hydro, bảo tàng cá voi, container
    add('ulEconLab', 470, 490); rects.push([356, 436, 230, 54]);
    add('ulShipyard', 820, 490); rects.push([640, 436, 360, 54]);
    dyn.push({ x: 820, y: 491, f: c => ulCraneTrolley(c, 820, 490 - 178, now()) });
    dyn.push({ x: 820, y: 492, f: c => ulSparks(c, 760 + ((now() * .2) | 0) % 3 * 50, 490 - 136, now()) });
    add('ulCarLab', 1180, 490); rects.push([1060, 436, 240, 54]);
    add('ulH2Station', 1420, 490); rects.push([1334, 450, 172, 40]); still('uls4', 1508, 514, 'left');
    add('ulWhaleMuseum', 1720, 490); rects.push([1590, 436, 264, 54]);
    add('ulContainers', 2060, 490); rects.push([1950, 450, 222, 40]);
    for (const x of [1030, 1560]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // quảng trường: vách đá khắc, đài phun đuôi cá voi có trẻ con chơi nước, ghế, lầu Taehwaru
    add('ulPetroglyph', 420, 800); rects.push([342, 776, 160, 26]); still('uls3', 440, 848, 'up');
    add('ulWhaleTail', 800, 860); rects.push([738, 846, 124, 26]);
    dyn.push({ x: 800, y: 870, f: c => { ulSpray(c, 772, 852, now()); ulSpray(c, 828, 852, now() + .37); } });
    still('uls1', 728, 902, 'right'); still('uls2', 872, 898, 'left');
    add('bench', 1080, 820); rects.push([1052, 806, 56, 14]);
    for (const x of [1000, 1360]) { add('ulCrape', x, 800); circs.push([x, 796, 30]); }
    add('ulTaehwaru', 1560, 900); rects.push([1444, 870, 232, 30]);
    // rừng tre phía đông: hai hàng so le sát nhau, lối đất đi dọc phía trước
    for (const x of [1950, 2070, 2190, 2310]) { add('ulBamboo', x, 830); circs.push([x, 828, 22]); }
    for (const x of [2010, 2130, 2250, 2350]) { add('ulBamboo', x, 880); circs.push([x, 878, 22]); }
    add('bench', 960, 1030); rects.push([932, 1016, 56, 14]);
    // cá hồi nhảy trên sông
    for (const [x, y, k] of [[700, 1140, 0], [1500, 1170, 1], [2050, 1135, 2], [300, 1180, 3]]) dyn.push({ x, y: ULR - 2, f: c => ulSalmon(c, x, y, now(), k) });
    for (const w of WALKUL) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('ul_joseonso', 820, 492);
    SG('ul_keurein', 978, 494);
    SG('ul_susochungjeonso', 1420, 492);
    SG('ul_goraebangmulgwan', 1720, 492);
    SG('ul_keonteineo', 2060, 492);
    SG('ul_amgakhwa', 420, 802);
    SG('ul_gorae', 800, 862);
    SG('ul_taehwaru', 1560, 902);
    SG('ul_simnidaesup', 1880, 935, '십리대숲');
    SG('ul_daenamu', 2130, 884);
    SG('ul_ganjeolgot', 1180, 1030, '간절곶');
    SG('ul_yeoneo', 700, 1072);
    // nhân vật
    N('ecojoo', 470, 580); N('safetykwak', 820, 584); N('engineerseol', 1180, 584); N('whalego', 1720, 584); N('riverbong', 1830, 990);
    gates.push({ type: 'gate', id: 'go_paju', to: 'paju', x: 60, y: 640, label: '← Tàu KTX về Paju', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu KTX về Paju, tới thành phố sách mùa mưa' });
    gates.push({ type: 'gate', id: 'go_sejong', to: 'sejong', x: 2340, y: 640, label: 'Tàu KTX đi Sejong →', lx: -60, ly: 100, arrow: '→', act: 'Đi tàu KTX lên Sejong, thành phố hành chính đầu thu' });
    pet = { type: 'pet', kind: 'ulegret', id: 'ul_baengno', x: 1330, y: 1000, home: [1330, 990, 110], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Sejong đầu thu: dãy phía bắc có khu chính phủ dài thấp với vườn trên mái, văn phòng tư vấn pháp luật, thư viện mái cong như trang sách, trạm xe đạp 어울링, trạm xe buýt nhanh, biển đại lộ;
  // bên kia đường là công viên hồ: bãi cỏ phía tây có luống hoa cánh bướm, quảng trường giữa có hoa mugunghwa và sân chơi, hồ có vịt phía đông; phía nam là đường đi bộ và đường xe đạp ven sông Geum có cầu tròn Ieung
  const WALKSJ = [{ look: 'sjc1', x: 300, y: 552, v: 13, x0: 150, x1: 760 }, { look: 'sjc2', x: 1300, y: 562, v: -11, x0: 1080, x1: 1460 }, { look: 'sjc3', x: 2000, y: 548, v: -14, x0: 1700, x1: 2250 }, { look: 'sjc4', x: 700, y: 1060, v: 7, x0: 300, x1: 1100 }, { look: 'sjc5', x: 1800, y: 1058, v: -13, x0: 1300, x1: 2300 }, { look: 'sjc6', x: 1000, y: 950, v: 10, x0: 760, x1: 1150 }, { look: 'sjc7', x: 900, y: 990, v: -9, x0: 760, x1: 1020 }];
  const SJR = 1090, SJL = { x: 2110, y: 880, rx: 210, ry: 88 };
  function layoutSejong() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // cây hai đầu phố và trên bãi cỏ phía tây
    for (const x of [160, 290, 2250, 2330]) { add('sjTree', x, 500); circs.push([x, 498, 10]); }
    for (const [x, y] of [[90, 880], [560, 1012]]) { add('sjTree', x, y); circs.push([x, y - 2, 11]); }
    // dãy phía bắc: khu chính phủ, văn phòng luật, thư viện, trạm xe đạp, trạm xe buýt, biển đại lộ
    add('sjCheongsa', 560, 490); rects.push([388, 440, 344, 50]);
    add('sjLawCenter', 920, 490); rects.push([818, 440, 204, 50]);
    add('sjLibrary', 1250, 490); rects.push([1116, 436, 268, 54]);
    add('sjBikeStation', 1560, 490); rects.push([1462, 452, 196, 38]);
    add('sjBusStop', 1840, 490); rects.push([1770, 456, 128, 34]); circs.push([1916, 492, 5]);
    add('sjRoadSign', 2060, 494); circs.push([2060, 492, 6]);
    for (const x of [1060, 1700]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // bãi cỏ phía tây: luống hoa cánh bướm, có người chụp ảnh
    add('sjCosmos', 420, 820); rects.push([356, 808, 128, 20]); still('sjs1', 470, 872, 'up');
    for (const [x, y] of [[190, 760], [260, 960]]) { add('sjCosmos', x, y); rects.push([x - 64, y - 12, 128, 20]); }
    // quảng trường giữa: bụi mugunghwa, ghế, sân chơi có trẻ con, chị Jiyoung với xe đẩy
    add('sjMugunghwa', 700, 820); circs.push([700, 816, 30]);
    add('bench', 880, 830); rects.push([852, 816, 56, 14]);
    add('bench', 1080, 1020); rects.push([1052, 1006, 56, 14]);
    add('sjPlayground', 1300, 860); rects.push([1192, 836, 216, 26]);
    still('sjk1', 1200, 922, 'right'); still('sjk2', 1424, 904, 'left');
    add('sjStroller', 1478, 944); circs.push([1478, 940, 14]);
    // vịt bơi trên hồ
    for (const k of [0, 1]) dyn.push({ get x() { return SJL.x + Math.cos(now() * .12 + k * 3) * 140; }, get y() { return SJL.y + Math.sin(now() * .12 + k * 3) * 48; }, f: c => { const a = now() * .12 + k * 3; sjDuck(c, SJL.x + Math.cos(a) * 140, SJL.y + Math.sin(a) * 48, now() + k, -Math.sin(a)); } });
    for (const w of WALKSJ) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('sj_cheongsa', 530, 492);
    SG('sj_oksangjeongwon', 600, 494);
    SG('sj_doseogwan', 1220, 492);
    SG('sj_eoulling', 1478, 492);
    SG('sj_beoseuchaero', 1916, 494);
    SG('sj_hannuri', 2060, 496);
    SG('sj_kosmoseu', 420, 830);
    SG('sj_mugunghwa', 700, 824);
    SG('sj_yumocha', 1478, 946);
    SG('sj_hosugongwon', 1780, 970, '호수공원');
    SG('sj_geumgang', 500, 1072);
    SG('sj_ieungdari', 1700, 1072);
    // nhân vật
    N('officerhan', 560, 584); N('lawyernam', 920, 584); N('linguistkang', 1250, 584); N('bikejeon', 1560, 584); N('momyoon', 1530, 944);
    gates.push({ type: 'gate', id: 'go_ulsan', to: 'ulsan', x: 60, y: 640, label: '← Tàu KTX về Ulsan', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu KTX về Ulsan, thành phố công nghiệp cuối hè' });
    gates.push({ type: 'gate', id: 'go_gwangju', to: 'gwangju', x: 2340, y: 640, label: 'Tàu KTX đi Gwangju →', lx: -60, ly: 100, arrow: '→', act: 'Đi tàu KTX xuống Gwangju, thành phố nghệ thuật cuối thu' });
    pet = { type: 'pet', kind: 'sjhedgehog', id: 'sj_goseumdochi', x: 380, y: 990, home: [380, 985, 80], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Gwangju cuối thu: dãy phía bắc có tòa triển lãm Biennale, Trung tâm Văn hóa châu Á mái cỏ, ngôi nhà gạch đỏ cũ, tường làng Chim cánh cụt, xe khoai nướng, biển phố 충장로;
  // bên kia đường: bãi cỏ phía tây có cây hồng và giá vẽ, quảng trường giữa có kệ hoa cúc, sân diễn pansori, góc muối kimchi; bãi lau phía đông có sóc; phía nam là lối đi ven sông Yeongsan
  const WALKGW = [{ look: 'gwc1', x: 300, y: 552, v: 13, x0: 150, x1: 760 }, { look: 'gwc2', x: 1300, y: 562, v: -11, x0: 1080, x1: 1500 }, { look: 'gwc3', x: 2000, y: 548, v: -14, x0: 1700, x1: 2250 }, { look: 'gwc4', x: 700, y: 1058, v: 7, x0: 300, x1: 1100 }, { look: 'gwc5', x: 1800, y: 1056, v: -13, x0: 1300, x1: 2300 }, { look: 'gwc6', x: 1000, y: 960, v: 10, x0: 800, x1: 1120 }, { look: 'gwc7', x: 1900, y: 990, v: -9, x0: 1780, x1: 2050 }];
  const GWR = 1090;
  function layoutGwangju() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // cây hai đầu phố, trên bãi cỏ hai bên
    for (const [k, x] of [['gwGinkgo', 160], ['gwTree', 290], ['gwTree', 2250], ['gwGinkgo', 2330]]) { add(k, x, 500); circs.push([x, 498, 10]); }
    for (const [k, x, y] of [['gwTree', 90, 900], ['gwGinkgo', 590, 1010], ['gwTree', 1820, 960], ['gwGinkgo', 2180, 1000], ['gwTree', 2330, 820]]) { add(k, x, y); circs.push([x, y - 2, 11]); }
    // dãy phía bắc: Biennale, Trung tâm Văn hóa châu Á, nhà gạch đỏ, tường làng Chim cánh cụt, xe khoai nướng, biển phố
    add('gwBiennale', 560, 490); rects.push([396, 440, 328, 50]);
    add('gwACC', 960, 490); rects.push([800, 446, 320, 44]);
    add('gwBrickHouse', 1320, 490); rects.push([1208, 440, 224, 50]);
    add('gwPenguinWall', 1640, 490); rects.push([1548, 452, 184, 38]);
    add('gwGogumaCart', 1880, 496); rects.push([1834, 466, 96, 30]);
    add('gwStreetSign', 2080, 494); circs.push([2080, 492, 6]);
    for (const x of [1160, 1770]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // bãi cỏ phía tây: cây hồng chừa quả cho chim, giá vẽ có người đang vẽ
    add('gwPersimmon', 300, 820); circs.push([300, 816, 12]);
    add('gwEasel', 480, 880); circs.push([480, 876, 14]); still('gws1', 482, 922, 'up');
    // quảng trường: kệ hoa cúc, ghế, sân diễn pansori có khán giả, góc muối kimchi
    add('gwGukhwa', 760, 800); rects.push([694, 786, 132, 16]);
    add('bench', 920, 830); rects.push([892, 816, 56, 14]);
    add('bench', 1100, 1010); rects.push([1072, 996, 56, 14]);
    add('gwStage', 1250, 870); rects.push([1138, 836, 224, 34]);
    still('gwk1', 1110, 900, 'right'); still('gwk2', 1392, 904, 'left');
    add('gwGimjang', 1560, 900); rects.push([1478, 882, 172, 22]);
    still('gwa1', 1462, 904, 'right'); still('gwa2', 1662, 900, 'left');
    // bãi lau phía đông
    for (const [x, y] of [[1880, 790], [2120, 780], [2300, 930]]) { add('gwSilverGrass', x, y); circs.push([x, y - 4, 18]); }
    // vịt bơi trên sông
    for (const k of [0, 1]) dyn.push({ get x() { return 900 + k * 800 + Math.sin(now() * .05 + k * 2) * 380; }, get y() { return 1150 + k * 50; }, f: c => { const a = now() * .05 + k * 2; sjDuck(c, 900 + k * 800 + Math.sin(a) * 380, 1150 + k * 50, now() + k, Math.cos(a)); } });
    for (const w of WALKGW) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('gw_biennale', 580, 492);
    SG('gw_acc', 1000, 494);
    SG('gw_penguin', 1640, 492);
    SG('gw_gungoguma', 1860, 498);
    SG('gw_chungjangno', 2080, 496);
    SG('gw_mudeungsan', 350, 522, '무등산');
    SG('gw_kkachibap', 300, 822);
    SG('gw_ijel', 480, 884);
    SG('gw_gukhwa', 760, 804);
    SG('gw_buk', 1210, 872);
    SG('gw_gimjang', 1560, 904);
    SG('gw_yeongsangang', 500, 1072);
    // nhân vật
    N('curatorbaek', 560, 584); N('profkwon', 960, 584); N('poetmoon', 1320, 584); N('gogumaoh', 1880, 584); N('singerim', 1250, 944);
    gates.push({ type: 'gate', id: 'go_sejong', to: 'sejong', x: 60, y: 640, label: '← Tàu KTX về Sejong', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu KTX về Sejong, thành phố hành chính đầu thu' });
    gates.push({ type: 'gate', id: 'go_cheongju', to: 'cheongju', x: 2340, y: 640, label: 'Tàu KTX đi Cheongju →', lx: -60, ly: 100, arrow: '→', act: 'Đi tàu KTX lên ga Osong ở Cheongju, quê hương sách in Jikji, vừa có tuyết đầu mùa' });
    pet = { type: 'pet', kind: 'gwsquirrel', id: 'gw_cheongseolmo', x: 2000, y: 880, home: [2000, 880, 90], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Cheongju đầu đông: dãy phía bắc có khu khoa học sự sống Osong, bệnh viện có xe cấp cứu, phòng tư vấn tâm lý, bảo tàng in cổ, xe bánh trứng, tường bích họa Suamgol, biển phố 성안길;
  // bên kia đường: bãi tuyết phía tây có cây tiêu huyền và người tuyết, quảng trường giữa có tượng sách Jikji, cây thông Noel, tủ hấp bánh bao; bãi lau khô phía đông có uyên ương; phía nam là suối Musim
  const WALKCJ = [{ look: 'cjc1', x: 300, y: 552, v: 12, x0: 150, x1: 760 }, { look: 'cjc2', x: 1300, y: 562, v: -11, x0: 1180, x1: 1460 }, { look: 'cjc3', x: 2000, y: 548, v: -13, x0: 1700, x1: 2250 }, { look: 'cjc4', x: 700, y: 1058, v: 6, x0: 300, x1: 1100 }, { look: 'cjc5', x: 1800, y: 1056, v: -12, x0: 1300, x1: 2300 }, { look: 'cjc6', x: 1000, y: 960, v: 9, x0: 800, x1: 1120 }, { look: 'cjc7', x: 1900, y: 990, v: -9, x0: 1780, x1: 2050 }];
  const CJR = 1090;
  function layoutCheongju() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // cây hai đầu phố, cây trên bãi tuyết hai bên
    for (const [k, x] of [['cjPine', 160], ['cjPlane', 290], ['cjPine', 2350]]) { add(k, x, 500); circs.push([x, 498, 10]); }
    for (const [k, x, y] of [['cjPine', 90, 900], ['cjPine', 590, 1010], ['cjPine', 1820, 960], ['cjPlane', 2180, 1000], ['cjPine', 2330, 820]]) { add(k, x, y); circs.push([x, y - 2, 11]); }
    // dãy phía bắc: Osong, bệnh viện và xe cấp cứu, phòng tư vấn, bảo tàng in cổ, xe bánh trứng, Suamgol, biển phố
    add('cjOsong', 560, 490); rects.push([404, 440, 304, 50]);
    add('cjHospital', 980, 490); rects.push([880, 440, 200, 50]); rects.push([1086, 452, 82, 38]);
    add('cjCounsel', 1320, 490); rects.push([1236, 446, 168, 44]);
    add('cjMuseum', 1640, 490); rects.push([1496, 440, 288, 50]);
    add('cjEggCart', 1890, 496); rects.push([1842, 466, 96, 30]); still('cjs1', 1950, 530, 'left');
    add('cjSuamgol', 2070, 490); rects.push([1966, 444, 208, 46]);
    add('cjStreetSign', 2250, 494); circs.push([2250, 492, 6]);
    for (const x of [1190, 1800]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // bãi tuyết phía tây: cây tiêu huyền, người tuyết có hai bé đang ném tuyết
    add('cjPlane', 300, 820); circs.push([300, 816, 12]);
    add('cjSnowman', 480, 900); circs.push([480, 896, 18]); still('cjk1', 440, 918, 'right'); still('cjk2', 522, 914, 'left');
    for (const [x, y] of [[130, 1030], [650, 720], [1740, 1030], [2260, 712], [760, 1028], [1700, 716]]) add('cjSnowPile', x, y);
    // quảng trường: tượng sách Jikji, ghế, cây thông Noel, tủ hấp bánh bao
    add('cjJikji', 840, 830); rects.push([786, 806, 108, 24]);
    add('bench', 1060, 840); rects.push([1032, 826, 56, 14]);
    add('bench', 1100, 1010); rects.push([1072, 996, 56, 14]);
    add('cjXmasTree', 1250, 860); circs.push([1250, 852, 30]);
    add('cjHoppang', 1580, 900); rects.push([1546, 884, 68, 16]); still('cjs2', 1626, 904, 'left');
    // bãi lau khô phía đông
    for (const [x, y] of [[1880, 790], [2120, 780], [2300, 930]]) { add('cjReeds', x, y); circs.push([x, y - 4, 18]); }
    // vịt bơi trên suối
    for (const k of [0, 1]) dyn.push({ get x() { return 900 + k * 800 + Math.sin(now() * .05 + k * 2) * 380; }, get y() { return 1150 + k * 50; }, f: c => { const a = now() * .05 + k * 2; sjDuck(c, 900 + k * 800 + Math.sin(a) * 380, 1150 + k * 50, now() + k, Math.cos(a)); } });
    for (const w of WALKCJ) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('cj_osong', 538, 494);
    SG('cj_gugeupcha', 1116, 494);
    SG('cj_goinswae', 1640, 492);
    SG('cj_gyeranppang', 1886, 498);
    SG('cj_suamgol', 2035, 494);
    SG('cj_seongangil', 2250, 496);
    SG('cj_sangdangsanseong', 350, 522, '상당산성');
    SG('cj_plataneoseu', 300, 822);
    SG('cj_jikji', 840, 834);
    SG('cj_teuri', 1250, 864);
    SG('cj_hoppang', 1580, 904);
    SG('cj_musimcheon', 500, 1072);
    // nhân vật
    N('researcherpyo', 560, 584); N('doctorseong', 980, 584); N('counselorna', 1320, 584); N('guidejin', 1640, 584); N('sweeperguk', 1450, 944);
    gates.push({ type: 'gate', id: 'go_gwangju', to: 'gwangju', x: 60, y: 640, label: '← Tàu KTX về Gwangju', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu KTX về Gwangju, thành phố nghệ thuật cuối thu' });
    gates.push({ type: 'gate', id: 'go_mokpo', to: 'mokpo', x: 2340, y: 640, label: 'Tàu KTX đi Mokpo →', lx: -60, ly: 100, arrow: '→', act: 'Đi tàu KTX tuyến Honam xuống Mokpo, thành phố cảng giữa mùa đông' });
    pet = { type: 'pet', kind: 'cjmandarin', id: 'cj_wonang', x: 2000, y: 900, home: [2000, 900, 90], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Mokpo giữa mùa đông: dãy phía bắc có biển chỉ núi Yudalsan, cây trà mi, bảo tàng lịch sử cận đại gạch đỏ, trung tâm đa văn hóa, nhà giao lưu quốc tế, sạp đồ khô, bể bạch tuộc, quán cá đuối, trạm cáp treo;
  // bên kia đường: bãi tuyết phía tây có cây trà mi, bến tàu khách ở giữa, xe trà thanh yên, ống nhòm ngắm đảo, giàn phơi rong biển phía đông; phía nam là cảng có tàu khách, tàu cá, đá Gatbawi và cầu Mokpo
  const WALKMP = [{ look: 'mpc1', x: 300, y: 552, v: 12, x0: 150, x1: 640 }, { look: 'mpc2', x: 1200, y: 562, v: -11, x0: 980, x1: 1340 }, { look: 'mpc3', x: 2000, y: 548, v: -13, x0: 1700, x1: 2260 }, { look: 'mpc4', x: 700, y: 1058, v: 6, x0: 300, x1: 1100 }, { look: 'mpc5', x: 1800, y: 1056, v: -12, x0: 1300, x1: 2200 }, { look: 'mpc6', x: 1600, y: 930, v: 9, x0: 1360, x1: 1800 }, { look: 'mpc7', x: 1040, y: 960, v: -9, x0: 940, x1: 1140 }];
  const MPR = 1090;
  // hai sợi cáp treo từ trạm ra vai núi Yudalsan: hai nhịp võng xuống, trụ giữa ở x 1860
  function mpRopeY(x, k) { for (const [x0, y0, x1, y1] of [[1630, 344, 1860, 336], [1860, 336, 2044, 341]]) if (x >= x0 && x <= x1) { const u = (x - x0) / (x1 - x0); return y0 + (y1 - y0) * u + 36 * u * (1 - u) + k * 8; } return null; }
  function mpGondX(k, t) { const u = (t * 16 + k * 103) % 420; return k % 2 ? 1630 + u : 2050 - u; }
  function layoutMokpo() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // cây hai đầu phố, cây trà mi đầu phố
    for (const x of [70, 2370]) { add('cjPine', x, 500); circs.push([x, 498, 10]); }
    add('mpCamellia', 236, 500); circs.push([236, 498, 10]);
    // dãy phía bắc: bảo tàng lịch sử cận đại, trung tâm đa văn hóa, nhà giao lưu quốc tế, sạp đồ khô, bể bạch tuộc, quán cá đuối, trạm cáp treo
    add('mpHistoryHall', 470, 490); rects.push([336, 446, 268, 44]);
    add('mpCenter', 830, 490); rects.push([716, 446, 228, 44]);
    add('mpExchange', 1180, 490); rects.push([1052, 446, 256, 44]);
    add('mpDryStall', 1420, 494); rects.push([1368, 466, 104, 28]); still('mps1', 1490, 530, 'left');
    add('mpNakjiTank', 1584, 494); rects.push([1538, 466, 92, 28]); still('mps2', 1648, 532, 'left');
    add('mpHongeo', 1768, 492); rects.push([1700, 446, 140, 46]);
    add('mpCableStation', 2110, 490); rects.push([2020, 446, 180, 44]);
    add('bench', 2280, 520); rects.push([2252, 506, 56, 14]);
    for (const x of [660, 1002, 1890]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // cabin cáp treo chạy trên hai sợi cáp, mờ dần khi vào ga trên núi
    for (let k = 0; k < 4; k++) {
      const col = ['#e5484d', '#3f8ee0', '#ffd24a', '#2bb35a'][k], lane = k % 2;
      dyn.push({ get x() { return mpGondX(k, now()); }, get y() { return mpRopeY(mpGondX(k, now()), lane) || 340; }, f: c => { const x = mpGondX(k, now()), y = mpRopeY(x, lane); if (y == null) return; c.save(); c.globalAlpha = Math.max(0, Math.min(1, (x - 1634) / 24)); c.translate(x, y); mpGondola(c, col); c.restore(); } });
    }
    // bãi tuyết phía tây: cây trà mi hoa đỏ, hai bé ném tuyết
    for (const [x, y] of [[110, 830], [310, 800], [480, 980], [190, 1020], [1900, 820], [2340, 950]]) { add('mpCamellia', x, y); circs.push([x, y - 2, 12]); }
    add('cjPine', 2190, 800); circs.push([2190, 798, 11]);
    still('mpk1', 356, 910, 'right'); still('mpk2', 436, 904, 'left');
    for (const [x, y] of [[560, 720], [60, 930], [1300, 720], [1800, 716], [2380, 720], [620, 1030]]) add('cjSnowPile', x, y);
    // bến tàu khách, xe trà thanh yên, ống nhòm ngắm đảo, ghế
    add('mpTerminal', 780, 880); rects.push([640, 840, 280, 40]);
    add('mpYujaCart', 1060, 860); rects.push([1012, 836, 96, 24]); still('mps3', 1118, 866, 'left');
    add('mpViewer', 1200, 1046); rects.push([1174, 1030, 88, 16]);
    add('bench', 1000, 1010); rects.push([972, 996, 56, 14]);
    add('bench', 1300, 960); rects.push([1272, 946, 56, 14]);
    // giàn phơi rong biển phía đông
    for (const x of [1420, 1540, 1660]) { add('mpLaverRack', x, 870); rects.push([x - 50, 856, 100, 14]); }
    // cọc buộc tàu dọc mép kè
    for (const x of [580, 680, 880, 980, 1300, 1480, 1640, 2060]) add('mpBollard', x, 1080);
    // tàu khách và tàu cá dập dềnh, đá Gatbawi, mòng biển
    dyn.push({ x: 780, y: 1230, f: c => { const t = now(); c.save(); c.translate(780, 1230 + Math.sin(t * 1.2) * 2); c.rotate(Math.sin(t * .9) * .008); ART.mpFerry(c); c.restore(); } });
    dyn.push({ x: 1420, y: 1180, f: c => { const t = now(); c.save(); c.translate(1420, 1180 + Math.sin(t * 1.6 + 1) * 2.4); c.rotate(Math.sin(t * 1.1) * .02); ART.mpBoat(c); c.restore(); } });
    add('mpGatbawi', 2300, 1112);
    for (let k = 0; k < 4; k++) dyn.push({ get x() { return skGullX(k, now()); }, y: 1300, f: c => skGull(c, k, now()) });
    for (const w of WALKMP) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('mp_yudalsan', 150, 522, '유달산');
    SG('mp_yeoksagwan', 470, 494);
    SG('mp_geoneomul', 1420, 498);
    SG('mp_sebalnakji', 1584, 498);
    SG('mp_hongeo', 1768, 496);
    SG('mp_keibeulka', 2110, 494);
    SG('mp_dongbaek', 310, 804);
    SG('mp_yeogaekseon', 780, 884);
    SG('mp_yujacha', 1060, 864);
    SG('mp_dadohae', 1229, 1050);
    SG('mp_mokpodaegyo', 1760, 1060, '목포대교');
    SG('mp_gatbawi', 2300, 1062);
    // nhân vật
    N('teacherbang', 470, 584); N('mentorthu', 830, 584); N('diplomatyoo', 1180, 584); N('fisherseo', 1540, 960); N('captainmo', 780, 990);
    gates.push({ type: 'gate', id: 'go_cheongju', to: 'cheongju', x: 60, y: 640, label: '← Tàu KTX về Cheongju', lx: 70, ly: 100, arrow: '←', act: 'Đi tàu KTX về Cheongju, quê hương sách in Jikji' });
    gates.push({ type: 'gate', id: 'go_goheung', to: 'goheung', x: 2340, y: 640, label: 'Xe buýt đi Goheung →', lx: -60, ly: 100, arrow: '→', act: 'Đi xe buýt dọc biển Nam tới Goheung, thị trấn có trung tâm vũ trụ, nơi hoa mơ vừa nở' });
    pet = { type: 'pet', kind: 'mpcormorant', id: 'mp_gamauji', x: 1980, y: 990, home: [1980, 990, 80], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  // Goheung đầu xuân: dãy phía bắc có biển chỉ núi Paryeongsan, trung tâm vũ trụ, mô hình tên lửa, nhà khoa học vũ trụ, nhà trải nghiệm AI, khoảng trống có lan can nhìn ra bệ phóng, trạm 119, xưởng gốm;
  // bên kia đường: phân hiệu ven biển phía tây, đài ngắm phóng và quán cá thu nướng ở giữa, vườn yuja phía đông; phía nam là biển, đảo Ssuk và thuyền nhỏ
  const WALKNR = [{ look: 'nrc1', x: 260, y: 552, v: 12, x0: 170, x1: 640 }, { look: 'nrc2', x: 1100, y: 562, v: -12, x0: 760, x1: 1120 }, { look: 'nrc3', x: 1600, y: 548, v: 13, x0: 1340, x1: 1760 }, { look: 'nrc4', x: 900, y: 1058, v: 6, x0: 500, x1: 1200 }, { look: 'nrc5', x: 1700, y: 1056, v: -12, x0: 1300, x1: 2200 }, { look: 'nrc6', x: 2100, y: 556, v: -11, x0: 1960, x1: 2300 }, { look: 'nrc7', x: 800, y: 960, v: 10, x0: 720, x1: 880 }];
  const NRR = 1090;
  function layoutGoheung() {
    const now = () => performance.now() / 1000;
    const still = (lk, x, y, d) => { dyn.push({ x, y, f: c => { c.save(); c.translate(x, y); drawChibi(c, LOOK[lk], d, now() + x, false); c.restore(); } }); circs.push([x, y, 10]); };
    // tên lửa trên bệ phóng ngoài mũi đất (vẽ trên phông nền), khói phóng, bảng đếm ngược
    dyn.push({ x: NRL.x, y: NRL.y - 1, box: [-130, -580, 260, 610], f: c => { c.save(); c.translate(NRL.x, NRL.y - 1); nrLaunchSmoke(c, nrLaunchT(now())); c.restore(); } });
    dyn.push({ x: NRL.x, get y() { return NRL.y - nrRise(Math.min(57, nrLaunchT(now()) >= 62 ? 0 : nrLaunchT(now()))); }, box: [-34, -92, 68, 170], f: c => { const u = nrLaunchT(now()), y = NRL.y - nrRise(u >= 62 ? 0 : Math.min(57, u)); c.save(); c.translate(NRL.x, y); nrLaunchRocket(c, u, now()); c.restore(); } });
    dyn.push({ x: 1420, y: 500, box: [-50, -94, 100, 104], f: c => { c.save(); c.translate(1420, 500); nrCountBoard(c, nrLaunchT(now())); c.restore(); } }); rects.push([1396, 490, 48, 12]);
    // cây hoa mơ đầu phố và rải rác khắp vùng
    for (const [x, y] of [[70, 500], [2340, 500], [70, 780], [640, 760], [560, 1010], [1400, 780], [1480, 1000], [2320, 770], [2300, 1010]]) { add('nrPlumTree', x, y); circs.push([x, y - 2, 11]); }
    // dãy phía bắc
    add('nrSpaceCenter', 460, 490); rects.push([314, 446, 292, 44]);
    add('nrRocketModel', 676, 500); rects.push([648, 486, 56, 14]);
    add('nrMuseum', 860, 490); rects.push([744, 446, 232, 44]);
    add('nrAiCenter', 1170, 490); rects.push([1058, 446, 224, 44]);
    add('nrFence', 1560, 486); rects.push([1300, 446, 460, 42]);
    add('nrFireStation', 1920, 490); rects.push([1788, 446, 262, 44]); still('nrs3', 2076, 528, 'left');
    add('nrKiln', 2220, 492); rects.push([2130, 446, 184, 46]); still('nrs2', 2250, 532, 'left');
    for (const x of [280, 1020, 1330, 1740, 2100]) { add('lamp', x, 600); circs.push([x, 598, 6]); }
    // robot Byeori đứng cạnh anh Ijun
    dyn.push({ x: 1226, y: 582, box: [-26, -66, 52, 74], f: c => { c.save(); c.translate(1226, 582); nrBot(c, now()); c.restore(); } }); circs.push([1226, 582, 12]);
    // phân hiệu ven biển, sân cỏ có học trò
    add('nrSchool', 300, 860); add('nrFlag', 440, 858); rects.push([164, 820, 262, 40]);
    still('nrk1', 170, 950, 'right'); still('nrk2', 232, 970, 'left'); still('nrk3', 430, 940, 'left');
    add('bench', 470, 1000); rects.push([442, 986, 56, 14]);
    // đài ngắm phóng, quán cá thu nướng, ghế
    add('nrDeck', 1000, 860); rects.push([908, 818, 184, 42]);
    add('nrSamchi', 1240, 850); rects.push([1180, 814, 120, 36]); still('nrs1', 1316, 858, 'left');
    dyn.push({ x: 1220, y: 852, box: [-30, -150, 60, 70], f: c => { const t = now(); c.save(); c.translate(1220, 852); c.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) { const p = (t * .35 + k / 4) % 1; c.globalAlpha = (1 - p) * .35; circ(c, Math.sin(p * 5 + k) * 6, -92 - p * 40, 4 + p * 7); c.fill(); } c.globalAlpha = 1; c.restore(); } });
    add('bench', 880, 1010); rects.push([852, 996, 56, 14]); add('bench', 1180, 1000); rects.push([1152, 986, 56, 14]);
    // vườn yuja phía đông
    for (const [x, y] of [[1620, 770], [1750, 770], [1880, 770], [2010, 770], [2140, 770], [1680, 880], [1810, 880], [2070, 880], [2200, 880], [1620, 990], [1750, 990], [2010, 1000], [2140, 990]]) { add('nrYujaTree', x, y); circs.push([x, y - 2, 11]); }
    // thuyền ra đảo Ssuk, tàu cá, mòng biển
    dyn.push({ get x() { return 1500 + Math.sin(now() * .12) * 230; }, y: 1196, box: [-96, -112, 192, 126], f: c => { const t = now(), x = 1500 + Math.sin(t * .12) * 230, d = Math.cos(t * .12) > 0 ? 1 : -1; c.save(); c.translate(x, 1196 + Math.sin(t * 1.5) * 2); c.scale(d * .8, .8); ART.mpBoat(c); c.restore(); } });
    dyn.push({ x: 620, y: 1190, f: c => { const t = now(); c.save(); c.translate(620, 1190 + Math.sin(t * 1.6 + 1) * 2.4); c.rotate(Math.sin(t * 1.1) * .02); ART.mpBoat(c); c.restore(); } });
    for (let k = 0; k < 4; k++) dyn.push({ get x() { return skGullX(k, now()); }, y: 1300, f: c => skGull(c, k, now()) });
    for (const w of WALKNR) dyn.push({ get x() { return w.x; }, y: w.y, f: c => { c.save(); c.translate(w.x, w.y); drawChibi(c, LOOK[w.look], w.v > 0 ? 'right' : 'left', now() + w.y, true); c.restore(); } });
    // biển hiệu đọc được
    SG('nr_paryeongsan', 160, 522, '팔영산');
    SG('nr_ujusenteo', 460, 494);
    SG('nr_gwahakgwan', 860, 494);
    SG('nr_aicheheom', 1170, 494);
    SG('nr_balsadae', 1560, 522, '발사대');
    SG('nr_anjeon', 1920, 494);
    SG('nr_buncheong', 2220, 496);
    SG('nr_bungyo', 300, 864);
    SG('nr_maehwa', 700, 800, '매화');
    SG('nr_samchi', 1240, 854);
    SG('nr_yujabat', 1940, 900, '유자밭');
    SG('nr_ssukseom', 1960, 1060, '쑥섬');
    // nhân vật
    N('rocketeerok', 460, 584); N('mentortak', 1170, 584); N('rescuechiefma', 1920, 584); N('teachergeum', 310, 960); N('directorban', 1000, 970);
    gates.push({ type: 'gate', id: 'go_mokpo', to: 'mokpo', x: 60, y: 640, label: '← Xe buýt về Mokpo', lx: 70, ly: 100, arrow: '←', act: 'Đi xe buýt về Mokpo, thành phố cảng giữa mùa đông' });
    pet = { type: 'pet', kind: 'nrwhiteeye', id: 'nr_dongbaksae', x: 760, y: 740, home: [760, 740, 70], vx: 0, vy: 0, wait: 2, t: 0, flip: 1, moving: false };
  }

  const DEF = {
    village: { WW: 2000, WH: 1300, B: { x0: 55, x1: 1945, y0: 200, y1: 1255 }, layout: layoutVillage, petals: 46 },
    market: { WW: 2200, WH: 1200, B: { x0: 50, x1: 2150, y0: 444, y1: 1168 }, layout: layoutMarket, petals: 22 },
    school: { WW: 2200, WH: 1300, B: { x0: 40, x1: 2160, y0: 482, y1: 1252 }, layout: layoutSchool, petals: 26 },
    river: { WW: 2400, WH: 1150, B: { x0: 40, x1: 2360, y0: 490, y1: 1072 }, layout: layoutRiver, petals: 18 },
    beach: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2380, y0: 490, y1: BW.y1 }, layout: layoutBeach, petals: 8 },
    city: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutCity, petals: 12 },
    hanok: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutHanok, petals: 16 },
    jeju: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutJeju, petals: 10 },
    campus: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutCampus, petals: 14 },
    ski: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutSki, petals: 70 },
    apt: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutApt, petals: 10 },
    yeouido: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutYeouido, petals: 24 },
    gyeongju: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutGyeongju, petals: 14 },
    suncheon: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutSuncheon, petals: 18 },
    incheon: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutIncheon, petals: 14 },
    sangam: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutSangam, petals: 12 },
    daejeon: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutDaejeon, petals: 14 },
    gamcheon: { WW: 2400, WH: 1200, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutGamcheon, petals: 20 },
    gwangalli: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutGwangalli, petals: 10 },
    hahoe: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutHahoe, petals: 26 },
    chuncheon: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutChuncheon, petals: 60 },
    seongsu: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutSeongsu, petals: 20 },
    daegu: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutDaegu, petals: 12 },
    sokcho: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutSokcho, petals: 30 },
    gwanghwamun: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutGwanghwamun, petals: 80 },
    boseong: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutBoseong, petals: 24 },
    paju: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutPaju, petals: 150 },
    ulsan: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutUlsan, petals: 10 },
    sejong: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutSejong, petals: 16 },
    gwangju: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutGwangju, petals: 20 },
    cheongju: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutCheongju, petals: 40 },
    mokpo: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutMokpo, petals: 30 },
    goheung: { WW: 2400, WH: 1300, B: { x0: 40, x1: 2360, y0: 490, y1: 1170 }, layout: layoutGoheung, petals: 26 }
  };
  function layout(rid = 'village') {
    RID = rid; REV++; const d = DEF[rid];
    WW = d.WW; WH = d.WH; B = d.B;
    for (const a of [objs, rects, circs, signs, npcs, gates, parts, cars, dyn]) a.length = 0;
    d.layout();
    for (const n of npcs) circs.push([n.x, n.y, 11]);
    ground = null;
  }

  // ───── sprite cache ─────
  const BOUNDS = {
    hanok: o => [-(o.w / 2 + 36), -190, o.w + 72, 215],
    tin: o => [-(o.w / 2 + 24), -140, o.w + 48, 160],
    pavilion: () => [-96, -156, 192, 176],
    tree: o => ({ cherry: [-62, -112, 124, 128], pine: [-52, -142, 104, 156], big: [-134, -250, 268, 284], persimmon: [-46, -102, 92, 118], bush: [-34, -36, 68, 46], willow: [-56, -146, 112, 160], ginkgo: [-40, -118, 80, 130], gyul: [-46, -84, 92, 96], palm: [-50, -152, 112, 164], gold: [-46, -142, 92, 150], snowpine: [-48, -142, 96, 152], zelkova: [-70, -146, 140, 156] })[o.k],
    signPost: o => { const w = 26 + o.text.length * 17 + 14; return [-w / 2, -70, w, 78]; },
    busStop: () => [-62, -80, 124, 90], vending: () => [-24, -60, 48, 68], mailbox: () => [-15, -44, 30, 50], jars: () => [-52, -42, 104, 50],
    bench: () => [-34, -30, 68, 38], barrier: () => [-64, -40, 128, 50], scarecrow: () => [-28, -74, 56, 80], lamp: () => [-11, -82, 22, 86],
    wall: o => [-o.len / 2 - 6, -40, o.len + 12, 48], fence: o => [-o.len / 2 - 6, -28, o.len + 12, 32], flowers: () => [-38, -24, 76, 30],
    shopFront: o => [-o.w / 2 - 6, -o.h - 8, o.w + 12, o.h + 14], stall: o => [-o.w / 2 - 16, -168, o.w + 32, 180], cart: () => [-56, -140, 112, 150],
    tent: () => [-92, -124, 184, 136], ptable: () => [-38, -40, 76, 56], planter: () => [-30, -40, 60, 46], crates: () => [-32, -44, 64, 52],
    arch: () => [-110, -192, 220, 202], lanternPost: () => [-12, -92, 46, 98],
    school: () => [-312, -306, 624, 316], library: () => [-145, -194, 290, 204], station: () => [-124, -210, 248, 222], booth: () => [-38, -76, 76, 86],
    gatePillar: () => [-18, -104, 36, 112], schoolFence: o => o.v ? [-6, -o.len - 40, 12, o.len + 44] : [-o.len / 2 - 4, -40, o.len + 8, 44], flagpole: () => [-24, -160, 64, 170],
    podium: () => [-58, -46, 116, 56], goalpost: () => [-42, -50, 84, 56], bikes: () => [-70, -32, 140, 40], apartment: o => [-o.w / 2 - 8, -o.h - 4, o.w + 16, o.h + 12],
    hedge: o => [-o.len / 2 - 4, -34, o.len + 8, 42], flowerbed: () => [-60, -36, 120, 46], car: o => o.kind === 'bus' ? [-74, -72, 148, 82] : [-44, -52, 88, 60],
    infoCenter: () => [-132, -156, 264, 164], aidTent: () => [-96, -108, 192, 116], fountainBase: () => [-106, -62, 212, 96], railing: o => [-o.len / 2 - 4, -32, o.len + 8, 36],
    domeTent: () => [-50, -64, 150, 76], busk: () => [-30, -72, 66, 78], trashBin: () => [-18, -38, 36, 44], warnSign: () => [-46, -88, 92, 94], kioskBench: () => [-42, -72, 84, 80],
    boat: o => [-o.w / 2 - 10, o.big ? -90 : -60, o.w + 30, o.big ? 98 : 68], bridge: o => [-80, -o.len, 176, o.len + 4],
    hotelTall: () => [-140, -272, 280, 280], postOffice: () => [-118, -160, 236, 168], ticketBooth: () => [-66, -138, 132, 146], parasol: () => [-58, -102, 116, 112],
    lifeguard: () => [-42, -166, 94, 174], sandcastle: () => [-42, -82, 94, 90], lighthouse: () => [-46, -196, 92, 206], rockPile: () => [-60, -30, 120, 44],
    bankHall: () => [-150, -248, 300, 254], exchangeBooth: () => [-58, -150, 116, 158], policeBox: () => [-94, -160, 188, 168], clothesShop: () => [-126, -176, 252, 182],
    clothesRack: () => [-46, -72, 92, 78], deptStore: () => [-196, -286, 392, 292], foodCart: () => [-66, -126, 132, 136], subwayEntrance: () => [-80, -154, 160, 160],
    statue: () => [-46, -150, 92, 156], easel: () => [-32, -88, 64, 92],
    choga: o => [-(o.w / 2 + 24), -140, o.w + 48, 150], airport: () => [-132, -192, 264, 200], batdam: o => [-o.len / 2 - 6, -40, o.len + 12, 48], hareubang: () => [-28, -104, 56, 110],
    jeongnang: () => [-54, -68, 108, 74], olleSign: () => [-22, -82, 48, 88], laundryLine: () => [-68, -84, 136, 90], hoop: () => [-24, -156, 86, 162],
    univ: () => [-240, -292, 480, 302], clockTower: () => [-38, -206, 76, 212], noticeBoard: () => [-50, -92, 100, 98], clubBooth: () => [-66, -112, 132, 120], uniGate: () => [-100, -172, 200, 180],
    chalet: o => [-(o.w / 2 + 26), -(o.h || 120) - 84, o.w + 52, (o.h || 120) + 94], skiHouse: () => [-206, -232, 412, 242], liftStation: () => [-86, -176, 172, 186], liftPole: () => [-30, -200, 60, 206],
    snowman: () => [-36, -80, 72, 86], sled: () => [-28, -16, 60, 30], skiRack: () => [-50, -70, 100, 78], slopeFence: o => [-o.len / 2 - 4, -34, o.len + 8, 40], trailSign: () => [-26, -96, 52, 102],
    aptTower: o => [-o.w / 2 - 8, -o.h - 34, o.w + 16, o.h + 42], ladderTruck: o => [Math.min(-112, o.tx - 24), o.ty - 24, Math.max(112, 0) - Math.min(-112, o.tx - 24), -o.ty + 34], guardBooth: () => [-84, -102, 148, 110], mailboxes: () => [-36, -70, 72, 76],
    mgmtOffice: () => [-125, -146, 250, 154], seniorCenter: () => [-128, -142, 256, 150], slide: () => [-76, -122, 178, 130], springHorse: () => [-20, -58, 42, 62], deliveryTruck: () => [-114, -94, 204, 102], moveBoxes: () => [-40, -54, 80, 60],
    officeTower: o => [-o.w / 2 - 8, -o.h - 14, o.w + 16, o.h + 22], officeCafe: () => [-133, -146, 266, 154], cafeTable: () => [-36, -86, 72, 92], foodTruck: () => [-112, -128, 210, 136], gogijip: () => [-155, -190, 310, 198], grillTable: () => [-46, -48, 92, 54], bikeStation: () => [-92, -74, 194, 80], taxiStand: () => [-34, -114, 68, 120],
    bulguksa: () => [-262, -286, 524, 296], seokgatap: () => [-44, -172, 92, 180], cheomseongdae: () => [-48, -162, 100, 170], tombMound: o => [-o.w / 2 - 4, -o.h - 4, o.w + 22, o.h + 22], palacePavilion: () => [-152, -186, 304, 196], bellPavilion: () => [-108, -200, 216, 210], festStage: () => [-142, -186, 284, 196], infoBooth: () => [-70, -126, 142, 132], souvenirTable: () => [-54, -64, 110, 70],
    ecoCenter: () => [-166, -184, 332, 194], recycleStation: () => [-126, -130, 252, 140], weatherStation: () => [-118, -136, 252, 146], lookoutTower: () => [-56, -190, 112, 196], birdHide: () => [-98, -104, 196, 112], telescope: () => [-16, -42, 42, 46], wondumak: () => [-72, -126, 144, 134], riceStack: () => [-24, -40, 48, 46], ecoBoat: () => [-50, -42, 102, 50],
    immigration: () => [-160, -184, 320, 194], bigHospital: () => [-128, -204, 290, 214], multiCenter: () => [-142, -176, 284, 186], railEntrance: () => [-72, -108, 144, 116], terminal: () => [-282, -184, 564, 194], luggageCarts: () => [-40, -34, 84, 40], limoStop: () => [-36, -108, 72, 114], limoBus: () => [-84, -66, 168, 76], controlTower: () => [-40, -206, 80, 214], airplane: () => [-130, -94, 274, 104],
    broadcastHQ: () => [-160, -204, 320, 214], publicHall: () => [-142, -146, 284, 156], adTower: () => [-128, -186, 262, 196], dmcEntrance: () => [-74, -116, 148, 124], obVan: () => [-84, -100, 168, 108], camRig: () => [-22, -62, 54, 68], outdoorStage: () => [-150, -172, 300, 182], ringLight: () => [-22, -84, 44, 90], turbineTower: () => [-12, -150, 26, 156], eoksaeClump: () => [-44, -66, 88, 70],
    scienceMuseum: () => [-160, -182, 320, 192], researchLab: () => [-142, -206, 284, 216], robotHall: () => [-134, -142, 268, 152], ktxStation: () => [-100, -120, 200, 128], breadShop: () => [-76, -108, 152, 116], hanbitTower: () => [-70, -306, 140, 316], fountainPool: () => [-122, -32, 244, 36], observatory: () => [-96, -152, 192, 162], bikeRack: () => [-62, -56, 124, 62],
    artGallery: () => [-150, -186, 300, 196], stairCafe: () => [-140, -222, 274, 232], colorHouses: () => [-156, -196, 312, 206], skyDeck: () => [-104, -206, 208, 216], eomukStall: () => [-80, -124, 160, 132], muralWall: () => [-126, -112, 252, 120], princeStatue: () => [-72, -104, 144, 112], craftShop: () => [-86, -120, 172, 128], weddingArch: () => [-112, -156, 224, 166], slowMailbox: () => [-38, -132, 76, 140], fishSign: () => [-24, -66, 48, 72], hotteokCart: () => [-56, -100, 112, 108],
    hoeCenter: () => [-140, -206, 280, 216], oceanCafe: () => [-130, -230, 260, 240], chimaekPub: () => [-140, -214, 280, 224], beachHotel: () => [-124, -314, 248, 324], yachtKiosk: () => [-62, -124, 124, 132], buskStage: () => [-92, -112, 184, 122], fireSeats: () => [-112, -114, 224, 124], sandSculpt: () => [-72, -74, 144, 84], yachtDock: () => [-40, -86, 170, 196], picnicMat: () => [-48, -10, 96, 60],
    talMuseum: () => [-166, -192, 332, 202], hhChoga: () => [-142, -150, 284, 160], talStage: () => [-120, -104, 240, 132], sacredTree: () => [-122, -214, 244, 246], jangseung: () => [-50, -126, 100, 138],
    mudWall: () => [-132, -48, 264, 56], songpyeonTable: () => [-44, -34, 88, 44], ricePatch: () => [-82, -52, 164, 62], hhStack: () => [-32, -64, 64, 72], ferryDock: () => [-28, -8, 76, 92], mapleTree: () => [-72, -140, 144, 156], herbRack: () => [-46, -42, 116, 52],
    ccBank: () => [-150, -172, 306, 190], ccFoodStreet: () => [-180, -156, 360, 174], ccHakdang: () => [-176, -240, 352, 258], ccDrivingOffice: () => [-104, -140, 208, 156], ccCone: () => [-12, -28, 24, 32], ccSignal: () => [-12, -98, 24, 104], ccLamp: () => [-14, -110, 28, 114],
    haksamoFrame: () => [-62, -160, 124, 174], snowTree: () => [-100, -170, 200, 182], snowPine: () => [-40, -114, 80, 126], railStation: () => [-80, -120, 160, 136], skywalk: () => [-80, -98, 160, 276], namiDock: () => [-90, -72, 140, 186], cableStation: () => [-114, -164, 228, 182],
    ssShareOffice: () => [-136, -228, 272, 244], ssShoeShop: () => [-112, -162, 224, 176], ssBrickCafe: () => [-166, -286, 332, 302], ssPopup: () => [-128, -212, 256, 228], ssRail: o => [-o.len / 2 - 2, -102, o.len + 4, 112], ssStation: () => [-146, -196, 292, 200],
    ssBikeRack: () => [-74, -86, 166, 94], ssFleaMarket: () => [-296, -166, 592, 184], ssDogFence: o => o.v ? [-8, -o.len - 26, 16, o.len + 30] : [-o.len / 2 - 6, -28, o.len + 12, 32], ssHurdle: () => [-28, -34, 56, 38], ssDogTunnel: () => [-46, -30, 92, 36], ssNabiHouse: () => [-112, -132, 224, 148], ssBridge: () => [-44, -42, 88, 288],
    dgCheckupCenter: () => [-140, -252, 280, 268], dgHerbGate: () => [-132, -206, 264, 216], dgHerbShop: () => [-132, -188, 264, 198], dgHerbShop2: () => [-132, -188, 264, 198], dgCounselCenter: () => [-126, -238, 252, 252], dgShelter: () => [-156, -268, 332, 282],
    dgParasol: () => [-64, -126, 128, 134], dgFogPole: () => [-18, -106, 36, 110], dgTwister: () => [-26, -72, 52, 78], dgPullup: () => [-42, -88, 84, 94], dgSitup: () => [-36, -42, 72, 48], dgBellPavilion: () => [-104, -176, 208, 184],
    dgManduStall: () => [-114, -162, 228, 172], dgStones: () => [-48, -14, 100, 192], dgReeds: () => [-22, -48, 46, 52],
    skSeorakGate: () => [-162, -228, 324, 244], skFireSign: () => [-40, -108, 80, 116], skRockingRock: () => [-92, -132, 184, 146], skWeatherStation: () => [-120, -212, 246, 220], skMarketGate: () => [-140, -200, 280, 212], skChickenShop: () => [-118, -186, 236, 196],
    skSquidRack: () => [-104, -108, 208, 114], skPension: () => [-128, -212, 256, 220], skRecycleStation: () => [-128, -142, 256, 150], skAbaiHouse: () => [-98, -116, 196, 128], skAbaiHouse2: () => [-98, -116, 196, 128], skAbaiArch: () => [-80, -142, 160, 150],
    skFerryDock: () => [-58, -90, 118, 132], skYeonggeumjeong: () => [-106, -174, 212, 190], skRopeFence: () => [-66, -34, 132, 40], skNoEntry: () => [-16, -76, 32, 82],
    ghNewsBuilding: () => [-128, -244, 256, 252], ghNewsstand: () => [-46, -92, 92, 98], ghCivilOffice: () => [-120, -200, 240, 208], ghKiosk: () => [-28, -80, 56, 86], ghWall: () => [-90, -74, 180, 80], ghGate: () => [-200, -204, 400, 212],
    ghHallRoof: () => [-140, -172, 280, 176], ghHaechi: () => [-40, -98, 80, 104], ghBungeoStall: () => [-76, -118, 152, 126], ghGunbamStall: () => [-62, -108, 124, 114], ghBriquettePoint: () => [-118, -128, 236, 136],
    ghSejong: () => [-96, -156, 192, 166], ghIsunsin: () => [-80, -230, 160, 240], ghLightArch: () => [-106, -190, 212, 196], ghSnowman: () => [-30, -70, 60, 76],
    bsCedar: () => [-40, -238, 80, 248], bsTeaHouse: () => [-138, -158, 276, 174], bsTeaTable: () => [-50, -44, 100, 54], bsRoastShed: () => [-132, -152, 264, 168], bsFestArch: () => [-80, -156, 160, 166], bsGoodsShop: () => [-120, -156, 240, 172],
    bsLiveSet: () => [-40, -104, 80, 112], bsIceShop: () => [-94, -214, 188, 230], bsTeaRow: () => [-140, -40, 280, 50], bsTeaRowL: () => [-180, -40, 360, 50], bsBaskets: () => [-40, -62, 80, 72], bsWaterWheel: () => [-94, -118, 198, 132],
    bsAzalea: () => [-40, -46, 80, 52], bsNamulMat: () => [-50, -26, 100, 32],
    pjTree: () => [-60, -160, 120, 168], pjCityMon: () => [-58, -76, 116, 84], pjPubHouse: () => [-136, -178, 272, 186], pjUsedBooks: () => [-114, -156, 228, 164], pjBookCafe: () => [-164, -176, 328, 200], pjStudio: () => [-96, -152, 192, 160],
    pjPrintShop: () => [-128, -162, 256, 170], pjTypeCase: () => [-62, -80, 124, 86], pjBookSculpt: () => [-70, -126, 140, 132], pjPicStand: () => [-64, -114, 128, 120], pjReeds: () => [-34, -82, 68, 88],
    ulTree: () => [-60, -160, 120, 168], ulEconLab: () => [-130, -216, 260, 224], ulShipyard: () => [-190, -228, 380, 236], ulCarLab: () => [-126, -174, 252, 182], ulH2Station: () => [-96, -154, 192, 162], ulWhaleMuseum: () => [-142, -218, 284, 226],
    ulContainers: () => [-122, -88, 244, 96], ulPetroglyph: () => [-86, -126, 172, 152], ulWhaleTail: () => [-68, -100, 136, 110], ulTaehwaru: () => [-140, -196, 280, 204], ulBamboo: () => [-52, -164, 104, 170], ulCrape: () => [-50, -134, 100, 140],
    sjTree: () => [-60, -160, 120, 170], sjCheongsa: () => [-180, -156, 360, 172], sjLawCenter: () => [-110, -160, 220, 176], sjLibrary: () => [-146, -188, 292, 204], sjBikeStation: () => [-104, -122, 208, 136], sjBusStop: () => [-88, -146, 222, 160],
    sjRoadSign: () => [-70, -150, 140, 160], sjCosmos: () => [-70, -76, 140, 88], sjMugunghwa: () => [-44, -110, 88, 120], sjPlayground: () => [-114, -124, 228, 136], sjStroller: () => [-30, -60, 56, 68],
    gwTree: () => [-62, -162, 124, 174], gwGinkgo: () => [-56, -176, 112, 190], gwPersimmon: () => [-80, -170, 160, 182], gwBiennale: () => [-176, -156, 352, 172], gwACC: () => [-162, -122, 324, 136], gwBrickHouse: () => [-118, -186, 236, 202],
    gwPenguinWall: () => [-100, -144, 200, 156], gwGogumaCart: () => [-60, -158, 130, 170], gwStreetSign: () => [-70, -150, 140, 160], gwEasel: () => [-36, -90, 72, 100], gwGukhwa: () => [-72, -92, 144, 104], gwStage: () => [-120, -124, 240, 140],
    gwGimjang: () => [-92, -60, 184, 74], gwSilverGrass: () => [-54, -80, 108, 90],
    cjPlane: () => [-84, -184, 168, 196], cjPine: () => [-40, -142, 80, 152], cjOsong: () => [-172, -176, 342, 192], cjHospital: () => [-110, -196, 300, 212], cjCounsel: () => [-104, -196, 208, 212],
    cjMuseum: () => [-174, -160, 348, 176], cjEggCart: () => [-60, -140, 120, 152], cjSuamgol: () => [-110, -150, 220, 166], cjStreetSign: () => [-66, -152, 132, 162], cjJikji: () => [-68, -116, 136, 126],
    cjXmasTree: () => [-62, -162, 124, 174], cjHoppang: () => [-44, -122, 88, 132], cjSnowman: () => [-32, -86, 64, 96], cjReeds: () => [-50, -76, 100, 86], cjSnowPile: () => [-34, -24, 68, 30],
    mpCamellia: () => [-46, -126, 92, 136], mpHistoryHall: () => [-152, -172, 304, 190], mpCenter: () => [-128, -156, 256, 172], mpExchange: () => [-148, -154, 296, 172], mpDryStall: () => [-62, -142, 124, 152], mpNakjiTank: () => [-58, -124, 116, 134], mpHongeo: () => [-88, -122, 176, 136], mpCableStation: () => [-108, -172, 216, 188],
    mpTerminal: () => [-162, -116, 324, 132], mpViewer: () => [-46, -86, 106, 96], mpYujaCart: () => [-58, -142, 116, 152], mpGatbawi: () => [-82, -140, 164, 158], mpLaverRack: () => [-54, -84, 108, 94], mpBollard: () => [-12, -24, 44, 32], mpBoat: () => [-82, -100, 168, 112], mpFerry: () => [-172, -150, 352, 166],
    nrPlumTree: () => [-72, -146, 144, 162], nrYujaTree: () => [-46, -92, 92, 104], nrFence: () => [-160, -38, 320, 46], nrSpaceCenter: () => [-162, -146, 324, 164], nrMuseum: () => [-130, -134, 260, 152], nrRocketModel: () => [-40, -180, 82, 194], nrAiCenter: () => [-126, -134, 252, 152], nrFireStation: () => [-146, -184, 292, 202], nrKiln: () => [-106, -92, 212, 108], nrSchool: () => [-150, -126, 300, 144], nrFlag: () => [-8, -128, 48, 136], nrDeck: () => [-106, -174, 218, 192], nrSamchi: () => [-76, -128, 152, 142],
    well: () => [-52, -120, 104, 128], swing: () => [-62, -156, 124, 162], fanStand: () => [-44, -72, 88, 78], hanjiLine: () => [-64, -80, 128, 86]
  };
  function drawKind(c, ob) {
    const o = ob.o;
    switch (ob.kind) {
      case 'hanok': ART.hanok(c, o.w, o); break;
      case 'tin': ART.tinHouse(c, o.w, o.roof); break;
      case 'pavilion': ART.pavilion(c); break;
      case 'tree': ART.tree(c, o.k, o.seed); break;
      case 'signPost': ART.signPost(c, o.text); break;
      case 'wall': ART.wall(c, o.len); break;
      case 'fence': ART.fence(c, o.len); break;
      case 'flowers': ART.flowers(c, o.seed); break;
      case 'shopFront': case 'stall': ART[ob.kind](c, o); break;
      case 'ptable': case 'planter': case 'crates': case 'flowerbed': ART[ob.kind](c, o.seed); break;
      case 'schoolFence': case 'gatePillar': case 'apartment': case 'hedge': case 'car': case 'railing': case 'domeTent': case 'boat': case 'bridge': case 'parasol': case 'rockPile': case 'clothesRack': case 'foodCart': case 'choga': case 'batdam': case 'clubBooth': case 'chalet': case 'slopeFence': case 'aptTower': case 'ladderTruck': case 'officeTower': case 'foodTruck': case 'tombMound': case 'eoksaeClump': case 'ssRail': case 'ssDogFence': ART[ob.kind](c, o); break;
      case 'arch': ART.arch(c, o.text); break;
      default: ART[ob.kind](c);
    }
  }
  function spriteOf(ob) {
    const key = ob.kind + JSON.stringify(ob.o);
    let sp = sprites[key];
    if (sp && sp.s === S) return sp;
    const [bx, by, bw, bh] = BOUNDS[ob.kind](ob.o);
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(bw * S); cv.height = Math.ceil(bh * S);
    const c = cv.getContext('2d');
    c.scale(S, S); c.translate(-bx, -by);
    drawKind(c, ob);
    return (sprites[key] = { cv, bx, by, bw, bh, s: S });
  }

  // ───── nền đất vẽ sẵn ─────
  function strokePath(c, pts, w, col) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  }
  function buildGround(scale) {
    GS = scale;
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(WW * GS); cv.height = Math.ceil(WH * GS);
    const c = cv.getContext('2d'); c.scale(GS, GS);
    c.fillStyle = '#c9ccd2'; c.fillRect(0, 0, WW, WH);
    const r = rng(42);
    ({ village: groundVillage, market: groundMarket, school: groundSchool, river: groundRiver, beach: groundBeach, city: groundCity, hanok: groundHanok, jeju: groundJeju, campus: groundCampus, ski: groundSki, apt: groundApt, yeouido: groundYeouido, gyeongju: groundGyeongju, suncheon: groundSuncheon, incheon: groundIncheon, sangam: groundSangam, daejeon: groundDaejeon, gamcheon: groundGamcheon, gwangalli: groundGwangalli, hahoe: groundHahoe, chuncheon: groundChuncheon, seongsu: groundSeongsu, daegu: groundDaegu, sokcho: groundSokcho, gwanghwamun: groundGwanghwamun, boseong: groundBoseong, paju: groundPaju, ulsan: groundUlsan, sejong: groundSejong, gwangju: groundGwangju, cheongju: groundCheongju, mokpo: groundMokpo, goheung: groundGoheung })[RID](c, r);
    ground = cv;
  }
  function groundVillage(c, r) {
    const g = c.createLinearGradient(0, 0, 0, WH); g.addColorStop(0, '#a6d27a'); g.addColorStop(1, '#94c56b');
    c.fillStyle = g; c.fillRect(0, 0, WW, WH);
    for (let i = 0; i < 520; i++) { circ(c, r() * WW, 150 + r() * WH, 20 + r() * 50); c.fillStyle = r() < .5 ? 'rgba(190,225,140,.22)' : 'rgba(120,175,85,.2)'; c.fill(); }
    c.strokeStyle = 'rgba(80,130,60,.45)'; c.lineWidth = 1.2;
    for (let i = 0; i < 2200; i++) { const x = r() * WW, y = 160 + r() * WH; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.moveTo(x + 2, y); c.lineTo(x + 3, y - 5); c.stroke(); }
    const fc = ['#fff', '#ffe36b', '#ffb3c6', '#d7c4ff'];
    for (let i = 0; i < 520; i++) { circ(c, r() * WW, 170 + r() * WH, 1.8); c.fillStyle = fc[i % 4]; c.fill(); }
    // núi xa
    const sky = c.createLinearGradient(0, 0, 0, 150); sky.addColorStop(0, '#bfe0f2'); sky.addColorStop(1, '#e6f2ea');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 150);
    const ridge = (base, amp, col, seed) => {
      const rr2 = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, 190);
      for (let x = 0; x <= WW; x += 40) c.lineTo(x, base - Math.abs(Math.sin(x / 210 + seed)) * amp - rr2() * 10);
      c.lineTo(WW, 190); c.closePath(); c.fill();
    };
    ridge(95, 55, '#a9c6d8', 1); ridge(125, 50, '#86aeb3', 2);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, 98, WW, 26);
    ridge(160, 40, '#5f8f5e', 3);
    // suối và ao
    strokePath(c, STREAM, 44, '#9a9384'); strokePath(c, STREAM, 34, '#6fb3d6'); strokePath(c, STREAM, 14, 'rgba(255,255,255,.25)');
    for (let a = 0; a < TAU; a += .09) { circ(c, POND.x + Math.cos(a) * (POND.rx + 6), POND.y + Math.sin(a) * (POND.ry + 6), 9 + r() * 4); c.fillStyle = ['#a8a39a', '#b8b2a8', '#9c968c'][Math.floor(r() * 3)]; c.fill(); }
    const wg = c.createRadialGradient(POND.x - 40, POND.y - 30, 20, POND.x, POND.y, POND.rx);
    wg.addColorStop(0, '#8ed0ec'); wg.addColorStop(1, '#4a93c0');
    ell(c, POND.x, POND.y, POND.rx, POND.ry); c.fillStyle = wg; c.fill();
    for (let i = 0; i < 16; i++) {
      const a = r() * TAU, d = .3 + r() * .55, x = POND.x + Math.cos(a) * POND.rx * d, y = POND.y + Math.sin(a) * POND.ry * d;
      c.fillStyle = '#5f9e4b'; c.beginPath(); c.ellipse(x, y, 13, 8, 0, .3, TAU - .1); c.lineTo(x, y); c.fill();
      if (i % 3 === 0) { for (let p = 0; p < 5; p++) { c.fillStyle = p % 2 ? '#ffd1dc' : '#ff9ab5'; ell(c, x + Math.cos(p * 1.25) * 3, y - 4 + Math.sin(p * 1.25) * 2, 3.5, 2.2); c.fill(); } }
    }
    // ruộng
    c.fillStyle = '#7fa65a'; rr(c, PADDY.x, PADDY.y, PADDY.w, PADDY.h, 8); c.fill();
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const x = PADDY.x + 10 + i * 140, y = PADDY.y + 10 + j * 105;
      c.fillStyle = '#a9d2c8'; rr(c, x, y, 130, 95, 5); c.fill();
      c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x + 6, y + 6, 50, 4);
      c.fillStyle = '#5f9e4b';
      for (let yy = y + 12; yy < y + 90; yy += 12) for (let xx = x + 8; xx < x + 126; xx += 10) { c.fillRect(xx, yy - 4, 1.6, 5); c.fillRect(xx + 2, yy - 3, 1.6, 4); }
    }
    // đường
    for (const p of PATHS) strokePath(c, p, 64, '#cdb183');
    circ(c, PLAZA.x, PLAZA.y, PLAZA.r + 6); c.fillStyle = '#c4b9a3'; c.fill();
    for (const p of PATHS) strokePath(c, p, 52, '#e9d7ad');
    circ(c, PLAZA.x, PLAZA.y, PLAZA.r); c.fillStyle = '#ddd4c2'; c.fill();
    c.strokeStyle = 'rgba(150,135,110,.35)'; c.lineWidth = 1.5;
    for (let rad = 30; rad < PLAZA.r; rad += 22) { circ(c, PLAZA.x, PLAZA.y, rad); c.stroke(); }
    for (let a = 0; a < TAU; a += TAU / 28) { c.beginPath(); c.moveTo(PLAZA.x + Math.cos(a) * 30, PLAZA.y + Math.sin(a) * 30); c.lineTo(PLAZA.x + Math.cos(a) * PLAZA.r, PLAZA.y + Math.sin(a) * PLAZA.r); c.stroke(); }
    for (const p of PATHS) for (let k = 0; k < p.length - 1; k++) {
      const [x1, y1] = p[k], [x2, y2] = p[k + 1], len = Math.hypot(x2 - x1, y2 - y1);
      for (let d = 0; d < len; d += 9) { const tt = d / len; circ(c, x1 + (x2 - x1) * tt + (r() - .5) * 44, y1 + (y2 - y1) * tt + (r() - .5) * 44, 1 + r() * 1.6); c.fillStyle = r() < .5 ? 'rgba(160,130,90,.35)' : 'rgba(255,255,255,.4)'; c.fill(); }
    }
    // cánh hoa rụng dưới gốc anh đào
    petalsUnder(c, r);
    // đường sang chợ: mũi tên sơn trên đường
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const x of [1850, 1890]) { c.beginPath(); c.moveTo(x, 1032); c.lineTo(x + 16, 1045); c.lineTo(x, 1058); c.lineTo(x + 5, 1045); c.closePath(); c.fill(); }
  }
  function petalsUnder(c, r) { for (const ob of objs) if (ob.kind === 'tree' && ob.o.k === 'cherry') for (let i = 0; i < 26; i++) { ell(c, ob.x + (r() - .5) * 120, ob.y + (r() - .5) * 50, 2.2, 1.4); c.fillStyle = r() < .5 ? '#ffc4d4' : '#ffe0e8'; c.fill(); } }

  function groundMarket(c, r) {
    // trời và đồi xa
    const sky = c.createLinearGradient(0, 0, 0, 200); sky.addColorStop(0, '#bfe0f2'); sky.addColorStop(1, '#f3ead8');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 260);
    const ridge = (base, amp, col, seed) => { const r2 = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, 300); for (let x = 0; x <= WW; x += 40) c.lineTo(x, base - Math.abs(Math.sin(x / 230 + seed)) * amp - r2() * 10); c.lineTo(WW, 300); c.closePath(); c.fill(); };
    ridge(150, 60, '#a9c6d8', 4); ridge(190, 46, '#86aeb3', 5);
    // nhà phố phía sau
    let x = 0; const bc = ['#d9cfc0', '#cbbfae', '#e3d9c9', '#c4b8a6'];
    while (x < WW) { const w = 70 + r() * 90, h = 120 + r() * 110; c.fillStyle = bc[Math.floor(r() * 4)]; c.fillRect(x, 300 - h, w, h + 160); c.fillStyle = 'rgba(80,100,120,.35)'; for (let yy = 300 - h + 14; yy < 280; yy += 26) for (let xx = x + 10; xx < x + w - 14; xx += 22) c.fillRect(xx, yy, 12, 14); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x + w - 4, 300 - h, 4, h + 160); x += w + 4; }
    c.fillStyle = '#6f6458'; c.fillRect(0, 300, WW, 150);
    c.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 40; i++) c.fillRect(r() * WW, 310 + r() * 120, 2, 20);
    // vỉa hè và mặt phố lát đá
    c.fillStyle = '#d8cfbf'; c.fillRect(0, 430, WW, 560);
    for (let yy = 440; yy < 980; yy += 22) for (let xx = (yy / 22 % 2) * 22; xx < WW; xx += 44) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.18)' : 'rgba(140,120,95,.12)'; c.fillRect(xx, yy, 42, 20); }
    c.strokeStyle = 'rgba(140,120,95,.3)'; c.lineWidth = 1;
    for (let yy = 440; yy < 980; yy += 22) { c.beginPath(); c.moveTo(0, yy); c.lineTo(WW, yy); c.stroke(); }
    c.fillStyle = '#c4b9a3'; c.fillRect(0, 640, WW, 6); c.fillRect(0, 970, WW, 6);
    c.fillStyle = 'rgba(255,255,255,.35)'; for (let xx = 30; xx < WW; xx += 90) c.fillRect(xx, 700, 40, 4);
    // kênh nước
    c.fillStyle = '#9a9384'; c.fillRect(0, CANAL.y0 - 10, WW, CANAL.y1 - CANAL.y0 + 20);
    for (let xx = 0; xx < WW; xx += 18) { c.fillStyle = ['#a8a39a', '#b8b2a8', '#9c968c'][Math.floor(r() * 3)]; rr(c, xx, CANAL.y0 - 12, 16, 10, 3); c.fill(); rr(c, xx, CANAL.y1 + 2, 16, 10, 3); c.fill(); }
    const wg = c.createLinearGradient(0, CANAL.y0, 0, CANAL.y1); wg.addColorStop(0, '#4a93c0'); wg.addColorStop(1, '#8ed0ec');
    c.fillStyle = wg; c.fillRect(0, CANAL.y0, WW, CANAL.y1 - CANAL.y0);
    for (let i = 0; i < 10; i++) { const lx = r() * WW, ly = CANAL.y0 + 14 + r() * 50; c.fillStyle = '#5f9e4b'; c.beginPath(); c.ellipse(lx, ly, 10, 6, 0, .3, TAU - .1); c.lineTo(lx, ly); c.fill(); }
    // cầu gỗ
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(CANAL.bx0 + 4, CANAL.y0 - 14, CANAL.bx1 - CANAL.bx0, CANAL.y1 - CANAL.y0 + 32);
    c.fillStyle = '#b07a4f'; c.fillRect(CANAL.bx0, CANAL.y0 - 18, CANAL.bx1 - CANAL.bx0, CANAL.y1 - CANAL.y0 + 34);
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 2; for (let yy = CANAL.y0 - 14; yy < CANAL.y1 + 16; yy += 9) { c.beginPath(); c.moveTo(CANAL.bx0, yy); c.lineTo(CANAL.bx1, yy); c.stroke(); }
    c.fillStyle = '#b8352a'; for (const bx of [CANAL.bx0 - 4, CANAL.bx1 - 4]) { c.fillRect(bx, CANAL.y0 - 26, 8, CANAL.y1 - CANAL.y0 + 46); for (let yy = CANAL.y0 - 26; yy < CANAL.y1 + 22; yy += 26) { c.fillStyle = '#8f281f'; c.fillRect(bx - 2, yy, 12, 8); c.fillStyle = '#b8352a'; } }
    // công viên phía nam
    const pg = c.createLinearGradient(0, CANAL.y1 + 12, 0, WH); pg.addColorStop(0, '#a6d27a'); pg.addColorStop(1, '#94c56b');
    c.fillStyle = pg; c.fillRect(0, CANAL.y1 + 12, WW, WH - CANAL.y1);
    c.strokeStyle = 'rgba(80,130,60,.45)'; c.lineWidth = 1.2;
    for (let i = 0; i < 500; i++) { const gx = r() * WW, gy = CANAL.y1 + 18 + r() * 120; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx - 1.5, gy - 4); c.stroke(); }
    c.fillStyle = '#e9d7ad'; c.fillRect(0, 1130, WW, 26); c.fillRect(CANAL.bx0 + 10, CANAL.y1 + 10, CANAL.bx1 - CANAL.bx0 - 20, 40);
    petalsUnder(c, r);
    c.fillStyle = 'rgba(120,100,80,.4)';
    for (const ax of [2040, 2080]) { c.beginPath(); c.moveTo(ax, 548); c.lineTo(ax + 16, 560); c.lineTo(ax, 572); c.lineTo(ax + 5, 560); c.closePath(); c.fill(); }
  }


  function groundSchool(c, r) {
    // trời, núi, thành phố xa
    const sky = c.createLinearGradient(0, 0, 0, 220); sky.addColorStop(0, '#bfe0f2'); sky.addColorStop(1, '#eef0ea');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 320);
    const ridge = (base, amp, col, seed) => { const r2 = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, 330); for (let x = 0; x <= WW; x += 40) c.lineTo(x, base - Math.abs(Math.sin(x / 260 + seed)) * amp - r2() * 10); c.lineTo(WW, 330); c.closePath(); c.fill(); };
    ridge(130, 70, '#a9c6d8', 7); ridge(175, 50, '#93b5c4', 8);
    let x = 0; const bc = ['#c9d3de', '#b9c5d2', '#d6dde5', '#aebccb'];
    while (x < WW) { const w = 60 + r() * 80, h = 140 + r() * 140; c.fillStyle = bc[Math.floor(r() * 4)]; c.fillRect(x, 330 - h, w, h + 160); c.fillStyle = 'rgba(70,95,125,.3)'; for (let yy = 330 - h + 12; yy < 310; yy += 20) for (let xx = x + 8; xx < x + w - 10; xx += 16) c.fillRect(xx, yy, 9, 11); x += w + 6; }
    c.fillStyle = '#7d8590'; c.fillRect(0, 330, WW, 150);
    // vỉa hè lát gạch phía bắc
    c.fillStyle = '#d8d2c6'; c.fillRect(0, 470, WW, ROAD.y0 - 470);
    for (let yy = 474; yy < ROAD.y0 - 6; yy += 24) for (let xx = (Math.floor(yy / 24) % 2) * 24; xx < WW; xx += 48) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.2)' : 'rgba(150,130,110,.12)'; c.fillRect(xx, yy, 46, 22); }
    // sân trường đất nện
    c.fillStyle = '#e3c9a0'; c.fillRect(YARD.x0, YARD.y0, YARD.x1 - YARD.x0, YARD.y1 - YARD.y0);
    for (let i = 0; i < 400; i++) { circ(c, YARD.x0 + r() * (YARD.x1 - YARD.x0), YARD.y0 + r() * (YARD.y1 - YARD.y0), 1 + r() * 1.4); c.fillStyle = r() < .5 ? 'rgba(160,120,80,.3)' : 'rgba(255,255,255,.35)'; c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3;
    for (const k of [0, 18]) { rr(c, YARD.x0 + 50 + k, 560 + k, 460 - k * 2, 170 - k * 2, 80 - k); c.stroke(); }
    c.beginPath(); c.moveTo(1100, 578); c.lineTo(1100, 712); c.stroke(); circ(c, 1100, 645, 26); c.stroke();
    c.fillStyle = '#d9b98c'; c.fillRect(YARD.g0, YARD.y1 - 6, YARD.g1 - YARD.g0, 12);
    c.fillStyle = '#d6cdbb'; c.fillRect(1030, 470, 140, 56); c.strokeStyle = 'rgba(150,135,110,.35)'; c.lineWidth = 1; for (let xx = 1030; xx <= 1170; xx += 28) { c.beginPath(); c.moveTo(xx, 470); c.lineTo(xx, 526); c.stroke(); } for (let yy = 470; yy <= 526; yy += 28) { c.beginPath(); c.moveTo(1030, yy); c.lineTo(1170, yy); c.stroke(); }
    // lề đường và mặt đường nhựa
    c.fillStyle = '#b8b2a6'; c.fillRect(0, ROAD.y0 - 6, WW, 6); c.fillRect(0, ROAD.y1, WW, 6);
    c.fillStyle = '#5d6068'; c.fillRect(0, ROAD.y0, WW, ROAD.y1 - ROAD.y0);
    for (let i = 0; i < 900; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.08)'; c.fillRect(r() * WW, ROAD.y0 + r() * (ROAD.y1 - ROAD.y0), 2, 2); }
    const mid = (ROAD.y0 + ROAD.y1) / 2;
    c.fillStyle = '#f2c230'; c.fillRect(0, mid - 4, ROAD.cx0 - 30, 3); c.fillRect(0, mid + 1, ROAD.cx0 - 30, 3); c.fillRect(ROAD.cx1 + 30, mid - 4, WW, 3); c.fillRect(ROAD.cx1 + 30, mid + 1, WW, 3);
    c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(ROAD.cx0 - 18, ROAD.y0 + 4, 5, mid - ROAD.y0 - 8); c.fillRect(ROAD.cx1 + 13, mid + 4, 5, ROAD.y1 - mid - 8);
    // vạch sang đường
    for (let yy = ROAD.y0 + 6; yy < ROAD.y1 - 8; yy += 20) c.fillRect(ROAD.cx0, yy, ROAD.cx1 - ROAD.cx0, 11);
    // vỉa hè phía nam và công viên
    c.fillStyle = '#d8d2c6'; c.fillRect(0, ROAD.y1 + 6, WW, 46);
    for (let xx = 0; xx < WW; xx += 48) { c.fillStyle = 'rgba(150,130,110,.12)'; c.fillRect(xx, ROAD.y1 + 8, 46, 20); }
    const pg = c.createLinearGradient(0, 1040, 0, WH); pg.addColorStop(0, '#a6d27a'); pg.addColorStop(1, '#94c56b');
    c.fillStyle = pg; c.fillRect(0, 1042, WW, WH - 1042);
    c.strokeStyle = 'rgba(80,130,60,.45)'; c.lineWidth = 1.2;
    for (let i = 0; i < 900; i++) { const gx = r() * WW, gy = 1050 + r() * 220; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx - 1.5, gy - 4); c.stroke(); }
    const fc = ['#fff', '#ffe36b', '#ffb3c6'];
    for (let i = 0; i < 160; i++) { circ(c, r() * WW, 1050 + r() * 200, 1.8); c.fillStyle = fc[i % 3]; c.fill(); }
    strokePath(c, [[440, 1180], [800, 1170], [1150, 1175], [1500, 1170], [1810, 1180]], 34, '#e9d7ad');
    strokePath(c, [[1540, 1046], [1530, 1110], [1500, 1170]], 30, '#e9d7ad');
    // mũi tên về chợ
    c.fillStyle = 'rgba(120,110,100,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 808); c.lineTo(ax - 16, 820); c.lineTo(ax, 832); c.lineTo(ax - 5, 820); c.closePath(); c.fill(); }
    for (const ax of [2040, 2080]) { c.beginPath(); c.moveTo(ax, 808); c.lineTo(ax + 16, 820); c.lineTo(ax, 832); c.lineTo(ax + 5, 820); c.closePath(); c.fill(); }
    petalsUnder(c, r);
    for (const ob of objs) if (ob.kind === 'tree' && ob.o.k === 'ginkgo') for (let i = 0; i < 18; i++) { ell(c, ob.x + (r() - .5) * 70, ob.y + (r() - .5) * 30, 2.4, 1.6); c.fillStyle = r() < .5 ? '#f2c230' : '#ffe680'; c.fill(); }
  }

  function groundRiver(c, r) {
    // trời, núi, chung cư xa, đường ven sông trên cao
    const sky = c.createLinearGradient(0, 0, 0, 300); sky.addColorStop(0, '#a9d8f0'); sky.addColorStop(1, '#eef3ea');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 340);
    const ridge = (base, amp, col, seed) => { const r2 = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, 340); for (let x = 0; x <= WW; x += 40) c.lineTo(x, base - Math.abs(Math.sin(x / 300 + seed)) * amp - r2() * 10); c.lineTo(WW, 340); c.closePath(); c.fill(); };
    ridge(120, 80, '#b3cfdf', 3); ridge(170, 55, '#9cbccb', 5);
    let x = 0; const bc = ['#eef0f2', '#dfe6ee', '#e9e2d6', '#d3dde8'];
    while (x < WW) { const w = 70 + r() * 60, h = 90 + r() * 120; c.fillStyle = bc[Math.floor(r() * 4)]; c.fillRect(x, 336 - h, w, h); c.fillStyle = 'rgba(90,120,150,.28)'; for (let yy = 336 - h + 10; yy < 326; yy += 14) c.fillRect(x + 6, yy, w - 12, 5); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x + w - 8, 336 - h, 8, h); x += w + 14 + r() * 30; }
    c.fillStyle = '#8a929c'; c.fillRect(0, 334, WW, 34); c.fillStyle = '#c9ced6'; c.fillRect(0, 330, WW, 5); c.fillStyle = 'rgba(255,255,255,.7)'; for (let xx = 0; xx < WW; xx += 40) c.fillRect(xx, 350, 20, 2);
    const em = c.createLinearGradient(0, 368, 0, 470); em.addColorStop(0, '#6fa25a'); em.addColorStop(1, '#8cbd63');
    c.fillStyle = em; c.fillRect(0, 368, WW, 102);
    // sân lát gạch trước quầy
    c.fillStyle = '#e3dccd'; c.fillRect(0, 470, WW, 32);
    for (let xx = 0; xx < WW; xx += 32) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.25)' : 'rgba(150,130,110,.12)'; c.fillRect(xx, 472, 30, 28); }
    // đường xe đạp
    c.fillStyle = '#c7735e'; c.fillRect(0, 502, WW, 56);
    for (let i = 0; i < 700; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.07)'; c.fillRect(r() * WW, 502 + r() * 56, 2, 2); }
    c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(0, 504, WW, 2); c.fillRect(0, 554, WW, 2);
    c.fillStyle = '#ffd24a'; for (let xx = 0; xx < WW; xx += 44) c.fillRect(xx, 529, 24, 2.5);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2;
    for (let xx = 260; xx < WW; xx += 420) { for (const dx of [-9, 9]) { circ(c, xx + dx, 518, 6); c.stroke(); } c.beginPath(); c.moveTo(xx - 9, 518); c.lineTo(xx - 2, 509); c.lineTo(xx + 6, 509); c.lineTo(xx + 9, 518); c.moveTo(xx - 2, 509); c.lineTo(xx + 1, 518); c.lineTo(xx + 6, 509); c.stroke(); }
    // bãi cỏ
    const lg = c.createLinearGradient(0, 558, 0, 852); lg.addColorStop(0, '#a6d27a'); lg.addColorStop(1, '#94c56b');
    c.fillStyle = lg; c.fillRect(0, 558, WW, 294);
    c.strokeStyle = 'rgba(80,130,60,.45)'; c.lineWidth = 1.2;
    for (let i = 0; i < 1400; i++) { const gx = r() * WW, gy = 565 + r() * 280; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx - 1.5, gy - 4); c.stroke(); }
    const fc = ['#fff', '#ffe36b', '#ffb3c6'];
    for (let i = 0; i < 220; i++) { circ(c, r() * WW, 570 + r() * 270, 1.8); c.fillStyle = fc[i % 3]; c.fill(); }
    strokePath(c, [[1200, 556], [1200, 852]], 40, '#e9d7ad');
    strokePath(c, [[600, 556], [640, 700], [700, 852]], 30, '#e9d7ad');
    strokePath(c, [[1640, 556], [1650, 700], [1640, 852]], 30, '#e9d7ad');
    c.fillStyle = '#ddd5c4'; ell(c, 1200, 705, 175, 82); c.fill();
    c.strokeStyle = 'rgba(150,135,110,.35)'; c.lineWidth = 1.2; for (const k of [130, 155]) { ell(c, 1200, 705, k, k * .47); c.stroke(); }
    // lối đi gỗ
    c.fillStyle = '#cda97a'; c.fillRect(0, 852, WW, 82);
    c.strokeStyle = 'rgba(120,80,45,.35)'; c.lineWidth = 1.5; for (let yy = 860; yy < 934; yy += 11) { c.beginPath(); c.moveTo(0, yy); c.lineTo(WW, yy); c.stroke(); }
    for (let i = 0; i < 260; i++) { c.fillStyle = 'rgba(120,80,45,.3)'; c.fillRect(r() * WW, 852 + Math.floor(r() * 7) * 11, 1.5, 11); }
    c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, 852, WW, 3);
    // kè đá và mặt sông
    c.fillStyle = '#9aa2ad'; c.fillRect(0, 934, WW, 16); c.fillStyle = '#b8c0ca'; c.fillRect(0, 934, WW, 4);
    const wg = c.createLinearGradient(0, 950, 0, WH); wg.addColorStop(0, '#6cb8de'); wg.addColorStop(1, '#3f86bd');
    c.fillStyle = wg; c.fillRect(0, 950, WW, WH - 950);
    c.fillStyle = 'rgba(0,40,80,.12)'; c.fillRect(0, 950, WW, 8);
    for (let i = 0; i < 260; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.16)' : 'rgba(20,60,110,.14)'; ell(c, r() * WW, 960 + r() * 185, 10 + r() * 16, 1.6); c.fill(); }
    // bến thuyền
    c.save(); c.translate((PIER.x0 + PIER.x1) / 2, 941); ART.pier(c); c.restore();
    c.strokeStyle = '#8a6a4a'; c.lineWidth = 2; c.beginPath(); c.moveTo(PIER.x1 + 4, 1000); c.quadraticCurveTo(2025, 1030, 2040, 1032); c.stroke();
    // mũi tên về trường
    c.fillStyle = 'rgba(120,110,100,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 588); c.lineTo(ax - 16, 600); c.lineTo(ax, 612); c.lineTo(ax - 5, 600); c.closePath(); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.75)';
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 518); c.lineTo(ax + 16, 530); c.lineTo(ax, 542); c.lineTo(ax + 5, 530); c.closePath(); c.fill(); }
    petalsUnder(c, r);
  }

  function groundBeach(c, r) {
    // trời, núi, những toà nhà cao ven biển
    const sky = c.createLinearGradient(0, 0, 0, 300); sky.addColorStop(0, '#8fd0f2'); sky.addColorStop(1, '#e6f4f2');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 360);
    const ridge = (base, amp, col, seed) => { const r2 = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, 360); for (let x = 0; x <= WW; x += 40) c.lineTo(x, base - Math.abs(Math.sin(x / 340 + seed)) * amp - r2() * 8); c.lineTo(WW, 360); c.closePath(); c.fill(); };
    ridge(150, 90, '#a7c9d6', 11); ridge(200, 60, '#8fb7c4', 13);
    let x = 20; const bc = ['#eef2f6', '#dbe7f0', '#c9dae8', '#f2ede4'];
    while (x < WW) { const w = 46 + r() * 50, h = 120 + r() * 170; c.fillStyle = bc[Math.floor(r() * 4)]; rr(c, x, 350 - h, w, h, 6); c.fill(); c.fillStyle = 'rgba(70,110,150,.3)'; for (let yy = 350 - h + 12; yy < 336; yy += 12) c.fillRect(x + 5, yy, w - 10, 4); c.fillStyle = 'rgba(0,0,0,.07)'; c.fillRect(x + w - 8, 350 - h + 6, 8, h - 6); x += w + 18 + r() * 40; }
    const gg = c.createLinearGradient(0, 340, 0, 470); gg.addColorStop(0, '#5f9a5a'); gg.addColorStop(1, '#7fb069');
    c.fillStyle = gg; c.fillRect(0, 340, WW, 130);
    // vỉa hè gạch đỏ
    c.fillStyle = '#d9a38f'; c.fillRect(0, 470, WW, 92);
    for (let yy = 472; yy < 560; yy += 15) for (let xx = (Math.floor(yy / 15) % 2) * 15; xx < WW; xx += 30) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.14)' : 'rgba(120,60,40,.1)'; c.fillRect(xx, yy, 28, 13); }
    // lối gỗ
    c.fillStyle = '#cda97a'; c.fillRect(0, 560, WW, 42);
    c.strokeStyle = 'rgba(120,80,45,.35)'; c.lineWidth = 1.5; for (let xx = 0; xx < WW; xx += 14) { c.beginPath(); c.moveTo(xx, 560); c.lineTo(xx, 602); c.stroke(); }
    c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, 560, WW, 3); c.fillRect(0, 600, WW, 3);
    // bãi cát
    const sg = c.createLinearGradient(0, 602, 0, SHORE); sg.addColorStop(0, '#f6e3bd'); sg.addColorStop(1, '#ecd2a2');
    c.fillStyle = sg; c.fillRect(0, 602, WW, SHORE - 600);
    for (let i = 0; i < 2600; i++) { c.fillStyle = r() < .5 ? 'rgba(190,150,90,.3)' : 'rgba(255,255,255,.5)'; c.fillRect(r() * WW, 606 + r() * (SHORE - 610), 1.6, 1.6); }
    c.fillStyle = '#d9bb87'; c.beginPath(); c.moveTo(0, SHORE); for (let xx = 0; xx <= WW; xx += 30) c.lineTo(xx, SHORE - 26 - Math.sin(xx / 90) * 6); c.lineTo(WW, SHORE); c.closePath(); c.fill();
    for (const [sx, sy] of [[520, 898], [548, 906], [575, 895], [600, 903], [1110, 890], [1690, 897]]) { c.fillStyle = r() < .5 ? '#ffd1dc' : '#fff4e0'; c.beginPath(); c.arc(sx, sy, 6, Math.PI, 0); c.closePath(); c.fill(); c.strokeStyle = 'rgba(160,120,90,.5)'; c.lineWidth = 1; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + k * 2.4, sy - 5); c.stroke(); } }
    // biển
    const wg = c.createLinearGradient(0, SHORE, 0, WH); wg.addColorStop(0, '#5fc3d9'); wg.addColorStop(.35, '#3fa3cf'); wg.addColorStop(1, '#2a78b4');
    c.fillStyle = wg; c.fillRect(0, SHORE, WW, WH - SHORE);
    c.fillStyle = wg; c.fillRect(BW.x1, 612, WW - BW.x1, SHORE - 612);
    for (let i = 0; i < 300; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.16)' : 'rgba(20,60,110,.14)'; ell(c, r() * WW, SHORE + 14 + r() * (WH - SHORE - 14), 10 + r() * 16, 1.6); c.fill(); }
    // đê chắn sóng và bến cảng
    c.fillStyle = '#9aa2ad'; c.fillRect(BW.x0, 602, BW.x1 - BW.x0, BW.y1 + 40 - 602); c.fillStyle = '#b8c0ca'; c.fillRect(BW.x0 + 6, 602, BW.x1 - BW.x0 - 12, BW.y1 + 34 - 602);
    c.strokeStyle = 'rgba(90,100,110,.35)'; c.lineWidth = 1.5; for (let yy = 640; yy < BW.y1 + 34; yy += 40) { c.beginPath(); c.moveTo(BW.x0 + 6, yy); c.lineTo(BW.x1 - 6, yy); c.stroke(); }
    c.fillStyle = '#ffd24a'; c.fillRect(BW.x1 - 10, 612, 4, BW.y1 + 20 - 612);
    c.fillStyle = '#8a929c'; c.fillRect(BW.x1, 602, WW - BW.x1, 10); c.fillStyle = '#6b4a2e'; for (const yy of [740, 925]) c.fillRect(BW.x1 - 2, yy, 8, 8);
    // bãi tiệc sinh nhật: thảm, bánh, quà
    c.save(); c.translate(1262, 832);
    c.fillStyle = 'rgba(120,90,40,.2)'; c.fillRect(-56, -12, 116, 46);
    c.fillStyle = '#fff'; c.fillRect(-60, -16, 116, 46); c.fillStyle = '#ff9ac1'; for (let i = 0; i < 6; i++) c.fillRect(-60 + i * 20, -16, 10, 46); for (let j = 0; j < 3; j++) { c.fillStyle = 'rgba(255,154,193,.45)'; c.fillRect(-60, -16 + j * 16, 116, 8); }
    c.fillStyle = '#e8eef3'; ell(c, 16, 6, 18, 6); c.fill(); c.fillStyle = '#f2c7a0'; c.fillRect(2, -8, 28, 14); c.fillStyle = '#fff'; ell(c, 16, -8, 14, 4); c.fill(); c.fillStyle = '#e5484d'; circ(c, 10, -9, 2.4); c.fill(); circ(c, 22, -9, 2.4); c.fill();
    c.fillStyle = '#ffb21a'; for (const xx of [12, 16, 20]) { c.fillRect(xx - .8, -18, 1.6, 8); circ(c, xx, -19, 1.8); c.fill(); }
    c.fillStyle = '#3f8ee0'; c.fillRect(-40, 0, 16, 14); c.fillStyle = '#ffd24a'; c.fillRect(-33, 0, 3, 14); c.fillStyle = '#2bb35a'; c.fillRect(-20, 6, 14, 12); c.fillStyle = '#fff'; c.fillRect(-14, 6, 2.5, 12);
    c.restore();
    // mũi tên về sông Hàn
    c.fillStyle = 'rgba(120,80,60,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 548); c.lineTo(ax - 16, 560); c.lineTo(ax, 572); c.lineTo(ax - 5, 560); c.closePath(); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.8)';
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 508); c.lineTo(ax + 16, 520); c.lineTo(ax, 532); c.lineTo(ax + 5, 520); c.closePath(); c.fill(); }
  }

  function groundCity(c, r) {
    // trời, núi Namsan có tháp, phố xa
    const sky = c.createLinearGradient(0, 0, 0, 320); sky.addColorStop(0, '#9fd3f0'); sky.addColorStop(1, '#eaf3f0');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 340);
    c.fillStyle = '#9cc29a'; c.beginPath(); c.moveTo(1150, 340); c.quadraticCurveTo(1450, 190, 1700, 182); c.quadraticCurveTo(1960, 190, 2250, 340); c.closePath(); c.fill();
    c.fillStyle = '#86b585'; c.beginPath(); c.moveTo(1300, 340); c.quadraticCurveTo(1560, 230, 1760, 236); c.quadraticCurveTo(1980, 250, 2150, 340); c.closePath(); c.fill();
    for (let i = 0; i < 60; i++) { c.fillStyle = r() < .5 ? 'rgba(70,120,70,.35)' : 'rgba(190,225,170,.35)'; circ(c, 1250 + r() * 950, 220 + r() * 110, 6 + r() * 10); c.fill(); }
    c.fillStyle = '#e9eef5'; c.fillRect(1694, 70, 12, 116); c.fillStyle = '#cfd6df'; c.fillRect(1702, 70, 4, 116);
    c.fillStyle = '#dfe6ee'; c.beginPath(); c.moveTo(1684, 186); c.lineTo(1716, 186); c.lineTo(1708, 160); c.lineTo(1692, 160); c.closePath(); c.fill();
    c.fillStyle = '#c9d2dc'; rr(c, 1680, 98, 40, 16, 6); c.fill(); c.fillStyle = '#7fa8c9'; c.fillRect(1684, 104, 32, 4); c.fillStyle = '#e9eef5'; rr(c, 1686, 86, 28, 12, 4); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(1698, 40, 4, 30); circ(c, 1700, 38, 3); c.fill();
    let x = 0; const bc = ['#e9e2d6', '#dfe6ee', '#d3dde8', '#eef0f2', '#e8d9d2'];
    while (x < WW) { const w = 60 + r() * 70, h = (x > 1560 && x < 1840 ? .45 : 1) * (70 + r() * 110); c.fillStyle = bc[Math.floor(r() * 5)]; c.fillRect(x, 340 - h, w, h); c.fillStyle = 'rgba(80,110,140,.28)'; for (let yy = 340 - h + 10; yy < 330; yy += 13) c.fillRect(x + 6, yy, w - 12, 5); c.fillStyle = 'rgba(0,0,0,.07)'; c.fillRect(x + w - 8, 340 - h, 8, h); x += w + 10 + r() * 24; }
    // dãy nhà phía sau
    c.fillStyle = '#cfc6b8'; c.fillRect(0, 330, WW, 140);
    for (let xx = 0; xx < WW; xx += 90) { c.fillStyle = ['#e5484d', '#3f8ee0', '#ffd24a', '#2bb35a', '#ff9ac1', '#b38cf0'][(xx / 90) % 6]; c.fillRect(xx + 14, 360, 60, 14); c.fillStyle = 'rgba(120,150,180,.35)'; c.fillRect(xx + 14, 384, 60, 30); }
    // con hẻm lên Namsan
    c.fillStyle = '#d9d3c7'; c.beginPath(); c.moveTo(CX.x0, 470); c.lineTo(1170, 330); c.lineTo(1230, 330); c.lineTo(CX.x1, 470); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,135,110,.3)'; c.lineWidth = 1.2; for (let yy = 345; yy < 470; yy += 14) { const k = (yy - 330) / 140; c.beginPath(); c.moveTo(1170 - 40 * k, yy); c.lineTo(1230 + 40 * k, yy); c.stroke(); }
    // phố đi bộ lát đá
    c.fillStyle = '#e8e2d6'; c.fillRect(0, 470, WW, WH - 470);
    for (let yy = 472; yy < WH; yy += 32) for (let xx = (Math.floor(yy / 32) % 2) * 32; xx < WW; xx += 64) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.22)' : 'rgba(150,130,110,.1)'; c.fillRect(xx, yy, 62, 30); }
    c.fillStyle = '#d6cdbb'; c.fillRect(0, 686, WW, 50);
    for (let xx = 0; xx < WW; xx += 25) { c.fillStyle = (xx / 25) % 2 ? '#cdbfa6' : '#ddd2bd'; c.fillRect(xx, 688, 24, 46); }
    c.fillStyle = 'rgba(0,0,0,.06)'; c.fillRect(0, 812, CX.x0, 4); c.fillRect(CX.x1, 812, WW - CX.x1, 4);
    // ngã tư: hoa văn la bàn
    c.save(); c.translate(1200, 760);
    c.fillStyle = '#d6cdbb'; circ(c, 0, 0, 62); c.fill(); c.strokeStyle = '#b8a888'; c.lineWidth = 3; circ(c, 0, 0, 56); c.stroke();
    for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * Math.PI / 2); c.fillStyle = i ? '#9aa2ad' : '#e5484d'; c.beginPath(); c.moveTo(0, -50); c.lineTo(10, 0); c.lineTo(0, 8); c.lineTo(-10, 0); c.closePath(); c.fill(); c.restore(); }
    c.fillStyle = '#ffd24a'; circ(c, 0, 0, 6); c.fill(); c.restore();
    // phố ngang về phía nam
    c.fillStyle = '#ddd6c8'; c.fillRect(CX.x0, 816, CX.x1 - CX.x0, WH - 816);
    c.fillStyle = 'rgba(150,130,110,.3)'; c.fillRect(CX.x0, 816, 4, WH - 816); c.fillRect(CX.x1 - 4, 816, 4, WH - 816);
    // quảng trường: vòng lát gạch quanh tượng, bồn cỏ
    c.fillStyle = '#d2c3a6'; ell(c, 440, 980, 300, 150); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; for (const k of [120, 200, 280]) { ell(c, 440, 980, k, k * .5); c.stroke(); }
    for (const [gx, gy, gw, gh] of [[40, 830, 210, 90], [760, 1100, 300, 80], [1330, 1080, 260, 90], [2150, 830, 210, 100]]) {
      c.fillStyle = '#b8b0a2'; rr(c, gx - 4, gy - 4, gw + 8, gh + 8, 10); c.fill(); c.fillStyle = '#9cc96f'; rr(c, gx, gy, gw, gh, 8); c.fill();
      c.strokeStyle = 'rgba(80,130,60,.45)'; c.lineWidth = 1.2; for (let i = 0; i < gw * gh / 160; i++) { const px = gx + 6 + r() * (gw - 12), py = gy + 6 + r() * (gh - 12); c.beginPath(); c.moveTo(px, py); c.lineTo(px - 1.5, py - 4); c.stroke(); }
    }
    // mũi tên về ga tàu (Busan)
    c.fillStyle = 'rgba(120,110,100,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
    petalsUnder(c, r);
    for (const ob of objs) if (ob.kind === 'tree' && ob.o.k === 'ginkgo') for (let i = 0; i < 14; i++) { ell(c, ob.x + (r() - .5) * 70, ob.y + (r() - .5) * 30, 2.4, 1.6); c.fillStyle = r() < .5 ? '#f2c230' : '#ffe680'; c.fill(); }
  }

  function groundHanok(c, r) {
    // trời, núi xa, những mái ngói phía sau
    const sky = c.createLinearGradient(0, 0, 0, 320); sky.addColorStop(0, '#a9d6ee'); sky.addColorStop(1, '#f2ecdc');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 360);
    const ridge = (base, amp, col, seed) => { const r2 = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, 380); for (let x = 0; x <= WW; x += 40) c.lineTo(x, base - Math.abs(Math.sin(x / 300 + seed)) * amp - r2() * 8); c.lineTo(WW, 380); c.closePath(); c.fill(); };
    ridge(200, 110, '#a9c3b4', 3); ridge(250, 80, '#8fb39a', 5); ridge(300, 50, '#7aa483', 8);
    c.fillStyle = '#6f9a6a'; c.fillRect(0, 300, WW, 80);
    for (let x = -20; x < WW; x += 150 + (x % 7) * 6) {
      const w = 120 + (x % 5) * 8, y = 360 - (x % 3) * 8;
      c.fillStyle = '#f2ede2'; c.fillRect(x + 14, y - 6, w - 28, 26);
      c.fillStyle = '#4b5663'; c.beginPath(); c.moveTo(x - 6, y); c.quadraticCurveTo(x + w / 2, y + 10, x + w + 6, y); c.lineTo(x + w - 14, y - 26); c.lineTo(x + 14, y - 26); c.closePath(); c.fill();
      c.fillStyle = '#353d48'; c.fillRect(x + 12, y - 30, w - 24, 6);
    }
    // tường đá chạy dọc phía sau
    c.fillStyle = '#a8a39a'; c.fillRect(0, 384, WW, 30); for (let xx = 0; xx < WW; xx += 16) { ell(c, xx + 8, 398 + (xx % 32 ? 4 : -4), 8, 6); c.fillStyle = (xx / 16) % 3 ? '#b8b2a8' : '#9c968c'; c.fill(); }
    c.fillStyle = '#4b5663'; c.fillRect(0, 380, WW, 6);
    // sân đất trước nhà
    c.fillStyle = '#e3d2b0'; c.fillRect(0, 414, WW, 170);
    for (let i = 0; i < 1400; i++) { c.fillStyle = r() < .5 ? 'rgba(170,140,100,.22)' : 'rgba(255,255,255,.28)'; c.fillRect(r() * WW, 420 + r() * 160, 2, 2); }
    // phố lát đá
    c.fillStyle = '#d8d2c4'; c.fillRect(0, 584, WW, 150);
    for (let yy = 586; yy < 734; yy += 37) for (let xx = (Math.floor(yy / 37) % 2) * 45; xx < WW; xx += 90) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.25)' : 'rgba(120,110,95,.12)'; rr(c, xx + 2, yy + 2, 86, 33, 4); c.fill(); }
    c.fillStyle = '#b8b0a2'; c.fillRect(0, 582, WW, 4); c.fillRect(0, 732, WW, 6);
    // đất cỏ phía nam
    const gg = c.createLinearGradient(0, 738, 0, WH); gg.addColorStop(0, '#b4d488'); gg.addColorStop(1, '#9cc56f');
    c.fillStyle = gg; c.fillRect(0, 738, WW, WH - 738);
    for (let i = 0; i < 260; i++) { circ(c, r() * WW, 760 + r() * 440, 16 + r() * 34); c.fillStyle = r() < .5 ? 'rgba(200,230,150,.22)' : 'rgba(120,170,80,.18)'; c.fill(); }
    c.strokeStyle = 'rgba(80,130,60,.4)'; c.lineWidth = 1.2;
    for (let i = 0; i < 1400; i++) { const x = r() * WW, y = 760 + r() * 440; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.moveTo(x + 2, y); c.lineTo(x + 3, y - 5); c.stroke(); }
    // lối đất
    const lane = (pts, w) => { c.strokeStyle = '#d9c49c'; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = w * .5; c.stroke(); };
    lane([[1210, 736], [1200, 860], [1180, 1080], [1150, 1170]], 70);
    lane([[160, 1060], [700, 1060], [1180, 1080], [1560, 1120], [2000, 1110], [2300, 1000]], 60);
    lane([[2150, 736], [2150, 960]], 60);
    c.fillStyle = '#ddc8a0'; ell(c, 380, 930, 240, 110); c.fill(); ell(c, 2150, 980, 170, 70); c.fill(); ell(c, 1390, 930, 110, 60); c.fill();
    // chiếu chơi yut cạnh sân chum tương
    c.save(); c.translate(560, 920);
    c.fillStyle = 'rgba(80,60,30,.15)'; ell(c, 3, 4, 50, 22); c.fill(); c.fillStyle = '#d9b46a'; ell(c, 0, 0, 50, 22); c.fill();
    c.strokeStyle = '#b8924a'; c.lineWidth = 1.5; for (const k of [40, 28, 16]) { ell(c, 0, 0, k, k * .44); c.stroke(); }
    for (const [x, y, a, flat] of [[-20, -4, -.4, 1], [2, -8, .3, 0], [18, 4, -.2, 1], [-6, 8, .5, 0]]) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = flat ? '#fff4dc' : '#a8743f'; rr(c, -12, -3, 24, 6, 3); c.fill(); c.restore(); }
    c.restore();
    // hồ sen
    c.fillStyle = '#9c968c'; ell(c, LP.x, LP.y, LP.rx + 12, LP.ry + 10); c.fill();
    const wg = c.createLinearGradient(0, LP.y - LP.ry, 0, LP.y + LP.ry); wg.addColorStop(0, '#5aa3a8'); wg.addColorStop(1, '#3f8590');
    c.fillStyle = wg; ell(c, LP.x, LP.y, LP.rx, LP.ry); c.fill();
    for (let i = 0; i < 26; i++) { const a = r() * TAU, d = Math.sqrt(r()) * .8, x = LP.x + Math.cos(a) * LP.rx * d, y = LP.y + Math.sin(a) * LP.ry * d, s = 10 + r() * 10; c.fillStyle = r() < .5 ? '#4f9a4a' : '#62ad55'; c.beginPath(); c.ellipse(x, y, s, s * .55, 0, .3, TAU); c.lineTo(x, y); c.fill(); }
    for (const [x, y] of [[1620, 990], [1700, 1050], [1800, 995], [1860, 1040], [1580, 1040], [1760, 960]]) {
      for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * .45; c.fillStyle = k % 2 ? '#ffb3c6' : '#ff8fb0'; c.beginPath(); c.ellipse(x + Math.cos(a) * 5, y + Math.sin(a) * 5 - 2, 3.4, 7, a + Math.PI / 2, 0, TAU); c.fill(); }
      c.fillStyle = '#ffd24a'; circ(c, x, y - 2, 2.6); c.fill();
    }
    // mũi tên về ga tàu (Seoul)
    c.fillStyle = 'rgba(120,100,80,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
    for (const ob of objs) if (ob.kind === 'tree' && ob.o.k === 'persimmon') for (let i = 0; i < 10; i++) { ell(c, ob.x + (r() - .5) * 70, ob.y + (r() - .5) * 28, 2.6, 1.8); c.fillStyle = r() < .5 ? '#e07b39' : '#f2a65a'; c.fill(); }
  }

  function groundJeju(c, r) {
    // trời, núi Halla, cối xay gió phía xa
    const sky = c.createLinearGradient(0, 0, 0, 320); sky.addColorStop(0, '#7fc6ee'); sky.addColorStop(1, '#e8f6f4');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 380);
    c.fillStyle = '#9db8a8'; c.beginPath(); c.moveTo(200, 380); c.quadraticCurveTo(700, 210, 1050, 120); c.quadraticCurveTo(1200, 96, 1350, 120); c.quadraticCurveTo(1700, 210, 2200, 380); c.closePath(); c.fill();
    c.fillStyle = '#86a894'; c.beginPath(); c.moveTo(500, 380); c.quadraticCurveTo(900, 240, 1150, 170); c.quadraticCurveTo(1300, 150, 1450, 190); c.quadraticCurveTo(1750, 270, 1950, 380); c.closePath(); c.fill();
    c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(1080, 124); c.quadraticCurveTo(1200, 98, 1320, 124); c.lineTo(1290, 138); c.lineTo(1250, 128); c.lineTo(1200, 142); c.lineTo(1150, 128); c.lineTo(1110, 138); c.closePath(); c.fill();
    for (let i = 0; i < 70; i++) { c.fillStyle = r() < .5 ? 'rgba(70,110,80,.3)' : 'rgba(200,230,200,.3)'; circ(c, 400 + r() * 1700, 250 + r() * 120, 6 + r() * 12); c.fill(); }
    // đồi cỏ phía sau, các ụ núi lửa nhỏ
    for (const [x, w, h] of [[160, 220, 50], [560, 260, 40], [1820, 240, 56], [2240, 220, 44]]) { c.fillStyle = '#7aa870'; c.beginPath(); c.moveTo(x - w / 2, 390); c.quadraticCurveTo(x, 390 - h * 2, x + w / 2, 390); c.closePath(); c.fill(); }
    c.fillStyle = '#6f9e62'; c.fillRect(0, 380, WW, 40);
    // sân phía bắc: đất đỏ núi lửa và cỏ
    c.fillStyle = '#d9c3a0'; c.fillRect(0, 414, WW, 170);
    for (let i = 0; i < 1400; i++) { c.fillStyle = r() < .5 ? 'rgba(150,100,70,.2)' : 'rgba(255,255,255,.25)'; c.fillRect(r() * WW, 420 + r() * 160, 2, 2); }
    c.fillStyle = '#9cc56f'; c.fillRect(1740, 414, WW - 1740, 170);
    for (let i = 0; i < 300; i++) { c.fillStyle = r() < .5 ? 'rgba(80,130,60,.3)' : 'rgba(200,230,150,.3)'; circ(c, 1740 + r() * 660, 420 + r() * 160, 4 + r() * 8); c.fill(); }
    // đường Olle: đá đỏ, vạch xanh cam
    c.fillStyle = '#c9a487'; c.fillRect(0, 584, WW, 150);
    for (let yy = 586; yy < 734; yy += 25) for (let xx = (Math.floor(yy / 25) % 2) * 30; xx < WW; xx += 60) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.16)' : 'rgba(110,70,50,.12)'; rr(c, xx + 2, yy + 2, 56, 21, 6); c.fill(); }
    c.fillStyle = '#9a7a62'; c.fillRect(0, 582, WW, 4); c.fillRect(0, 732, WW, 6);
    for (let xx = 300; xx < WW - 200; xx += 340) { c.fillStyle = '#3f8ee0'; c.beginPath(); c.moveTo(xx, 652); c.lineTo(xx + 26, 652); c.lineTo(xx + 26, 646); c.lineTo(xx + 40, 659); c.lineTo(xx + 26, 672); c.lineTo(xx + 26, 666); c.lineTo(xx, 666); c.closePath(); c.fill(); c.fillStyle = '#ff7a1a'; c.fillRect(xx - 14, 652, 10, 14); }
    // đồng cỏ phía nam
    const gg = c.createLinearGradient(0, 738, 0, WH); gg.addColorStop(0, '#a8d07e'); gg.addColorStop(1, '#8fc06a');
    c.fillStyle = gg; c.fillRect(0, 738, WW, WH - 738);
    for (let i = 0; i < 240; i++) { circ(c, r() * WW, 760 + r() * 440, 16 + r() * 34); c.fillStyle = r() < .5 ? 'rgba(200,230,150,.2)' : 'rgba(110,160,70,.16)'; c.fill(); }
    c.strokeStyle = 'rgba(80,130,60,.4)'; c.lineWidth = 1.2;
    for (let i = 0; i < 1300; i++) { const x = r() * WW, y = 760 + r() * 440; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.stroke(); }
    // sân bóng
    c.fillStyle = '#5fb15a'; rr(c, 150, 830, 580, 280, 8); c.fill();
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.04)'; c.fillRect(150 + i * 97, 830, 97, 280); }
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.strokeRect(166, 846, 548, 248); c.beginPath(); c.moveTo(166, 970); c.lineTo(714, 970); c.stroke(); ell(c, 440, 970, 56, 30); c.stroke();
    c.strokeRect(360, 846, 160, 46); c.strokeRect(360, 1048, 160, 46);
    c.fillStyle = '#fff'; circ(c, 440, 970, 4); c.fill();
    // sân bóng rổ nhỏ
    c.fillStyle = '#d9785a'; rr(c, 770, 940, 150, 130, 6); c.fill(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2.5; c.strokeRect(780, 950, 130, 110); c.beginPath(); c.arc(845, 1060, 40, Math.PI, 0); c.stroke();
    // ruộng hoa cải vàng
    c.fillStyle = '#9cc56f'; rr(c, 900, 830, 600, 240, 12); c.fill();
    for (let i = 0; i < 900; i++) { const x = 910 + r() * 580, y = 840 + r() * 220; c.fillStyle = ['#ffd93d', '#ffe66b', '#f2c230', '#fff1a0'][Math.floor(r() * 4)]; circ(c, x, y, 2.4 + r() * 2.6); c.fill(); }
    c.strokeStyle = 'rgba(80,120,50,.45)'; c.lineWidth = 1; for (let i = 0; i < 300; i++) { const x = 910 + r() * 580, y = 846 + r() * 220; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 6); c.stroke(); }
    c.strokeStyle = '#d9c49c'; c.lineWidth = 46; c.lineCap = 'round'; c.beginPath(); c.moveTo(1200, 736); c.lineTo(1200, 1170); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.15)'; c.lineWidth = 20; c.stroke(); c.lineCap = 'butt';
    // bãi ngựa
    c.fillStyle = 'rgba(120,170,80,.5)'; ell(c, 1700, 930, 170, 90); c.fill();
    for (const [x, y] of [[1640, 900], [1760, 960], [1700, 1000]]) { c.fillStyle = 'rgba(200,170,90,.6)'; ell(c, x, y, 16, 7); c.fill(); }
    // bờ đá đen và biển
    c.fillStyle = '#3d4049'; c.beginPath(); c.moveTo(1440, WH); for (let x = 1440; x <= WW; x += 20) c.lineTo(x, seaY(Math.max(x, 1460)) - 34 - Math.sin(x / 40) * 6); c.lineTo(WW, WH); c.closePath(); c.fill();
    for (let i = 0; i < 160; i++) { const x = 1460 + r() * 940, y = seaY(x) - 30 + r() * 30; ell(c, x, y, 6 + r() * 8, 4 + r() * 4); c.fillStyle = ['#4a4e57', '#2f3239', '#555a64'][Math.floor(r() * 3)]; c.fill(); }
    const wg = c.createLinearGradient(0, 960, 0, WH); wg.addColorStop(0, '#4fc3d0'); wg.addColorStop(1, '#2a7fb8');
    c.fillStyle = wg; c.beginPath(); c.moveTo(1460, WH); for (let x = 1460; x <= WW; x += 20) c.lineTo(x, seaY(x) + Math.sin(x / 30) * 3); c.lineTo(WW, WH); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.beginPath(); for (let x = 1460; x <= WW; x += 20) c.lineTo(x, seaY(x) + 2 + Math.sin(x / 30) * 3); c.stroke();
    // mũi tên về Jeonju, sang Seoul
    c.fillStyle = 'rgba(120,80,60,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
    for (const ob of objs) if (ob.kind === 'tree' && ob.o.k === 'gyul') for (let i = 0; i < 5; i++) { circ(c, ob.x + (r() - .5) * 60, ob.y + (r() - .5) * 20, 3); c.fillStyle = r() < .5 ? '#ff9a1f' : '#ffb84d'; c.fill(); }
  }

  function groundCampus(c, r) {
    // trời, núi Ansan, nhà cao tầng phía xa
    const sky = c.createLinearGradient(0, 0, 0, 380); sky.addColorStop(0, '#8cc8ee'); sky.addColorStop(1, '#eaf3f6');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 400);
    c.fillStyle = '#8fb39a'; c.beginPath(); c.moveTo(1000, 400); c.quadraticCurveTo(1700, 150, 2400, 250); c.lineTo(2400, 400); c.closePath(); c.fill();
    c.fillStyle = '#7da88a'; c.beginPath(); c.moveTo(1500, 400); c.quadraticCurveTo(2000, 230, 2400, 300); c.lineTo(2400, 400); c.closePath(); c.fill();
    for (let i = 0; i < 16; i++) {
      const x = i * 92 + r() * 30, w = 60 + r() * 46, h = 100 + r() * 150;
      c.fillStyle = ['#b9c6d4', '#a9b8c8', '#c9d3de'][i % 3]; c.fillRect(x, 400 - h, w, h);
      c.fillStyle = 'rgba(255,255,255,.45)'; for (let yy = 410 - h; yy < 388; yy += 14) for (let xx = x + 8; xx < x + w - 10; xx += 14) if (r() < .7) c.fillRect(xx, yy, 7, 7);
    }
    c.fillStyle = '#7aa870'; c.fillRect(0, 380, WW, 40);
    // vỉa hè phía bắc
    c.fillStyle = '#d9d4cc'; c.fillRect(0, 414, WW, 170);
    for (let yy = 416; yy < 584; yy += 20) for (let xx = (Math.floor(yy / 20) % 2) * 20; xx < WW; xx += 40) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.22)' : 'rgba(120,110,100,.1)'; c.fillRect(xx + 1, yy + 1, 38, 18); }
    // phố đi bộ lát gạch đỏ
    c.fillStyle = '#c98a78'; c.fillRect(0, 584, WW, 150);
    for (let yy = 586; yy < 734; yy += 16) for (let xx = (Math.floor(yy / 16) % 2) * 16; xx < WW; xx += 32) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.14)' : 'rgba(110,50,40,.1)'; c.fillRect(xx + 1, yy + 1, 30, 14); }
    c.fillStyle = '#9a9088'; c.fillRect(0, 582, WW, 4); c.fillRect(0, 732, WW, 6);
    for (let xx = 280; xx < WW - 100; xx += 160) { c.fillStyle = 'rgba(255,240,220,.5)'; circ(c, xx, 659, 14); c.fill(); c.strokeStyle = 'rgba(160,90,70,.4)'; c.lineWidth = 2; circ(c, xx, 659, 9); c.stroke(); }
    // quảng trường phía tây nam
    c.fillStyle = '#e3d8c4'; c.fillRect(0, 738, 1260, WH - 738);
    for (let yy = 740; yy < WH; yy += 30) for (let xx = (Math.floor(yy / 30) % 2) * 30; xx < 1260; xx += 60) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.2)' : 'rgba(140,120,90,.1)'; c.fillRect(xx + 2, yy + 2, 56, 26); }
    // bãi cỏ trong trường
    const gg = c.createLinearGradient(0, 738, 0, WH); gg.addColorStop(0, '#9fd07a'); gg.addColorStop(1, '#86bf64');
    c.fillStyle = gg; c.fillRect(1260, 738, WW - 1260, WH - 738);
    for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.03)'; c.fillRect(1260 + i * 128, 800, 128, WH - 800); }
    c.strokeStyle = 'rgba(80,130,60,.35)'; c.lineWidth = 1.2;
    for (let i = 0; i < 900; i++) { const x = 1260 + r() * (WW - 1260), y = 800 + r() * 400; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.stroke(); }
    // lối đi lát đá
    c.strokeStyle = '#d9cfbf'; c.lineCap = 'round'; c.lineWidth = 44;
    c.beginPath(); c.moveTo(1450, 760); c.lineTo(1450, 1190); c.moveTo(1450, 1040); c.lineTo(2390, 1040); c.moveTo(1450, 870); c.quadraticCurveTo(1650, 880, 1760, 940); c.moveTo(2180, 940); c.lineTo(2180, 1040); c.stroke();
    c.lineWidth = 14; c.strokeStyle = 'rgba(255,255,255,.18)'; c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#d9cfbf'; ell(c, 1800, 965, 70, 36); c.fill(); c.strokeStyle = '#c4b8a4'; c.lineWidth = 3; ell(c, 1800, 965, 70, 36); c.stroke();
    // lá ngân hạnh rơi
    for (const ob of objs) if (ob.kind === 'tree' && ob.o.k === 'gold' && ob.y > 600) for (let i = 0; i < 14; i++) { ell(c, ob.x + (r() - .5) * 80, ob.y + (r() - .5) * 30, 3, 2); c.fillStyle = r() < .5 ? '#f2c230' : '#ffd93d'; c.fill(); }
    // mũi tên về Jeju và lên Pyeongchang
    c.fillStyle = 'rgba(120,70,60,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  function groundSki(c, r) {
    // trời mùa đông, dãy núi tuyết có đường trượt, rừng thông phủ tuyết
    const sky = c.createLinearGradient(0, 0, 0, 380); sky.addColorStop(0, '#9cc6e6'); sky.addColorStop(1, '#e9f2f8');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 400);
    const peak = (x0, x1, top, col, shadow) => {
      const mx = (x0 + x1) / 2;
      c.fillStyle = col; c.beginPath(); c.moveTo(x0, 400); c.quadraticCurveTo(mx - (x1 - x0) * .18, top + 40, mx, top); c.quadraticCurveTo(mx + (x1 - x0) * .2, top + 50, x1, 400); c.closePath(); c.fill();
      c.fillStyle = shadow; c.beginPath(); c.moveTo(mx, top); c.quadraticCurveTo(mx + (x1 - x0) * .2, top + 50, x1, 400); c.lineTo(mx + (x1 - x0) * .08, 400); c.quadraticCurveTo(mx + 30, top + 120, mx, top); c.fill();
    };
    peak(-200, 900, 70, '#f4f8fc', 'rgba(150,180,210,.55)');
    peak(600, 1700, 30, '#f7fbff', 'rgba(150,180,210,.55)');
    peak(1400, 2600, 60, '#f2f7fb', 'rgba(150,180,210,.55)');
    // rừng thông xa và đường trượt trắng
    for (let x = 0; x < WW; x += 9) { const h = 30 + r() * 40, y = 400 - r() * 20; c.fillStyle = r() < .5 ? '#4f7a68' : '#5f8a76'; c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x, y - h); c.lineTo(x + 6, y); c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(x - 2, y - h * .6); c.lineTo(x, y - h); c.lineTo(x + 2, y - h * .6); c.fill(); }
    c.strokeStyle = '#f7fbff'; c.lineCap = 'round';
    for (const [x0, x1, w] of [[1060, 980, 26], [1200, 1320, 30], [1800, 1700, 24], [1960, 2100, 28], [420, 360, 22]]) { c.lineWidth = w; c.beginPath(); c.moveTo(x0, 150); c.quadraticCurveTo((x0 + x1) / 2 + 40, 270, x1, 392); c.stroke(); }
    c.lineCap = 'butt';
    c.strokeStyle = 'rgba(50,56,66,.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(1150, 392); c.lineTo(1420, 120); c.stroke();
    for (let i = 1; i < 8; i++) { const x = 1150 + i * 34, y = 392 - i * 34; c.fillStyle = '#e5484d'; c.fillRect(x - 2, y + 4, 5, 3); }
    // nền tuyết toàn bản đồ
    const g = c.createLinearGradient(0, 380, 0, WH); g.addColorStop(0, '#eef4fa'); g.addColorStop(1, '#e1eaf4');
    c.fillStyle = g; c.fillRect(0, 380, WW, WH - 380);
    for (let i = 0; i < 700; i++) { ell(c, r() * WW, 400 + r() * (WH - 400), 20 + r() * 60, 6 + r() * 14); c.fillStyle = r() < .5 ? 'rgba(255,255,255,.5)' : 'rgba(170,195,225,.12)'; c.fill(); }
    // sân trước dãy nhà
    c.fillStyle = 'rgba(190,206,224,.4)'; c.fillRect(0, 414, WW, 170);
    for (let i = 0; i < 260; i++) { const x = r() * WW, y = 430 + r() * 150; c.fillStyle = 'rgba(150,170,195,.22)'; ell(c, x, y, 2.6, 1.4); c.fill(); ell(c, x + 6, y + 3, 2.6, 1.4); c.fill(); }
    // đường tuyết đã cào ở giữa, có ụ tuyết hai bên
    c.fillStyle = '#d6ccc0'; c.fillRect(0, 588, WW, 142);
    for (let i = 0; i < 900; i++) { c.fillStyle = r() < .5 ? 'rgba(150,120,95,.28)' : 'rgba(255,255,255,.5)'; c.fillRect(r() * WW, 592 + r() * 136, 2, 2); }
    c.strokeStyle = 'rgba(140,120,100,.35)'; c.lineWidth = 2; for (const y of [612, 626, 690, 704]) { c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= WW; x += 60) c.lineTo(x, y + Math.sin(x * .02 + y) * 2); c.stroke(); }
    for (let i = 0; i < 160; i++) { const x = r() * WW, y = 600 + r() * 120; c.fillStyle = 'rgba(130,150,175,.25)'; ell(c, x, y, 2.4, 1.3); c.fill(); }
    for (const y of [586, 734]) for (let x = -20; x < WW; x += 34 + r() * 20) { c.fillStyle = '#f7fbff'; ell(c, x, y, 24 + r() * 10, 8 + r() * 3); c.fill(); c.fillStyle = 'rgba(160,185,215,.35)'; ell(c, x + 4, y + 5, 20, 3); c.fill(); }
    // hồ băng
    c.fillStyle = '#f7fbff'; ell(c, 820, 1062, 186, 80); c.fill();
    const ice = c.createLinearGradient(640, 990, 1000, 1130); ice.addColorStop(0, '#cdeaf7'); ice.addColorStop(.5, '#a9d6ee'); ice.addColorStop(1, '#c4e4f4');
    c.fillStyle = ice; ell(c, 820, 1062, 168, 66); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.6; for (const [x, y, rx, a] of [[760, 1050, 50, 0], [880, 1080, 60, .4], [820, 1040, 30, 1.2]]) { c.beginPath(); c.ellipse(x, y, rx, rx * .35, a * .2, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    c.strokeStyle = 'rgba(120,170,200,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(700, 1070); c.lineTo(740, 1060); c.lineTo(760, 1075); c.moveTo(900, 1030); c.lineTo(930, 1045); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.55)'; ell(c, 760, 1030, 40, 9); c.fill();
    // dốc trượt phía đông nam: tuyết trắng hơn, vệt máy cào và vết ván
    const sl = c.createLinearGradient(2360, 780, 1300, 1180); sl.addColorStop(0, '#ffffff'); sl.addColorStop(1, '#e4edf6');
    c.fillStyle = sl; c.beginPath(); c.moveTo(1290, 780); c.lineTo(WW, 780); c.lineTo(WW, WH); c.lineTo(1290, WH); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.rect(1290, 780, WW - 1290, WH - 780); c.clip();
    c.strokeStyle = 'rgba(175,195,220,.28)'; c.lineWidth = 1.2; for (let k = -40; k < 40; k++) { c.beginPath(); c.moveTo(2400 + k * 30, 780); c.lineTo(1500 + k * 30, 1200); c.stroke(); }
    c.strokeStyle = 'rgba(140,165,200,.35)'; c.lineWidth = 2;
    for (let k = 0; k < 6; k++) { c.beginPath(); for (let s = 0; s <= 1.001; s += .02) { const x = 2240 - 680 * s + Math.sin(s * TAU * 2.5 + k * .9) * (70 + k * 6) - k * 20, y = 826 + 300 * s + k * 6; s ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    c.restore();
    c.fillStyle = 'rgba(150,180,210,.25)'; c.beginPath(); c.moveTo(1290, 780); c.lineTo(1310, 780); c.lineTo(1310, WH); c.lineTo(1290, WH); c.fill();
    // bóng cáp treo trên tuyết
    c.strokeStyle = 'rgba(90,110,140,.18)'; c.lineWidth = 3; c.beginPath(); c.moveTo(1476, 1112); c.lineTo(2330, 812); c.stroke();
    // lấp lánh trên tuyết
    for (let i = 0; i < 260; i++) { const x = r() * WW, y = 420 + r() * (WH - 420); c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(x, y, 1.6, 1.6); if (r() < .15) { c.fillStyle = 'rgba(160,210,255,.8)'; c.fillRect(x + 3, y - 2, 1.2, 1.2); } }
    // mũi tên về Sinchon
    c.fillStyle = 'rgba(80,100,130,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
  }

  function groundApt(c, r) {
    // trời, đồi xa và các khu chung cư khác ở phía xa
    const sky = c.createLinearGradient(0, 0, 0, 380); sky.addColorStop(0, '#86c3ec'); sky.addColorStop(1, '#e6f2f6');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 400);
    c.fillStyle = '#a7c7a0'; c.beginPath(); c.moveTo(0, 360); c.quadraticCurveTo(600, 230, 1200, 320); c.quadraticCurveTo(1800, 200, 2400, 300); c.lineTo(2400, 400); c.lineTo(0, 400); c.closePath(); c.fill();
    for (let i = 0; i < 22; i++) {
      const x = i * 112 + r() * 40, w = 50 + r() * 30, h = 120 + r() * 120;
      c.fillStyle = ['#d5dde6', '#c9d3de', '#dde3ea'][i % 3]; c.fillRect(x, 400 - h, w, h);
      c.fillStyle = 'rgba(120,150,180,.35)'; for (let yy = 410 - h; yy < 392; yy += 9) c.fillRect(x + 5, yy, w - 10, 3);
    }
    c.fillStyle = '#8fbf72'; c.fillRect(0, 380, WW, 40);
    // vỉa hè lát gạch phía bắc
    c.fillStyle = '#dcd7cf'; c.fillRect(0, 414, WW, 172);
    for (let yy = 416; yy < 586; yy += 22) for (let xx = (Math.floor(yy / 22) % 2) * 22; xx < WW; xx += 44) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.25)' : 'rgba(120,110,100,.1)'; c.fillRect(xx + 1, yy + 1, 42, 20); }
    // đường nội khu
    c.fillStyle = '#9a9690'; c.fillRect(0, 584, WW, 6); c.fillRect(0, 730, WW, 6);
    c.fillStyle = '#6e727b'; c.fillRect(0, 590, WW, 140);
    for (let i = 0; i < 1600; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.08)'; c.fillRect(r() * WW, 592 + r() * 136, 2, 2); }
    c.fillStyle = '#ffd24a'; for (let x = 20; x < WW; x += 70) c.fillRect(x, 658, 38, 4);
    // gờ giảm tốc và vạch sang đường
    for (const x0 of [880, 2000]) for (let y = 592; y < 728; y += 16) { c.fillStyle = (y / 16) % 2 < 1 ? '#ffd24a' : '#2b2f38'; c.fillRect(x0, y, 22, 16); }
    for (let y = 598; y < 724; y += 20) { c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(1240, y, 80, 11); }
    c.fillStyle = 'rgba(255,255,255,.8)'; c.font = `bold 26px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('천천히', 1500, 700); c.fillText('30', 400, 700);
    // cỏ phía nam
    const gg = c.createLinearGradient(0, 736, 0, WH); gg.addColorStop(0, '#9fd07a'); gg.addColorStop(1, '#88c066');
    c.fillStyle = gg; c.fillRect(0, 736, WW, WH - 736);
    c.strokeStyle = 'rgba(80,130,60,.35)'; c.lineWidth = 1.2;
    for (let i = 0; i < 1300; i++) { const x = r() * WW, y = 750 + r() * 440; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.stroke(); }
    // sân chơi: thảm cao su
    c.fillStyle = '#e07b5a'; rr(c, 110, 800, 730, 350, 30); c.fill();
    c.fillStyle = '#6fbf8a'; rr(c, 380, 950, 330, 170, 24); c.fill();
    c.fillStyle = '#ffd24a'; rr(c, 150, 990, 180, 120, 24); c.fill();
    for (let i = 0; i < 500; i++) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(110 + r() * 730, 800 + r() * 350, 2, 2); }
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.setLineDash([10, 8]); rr(c, 124, 814, 702, 322, 24); c.stroke(); c.setLineDash([]);
    // lối đi lát đá
    c.strokeStyle = '#d9cfbf'; c.lineCap = 'round'; c.lineWidth = 46;
    c.beginPath(); c.moveTo(1110, 736); c.lineTo(1110, 960); c.moveTo(1110, 1060); c.quadraticCurveTo(1300, 1060, 1420, 1060); c.lineTo(2380, 1060); c.moveTo(920, 1060); c.lineTo(1110, 1060); c.lineTo(1110, 960); c.stroke();
    c.lineWidth = 14; c.strokeStyle = 'rgba(255,255,255,.2)'; c.stroke(); c.lineCap = 'butt';
    // bãi đỗ xe
    c.fillStyle = '#9a9690'; rr(c, 1366, 776, 1010, 190, 10); c.fill();
    c.fillStyle = '#7c8088'; rr(c, 1372, 782, 998, 178, 8); c.fill();
    c.fillStyle = 'rgba(255,255,255,.85)'; for (let x = 1420; x < 2370; x += 120) c.fillRect(x, 830, 4, 100); c.fillRect(1420, 828, 904, 4);
    c.fillStyle = '#3f8ee0'; rr(c, 2196, 900, 30, 30, 4); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 22px "Be Vietnam Pro",sans-serif'; c.fillText('P', 2211, 916);
    // hoa cẩm tú cầu dọc lối
    for (let i = 0; i < 40; i++) { const x = 1400 + r() * 960, y = 1092 + r() * 6; c.fillStyle = r() < .5 ? '#9fb7f0' : '#c9a0e8'; circ(c, x, y, 5 + r() * 3); c.fill(); }
    // mũi tên về Pyeongchang
    c.fillStyle = 'rgba(255,255,255,.6)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
  }

  function groundYeouido(c, r) {
    // trời, hàng nhà chọc trời ở xa, toà Quốc hội sau quán cà phê
    const sky = c.createLinearGradient(0, 0, 0, 420); sky.addColorStop(0, '#7cbbe8'); sky.addColorStop(1, '#e8f3f8');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 420);
    for (let i = 0; i < 26; i++) {
      const x = i * 96 + r() * 30, w = 44 + r() * 40, h = 150 + r() * 170;
      c.fillStyle = ['#c8d6e4', '#b9cadb', '#d3dde8', '#c2d3e0'][i % 4]; c.fillRect(x, 414 - h, w, h);
      c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(x + 4, 414 - h, 6, h);
      c.fillStyle = 'rgba(110,140,170,.25)'; for (let yy = 420 - h; yy < 410; yy += 10) c.fillRect(x, yy, w, 2);
    }
    // toà nhà vàng cao ở xa
    c.fillStyle = '#e8c56a'; c.beginPath(); c.moveTo(2290, 414); c.lineTo(2300, 90); c.lineTo(2340, 70); c.lineTo(2350, 414); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(2304, 96, 6, 318);
    c.save(); c.translate(1150, 330); c.scale(.92, .92); ART.assemblyBg(c); c.restore();
    c.fillStyle = '#8fbf72'; c.fillRect(0, 404, WW, 14);
    // vỉa hè lát đá xám phía bắc
    c.fillStyle = '#d4d6d9'; c.fillRect(0, 414, WW, 172);
    for (let yy = 416; yy < 586; yy += 24) for (let xx = (Math.floor(yy / 24) % 2) * 30; xx < WW; xx += 60) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.28)' : 'rgba(90,100,110,.08)'; c.fillRect(xx + 1, yy + 1, 58, 22); }
    c.fillStyle = '#a6abb3'; c.fillRect(0, 582, WW, 8); c.fillRect(0, 730, WW, 8);
    // đại lộ 4 làn
    c.fillStyle = '#5e626b'; c.fillRect(0, 590, WW, 140);
    for (let i = 0; i < 1700; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.08)'; c.fillRect(r() * WW, 592 + r() * 136, 2, 2); }
    c.fillStyle = '#ffd24a'; c.fillRect(0, 657, WW, 3); c.fillRect(0, 663, WW, 3);
    c.fillStyle = 'rgba(255,255,255,.8)'; for (let x = 10; x < WW; x += 80) { c.fillRect(x, 624, 44, 3); c.fillRect(x + 30, 698, 44, 3); }
    for (const x0 of [560, 1700]) for (let y = 596; y < 726; y += 20) { c.fillStyle = 'rgba(255,255,255,.88)'; c.fillRect(x0, y, 90, 11); }
    c.fillStyle = '#2f6fd0'; for (const x of [2140, 2220]) c.fillRect(x, 608, 60, 4);
    c.fillStyle = 'rgba(255,255,255,.75)'; c.font = `bold 22px ${KFONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('버스', 1300, 610);
    // vỉa hè phía nam
    c.fillStyle = '#d4d6d9'; c.fillRect(0, 738, WW, 44);
    // quảng trường lát gạch be phía tây nam
    c.fillStyle = '#e8dcc6'; c.fillRect(0, 782, 930, WH - 782);
    for (let yy = 782; yy < WH; yy += 30) for (let xx = (Math.floor(yy / 30) % 2) * 30; xx < 930; xx += 60) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.25)' : 'rgba(140,110,80,.08)'; c.fillRect(xx + 1, yy + 1, 58, 28); }
    // cỏ công viên
    const gg = c.createLinearGradient(0, 782, 0, WH); gg.addColorStop(0, '#9fd07a'); gg.addColorStop(1, '#86bf63');
    c.fillStyle = gg; c.fillRect(930, 782, WW - 930, WH - 782);
    c.strokeStyle = 'rgba(80,130,60,.35)'; c.lineWidth = 1.2;
    for (let i = 0; i < 1100; i++) { const x = 940 + r() * (WW - 940), y = 790 + r() * 400; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.stroke(); }
    // sân lát đá trước quán thịt nướng
    c.fillStyle = '#c9c3b8'; rr(c, 960, 930, 380, 150, 10); c.fill();
    for (let i = 0; i < 300; i++) { c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(960 + r() * 380, 930 + r() * 150, 3, 2); }
    // lối đi hoa anh đào (윤중로)
    c.strokeStyle = '#e6d8c4'; c.lineCap = 'round'; c.lineWidth = 50; c.beginPath(); c.moveTo(1340, 1066); c.lineTo(2400, 1066); c.moveTo(1500, 1066); c.quadraticCurveTo(1560, 960, 1650, 900); c.stroke();
    c.lineWidth = 12; c.strokeStyle = 'rgba(255,255,255,.22)'; c.stroke(); c.lineCap = 'butt';
    for (let i = 0; i < 260; i++) { const x = 1340 + r() * 1060, y = 1044 + r() * 44; ell(c, x, y, 2.2, 1.4); c.fillStyle = r() < .5 ? '#ffc4d4' : '#ffe0e8'; c.fill(); }
    // mũi tên về Ilsan và đi Gyeongju
    c.fillStyle = 'rgba(255,255,255,.6)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  function groundGyeongju(c, r) {
    // trời chiều, núi Namsan xa, mái ngói phía sau
    const sky = c.createLinearGradient(0, 0, 0, 340); sky.addColorStop(0, '#9cc9ea'); sky.addColorStop(1, '#fbe7c6');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 380);
    const ridge = (base, amp, col, seed) => { const r2 = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, 380); for (let x = 0; x <= WW; x += 40) c.lineTo(x, base - Math.abs(Math.sin(x / 340 + seed)) * amp - r2() * 8); c.lineTo(WW, 380); c.closePath(); c.fill(); };
    ridge(210, 120, '#b4bdd3', 4); ridge(260, 80, '#9fb2bd', 6); ridge(305, 46, '#86a88e', 9);
    c.fillStyle = '#7aa07a'; c.fillRect(0, 300, WW, 80);
    for (let x = 560; x < WW; x += 150 + (x % 7) * 6) {
      const w = 120 + (x % 5) * 8, y = 360 - (x % 3) * 8;
      c.fillStyle = '#f2ede2'; c.fillRect(x + 14, y - 6, w - 28, 26);
      c.fillStyle = '#4b5663'; c.beginPath(); c.moveTo(x - 6, y); c.quadraticCurveTo(x + w / 2, y + 10, x + w + 6, y); c.lineTo(x + w - 14, y - 26); c.lineTo(x + 14, y - 26); c.closePath(); c.fill();
      c.fillStyle = '#353d48'; c.fillRect(x + 12, y - 30, w - 24, 6);
    }
    c.fillStyle = '#a8a39a'; c.fillRect(0, 384, WW, 30); for (let xx = 0; xx < WW; xx += 16) { ell(c, xx + 8, 398 + (xx % 32 ? 4 : -4), 8, 6); c.fillStyle = (xx / 16) % 3 ? '#b8b2a8' : '#9c968c'; c.fill(); }
    c.fillStyle = '#4b5663'; c.fillRect(0, 380, WW, 6);
    // sân đất phía bắc
    c.fillStyle = '#e6d6b6'; c.fillRect(0, 414, WW, 170);
    for (let i = 0; i < 1400; i++) { c.fillStyle = r() < .5 ? 'rgba(170,140,100,.22)' : 'rgba(255,255,255,.28)'; c.fillRect(r() * WW, 420 + r() * 160, 2, 2); }
    // phố lát đá
    c.fillStyle = '#d6cdbb'; c.fillRect(0, 584, WW, 150);
    for (let yy = 586; yy < 734; yy += 37) for (let xx = (Math.floor(yy / 37) % 2) * 45; xx < WW; xx += 90) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.25)' : 'rgba(120,100,80,.12)'; rr(c, xx + 2, yy + 2, 86, 33, 4); c.fill(); }
    c.fillStyle = '#b8ad98'; c.fillRect(0, 582, WW, 4); c.fillRect(0, 732, WW, 6);
    // cỏ phía nam
    const gg = c.createLinearGradient(0, 738, 0, WH); gg.addColorStop(0, '#b0d585'); gg.addColorStop(1, '#93c16a');
    c.fillStyle = gg; c.fillRect(0, 738, WW, WH - 738);
    for (let i = 0; i < 240; i++) { circ(c, r() * WW, 760 + r() * 440, 16 + r() * 34); c.fillStyle = r() < .5 ? 'rgba(200,230,150,.22)' : 'rgba(120,170,80,.18)'; c.fill(); }
    c.strokeStyle = 'rgba(80,130,60,.4)'; c.lineWidth = 1.2;
    for (let i = 0; i < 1300; i++) { const x = r() * WW, y = 760 + r() * 440; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.moveTo(x + 2, y); c.lineTo(x + 3, y - 5); c.stroke(); }
    // lối đất
    const lane = (pts, w) => { c.strokeStyle = '#dcc8a0'; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = w * .5; c.stroke(); };
    lane([[420, 736], [410, 900], [400, 1010], [300, 1060]], 60);
    lane([[1250, 736], [1250, 880]], 60);
    lane([[1840, 736], [1820, 900], [1790, 1060], [1770, 1170]], 56);
    lane([[400, 1010], [700, 1020], [1100, 1070], [1450, 1080], [1790, 1080]], 50);
    // ruộng hoa cải quanh Cheomseongdae
    c.fillStyle = '#d9c24a'; ell(c, 900, 1010, 205, 92); c.fill();
    for (let i = 0; i < 900; i++) { const a = r() * TAU, d = Math.sqrt(r()), x = 900 + Math.cos(a) * 200 * d, y = 1010 + Math.sin(a) * 88 * d; c.fillStyle = r() < .3 ? '#7fae4e' : r() < .6 ? '#ffe46b' : '#f2cc2e'; c.fillRect(x, y, 3, 3); }
    c.fillStyle = '#dcc8a0'; ell(c, 940, 966, 52, 20); c.fill();
    // sân lễ hội
    c.fillStyle = '#e3d2b0'; ell(c, 1520, 950, 340, 120); c.fill();
    for (let i = 0; i < 500; i++) { const a = r() * TAU, d = Math.sqrt(r()), x = 1520 + Math.cos(a) * 330 * d, y = 950 + Math.sin(a) * 112 * d; c.fillStyle = r() < .5 ? 'rgba(170,140,100,.22)' : 'rgba(255,255,255,.3)'; c.fillRect(x, y, 2, 2); }
    // hồ Wolji
    c.fillStyle = '#9c968c'; ell(c, GP.x, GP.y, GP.rx + 12, GP.ry + 10); c.fill();
    const wg = c.createLinearGradient(0, GP.y - GP.ry, 0, GP.y + GP.ry); wg.addColorStop(0, '#4f8fa8'); wg.addColorStop(1, '#3a7590');
    c.fillStyle = wg; ell(c, GP.x, GP.y, GP.rx, GP.ry); c.fill();
    c.save(); ell(c, GP.x, GP.y, GP.rx, GP.ry); c.clip();
    c.fillStyle = 'rgba(30,40,60,.25)'; c.beginPath(); c.moveTo(1930, 1018); c.lineTo(2190, 1018); c.lineTo(2160, 1070); c.lineTo(1960, 1070); c.closePath(); c.fill();
    c.fillStyle = 'rgba(184,64,46,.22)'; for (const x of [1956, 2008, 2060, 2112, 2164]) c.fillRect(x - 3, 1018, 6, 40);
    c.restore();
    for (let i = 0; i < 22; i++) { const a = r() * TAU, d = .35 + Math.sqrt(r()) * .55, x = GP.x + Math.cos(a) * GP.rx * d, y = GP.y + Math.sin(a) * GP.ry * d, s = 9 + r() * 9; if (y < 1060 && x > 1940 && x < 2190) continue; c.fillStyle = r() < .5 ? '#4f9a4a' : '#62ad55'; c.beginPath(); c.ellipse(x, y, s, s * .55, 0, .3, TAU); c.lineTo(x, y); c.fill(); }
    for (const [x, y] of [[2230, 1100], [2290, 1080], [1960, 1120], [2120, 1140]]) {
      for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * .45; c.fillStyle = k % 2 ? '#ffb3c6' : '#ff8fb0'; c.beginPath(); c.ellipse(x + Math.cos(a) * 5, y + Math.sin(a) * 5 - 2, 3.4, 7, a + Math.PI / 2, 0, TAU); c.fill(); }
      c.fillStyle = '#ffd24a'; circ(c, x, y - 2, 2.6); c.fill();
    }
    // mũi tên về Seoul
    c.fillStyle = 'rgba(120,100,80,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
    for (const ob of objs) if (ob.kind === 'tree' && ob.o.k === 'persimmon') for (let i = 0; i < 10; i++) { ell(c, ob.x + (r() - .5) * 70, ob.y + (r() - .5) * 28, 2.6, 1.8); c.fillStyle = r() < .5 ? '#e07b39' : '#f2a65a'; c.fill(); }
  }

  function groundSuncheon(c, r) {
    // trời hoàng hôn, núi xa, vịnh nước có những đảo lau tròn
    const sky = c.createLinearGradient(0, 0, 0, 320); sky.addColorStop(0, '#8fb4e0'); sky.addColorStop(.6, '#f7c9a0'); sky.addColorStop(1, '#ffdca8');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 330);
    const sun = c.createRadialGradient(1700, 262, 6, 1700, 262, 190); sun.addColorStop(0, 'rgba(255,244,200,1)'); sun.addColorStop(.12, 'rgba(255,214,140,.9)'); sun.addColorStop(1, 'rgba(255,200,140,0)');
    c.fillStyle = sun; c.fillRect(1500, 70, 400, 260);
    const ridge = (base, amp, col, seed) => { const r2 = rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(0, 330); for (let x = 0; x <= WW; x += 40) c.lineTo(x, base - Math.abs(Math.sin(x / 420 + seed)) * amp - r2() * 6); c.lineTo(WW, 330); c.closePath(); c.fill(); };
    ridge(268, 76, '#c1aec6', 3); ridge(296, 40, '#a898b2', 8);
    const bay = c.createLinearGradient(0, 300, 0, 384); bay.addColorStop(0, '#f0c08e'); bay.addColorStop(1, '#93a9ba');
    c.fillStyle = bay; c.fillRect(0, 300, WW, 84);
    const glow = c.createLinearGradient(1600, 0, 1800, 0); glow.addColorStop(0, 'rgba(255,236,180,0)'); glow.addColorStop(.5, 'rgba(255,236,180,.65)'); glow.addColorStop(1, 'rgba(255,236,180,0)');
    c.fillStyle = glow; c.fillRect(1600, 300, 200, 84);
    for (let i = 0; i < 30; i++) { const x = r() * WW, y = 318 + r() * 56, w = 22 + r() * 60; c.fillStyle = '#8a7a4a'; ell(c, x, y + 2, w, w * .2); c.fill(); c.fillStyle = '#b8a05e'; ell(c, x, y, w * .9, w * .16); c.fill(); c.fillStyle = 'rgba(255,235,180,.35)'; ell(c, x - w * .2, y - 2, w * .4, w * .06); c.fill(); }
    c.fillStyle = '#c9ad6a'; c.fillRect(0, 380, WW, 36);
    for (let i = 0; i < 1400; i++) { const x = r() * WW, y = 384 + r() * 30; c.strokeStyle = r() < .5 ? '#b39a5a' : '#e3cf9c'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y + 5); c.lineTo(x + 1.5, y - 6); c.stroke(); }
    // bãi cỏ phía bắc
    c.fillStyle = '#d3dcaa'; c.fillRect(0, 414, WW, 170);
    for (let i = 0; i < 1300; i++) { c.fillStyle = r() < .5 ? 'rgba(140,160,80,.22)' : 'rgba(255,255,255,.3)'; c.fillRect(r() * WW, 420 + r() * 160, 2, 2); }
    for (let i = 0; i < 160; i++) { const x = r() * WW, y = 430 + r() * 150; ell(c, x, y, 2.4, 1.6); c.fillStyle = r() < .5 ? '#f2c94c' : '#e2a23a'; c.fill(); }
    // đường đất đỏ
    c.fillStyle = '#d9c3a0'; c.fillRect(0, 584, WW, 150);
    for (let i = 0; i < 1600; i++) { c.fillStyle = r() < .5 ? 'rgba(150,110,70,.22)' : 'rgba(255,255,255,.28)'; ell(c, r() * WW, 588 + r() * 142, 1.6 + r() * 1.6, 1.2); c.fill(); }
    c.fillStyle = '#bfa57e'; c.fillRect(0, 582, WW, 4); c.fillRect(0, 732, WW, 5);
    // cỏ phía nam
    const gg = c.createLinearGradient(0, 737, 0, WH); gg.addColorStop(0, '#c6d68f'); gg.addColorStop(1, '#a9c477');
    c.fillStyle = gg; c.fillRect(0, 737, WW, WH - 737);
    c.strokeStyle = 'rgba(100,130,60,.4)'; c.lineWidth = 1.2;
    for (let i = 0; i < 900; i++) { const x = r() * 1560, y = 760 + r() * 440; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.moveTo(x + 2, y); c.lineTo(x + 3, y - 5); c.stroke(); }
    // ruộng lúa: lúa chín vàng, ô góc tây nam đã gặt
    PDY.forEach(([x0, y0, w, h], i) => {
      c.fillStyle = '#7f9a48'; c.fillRect(x0 - 5, y0 - 5, w + 10, h + 10);
      c.fillStyle = i === 3 ? '#c9b06a' : '#d8b648'; c.fillRect(x0, y0, w, h);
      if (i === 3) { c.fillStyle = '#a8904a'; for (let yy = y0 + 8; yy < y0 + h; yy += 12) for (let xx = x0 + 6 + (yy % 24 ? 6 : 0); xx < x0 + w - 4; xx += 12) c.fillRect(xx, yy, 2, 4); return; }
      for (let yy = y0 + 10; yy < y0 + h; yy += 12) for (let xx = x0 + 6 + (yy % 24 ? 6 : 0); xx < x0 + w - 4; xx += 12) {
        c.strokeStyle = '#a3874a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx - 2, yy - 8); c.moveTo(xx, yy); c.lineTo(xx + 3, yy - 8); c.stroke();
        c.fillStyle = r() < .5 ? '#f2c94c' : '#e2b13a'; ell(c, xx + 3, yy - 8, 2.4, 3); c.fill(); ell(c, xx - 2, yy - 9, 2, 2.6); c.fill();
      }
    });
    // lối đất
    const lane = (pts, w) => { c.strokeStyle = '#d9c3a0'; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = w * .5; c.stroke(); };
    lane([[315, 736], [315, 985], [610, 985], [610, 1170]], 34);
    lane([[930, 736], [930, 900], [960, 1000]], 44);
    // bãi bùn và lạch nước
    c.fillStyle = '#b8a68e'; ell(c, MF.x, MF.y, MF.rx + 16, MF.ry + 12); c.fill();
    const mg = c.createLinearGradient(0, MF.y - MF.ry, 0, MF.y + MF.ry); mg.addColorStop(0, '#8f7a66'); mg.addColorStop(1, '#76624f');
    c.fillStyle = mg; ell(c, MF.x, MF.y, MF.rx, MF.ry); c.fill();
    c.save(); ell(c, MF.x, MF.y, MF.rx, MF.ry); c.clip();
    c.strokeStyle = '#7fa3b8'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(1460, 990); c.bezierCurveTo(1300, 1010, 1320, 1090, 1160, 1080); c.bezierCurveTo(1040, 1072, 1010, 1130, 940, 1150); c.stroke();
    c.strokeStyle = 'rgba(255,240,210,.4)'; c.lineWidth = 6; c.stroke();
    for (let i = 0; i < 60; i++) { const x = MF.x + (r() - .5) * MF.rx * 2, y = MF.y + (r() - .5) * MF.ry * 2; c.fillStyle = 'rgba(255,255,255,.14)'; ell(c, x, y, 8 + r() * 16, 2 + r() * 2); c.fill(); }
    for (let i = 0; i < 120; i++) { const x = MF.x + (r() - .5) * MF.rx * 2, y = MF.y + (r() - .5) * MF.ry * 2; c.fillStyle = '#4f3f32'; ell(c, x, y, 2.4, 1.3); c.fill(); }
    c.restore();
    // ruộng lau sậy
    c.fillStyle = '#c9ad6a'; c.beginPath(); c.moveTo(RF.x0 + 30, RF.y0); c.lineTo(WW, RF.y0); c.lineTo(WW, WH); c.lineTo(RF.x0 - 10, WH); c.quadraticCurveTo(RF.x0 - 30, RF.y0 + 200, RF.x0 + 30, RF.y0); c.closePath(); c.fill();
    for (let i = 0; i < 5200; i++) {
      const x = RF.x0 - 10 + r() * (WW - RF.x0 + 10), y = RF.y0 + r() * (WH - RF.y0), h = 8 + r() * 10;
      c.strokeStyle = r() < .5 ? '#a3874a' : '#d8c08a'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 2, y - h); c.stroke();
      if (r() < .35) { c.fillStyle = r() < .5 ? '#efe1b8' : '#e0cc94'; ell(c, x + 2.4, y - h - 2, 1.6, 3); c.fill(); }
    }
    // đường gỗ và sàn chòi xem chim
    const plank = (pts) => { c.lineCap = 'butt'; c.lineJoin = 'round'; c.strokeStyle = '#7a5a3e'; c.lineWidth = 48; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.strokeStyle = '#c49a6a'; c.lineWidth = 40; c.stroke(); };
    plank(BWK);
    c.fillStyle = '#7a5a3e'; c.fillRect(HIDE.x0 - 4, HIDE.y0 - 4, HIDE.x1 - HIDE.x0 + 8, HIDE.y1 - HIDE.y0 + 8); c.fillStyle = '#c49a6a'; c.fillRect(HIDE.x0, HIDE.y0, HIDE.x1 - HIDE.x0, HIDE.y1 - HIDE.y0);
    c.strokeStyle = 'rgba(90,60,40,.35)'; c.lineWidth = 1.2;
    for (let i = 0; i < BWK.length - 1; i++) {
      const [x0, y0] = BWK[i], [x1, y1] = BWK[i + 1], L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
      for (let d = 0; d < L; d += 9) { const x = x0 + ux * d, y = y0 + uy * d; c.beginPath(); c.moveTo(x - uy * 20, y + ux * 20); c.lineTo(x + uy * 20, y - ux * 20); c.stroke(); }
      for (let d = 0; d < L; d += 34) for (const s of [-1, 1]) { const x = x0 + ux * d - uy * 22 * s, y = y0 + uy * d + ux * 22 * s; c.fillStyle = '#5a4030'; c.fillRect(x - 2, y - 7, 4, 8); }
    }
    for (let x = HIDE.x0 + 6; x < HIDE.x1; x += 9) { c.beginPath(); c.moveTo(x, HIDE.y0); c.lineTo(x, HIDE.y1); c.stroke(); }
    // mũi tên về Gyeongju và đi Incheon
    c.fillStyle = 'rgba(120,90,60,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Thành phố sân bay Incheon: trời xanh, nhà kính cao tầng Songdo và cầu Incheon trên biển; đại lộ lát gạch; công viên có kênh nước biển; sân bay rào lưới có đường băng
  function groundIncheon(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 320); sky.addColorStop(0, '#7fb6e8'); sky.addColorStop(1, '#d4ebf8');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 330);
    for (let i = 0; i < 9; i++) { const x = r() * WW, y = 40 + r() * 140, w = 50 + r() * 70; c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, x, y, w, w * .22); c.fill(); ell(c, x + w * .3, y - w * .12, w * .5, w * .2); c.fill(); }
    // biển và cầu Incheon phía đông
    const sea = c.createLinearGradient(0, 290, 0, 412); sea.addColorStop(0, '#6aa8d0'); sea.addColorStop(1, '#4f8fb8');
    c.fillStyle = sea; c.fillRect(1300, 290, WW - 1300, 122);
    c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 70; i++) c.fillRect(1300 + r() * 1100, 300 + r() * 108, 10 + r() * 16, 1.6);
    c.fillStyle = '#c9ced6'; c.fillRect(1300, 330, WW - 1300, 6); c.fillStyle = '#9aa7b5'; c.fillRect(1300, 336, WW - 1300, 3);
    for (const px of [1720, 2140]) {
      c.fillStyle = '#e8eef3'; c.beginPath(); c.moveTo(px - 26, 336); c.lineTo(px - 4, 200); c.lineTo(px + 4, 200); c.lineTo(px + 26, 336); c.lineTo(px + 16, 336); c.lineTo(px, 240); c.lineTo(px - 16, 336); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(240,244,248,.9)'; c.lineWidth = 1; for (let k = 1; k <= 9; k++) { c.beginPath(); c.moveTo(px, 206 + k * 3); c.lineTo(px - k * 22, 332); c.moveTo(px, 206 + k * 3); c.lineTo(px + k * 22, 332); c.stroke(); }
    }
    // nhà kính cao tầng Songdo phía tây
    const tw = [[40, 170, 70], [120, 230, 56], [190, 150, 80], [290, 260, 60], [370, 190, 74], [470, 300, 64], [560, 210, 70], [660, 340, 48], [730, 240, 66], [820, 180, 80], [920, 280, 58], [1000, 200, 72], [1090, 240, 62], [1170, 160, 80], [1260, 120, 60]];
    for (const [x, h, w] of tw) {
      const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#a9c8e0'); g.addColorStop(1, '#7fa3c2');
      c.fillStyle = g; c.fillRect(x, 412 - h, w, h);
      c.fillStyle = 'rgba(255,255,255,.25)'; for (let yy = 420 - h; yy < 410; yy += 12) c.fillRect(x + 3, yy, w - 6, 2);
      c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + 4, 412 - h, 6, h);
      if (h > 320) { c.fillStyle = '#9aa7b5'; c.fillRect(x + w / 2 - 1.5, 412 - h - 40, 3, 40); }
    }
    // quảng trường phía bắc lát đá
    c.fillStyle = '#e6e2da'; c.fillRect(0, 410, WW, 176);
    c.strokeStyle = 'rgba(150,140,130,.25)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 40) { c.beginPath(); c.moveTo(x, 410); c.lineTo(x, 586); c.stroke(); } for (let y = 430; y < 586; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    // đại lộ lát gạch
    c.fillStyle = '#d7c2b0'; c.fillRect(0, 584, WW, 152);
    for (let i = 0; i < 1500; i++) { c.fillStyle = r() < .5 ? 'rgba(140,100,80,.16)' : 'rgba(255,255,255,.24)'; c.fillRect(r() * WW, 588 + r() * 144, 6, 3); }
    c.fillStyle = '#b9a291'; c.fillRect(0, 582, WW, 4); c.fillRect(0, 732, WW, 5);
    // công viên Songdo
    const gg = c.createLinearGradient(0, 737, 0, WH); gg.addColorStop(0, '#a9d28a'); gg.addColorStop(1, '#8fc274');
    c.fillStyle = gg; c.fillRect(0, 737, AF.x0, WH - 737);
    c.strokeStyle = 'rgba(70,120,50,.35)'; c.lineWidth = 1.2; for (let i = 0; i < 900; i++) { const x = r() * AF.x0, y = 744 + r() * 430; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.moveTo(x + 2, y); c.lineTo(x + 3, y - 5); c.stroke(); }
    // lối đi trong công viên
    c.fillStyle = '#e6dccb'; c.fillRect(510, 737, 40, 440); c.fillRect(1050, 737, 40, 440); c.fillRect(0, 1064, AF.x0, 32); c.fillStyle = 'rgba(150,130,100,.25)'; for (const x of [510, 548, 1050, 1088]) c.fillRect(x, 737, 2, 440); c.fillRect(0, 1064, AF.x0, 2); c.fillRect(0, 1094, AF.x0, 2);
    // bãi đỗ xe buýt
    c.fillStyle = '#8a8f96'; c.fillRect(1240, 737, 220, 64); c.strokeStyle = '#f4f6f8'; c.lineWidth = 2; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(1240, 798); c.lineTo(1460, 798); c.stroke(); c.setLineDash([]);
    // kênh nước biển uốn lượn
    const top = [], bot = []; for (let x = 0; x <= CAN.x1; x += 10) { top.push([x, CY(x) - CAN.hw]); bot.push([x, CY(x) + CAN.hw]); }
    c.fillStyle = '#b8a890'; c.beginPath(); top.forEach(([x, y], i) => i ? c.lineTo(x, y - 6) : c.moveTo(x, y - 6)); c.arc(CAN.x1, CY(CAN.x1), CAN.hw + 6, -Math.PI / 2, Math.PI / 2); for (let i = bot.length - 1; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1] + 6); c.closePath(); c.fill();
    const wg = c.createLinearGradient(0, 860, 0, 1000); wg.addColorStop(0, '#5ab0d8'); wg.addColorStop(1, '#3f8ebd');
    c.fillStyle = wg; c.beginPath(); top.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.arc(CAN.x1, CY(CAN.x1), CAN.hw, -Math.PI / 2, Math.PI / 2); for (let i = bot.length - 1; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1]); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 160; i++) { const x = r() * CAN.x1, y = CY(x) + (r() - .5) * CAN.hw * 1.4; c.fillRect(x, y, 8 + r() * 10, 1.4); }
    // cầu đi bộ qua kênh
    for (const [b0, b1] of BRG) { const y0 = Math.min(CY(b0), CY(b1)) - CAN.hw - 12, y1 = Math.max(CY(b0), CY(b1)) + CAN.hw + 12; c.fillStyle = '#c9a77a'; c.fillRect(b0, y0, b1 - b0, y1 - y0); c.strokeStyle = '#a8784e'; c.lineWidth = 1; for (let y = y0 + 6; y < y1; y += 8) { c.beginPath(); c.moveTo(b0, y); c.lineTo(b1, y); c.stroke(); } c.fillStyle = '#7a5a3e'; c.fillRect(b0 - 3, y0, 4, y1 - y0); c.fillRect(b1 - 1, y0, 4, y1 - y0); }
    // bến taxi nước
    c.fillStyle = '#a8784e'; c.fillRect(1218, CY(1250) - CAN.hw - 6, 64, 22);
    // sân bay: cỏ, sân đỗ, đường băng, rào lưới
    c.fillStyle = '#b7cf8a'; c.fillRect(AF.x0, 737, WW - AF.x0, WH - 737);
    c.fillStyle = '#c9ccd0'; c.fillRect(AF.x0, 820, WW - AF.x0, 96);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.beginPath(); c.moveTo(AF.x0, 906); c.lineTo(WW, 906); c.stroke();
    c.fillStyle = '#5d6266'; c.fillRect(AF.x0, 926, WW - AF.x0, 96);
    c.fillStyle = '#f4f6f8'; for (let x = AF.x0 + 140; x < WW; x += 70) c.fillRect(x, 972, 40, 4); for (let k = 0; k < 8; k++) c.fillRect(AF.x0 + 30, 934 + k * 11, 70, 5);
    c.fillStyle = '#f4f6f8'; c.font = `bold 30px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.save(); c.translate(AF.x0 + 125, 974); c.rotate(-Math.PI / 2); c.fillText('33', 0, 0); c.restore();
    c.strokeStyle = 'rgba(90,100,110,.55)'; c.lineWidth = 1;
    for (let x = AF.x0; x < WW; x += 8) { c.beginPath(); c.moveTo(x, AF.y0 - 30); c.lineTo(x + 8, AF.y0); c.moveTo(x + 8, AF.y0 - 30); c.lineTo(x, AF.y0); c.stroke(); }
    for (let y = AF.y0 - 30; y < WH; y += 8) { c.beginPath(); c.moveTo(AF.x0 - 4, y); c.lineTo(AF.x0 + 4, y + 8); c.moveTo(AF.x0 + 4, y); c.lineTo(AF.x0 - 4, y + 8); c.stroke(); }
    c.fillStyle = '#5d6b7a'; for (let x = AF.x0; x <= WW; x += 40) c.fillRect(x - 1.5, AF.y0 - 34, 3, 36); for (let y = AF.y0; y < WH; y += 40) c.fillRect(AF.x0 - 1.5, y - 34, 3, 36);
    c.fillRect(AF.x0, AF.y0 - 34, WW - AF.x0, 2);
    // mũi tên về Suncheon và đi Sangam
    c.fillStyle = 'rgba(120,90,70,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Phố truyền thông Sangam: trời xanh, nhà kính cao tầng và sân vận động World Cup ở xa; quảng trường lát đá có dải đèn; đường chính lát gạch; Công viên Bầu Trời cỏ lau vàng bạc ở phía nam
  function groundSangam(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 330); sky.addColorStop(0, '#86b9e6'); sky.addColorStop(1, '#dcecf8');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 340);
    for (let i = 0; i < 8; i++) { const x = r() * WW, y = 40 + r() * 130, w = 50 + r() * 70; c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, x, y, w, w * .22); c.fill(); ell(c, x + w * .3, y - w * .12, w * .5, w * .2); c.fill(); }
    // nhà kính cao tầng phía xa
    for (let x = -20; x < 1900; x += 70 + r() * 50) {
      const w = 50 + r() * 60, h = 120 + r() * 170, y = 420 - h;
      const g = c.createLinearGradient(x, y, x + w, y); g.addColorStop(0, '#8fb3cf'); g.addColorStop(1, '#b9d6ea');
      c.fillStyle = g; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,255,255,.35)'; for (let yy = y + 8; yy < 420; yy += 12) c.fillRect(x + 4, yy, w - 8, 2);
      if (r() < .4) { c.fillStyle = '#6f8fa8'; c.fillRect(x + w / 2 - 1, y - 18, 2, 18); c.fillStyle = '#e5484d'; circ(c, x + w / 2, y - 19, 2); c.fill(); }
    }
    // sân vận động World Cup: mái trắng như cánh diều, các cột buồm
    { const cx = 2140, cy = 400;
      c.fillStyle = '#c9ced6'; ell(c, cx, cy, 230, 46); c.fill(); c.fillStyle = '#9aa7b5'; c.fillRect(cx - 230, cy, 460, 26); ell(c, cx, cy + 26, 230, 20); c.fill();
      c.fillStyle = 'rgba(244,246,248,.95)'; ell(c, cx, cy - 6, 214, 36); c.fill(); c.fillStyle = '#7fb36a'; ell(c, cx, cy - 4, 120, 18); c.fill();
      c.strokeStyle = '#e8eef3'; c.lineWidth = 3; for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, x = cx + Math.cos(a) * 222, y = cy - 6 + Math.sin(a) * 40; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 10, y - 46); c.stroke(); }
      c.strokeStyle = 'rgba(200,210,220,.9)'; c.lineWidth = 1; for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, x = cx + Math.cos(a) * 222, y = cy - 6 + Math.sin(a) * 40; c.beginPath(); c.moveTo(x + Math.cos(a) * 10, y - 46); c.lineTo(cx + Math.cos(a) * 120, cy - 8 + Math.sin(a) * 18); c.stroke(); } }
    // nền sau dãy nhà
    c.fillStyle = '#c9c6c0'; c.fillRect(0, 420, WW, 80);
    // quảng trường lát đá
    c.fillStyle = '#e2ddd5'; c.fillRect(0, 490, WW, PARK_Y - 490);
    c.strokeStyle = 'rgba(150,140,130,.25)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 60) { c.beginPath(); c.moveTo(x, 490); c.lineTo(x, PARK_Y); c.stroke(); } for (let y = 520; y < PARK_Y; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    // đường chính lát gạch đỏ và dải đèn LED dưới chân
    c.fillStyle = '#c98a72'; c.fillRect(0, 606, WW, 80); c.strokeStyle = 'rgba(120,70,50,.25)'; for (let x = 0; x < WW; x += 24) for (let y = 606; y < 686; y += 12) { c.strokeRect(x + ((y / 12) % 2) * 12, y, 24, 12); }
    for (let x = 30; x < WW; x += 90) { c.fillStyle = ['#5ad1ff', '#ff5d8f', '#ffd24a', '#b38cf0'][(x / 90 | 0) % 4]; c.globalAlpha = .55; c.fillRect(x, 600, 40, 4); c.fillRect(x + 30, 688, 40, 4); c.globalAlpha = 1; }
    // bậc gỗ xuống công viên
    c.fillStyle = '#b8845a'; c.fillRect(0, PARK_Y - 14, WW, 22); c.fillStyle = 'rgba(90,60,40,.4)'; for (let y = PARK_Y - 12; y < PARK_Y + 8; y += 6) c.fillRect(0, y, WW, 1.4);
    // Công viên Bầu Trời: cỏ vàng óng, cỏ lau bạc
    const gg = c.createLinearGradient(0, PARK_Y, 0, WH); gg.addColorStop(0, '#c7c88a'); gg.addColorStop(1, '#a9b46e');
    c.fillStyle = gg; c.fillRect(0, PARK_Y + 8, WW, WH - PARK_Y);
    for (let i = 0; i < 1500; i++) { const x = r() * WW, y = PARK_Y + 14 + r() * (WH - PARK_Y - 14), h = 6 + r() * 8; c.strokeStyle = r() < .5 ? 'rgba(130,130,70,.45)' : 'rgba(240,236,220,.55)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 4, y - h); c.stroke(); }
    for (let i = 0; i < 260; i++) { const x = r() * WW, y = PARK_Y + 20 + r() * (WH - PARK_Y - 24); c.strokeStyle = 'rgba(90,120,60,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + 8); c.lineTo(x, y); c.stroke(); c.fillStyle = ['#ff9ac1', '#ffffff', '#ff5d8f', '#f7c6dc'][i % 4]; for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; ell(c, x + Math.cos(a) * 2.6, y + Math.sin(a) * 2.6, 2, 1.4); c.fill(); } c.fillStyle = '#ffd24a'; circ(c, x, y, 1.2); c.fill(); }
    // lối đi đất trong công viên
    c.fillStyle = '#d9c7a2'; c.fillRect(680, PARK_Y + 8, 40, WH - PARK_Y); c.fillRect(0, 1040, WW, 34);
    c.fillStyle = 'rgba(150,120,80,.3)'; c.fillRect(680, PARK_Y + 8, 2, WH); c.fillRect(718, PARK_Y + 8, 2, WH); c.fillRect(0, 1040, WW, 2); c.fillRect(0, 1072, WW, 2);
    // mũi tên về Incheon và đi Daejeon
    c.fillStyle = 'rgba(120,80,60,.45)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Thành phố khoa học Daejeon: trời xanh, đồi xa và đường ray tàu đệm từ trên cao; quảng trường Expo lát đá; công viên ven sông; sông Gapcheon có cầu Expo
  function groundDaejeon(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 330); sky.addColorStop(0, '#7fb2e6'); sky.addColorStop(1, '#d8ecfa');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 340);
    for (let i = 0; i < 8; i++) { const x = r() * WW, y = 40 + r() * 130, w = 50 + r() * 70; c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, x, y, w, w * .22); c.fill(); ell(c, x + w * .3, y - w * .12, w * .5, w * .2); c.fill(); }
    // đồi Gyejoksan xanh ở xa và nhà cao tầng
    c.fillStyle = '#8fb88a'; c.beginPath(); c.moveTo(0, 360); for (let x = 0; x <= WW; x += 40) c.lineTo(x, 300 - Math.sin(x / 260) * 40 - Math.sin(x / 90) * 8); c.lineTo(WW, 420); c.lineTo(0, 420); c.closePath(); c.fill();
    for (let x = 1100; x < WW; x += 60 + r() * 50) { const w = 40 + r() * 40, h = 60 + r() * 110, y = 420 - h; c.fillStyle = r() < .5 ? '#b9cfe0' : '#d6e2ec'; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,255,255,.4)'; for (let yy = y + 8; yy < 420; yy += 12) c.fillRect(x + 4, yy, w - 8, 2); }
    // đường ray tàu đệm từ trên cao
    c.fillStyle = '#c9ced6'; c.fillRect(0, MAG_Y, WW, 8); c.fillStyle = '#9aa7b5'; c.fillRect(0, MAG_Y + 8, WW, 3); for (let x = 60; x < WW; x += 160) { c.fillStyle = '#b5bec9'; c.fillRect(x - 5, MAG_Y + 11, 10, 420 - MAG_Y - 11); }
    // nền sau dãy nhà
    c.fillStyle = '#c9c6c0'; c.fillRect(0, 420, WW, 80);
    // quảng trường Expo lát đá sáng, hoa văn tròn
    c.fillStyle = '#e6e1d8'; c.fillRect(0, 490, WW, RIVP - 490);
    c.strokeStyle = 'rgba(150,140,130,.22)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 50) { c.beginPath(); c.moveTo(x, 490); c.lineTo(x, RIVP); c.stroke(); } for (let y = 520; y < RIVP; y += 50) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(63,142,224,.25)'; c.lineWidth = 6; for (const rr2 of [60, 100, 140]) { c.beginPath(); c.ellipse(1500, 836, rr2 * 1.6, rr2 * .42, 0, 0, TAU); c.stroke(); }
    // đường chính xám xanh có vạch
    c.fillStyle = '#b9c2cc'; c.fillRect(0, 606, WW, 72); c.fillStyle = 'rgba(255,255,255,.7)'; for (let x = 10; x < WW; x += 60) c.fillRect(x, 640, 30, 3);
    c.fillStyle = '#9aa7b5'; c.fillRect(0, 602, WW, 4); c.fillRect(0, 678, WW, 4);
    // bậc xuống công viên ven sông
    c.fillStyle = '#b8845a'; c.fillRect(0, RIVP - 12, WW, 18); c.fillStyle = 'rgba(90,60,40,.4)'; for (let y = RIVP - 10; y < RIVP + 6; y += 6) c.fillRect(0, y, WW, 1.4);
    // công viên cỏ
    const gg = c.createLinearGradient(0, RIVP, 0, RY0); gg.addColorStop(0, '#a9d28a'); gg.addColorStop(1, '#94c474');
    c.fillStyle = gg; c.fillRect(0, RIVP + 6, WW, RY0 - RIVP);
    c.strokeStyle = 'rgba(70,120,50,.35)'; c.lineWidth = 1.2; for (let i = 0; i < 700; i++) { const x = r() * WW, y = RIVP + 14 + r() * (RY0 - RIVP - 24); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.5, y - 4); c.moveTo(x + 2, y); c.lineTo(x + 3, y - 5); c.stroke(); }
    for (let i = 0; i < 160; i++) { const x = r() * WW, y = RIVP + 20 + r() * (RY0 - RIVP - 40); c.fillStyle = ['#ffd24a', '#ffffff', '#ff9ac1'][i % 3]; circ(c, x, y, 2); c.fill(); }
    // lối đi bộ ven sông
    c.fillStyle = '#e6dccb'; c.fillRect(0, RY0 - 46, WW, 30); c.fillStyle = 'rgba(150,130,100,.25)'; c.fillRect(0, RY0 - 46, WW, 2); c.fillRect(0, RY0 - 18, WW, 2);
    c.fillStyle = '#d9483b'; c.fillRect(0, RY0 - 30, WW, 1.4);
    // bờ đá và sông Gapcheon
    c.fillStyle = '#b8a890'; c.fillRect(0, RY0 - 8, WW, 10);
    const wg = c.createLinearGradient(0, RY0, 0, WH); wg.addColorStop(0, '#5ab0d8'); wg.addColorStop(1, '#3a86b4');
    c.fillStyle = wg; c.fillRect(0, RY0, WW, WH - RY0);
    c.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 180; i++) c.fillRect(r() * WW, RY0 + 6 + r() * (WH - RY0 - 8), 8 + r() * 14, 1.5);
    // cầu Expo: mặt cầu gỗ, lan can, hai trụ tháp đôi với dây văng
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(EXB.x0 + 6, RY0, EXB.x1 - EXB.x0, WH - RY0);
    c.fillStyle = '#d9c7a2'; c.fillRect(EXB.x0, RY0 - 10, EXB.x1 - EXB.x0, WH - RY0 + 10);
    c.strokeStyle = 'rgba(140,110,70,.4)'; c.lineWidth = 1; for (let y = RY0; y < WH; y += 10) { c.beginPath(); c.moveTo(EXB.x0, y); c.lineTo(EXB.x1, y); c.stroke(); }
    c.fillStyle = '#e8eef3'; c.fillRect(EXB.x0 - 4, RY0 - 10, 6, WH - RY0 + 10); c.fillRect(EXB.x1 - 2, RY0 - 10, 6, WH - RY0 + 10);
    // mũi tên về Sangam và đi Busan
    c.fillStyle = 'rgba(90,100,120,.5)';
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
  }

  // Làng văn hoá Gamcheon: trời xanh, sườn đồi xa phủ kín nhà nhỏ nhiều màu; quảng trường lát xi măng ấm có vẽ cá chỉ đường; bậc thang sơn cầu vồng; hẻm dưới lát gạch; lan can xanh nhìn xuống mái nhà và cảng Gamcheon
  function groundGamcheon(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 330); sky.addColorStop(0, '#8cc4ec'); sky.addColorStop(1, '#e6f2fa');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 340);
    for (let i = 0; i < 7; i++) { const x = r() * WW, y = 30 + r() * 110, w = 50 + r() * 70; c.fillStyle = 'rgba(255,255,255,.85)'; ell(c, x, y, w, w * .22); c.fill(); ell(c, x + w * .3, y - w * .12, w * .5, w * .2); c.fill(); }
    // sườn đồi đối diện phủ kín nhà nhỏ nhiều màu
    const hill = x => 200 + Math.sin(x / 300) * 34 + Math.sin(x / 110) * 10;
    c.fillStyle = '#9cbf8a'; c.beginPath(); c.moveTo(0, 420); for (let x = 0; x <= WW; x += 30) c.lineTo(x, hill(x)); c.lineTo(WW, 420); c.closePath(); c.fill();
    const hc = ['#ff9ac1', '#ffd24a', '#8fd3c7', '#9fd0ea', '#c9b3ff', '#ff9f43', '#f3e2c4', '#ffffff', '#7bc47f', '#ff7a8a'];
    for (let y = 196; y < 420; y += 13) for (let x = r() * 10; x < WW; x += 13 + r() * 9) {
      if (y < hill(x) + 6) continue;
      const w = 9 + r() * 6, h = 7 + r() * 4; c.fillStyle = hc[(r() * hc.length) | 0]; c.fillRect(x, y, w, h);
      c.fillStyle = r() < .4 ? '#3f8ee0' : 'rgba(0,0,0,.12)'; c.fillRect(x, y - 1.6, w, 1.8);
      if (r() < .5) { c.fillStyle = 'rgba(40,50,70,.45)'; c.fillRect(x + 2, y + 3, 2.4, 2.4); }
    }
    // nền sau dãy nhà
    c.fillStyle = '#d9cfc0'; c.fillRect(0, 420, WW, 80);
    // quảng trường lát xi măng ấm
    c.fillStyle = '#efe6d6'; c.fillRect(0, 490, WW, GCST - 490);
    c.strokeStyle = 'rgba(150,130,110,.18)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 60) { c.beginPath(); c.moveTo(x, 490); c.lineTo(x, GCST); c.stroke(); } for (let y = 520; y < GCST; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    // đường làng có vạch vàng
    c.fillStyle = '#c9c3b8'; c.fillRect(0, 606, WW, 72); c.fillStyle = '#ffd24a'; c.fillRect(0, 639, WW, 2); c.fillRect(0, 643, WW, 2);
    c.fillStyle = '#b5ad9f'; c.fillRect(0, 602, WW, 4); c.fillRect(0, 678, WW, 4);
    // cá vẽ trên nền chỉ đường
    for (let x = 220; x < WW; x += 260) { c.save(); c.globalAlpha = .55; gcFish(c, x, 720 + ((x / 260) % 2) * 120, 1.3, ['#3f8ee0', '#ff7a8a', '#2bb35a'][(x / 260 | 0) % 3]); c.restore(); }
    // bậc thang sơn cầu vồng xuống hẻm dưới
    const rb = ['#ff7a8a', '#ff9f43', '#ffd24a', '#7bc47f', '#5ab0d8', '#c9b3ff'];
    for (let x = 0, k = 0; x < WW; x += 48, k++) { c.fillStyle = rb[k % 6]; c.fillRect(x, GCST - 12, 48, 18); }
    c.fillStyle = 'rgba(60,40,30,.25)'; for (let y = GCST - 10; y < GCST + 6; y += 6) c.fillRect(0, y, WW, 1.4);
    // hẻm dưới lát gạch
    c.fillStyle = '#e8dcc6'; c.fillRect(0, GCST + 6, WW, GCR0 - GCST);
    c.strokeStyle = 'rgba(170,140,110,.25)'; c.lineWidth = 1; for (let y = GCST + 18, row = 0; y < GCR0; y += 14, row++) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); for (let x = (row % 2) * 18; x < WW; x += 36) { c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x, y); c.stroke(); } }
    // lan can xanh
    c.fillStyle = '#3f8ee0'; c.fillRect(0, GCR0 - 20, WW, 4); c.fillRect(0, GCR0 - 8, WW, 3); for (let x = 10; x < WW; x += 30) c.fillRect(x, GCR0 - 20, 3, 18);
    // mái nhà nhìn từ trên xuống, rồi biển và cảng Gamcheon
    c.fillStyle = '#c9b9a0'; c.fillRect(0, GCR0 - 5, WW, WH - GCR0 + 5);
    for (let y = GCR0; y < 1150; y += 22) for (let x = r() * 20 - 20; x < WW; x += 34 + r() * 16) { const w = 26 + r() * 14; c.fillStyle = hc[(r() * hc.length) | 0]; c.fillRect(x, y, w, 16); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x, y + 12, w, 4); if (r() < .4) { c.fillStyle = '#3f8ee0'; rr(c, x + 4, y + 2, 8, 6, 2); c.fill(); } }
    const sg = c.createLinearGradient(0, 1150, 0, WH); sg.addColorStop(0, '#5ab0d8'); sg.addColorStop(1, '#3a86b4');
    c.fillStyle = sg; c.fillRect(0, 1150, WW, WH - 1150);
    c.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 90; i++) c.fillRect(r() * WW, 1156 + r() * 40, 8 + r() * 12, 1.4);
    for (const x of [300, 900, 1500, 2100]) { c.fillStyle = '#e5484d'; c.fillRect(x, 1118, 4, 34); c.fillRect(x - 20, 1118, 50, 4); c.fillRect(x + 26, 1122, 2, 14); c.fillStyle = '#3f8ee0'; c.fillRect(x + 10, 1138, 30, 12); c.fillStyle = '#ffd24a'; c.fillRect(x + 10, 1130, 14, 8); }
    // mũi tên về Daejeon và đi Gwangalli
    c.fillStyle = 'rgba(120,90,70,.45)';
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
  }

  // Bãi biển Gwangalli lúc chạng vạng: trời tím hồng có sao, bóng núi Hwangnyeongsan và nhà cao tầng sáng đèn; quảng trường, đường ven biển, đường dạo lát đá có quầng đèn ấm; bậc đá xuống bãi cát; biển xanh sẫm và cầu Gwangan hai tầng
  function groundGwangalli(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 420); sky.addColorStop(0, '#1f2a5c'); sky.addColorStop(.55, '#6a4f8f'); sky.addColorStop(1, '#f2a47a');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 430);
    for (let i = 0; i < 120; i++) { const y = r() * 200; c.fillStyle = `rgba(255,255,240,${.3 + r() * .6 * (1 - y / 220)})`; c.fillRect(r() * WW, y, 1.6, 1.6); }
    c.fillStyle = 'rgba(255,240,210,.9)'; circ(c, 1900, 90, 14); c.fill(); c.fillStyle = '#2a3266'; circ(c, 1906, 86, 12); c.fill();
    // núi Hwangnyeongsan
    const mt = x => 250 - Math.max(0, 1 - Math.abs(x - 700) / 700) * 120 - Math.sin(x / 90) * 8;
    c.fillStyle = '#4a3f6a'; c.beginPath(); c.moveTo(0, 430); for (let x = 0; x <= WW; x += 20) c.lineTo(x, mt(x)); c.lineTo(WW, 430); c.closePath(); c.fill();
    c.fillStyle = '#e5484d'; c.fillRect(698, 128, 3, 20); c.fillStyle = 'rgba(255,90,90,.8)'; circ(c, 699, 127, 2.4); c.fill();
    // nhà cao tầng sáng đèn
    for (let x = -10; x < WW; x += 34 + r() * 30) {
      const w = 26 + r() * 30, h = 70 + r() * (x > 1500 ? 200 : 120), y = 430 - h;
      c.fillStyle = r() < .5 ? '#3a3558' : '#433d63'; c.fillRect(x, y, w, h);
      if (x > 1500 && r() < .5) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w / 2, y - 22); c.lineTo(x + w, y); c.closePath(); c.fill(); }
      for (let yy = y + 6; yy < 424; yy += 9) for (let xx = x + 4; xx < x + w - 5; xx += 7) if (r() < .45) { c.fillStyle = r() < .8 ? '#ffd88a' : '#9fe0f0'; c.fillRect(xx, yy, 3.4, 4.4); }
      if (r() < .3) { c.fillStyle = '#ff5d5d'; c.fillRect(x + w / 2 - 1, y - 6, 2, 6); }
    }
    // nền sau dãy nhà, quảng trường
    c.fillStyle = '#4a4658'; c.fillRect(0, 420, WW, 80);
    c.fillStyle = '#d6cbbb'; c.fillRect(0, 490, WW, 116);
    c.strokeStyle = 'rgba(120,100,90,.18)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 40) { c.beginPath(); c.moveTo(x, 490); c.lineTo(x, 602); c.stroke(); } for (let y = 520; y < 602; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    // đường ven biển
    c.fillStyle = '#4f5563'; c.fillRect(0, 606, WW, 72); c.fillStyle = '#9aa2b0'; c.fillRect(0, 602, WW, 4); c.fillRect(0, 678, WW, 4);
    c.fillStyle = 'rgba(255,255,255,.8)'; for (let x = 0; x < WW; x += 60) c.fillRect(x, 640, 32, 3);
    c.fillStyle = '#ffd24a'; c.fillRect(0, 612, WW, 2);
    // đường dạo lát đá
    c.fillStyle = '#e0d3bf'; c.fillRect(0, 682, WW, GLWALL - 682);
    c.strokeStyle = 'rgba(150,120,100,.2)'; c.lineWidth = 1; for (let y = 700, row = 0; y < GLWALL; y += 18, row++) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); for (let x = (row % 2) * 24; x < WW; x += 48) { c.beginPath(); c.moveTo(x, y - 18); c.lineTo(x, y); c.stroke(); } }
    c.fillStyle = '#c9b89e'; for (let x = 0; x < WW; x += 240) c.fillRect(x + 60, 690, 120, 4);
    for (const [x, y] of [[620, 700], [1060, 700], [1960, 700], [2140, 720]]) { const g = c.createRadialGradient(x, y + 6, 4, x, y + 6, 70); g.addColorStop(0, 'rgba(255,214,140,.55)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y + 6, 70, 34, 0, 0, TAU); c.fill(); }
    // bậc đá xuống bãi cát
    for (let k = 0; k < 3; k++) { c.fillStyle = ['#c9bfae', '#b8ad9a', '#a89c88'][k]; c.fillRect(0, GLWALL + k * 7, WW, 7); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, GLWALL + k * 7, WW, 1.4); }
    // bãi cát
    const sd = c.createLinearGradient(0, GLWALL + 21, 0, GLSH); sd.addColorStop(0, '#e6cfa3'); sd.addColorStop(1, '#d6b98a');
    c.fillStyle = sd; c.fillRect(0, GLWALL + 21, WW, GLSH - GLWALL - 21);
    for (let i = 0; i < 900; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.3)' : 'rgba(140,100,60,.18)'; c.fillRect(r() * WW, GLWALL + 24 + r() * (GLSH - GLWALL - 30), 2, 2); }
    c.fillStyle = 'rgba(120,90,60,.2)'; for (let i = 0; i < 14; i++) { let x = r() * WW, y = 930 + r() * 100; const dx = (r() - .5) * 6; for (let k = 0; k < 6; k++) { ell(c, x + (k % 2) * 6, y, 2.2, 3.2); c.fill(); x += dx; y += 12; } }
    c.fillStyle = 'rgba(110,90,70,.25)'; c.fillRect(0, GLSH - 20, WW, 20);
    // biển chạng vạng
    const sea = c.createLinearGradient(0, GLSH, 0, WH); sea.addColorStop(0, '#3c6a9a'); sea.addColorStop(1, '#1c3058');
    c.fillStyle = sea; c.fillRect(0, GLSH, WW, WH - GLSH);
    for (let i = 0; i < 160; i++) { const y = GLSH + 12 + r() * (WH - GLSH - 20); c.fillStyle = r() < .5 ? 'rgba(255,170,140,.25)' : 'rgba(255,255,255,.18)'; c.fillRect(r() * WW, y, 10 + r() * 20, 1.4); }
    glBridge(c, WW);
    // mũi tên về Gamcheon và đi Hahoe
    c.fillStyle = 'rgba(255,255,255,.45)';
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
  }

  // Làng Hahoe chiều thu: trời xanh pha vàng, núi xa, đồi lá đỏ vàng, vách đá Buyongdae có thông bên kia khúc sông phía bắc; sân đất nện, đường làng, ngõ đất có lá rụng, ruộng lúa đã gặt, bãi cát trắng và sông Nakdong phía nam
  function groundHahoe(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 390); sky.addColorStop(0, '#8cc4ec'); sky.addColorStop(.7, '#d9ecf5'); sky.addColorStop(1, '#f6e6c4');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 400);
    for (let i = 0; i < 6; i++) { const x = r() * WW, y = 30 + r() * 100, w = 50 + r() * 70; c.fillStyle = 'rgba(255,255,255,.85)'; ell(c, x, y, w, w * .22); c.fill(); ell(c, x + w * .3, y - w * .12, w * .5, w * .2); c.fill(); }
    // núi xa và đồi lá thu
    const far = x => 210 + Math.sin(x / 260) * 30 + Math.sin(x / 90) * 8;
    c.fillStyle = '#a9b8cf'; c.beginPath(); c.moveTo(0, 400); for (let x = 0; x <= WW; x += 20) c.lineTo(x, far(x)); c.lineTo(WW, 400); c.closePath(); c.fill();
    const near = x => 286 + Math.sin(x / 200 + 1) * 26 + Math.sin(x / 70) * 6;
    c.fillStyle = '#b8863a'; c.beginPath(); c.moveTo(0, 400); for (let x = 0; x <= WW; x += 20) c.lineTo(x, near(x)); c.lineTo(WW, 400); c.closePath(); c.fill();
    const fall = ['#c9502a', '#e07a3a', '#e8b04a', '#9aa84a', '#b8402a', '#d9a03a'];
    for (let i = 0; i < 1300; i++) { const x = r() * WW, y = near(x) + 4 + r() * (396 - near(x)); c.fillStyle = fall[(r() * fall.length) | 0]; circ(c, x, y, 3 + r() * 4); c.fill(); }
    // vách đá Buyongdae
    const cliff = x => 168 + Math.abs(Math.sin(x / 120)) * 22 + (x < 1640 ? (1640 - x) * 1.3 : 0);
    const cliffPath = () => { c.beginPath(); c.moveTo(1500, 394); for (let x = 1500; x <= WW; x += 10) c.lineTo(x, Math.min(394, cliff(x))); c.lineTo(WW, 394); c.closePath(); };
    c.fillStyle = '#a89c8c'; cliffPath(); c.fill();
    c.save(); cliffPath(); c.clip();
    c.fillStyle = 'rgba(255,240,220,.2)'; for (let i = 0; i < 26; i++) { const x = 1520 + r() * 880, y = 190 + r() * 180; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 20 + r() * 30, y + 6); c.lineTo(x + 10, y + 40 + r() * 30); c.closePath(); c.fill(); }
    c.strokeStyle = 'rgba(90,80,70,.35)'; c.lineWidth = 1.4; for (let k = 0; k < 10; k++) { const y = 196 + k * 19; c.beginPath(); c.moveTo(1500, y); for (let x = 1500; x <= WW; x += 30) c.lineTo(x, y + Math.sin(x / 40 + k) * 4); c.stroke(); }
    for (let i = 0; i < 46; i++) { const x = 1520 + r() * 880, y = cliff(x) + 10 + r() * 120; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 8, y + 20 + r() * 30); c.stroke(); }
    c.fillStyle = 'rgba(60,50,40,.25)'; c.fillRect(1500, 372, WW - 1500, 22);
    c.restore();
    for (let x = 1530; x < WW; x += 22 + r() * 22) { const y = cliff(x) + 4; if (y > 380) continue; if (r() < .3) { c.fillStyle = fall[(r() * 3) | 0]; circ(c, x, y - 6, 8 + r() * 4); c.fill(); } else { c.fillStyle = '#6e5440'; c.fillRect(x - 1, y - 10, 2.4, 10); for (let k = 0; k < 3; k++) { c.fillStyle = ['#2a5c41', '#34704f', '#438a5f'][k]; ell(c, x + (r() - .5) * 4, y - 12 - k * 5, 10 - k * 2.4, 4.4); c.fill(); } } }
    // khúc sông phía bắc
    const nr = c.createLinearGradient(0, 384, 0, 422); nr.addColorStop(0, '#6aa8c8'); nr.addColorStop(1, '#4f8fb4');
    c.fillStyle = nr; c.fillRect(0, 386, WW, 36);
    c.fillStyle = 'rgba(120,110,100,.25)'; c.fillRect(1500, 386, WW - 1500, 10);
    for (let i = 0; i < 80; i++) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(r() * WW, 390 + r() * 28, 8 + r() * 14, 1.4); }
    c.fillStyle = '#e9dcc0'; c.fillRect(0, 418, WW, 12);
    // dải đất và bụi cây sau dãy nhà
    c.fillStyle = '#c9a272'; c.fillRect(0, 428, WW, 70);
    for (let x = 0; x < WW; x += 16) { c.fillStyle = fall[(r() * fall.length) | 0]; circ(c, x + r() * 10, 436 + r() * 12, 8 + r() * 6); c.fill(); }
    // sân đất nện
    c.fillStyle = '#e3d2b0'; c.fillRect(0, 490, WW, 116);
    for (let i = 0; i < 600; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.25)' : 'rgba(140,100,60,.15)'; c.fillRect(r() * WW, 492 + r() * 110, 2, 2); }
    // đường làng đất có vệt bánh xe
    c.fillStyle = '#cdb48a'; c.fillRect(0, 606, WW, 72); c.fillStyle = '#b89c70'; c.fillRect(0, 602, WW, 4); c.fillRect(0, 678, WW, 4);
    c.strokeStyle = 'rgba(120,90,50,.25)'; c.lineWidth = 3; for (const y of [626, 658]) { c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= WW; x += 40) c.lineTo(x, y + Math.sin(x / 90) * 2); c.stroke(); }
    // ngõ đất giữa làng, cỏ úa
    c.fillStyle = '#dcc79e'; c.fillRect(0, 682, WW, HHF - 682);
    for (let i = 0; i < 160; i++) { const x = r() * WW, y = 692 + r() * (HHF - 704); c.strokeStyle = r() < .5 ? '#a8a04a' : '#c9b25a'; c.lineWidth = 1.4; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x + k * 2, y); c.lineTo(x + k * 3, y - 6 - r() * 4); c.stroke(); } }
    c.fillStyle = 'rgba(200,170,120,.5)'; for (const [x, y] of [[720, 720], [760, 740], [800, 760], [1000, 790], [1040, 810]]) { ell(c, x, y, 14, 6); c.fill(); }
    // lá rụng
    for (let i = 0; i < 320; i++) { c.fillStyle = ['#d9572e', '#f0a03a', '#e8c04a'][(r() * 3) | 0]; ell(c, r() * WW, 494 + r() * (HHF - 498), 2.4, 1.4); c.fill(); }
    // bờ ruộng, ruộng lúa đã gặt
    c.fillStyle = '#b89c70'; c.fillRect(0, HHF - 4, WW, 6);
    c.fillStyle = '#d6b66a'; c.fillRect(0, HHF + 2, WW, HHB - HHF - 2);
    c.strokeStyle = 'rgba(150,110,40,.45)'; c.lineWidth = 1.2; for (let y = HHF + 10, row = 0; y < HHB - 4; y += 9, row++) for (let x = (row % 2) * 6; x < WW; x += 12) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 1, y - 4); c.stroke(); }
    c.fillStyle = '#c4a460'; for (let x = 380; x < WW; x += 420) c.fillRect(x, HHF + 2, 8, HHB - HHF - 2);
    // bãi cát trắng
    const sd = c.createLinearGradient(0, HHB, 0, HHR); sd.addColorStop(0, '#efe3c6'); sd.addColorStop(1, '#e2d1ac');
    c.fillStyle = sd; c.fillRect(0, HHB, WW, HHR - HHB);
    for (let i = 0; i < 500; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.35)' : 'rgba(140,110,70,.15)'; c.fillRect(r() * WW, HHB + 2 + r() * (HHR - HHB - 4), 2, 2); }
    c.fillStyle = 'rgba(110,90,70,.2)'; c.fillRect(0, HHR - 14, WW, 14);
    // sông Nakdong
    const rv = c.createLinearGradient(0, HHR, 0, WH); rv.addColorStop(0, '#5fa3c4'); rv.addColorStop(1, '#2f6f96');
    c.fillStyle = rv; c.fillRect(0, HHR, WW, WH - HHR);
    for (let i = 0; i < 140; i++) { c.fillStyle = r() < .3 ? 'rgba(240,180,90,.25)' : 'rgba(255,255,255,.2)'; c.fillRect(r() * WW, HHR + 14 + r() * (WH - HHR - 20), 10 + r() * 20, 1.4); }
    // bờ bên kia sông: đỉnh vách Buyongdae nhìn từ trên xuống, có thông và cây lá đỏ
    const fb = x => 1158 + Math.sin(x / 60) * 6 + Math.sin(x / 23) * 3 + Math.max(0, 1520 - x) * .7;
    c.fillStyle = 'rgba(30,50,70,.3)'; c.beginPath(); c.moveTo(1300, WH); for (let x = 1300; x <= WW; x += 10) c.lineTo(x, Math.min(WH, fb(x) - 8)); c.lineTo(WW, WH); c.closePath(); c.fill();
    c.fillStyle = '#9c8f7e'; c.beginPath(); c.moveTo(1300, WH); for (let x = 1300; x <= WW; x += 10) c.lineTo(x, Math.min(WH, fb(x))); c.lineTo(WW, WH); c.closePath(); c.fill();
    c.fillStyle = '#c2b5a0'; for (let x = 1300; x < WW; x += 10) if (fb(x) < WH) c.fillRect(x, fb(x), 10, 4);
    c.strokeStyle = 'rgba(80,70,60,.35)'; c.lineWidth = 1.2; for (let i = 0; i < 40; i++) { const x = 1420 + r() * 980, y = fb(x) + 8 + r() * 80; if (y > WH) continue; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 10 + r() * 16, y + (r() - .5) * 6); c.stroke(); }
    for (let x = 1450; x < WW; x += 24 + r() * 22) { const y = fb(x) + 20 + r() * 60; if (y > WH - 6) continue; if (r() < .35) { c.fillStyle = fall[(r() * 3) | 0]; circ(c, x, y, 9 + r() * 5); c.fill(); } else { for (let k = 0; k < 3; k++) { c.fillStyle = ['#2a5c41', '#34704f', '#438a5f'][k]; circ(c, x + (r() - .5) * 4, y - k * 3, 11 - k * 3); c.fill(); } } }
    // mũi tên về Gwangalli và đi Chuncheon
    c.fillStyle = 'rgba(120,90,60,.45)';
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
  }

  // Chuncheon cuối đông: trời xanh nhạt, núi tuyết xa, đồi thông phủ tuyết, dãy chung cư thấp; vỉa hè lát gạch, đường đã dọn tuyết, công viên tuyết, sân tập lái, đường ray xe đạp, lối đi gỗ ven hồ, hồ Uiam có băng mỏng ven bờ, xa xa là đảo Nami với hàng cây metasequoia
  function groundChuncheon(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 390); sky.addColorStop(0, '#9cc6e8'); sky.addColorStop(.7, '#dcebf5'); sky.addColorStop(1, '#f2f6f9');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 400);
    for (let i = 0; i < 6; i++) { const x = r() * WW, y = 30 + r() * 100, w = 50 + r() * 70; c.fillStyle = 'rgba(255,255,255,.85)'; ell(c, x, y, w, w * .22); c.fill(); ell(c, x + w * .3, y - w * .12, w * .5, w * .2); c.fill(); }
    // núi tuyết xa
    const far = x => 222 + Math.sin(x / 240) * 34 + Math.sin(x / 80) * 9;
    c.fillStyle = '#b4c3d4'; c.beginPath(); c.moveTo(0, 400); for (let x = 0; x <= WW; x += 20) c.lineTo(x, far(x)); c.lineTo(WW, 400); c.closePath(); c.fill();
    c.fillStyle = '#f4f8fc'; c.beginPath(); c.moveTo(0, far(0)); for (let x = 0; x <= WW; x += 20) c.lineTo(x, far(x)); for (let x = WW; x >= 0; x -= 20) c.lineTo(x, far(x) + 10 + Math.abs(Math.sin(x / 37)) * 12); c.closePath(); c.fill();
    // đồi gần phủ tuyết, rừng thông
    const near = x => 300 + Math.sin(x / 210 + 1) * 24 + Math.sin(x / 65) * 6;
    c.fillStyle = '#e8eff6'; c.beginPath(); c.moveTo(0, 400); for (let x = 0; x <= WW; x += 20) c.lineTo(x, near(x)); c.lineTo(WW, 400); c.closePath(); c.fill();
    for (let i = 0; i < 300; i++) { const x = r() * WW, y = near(x) + 8 + r() * (384 - near(x)), w = 4 + r() * 3, h = 10 + r() * 7; if (y > 386) continue; c.fillStyle = ['#2f5a48', '#3a6a55', '#4a7a62'][(r() * 3) | 0]; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x, y - h); c.lineTo(x + w, y); c.closePath(); c.fill(); c.fillStyle = '#f7fbff'; c.beginPath(); c.moveTo(x - w * .4, y - h * .6); c.lineTo(x, y - h); c.lineTo(x + w * .4, y - h * .6); c.closePath(); c.fill(); }
    // dãy chung cư thấp
    for (let x = 30; x < WW; x += 150 + r() * 80) { const w = 60 + r() * 40, h = 30 + r() * 30, y = 396; c.fillStyle = '#c9d3de'; c.fillRect(x, y - h, w, h); c.fillStyle = 'rgba(255,240,200,.55)'; for (let yy = y - h + 6; yy < y - 6; yy += 9) for (let xx = x + 5; xx < x + w - 6; xx += 10) c.fillRect(xx, yy, 5, 4); c.fillStyle = '#f7fbff'; c.fillRect(x - 2, y - h - 3, w + 4, 4); }
    // dải tuyết sau dãy nhà
    c.fillStyle = '#eef3f8'; c.fillRect(0, 396, WW, 96);
    for (let x = 0; x < WW; x += 26) { const xx = x + r() * 12, yy = 438 + r() * 14, rr0 = 9 + r() * 6; c.fillStyle = '#3a6a55'; circ(c, xx, yy, rr0); c.fill(); c.fillStyle = '#f7fbff'; ell(c, xx, yy - rr0 * .5, rr0 * .9, rr0 * .45); c.fill(); }
    // vỉa hè lát gạch
    c.fillStyle = '#dfe5ec'; c.fillRect(0, 490, WW, 112);
    c.strokeStyle = 'rgba(150,165,185,.35)'; c.lineWidth = 1;
    for (let y = 500, row = 0; y < 600; y += 20, row++) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); for (let x = (row % 2) * 20; x < WW; x += 40) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 20); c.stroke(); } }
    c.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 50; i++) { ell(c, r() * WW, 496 + r() * 100, 10 + r() * 22, 3 + r() * 3); c.fill(); }
    c.fillStyle = '#b9c2cc'; c.fillRect(0, 598, WW, 6);
    // đường nhựa đã dọn tuyết
    c.fillStyle = '#6b7280'; c.fillRect(0, 604, WW, 76);
    c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 3; for (const y of [618, 628, 656, 666]) { c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= WW; x += 40) c.lineTo(x, y + Math.sin(x / 90 + y) * 1.5); c.stroke(); }
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; c.setLineDash([26, 18]); c.beginPath(); c.moveTo(0, 642); c.lineTo(WW, 642); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#f4f8fc'; for (let x = 0; x < WW; x += 18) { ell(c, x + r() * 8, 606, 12 + r() * 6, 4 + r() * 2); c.fill(); ell(c, x + r() * 8, 679, 12 + r() * 6, 4 + r() * 2); c.fill(); }
    c.fillStyle = '#b9c2cc'; c.fillRect(0, 680, WW, 5);
    // công viên tuyết
    const sn = c.createLinearGradient(0, 685, 0, 962); sn.addColorStop(0, '#f4f8fc'); sn.addColorStop(1, '#e6eef6'); c.fillStyle = sn; c.fillRect(0, 685, WW, 277);
    c.fillStyle = 'rgba(160,185,215,.18)'; for (let i = 0; i < 60; i++) { ell(c, r() * WW, 696 + r() * 256, 30 + r() * 40, 5 + r() * 4); c.fill(); }
    c.fillStyle = '#d5dde6'; for (const x0 of [1040, 2250]) { c.fillRect(x0, 685, 56, 277); c.fillStyle = '#f7fbff'; for (let y = 690; y < 960; y += 16) { ell(c, x0, y + r() * 6, 5, 7); c.fill(); ell(c, x0 + 56, y + r() * 6, 5, 7); c.fill(); } c.fillStyle = '#d5dde6'; }
    c.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < 180; i++) c.fillRect(r() * WW, 690 + r() * 266, 1.6, 1.6);
    c.fillStyle = 'rgba(150,170,195,.35)'; for (let k = 0; k < 34; k++) { ell(c, 170 + k * 26, 740 + Math.sin(k / 3) * 30 + (k % 2) * 6, 3, 1.8); c.fill(); }
    // sân tập lái
    c.fillStyle = '#7a8290'; rr(c, CCY.x0, CCY.y0, CCY.x1 - CCY.x0, CCY.y1 - CCY.y0, 10); c.fill();
    c.strokeStyle = '#f4f8fc'; c.lineWidth = 6; rr(c, CCY.x0, CCY.y0, CCY.x1 - CCY.x0, CCY.y1 - CCY.y0, 10); c.stroke();
    c.strokeStyle = '#ffd24a'; c.lineWidth = 3; ell(c, 1860, 820, 262, 88); c.stroke(); ell(c, 1860, 820, 198, 36); c.stroke();
    c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.setLineDash([16, 12]); ell(c, 1860, 820, 230, 62); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#fff'; for (let k = 0; k < 5; k++) c.fillRect(2112, 790 + k * 13, 34, 7);
    // đường ray xe đạp
    c.fillStyle = '#c9c3ba'; c.fillRect(0, 962, WW, 38);
    c.fillStyle = 'rgba(120,110,100,.25)'; for (let i = 0; i < 500; i++) c.fillRect(r() * WW, 964 + r() * 34, 2, 2);
    c.fillStyle = '#8a6a4a'; for (let x = 0; x < WW; x += 18) c.fillRect(x, 970, 8, 26);
    c.fillStyle = '#9aa3ad'; c.fillRect(0, 974, WW, 3.4); c.fillRect(0, 988, WW, 3.4); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(0, 974, WW, 1); c.fillRect(0, 988, WW, 1);
    c.fillStyle = '#f4f8fc'; for (let x = 0; x < WW; x += 20) { ell(c, x + r() * 10, 963, 12, 3); c.fill(); }
    // lối đi gỗ ven hồ
    c.fillStyle = '#c49a6c'; c.fillRect(0, 1000, WW, CCR - 1000);
    c.strokeStyle = 'rgba(110,80,50,.35)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 14) { c.beginPath(); c.moveTo(x, 1000); c.lineTo(x, CCR); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 90; i++) { ell(c, r() * WW, 1004 + r() * 56, 6 + r() * 10, 2 + r() * 2); c.fill(); }
    c.fillStyle = '#8a6a4a'; c.fillRect(0, CCR - 6, WW, 6);
    for (let x = 10; x < WW - 60; x += 60) { if ([SKX, 1460, 2190].some(g => Math.abs(x + 30 - g) < 70)) continue; c.fillStyle = '#7a5a3a'; c.fillRect(x, CCR - 20, 60, 3); c.fillStyle = '#6b4a2e'; c.fillRect(x - 2, CCR - 22, 4, 18); c.fillStyle = '#f7fbff'; c.fillRect(x, CCR - 22, 60, 1.6); }
    // hồ Uiam, băng mỏng ven bờ
    const lk = c.createLinearGradient(0, CCR, 0, WH); lk.addColorStop(0, '#86b6d2'); lk.addColorStop(1, '#4a7fa6'); c.fillStyle = lk; c.fillRect(0, CCR, WW, WH - CCR);
    c.fillStyle = 'rgba(240,247,252,.75)'; c.beginPath(); c.moveTo(0, CCR); for (let x = 0; x <= WW; x += 30) c.lineTo(x, CCR + 10 + Math.sin(x / 50) * 4 + Math.sin(x / 17) * 2); c.lineTo(WW, CCR); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 120; i++) c.fillRect(r() * WW, CCR + 20 + r() * (WH - CCR - 24), 10 + r() * 20, 1.4);
    // đảo Nami phía xa với hàng metasequoia
    const isl = x => 1176 + Math.sin(x / 90) * 6 + Math.pow(Math.abs(x - 1500) / 560, 4) * 120;
    c.fillStyle = 'rgba(30,50,70,.25)'; c.beginPath(); c.moveTo(880, WH); for (let x = 880; x <= 2120; x += 10) c.lineTo(x, Math.min(WH, isl(x) - 6)); c.lineTo(2120, WH); c.closePath(); c.fill();
    c.fillStyle = '#eef3f8'; c.beginPath(); c.moveTo(880, WH); for (let x = 880; x <= 2120; x += 10) c.lineTo(x, Math.min(WH, isl(x))); c.lineTo(2120, WH); c.closePath(); c.fill();
    c.fillStyle = '#c9d3de'; for (let x = 880; x < 2120; x += 10) if (isl(x) < WH) c.fillRect(x, isl(x), 10, 3);
    for (let x = 940; x < 2080; x += 22 + r() * 8) { const y = isl(x) + 18 + r() * 8, h = 50 + r() * 22; if (y > WH - 4) continue; c.fillStyle = '#8a5a3a'; c.fillRect(x - 1, y - h * .3, 2.4, h * .3); c.fillStyle = r() < .5 ? '#b0703a' : '#9a6234'; c.beginPath(); c.moveTo(x - 7, y - h * .25); c.lineTo(x, y - h); c.lineTo(x + 7, y - h * .25); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(x - 4, y - h * .45); c.lineTo(x, y - h * .92); c.lineTo(x + 1, y - h * .5); c.closePath(); c.fill(); }
    // mũi tên về Hahoe và đi Seongsu
    c.fillStyle = 'rgba(90,100,120,.45)';
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
  }

  // Seongsu đầu hè: trời xanh, mây trắng, núi thấp và nhà cao tầng Seoul phía xa; dải cây xanh sau dãy nhà; vỉa hè gạch đỏ kiểu xương cá, đường phố có vạch qua đường; khu giữa có sân lát đá của chợ đồ cũ, quảng trường đài phun nước, sân chơi cho chó; rừng Seoul với lối đi rải sỏi và bãi cỏ hươu sao, đường xe đạp ven sông có lan can, sông Hàn
  function groundSeongsu(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 400); sky.addColorStop(0, '#6fb2ea'); sky.addColorStop(.75, '#c4e3f7'); sky.addColorStop(1, '#eaf5fb');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 410);
    for (let i = 0; i < 7; i++) { const x = r() * WW, y = 40 + r() * 120, w = 50 + r() * 80; c.fillStyle = 'rgba(255,255,255,.9)'; ell(c, x, y, w, w * .24); c.fill(); ell(c, x + w * .3, y - w * .14, w * .5, w * .22); c.fill(); ell(c, x - w * .35, y - w * .06, w * .35, w * .16); c.fill(); }
    // núi thấp và nhà cao tầng phía xa
    const far = x => 296 + Math.sin(x / 260) * 26 + Math.sin(x / 90) * 8;
    c.fillStyle = '#a9c3b8'; c.beginPath(); c.moveTo(0, 410); for (let x = 0; x <= WW; x += 20) c.lineTo(x, far(x)); c.lineTo(WW, 410); c.closePath(); c.fill();
    for (let x = 10; x < WW; x += 26 + r() * 40) { const w = 22 + r() * 34, h = 40 + r() * 90, y = 404; c.fillStyle = ['#b9c9d8', '#c9d6e2', '#a7bacb', '#d5dee8'][(r() * 4) | 0]; c.fillRect(x, y - h, w, h); c.fillStyle = 'rgba(255,255,255,.4)'; for (let yy = y - h + 6; yy < y - 6; yy += 8) c.fillRect(x + 3, yy, w - 6, 2); }
    // dải cây xanh sau dãy nhà
    c.fillStyle = '#86b86a'; c.fillRect(0, 398, WW, 94);
    for (let x = 0; x < WW; x += 22) { const xx = x + r() * 12, yy = 420 + r() * 50, rr0 = 9 + r() * 7; c.fillStyle = ['#4f8a44', '#5f9e50', '#6fae5c'][(r() * 3) | 0]; circ(c, xx, yy, rr0); c.fill(); }
    // vỉa hè gạch đỏ kiểu xương cá
    c.fillStyle = '#c4664c'; c.fillRect(0, 490, WW, 112);
    c.fillStyle = 'rgba(120,40,20,.16)'; for (let i = 0; i < 260; i++) { const x = ((r() * WW / 12) | 0) * 12, y = 492 + ((r() * 9) | 0) * 12; c.fillRect(x, y, 11, 5); }
    c.strokeStyle = 'rgba(255,225,205,.4)'; c.lineWidth = 1;
    for (let y = 492; y < 600; y += 12) { c.beginPath(); for (let x = 0; x < WW; x += 24) { c.moveTo(x, y + 12); c.lineTo(x + 12, y); c.lineTo(x + 24, y + 12); } c.stroke(); }
    c.fillStyle = '#b9bec5'; c.fillRect(0, 598, WW, 6);
    // đường phố, vạch qua đường
    c.fillStyle = '#5d6470'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 300; i++) c.fillRect(r() * WW, 606 + r() * 72, 3, 2);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; for (const y of [640, 645]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.setLineDash([22, 18]); for (const y of [622, 662]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } c.setLineDash([]);
    for (const zx of [960, 1880]) { c.fillStyle = '#5d6470'; c.fillRect(zx - 4, 606, 84, 72); c.fillStyle = '#f4f6f8'; for (let k = 0; k < 6; k++) c.fillRect(zx, 609 + k * 11.4, 76, 6); }
    c.fillStyle = '#b9bec5'; c.fillRect(0, 680, WW, 6);
    // bãi cỏ khu giữa
    const gr = c.createLinearGradient(0, 686, 0, 1040); gr.addColorStop(0, '#93c86e'); gr.addColorStop(1, '#79b35c'); c.fillStyle = gr; c.fillRect(0, 686, WW, SSR - 686);
    c.fillStyle = 'rgba(60,110,40,.16)'; for (let i = 0; i < 90; i++) { ell(c, r() * WW, 700 + r() * 340, 20 + r() * 40, 5 + r() * 4); c.fill(); }
    c.strokeStyle = 'rgba(60,110,40,.4)'; c.lineWidth = 1.2; for (let i = 0; i < 500; i++) { const x = r() * WW, y = 690 + r() * 360; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 2, y - 5); c.moveTo(x + 2, y); c.lineTo(x + 3, y - 5); c.stroke(); }
    // sân lát đá của chợ đồ cũ
    c.fillStyle = '#d8cdb8'; rr(c, 180, 700, 640, 200, 14); c.fill();
    c.strokeStyle = 'rgba(140,120,100,.3)'; c.lineWidth = 1; for (let y = 720; y < 900; y += 20) { c.beginPath(); c.moveTo(184, y); c.lineTo(816, y); c.stroke(); } for (let x = 200; x < 820; x += 40) { c.beginPath(); c.moveTo(x, 702); c.lineTo(x, 898); c.stroke(); }
    // lối đi rải sỏi nối các khu
    const path = (pts, w) => { c.strokeStyle = '#ddcfae'; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
    path([[1000, 686], [1000, 760], [1110, 800]], 30); path([[820, 860], [1100, 830]], 26); path([[1390, 830], [1560, 930], [1920, 930], [1920, 990]], 30); path([[1250, 900], [1250, 990]], 28); path([[130, 686], [130, 990]], 28);
    // quảng trường đài phun nước
    c.fillStyle = '#cfd5db'; ell(c, 1250, 800, 150, 96); c.fill();
    c.strokeStyle = '#b9c0c8'; c.lineWidth = 3; ell(c, 1250, 800, 150, 96); c.stroke(); ell(c, 1250, 800, 118, 74); c.stroke();
    c.fillStyle = 'rgba(120,170,210,.22)'; ell(c, 1250, 800, 128, 64); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 18; i++) { ell(c, 1250 + (r() - .5) * 220, 800 + (r() - .5) * 100, 8 + r() * 12, 2); c.fill(); }
    c.fillStyle = '#6b7684'; for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { circ(c, 1250 - 96 + i * 48, 800 - 36 + j * 36, 3); c.fill(); }
    // sân chơi cho chó: cỏ, đường chạy cát
    c.fillStyle = '#a3d47e'; c.fillRect(SSD.x0, SSD.y0, SSD.x1 - SSD.x0, SSD.y1 - SSD.y0);
    c.strokeStyle = '#e2cf9e'; c.lineWidth = 22; ell(c, 1920, 808, 220, 66); c.stroke();
    c.strokeStyle = 'rgba(170,140,90,.3)'; c.lineWidth = 1; ell(c, 1920, 808, 231, 77); c.stroke(); ell(c, 1920, 808, 209, 55); c.stroke();
    c.fillStyle = 'rgba(120,90,60,.4)'; for (let i = 0; i < 40; i++) { const a = r() * TAU; ell(c, 1920 + Math.cos(a) * 220, 808 + Math.sin(a) * 66, 2, 1.2); c.fill(); }
    // rừng Seoul: thảm cỏ sẫm, lối đi rải sỏi
    c.fillStyle = '#6ea556'; c.fillRect(0, 950, WW, 92);
    c.fillStyle = 'rgba(40,80,30,.2)'; for (let i = 0; i < 70; i++) { ell(c, r() * WW, 956 + r() * 80, 16 + r() * 26, 4 + r() * 3); c.fill(); }
    c.fillStyle = '#ddcfae'; c.fillRect(0, 990, WW, 40);
    c.fillStyle = 'rgba(150,130,100,.35)'; for (let i = 0; i < 600; i++) c.fillRect(r() * WW, 992 + r() * 36, 2, 2);
    // bãi cỏ hươu sao, có hoa cỏ ba lá
    c.fillStyle = '#8cc46a'; rr(c, 1145, 962, 360, 74, 8); c.fill();
    for (const col of ['#f4f6f8', '#f4f6f8', '#ffd24a']) { c.fillStyle = col; for (let i = 0; i < 16; i++) { circ(c, 1152 + r() * 346, 968 + r() * 62, 1.6); c.fill(); } }
    // đường xe đạp ven sông, bờ kè và lan can
    c.fillStyle = '#4f5866'; c.fillRect(0, 1036, WW, SSR - 1036);
    c.fillStyle = '#2bb35a'; c.fillRect(0, 1036, WW, 2);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(0, 1050); c.lineTo(WW, 1050); c.stroke(); c.setLineDash([]);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.4; for (let x = 240; x < WW; x += 520) { circ(c, x - 6, 1043, 3.4); c.stroke(); circ(c, x + 6, 1043, 3.4); c.stroke(); c.beginPath(); c.moveTo(x - 6, 1043); c.lineTo(x - 1, 1038); c.lineTo(x + 6, 1043); c.stroke(); }
    c.fillStyle = '#b9bec5'; c.fillRect(0, SSR - 4, WW, 6);
    for (let x = 6; x < WW; x += 40) { if (Math.abs(x + 20 - 2100) < 60) continue; c.fillStyle = '#e9ecef'; c.fillRect(x, SSR - 22, 40, 3); c.fillRect(x, SSR - 14, 40, 2); c.fillStyle = '#9aa7b5'; c.fillRect(x - 1.5, SSR - 24, 3, 20); }
    // sông Hàn
    const rv = c.createLinearGradient(0, SSR, 0, WH); rv.addColorStop(0, '#5aa0cc'); rv.addColorStop(1, '#2f6f9f'); c.fillStyle = rv; c.fillRect(0, SSR + 2, WW, WH - SSR);
    c.fillStyle = 'rgba(30,60,90,.25)'; c.fillRect(0, SSR + 2, WW, 8);
    c.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 140; i++) c.fillRect(r() * WW, SSR + 16 + r() * (WH - SSR - 20), 10 + r() * 24, 1.4);
    // mũi tên về Chuncheon và đi Daegu
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Daegu giữa mùa hè: trời oi nắng, núi Palgong và tháp 83 phía xa; vỉa hè lát đá màu be, đoạn trước chợ thuốc lát đá cũ; đường phố có vạch qua đường;
  // công viên cỏ có thảm cao su xanh cho khu tập, quảng trường đá quanh gác chuông, sân lát trước quầy bánh; đường đi bộ đỏ và đường xe đạp ven suối; bờ cỏ, bãi cát và suối Sincheon trong vắt
  function groundDaegu(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 410); sky.addColorStop(0, '#7fbde6'); sky.addColorStop(.62, '#d3e8ef'); sky.addColorStop(1, '#f8ead0');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 410);
    for (let i = 0; i < 6; i++) { const x = r() * WW, y = 60 + r() * 120, w = 60 + r() * 90; c.fillStyle = 'rgba(255,255,255,.85)'; ell(c, x, y, w, w * .22); c.fill(); ell(c, x + w * .25, y - w * .14, w * .48, w * .2); c.fill(); }
    // núi Palgong phía xa, đồi gần có tháp 83
    const far = x => 302 + Math.sin(x / 300) * 30 + Math.sin(x / 110) * 10;
    c.fillStyle = '#a6bdb6'; c.beginPath(); c.moveTo(0, 410); for (let x = 0; x <= WW; x += 20) c.lineTo(x, far(x)); c.lineTo(WW, 410); c.closePath(); c.fill();
    const near = x => 352 + Math.sin(x / 190 + 1) * 16 + Math.sin(x / 70) * 5 - Math.max(0, 40 - Math.abs(x - 1780) / 6);
    c.fillStyle = '#8fae9c'; c.beginPath(); c.moveTo(0, 410); for (let x = 0; x <= WW; x += 20) c.lineTo(x, near(x)); c.lineTo(WW, 410); c.closePath(); c.fill();
    const ty = near(1780);
    c.fillStyle = '#dfe5ea'; c.fillRect(1776, ty - 80, 8, 80); c.fillStyle = '#c9d2dc'; c.fillRect(1782, ty - 80, 2, 80);
    c.fillStyle = '#eef1f4'; ell(c, 1780, ty - 84, 15, 6); c.fill(); c.fillStyle = '#7ab8f0'; c.fillRect(1767, ty - 87, 26, 3); c.fillStyle = '#dfe5ea'; ell(c, 1780, ty - 90, 9, 4); c.fill();
    c.strokeStyle = '#c9d2dc'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(1780, ty - 94); c.lineTo(1780, ty - 110); c.stroke();
    for (let x = 10; x < WW; x += 30 + r() * 40) { if (Math.abs(x - 1780) < 50) continue; const w = 22 + r() * 30, h = 30 + r() * 46, y = 404; c.fillStyle = ['#e6dfd2', '#d8dee6', '#efe6d8', '#cfd8e0'][(r() * 4) | 0]; c.fillRect(x, y - h, w, h); c.fillStyle = 'rgba(120,140,160,.25)'; for (let yy = y - h + 6; yy < y - 6; yy += 8) c.fillRect(x + 3, yy, w - 6, 2); }
    // dải cây xanh sau dãy nhà
    c.fillStyle = '#86b86a'; c.fillRect(0, 398, WW, 94);
    for (let x = 0; x < WW; x += 22) { const xx = x + r() * 12, yy = 420 + r() * 50, rr0 = 9 + r() * 7; c.fillStyle = ['#4f8a44', '#5f9e50', '#6fae5c'][(r() * 3) | 0]; circ(c, xx, yy, rr0); c.fill(); }
    // vỉa hè lát đá màu be; đoạn trước chợ thuốc lát đá cũ
    c.fillStyle = '#ddd2bc'; c.fillRect(0, 490, WW, 110);
    c.strokeStyle = 'rgba(150,130,100,.22)'; c.lineWidth = 1; for (let y = 490; y < 600; y += 28) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } for (let x = 0; x < WW; x += 28) { c.beginPath(); c.moveTo(x, 490); c.lineTo(x, 600); c.stroke(); }
    c.fillStyle = '#c9c0ae'; c.fillRect(590, 490, 700, 108);
    for (let i = 0; i < 260; i++) { const x = 594 + r() * 690, y = 494 + r() * 100; c.fillStyle = ['#bdb3a0', '#d3cab8', '#b3a996'][(r() * 3) | 0]; rr(c, x, y, 10 + r() * 14, 7 + r() * 8, 3); c.fill(); }
    c.fillStyle = '#b9bec5'; c.fillRect(0, 598, WW, 6);
    // đường phố, vạch qua đường, hơi nóng bốc trên mặt đường
    c.fillStyle = '#5d6470'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 300; i++) c.fillRect(r() * WW, 606 + r() * 72, 3, 2);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; for (const y of [640, 645]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.setLineDash([22, 18]); for (const y of [622, 662]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } c.setLineDash([]);
    for (const zx of [920, 1840]) { c.fillStyle = '#5d6470'; c.fillRect(zx - 4, 606, 84, 72); c.fillStyle = '#f4f6f8'; for (let k = 0; k < 6; k++) c.fillRect(zx, 609 + k * 11.4, 76, 6); }
    c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = r() * WW, y = 612 + r() * 60; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10, y - 3, x + 20, y); c.quadraticCurveTo(x + 30, y + 3, x + 40, y); c.stroke(); }
    c.fillStyle = '#b9bec5'; c.fillRect(0, 680, WW, 6);
    // công viên cỏ
    const gr = c.createLinearGradient(0, 686, 0, 1000); gr.addColorStop(0, '#a3cf74'); gr.addColorStop(1, '#88bb60'); c.fillStyle = gr; c.fillRect(0, 686, WW, 314);
    c.fillStyle = 'rgba(60,110,40,.15)'; for (let i = 0; i < 80; i++) { ell(c, r() * WW, 700 + r() * 290, 20 + r() * 40, 5 + r() * 4); c.fill(); }
    c.strokeStyle = 'rgba(60,110,40,.4)'; c.lineWidth = 1.2; for (let i = 0; i < 460; i++) { const x = r() * WW, y = 690 + r() * 300; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 2, y - 5); c.moveTo(x + 2, y); c.lineTo(x + 3, y - 5); c.stroke(); }
    // lối đi lát sỏi
    const path = (pts, w) => { c.strokeStyle = '#ddcfae'; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
    path([[130, 686], [130, 1000]], 28); path([[1320, 686], [1320, 800]], 30); path([[1320, 950], [1320, 1000]], 30); path([[1000, 686], [1000, 748]], 26); path([[1110, 880], [1150, 860]], 26);
    path([[1500, 860], [1620, 846], [1800, 846], [2100, 880], [2100, 1000]], 28); path([[600, 686], [600, 760], [700, 800]], 24);
    // thảm cao su xanh khu tập
    c.fillStyle = '#3f74b0'; rr(c, 694, 754, 412, 162, 14); c.fill(); c.fillStyle = '#4f86c6'; rr(c, 700, 760, 400, 150, 12); c.fill();
    c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 140; i++) { circ(c, 706 + r() * 388, 766 + r() * 138, 1.4); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.setLineDash([10, 8]); rr(c, 712, 772, 376, 126, 8); c.stroke(); c.setLineDash([]);
    // quảng trường đá quanh gác chuông
    c.fillStyle = '#d6d0c4'; ell(c, 1320, 880, 192, 82); c.fill();
    c.strokeStyle = '#c2bbae'; c.lineWidth = 3; ell(c, 1320, 880, 192, 82); c.stroke(); ell(c, 1320, 880, 150, 62); c.stroke();
    c.strokeStyle = 'rgba(150,140,125,.35)'; c.lineWidth = 1; for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; c.beginPath(); c.moveTo(1320 + Math.cos(a) * 150, 880 + Math.sin(a) * 62); c.lineTo(1320 + Math.cos(a) * 192, 880 + Math.sin(a) * 82); c.stroke(); }
    // sân lát trước quầy bánh
    c.fillStyle = '#cfc5b0'; rr(c, 1586, 768, 228, 96, 10); c.fill();
    c.strokeStyle = 'rgba(140,120,100,.25)'; c.lineWidth = 1; for (let x = 1600; x < 1810; x += 24) { c.beginPath(); c.moveTo(x, 770); c.lineTo(x, 862); c.stroke(); }
    // đường đi bộ đỏ và đường xe đạp ven suối
    c.fillStyle = '#b8604c'; c.fillRect(0, 1000, WW, 24); c.fillStyle = '#7c8a96'; c.fillRect(0, 1024, WW, 20);
    c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(0, 1000, WW, 2); c.fillRect(0, 1023, WW, 2); c.fillRect(0, 1043, WW, 2);
    c.fillStyle = 'rgba(80,30,20,.18)'; for (let i = 0; i < 400; i++) c.fillRect(r() * WW, 1002 + r() * 20, 2, 2);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.4; for (let x = 260; x < WW; x += 480) { circ(c, x - 6, 1034, 3.4); c.stroke(); circ(c, x + 6, 1034, 3.4); c.stroke(); c.beginPath(); c.moveTo(x - 6, 1034); c.lineTo(x - 1, 1029); c.lineTo(x + 6, 1034); c.stroke(); }
    // bờ cỏ, bãi cát, đá cuội
    c.fillStyle = '#8fb46a'; c.fillRect(0, 1045, WW, 21);
    c.fillStyle = '#d9c9a0'; c.fillRect(0, 1066, WW, DGR - 1062);
    c.fillStyle = '#e4d6b2'; ell(c, 1970, 1060, 110, 16); c.fill();
    for (let i = 0; i < 160; i++) { c.fillStyle = ['#b9b2a4', '#cfc8ba', '#a8a094'][(r() * 3) | 0]; ell(c, r() * WW, 1066 + r() * 14, 2 + r() * 3, 1.4 + r() * 1.4); c.fill(); }
    // suối Sincheon trong vắt, thấy đá cuội dưới đáy
    const rv = c.createLinearGradient(0, DGR, 0, WH); rv.addColorStop(0, '#86c8d6'); rv.addColorStop(1, '#4f93b0'); c.fillStyle = rv; c.fillRect(0, DGR, WW, WH - DGR);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, DGR, WW, 4);
    c.fillStyle = 'rgba(60,90,100,.22)'; for (let i = 0; i < 220; i++) { ell(c, r() * WW, DGR + 14 + r() * (WH - DGR - 20), 4 + r() * 8, 2 + r() * 3); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 120; i++) c.fillRect(r() * WW, DGR + 16 + r() * (WH - DGR - 20), 10 + r() * 22, 1.4);
    // mũi tên về Seongsu và đi Sokcho
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Sokcho mùa thu: trời xanh trong, núi Seorak đá xám lởm chởm, sườn núi đỏ vàng lá phong; vỉa hè lát gạch có lá rụng; đường phố;
  // khu chân núi đất nâu có đường mòn và nền đá granite quanh tảng đá rung; làng Abai sân cát lát đá; đường gỗ ven hồ; bờ kè đá; hồ Cheongchoho nối ra biển
  function groundSokcho(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 410); sky.addColorStop(0, '#5ea8e0'); sky.addColorStop(.6, '#c9e3f2'); sky.addColorStop(1, '#f6ead8');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 410);
    for (let i = 0; i < 5; i++) { const x = r() * WW, y = 50 + r() * 100, w = 60 + r() * 80; c.fillStyle = 'rgba(255,255,255,.85)'; ell(c, x, y, w, w * .2); c.fill(); ell(c, x + w * .25, y - w * .12, w * .46, w * .18); c.fill(); }
    // núi Seorak: đỉnh đá granite xám lởm chởm
    const far = x => 250 + Math.sin(x / 260) * 34 + Math.abs(Math.sin(x / 47)) * -26 + Math.sin(x / 90) * 10;
    c.fillStyle = '#aeb3bc'; c.beginPath(); c.moveTo(0, 410); for (let x = 0; x <= WW; x += 12) c.lineTo(x, far(x)); c.lineTo(WW, 410); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 0; x <= WW; x += 47) { const y = far(x); c.beginPath(); c.moveTo(x - 6, y + 4); c.lineTo(x, y - 2); c.lineTo(x + 7, y + 6); c.closePath(); c.fill(); }
    c.strokeStyle = 'rgba(90,96,108,.3)'; c.lineWidth = 1.4; for (let x = 20; x < WW; x += 60 + r() * 40) { const y = far(x); c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x + 6, y + 40); c.stroke(); }
    // sườn núi phủ lá phong đỏ, cam, vàng
    const near = x => 330 + Math.sin(x / 170 + 2) * 18 + Math.sin(x / 60) * 6;
    c.fillStyle = '#c0703a'; c.beginPath(); c.moveTo(0, 410); for (let x = 0; x <= WW; x += 20) c.lineTo(x, near(x)); c.lineTo(WW, 410); c.closePath(); c.fill();
    for (let i = 0; i < 520; i++) { const x = r() * WW, y = near(x) + 4 + r() * (406 - near(x)); c.fillStyle = ['#e5484d', '#ff9f43', '#ffc43a', '#c9382e', '#8a9a4a'][(r() * 5) | 0]; circ(c, x, y, 5 + r() * 6); c.fill(); }
    // dải cây lá đỏ vàng sau dãy nhà
    c.fillStyle = '#b8603a'; c.fillRect(0, 398, WW, 94);
    for (let x = 0; x < WW; x += 20) { const xx = x + r() * 12, yy = 418 + r() * 54, rr0 = 9 + r() * 7; c.fillStyle = ['#e5484d', '#ff9f43', '#ffc43a', '#d9572e'][(r() * 4) | 0]; circ(c, xx, yy, rr0); c.fill(); }
    // vỉa hè lát gạch xám, lá rụng
    c.fillStyle = '#d8d4cc'; c.fillRect(0, 490, WW, 110);
    c.strokeStyle = 'rgba(120,115,105,.22)'; c.lineWidth = 1; for (let y = 490; y < 600; y += 14) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); const off = ((y - 490) / 14) % 2 ? 14 : 0; for (let x = off; x < WW; x += 28) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 14); c.stroke(); } }
    for (let i = 0; i < 220; i++) { const x = r() * WW, y = 494 + r() * 100; skLeaf(c, x, y, 3 + r() * 2.4, ['#e5484d', '#ff9f43', '#ffc43a'][(r() * 3) | 0], r() * TAU); }
    c.fillStyle = '#b9bec5'; c.fillRect(0, 598, WW, 6);
    // đường phố
    c.fillStyle = '#5d6470'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 300; i++) c.fillRect(r() * WW, 606 + r() * 72, 3, 2);
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; for (const y of [640, 645]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.setLineDash([22, 18]); for (const y of [622, 662]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } c.setLineDash([]);
    for (const zx of [1000, 1900]) { c.fillStyle = '#5d6470'; c.fillRect(zx - 4, 606, 84, 72); c.fillStyle = '#f4f6f8'; for (let k = 0; k < 6; k++) c.fillRect(zx, 609 + k * 11.4, 76, 6); }
    for (let i = 0; i < 40; i++) skLeaf(c, r() * WW, 608 + r() * 68, 3, ['#e5484d', '#ff9f43'][(r() * 2) | 0], r() * TAU);
    c.fillStyle = '#b9bec5'; c.fillRect(0, 680, WW, 6);
    // cỏ thu vàng úa
    const gr = c.createLinearGradient(0, 686, 0, 1000); gr.addColorStop(0, '#bcc47a'); gr.addColorStop(1, '#a3ad64'); c.fillStyle = gr; c.fillRect(0, 686, WW, 314);
    c.fillStyle = 'rgba(120,100,40,.14)'; for (let i = 0; i < 80; i++) { ell(c, r() * WW, 700 + r() * 290, 20 + r() * 40, 5 + r() * 4); c.fill(); }
    c.strokeStyle = 'rgba(110,110,40,.4)'; c.lineWidth = 1.2; for (let i = 0; i < 420; i++) { const x = r() * WW, y = 690 + r() * 300; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 2, y - 5); c.moveTo(x + 2, y); c.lineTo(x + 3, y - 5); c.stroke(); }
    // khu chân núi: đất nâu, nền đá granite quanh tảng đá rung, đường mòn
    c.fillStyle = '#c9b48a'; rr(c, 0, 690, 900, 306, 30); c.fill();
    c.fillStyle = 'rgba(110,80,40,.12)'; for (let i = 0; i < 200; i++) { circ(c, r() * 900, 694 + r() * 300, 1.6 + r() * 2.4); c.fill(); }
    c.fillStyle = '#d2cdc2'; ell(c, 420, 836, 150, 54); c.fill(); c.strokeStyle = '#bdb7aa'; c.lineWidth = 3; ell(c, 420, 836, 150, 54); c.stroke();
    const path = (pts, w, col = '#ddcfae') => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
    path([[130, 686], [130, 1000]], 28, '#e0d2b0'); path([[300, 686], [300, 760], [400, 770]], 24, '#e0d2b0'); path([[540, 860], [660, 900], [760, 1000]], 24, '#e0d2b0');
    c.strokeStyle = 'rgba(150,120,80,.35)'; c.lineWidth = 2; for (let y = 700; y < 1000; y += 16) { c.beginPath(); c.moveTo(118, y); c.lineTo(142, y); c.stroke(); }
    for (let i = 0; i < 160; i++) { const x = r() * 900, y = 696 + r() * 296; skLeaf(c, x, y, 3 + r() * 2.6, ['#e5484d', '#ff9f43', '#ffc43a', '#c9382e'][(r() * 4) | 0], r() * TAU); }
    // làng Abai: sân cát lát đá
    c.fillStyle = '#e4d8bc'; rr(c, 960, 700, 900, 296, 26); c.fill();
    c.fillStyle = 'rgba(150,130,100,.25)'; for (let i = 0; i < 200; i++) { const x = 970 + r() * 880, y = 706 + r() * 284; rr(c, x, y, 10 + r() * 12, 6 + r() * 6, 3); c.fill(); }
    path([[1260, 686], [1260, 1000]], 34, '#d2c4a4'); path([[1260, 940], [1560, 940], [1560, 1000]], 26, '#d2c4a4');
    // khu ngắm biển phía đông
    c.fillStyle = '#d6d0c4'; rr(c, 1880, 900, 420, 96, 16); c.fill();
    c.strokeStyle = 'rgba(150,140,125,.35)'; c.lineWidth = 1; for (let x = 1900; x < 2290; x += 26) { c.beginPath(); c.moveTo(x, 904); c.lineTo(x, 992); c.stroke(); }
    // đường gỗ ven hồ
    c.fillStyle = '#b98a5a'; c.fillRect(0, 1000, WW, 44);
    c.strokeStyle = 'rgba(90,60,30,.3)'; c.lineWidth = 1.2; for (let x = 0; x < WW; x += 14) { c.beginPath(); c.moveTo(x, 1000); c.lineTo(x, 1044); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, 1000, WW, 2);
    c.fillStyle = '#8a5a32'; c.fillRect(0, 1042, WW, 4);
    for (let i = 0; i < 90; i++) skLeaf(c, r() * WW, 1004 + r() * 36, 3, ['#e5484d', '#ff9f43', '#ffc43a'][(r() * 3) | 0], r() * TAU);
    // bờ kè đá granite
    c.fillStyle = '#9aa0a8'; c.fillRect(0, 1046, WW, SKR - 1042);
    for (let i = 0; i < 260; i++) { c.fillStyle = ['#8a9098', '#aeb3bb', '#c0c4cb'][(r() * 3) | 0]; rr(c, r() * WW, 1048 + r() * 28, 14 + r() * 16, 8 + r() * 6, 3); c.fill(); }
    // hồ Cheongchoho nối ra biển: xanh đậm, sóng nhỏ
    const sea = c.createLinearGradient(0, SKR, 0, WH); sea.addColorStop(0, '#5aaed6'); sea.addColorStop(1, '#22709e'); c.fillStyle = sea; c.fillRect(0, SKR, WW, WH - SKR);
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(0, SKR, WW, 4);
    c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 1.6; for (let i = 0; i < 150; i++) { const x = r() * WW, y = SKR + 14 + r() * (WH - SKR - 20); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 7, y - 4, x + 14, y); c.quadraticCurveTo(x + 21, y + 4, x + 28, y); c.stroke(); }
    // ghềnh đá ngoài biển phía đông
    for (const [x, y, w] of [[1940, 1236, 40], [2310, 1170, 30], [2370, 1262, 46]]) { c.fillStyle = '#5d6470'; ell(c, x, y, w, w * .4); c.fill(); c.fillStyle = '#7a828e'; ell(c, x - w * .2, y - w * .14, w * .6, w * .22); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.6; ell(c, x, y + 2, w + 6, w * .44); c.stroke(); }
    // dây kéo phà nối hai bờ
    c.strokeStyle = '#d6a650'; c.lineWidth = 2; c.beginPath(); c.moveTo(1560, 1100); c.lineTo(1560, WH); c.stroke();
    // mũi tên về Daegu và đi Gwanghwamun
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Gwanghwamun mùa tuyết: trời đông xám xanh, núi Bugaksan phủ tuyết sau cung, dải thông phủ tuyết; vỉa hè đá xám có tuyết dồn mép; đại lộ ướt tuyết tan;
  // quảng trường lát đá granite, luống hoa phủ tuyết, dải đá sẫm nối hai bức tượng; đường đi bộ ven suối, bờ đá, suối Cheonggyecheon có đá bước
  function groundGwanghwamun(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 410); sky.addColorStop(0, '#8fa6c0'); sky.addColorStop(.6, '#cfd9e4'); sky.addColorStop(1, '#eef0f2');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 410);
    for (let i = 0; i < 6; i++) { const x = r() * WW, y = 40 + r() * 110, w = 80 + r() * 100; c.fillStyle = 'rgba(240,244,248,.8)'; ell(c, x, y, w, w * .22); c.fill(); ell(c, x + w * .3, y - w * .12, w * .5, w * .2); c.fill(); }
    // núi Bugaksan phủ tuyết, đỉnh ngay sau cổng cung
    const far = x => 272 + Math.sin(x / 300) * 30 - Math.max(0, 76 - Math.abs(x - 1250) / 7) + Math.sin(x / 80) * 6;
    c.fillStyle = '#7d8f86'; c.beginPath(); c.moveTo(0, 410); for (let x = 0; x <= WW; x += 12) c.lineTo(x, far(x)); c.lineTo(WW, 410); c.closePath(); c.fill();
    for (let i = 0; i < 900; i++) { const x = r() * WW, y = far(x) + 4 + r() * (406 - far(x)); c.fillStyle = r() < .65 ? 'rgba(255,255,255,.8)' : '#6a7d74'; ell(c, x, y, 2 + r() * 5, 1 + r() * 1.4); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.9)'; for (let x = 0; x <= WW; x += 10) { const y = far(x); c.fillRect(x, y, 10, 4); }
    // dải thông phủ tuyết sau dãy nhà
    c.fillStyle = '#4f6a5c'; c.fillRect(0, 396, WW, 96);
    for (let x = 0; x < WW; x += 16) { const xx = x + r() * 10, yy = 420 + r() * 58, h = 22 + r() * 16; c.fillStyle = '#3f5a4c'; c.beginPath(); c.moveTo(xx - h * .45, yy); c.lineTo(xx, yy - h); c.lineTo(xx + h * .45, yy); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.moveTo(xx - h * .2, yy - h * .55); c.lineTo(xx, yy - h); c.lineTo(xx + h * .2, yy - h * .55); c.closePath(); c.fill(); }
    // vỉa hè đá xám, tuyết dồn mép
    c.fillStyle = '#d4d6d8'; c.fillRect(0, 490, WW, 110);
    c.strokeStyle = 'rgba(120,125,135,.22)'; c.lineWidth = 1; for (let y = 490; y < 600; y += 22) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } for (let x = 0; x < WW; x += 44) { c.beginPath(); c.moveTo(x, 490); c.lineTo(x, 600); c.stroke(); }
    for (let i = 0; i < 120; i++) { c.fillStyle = 'rgba(255,255,255,.9)'; ell(c, r() * WW, 594 + r() * 4, 8 + r() * 14, 3 + r() * 2); c.fill(); }
    for (let i = 0; i < 160; i++) { c.fillStyle = 'rgba(255,255,255,.55)'; ell(c, r() * WW, 496 + r() * 96, 3 + r() * 8, 1.6 + r() * 2.4); c.fill(); }
    c.fillStyle = '#b9bec5'; c.fillRect(0, 598, WW, 6);
    // đại lộ ướt tuyết tan
    c.fillStyle = '#4f5662'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 160; i++) { ell(c, r() * WW, 608 + r() * 68, 6 + r() * 14, 1.6 + r() * 2); c.fill(); }
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; for (const y of [640, 645]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.setLineDash([22, 18]); for (const y of [622, 662]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } c.setLineDash([]);
    for (const zx of [660, 1160, 1900]) { c.fillStyle = '#4f5662'; c.fillRect(zx - 4, 606, 84, 72); c.fillStyle = '#f4f6f8'; for (let k = 0; k < 6; k++) c.fillRect(zx, 609 + k * 11.4, 76, 6); }
    c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 50; i++) { ell(c, r() * WW, 606 + r() * 4, 6 + r() * 10, 2); c.fill(); ell(c, r() * WW, 676 + r() * 4, 6 + r() * 10, 2); c.fill(); }
    c.fillStyle = '#b9bec5'; c.fillRect(0, 680, WW, 6);
    // quảng trường lát đá granite
    c.fillStyle = '#d9d6cf'; c.fillRect(0, 686, WW, 314);
    c.strokeStyle = 'rgba(150,140,125,.22)'; c.lineWidth = 1; for (let y = 686; y < 1000; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } for (let x = 0; x < WW; x += 40) { c.beginPath(); c.moveTo(x, 686); c.lineTo(x, 1000); c.stroke(); }
    c.fillStyle = '#bdb6a8'; rr(c, 640, 838, 1220, 46, 12); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; rr(c, 646, 844, 1208, 34, 10); c.stroke();
    // luống hoa phủ tuyết
    for (const [x, y, w, h] of [[90, 712, 280, 34], [1980, 712, 300, 34], [420, 896, 200, 30], [2060, 900, 200, 30], [1060, 712, 140, 30], [1300, 712, 140, 30]]) {
      c.fillStyle = '#8a7a5a'; rr(c, x, y, w, h, 10); c.fill(); c.fillStyle = '#9fae9a'; rr(c, x + 3, y + 3, w - 6, h - 6, 8); c.fill();
      c.fillStyle = 'rgba(255,255,255,.95)'; for (let k = 0; k < w / 12; k++) { ell(c, x + 8 + k * 12, y + h * .4 + r() * 6, 9, 5 + r() * 3); c.fill(); }
    }
    for (let i = 0; i < 220; i++) { c.fillStyle = 'rgba(255,255,255,' + (.5 + r() * .45).toFixed(2) + ')'; ell(c, r() * WW, 692 + r() * 302, 6 + r() * 22, 2 + r() * 5); c.fill(); }
    c.fillStyle = 'rgba(120,125,135,.25)'; for (let i = 0; i < 40; i++) { const x0 = r() * WW, y0 = 700 + r() * 280, d = r() < .5 ? 1 : -1; for (let k = 0; k < 6; k++) { ell(c, x0 + k * 12 * d, y0 + (k % 2) * 5, 2.2, 1.4); c.fill(); } }
    // đường đi bộ ven suối
    c.fillStyle = '#c9c4b8'; c.fillRect(0, 1000, WW, 44);
    c.strokeStyle = 'rgba(110,100,85,.25)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 30) { c.beginPath(); c.moveTo(x, 1000); c.lineTo(x, 1044); c.stroke(); } c.beginPath(); c.moveTo(0, 1022); c.lineTo(WW, 1022); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 90; i++) { ell(c, r() * WW, 1002 + r() * 40, 4 + r() * 10, 1.6 + r() * 2); c.fill(); }
    c.fillStyle = '#9a958a'; c.fillRect(0, 1042, WW, 4);
    // bờ đá
    c.fillStyle = '#8f949b'; c.fillRect(0, 1046, WW, GHR - 1042);
    for (let i = 0; i < 260; i++) { c.fillStyle = ['#80868e', '#a4a9b0', '#b8bcc2'][(r() * 3) | 0]; rr(c, r() * WW, 1048 + r() * 28, 14 + r() * 16, 8 + r() * 6, 3); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 70; i++) { ell(c, r() * WW, 1048 + r() * 6, 6 + r() * 10, 2); c.fill(); }
    // suối Cheonggyecheon: nước trong, viền băng mỏng, đá bước
    const wv = c.createLinearGradient(0, GHR, 0, WH); wv.addColorStop(0, '#6fb6c6'); wv.addColorStop(1, '#3f7f96'); c.fillStyle = wv; c.fillRect(0, GHR, WW, WH - GHR);
    c.fillStyle = 'rgba(235,248,255,.6)'; c.fillRect(0, GHR, WW, 6);
    c.strokeStyle = 'rgba(255,255,255,.26)'; c.lineWidth = 1.6; for (let i = 0; i < 150; i++) { const x = r() * WW, y = GHR + 14 + r() * (WH - GHR - 20); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 7, y - 3, x + 14, y); c.stroke(); }
    for (const x0 of [400, 1100, 1800]) for (let k = 0; k < 7; k++) { const x = x0 + k * 30, y = 1100 + k * 16; c.fillStyle = '#9aa0a8'; ell(c, x, y, 13, 6); c.fill(); c.fillStyle = '#c0c4cb'; ell(c, x - 2, y - 2, 9, 3.4); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; ell(c, x - 2, y - 3, 6, 1.8); c.fill(); }
    // mũi tên về Sokcho và đi Boseong
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Boseong mùa xuân: trời xanh có mây, núi xa lốm đốm đỗ quyên hồng, đồi chè xếp tầng phía sau; đường đất phía bắc, đường quê trải nhựa có vạch vàng;
  // đồi chè trên nền đất đỏ có ba lối đất, cỏ phía tây và phía đông; đường đất ven suối, suối trong có đá cuội
  function groundBoseong(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 300); sky.addColorStop(0, '#6fb8ea'); sky.addColorStop(1, '#d4ecf8');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 300);
    for (let i = 0; i < 7; i++) { const x = r() * WW, y = 40 + r() * 120, w = 70 + r() * 90; c.fillStyle = 'rgba(255,255,255,.92)'; ell(c, x, y, w, w * .24); c.fill(); ell(c, x + w * .3, y - w * .14, w * .5, w * .22); c.fill(); ell(c, x - w * .35, y - w * .06, w * .36, w * .16); c.fill(); }
    // núi xa, lốm đốm đỗ quyên
    const far = x => 210 + Math.sin(x / 260) * 34 + Math.sin(x / 90) * 8 - Math.max(0, 60 - Math.abs(x - 1700) / 8);
    c.fillStyle = '#8fb39a'; c.beginPath(); c.moveTo(0, 320); for (let x = 0; x <= WW; x += 12) c.lineTo(x, far(x)); c.lineTo(WW, 320); c.closePath(); c.fill();
    for (let i = 0; i < 240; i++) { const x = r() * WW, y = far(x) + 6 + r() * (300 - far(x)); c.fillStyle = r() < .5 ? 'rgba(236,110,170,.55)' : 'rgba(120,160,120,.6)'; ell(c, x, y, 3 + r() * 6, 1.6 + r() * 2); c.fill(); }
    // đồi chè xếp tầng phía sau: các đường đồng mức xanh
    const hill = x => 262 + Math.sin(x / 340 + 1) * 22 + Math.sin(x / 120) * 6;
    c.fillStyle = '#4f9a4a'; c.beginPath(); c.moveTo(0, 492); for (let x = 0; x <= WW; x += 12) c.lineTo(x, hill(x)); c.lineTo(WW, 492); c.closePath(); c.fill();
    for (let k = 0; k < 14; k++) {
      const t0 = k / 13; c.strokeStyle = k % 2 ? '#3f8a3e' : '#6cb85a'; c.lineWidth = 5 + t0 * 4; c.lineCap = 'round';
      c.beginPath(); for (let x = 0; x <= WW; x += 16) { const y = hill(x) + 10 + t0 * (480 - hill(x)) + Math.sin(x / 70 + k * 1.3) * (3 + t0 * 3); if (x === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke();
    }
    c.fillStyle = 'rgba(190,230,110,.35)'; for (let i = 0; i < 260; i++) { const x = r() * WW, y = hill(x) + 14 + r() * (474 - hill(x)); ell(c, x, y, 3 + r() * 5, 1.4); c.fill(); }
    // đường đất phía bắc
    c.fillStyle = '#d9b98a'; c.fillRect(0, 490, WW, 110);
    for (let i = 0; i < 260; i++) { c.fillStyle = ['#c9a674', '#e6c99c', '#bf9a66'][(r() * 3) | 0]; ell(c, r() * WW, 494 + r() * 102, 2 + r() * 4, 1 + r() * 1.6); c.fill(); }
    c.fillStyle = '#7ab84a'; for (let x = 0; x < WW; x += 8) { const h = 3 + r() * 5; c.fillRect(x + r() * 4, 492 - h * .2, 2, h); }
    c.fillStyle = '#a89070'; c.fillRect(0, 598, WW, 6);
    // đường quê trải nhựa, vạch vàng giữa
    c.fillStyle = '#5a5f68'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 140; i++) { ell(c, r() * WW, 608 + r() * 68, 4 + r() * 10, 1.2 + r() * 1.6); c.fill(); }
    c.strokeStyle = '#ffd24a'; c.lineWidth = 2.4; c.setLineDash([30, 18]); c.beginPath(); c.moveTo(0, 642); c.lineTo(WW, 642); c.stroke(); c.setLineDash([]);
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; for (const y of [610, 674]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.fillStyle = '#a89070'; c.fillRect(0, 680, WW, 6);
    // khu ruộng: đất đỏ dưới đồi chè, cỏ phía tây và phía đông
    c.fillStyle = '#b8794a'; c.fillRect(0, 686, WW, 354);
    for (let i = 0; i < 420; i++) { c.fillStyle = ['#a86a3e', '#c98a58', '#9a5e36'][(r() * 3) | 0]; ell(c, r() * WW, 690 + r() * 346, 2 + r() * 5, 1 + r() * 2); c.fill(); }
    const grass = (x0, x1) => { c.fillStyle = '#86c45a'; c.fillRect(x0, 686, x1 - x0, 354); for (let i = 0; i < (x1 - x0) * .5; i++) { c.fillStyle = r() < .5 ? '#74b04a' : '#9ad26a'; ell(c, x0 + r() * (x1 - x0), 690 + r() * 346, 3 + r() * 6, 1.4 + r() * 2); c.fill(); } };
    grass(0, 520); grass(1980, WW);
    c.fillStyle = '#ffffff'; for (let i = 0; i < 70; i++) { const x = r() < .5 ? r() * 510 : 1990 + r() * 400, y = 700 + r() * 330; circ(c, x, y, 1.8); c.fill(); c.fillStyle = r() < .5 ? '#ffd24a' : '#ffffff'; }
    // ba lối đất giữa các khoảnh chè
    for (const [x0, x1] of [[790, 870], [1210, 1290], [1630, 1710]]) { c.fillStyle = '#d9b98a'; c.fillRect(x0, 686, x1 - x0, 354); c.fillStyle = '#c9a674'; for (let i = 0; i < 40; i++) { ell(c, x0 + 6 + r() * (x1 - x0 - 12), 690 + r() * 346, 2 + r() * 3, 1 + r()); c.fill(); } }
    // bóng luống chè và mương nhỏ giữa các luống
    c.fillStyle = 'rgba(80,40,20,.18)'; for (const y of [760, 820, 880, 940, 1000]) for (const [x0, x1] of [[530, 790], [870, 1210], [1290, 1630], [1710, 1970]]) { c.fillRect(x0, y + 4, x1 - x0, 6); }
    // đường đất ven suối
    c.fillStyle = '#d9b98a'; c.fillRect(0, 1040, WW, 40);
    for (let i = 0; i < 120; i++) { c.fillStyle = ['#c9a674', '#e6c99c'][(r() * 2) | 0]; ell(c, r() * WW, 1044 + r() * 32, 2 + r() * 4, 1 + r() * 1.4); c.fill(); }
    c.fillStyle = '#9a8a72'; c.fillRect(0, BSR - 6, WW, 6);
    // suối trong, đá cuội
    const wv = c.createLinearGradient(0, BSR, 0, WH); wv.addColorStop(0, '#7fcbe0'); wv.addColorStop(1, '#3f95b0'); c.fillStyle = wv; c.fillRect(0, BSR, WW, WH - BSR);
    for (let i = 0; i < 90; i++) { const x = r() * WW, y = BSR + 20 + r() * (WH - BSR - 30); c.fillStyle = 'rgba(160,140,110,.45)'; ell(c, x, y, 6 + r() * 10, 3 + r() * 4); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.6; for (let i = 0; i < 160; i++) { const x = r() * WW, y = BSR + 10 + r() * (WH - BSR - 16); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 7, y - 3, x + 14, y); c.stroke(); }
    for (let i = 0; i < 40; i++) { const x = r() * WW; c.fillStyle = ['#a0a8b0', '#c0b8a8', '#8a9098'][(r() * 3) | 0]; ell(c, x, BSR + 2 + r() * 6, 8 + r() * 10, 4 + r() * 3); c.fill(); }
    // mũi tên về Seoul và đi Paju
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Paju mùa mưa: trời xám nhiều mây, núi xa mờ sương, dãy nhà thấp phía sau; vỉa hè lát đá ướt có vũng nước nhỏ, đường nhựa ướt bóng phản chiếu đèn;
  // quảng trường lát đá ướt, bồn cỏ hai bên, vũng nước lớn; lối gỗ ven đầm có cọc và dây thừng; đầm lau sậy nước xám xanh
  function groundPaju(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 330); sky.addColorStop(0, '#7d8896'); sky.addColorStop(1, '#c3cad2');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 330);
    for (let i = 0; i < 9; i++) { const x = r() * WW, y = 30 + r() * 140, w = 120 + r() * 140; c.fillStyle = 'rgba(90,100,115,.55)'; ell(c, x, y, w, w * .22); c.fill(); ell(c, x + w * .35, y - w * .12, w * .5, w * .2); c.fill(); c.fillStyle = 'rgba(150,160,172,.5)'; ell(c, x - w * .3, y + w * .05, w * .4, w * .12); c.fill(); }
    // núi xa mờ sương
    const far = x => 236 + Math.sin(x / 300) * 28 + Math.sin(x / 110) * 8;
    c.fillStyle = '#8f9ba6'; c.beginPath(); c.moveTo(0, 340); for (let x = 0; x <= WW; x += 12) c.lineTo(x, far(x)); c.lineTo(WW, 340); c.closePath(); c.fill();
    c.fillStyle = 'rgba(200,208,216,.55)'; c.fillRect(0, 282, WW, 48);
    // dãy nhà thấp mái bằng phía sau, hàng cây ướt
    for (let x = -20; x < WW; ) { const w = 60 + r() * 80, h = 70 + r() * 80; c.fillStyle = ['#9aa0a6', '#a8968a', '#8a9098', '#b0a89a'][(r() * 4) | 0]; c.fillRect(x, 410 - h, w, h + 80); c.fillStyle = 'rgba(60,70,80,.22)'; for (let y = 420 - h; y < 470; y += 16) c.fillRect(x + 6, y, w - 12, 5); c.fillStyle = 'rgba(255,220,150,.25)'; for (let k = 0; k < 3; k++) if (r() < .4) c.fillRect(x + 8 + r() * (w - 24), 424 - h + ((r() * 3) | 0) * 16, 12, 5); x += w + 6 + r() * 30; }
    c.fillStyle = 'rgba(190,198,206,.42)'; c.fillRect(0, 330, WW, 160);
    for (let i = 0; i < 80; i++) { const x = r() * WW, y = 472 + r() * 14; c.fillStyle = r() < .5 ? '#3f6a46' : '#4f7a50'; ell(c, x, y, 18 + r() * 20, 12 + r() * 8); c.fill(); }
    // vỉa hè lát đá ướt phía bắc
    c.fillStyle = '#9aa0a6'; c.fillRect(0, 490, WW, 110);
    c.strokeStyle = 'rgba(70,78,88,.32)'; c.lineWidth = 1.2;
    for (let y = 508; y < 600; y += 18) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    for (let y = 490, row = 0; y < 598; y += 18, row++) for (let x = (row % 2) * 24; x < WW; x += 48) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, Math.min(598, y + 18)); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 160; i++) { ell(c, r() * WW, 494 + r() * 102, 10 + r() * 24, 1.4 + r() * 2); c.fill(); }
    for (let i = 0; i < 10; i++) { const x = 100 + r() * (WW - 200), y = 534 + r() * 52; c.fillStyle = 'rgba(110,130,150,.55)'; ell(c, x, y, 20 + r() * 26, 5 + r() * 4); c.fill(); c.fillStyle = 'rgba(225,232,240,.4)'; ell(c, x - 4, y - 1, 10, 1.6); c.fill(); }
    c.fillStyle = '#6b7078'; c.fillRect(0, 598, WW, 6);
    // đường nhựa ướt bóng, vệt đèn phản chiếu
    c.fillStyle = '#3e434b'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 170; i++) { ell(c, r() * WW, 608 + r() * 68, 6 + r() * 14, 1 + r() * 1.4); c.fill(); }
    for (const x of [1110, 1790]) { const g = c.createLinearGradient(0, 604, 0, 680); g.addColorStop(0, 'rgba(255,226,160,.32)'); g.addColorStop(1, 'rgba(255,226,160,0)'); c.fillStyle = g; c.fillRect(x - 7, 604, 14, 76); }
    for (const [x, col] of [[680, 'rgba(255,214,150,.3)'], [960, 'rgba(255,200,140,.26)'], [1320, 'rgba(255,214,150,.34)'], [1960, 'rgba(150,210,235,.24)']]) { c.fillStyle = col; for (let k = 0; k < 16; k++) { ell(c, x - 70 + r() * 140, 610 + r() * 64, 6 + r() * 16, 1 + r() * 1.2); c.fill(); } }
    c.strokeStyle = '#d9b84a'; c.lineWidth = 2.4; c.setLineDash([30, 18]); c.beginPath(); c.moveTo(0, 642); c.lineTo(WW, 642); c.stroke(); c.setLineDash([]);
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; for (const y of [610, 674]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.fillStyle = '#6b7078'; c.fillRect(0, 680, WW, 6);
    // quảng trường lát đá ướt
    c.fillStyle = '#a4a8ac'; c.fillRect(0, 686, WW, 354);
    for (let y = 686; y < 1040; y += 40) for (let x = 0; x < WW; x += 40) if (r() < .32) { c.fillStyle = r() < .5 ? 'rgba(80,90,100,.08)' : 'rgba(255,255,255,.07)'; c.fillRect(x, y, 40, Math.min(40, 1040 - y)); }
    c.strokeStyle = 'rgba(80,88,96,.26)'; c.lineWidth = 1.2; for (let y = 726; y < 1040; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } for (let x = 0; x < WW; x += 40) { c.beginPath(); c.moveTo(x, 686); c.lineTo(x, 1040); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < 200; i++) { ell(c, r() * WW, 690 + r() * 346, 12 + r() * 26, 1.4 + r() * 2); c.fill(); }
    // bồn cỏ ướt hai bên
    const grass = (x0, x1) => { c.fillStyle = '#5f8f4a'; c.fillRect(x0, 686, x1 - x0, 354); for (let i = 0; i < (x1 - x0) * .5; i++) { c.fillStyle = r() < .5 ? '#4f7f3e' : '#6f9f56'; ell(c, x0 + r() * (x1 - x0), 690 + r() * 346, 3 + r() * 6, 1.4 + r() * 2); c.fill(); } c.fillStyle = '#8a8f96'; c.fillRect(x0 === 0 ? x1 - 4 : x0, 686, 4, 354); };
    grass(0, 420); grass(2000, WW);
    // vũng nước lớn giữa quảng trường
    c.fillStyle = 'rgba(60,70,80,.25)'; ell(c, 860, 902, 76, 25); c.fill();
    c.fillStyle = '#6f8494'; ell(c, 860, 900, 72, 22); c.fill(); c.fillStyle = '#8ea4b4'; ell(c, 852, 897, 56, 14); c.fill();
    c.fillStyle = 'rgba(230,236,244,.55)'; ell(c, 836, 894, 22, 2.4); c.fill(); ell(c, 880, 902, 14, 1.8); c.fill();
    for (const [x, y, w] of [[1300, 960, 34], [620, 1000, 26], [1700, 740, 30], [2100, 1010, 22]]) { c.fillStyle = '#7a8e9c'; ell(c, x, y, w, w * .3); c.fill(); c.fillStyle = 'rgba(230,236,244,.45)'; ell(c, x - w * .2, y - 1, w * .35, 1.6); c.fill(); }
    // lối gỗ ven đầm
    c.fillStyle = '#8a6a4a'; c.fillRect(0, 1040, WW, 46);
    c.strokeStyle = 'rgba(60,40,20,.35)'; c.lineWidth = 1.4; for (let x = 0; x < WW; x += 14) { c.beginPath(); c.moveTo(x, 1040); c.lineTo(x, 1086); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(0, 1042, WW, 3); c.fillStyle = 'rgba(40,30,20,.3)'; c.fillRect(0, 1082, WW, 4);
    // đầm lau sậy
    const wv = c.createLinearGradient(0, PJR, 0, WH); wv.addColorStop(0, '#6f8a84'); wv.addColorStop(1, '#4a6660'); c.fillStyle = wv; c.fillRect(0, PJR - 4, WW, WH - PJR + 4);
    for (let i = 0; i < 40; i++) { const x = r() * WW, y = PJR + 30 + r() * 170; c.fillStyle = r() < .5 ? '#4f7a46' : '#5f8a50'; ell(c, x, y, 7 + r() * 6, 3 + r() * 2); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 1.2; for (let i = 0; i < 120; i++) { const x = r() * WW, y = PJR + 14 + r() * 190, w = 3 + r() * 9; ell(c, x, y, w, w * .32); c.stroke(); }
    for (let i = 0; i < 70; i++) { const x = r() * WW, y = PJR + 60 + r() * 150; c.strokeStyle = r() < .5 ? '#8a8a5a' : '#a89a6a'; c.lineWidth = 1.4; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x + k * 3, y); c.lineTo(x + k * 3 + (k - 1.5) * 2, y - 22 - k * 3); c.stroke(); } c.fillStyle = '#c9b88a'; ell(c, x + 4, y - 30, 2, 6); c.fill(); }
    // cọc và dây thừng mép lối gỗ
    c.strokeStyle = '#c9b48a'; c.lineWidth = 1.6; c.beginPath(); for (let x = 20; x < WW; x += 80) { c.moveTo(x, 1074); c.quadraticCurveTo(x + 40, 1082, x + 80, 1074); } c.stroke();
    c.fillStyle = '#5a4030'; for (let x = 20; x < WW; x += 80) { c.fillRect(x - 3, 1070, 6, 20); c.fillStyle = '#7a5a40'; c.fillRect(x - 3, 1070, 6, 3); c.fillStyle = '#5a4030'; }
    // mũi tên về Boseong và đi Ulsan
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Ulsan cuối hè: trời xanh nắng gắt, mây tích trắng, núi xa, đường chân trời cảng công nghiệp có cần cẩu, bồn chứa tròn và thân tàu;
  // vỉa hè lát gạch sáng, đường nhựa khô có vạch qua đường, quảng trường đá sáng, bồn cỏ phía tây, nền rừng tre phía đông, đường chạy bộ đỏ, lan can và sông Taehwa xanh lam
  function groundUlsan(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 330); sky.addColorStop(0, '#4f9fe6'); sky.addColorStop(1, '#bfe2f6');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 330);
    for (let i = 0; i < 8; i++) { const x = r() * WW, y = 50 + r() * 120, w = 70 + r() * 90; c.fillStyle = 'rgba(255,255,255,.92)'; ell(c, x, y, w, w * .3); c.fill(); circ(c, x - w * .3, y - w * .18, w * .32); c.fill(); circ(c, x + w * .1, y - w * .3, w * .4); c.fill(); circ(c, x + w * .45, y - w * .12, w * .28); c.fill(); c.fillStyle = 'rgba(190,210,230,.5)'; ell(c, x, y + w * .16, w * .9, w * .1); c.fill(); }
    // núi xa
    const far = x => 250 + Math.sin(x / 260) * 26 + Math.sin(x / 90) * 6;
    c.fillStyle = '#7fa8b8'; c.beginPath(); c.moveTo(0, 340); for (let x = 0; x <= WW; x += 12) c.lineTo(x, far(x)); c.lineTo(WW, 340); c.closePath(); c.fill();
    // đường chân trời cảng: cần cẩu, bồn chứa tròn, ống khói, thân tàu
    c.fillStyle = '#93abbb';
    for (let x = 30; x < WW; x += 210 + r() * 120) {
      const k = (r() * 4) | 0;
      if (k === 0) { c.fillRect(x, 220, 8, 110); c.fillRect(x + 70, 220, 8, 110); c.fillRect(x - 14, 210, 106, 12); c.fillRect(x + 60, 196, 40, 14); }
      else if (k === 1) { for (let j = 0; j < 3; j++) { circ(c, x + j * 44, 312, 20); c.fill(); c.fillRect(x + j * 44 - 14, 312, 28, 20); } }
      else if (k === 2) { c.fillRect(x, 230, 12, 100); c.fillRect(x + 30, 250, 10, 80); c.fillStyle = 'rgba(255,255,255,.55)'; circ(c, x + 6, 222, 9); c.fill(); circ(c, x + 14, 210, 11); c.fill(); c.fillStyle = '#93abbb'; }
      else { c.beginPath(); c.moveTo(x, 300); c.lineTo(x + 150, 300); c.lineTo(x + 140, 330); c.lineTo(x + 8, 330); c.closePath(); c.fill(); c.fillRect(x + 100, 276, 34, 24); }
    }
    c.fillStyle = '#a3bccb'; c.fillRect(0, 326, WW, 164);
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, 326, WW, 24);
    for (let x = -20; x < WW; ) { const w = 50 + r() * 70, h = 50 + r() * 70; c.fillStyle = ['#c8c4bc', '#b8c0c8', '#d0c8b8', '#a8b4be'][(r() * 4) | 0]; c.fillRect(x, 420 - h, w, h + 70); c.fillStyle = 'rgba(70,100,130,.25)'; for (let y = 428 - h; y < 470; y += 14) c.fillRect(x + 5, y, w - 10, 5); x += w + 8 + r() * 30; }
    for (let i = 0; i < 80; i++) { const x = r() * WW, y = 472 + r() * 14; c.fillStyle = r() < .5 ? '#3f8a3a' : '#5aa04a'; ell(c, x, y, 18 + r() * 20, 12 + r() * 8); c.fill(); }
    // vỉa hè lát gạch sáng phía bắc
    c.fillStyle = '#d8cfbf'; c.fillRect(0, 490, WW, 110);
    c.strokeStyle = 'rgba(140,128,110,.3)'; c.lineWidth = 1.2;
    for (let y = 508; y < 600; y += 18) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    for (let y = 490, row = 0; y < 598; y += 18, row++) for (let x = (row % 2) * 24; x < WW; x += 48) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, Math.min(598, y + 18)); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 90; i++) { c.fillRect(((r() * WW / 48) | 0) * 48 + 1, 491 + ((r() * 6) | 0) * 18, 46, 17); }
    c.fillStyle = '#9a948a'; c.fillRect(0, 598, WW, 6);
    // đường nhựa khô, vạch qua đường trước viện ô tô và bảo tàng
    c.fillStyle = '#50555d'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 160; i++) { ell(c, r() * WW, 608 + r() * 68, 6 + r() * 12, 1 + r()); c.fill(); }
    c.strokeStyle = '#e0b83a'; c.lineWidth = 2.4; c.setLineDash([30, 18]); c.beginPath(); c.moveTo(0, 642); c.lineTo(WW, 642); c.stroke(); c.setLineDash([]);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (const y of [610, 674]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.82)'; for (const cx of [1180, 1720]) for (let y = 614; y < 672; y += 12) c.fillRect(cx - 34, y, 68, 7);
    c.fillStyle = '#9a948a'; c.fillRect(0, 680, WW, 6);
    // quảng trường đá sáng
    c.fillStyle = '#e2dccf'; c.fillRect(0, 686, WW, 354);
    for (let y = 686; y < 1040; y += 40) for (let x = 0; x < WW; x += 40) if (r() < .3) { c.fillStyle = r() < .5 ? 'rgba(150,130,100,.08)' : 'rgba(255,255,255,.18)'; c.fillRect(x, y, 40, Math.min(40, 1040 - y)); }
    c.strokeStyle = 'rgba(150,138,118,.26)'; c.lineWidth = 1.2; for (let y = 726; y < 1040; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } for (let x = 0; x < WW; x += 40) { c.beginPath(); c.moveTo(x, 686); c.lineTo(x, 1040); c.stroke(); }
    // bồn cỏ phía tây và nền rừng tre phía đông
    c.fillStyle = '#6aa84f'; c.fillRect(0, 686, 300, 354); for (let i = 0; i < 160; i++) { c.fillStyle = r() < .5 ? '#5a9a42' : '#7ab85a'; ell(c, r() * 300, 690 + r() * 346, 3 + r() * 6, 1.4 + r() * 2); c.fill(); } c.fillStyle = '#b8ae9c'; c.fillRect(296, 686, 4, 354);
    c.fillStyle = '#4f8a3a'; c.fillRect(1890, 686, WW - 1890, 354); for (let i = 0; i < 260; i++) { c.fillStyle = ['#3f7a2e', '#6a9a3a', '#a89a5a'][(r() * 3) | 0]; c.save(); c.translate(1890 + r() * (WW - 1890), 690 + r() * 346); c.rotate(r() * 3); ell(c, 0, 0, 5 + r() * 4, 1.4); c.fill(); c.restore(); } c.fillStyle = '#b8ae9c'; c.fillRect(1890, 686, 4, 354);
    c.fillStyle = '#d8c8a4'; c.fillRect(1894, 906, WW - 1894, 84); c.fillStyle = 'rgba(140,120,80,.25)'; for (let i = 0; i < 90; i++) { ell(c, 1894 + r() * (WW - 1894), 910 + r() * 76, 3 + r() * 4, 1.2); c.fill(); }
    // bóng nắng lốm đốm dưới tán tre
    c.fillStyle = 'rgba(255,250,200,.18)'; for (let i = 0; i < 50; i++) { ell(c, 1900 + r() * (WW - 1900), 700 + r() * 330, 6 + r() * 10, 3 + r() * 4); c.fill(); }
    // đường chạy bộ đỏ
    c.fillStyle = '#c8644a'; c.fillRect(0, 1040, WW, 46);
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; for (const y of [1044, 1063, 1082]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 120; i++) { c.fillRect(r() * WW, 1046 + r() * 36, 2, 2); }
    // sông Taehwa
    const wv = c.createLinearGradient(0, ULR, 0, WH); wv.addColorStop(0, '#4fb0cc'); wv.addColorStop(1, '#2f7f9e'); c.fillStyle = wv; c.fillRect(0, ULR - 4, WW, WH - ULR + 4);
    c.strokeStyle = 'rgba(255,255,255,.38)'; c.lineWidth = 1.4; for (let i = 0; i < 140; i++) { const x = r() * WW, y = ULR + 14 + r() * 190, w = 4 + r() * 12; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 3, x + w, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 60; i++) { ell(c, r() * WW, ULR + 10 + r() * 200, 3 + r() * 5, 1); c.fill(); }
    // lan can thép mép đường chạy
    c.fillStyle = '#8a95a3'; for (let x = 20; x < WW; x += 60) c.fillRect(x - 2, 1072, 4, 18);
    c.fillStyle = '#b8c2cc'; c.fillRect(0, 1070, WW, 4); c.fillStyle = '#8a95a3'; c.fillRect(0, 1080, WW, 2);
    // mũi tên về Paju và đi Sejong
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Sejong đầu thu: trời xanh cao, mây ti mỏng, núi xa, dãy chung cư cao tầng mới, hàng cây lấm tấm vàng;
  // vỉa hè đá xám, đường có làn xe buýt riêng sơn đỏ viền xanh, công viên hồ: bãi cỏ, quảng trường lát gạch, thảm cao su sân chơi, hồ có bờ gỗ và lau sậy;
  // đường đi bộ và đường xe đạp xanh ven sông, lan can, sông Geum rộng với cầu đi bộ tròn hình chữ ㅇ
  function groundSejong(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 330); sky.addColorStop(0, '#3f8fe0'); sky.addColorStop(1, '#cde6f6');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 330);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineCap = 'round'; for (let i = 0; i < 16; i++) { const x = r() * WW, y = 40 + r() * 150, w = 60 + r() * 140; c.lineWidth = 2 + r() * 4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w * .5, y - 8 - r() * 8, x + w, y - 4); c.stroke(); } c.lineCap = 'butt';
    // núi xa
    const far = x => 262 + Math.sin(x / 300) * 22 + Math.sin(x / 110) * 7;
    c.fillStyle = '#86aab0'; c.beginPath(); c.moveTo(0, 340); for (let x = 0; x <= WW; x += 12) c.lineTo(x, far(x)); c.lineTo(WW, 340); c.closePath(); c.fill();
    // dãy chung cư cao tầng mới
    for (let x = 10; x < WW; x += 70 + r() * 60) { const w = 40 + r() * 20, h = 110 + r() * 70; c.fillStyle = ['#c9d2da', '#d6dce2', '#bcc8d2'][(r() * 3) | 0]; c.fillRect(x, 330 - h, w, h + 10); c.fillStyle = 'rgba(80,110,140,.22)'; for (let y = 338 - h; y < 330; y += 9) c.fillRect(x + 4, y, w - 8, 3); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x, 330 - h, 4, h); }
    c.fillStyle = '#a8bcc4'; c.fillRect(0, 326, WW, 164);
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(0, 326, WW, 24);
    for (let x = -20; x < WW; ) { const w = 50 + r() * 70, h = 40 + r() * 60; c.fillStyle = ['#e0dcd4', '#c8d0d8', '#d8d0c4', '#b8c4cc'][(r() * 4) | 0]; c.fillRect(x, 420 - h, w, h + 70); c.fillStyle = 'rgba(70,100,130,.22)'; for (let y = 428 - h; y < 470; y += 14) c.fillRect(x + 5, y, w - 10, 5); x += w + 8 + r() * 30; }
    for (let i = 0; i < 90; i++) { const x = r() * WW, y = 472 + r() * 14; c.fillStyle = ['#5a8a3a', '#7aa444', '#c8b84a', '#e8a03a'][(r() * 4) | 0]; ell(c, x, y, 18 + r() * 20, 12 + r() * 8); c.fill(); }
    // vỉa hè đá xám phía bắc
    c.fillStyle = '#d4d4d0'; c.fillRect(0, 490, WW, 110);
    c.strokeStyle = 'rgba(110,110,105,.28)'; c.lineWidth = 1.2;
    for (let y = 512; y < 600; y += 22) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    for (let y = 490, row = 0; y < 598; y += 22, row++) for (let x = (row % 2) * 30; x < WW; x += 60) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, Math.min(598, y + 22)); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 90; i++) { c.fillRect(((r() * WW / 60) | 0) * 60 + 1, 491 + ((r() * 5) | 0) * 22, 58, 21); }
    c.fillStyle = 'rgba(232,145,58,.7)'; for (let i = 0; i < 60; i++) { c.save(); c.translate(r() * WW, 496 + r() * 100); c.rotate(r() * 3); ell(c, 0, 0, 3, 1.6); c.fill(); c.restore(); }
    c.fillStyle = '#9a9a94'; c.fillRect(0, 598, WW, 6);
    // đường: làn xe buýt riêng phía bắc sơn đỏ, vạch xanh; vạch qua đường trước văn phòng luật và trạm xe đạp
    c.fillStyle = '#4a4f57'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(176,72,58,.55)'; c.fillRect(0, 612, WW, 28);
    c.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 160; i++) { ell(c, r() * WW, 608 + r() * 68, 6 + r() * 12, 1 + r()); c.fill(); }
    c.strokeStyle = '#3f8ee0'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, 640); c.lineTo(WW, 640); c.stroke();
    c.strokeStyle = '#e0b83a'; c.lineWidth = 2; for (const y of [644, 648]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (const y of [609, 675]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.85)'; for (const cx of [920, 1560]) for (let y = 614; y < 672; y += 12) c.fillRect(cx - 34, y, 68, 7);
    c.fillStyle = '#9a9a94'; c.fillRect(0, 680, WW, 6);
    // công viên: bãi cỏ phía tây và quanh hồ, quảng trường lát gạch ở giữa
    c.fillStyle = '#86ac4a'; c.fillRect(0, 686, WW, 354);
    for (let i = 0; i < 520; i++) { c.fillStyle = ['#76a042', '#98b852', '#b8b858', '#6a9a3a'][(r() * 4) | 0]; ell(c, r() * WW, 690 + r() * 346, 3 + r() * 6, 1.4 + r() * 2); c.fill(); }
    c.fillStyle = '#e6ddd0'; c.fillRect(640, 686, 1080, 354);
    for (let y = 686; y < 1040; y += 36) for (let x = 640; x < 1720; x += 36) if (r() < .3) { c.fillStyle = r() < .5 ? 'rgba(170,120,90,.1)' : 'rgba(255,255,255,.2)'; c.fillRect(x, y, 36, Math.min(36, 1040 - y)); }
    c.strokeStyle = 'rgba(150,130,110,.26)'; c.lineWidth = 1.2; for (let y = 722; y < 1040; y += 36) { c.beginPath(); c.moveTo(640, y); c.lineTo(1720, y); c.stroke(); } for (let x = 640; x <= 1720; x += 36) { c.beginPath(); c.moveTo(x, 686); c.lineTo(x, 1040); c.stroke(); }
    c.fillStyle = '#c4b8a4'; c.fillRect(636, 686, 4, 354); c.fillRect(1720, 686, 4, 354);
    // lối đi lát đá trên bãi cỏ
    strokePath(c, [[0, 1000], [180, 1010], [380, 900], [560, 880], [640, 900]], 30, '#d8cfbf'); strokePath(c, [[0, 1000], [180, 1010], [380, 900], [560, 880], [640, 900]], 22, '#e6ddd0');
    strokePath(c, [[1720, 960], [1840, 990], [2120, 1000], [2400, 990]], 30, '#d8cfbf'); strokePath(c, [[1720, 960], [1840, 990], [2120, 1000], [2400, 990]], 22, '#e6ddd0');
    strokePath(c, [[1720, 740], [1900, 752], [2120, 760], [2400, 756]], 30, '#d8cfbf'); strokePath(c, [[1720, 740], [1900, 752], [2120, 760], [2400, 756]], 22, '#e6ddd0');
    // lá vàng cam rơi trên cỏ và gạch
    for (let i = 0; i < 160; i++) { c.fillStyle = r() < .5 ? 'rgba(242,193,78,.8)' : 'rgba(232,145,58,.75)'; c.save(); c.translate(r() * WW, 690 + r() * 346); c.rotate(r() * 3); ell(c, 0, 0, 3.4, 1.8); c.fill(); c.restore(); }
    // thảm cao su sân chơi
    c.fillStyle = '#e8a050'; rr(c, 1160, 770, 280, 196, 18); c.fill(); c.fillStyle = '#4fb0a0'; rr(c, 1172, 782, 256, 172, 14); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 40; i++) { circ(c, 1180 + r() * 240, 790 + r() * 156, 1 + r() * 2); c.fill(); }
    c.fillStyle = '#ffd24a'; for (const [x, y] of [[1220, 930], [1380, 940], [1300, 800]]) { circ(c, x, y, 9); c.fill(); }
    // hồ công viên: bờ gỗ, nước xanh, lau sậy, lá súng
    c.fillStyle = '#9a7a52'; ell(c, SJL.x, SJL.y, SJL.rx + 12, SJL.ry + 10); c.fill();
    c.strokeStyle = 'rgba(70,50,30,.35)'; c.lineWidth = 1.2; for (let k = 0; k < 64; k++) { const a = k * TAU / 64; c.beginPath(); c.moveTo(SJL.x + Math.cos(a) * SJL.rx, SJL.y + Math.sin(a) * SJL.ry); c.lineTo(SJL.x + Math.cos(a) * (SJL.rx + 12), SJL.y + Math.sin(a) * (SJL.ry + 10)); c.stroke(); }
    const lk = c.createLinearGradient(0, SJL.y - SJL.ry, 0, SJL.y + SJL.ry); lk.addColorStop(0, '#5ab0d0'); lk.addColorStop(1, '#2f80a8'); c.fillStyle = lk; ell(c, SJL.x, SJL.y, SJL.rx, SJL.ry); c.fill();
    c.fillStyle = 'rgba(255,255,255,.22)'; ell(c, SJL.x - 60, SJL.y - 40, 80, 10); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.2; for (let i = 0; i < 26; i++) { const a = r() * TAU, d = r() * .8, x = SJL.x + Math.cos(a) * SJL.rx * d, y = SJL.y + Math.sin(a) * SJL.ry * d, w = 4 + r() * 10; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 3, x + w, y); c.stroke(); }
    for (let i = 0; i < 9; i++) { const a = 2.2 + r() * 1.6, x = SJL.x + Math.cos(a) * SJL.rx * .82, y = SJL.y + Math.sin(a) * SJL.ry * .8; c.fillStyle = '#4f9a3a'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 7, .4, TAU - .2); c.closePath(); c.fill(); }
    for (let i = 0; i < 22; i++) { const a = -.6 + r() * 1.4, x = SJL.x + Math.cos(a) * (SJL.rx - 6), y = SJL.y + Math.sin(a) * (SJL.ry - 4); c.strokeStyle = r() < .5 ? '#8a9a4a' : '#b8a85a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + 4); c.quadraticCurveTo(x + 2, y - 10, x + 4, y - 20 - r() * 8); c.stroke(); }
    // đường đi bộ xám và đường xe đạp xanh ven sông
    c.fillStyle = '#cfccc4'; c.fillRect(0, 1040, WW, 20); c.fillStyle = '#3f9a6a'; c.fillRect(0, 1060, WW, 26);
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.setLineDash([18, 14]); c.beginPath(); c.moveTo(0, 1073); c.lineTo(WW, 1073); c.stroke(); c.setLineDash([]);
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(0, 1060); c.lineTo(WW, 1060); c.stroke();
    // sông Geum
    const wv = c.createLinearGradient(0, SJR, 0, WH); wv.addColorStop(0, '#5aa8c8'); wv.addColorStop(1, '#3a7898'); c.fillStyle = wv; c.fillRect(0, SJR - 4, WW, WH - SJR + 4);
    c.strokeStyle = 'rgba(255,255,255,.36)'; c.lineWidth = 1.4; for (let i = 0; i < 140; i++) { const x = r() * WW, y = SJR + 14 + r() * 190, w = 4 + r() * 12; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 3, x + w, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 60; i++) { ell(c, r() * WW, SJR + 10 + r() * 200, 3 + r() * 5, 1); c.fill(); }
    // cầu đi bộ tròn Ieung: vòng tròn lớn trên các trụ, mặt cầu xám sáng, bóng trên nước
    const BX = 1700, BY = 1196, BRX = 300, BRY = 66;
    c.strokeStyle = 'rgba(20,50,70,.25)'; c.lineWidth = 16; ell(c, BX + 6, BY + 14, BRX, BRY); c.stroke();
    c.fillStyle = '#8a95a3'; for (let k = 0; k < 14; k++) { const a = k * TAU / 14 + .1, x = BX + Math.cos(a) * BRX, y = BY + Math.sin(a) * BRY; c.fillRect(x - 3, y, 6, 22 - Math.sin(a) * 6); }
    c.strokeStyle = '#6f7a88'; c.lineWidth = 16; ell(c, BX, BY + 4, BRX, BRY); c.stroke();
    c.strokeStyle = '#dfe4ea'; c.lineWidth = 12; ell(c, BX, BY, BRX, BRY); c.stroke();
    c.strokeStyle = 'rgba(120,130,145,.5)'; c.lineWidth = 1.2; ell(c, BX, BY, BRX - 4, BRY - 3); c.stroke(); ell(c, BX, BY, BRX + 4, BRY + 3); c.stroke();
    c.fillStyle = '#b8c2cc'; c.fillRect(BX - 14, SJR - 4, 28, BY - BRY - SJR + 8);
    c.fillStyle = '#f2c14e'; for (let k = 0; k < 18; k++) { const a = k * TAU / 18, x = BX + Math.cos(a) * BRX, y = BY + Math.sin(a) * BRY; circ(c, x, y, 1.6); c.fill(); }
    for (const [a, col] of [[-2.2, '#e5484d'], [-1.1, '#3f8ee0'], [.6, '#ffd24a'], [2.4, '#2bb35a']]) { const x = BX + Math.cos(a) * BRX, y = BY + Math.sin(a) * BRY; c.fillStyle = col; rr(c, x - 2.4, y - 9, 4.8, 8, 2); c.fill(); c.fillStyle = '#f0c8a8'; circ(c, x, y - 11, 2.6); c.fill(); }
    // lan can thép mép đường xe đạp
    c.fillStyle = '#8a95a3'; for (let x = 20; x < WW; x += 60) if (Math.abs(x - BX) > 20) c.fillRect(x - 2, 1072, 4, 18);
    c.fillStyle = '#b8c2cc'; c.fillRect(0, 1070, BX - 16, 4); c.fillRect(BX + 16, 1070, WW - BX - 16, 4); c.fillStyle = '#8a95a3'; c.fillRect(0, 1080, BX - 16, 2); c.fillRect(BX + 16, 1080, WW - BX - 16, 2);
    // mũi tên về Ulsan và đi Gwangju
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Gwangju cuối thu: trời xanh nhạt hơi mờ, núi Mudeung rộng phủ màu thu có cột đá trên đỉnh, phố thấp tầng, hàng cây đỏ vàng;
  // vỉa hè gạch đỏ phủ lá bạch quả, đường hai chiều vạch vàng giữa, bãi cỏ đã ngả vàng, quảng trường đá có vòng tròn quanh sân diễn,
  // lối đất và cầu gỗ ven sông, lan can gỗ, sông Yeongsan có lá trôi và lau ven bờ
  function groundGwangju(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 340); sky.addColorStop(0, '#6fa6dc'); sky.addColorStop(1, '#e4ecf0');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 340);
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 14; i++) { const x = r() * WW, y = 50 + r() * 170, w = 50 + r() * 90; ell(c, x, y, w, 10 + r() * 8); c.fill(); ell(c, x + w * .4, y - 8, w * .5, 10); c.fill(); }
    // núi xa và núi Mudeung
    const far = x => 286 + Math.sin(x / 260) * 14 + Math.sin(x / 90) * 5;
    c.fillStyle = '#a9aebc'; c.beginPath(); c.moveTo(0, 360); for (let x = 0; x <= WW; x += 12) c.lineTo(x, far(x)); c.lineTo(WW, 360); c.closePath(); c.fill();
    const mud = x => 312 - 50 * Math.exp(-(((x - 1200) / 520) ** 2)) + Math.sin(x / 70) * 3;
    c.fillStyle = '#8a6f5e'; c.beginPath(); c.moveTo(0, 360); for (let x = 0; x <= WW; x += 10) c.lineTo(x, mud(x)); c.lineTo(WW, 360); c.closePath(); c.fill();
    for (let i = 0; i < 420; i++) { const x = r() * WW, y = mud(x) + 4 + r() * (356 - mud(x)); c.fillStyle = ['#b8522a', '#c9852f', '#a86a3a', '#d9a03a', '#7a6a4a'][(r() * 5) | 0]; ell(c, x, y, 4 + r() * 7, 2 + r() * 3); c.fill(); }
    c.fillStyle = '#c8c4bc'; for (let x = 1120; x < 1290; x += 7) { const h = 8 + r() * 12; c.fillRect(x, mud(x) + 2, 4, h); } c.fillStyle = 'rgba(255,255,255,.3)'; for (let x = 1120; x < 1290; x += 14) c.fillRect(x, mud(x) + 2, 1.4, 8);
    // phố thấp tầng và chung cư
    c.fillStyle = '#b8ac9e'; c.fillRect(0, 352, WW, 138);
    for (let x = -10; x < WW; x += 60 + r() * 70) { const w = 36 + r() * 24, h = 70 + r() * 60; c.fillStyle = ['#d6d0c6', '#cbc4ba', '#c2bcb4'][(r() * 3) | 0]; c.fillRect(x, 440 - h, w, h + 40); c.fillStyle = 'rgba(80,90,110,.22)'; for (let y = 448 - h; y < 440; y += 9) c.fillRect(x + 4, y, w - 8, 3); }
    for (let x = -20; x < WW; ) { const w = 40 + r() * 60, h = 30 + r() * 40; c.fillStyle = ['#d8c8b0', '#c8b8a8', '#e0d4c0', '#b8a898'][(r() * 4) | 0]; c.fillRect(x, 462 - h, w, h + 30); c.fillStyle = ['#8a4a3a', '#5a606c', '#7a5a4a'][(r() * 3) | 0]; c.fillRect(x - 3, 462 - h - 5, w + 6, 6); c.fillStyle = 'rgba(70,80,100,.25)'; for (let y = 468 - h; y < 486; y += 12) c.fillRect(x + 5, y, w - 10, 4); x += w + 6 + r() * 26; }
    for (let i = 0; i < 100; i++) { const x = r() * WW, y = 472 + r() * 14; c.fillStyle = ['#c9452f', '#e8913a', '#e8b030', '#a85a3a', '#7a8a44'][(r() * 5) | 0]; ell(c, x, y, 16 + r() * 20, 11 + r() * 8); c.fill(); }
    // vỉa hè gạch đỏ phía bắc
    c.fillStyle = '#b8705a'; c.fillRect(0, 490, WW, 110);
    c.strokeStyle = 'rgba(90,40,30,.25)'; c.lineWidth = 1.2;
    for (let y = 508; y < 600; y += 18) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    for (let y = 490, row = 0; y < 598; y += 18, row++) for (let x = (row % 2) * 18; x < WW; x += 36) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, Math.min(598, y + 18)); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 90; i++) c.fillRect(((r() * WW / 36) | 0) * 36 + 1, 491 + ((r() * 6) | 0) * 18, 34, 17);
    for (let i = 0; i < 140; i++) { c.fillStyle = r() < .65 ? 'rgba(246,206,74,.9)' : 'rgba(217,84,47,.8)'; c.save(); c.translate(r() * WW, 494 + r() * 104); c.rotate(r() * 3); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 3.6, -.9, .9); c.closePath(); c.fill(); c.restore(); }
    c.fillStyle = '#9a9a94'; c.fillRect(0, 598, WW, 6);
    // đường hai chiều, vạch vàng đôi giữa, vạch qua đường trước Trung tâm Văn hóa và làng Chim cánh cụt
    c.fillStyle = '#4a4f57'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 160; i++) { ell(c, r() * WW, 608 + r() * 68, 6 + r() * 12, 1 + r()); c.fill(); }
    c.strokeStyle = '#e0b83a'; c.lineWidth = 2; for (const y of [639, 644]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (const y of [609, 675]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.85)'; for (const cx of [960, 1640]) for (let y = 614; y < 672; y += 12) c.fillRect(cx - 34, y, 68, 7);
    for (let i = 0; i < 50; i++) { c.fillStyle = r() < .6 ? 'rgba(246,206,74,.7)' : 'rgba(217,84,47,.65)'; c.save(); c.translate(r() * WW, 610 + r() * 66); c.rotate(r() * 3); ell(c, 0, 0, 3, 1.6); c.fill(); c.restore(); }
    c.fillStyle = '#9a9a94'; c.fillRect(0, 680, WW, 6);
    // bãi cỏ đã ngả vàng, quảng trường đá ở giữa
    c.fillStyle = '#a4a45a'; c.fillRect(0, 686, WW, 354);
    for (let i = 0; i < 520; i++) { c.fillStyle = ['#94984e', '#b4ae62', '#c4b06a', '#8a9048'][(r() * 4) | 0]; ell(c, r() * WW, 690 + r() * 346, 3 + r() * 6, 1.4 + r() * 2); c.fill(); }
    c.fillStyle = '#d8d0c4'; c.fillRect(640, 686, 1080, 354);
    for (let y = 686; y < 1040; y += 40) for (let x = 640; x < 1720; x += 40) if (r() < .3) { c.fillStyle = r() < .5 ? 'rgba(150,130,110,.1)' : 'rgba(255,255,255,.2)'; c.fillRect(x, y, 40, Math.min(40, 1040 - y)); }
    c.strokeStyle = 'rgba(140,125,110,.26)'; c.lineWidth = 1.2; for (let y = 726; y < 1040; y += 40) { c.beginPath(); c.moveTo(640, y); c.lineTo(1720, y); c.stroke(); } for (let x = 640; x <= 1720; x += 40) { c.beginPath(); c.moveTo(x, 686); c.lineTo(x, 1040); c.stroke(); }
    c.fillStyle = '#c4b8a4'; c.fillRect(636, 686, 4, 354); c.fillRect(1720, 686, 4, 354);
    // vòng tròn đá quanh sân diễn
    c.fillStyle = '#cfc4b2'; ell(c, 1250, 900, 190, 86); c.fill(); c.fillStyle = '#e2d9cb'; ell(c, 1250, 900, 176, 78); c.fill();
    c.strokeStyle = 'rgba(140,120,100,.3)'; c.lineWidth = 1.4; for (const k of [.4, .7]) { ell(c, 1250, 900, 176 * k, 78 * k); c.stroke(); }
    // lối đi lát đá trên bãi cỏ
    strokePath(c, [[0, 1000], [180, 1010], [380, 960], [560, 930], [640, 940]], 30, '#c8bca8'); strokePath(c, [[0, 1000], [180, 1010], [380, 960], [560, 930], [640, 940]], 22, '#d8d0c4');
    strokePath(c, [[1720, 900], [1900, 880], [2120, 900], [2400, 880]], 30, '#c8bca8'); strokePath(c, [[1720, 900], [1900, 880], [2120, 900], [2400, 880]], 22, '#d8d0c4');
    // lá đỏ vàng rơi khắp nơi
    for (let i = 0; i < 240; i++) { const t = r(); c.fillStyle = t < .45 ? 'rgba(246,206,74,.85)' : t < .8 ? 'rgba(217,84,47,.8)' : 'rgba(168,90,58,.8)'; c.save(); c.translate(r() * WW, 690 + r() * 346); c.rotate(r() * 3); ell(c, 0, 0, 3.4, 1.8); c.fill(); c.restore(); }
    // lối đất và cầu gỗ ven sông
    c.fillStyle = '#cbbd9e'; c.fillRect(0, 1040, WW, 20); c.fillStyle = 'rgba(120,100,70,.18)'; for (let i = 0; i < 80; i++) { ell(c, r() * WW, 1042 + r() * 16, 3 + r() * 5, 1); c.fill(); }
    c.fillStyle = '#a8805a'; c.fillRect(0, 1060, WW, 26); c.strokeStyle = 'rgba(70,45,25,.35)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 14) { c.beginPath(); c.moveTo(x, 1060); c.lineTo(x, 1086); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, 1060, WW, 3);
    // sông Yeongsan
    const wv = c.createLinearGradient(0, GWR, 0, WH); wv.addColorStop(0, '#6a9ab8'); wv.addColorStop(1, '#3a6a88'); c.fillStyle = wv; c.fillRect(0, GWR - 4, WW, WH - GWR + 4);
    c.strokeStyle = 'rgba(255,255,255,.34)'; c.lineWidth = 1.4; for (let i = 0; i < 140; i++) { const x = r() * WW, y = GWR + 14 + r() * 190, w = 4 + r() * 12; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 3, x + w, y); c.stroke(); }
    c.fillStyle = 'rgba(200,120,60,.45)'; for (let i = 0; i < 70; i++) { c.save(); c.translate(r() * WW, GWR + 10 + r() * 200); c.rotate(r() * 3); ell(c, 0, 0, 3, 1.6); c.fill(); c.restore(); }
    for (let i = 0; i < 60; i++) { const x = r() * WW, h = 10 + r() * 10; c.strokeStyle = r() < .5 ? '#b8a070' : '#a08a5a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, GWR + 24); c.quadraticCurveTo(x + 2, GWR + 24 - h * .5, x + 4, GWR + 24 - h); c.stroke(); c.fillStyle = 'rgba(236,230,218,.9)'; ell(c, x + 4, GWR + 22 - h, 1.8, 4); c.fill(); }
    // lan can gỗ mép cầu gỗ
    c.fillStyle = '#6b4a30'; for (let x = 20; x < WW; x += 60) c.fillRect(x - 2, 1070, 4, 18);
    c.fillStyle = '#8a6242'; c.fillRect(0, 1070, WW, 4); c.fillStyle = '#6b4a30'; c.fillRect(0, 1080, WW, 2);
    // mũi tên về Sejong và đi Cheongju
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  // Cheongju đầu đông có tuyết đầu mùa: trời xám xanh nhạt, núi xa phủ tuyết, dãy núi gần có tường thành Sangdang chạy trên sống núi, phố thấp tầng mái phủ tuyết, hàng cây trơ cành;
  // vỉa hè đá granite có tuyết đọng, đường hai chiều có vệt tuyết tan, bãi cỏ phủ tuyết, quảng trường đá xám có vòng tròn quanh cây thông Noel,
  // lối tuyết nén, lối đất và cầu gỗ ven suối có tuyết, lan can gỗ, suối Musim có mép băng và lau khô
  function groundCheongju(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 340); sky.addColorStop(0, '#9ab4d0'); sky.addColorStop(1, '#eef2f6');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 340);
    c.fillStyle = 'rgba(246,248,251,.75)'; for (let i = 0; i < 16; i++) { const x = r() * WW, y = 40 + r() * 180, w = 60 + r() * 110; ell(c, x, y, w, 12 + r() * 8); c.fill(); ell(c, x + w * .4, y - 9, w * .5, 11); c.fill(); }
    // núi xa phủ tuyết
    const far = x => 284 + Math.sin(x / 240) * 16 + Math.sin(x / 80) * 5;
    c.fillStyle = '#b4bccb'; c.beginPath(); c.moveTo(0, 360); for (let x = 0; x <= WW; x += 12) c.lineTo(x, far(x)); c.lineTo(WW, 360); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(0, far(0)); for (let x = 0; x <= WW; x += 12) c.lineTo(x, far(x)); for (let x = WW; x >= 0; x -= 12) c.lineTo(x, far(x) + 6 + Math.sin(x / 30) * 3); c.closePath(); c.fill();
    // dãy núi gần và tường thành Sangdang
    const uam = x => 318 - 34 * Math.exp(-(((x - 500) / 420) ** 2)) - 18 * Math.exp(-(((x - 1700) / 380) ** 2)) + Math.sin(x / 60) * 3;
    c.fillStyle = '#7a8290'; c.beginPath(); c.moveTo(0, 362); for (let x = 0; x <= WW; x += 10) c.lineTo(x, uam(x)); c.lineTo(WW, 362); c.closePath(); c.fill();
    for (let i = 0; i < 380; i++) { const x = r() * WW, y = uam(x) + 4 + r() * (358 - uam(x)); c.fillStyle = r() < .55 ? 'rgba(240,244,248,.92)' : ['#5a6270', '#6b5a4a', '#4a5a4a'][(r() * 3) | 0]; ell(c, x, y, 3 + r() * 6, 1.6 + r() * 2.4); c.fill(); }
    c.strokeStyle = '#d8d4cc'; c.lineWidth = 4; c.beginPath(); for (let x = 150; x <= 880; x += 6) { const y = uam(x) + 6; x > 150 ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    c.fillStyle = '#d8d4cc'; for (let x = 154; x < 880; x += 9) c.fillRect(x, uam(x) + 1, 5, 4);
    for (const x of [300, 520, 760]) { c.fillStyle = '#6b5a4a'; c.fillRect(x - 6, uam(x) - 2, 12, 8); c.fillStyle = '#3a3f48'; c.beginPath(); c.moveTo(x - 9, uam(x) - 2); c.lineTo(x, uam(x) - 9); c.lineTo(x + 9, uam(x) - 2); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(x - 6, uam(x) - 6, 12, 2); }
    // phố thấp tầng và chung cư, mái phủ tuyết
    c.fillStyle = '#b8b6b2'; c.fillRect(0, 352, WW, 138);
    for (let x = -10; x < WW; x += 60 + r() * 70) { const w = 36 + r() * 24, h = 70 + r() * 60; c.fillStyle = ['#d6d4d0', '#cbc8c4', '#c2c0bc'][(r() * 3) | 0]; c.fillRect(x, 440 - h, w, h + 40); c.fillStyle = 'rgba(80,90,110,.22)'; for (let y = 448 - h; y < 440; y += 9) c.fillRect(x + 4, y, w - 8, 3); c.fillStyle = '#ffffff'; c.fillRect(x - 1, 437 - h, w + 2, 4); }
    for (let x = -20; x < WW; ) { const w = 40 + r() * 60, h = 30 + r() * 40; c.fillStyle = ['#d8d0c4', '#c8c0b8', '#e0dad0', '#b8b0a8'][(r() * 4) | 0]; c.fillRect(x, 462 - h, w, h + 30); c.fillStyle = ['#6a5a5a', '#5a606c', '#4a5a6a'][(r() * 3) | 0]; c.fillRect(x - 3, 462 - h - 5, w + 6, 6); c.fillStyle = '#ffffff'; c.fillRect(x - 3, 462 - h - 8, w + 6, 4); c.fillStyle = 'rgba(255,226,170,.5)'; for (let y = 468 - h; y < 486; y += 12) c.fillRect(x + 5, y, w - 10, 4); x += w + 6 + r() * 26; }
    for (let i = 0; i < 70; i++) { const x = r() * WW, y = 466 + r() * 18; c.strokeStyle = ['#7a6a5a', '#8a7a6a', '#6a5a4a'][(r() * 3) | 0]; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y + 14); c.lineTo(x, y - 10); c.moveTo(x, y - 2); c.lineTo(x - 8, y - 12); c.moveTo(x, y - 5); c.lineTo(x + 7, y - 14); c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, x, y - 11, 6, 2); c.fill(); }
    // vỉa hè đá granite có tuyết đọng
    c.fillStyle = '#c4c8cc'; c.fillRect(0, 490, WW, 110);
    c.strokeStyle = 'rgba(90,100,110,.22)'; c.lineWidth = 1.2;
    for (let y = 512; y < 600; y += 22) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    for (let y = 490, row = 0; y < 598; y += 22, row++) for (let x = (row % 2) * 22; x < WW; x += 44) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, Math.min(598, y + 22)); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 90; i++) c.fillRect(((r() * WW / 44) | 0) * 44 + 1, 491 + ((r() * 5) | 0) * 22, 42, 21);
    for (let i = 0; i < 70; i++) { c.fillStyle = 'rgba(250,252,255,.85)'; ell(c, r() * WW, 494 + r() * 100, 10 + r() * 24, 3 + r() * 4); c.fill(); }
    c.fillStyle = '#ffffff'; for (let x = 0; x < WW; x += 30 + r() * 40) { ell(c, x, 596, 16 + r() * 18, 4); c.fill(); }
    c.fillStyle = '#9a9ea2'; c.fillRect(0, 598, WW, 6);
    // đường hai chiều, vạch vàng đôi giữa, vệt tuyết tan, vạch qua đường trước bệnh viện và bảo tàng
    c.fillStyle = '#4a4f57'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 160; i++) { ell(c, r() * WW, 608 + r() * 68, 6 + r() * 12, 1 + r()); c.fill(); }
    c.strokeStyle = '#e0b83a'; c.lineWidth = 2; for (const y of [639, 644]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (const y of [609, 675]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.85)'; for (const cx of [980, 1640]) for (let y = 614; y < 672; y += 12) c.fillRect(cx - 34, y, 68, 7);
    c.fillStyle = 'rgba(220,228,236,.55)'; for (let i = 0; i < 40; i++) { ell(c, r() * WW, 606 + r() * 6, 20 + r() * 40, 2.4); c.fill(); ell(c, r() * WW, 676 + r() * 4, 20 + r() * 40, 2.4); c.fill(); }
    c.fillStyle = 'rgba(200,210,220,.35)'; for (let i = 0; i < 60; i++) { ell(c, r() * WW, 618 + r() * 54, 8 + r() * 16, 1.6); c.fill(); }
    c.fillStyle = '#9a9ea2'; c.fillRect(0, 680, WW, 6);
    // bãi cỏ phủ tuyết, cỏ khô nhô lên; quảng trường đá xám ở giữa
    c.fillStyle = '#eef3f8'; c.fillRect(0, 686, WW, 354);
    for (let i = 0; i < 420; i++) { c.fillStyle = r() < .7 ? ['#dfe7ef', '#e6edf4', '#f8fafc'][(r() * 3) | 0] : ['#b8a878', '#a89a6a', '#8a9a6a'][(r() * 3) | 0]; ell(c, r() * WW, 690 + r() * 346, 3 + r() * 7, 1.4 + r() * 2); c.fill(); }
    c.fillStyle = '#cfd3d8'; c.fillRect(640, 686, 1080, 354);
    for (let y = 686; y < 1040; y += 40) for (let x = 640; x < 1720; x += 40) if (r() < .3) { c.fillStyle = r() < .5 ? 'rgba(110,120,130,.1)' : 'rgba(255,255,255,.3)'; c.fillRect(x, y, 40, Math.min(40, 1040 - y)); }
    c.strokeStyle = 'rgba(110,120,130,.26)'; c.lineWidth = 1.2; for (let y = 726; y < 1040; y += 40) { c.beginPath(); c.moveTo(640, y); c.lineTo(1720, y); c.stroke(); } for (let x = 640; x <= 1720; x += 40) { c.beginPath(); c.moveTo(x, 686); c.lineTo(x, 1040); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 60; i++) { const ex = r() < .5 ? 640 + r() * 60 : 1660 + r() * 60; ell(c, ex, 690 + r() * 346, 10 + r() * 18, 3 + r() * 3); c.fill(); } for (let i = 0; i < 30; i++) { ell(c, 640 + r() * 1080, 690 + r() * 20, 14 + r() * 20, 3); c.fill(); }
    c.fillStyle = '#b8bec6'; c.fillRect(636, 686, 4, 354); c.fillRect(1720, 686, 4, 354);
    // vòng tròn đá quanh cây thông Noel
    c.fillStyle = '#bcc2ca'; ell(c, 1250, 864, 128, 50); c.fill(); c.fillStyle = '#dde2e8'; ell(c, 1250, 864, 118, 45); c.fill();
    c.strokeStyle = 'rgba(110,120,135,.3)'; c.lineWidth = 1.4; for (const k of [.62, .85]) { ell(c, 1250, 864, 118 * k, 45 * k); c.stroke(); }
    c.fillStyle = 'rgba(255,240,180,.5)'; for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; circ(c, 1250 + Math.cos(a) * 123, 864 + Math.sin(a) * 47.5, 2.2); c.fill(); }
    // lối tuyết nén trên bãi cỏ
    strokePath(c, [[0, 1000], [180, 1010], [380, 960], [560, 930], [640, 940]], 30, '#d4dce6'); strokePath(c, [[0, 1000], [180, 1010], [380, 960], [560, 930], [640, 940]], 22, '#e2e8ef');
    strokePath(c, [[1720, 900], [1900, 880], [2120, 900], [2400, 880]], 30, '#d4dce6'); strokePath(c, [[1720, 900], [1900, 880], [2120, 900], [2400, 880]], 22, '#e2e8ef');
    c.fillStyle = 'rgba(150,160,175,.35)'; for (let i = 0; i < 70; i++) { const t = r(); const x = t < .5 ? r() * 640 : 1720 + r() * 680; const y = t < .5 ? (x < 180 ? 1000 : x < 380 ? 1010 - (x - 180) * .25 : 960 - (x - 380) * .15) : 890; ell(c, x, y + (r() - .5) * 12, 2.4, 1.4); c.fill(); }
    // lối đất phủ tuyết và cầu gỗ ven suối
    c.fillStyle = '#d8d6d0'; c.fillRect(0, 1040, WW, 20); c.fillStyle = 'rgba(120,110,90,.18)'; for (let i = 0; i < 80; i++) { ell(c, r() * WW, 1042 + r() * 16, 3 + r() * 5, 1); c.fill(); }
    c.fillStyle = '#a8805a'; c.fillRect(0, 1060, WW, 26); c.strokeStyle = 'rgba(70,45,25,.35)'; c.lineWidth = 1; for (let x = 0; x < WW; x += 14) { c.beginPath(); c.moveTo(x, 1060); c.lineTo(x, 1086); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 70; i++) { ell(c, r() * WW, 1062 + r() * 20, 10 + r() * 20, 2.4 + r() * 2); c.fill(); }
    // suối Musim, mép băng và lau khô
    const wv = c.createLinearGradient(0, CJR, 0, WH); wv.addColorStop(0, '#7a9ab4'); wv.addColorStop(1, '#3f5f7a'); c.fillStyle = wv; c.fillRect(0, CJR - 4, WW, WH - CJR + 4);
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 1.4; for (let i = 0; i < 120; i++) { const x = r() * WW, y = CJR + 30 + r() * 180, w = 4 + r() * 12; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 3, x + w, y); c.stroke(); }
    c.fillStyle = 'rgba(232,242,250,.9)'; c.beginPath(); c.moveTo(0, CJR); for (let x = 0; x <= WW; x += 20) c.lineTo(x, CJR + 14 + Math.sin(x / 47) * 5 + Math.sin(x / 13) * 2); c.lineTo(WW, CJR); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 40; i++) { ell(c, r() * WW, CJR + 24 + r() * 20, 8 + r() * 18, 2.4); c.fill(); }
    for (let i = 0; i < 60; i++) { const x = r() * WW, h = 10 + r() * 10; c.strokeStyle = r() < .5 ? '#b8a070' : '#a08a5a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, CJR + 24); c.quadraticCurveTo(x + 2, CJR + 24 - h * .5, x + 4, CJR + 24 - h); c.stroke(); }
    // lan can gỗ mép cầu gỗ
    c.fillStyle = '#6b4a30'; for (let x = 20; x < WW; x += 60) c.fillRect(x - 2, 1070, 4, 18);
    c.fillStyle = '#8a6242'; c.fillRect(0, 1070, WW, 4); c.fillStyle = '#ffffff'; c.fillRect(0, 1068, WW, 2); c.fillStyle = '#6b4a30'; c.fillRect(0, 1080, WW, 2);
    // mũi tên về Gwangju và đi Mokpo
    c.fillStyle = 'rgba(255,255,255,.6)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  function groundMokpo(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 380); sky.addColorStop(0, '#8fb2d2'); sky.addColorStop(1, '#eef3f7');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 380);
    c.fillStyle = 'rgba(246,248,251,.75)'; for (let i = 0; i < 16; i++) { const x = r() * WW, y = 60 + r() * 200, w = 60 + r() * 110; ell(c, x, y, w, 12 + r() * 8); c.fill(); ell(c, x + w * .4, y - 9, w * .5, 11); c.fill(); }
    // đảo Goha và đồi thấp phía đông
    const goha = x => 384 - 22 * Math.exp(-(((x - 2150) / 260) ** 2)) + Math.sin(x / 50) * 2;
    c.fillStyle = '#9aa8b8'; c.beginPath(); c.moveTo(1500, 420); for (let x = 1500; x <= WW; x += 10) c.lineTo(x, goha(x)); c.lineTo(WW, 420); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 60; i++) { const x = 1600 + r() * 800; ell(c, x, goha(x) + 3 + r() * 10, 4 + r() * 6, 1.6); c.fill(); }
    // núi đá Yudalsan: nhiều đỉnh đá granite nhọn, thông lùn và tuyết bám khe đá, đình nhỏ trên đỉnh
    const yud = x => 392 - 74 * Math.exp(-(((x - 1250) / 230) ** 2)) - 44 * Math.exp(-(((x - 820) / 260) ** 2)) - 30 * Math.exp(-(((x - 1560) / 160) ** 2)) - 18 * Math.exp(-(((x - 380) / 240) ** 2)) + Math.abs(Math.sin(x / 23)) * -7 + Math.sin(x / 9) * 1.6;
    c.fillStyle = '#8a8a88'; c.beginPath(); c.moveTo(0, 430); for (let x = 0; x <= 1760; x += 6) c.lineTo(x, yud(x)); c.lineTo(1760, 430); c.closePath(); c.fill();
    for (let i = 0; i < 70; i++) { const x = 60 + r() * 1660, y0 = yud(x), h = 14 + r() * 34, w = 6 + r() * 12; c.fillStyle = r() < .5 ? '#a4a29e' : '#9a958e'; c.beginPath(); c.moveTo(x - w, y0 + h); c.lineTo(x - w * .3, y0 + 2); c.lineTo(x + w * .4, y0 + 4); c.lineTo(x + w, y0 + h); c.closePath(); c.fill(); c.strokeStyle = 'rgba(50,50,55,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - w * .1, y0 + 6); c.lineTo(x - w * .2, y0 + h * .8); c.stroke(); }
    for (let i = 0; i < 240; i++) { const x = r() * 1740, y = yud(x) + 6 + r() * (424 - yud(x)); c.fillStyle = r() < .4 ? 'rgba(244,247,250,.92)' : r() < .6 ? '#3f5a44' : '#4a6a4a'; ell(c, x, y, 3 + r() * 5, 1.6 + r() * 2.2); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.85)'; for (let x = 0; x <= 1740; x += 8) if (r() < .5) { ell(c, x, yud(x) + 2, 4 + r() * 4, 1.6); c.fill(); }
    // đình Yudal trên đỉnh và ga cáp treo trên vai núi
    { const x = 1250, y = yud(1250) + 2; c.fillStyle = '#7a3a2a'; c.fillRect(x - 9, y - 10, 2.4, 10); c.fillRect(x + 6.6, y - 10, 2.4, 10); c.fillStyle = '#2f6b5a'; c.fillRect(x - 11, y - 13, 22, 3); c.fillStyle = '#3a3f48'; c.beginPath(); c.moveTo(x - 16, y - 12); c.quadraticCurveTo(x - 8, y - 15, x - 5, y - 21); c.lineTo(x + 5, y - 21); c.quadraticCurveTo(x + 8, y - 15, x + 16, y - 12); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(x - 5, y - 23, 10, 2.4); }
    c.fillStyle = '#c4c8ce'; c.fillRect(1604, 334, 30, 22); c.fillStyle = '#9cc3dd'; c.fillRect(1608, 338, 22, 8); c.fillStyle = '#e5484d'; c.fillRect(1602, 330, 34, 4); c.fillStyle = '#ffffff'; c.fillRect(1602, 327, 34, 3);
    // trụ cáp treo và hai sợi cáp chạy vào buồng máy của trạm
    c.fillStyle = '#7a8290'; c.beginPath(); c.moveTo(1853, 470); c.lineTo(1857, 334); c.lineTo(1863, 334); c.lineTo(1867, 470); c.closePath(); c.fill(); c.strokeStyle = 'rgba(60,66,78,.6)'; c.lineWidth = .8; for (let y = 346; y < 470; y += 12) { c.beginPath(); c.moveTo(1855, y); c.lineTo(1865, y + 12); c.moveTo(1865, y); c.lineTo(1855, y + 12); c.stroke(); } c.fillStyle = '#5a6270'; c.fillRect(1850, 332, 20, 4);
    c.strokeStyle = '#3a3f48'; c.lineWidth = 1.4; for (const k of [0, 1]) { c.beginPath(); for (let x = 1630; x <= 2044; x += 6) { const y = mpRopeY(x, k); x > 1630 ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    // phố cảng cũ dưới chân núi: nhà thấp mái ngói phủ tuyết, vài nhà gạch đỏ thời cận đại, chung cư phía đông
    c.fillStyle = '#b8b6b2'; c.fillRect(0, 424, WW, 66);
    for (let x = 1700; x < WW; x += 70 + r() * 60) { const w = 40 + r() * 22, h = 60 + r() * 40; c.fillStyle = ['#d6d4d0', '#cbc8c4', '#e0dcd6'][(r() * 3) | 0]; c.fillRect(x, 452 - h, w, h + 40); c.fillStyle = 'rgba(80,90,110,.22)'; for (let y = 460 - h; y < 452; y += 9) c.fillRect(x + 4, y, w - 8, 3); c.fillStyle = '#ffffff'; c.fillRect(x - 1, 449 - h, w + 2, 4); }
    for (let x = -20; x < WW; ) { const w = 36 + r() * 56, h = 24 + r() * 30, brick = r() < .22; c.fillStyle = brick ? ['#a8483a', '#b85a48'][(r() * 2) | 0] : ['#e0d8cc', '#d0c8bc', '#e8e2d8', '#c8c0b4'][(r() * 4) | 0]; c.fillRect(x, 470 - h, w, h + 22); if (brick) { c.fillStyle = 'rgba(236,228,212,.9)'; c.fillRect(x, 470 - h, w, 3); for (let wx = x + 5; wx < x + w - 6; wx += 11) { c.fillStyle = '#5f7a8f'; c.fillRect(wx, 476 - h, 6, 9); } } else { c.fillStyle = ['#5a606c', '#4a5a6a', '#6a5a5a'][(r() * 3) | 0]; c.beginPath(); c.moveTo(x - 4, 471 - h); c.lineTo(x + w / 2, 462 - h); c.lineTo(x + w + 4, 471 - h); c.closePath(); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 2, 468 - h); c.lineTo(x + w / 2, 460 - h); c.lineTo(x + w + 2, 468 - h); c.lineTo(x + w / 2, 464 - h); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,226,170,.55)'; c.fillRect(x + 6, 478 - h, Math.min(10, w / 4), 6); c.fillRect(x + w - 16, 478 - h, Math.min(10, w / 4), 6); } x += w + 4 + r() * 18; }
    // vỉa hè lát gạch đỏ thẫm kiểu phố cũ, tuyết đọng
    c.fillStyle = '#b98a7a'; c.fillRect(0, 490, WW, 110);
    c.strokeStyle = 'rgba(90,50,40,.25)'; c.lineWidth = 1;
    for (let y = 500; y < 600; y += 10) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    for (let y = 490, row = 0; y < 598; y += 10, row++) for (let x = (row % 2) * 10; x < WW; x += 20) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, Math.min(598, y + 10)); c.stroke(); }
    c.fillStyle = 'rgba(120,70,60,.14)'; for (let i = 0; i < 240; i++) c.fillRect(((r() * WW / 20) | 0) * 20 + 1, 491 + ((r() * 11) | 0) * 10, 19, 9);
    for (let i = 0; i < 80; i++) { c.fillStyle = 'rgba(250,252,255,.85)'; ell(c, r() * WW, 494 + r() * 100, 10 + r() * 24, 3 + r() * 4); c.fill(); }
    c.fillStyle = '#ffffff'; for (let x = 0; x < WW; x += 30 + r() * 40) { ell(c, x, 596, 16 + r() * 18, 4); c.fill(); }
    c.fillStyle = '#9a9ea2'; c.fillRect(0, 598, WW, 6);
    // đường ven cảng, vạch vàng đôi giữa, vạch qua đường trước bảo tàng và nhà giao lưu
    c.fillStyle = '#4a4f57'; c.fillRect(0, 604, WW, 76);
    c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 160; i++) { ell(c, r() * WW, 608 + r() * 68, 6 + r() * 12, 1 + r()); c.fill(); }
    c.strokeStyle = '#e0b83a'; c.lineWidth = 2; for (const y of [639, 644]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (const y of [609, 675]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.85)'; for (const cx of [470, 1180]) for (let y = 614; y < 672; y += 12) c.fillRect(cx - 34, y, 68, 7);
    c.fillStyle = 'rgba(220,228,236,.55)'; for (let i = 0; i < 40; i++) { ell(c, r() * WW, 606 + r() * 6, 20 + r() * 40, 2.4); c.fill(); ell(c, r() * WW, 676 + r() * 4, 20 + r() * 40, 2.4); c.fill(); }
    c.fillStyle = '#9a9ea2'; c.fillRect(0, 680, WW, 6);
    // bãi cỏ phủ tuyết phía tây
    c.fillStyle = '#eef3f8'; c.fillRect(0, 686, 560, 354);
    for (let i = 0; i < 170; i++) { c.fillStyle = r() < .7 ? ['#dfe7ef', '#e6edf4', '#f8fafc'][(r() * 3) | 0] : ['#b8a878', '#8a9a6a', '#5a7a5a'][(r() * 3) | 0]; ell(c, r() * 556, 690 + r() * 346, 3 + r() * 7, 1.4 + r() * 2); c.fill(); }
    c.fillStyle = '#c92a3a'; for (let i = 0; i < 30; i++) { ell(c, r() * 556, 700 + r() * 330, 3, 1.8); c.fill(); }
    // quảng trường bến tàu lát đá xám
    c.fillStyle = '#cfd3d8'; c.fillRect(560, 686, 760, 354);
    for (let y = 686; y < 1040; y += 40) for (let x = 560; x < 1320; x += 40) if (r() < .3) { c.fillStyle = r() < .5 ? 'rgba(110,120,130,.1)' : 'rgba(255,255,255,.3)'; c.fillRect(x, y, 40, Math.min(40, 1040 - y)); }
    c.strokeStyle = 'rgba(110,120,130,.26)'; c.lineWidth = 1.2; for (let y = 726; y < 1040; y += 40) { c.beginPath(); c.moveTo(560, y); c.lineTo(1320, y); c.stroke(); } for (let x = 560; x <= 1320; x += 40) { c.beginPath(); c.moveTo(x, 686); c.lineTo(x, 1040); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 40; i++) { const ex = r() < .5 ? 560 + r() * 50 : 1270 + r() * 50; ell(c, ex, 690 + r() * 346, 10 + r() * 18, 3 + r() * 3); c.fill(); }
    c.fillStyle = '#b8bec6'; c.fillRect(556, 686, 4, 354); c.fillRect(1320, 686, 4, 354);
    // la bàn trên quảng trường trước bến tàu
    c.fillStyle = '#bcc2ca'; circ(c, 1000, 760, 44); c.fill(); c.fillStyle = '#dde2e8'; circ(c, 1000, 760, 40); c.fill();
    c.fillStyle = '#3f6fa0'; c.beginPath(); c.moveTo(1000, 724); c.lineTo(1007, 760); c.lineTo(1000, 796); c.lineTo(993, 760); c.closePath(); c.fill(); c.fillStyle = '#c93a3f'; c.beginPath(); c.moveTo(1000, 724); c.lineTo(1007, 760); c.lineTo(993, 760); c.closePath(); c.fill();
    c.fillStyle = '#6b7280'; c.beginPath(); c.moveTo(964, 760); c.lineTo(1000, 755); c.lineTo(1036, 760); c.lineTo(1000, 765); c.closePath(); c.fill();
    // bãi bê tông của cảng cá phía đông, vạch sơn vàng, vết tuyết
    c.fillStyle = '#c2c6ca'; c.fillRect(1324, 686, WW - 1324, 354);
    c.strokeStyle = 'rgba(90,100,110,.2)'; c.lineWidth = 1.2; for (let x = 1324; x < WW; x += 80) { c.beginPath(); c.moveTo(x, 686); c.lineTo(x, 1040); c.stroke(); } for (let y = 766; y < 1040; y += 80) { c.beginPath(); c.moveTo(1324, y); c.lineTo(WW, y); c.stroke(); }
    c.strokeStyle = 'rgba(224,184,58,.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(1340, 920); c.lineTo(1780, 920); c.stroke();
    c.fillStyle = 'rgba(70,80,90,.08)'; for (let i = 0; i < 40; i++) { ell(c, 1330 + r() * 1060, 700 + r() * 330, 10 + r() * 30, 4 + r() * 8); c.fill(); }
    c.fillStyle = 'rgba(250,252,255,.85)'; for (let i = 0; i < 70; i++) { ell(c, 1330 + r() * 1060, 692 + r() * 340, 8 + r() * 22, 2.4 + r() * 3); c.fill(); }
    c.fillStyle = '#eef3f8'; c.beginPath(); c.moveTo(1800, 686); c.lineTo(WW, 686); c.lineTo(WW, 1040); c.lineTo(2160, 1040); c.quadraticCurveTo(1960, 900, 1800, 860); c.closePath(); c.fill();
    for (let i = 0; i < 90; i++) { const x = 1840 + r() * 560, y = 692 + r() * 340; c.fillStyle = r() < .7 ? ['#dfe7ef', '#e6edf4', '#f8fafc'][(r() * 3) | 0] : ['#b8a878', '#5a7a5a'][(r() * 2) | 0]; ell(c, x, y, 3 + r() * 6, 1.4 + r() * 2); c.fill(); }
    // lối tuyết nén trên bãi cỏ phía tây
    strokePath(c, [[0, 760], [200, 740], [420, 760], [560, 740]], 30, '#d4dce6'); strokePath(c, [[0, 760], [200, 740], [420, 760], [560, 740]], 22, '#e2e8ef');
    // kè bê tông có mép sơn vàng đen và lốp xe chắn va
    c.fillStyle = '#b4b8bc'; c.fillRect(0, 1040, WW, 46); c.fillStyle = 'rgba(80,90,100,.12)'; for (let i = 0; i < 90; i++) { ell(c, r() * WW, 1044 + r() * 30, 4 + r() * 10, 1.4); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 60; i++) { ell(c, r() * WW, 1046 + r() * 26, 8 + r() * 18, 2.4); c.fill(); }
    for (let x = 0; x < WW; x += 24) { c.fillStyle = (x / 24) % 2 ? '#2b2f36' : '#e0b83a'; c.fillRect(x, 1080, 24, 6); }
    c.fillStyle = '#2b2f36'; for (let x = 40; x < WW; x += 150) { ell(c, x, 1094, 9, 6); c.fill(); c.fillStyle = '#4a4f57'; ell(c, x, 1094, 4, 2.6); c.fill(); c.fillStyle = '#2b2f36'; }
    // biển mùa đông xanh thẫm, sóng lăn tăn, phao giàn nuôi rong biển, các đảo nhỏ
    const wv = c.createLinearGradient(0, MPR, 0, WH); wv.addColorStop(0, '#4f8aa8'); wv.addColorStop(1, '#2a5a7a'); c.fillStyle = wv; c.fillRect(0, MPR, WW, WH - MPR);
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 1.4; for (let i = 0; i < 140; i++) { const x = r() * WW, y = MPR + 16 + r() * 200, w = 4 + r() * 12; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 3, x + w, y); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(0, MPR); for (let x = 0; x <= WW; x += 20) c.lineTo(x, MPR + 6 + Math.sin(x / 31) * 2); c.lineTo(WW, MPR); c.closePath(); c.fill();
    for (const [x0, y0, n] of [[40, 1120, 9], [40, 1250, 7], [990, 1140, 3]]) for (let k = 0; k < n; k++) { const x = x0 + k * 48; c.strokeStyle = 'rgba(220,230,235,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + 48, y0); c.stroke(); c.fillStyle = k % 3 ? '#ffffff' : '#ff7a1a'; circ(c, x, y0, 4); c.fill(); c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.arc(x, y0, 4, 0, Math.PI); c.fill(); }
    for (const [x, y, w, h] of [[300, 1200, 70, 22], [460, 1230, 40, 14], [1130, 1224, 60, 20], [1550, 1234, 50, 18], [1040, 1196, 36, 12], [2360, 1250, 60, 22]]) { c.fillStyle = 'rgba(30,60,80,.3)'; ell(c, x, y + 3, w * 1.1, h * .5); c.fill(); c.fillStyle = '#6a7a6a'; c.beginPath(); c.ellipse(x, y, w, h, 0, Math.PI, 0); c.fill(); c.fillStyle = '#3f5a44'; c.beginPath(); c.ellipse(x - w * .1, y - h * .2, w * .7, h * .7, 0, Math.PI, 0); c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x - w * .2, y - h * .5, w * .4, h * .42, 0, Math.PI, 0); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x + w, y); c.stroke(); }
    // cầu Mokpo dây văng: hai tháp chữ A, dây văng hình quạt, mặt cầu chạy từ đảo nhỏ ra mép phải
    { const deck = 1230, top = 1104, T = [1820, 2200];
      c.fillStyle = 'rgba(20,40,60,.25)'; c.fillRect(1540, deck + 10, WW - 1540, 6);
      c.fillStyle = '#5a6a7a'; for (let x = 1600; x < WW; x += 120) c.fillRect(x - 4, deck + 8, 8, 30);
      c.strokeStyle = 'rgba(240,244,248,.85)'; c.lineWidth = 1;
      for (const tx of T) for (let k = 1; k <= 9; k++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(tx, top + 8 + k * 3); c.lineTo(tx + s * k * 26, deck - 3); c.stroke(); }
      for (const tx of T) { c.fillStyle = '#e6eaee'; c.beginPath(); c.moveTo(tx - 18, deck + 36); c.lineTo(tx - 3, top); c.lineTo(tx + 3, top); c.lineTo(tx + 18, deck + 36); c.lineTo(tx + 11, deck + 36); c.lineTo(tx, top + 18); c.lineTo(tx - 11, deck + 36); c.closePath(); c.fill(); c.fillStyle = '#b8c0c8'; c.fillRect(tx - 12, deck - 22, 24, 4); c.fillStyle = '#e5484d'; circ(c, tx, top - 2, 2.4); c.fill(); }
      c.fillStyle = '#d8dde2'; c.fillRect(1540, deck - 4, WW - 1540, 7); c.fillStyle = '#9aa3ad'; c.fillRect(1540, deck + 3, WW - 1540, 4); c.fillStyle = '#6b7280'; c.fillRect(1540, deck - 7, WW - 1540, 2);
      c.fillStyle = 'rgba(255,224,150,.9)'; for (let x = 1560; x < WW; x += 40) c.fillRect(x, deck - 10, 2, 4);
    }
    // mũi tên về Cheongju và đi Goheung
    c.fillStyle = 'rgba(255,255,255,.6)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
    for (const ax of [2250, 2290]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax + 16, 640); c.lineTo(ax, 652); c.lineTo(ax + 5, 640); c.closePath(); c.fill(); }
  }

  function groundGoheung(c, r) {
    const sky = c.createLinearGradient(0, 0, 0, 400); sky.addColorStop(0, '#6fb4e6'); sky.addColorStop(.6, '#c2e2f4'); sky.addColorStop(1, '#fdeee0');
    c.fillStyle = sky; c.fillRect(0, 0, WW, 400);
    c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 14; i++) { const x = r() * WW, y = 50 + r() * 190, w = 40 + r() * 80; if (Math.abs(x - NRL.x) < 190) continue; ell(c, x, y, w, 10 + r() * 8); c.fill(); ell(c, x + w * .3, y - 9, w * .5, 11); c.fill(); }
    // biển xa sau mũi đất và các đảo nhỏ ở chân trời
    const far = c.createLinearGradient(0, 380, 0, 440); far.addColorStop(0, '#9ccfe6'); far.addColorStop(1, '#5fa8cc'); c.fillStyle = far; c.fillRect(1100, 382, 760, 70);
    c.fillStyle = '#8fb0c4'; for (const [x, w, h] of [[1300, 70, 13], [1400, 44, 9], [1690, 60, 12], [1780, 80, 16]]) { c.beginPath(); c.moveTo(x - w, 384); c.quadraticCurveTo(x - w * .3, 384 - h * 1.8, x + w * .2, 384 - h); c.quadraticCurveTo(x + w * .6, 384 - h * 1.1, x + w, 384); c.closePath(); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.2; for (let i = 0; i < 40; i++) { const x = 1240 + r() * 600, y = 388 + r() * 44; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8 + r() * 16, y); c.stroke(); }
    // núi Paryeongsan: tám đỉnh đá nối nhau, sườn rừng xanh non lốm đốm hoa
    const peaks = [90, 190, 285, 385, 490, 600, 700, 790], par = x => { let y = 392 - 34 * Math.exp(-(((x - 440) / 420) ** 2)); for (let k = 0; k < 8; k++) y -= (38 + (k * 13) % 22) * Math.exp(-(((x - peaks[k]) / 30) ** 2)); return y + Math.sin(x / 9) * 1.4; };
    c.fillStyle = '#a9c2cf'; c.beginPath(); c.moveTo(500, 430); for (let x = 500; x <= 1280; x += 10) c.lineTo(x, 372 - 26 * Math.exp(-(((x - 960) / 170) ** 2)) + Math.sin(x / 40) * 4); c.lineTo(1280, 430); c.closePath(); c.fill();
    c.fillStyle = '#7f9a86'; c.beginPath(); c.moveTo(0, 440); for (let x = 0; x <= 1080; x += 5) c.lineTo(x, par(x)); c.lineTo(1080, 440); c.closePath(); c.fill();
    for (const p of peaks) { const y = par(p); for (let i = 0; i < 9; i++) { const x = p + (r() - .5) * 46, y0 = par(x), h = 10 + r() * 26, w = 4 + r() * 8; c.fillStyle = r() < .5 ? '#b9b2a6' : '#a39c92'; c.beginPath(); c.moveTo(x - w, y0 + h); c.lineTo(x - w * .3, y0 + 1); c.lineTo(x + w * .4, y0 + 3); c.lineTo(x + w, y0 + h); c.closePath(); c.fill(); c.strokeStyle = 'rgba(60,60,60,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y0 + 5); c.lineTo(x - w * .2, y0 + h * .8); c.stroke(); } }
    for (let i = 0; i < 260; i++) { const x = r() * 1060, y = par(x) + 26 + r() * Math.max(4, 408 - par(x)); c.fillStyle = r() < .12 ? '#f6ccd8' : ['#5f8a5e', '#729c66', '#4f7a56', '#8ab070'][(r() * 4) | 0]; ell(c, x, y, 4 + r() * 6, 2.4 + r() * 3); c.fill(); }
    // đồi tuyết tùng phía đông có rađa vòm trắng
    const hill = x => 398 - 58 * Math.exp(-(((x - 2060) / 220) ** 2)) - 22 * Math.exp(-(((x - 2360) / 120) ** 2)) + Math.sin(x / 30) * 2;
    c.fillStyle = '#5a8a5e'; c.beginPath(); c.moveTo(1740, 440); for (let x = 1740; x <= WW; x += 8) c.lineTo(x, Math.min(436, hill(x) + Math.max(0, 1800 - x) * .6)); c.lineTo(WW, 440); c.closePath(); c.fill();
    for (let i = 0; i < 150; i++) { const x = 1810 + r() * 590, y = hill(x) + 4 + r() * 60, h = 10 + r() * 12; c.fillStyle = ['#3f6b48', '#4a7a50', '#5a8a58'][(r() * 3) | 0]; c.beginPath(); c.moveTo(x - h * .34, y); c.lineTo(x, y - h); c.lineTo(x + h * .34, y); c.closePath(); c.fill(); }
    { const x = 2060, y = hill(2060) - 2; c.fillStyle = '#b8bec6'; c.fillRect(x - 13, y - 8, 26, 12); c.fillStyle = '#ffffff'; circ(c, x, y - 18, 14); c.fill(); c.strokeStyle = 'rgba(120,140,160,.6)'; c.lineWidth = .9; ell(c, x, y - 18, 14, 5); c.stroke(); ell(c, x, y - 18, 6, 14); c.stroke(); }
    // mũi đất có bệ phóng: vách đá, sân bê tông, rãnh thoát lửa, tháp cáp xanh, cột chống sét, bồn nhiên liệu
    c.fillStyle = '#8a7a66'; c.beginPath(); c.moveTo(1352, 442); c.lineTo(1372, 422); c.lineTo(1430, 418); c.lineTo(1640, 418); c.lineTo(1700, 426); c.lineTo(1724, 442); c.closePath(); c.fill(); c.fillStyle = '#79a860'; c.beginPath(); c.moveTo(1364, 430); c.quadraticCurveTo(1380, 414, 1440, 413); c.lineTo(1630, 413); c.quadraticCurveTo(1690, 416, 1712, 432); c.quadraticCurveTo(1540, 424, 1364, 430); c.closePath(); c.fill();
    c.fillStyle = '#c4c9d0'; c.fillRect(1470, 419, 116, 11); c.fillStyle = '#aab0b8'; c.fillRect(1470, 427, 116, 4); c.fillStyle = '#4a4f58'; c.fillRect(1514, 423, 22, 7);
    c.fillStyle = '#4a9a7a'; c.fillRect(1488, 334, 13, 88); c.strokeStyle = '#2f6b54'; c.lineWidth = 1.2; for (let y = 336; y < 420; y += 10) { c.beginPath(); c.moveTo(1488, y); c.lineTo(1501, y + 10); c.moveTo(1501, y); c.lineTo(1488, y + 10); c.stroke(); } c.fillStyle = '#3a8468'; for (const y of [352, 376, 400]) c.fillRect(1501, y, 13, 3); c.fillStyle = '#e5484d'; circ(c, 1494.5, 331, 2.4); c.fill();
    for (const x of [1458, 1592]) { c.strokeStyle = '#8a94a0'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x - 6, 422); c.lineTo(x, 318); c.lineTo(x + 6, 422); c.stroke(); c.lineWidth = .8; for (let y = 336; y < 420; y += 12) { const w = (y - 318) / 104 * 6; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x + w, y); c.stroke(); } }
    c.fillStyle = '#f4f6f8'; for (const x of [1622, 1644]) { circ(c, x, 411, 9); c.fill(); } c.fillStyle = 'rgba(80,110,140,.25)'; for (const x of [1625, 1647]) { ell(c, x, 412, 5, 8); c.fill(); } c.fillStyle = '#dfe4ea'; c.fillRect(1398, 402, 40, 16); c.fillStyle = '#2f5aa8'; c.fillRect(1398, 400, 40, 3); c.fillStyle = '#7ab0d0'; for (const x of [1403, 1415, 1427]) c.fillRect(x, 407, 7, 5);
    // dải nhà và vườn sau dãy phố, bãi cỏ dốc ra biển ở khoảng trống
    c.fillStyle = '#a8c98a'; c.fillRect(0, 432, WW, 58); for (let i = 0; i < 260; i++) { c.fillStyle = ['#94ba78', '#b8d698', '#86ae6c'][(r() * 3) | 0]; ell(c, r() * WW, 436 + r() * 52, 6 + r() * 12, 2 + r() * 2.4); c.fill(); }
    for (let x = 10; x < WW;) { const w = 34 + r() * 44, h = 20 + r() * 22; if (x + w < 1296 || x > 1764) { c.fillStyle = ['#f4ead8', '#e8dcc8', '#dfe8ec', '#f6e2d4'][(r() * 4) | 0]; c.fillRect(x, 468 - h, w, h + 22); c.fillStyle = ['#d9734a', '#4a8ab0', '#5a9a7a', '#c95a5a'][(r() * 4) | 0]; c.beginPath(); c.moveTo(x - 4, 469 - h); c.lineTo(x + w * .2, 457 - h); c.lineTo(x + w * .8, 457 - h); c.lineTo(x + w + 4, 469 - h); c.closePath(); c.fill(); c.fillStyle = '#7ab0d0'; c.fillRect(x + 6, 476 - h, 7, 7); c.fillRect(x + w - 14, 476 - h, 7, 7); } x += w + 6 + r() * 20; }
    c.fillStyle = '#ffd84a'; for (let i = 0; i < 90; i++) { circ(c, 1304 + r() * 450, 446 + r() * 40, 1.6 + r() * 1.2); c.fill(); }
    // vỉa hè lát đá sáng có dải sao
    c.fillStyle = '#e2ddd2'; c.fillRect(0, 490, WW, 110); c.strokeStyle = 'rgba(120,105,85,.2)'; c.lineWidth = 1; for (let y = 512; y < 600; y += 22) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); } for (let y = 490, row = 0; y < 598; y += 22, row++) for (let x = (row % 2) * 22; x < WW; x += 44) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, Math.min(598, y + 22)); c.stroke(); }
    c.fillStyle = 'rgba(150,130,100,.12)'; for (let i = 0; i < 120; i++) c.fillRect(((r() * WW / 44) | 0) * 44 + 1, 491 + ((r() * 5) | 0) * 22, 43, 21);
    c.fillStyle = '#5a7ab8'; c.fillRect(0, 578, WW, 14); for (let x = 30; x < WW; x += 60) star(c, x, 585, 5, 2.2, '#ffe28a');
    c.fillStyle = '#a8aaa8'; c.fillRect(0, 598, WW, 6);
    // đường ven biển, vạch qua đường
    c.fillStyle = '#5a6069'; c.fillRect(0, 604, WW, 76); c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 160; i++) { ell(c, r() * WW, 608 + r() * 68, 6 + r() * 12, 1 + r()); c.fill(); }
    c.fillStyle = '#ffffff'; for (let x = 0; x < WW; x += 60) c.fillRect(x, 640, 32, 3); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (const y of [609, 675]) { c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); }
    for (const cx of [460, 1170, 1920]) { c.fillStyle = '#5a6069'; c.fillRect(cx - 40, 636, 80, 10); c.fillStyle = 'rgba(255,255,255,.88)'; for (let y = 614; y < 672; y += 12) c.fillRect(cx - 34, y, 68, 7); }
    c.fillStyle = '#a8aaa8'; c.fillRect(0, 680, WW, 6);
    // sân cỏ phân hiệu phía tây, đường chạy cát
    c.fillStyle = '#a5cf7e'; c.fillRect(0, 686, 720, 354); for (let i = 0; i < 260; i++) { c.fillStyle = ['#95c26e', '#b4da8e', '#8ab862'][(r() * 3) | 0]; ell(c, r() * 716, 690 + r() * 346, 4 + r() * 9, 1.6 + r() * 2.2); c.fill(); }
    c.fillStyle = '#ecd8a8'; ell(c, 300, 945, 190, 66); c.fill(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.4; ell(c, 300, 945, 172, 54); c.stroke(); strokePath(c, [[460, 686], [450, 760], [400, 850], [370, 890]], 34, '#ecd8a8');
    for (let i = 0; i < 90; i++) { const x = r() * 716, y = 692 + r() * 340; if (((x - 300) / 200) ** 2 + ((y - 945) / 74) ** 2 < 1) continue; c.fillStyle = ['#ffffff', '#ffd84a', '#c9a0e8'][(r() * 3) | 0]; circ(c, x, y, 1.8); c.fill(); }
    // quảng trường ngắm phóng: gạch sáng, vòng quỹ đạo các hành tinh
    c.fillStyle = '#e6e0d6'; c.fillRect(720, 686, 700, 354); c.strokeStyle = 'rgba(120,105,85,.18)'; c.lineWidth = 1.2; for (let y = 726; y < 1040; y += 40) { c.beginPath(); c.moveTo(720, y); c.lineTo(1420, y); c.stroke(); } for (let x = 720; x <= 1420; x += 40) { c.beginPath(); c.moveTo(x, 686); c.lineTo(x, 1040); c.stroke(); }
    c.save(); c.beginPath(); c.rect(720, 686, 700, 354); c.clip(); c.strokeStyle = 'rgba(90,122,184,.5)'; c.lineWidth = 3; for (const R of [50, 86, 124, 164]) { ell(c, 1070, 945, R * 1.35, R * .56); c.stroke(); } c.fillStyle = '#ffc84a'; ell(c, 1070, 945, 22, 14); c.fill(); for (const [a, R, s, col] of [[.4, 50, 7, '#c99a7a'], [2.5, 86, 9, '#e8a05a'], [5.4, 124, 10, '#5aa6e0'], [3.6, 164, 9, '#d9674a'], [1.2, 164, 12, '#d8b88a']]) { c.fillStyle = col; ell(c, 1070 + Math.cos(a) * R * 1.35, 945 + Math.sin(a) * R * .56, s, s * .66); c.fill(); } c.restore();
    c.fillStyle = '#c4beb2'; c.fillRect(716, 686, 4, 354); c.fillRect(1420, 686, 4, 354);
    // vườn yuja phía đông: đất nâu xốp, luống cỏ, lối đi rơm
    c.fillStyle = '#b8d08a'; c.fillRect(1424, 686, WW - 1424, 354); for (let i = 0; i < 240; i++) { c.fillStyle = ['#a8c47a', '#c8dc9c', '#9aba6c'][(r() * 3) | 0]; ell(c, 1428 + r() * (WW - 1432), 690 + r() * 346, 4 + r() * 9, 1.6 + r() * 2.2); c.fill(); }
    for (const [x0, x1, y] of [[1570, 2200, 772], [1630, 2250, 882], [1570, 2200, 994]]) { c.fillStyle = '#b08a5e'; rr(c, x0, y - 14, x1 - x0, 28, 14); c.fill(); c.fillStyle = 'rgba(90,60,30,.2)'; for (let i = 0; i < 40; i++) { ell(c, x0 + 10 + r() * (x1 - x0 - 20), y - 9 + r() * 18, 3 + r() * 5, 1.4); c.fill(); } }
    strokePath(c, [[1424, 940], [1600, 936], [1900, 938], [2150, 934], [2400, 940]], 24, '#e6d4a0'); strokePath(c, [[1910, 686], [1914, 800], [1910, 938], [1920, 1040]], 22, '#e6d4a0');
    // lối dạo ven biển lát gỗ
    c.fillStyle = '#cfae82'; c.fillRect(0, 1040, WW, 46); c.strokeStyle = 'rgba(100,70,40,.3)'; c.lineWidth = 1.2; for (let x = 0; x < WW; x += 14) { c.beginPath(); c.moveTo(x, 1040); c.lineTo(x, 1084); c.stroke(); } c.fillStyle = '#a8845a'; c.fillRect(0, 1082, WW, 6);
    c.fillStyle = '#ffffff'; for (let x = 20; x < WW; x += 80) c.fillRect(x, 1076, 5, 12); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 1079); c.lineTo(WW, 1079); c.stroke();
    // biển xuân xanh ngọc
    const wv = c.createLinearGradient(0, NRR, 0, WH); wv.addColorStop(0, '#5fc0cc'); wv.addColorStop(1, '#2f8ab4'); c.fillStyle = wv; c.fillRect(0, NRR, WW, WH - NRR);
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(0, NRR); for (let x = 0; x <= WW; x += 20) c.lineTo(x, NRR + 7 + Math.sin(x / 29) * 2.4); c.lineTo(WW, NRR); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.4; for (let i = 0; i < 140; i++) { const x = r() * WW, y = NRR + 18 + r() * 190, w = 4 + r() * 12; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 3, x + w, y); c.stroke(); }
    // đảo Ssuk: vườn hoa trên đỉnh, rừng xanh, bến nhỏ, vài chú mèo; hai đảo nhỏ phía tây
    const isle = (x, y, w, h) => { c.fillStyle = 'rgba(30,70,100,.28)'; ell(c, x, y + 6, w * 1.08, h * .34); c.fill(); c.fillStyle = '#8a7a66'; c.beginPath(); c.moveTo(x - w, y + 4); c.quadraticCurveTo(x - w * .9, y - h * .3, x - w * .5, y - h * .36); c.lineTo(x + w * .6, y - h * .34); c.quadraticCurveTo(x + w * .94, y - h * .2, x + w, y + 4); c.quadraticCurveTo(x, y + 14, x - w, y + 4); c.closePath(); c.fill(); c.fillStyle = '#5a9a58'; c.beginPath(); c.moveTo(x - w * .9, y - h * .16); c.quadraticCurveTo(x - w * .6, y - h * .9, x - w * .1, y - h); c.quadraticCurveTo(x + w * .5, y - h * .96, x + w * .9, y - h * .14); c.quadraticCurveTo(x, y - h * .02, x - w * .9, y - h * .16); c.closePath(); c.fill(); for (let i = 0; i < w * .6; i++) { const a = r() * Math.PI, d = r() * .8; c.fillStyle = ['#4a8a4c', '#6fae62', '#86c070'][(r() * 3) | 0]; ell(c, x + Math.cos(a) * w * d, y - h * .2 - Math.sin(a) * h * .68 * d, 6 + r() * 5, 4 + r() * 3); c.fill(); } };
    isle(300, 1250, 74, 34); isle(900, 1268, 52, 24);
    c.save(); c.translate(0, 172); c.scale(1, .8); isle(2110, 1262, 200, 92); // kéo đảo gần bờ để đứng trên lối dạo nhìn thấy
    for (let i = 0; i < 120; i++) { const a = r() * TAU, d = Math.sqrt(r()); c.fillStyle = ['#ff9ac1', '#ffd84a', '#ffffff', '#c98ae8', '#ff7a6a'][(r() * 5) | 0]; circ(c, 2100 + Math.cos(a) * 74 * d, 1190 + Math.sin(a) * 15 * d, 2.4 + r()); c.fill(); }
    for (const [x, col] of [[1986, '#d9734a'], [2016, '#4a8ab0'], [2222, '#d9734a']]) { c.fillStyle = '#f4ead8'; c.fillRect(x, 1226, 20, 14); c.fillStyle = col; c.beginPath(); c.moveTo(x - 3, 1227); c.lineTo(x + 10, 1217); c.lineTo(x + 23, 1227); c.closePath(); c.fill(); }
    c.fillStyle = '#c9b08a'; c.fillRect(1884, 1252, 50, 7); c.fillStyle = '#8a6a48'; for (const x of [1890, 1908, 1926]) c.fillRect(x, 1256, 4, 12);
    for (const [x, y, col] of [[2060, 1244, '#e8953a'], [2094, 1250, '#ffffff'], [2140, 1246, '#5a5a62'], [2176, 1250, '#e8b87a']]) { c.fillStyle = col; ell(c, x, y, 7, 4.4); c.fill(); circ(c, x + 7, y - 5, 4); c.fill(); c.beginPath(); c.moveTo(x + 4, y - 7); c.lineTo(x + 5, y - 12); c.lineTo(x + 8, y - 8); c.moveTo(x + 7, y - 8); c.lineTo(x + 10, y - 12); c.lineTo(x + 11, y - 6); c.fill(); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 6, y); c.quadraticCurveTo(x - 13, y - 2, x - 11, y - 9); c.stroke(); } c.restore();
    // mũi tên về Mokpo
    c.fillStyle = 'rgba(255,255,255,.6)';
    for (const ax of [150, 110]) { c.beginPath(); c.moveTo(ax, 628); c.lineTo(ax - 16, 640); c.lineTo(ax, 652); c.lineTo(ax - 5, 640); c.closePath(); c.fill(); }
  }

  // ───── va chạm ─────
  function distSeg(px, py, [x1, y1], [x2, y2]) {
    const dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - x1 - dx * t, py - y1 - dy * t);
  }
  function blocked(x, y, r = 9, skip) {
    if (x < B.x0 || x > B.x1 || y < B.y0 || y > B.y1) return true;
    for (const [rx, ry, rw, rh] of rects) if (x + r > rx && x - r < rx + rw && y + r > ry && y - r < ry + rh) return true;
    for (const cc of circs) { if (cc === skip || !cc[2]) continue; if (Math.hypot(x - cc[0], y - cc[1]) < r + cc[2]) return true; }
    if (RID === 'school') {
      if (y + r > ROAD.y0 - 2 && y - r < ROAD.y1 + 2) {
        if (x - r < ROAD.cx0 || x + r > ROAD.cx1) return true;
        for (const car of cars) if (Math.abs(car.x - (ROAD.cx0 + ROAD.cx1) / 2) < car.half + 44 && Math.abs(y - (car.y - 10)) < 26) return true;
      }
      return false;
    }
    if (RID === 'city' || RID === 'campus' || RID === 'ski' || RID === 'apt' || RID === 'yeouido' || RID === 'sangam') return false;
    if (RID === 'daejeon') return y + r > RY0 - 8 && !(x - r > EXB.x0 && x + r < EXB.x1);
    if (RID === 'gamcheon') return y + r > GCR0 - 22;
    if (RID === 'gwangalli') return y + r > GLSH - 14;
    if (RID === 'hahoe') return y + r > HHR - 14;
    if (RID === 'chuncheon') return y + r > CCR - 14 && !(Math.abs(x - SKX) < 18 && y < CCR + 104);
    if (RID === 'seongsu') return y + r > SSR - 14;
    if (RID === 'daegu') return y + r > DGR - 14;
    if (RID === 'sokcho') return y + r > SKR - 14;
    if (RID === 'gwanghwamun') return y + r > GHR - 14;
    if (RID === 'boseong') return y + r > BSR - 14;
    if (RID === 'paju') return y + r > PJR - 14;
    if (RID === 'ulsan') return y + r > ULR - 14;
    if (RID === 'cheongju') return y + r > CJR - 14;
    if (RID === 'mokpo') return y + r > MPR - 14;
    if (RID === 'goheung') return y + r > NRR - 14;
    if (RID === 'gwangju') return y + r > GWR - 14;
    if (RID === 'sejong') return y + r > SJR - 14 || ((x - SJL.x) / (SJL.rx + 12 + r)) ** 2 + ((y - SJL.y) / (SJL.ry + 10 + r)) ** 2 < 1;
    if (RID === 'hanok') return ((x - LP.x) / (LP.rx + r)) ** 2 + ((y - LP.y) / (LP.ry + r)) ** 2 < 1;
    if (RID === 'gyeongju') return ((x - GP.x) / (GP.rx + r)) ** 2 + ((y - GP.y) / (GP.ry + r)) ** 2 < 1;
    if (RID === 'suncheon') return ((x - MF.x) / (MF.rx + r)) ** 2 + ((y - MF.y) / (MF.ry + r)) ** 2 < 1 || (x + r > RF.x0 && y + r > RF.y0 && !onBoardwalk(x, y));
    if (RID === 'incheon') {
      if (x + r > AF.x0 && y + r > AF.y0 - 6) return true;
      if (x - r < CAN.x1 + CAN.hw && Math.abs(y - CY(Math.min(x, CAN.x1))) < CAN.hw + r && (x < CAN.x1 || (x - CAN.x1) ** 2 + (y - CY(CAN.x1)) ** 2 < (CAN.hw + r) ** 2)) return !BRG.some(([b0, b1]) => x - r > b0 && x + r < b1);
      return false;
    }
    if (RID === 'jeju') return y + r > seaY(x) - 10;
    if (RID === 'beach') return (x + r > BW.x1 && y + r > 612) || (y + r > SHORE && (x - r < BW.x0 || x + r > BW.x1));
    if (RID === 'river') return y + r > 930 && (x - r < PIER.x0 || x + r > PIER.x1 || y > PIER.y1);
    if (RID === 'market') {
      if (y + r > CANAL.y0 - 6 && y - r < CANAL.y1 + 4 && (x - r < CANAL.bx0 + 6 || x + r > CANAL.bx1 - 6)) return true;
      return false;
    }
    if (((x - POND.x) / (POND.rx + r)) ** 2 + ((y - POND.y) / (POND.ry + r)) ** 2 < 1) return true;
    for (let i = 0; i < STREAM.length - 1; i++) if (distSeg(x, y, STREAM[i], STREAM[i + 1]) < 20 + r) return true;
    if (x + r > PADDY.x && x - r < PADDY.x + PADDY.w && y + r > PADDY.y && y - r < PADDY.y + PADDY.h + 20) return true;
    return false;
  }
  function moveBody(b, dx, dy, r) {
    let moved = false;
    if (dx && !blocked(b.x + dx, b.y, r)) { b.x += dx; moved = true; }
    if (dy && !blocked(b.x, b.y + dy, r)) { b.y += dy; moved = true; }
    return moved;
  }

  // ───── hạt: cánh hoa, bướm, mây ─────
  const clouds = [0, 1, 2, 3].map(i => ({ x: i * 600, y: 200 + i * 280, r: 260 + i * 40 }));
  const FLY = { village: [[880, 850], [1120, 850], [1640, 760], [380, 770], [760, 640]], market: [[300, 880], [760, 890], [1210, 880], [1660, 910], [700, 1100]], school: [[1150, 1110], [700, 1160], [1500, 1150], [1700, 570], [1360, 700]], river: [[700, 800], [1400, 640], [1650, 780], [300, 760], [1050, 640]], beach: [[600, 700], [1100, 760], [1700, 800], [350, 820], [1950, 700]], city: [[260, 1040], [880, 1100], [2150, 1060], [1600, 1080], [700, 900]], hanok: [[560, 1000], [1200, 820], [1900, 900], [1500, 980], [700, 1080]], jeju: [[1150, 900], [1300, 1000], [1050, 980], [1700, 760], [900, 760]], campus: [[1700, 1080], [1500, 950], [1950, 1120], [600, 1000], [2100, 1110]], ski: [[600, 1000], [700, 1100], [800, 1000], [900, 1100], [1000, 1000]], apt: [[1900, 1100], [2100, 1080], [1700, 1110], [800, 880], [1500, 1100]], yeouido: [[1600, 960], [1800, 1060], [2100, 960], [700, 1060], [2250, 1060]], gyeongju: [[820, 1000], [960, 1050], [1060, 990], [1700, 1120], [2250, 960]], suncheon: [[700, 980], [1480, 1060], [1500, 880], [1000, 820], [420, 760]], incheon: [[400, 830], [700, 1030], [1300, 1040], [150, 1060], [900, 820]], sangam: [[480, 1000], [900, 1060], [1300, 1000], [1700, 1060], [700, 900]], daejeon: [[420, 980], [900, 1000], [1600, 990], [1900, 1000], [1200, 860]], gamcheon: [[440, 980], [1000, 960], [1600, 990], [2000, 950], [1300, 760]], gwangalli: [[440, 760], [880, 1000], [1600, 990], [2000, 950], [1300, 760]], hahoe: [[600, 990], [1000, 720], [1560, 990], [1900, 820], [300, 880]], chuncheon: [[600, 760], [1000, 900], [1400, 760], [2200, 760], [300, 900]], seongsu: [[560, 950], [760, 1000], [1100, 740], [1420, 740], [320, 960]], daegu: [[560, 740], [1160, 760], [1480, 760], [2200, 940], [300, 940]], sokcho: [[560, 760], [900, 900], [1300, 740], [1900, 880], [2200, 940]], gwanghwamun: [[560, 760], [900, 940], [1300, 740], [1900, 960], [2200, 940]], boseong: [[1250, 760], [700, 1020], [2150, 860], [1700, 1030], [450, 900]], paju: [[600, 800], [1100, 820], [1500, 900], [1900, 800], [400, 1000]], ulsan: [[700, 760], [1250, 900], [1650, 950], [2000, 880], [420, 980]], sejong: [[420, 760], [700, 790], [1000, 900], [1900, 760], [250, 900]], gwangju: [[300, 760], [760, 760], [1000, 900], [1900, 760], [2200, 900]], cheongju: [[300, 760], [700, 900], [1000, 900], [1900, 760], [2200, 900]], mokpo: [[300, 760], [700, 760], [1000, 900], [1900, 760], [2200, 900]], goheung: [[640, 780], [560, 960], [1480, 960], [1800, 830], [2300, 960]] };
  const flies = [0, 1, 2, 3, 4].map(i => ({ x: 860 + i * 80, y: 820 + (i % 2) * 60, i, t: i * 2, c: ['#fff', '#ffe36b', '#ffb3c6', '#fff', '#b3e0ff'][i] }));
  function updateFx(dt, view) {
    const snow = RID === 'ski' || RID === 'chuncheon' || RID === 'gwanghwamun' || RID === 'cheongju' || RID === 'mokpo';
    if (RID === 'paju') while (parts.length < DEF[RID].petals) parts.push({ x: view.x + Math.random() * (view.w + 260) - 60, y: view.y - 30 - Math.random() * view.h * .6, vx: -70, vy: 560 + Math.random() * 140, a: 0, s: 10 + Math.random() * 8, life: 1.8 + Math.random() });
    while (parts.length < DEF[RID].petals) parts.push({ x: view.x + Math.random() * (view.w + 200) - 100, y: view.y - 20 - Math.random() * view.h * .6, vx: snow ? (Math.random() - .5) * 14 : 14 + Math.random() * 20, vy: snow ? 24 + Math.random() * 30 : 18 + Math.random() * 16, a: Math.random() * TAU, s: snow ? 1 + Math.random() * 2.2 : 1.6 + Math.random() * 1.6, life: snow ? 9 + Math.random() * 6 : 6 + Math.random() * 6 });
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life -= dt; p.a += dt * 2;
      p.x += (p.vx + Math.sin(p.a) * 14) * dt; p.y += p.vy * dt;
      if (p.life < 0 || p.y > view.y + view.h + 30 || p.x > view.x + view.w + 120 || p.x < view.x - 140) parts.splice(i, 1);
    }
    for (const cl of clouds) { cl.x += 12 * dt; if (cl.x > WW + 400) cl.x = -400; }
    for (const f of flies) { const [hx, hy] = FLY[RID][f.i]; f.t += dt; f.x += (hx + Math.sin(f.t * 1.3) * 50 - f.x) * dt * .8; f.y += (hy - 30 + Math.cos(f.t * 1.7) * 26 - f.y) * dt * .8; }
  }

  // ───── vẽ ─────
  let vignette = null;
  function makeVignette(w, h, d) {
    const cv = document.createElement('canvas'); cv.width = Math.ceil(w * d); cv.height = Math.ceil(h * d);
    const c = cv.getContext('2d'); c.scale(d, d);
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(255,214,160,.16)'); g.addColorStop(.6, 'rgba(255,214,160,0)'); g.addColorStop(1, 'rgba(90,60,150,.10)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const v = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .45, w / 2, h / 2, Math.max(w, h) * .75);
    v.addColorStop(0, 'rgba(40,20,50,0)'); v.addColorStop(1, 'rgba(40,20,50,.28)');
    c.fillStyle = v; c.fillRect(0, 0, w, h);
    vignette = cv;
  }

  function draw(ctx, cam, Z, dpr, P, state) {
    const k = dpr * Z;
    const vw = cam.w, vh = cam.h;
    ctx.setTransform(k, 0, 0, k, -cam.x * k, -cam.y * k);
    ctx.imageSmoothingEnabled = true;
    if (!ground) buildGround(GS);
    ctx.drawImage(ground, cam.x * GS, cam.y * GS, vw * GS, vh * GS, cam.x, cam.y, vw, vh);
    const t = state.time;
    // nước lấp lánh
    if (RID === 'market') {
      if (cam.y + vh > CANAL.y0) {
        ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        for (let i = 0; i < 40; i++) {
          const x = cam.x + ((i * 97 + t * 14) % (vw + 40)) - 20, y = CANAL.y0 + 10 + (i * 37) % 60, a = (Math.sin(t * 1.5 + i) + 1) / 2;
          if (x > CANAL.bx0 - 10 && x < CANAL.bx1 + 10) continue;
          ctx.globalAlpha = a * .8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10 + a * 8, y); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    } else if (RID === 'river') {
      if (cam.y + vh > 950) {
        ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        for (let i = 0; i < 46; i++) {
          const x = cam.x + ((i * 97 + t * 12) % (vw + 40)) - 20, y = 962 + (i * 37) % 180, a = (Math.sin(t * 1.5 + i) + 1) / 2;
          if ((x > 236 && x < 380) || (x > PIER.x0 - 12 && x < PIER.x1 + 12 && y < 1090)) continue;
          ctx.globalAlpha = a * .8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10 + a * 8, y); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    } else if (RID === 'beach') {
      if (cam.y + vh > SHORE - 30) {
        ctx.fillStyle = 'rgba(255,255,255,.7)';
        for (const k of [0, 1]) {
          const ph = t * .6 + k * .5, adv = (Math.sin(ph * Math.PI) + 1) / 2;
          ctx.globalAlpha = .35 + .4 * (1 - adv);
          ctx.beginPath(); const x0 = Math.max(0, cam.x - 20), x1 = Math.min(BW.x0, cam.x + vw + 20);
          for (let x = x0; x <= x1; x += 10) ctx.lineTo(x, SHORE - 4 - adv * 16 + Math.sin(x / 38 + t * 1.6 + k * 2) * 3);
          for (let x = x1; x >= x0; x -= 10) ctx.lineTo(x, SHORE + 4 - adv * 16 + Math.sin(x / 38 + t * 1.6 + k * 2) * 3 + 5);
          ctx.closePath(); ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        for (let i = 0; i < 50; i++) {
          const x = cam.x + ((i * 97 + t * 10) % (vw + 40)) - 20, y = SHORE + 30 + (i * 37) % 250, a = (Math.sin(t * 1.5 + i) + 1) / 2;
          if (x > BW.x0 - 10 && x < BW.x1 + 10 && y < BW.y1 + 40) continue;
          ctx.globalAlpha = a * .8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10 + a * 8, y); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    } else if (RID === 'hanok' && cam.y + vh > LP.y - LP.ry) {
      ctx.save(); ell(ctx, LP.x, LP.y, LP.rx - 4, LP.ry - 4); ctx.clip();
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (let i = 0; i < 16; i++) {
        const x = LP.x - 180 + ((i * 53 + t * 9) % 360), y = LP.y - 60 + (i * 37) % 120, a = (Math.sin(t * 1.5 + i) + 1) / 2;
        ctx.globalAlpha = a * .7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10 + a * 8, y); ctx.stroke();
      }
      ctx.restore(); ctx.globalAlpha = 1;
    } else if (RID === 'gyeongju' && cam.y + vh > GP.y - GP.ry && cam.x + vw > GP.x - GP.rx) {
      ctx.save(); ell(ctx, GP.x, GP.y, GP.rx - 4, GP.ry - 4); ctx.clip();
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (let i = 0; i < 18; i++) {
        const x = GP.x - 200 + ((i * 53 + t * 9) % 400), y = GP.y - 55 + (i * 37) % 110, a = (Math.sin(t * 1.5 + i) + 1) / 2;
        ctx.globalAlpha = a * .7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10 + a * 8, y); ctx.stroke();
      }
      ctx.restore(); ctx.globalAlpha = 1;
    } else if (RID === 'suncheon' && cam.y < 390) {
      ctx.strokeStyle = 'rgba(255,240,200,.75)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (let i = 0; i < 44; i++) {
        const x = cam.x + ((i * 97 + t * 8) % (vw + 40)) - 20, y = 310 + (i * 23) % 68, a = (Math.sin(t * 1.5 + i) + 1) / 2;
        ctx.globalAlpha = a * .7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8 + a * 8, y); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (RID === 'jeju' && cam.y + vh > 960 && cam.x + vw > 1460) {
      ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (let i = 0; i < 40; i++) {
        const x = cam.x + ((i * 97 + t * 10) % (vw + 40)) - 20, y = 980 + (i * 37) % 220, a = (Math.sin(t * 1.5 + i) + 1) / 2;
        if (y < seaY(x) + 14) continue;
        ctx.globalAlpha = a * .8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10 + a * 8, y); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (RID === 'village' && cam.y < POND.y + POND.ry) {
      ctx.save(); ell(ctx, POND.x, POND.y, POND.rx - 4, POND.ry - 4); ctx.clip();
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (let i = 0; i < 14; i++) {
        const x = POND.x - 170 + ((i * 53 + t * 9) % 340), y = POND.y - 70 + (i * 37) % 140, a = (Math.sin(t * 1.5 + i) + 1) / 2;
        ctx.globalAlpha = a * .8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10 + a * 8, y); ctx.stroke();
      }
      ctx.restore(); ctx.globalAlpha = 1;
    }
    // sắp xếp theo chiều sâu
    const list = [];
    const inView = (x, y, m) => x > cam.x - m && x < cam.x + vw + m && y > cam.y - 40 && y < cam.y + vh + m * 1.6;
    for (const ob of objs) if (inView(ob.x, ob.y, 280)) list.push({ y: ob.y, ob });
    for (const n of npcs) if (inView(n.x, n.y, 60)) list.push({ y: n.y, n });
    for (const d of dyn) if (inView(d.x, d.y, 300)) list.push({ y: d.y, d });
    for (const car of cars) if (inView(car.x, car.y, 120)) list.push({ y: car.y, car });
    list.push({ y: pet.y, pet: true });
    list.push({ y: P.y, p: true });
    list.sort((a, b) => a.y - b.y);
    for (const it of list) {
      if (it.ob) { const sp = spriteOf(it.ob); ctx.drawImage(sp.cv, it.ob.x + sp.bx, it.ob.y + sp.by, sp.bw, sp.bh); }
      else if (it.d) it.d.f(ctx);
      else if (it.car) { const sp = spriteOf({ kind: 'car', o: { kind: it.car.kind, col: it.car.col, dir: it.car.dir } }); ctx.drawImage(sp.cv, it.car.x + sp.bx, it.car.y + sp.by, sp.bw, sp.bh); }
      else if (it.n) { const n = it.n; ctx.save(); ctx.translate(n.x, n.y); drawChibi(ctx, n.look, n.dir, n.t, false); ctx.restore(); }
      else if (it.pet) { ctx.save(); ctx.translate(pet.x, pet.y); ctx.scale(pet.flip, 1); ART[pet.kind](ctx, t, pet.moving); ctx.restore(); }
      else { ctx.save(); ctx.translate(P.x, P.y); drawChibi(ctx, LOOK[state.char], P.dir, P.t, P.walk); ctx.restore(); }
    }
    // cánh hoa bay
    if (RID === 'ski') liftOverlay(ctx, t);
    if (RID === 'paju') { ctx.strokeStyle = 'rgba(205,218,234,.55)'; ctx.lineWidth = 1.1; ctx.beginPath(); for (const p of parts) { ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.s * .125, p.y - p.s); } ctx.stroke(); ctx.fillStyle = 'rgba(70,90,120,.07)'; ctx.fillRect(cam.x, cam.y, vw, vh); }
    else if (RID === 'ski' || RID === 'chuncheon' || RID === 'gwanghwamun' || RID === 'cheongju' || RID === 'mokpo') { for (const p of parts) { ctx.fillStyle = p.s > 2.2 ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.75)'; circ(ctx, p.x, p.y, p.s); ctx.fill(); } }
    else for (const p of parts) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = RID === 'hahoe' ? (p.s > 2.4 ? '#f0a03a' : '#d9572e') : RID === 'suncheon' ? (p.s > 2.4 ? '#f6eedb' : '#e6d8b4') : RID === 'seongsu' ? (p.s > 2.4 ? '#ffffff' : '#f1eee6') : RID === 'daegu' ? (p.s > 2.4 ? '#fff6d6' : '#ffe9a8') : RID === 'sokcho' ? (p.s > 2.4 ? '#ffc43a' : '#e5484d') : RID === 'ulsan' ? (p.s > 2.4 ? '#ffffff' : '#fff6c8') : RID === 'sejong' ? (p.s > 2.4 ? '#f2c14e' : '#e8913a') : RID === 'gwangju' ? (p.s > 2.4 ? '#f2b630' : '#d9542f') : p.s > 2.4 ? '#ffd1dc' : '#ffb3c6'; ell(ctx, 0, 0, p.s * 1.5, p.s * .8); ctx.fill(); ctx.restore(); }
    if (RID !== 'ski' && RID !== 'chuncheon' && RID !== 'gwanghwamun' && RID !== 'paju' && RID !== 'cheongju' && RID !== 'mokpo') for (const f of flies) { const w = Math.abs(Math.sin(f.t * 18)) * 4 + 1; ctx.fillStyle = f.c; ell(ctx, f.x - 2.5, f.y, w, 3.2); ctx.fill(); ell(ctx, f.x + 2.5, f.y, w, 3.2); ctx.fill(); }
    // bóng mây
    if (RID === 'market') lanterns(ctx, t, cam);
    for (const cl of clouds) { const g = ctx.createRadialGradient(cl.x, cl.y, 10, cl.x, cl.y, cl.r); g.addColorStop(0, 'rgba(40,60,100,.08)'); g.addColorStop(1, 'rgba(40,60,100,0)'); ctx.fillStyle = g; ell(ctx, cl.x, cl.y, cl.r, cl.r * .6); ctx.fill(); }
    drawMarkers(ctx, P, state);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (vignette) ctx.drawImage(vignette, 0, 0, vignette.width / dpr, vignette.height / dpr);
  }

  // dây đèn lồng giăng ngang phố chợ
  function lanterns(ctx, t, cam) {
    const rows = [[330, 392], [2030, 400]];
    const [[x0, y0], [x1, y1]] = rows;
    if (cam.y > 470 || cam.y + cam.h < 300) return;
    const span = 300;
    for (let sx = x0; sx < x1; sx += span) {
      const ex = Math.min(x1, sx + span), sag = 26;
      ctx.strokeStyle = 'rgba(60,50,50,.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(sx, y0); ctx.quadraticCurveTo((sx + ex) / 2, y0 + sag * 2, ex, y0); ctx.stroke();
      for (let k = 1; k < 7; k++) {
        const u = k / 7, x = sx + (ex - sx) * u, y = y0 + 4 * sag * u * (1 - u);
        const sw = Math.sin(t * 2 + x * .05) * 1.5;
        ctx.save(); ctx.translate(x + sw, y + 4);
        ctx.fillStyle = 'rgba(255,200,120,.22)'; circ(ctx, 0, 9, 13); ctx.fill();
        ctx.fillStyle = ['#e5484d', '#ff9f43', '#e5484d', '#ffd24a'][(k + Math.floor(sx / span)) % 4]; ell(ctx, 0, 9, 7, 9); ctx.fill();
        ctx.fillStyle = '#5b3a24'; ctx.fillRect(-4, -1, 8, 2); ctx.fillRect(-4, 17, 8, 2);
        ctx.restore();
      }
    }
  }

  function bubble(ctx, x, y, col, txt, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.18)'; circ(ctx, 1, 2, 11); ctx.fill();
    ctx.fillStyle = col; circ(ctx, 0, 0, 11); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-4, 8); ctx.lineTo(0, 15); ctx.lineTo(4, 8); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; circ(ctx, 0, 0, 11); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = `800 14px "Be Vietnam Pro",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 1);
    ctx.restore();
  }
  function label(ctx, x, y, txt) {
    ctx.font = `700 11px "Be Vietnam Pro",sans-serif`;
    const w = ctx.measureText(txt).width + 14;
    ctx.fillStyle = 'rgba(43,34,48,.82)'; rr(ctx, x - w / 2, y - 9, w, 18, 9); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y + .5);
  }
  const MK = { x_namu: 120, z_taegeukgi: 120, z_bomyeok: 120, z_seojeom: 96, z_hakgyo: 110, h_annaeso: 120, h_maejeom: 96, h_bunsu: 140, h_tenteu: 90, h_sseuregi: 60, h_geumji: 104, h_yuramseon: 70, b_parasol: 110, b_morae: 90, b_jogae: 40, b_pado: 40, b_gujodae: 150, b_hoetjip: 96, b_maepyoso: 130, b_deungdae: 205, m_hwanjeonso: 172, m_hwajangpum: 168, m_baekhwajeom: 160, m_nojeom: 136, m_eomuk: 136, m_pachulso: 168, m_yeok: 168, m_dongsang: 150, j_hanji: 112, j_minbak: 118, j_buchae: 112, j_jangdokdae: 66, j_doldam: 52, j_geune: 168, j_hongsi: 112, j_umul: 130, j_yeonkkot: 28, j_jeongja: 168, u_gonghang: 150, u_choga: 140, u_jeongnang: 80, u_olle: 96, u_batdam: 48, u_bawi: 40, u_dolhareubang: 110, c_daehakgyo: 124, c_gisuksa: 78, c_dongari: 120, c_gesipan: 100, c_jeongmun: 172, c_sigyetap: 214, c_haksaengsikdang: 168, c_eunhaengnamu: 132, p_ripeuteu: 180, p_nunsaram: 84, p_sseolmae: 30, p_sanjang: 150, p_eoreum: 24, p_nunssaum: 30, p_seukijang: 72, a_dong: 120, a_sadaricha: 90, a_upyeonham: 80, a_gwallisamuso: 150, a_mikkeureomteul: 120, a_siso: 50, a_gyeongnodang: 150, y_hoejeonmun: 70, y_jeunggwon: 130, y_bilding: 130, y_taeksi: 120, y_foodtruck: 140, y_gogijip: 160, y_daeyeoso: 80, q_bulguksa: 140, q_seokgatap: 168, q_hanbokdaeyeo: 112, q_gyeongjuppang: 112, q_bangmulgwan: 122, q_sinjong: 150, q_cheomseongdae: 168, q_kkotbat: 28, q_mudae: 150, w_saengtaegwan: 170, w_bunlijang: 124, w_gisang: 132, w_jeonmangdae: 186, w_wondumak: 128, w_jjangttungeo: 24, w_nongge: 24, w_tamsaseon: 46, w_dekeugil: 16, n_suro: 14, n_sutaek: 44, n_churipguk: 186, n_eungeupsil: 104, n_jiwonsenteo: 176, n_cheoldo: 106, n_rimujin: 112, n_teomineol: 186, n_kateu: 38, o_bangsongguk: 166, o_onair: 74, o_gonggaehol: 150, o_jeongwangpan: 186, o_dmcyeok: 118, o_junggyecha: 104, o_kamera: 66, o_yaoemudae: 176, o_eoksae: 60, o_pungnyeok: 190, e_gwahakgwan: 180, e_yeonguso: 200, e_robotgwan: 140, e_daejeonyeok: 118, e_ppangjip: 104, e_bunsu: 86, e_hanbittap: 296, e_cheonmundae: 152, e_tashu: 56, e_expodari: 30, v_photozone: 112, v_wangja: 104, v_saekjip: 196, v_jeonmangdae: 204, v_eomuk: 122, v_gongbang: 118, v_hotteok: 100, v_mulgogi: 66, v_uchetong: 132, l_hoesenteo: 206, l_oceanview: 232, l_chimaek: 222, l_busking: 110, l_gwallamseok: 116, l_mangru: 170, l_moraejogak: 70, l_yacht: 60, f_talbangmulgwan: 214, f_jonggatjip: 200, f_giwajip: 196, f_jangseung: 136, f_talchumjang: 116, f_samsindang: 130, f_gamnamu: 100, f_heukdam: 58, f_heosuabi: 84, f_narutbae: 40, r_dakgalbi: 158, r_makguksu: 158, r_hakdang: 102, r_unjeonhagwon: 134, r_nunkkot: 120, r_haksamo: 168, r_reilbaikeu: 90, r_skywalk: 98, r_namiseom: 74, r_keibeulka: 146, g_gongyu: 106, g_sujehwa: 154, g_byeokdol: 120, g_popup: 212, g_seongsuyeok: 180, g_ttareungi: 96, g_peullimaket: 172, g_badakbunsu: 70, g_nabi: 100, dg_geomjinsenteo: 112, dg_yangnyeongsi: 156, dg_yakjae: 138, dg_sangdamsenteo: 122, dg_swimteo: 126, dg_geuneulmak: 100, dg_undonggigu: 80, dg_daejong: 146, dg_napjakmandu: 164, dg_jinggeomdari: 40, sk_seoraksan: 140, sk_sanbuljosim: 116, sk_susansijang: 140, sk_dakgangjeong: 190, sk_ojingeo: 118, sk_heundeulbawi: 140, sk_danpung: 152, sk_abaimaeul: 150, sk_gaetbae: 100, sk_yeonggeumjeong: 40, gh_gapandae: 96, gh_gwanghwamun: 120, gh_sumunjang: 74, gh_geunjeongjeon: 150, gh_haechi: 104, gh_bungeoppang: 120, gh_gunbam: 110, gh_sejong: 160, gh_isunsin: 236, gh_bitchukje: 196, bs_chatjip: 150, bs_gamasot: 120, bs_icecream: 200, bs_chukje: 170, bs_dagi: 60, bs_chatbaguni: 60, bs_mullebanga: 120, bs_cheoljjuk: 60, bs_bomnamul: 50, pj_chulpandosi: 84, pj_heonchaekbang: 150, pj_bukkape: 160, pj_cheoma: 100, pj_inswaeso: 150, pj_hwalja: 84, pj_murungdeongi: 24, pj_ubi: 56, pj_jogaksang: 128, pj_geurimchaek: 116, ul_joseonso: 112, ul_keurein: 150, ul_susochungjeonso: 162, ul_goraebangmulgwan: 126, ul_keonteineo: 100, ul_amgakhwa: 132, ul_gorae: 108, ul_taehwaru: 196, ul_simnidaesup: 84, ul_daenamu: 128, ul_ganjeolgot: 84, ul_yeoneo: 24, sj_cheongsa: 66, sj_oksangjeongwon: 162, sj_doseogwan: 72, sj_eoulling: 128, sj_beoseuchaero: 152, sj_hannuri: 150, sj_kosmoseu: 84, sj_mugunghwa: 120, sj_yumocha: 70, sj_hosugongwon: 84, sj_geumgang: 24, sj_ieungdari: 24, gw_biennale: 84, gw_acc: 46, gw_penguin: 146, gw_gungoguma: 118, gw_chungjangno: 150, gw_mudeungsan: 84, gw_kkachibap: 120, gw_ijel: 92, gw_gukhwa: 92, gw_buk: 62, gw_gimjang: 64, gw_yeongsangang: 24, cj_osong: 64, cj_gugeupcha: 58, cj_goinswae: 142, cj_gyeranppang: 148, cj_suamgol: 128, cj_seongangil: 147, cj_sangdangsanseong: 84, cj_plataneoseu: 120, cj_jikji: 124, cj_teuri: 172, cj_hoppang: 116, cj_musimcheon: 24, mp_yudalsan: 84, mp_yeoksagwan: 118, mp_geoneomul: 152, mp_sebalnakji: 134, mp_hongeo: 100, mp_keibeulka: 106, mp_dongbaek: 114, mp_yeogaekseon: 122, mp_yujacha: 154, mp_dadohae: 98, mp_mokpodaegyo: 84, mp_gatbawi: 62, nr_paryeongsan: 84, nr_ujusenteo: 108, nr_gwahakgwan: 80, nr_aicheheom: 78, nr_balsadae: 84, nr_anjeon: 110, nr_buncheong: 76, nr_bungyo: 104, nr_maehwa: 84, nr_samchi: 134, nr_yujabat: 84, nr_ssukseom: 84 };
  const flatPr = (x, y, h = 0) => [x, y - h];
  function diamond(ctx, x, y) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(-5.5, -5.5, 11, 11); ctx.fillStyle = '#2bb38a'; ctx.fillRect(-3.5, -3.5, 7, 7); ctx.restore(); }
  // pr(x, y, h): điểm cao h trên mặt đất (x, y) hiện ở đâu trên khung vẽ
  function drawMarkers(ctx, P, state, pr = flatPr) {
    const t = state.time;
    for (const n of npcs) {
      const info = NPCS[n.id], st = state.topicState(info.topic);
      const [mx, my] = pr(n.x, n.y, 70), y = my + Math.sin(t * 4 + n.x) * 2.5;
      if (st === 'new') bubble(ctx, mx, y, '#ff5d8f', '!');
      else if (st === 'next') bubble(ctx, mx, y, '#f59f00', '!', 1.15);
      else if (st === 'locked') bubble(ctx, mx, y, '#9a93a0', '?', .85);
      else if (st === 'done') { const s = state.stars(info.topic); for (let i = 0; i < 3; i++) star(ctx, mx - 12 + i * 12, my + 4, 5.5, 2.4, i < s ? '#ffc83d' : 'rgba(255,255,255,.6)'); }
      if (Math.hypot(P.x - n.x, P.y - n.y) < 130) { const [lx, ly] = pr(n.x, n.y, 0); label(ctx, lx, ly + 14, `${info.name} · ${info.topic === 'test' ? 'Thi thử' : TOPIC_NAME[info.topic]}`); }
    }
    for (const s of signs) if (!state.found(s.id)) { const [x, y] = pr(s.x, s.y, MK[s.id] || 72); diamond(ctx, x, y + Math.sin(t * 3 + s.x) * 3); }
    for (const g of gates) { const [x, y] = pr(g.x + g.lx, g.y, g.ly); label(ctx, x, y + Math.sin(t * 3) * 3, g.label); }
    if (!state.found(pet.id)) { const [x, y] = pr(pet.x, pet.y, 34); diamond(ctx, x, y + Math.sin(t * 3) * 3); }
    // mũi tên chỉ đường
    const q = state.questNpc();
    const n = q && (npcs.find(m => m.id === q) || gates.find(g => g.id === q));
    if (n) {
      const d = Math.hypot(n.x - P.x, n.y - P.y);
      if (d > 170) {
        const [px, py] = pr(P.x, P.y, 22), a = Math.atan2(n.y - 30 - (P.y - 22), n.x - P.x);
        ctx.save(); ctx.translate(px + Math.cos(a) * 40, py + Math.sin(a) * 30); ctx.rotate(a);
        ctx.globalAlpha = .75 + Math.sin(t * 5) * .25;
        ctx.fillStyle = '#ff5d8f'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(-6, -8); ctx.lineTo(-2, 0); ctx.lineTo(-6, 8); ctx.closePath(); ctx.stroke(); ctx.fill();
        ctx.restore();
      }
    }
    const near = state.near;
    if (near) {
      const [x, y0] = pr(near.x, near.y, near.type === 'npc' ? 96 : near.type === 'pet' ? 52 : near.type === 'gate' ? 70 : (MK[near.id] || 72) + 20), y = y0 + Math.sin(t * 5) * 2;
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = '#fff'; rr(ctx, -15, -11, 30, 22, 11); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-4, 10); ctx.lineTo(0, 16); ctx.lineTo(4, 10); ctx.fill();
      ctx.fillStyle = '#2b2230'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (near.type === 'npc') { for (let i = -1; i <= 1; i++) { circ(ctx, i * 6, 0, 2.2); ctx.fill(); } }
      else if (near.type === 'gate') { ctx.font = `800 15px "Be Vietnam Pro",sans-serif`; ctx.fillText(near.arrow, 0, 1); }
      else { ctx.font = `15px ${KFONT}`; ctx.fillText('가', 0, 1); }
      ctx.restore();
    }
  }

  function updateActors(dt, P) {
    if (RID === 'school') updateCars(dt, P);
    if (RID === 'river') { RB.x += 26 * dt; if (RB.x > WW + 160) RB.x = -160; }
    const walkers = RID === 'city' ? WALK : RID === 'hanok' ? WALKH : RID === 'jeju' ? WALKJ : RID === 'campus' ? WALKC : RID === 'ski' ? WALKS : RID === 'apt' ? WALKA : RID === 'yeouido' ? WALKY : RID === 'gyeongju' ? WALKG : RID === 'suncheon' ? WALKN : RID === 'incheon' ? WALKI : RID === 'sangam' ? WALKD : RID === 'daejeon' ? WALKE : RID === 'gamcheon' ? WALKV : RID === 'gwangalli' ? WALKL : RID === 'hahoe' ? WALKHH : RID === 'chuncheon' ? WALKCC : RID === 'seongsu' ? WALKSS : RID === 'daegu' ? WALKDG : RID === 'sokcho' ? WALKSK : RID === 'gwanghwamun' ? WALKGH : RID === 'boseong' ? WALKBS : RID === 'paju' ? WALKPJ : RID === 'ulsan' ? WALKUL : RID === 'sejong' ? WALKSJ : RID === 'gwangju' ? WALKGW : RID === 'cheongju' ? WALKCJ : RID === 'mokpo' ? WALKMP : RID === 'goheung' ? WALKNR : null;
    if (RID === 'yeouido') for (const v of VEH) { v.x += v.v * dt; if (v.x > WW + 160) v.x = -160; if (v.x < -160) v.x = WW + 160; }
    if (walkers) for (const w of walkers) { w.x += w.v * dt; if ((w.v > 0 && w.x > (w.x1 || 2330)) || (w.v < 0 && w.x < (w.x0 || 70))) w.v *= -1; }
    for (const n of npcs) {
      n.t += dt;
      const dx = P.x - n.x, dy = P.y - n.y;
      if (Math.hypot(dx, dy) < 150) n.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
      else n.dir = 'down';
    }
    const c = pet; c.t += dt; c.wait -= dt;
    if (c.wait <= 0) {
      if (c.moving) { c.moving = false; c.wait = 2 + Math.random() * 3; }
      else { const a = Math.random() * TAU, sp = c.kind === 'tortoise' ? .3 : c.kind === 'crane' ? .55 : c.kind === 'seal' ? .45 : c.kind === 'cheongdungori' ? .55 : c.kind === 'kkotsasum' ? .6 : c.kind === 'waegari' ? .5 : c.kind === 'sanyang' ? .7 : c.kind === 'jikbakguri' ? .6 : c.kind === 'gorani' ? .7 : c.kind === 'pjfrog' ? .5 : c.kind === 'ulegret' ? .55 : c.kind === 'sjhedgehog' ? .5 : c.kind === 'gwsquirrel' ? 1.25 : c.kind === 'cjmandarin' ? .6 : c.kind === 'mpcormorant' ? .7 : c.kind === 'nrwhiteeye' ? .8 : 1; c.vx = Math.cos(a) * 40 * sp; c.vy = Math.sin(a) * 28 * sp; c.moving = true; c.wait = (1 + Math.random() * 1.5) / sp; }
    }
    if (c.moving) {
      const [hx, hy, hr] = c.home;
      if (Math.hypot(c.x + c.vx * dt - hx, c.y + c.vy * dt - hy) > hr || !moveBody(c, c.vx * dt, c.vy * dt, 8)) { c.vx *= -1; c.vy *= -1; }
      c.flip = c.vx >= 0 ? 1 : -1;
    }
  }

  function interactables() { return [...npcs, ...signs, ...gates, pet]; }

  return {
    layout, buildGround, draw, blocked, moveBody, updateFx, updateActors, makeVignette, interactables, npcs, signs, gates,
    get WW() { return WW; }, get WH() { return WH; }, get region() { return RID; }, get pet() { return pet; },
    setScale(s) { S = s; }, get GS() { return GS; },
    // cho bộ vẽ 3D và âm thanh môi trường
    objs, dyn, cars, flies, spriteOf, drawKind, drawMarkers, lanterns, liftOverlay, LIFT,
    get ground() { if (!ground) buildGround(GS); return ground; }, get rev() { return REV; }, get petals() { return DEF[RID].petals; },
    clearSprites() { for (const k in sprites) delete sprites[k]; }
  };
})();
