// Bộ vẽ 3D bằng three.js, dùng chung cho mọi vùng.
// Mặt đất nằm ngang, phần trời núi phía bắc dựng đứng làm phông, nhà cửa và nhân vật đứng thẳng trên mặt đất;
// thêm camera chiếu song song, bóng đổ, nước động có phản chiếu, cỏ 3D, gió, thời tiết, nhoè xa gần và ánh sáng loé.
// Máy không chạy được WebGL thì main.js tự dùng lại bộ vẽ 2D trong world.js.
const Scene3D = (() => {
  const PHI = 40 * Math.PI / 180, SN = Math.sin(PHI), CS = Math.cos(PHI), LEAN = .62, DIST = 2.2;
  // LEAN: hình đứng ngả về phía camera; DIST: khoảng cách camera, tính theo chiều cao khung nhìn
  const HU = (1 - LEAN) / CS + LEAN * CS, HB = LEAN * SN;
  // đường gập giữa mặt đất và phông nền
  const FOLD = { village: 128, beach: 470 }, FOLD0 = 466;
  // vùng có thể là nước: [x0, y0, x1, y1]; ô nào trong đó có màu xanh nước thì thành nước
  const WATER = {
    village: [[560, 90, 1190, 410]], market: [[0, 975, 2200, 1075]], river: [[0, 935, 2400, 1150], [1080, 690, 1330, 860]], beach: [[0, 890, 2400, 1200], [2255, 600, 2400, 1200]],
    hanok: [[1500, 930, 1940, 1110]], jeju: [[1400, 900, 2400, 1200]], ski: [[640, 960, 1110, 1130]], gyeongju: [[1860, 1000, 2360, 1180]], suncheon: [[940, 940, 1460, 1150]], incheon: [[0, 870, 1520, 1010]],
    daejeon: [[0, 1040, 2400, 1200]], gwangalli: [[0, 1050, 2400, 1300]], hahoe: [[0, 1040, 2400, 1300]], chuncheon: [[0, 1050, 2400, 1300]], seongsu: [[0, 1050, 2400, 1300]], daegu: [[0, 1060, 2400, 1300]],
    sokcho: [[0, 1060, 2400, 1300]], gwanghwamun: [[0, 1060, 2400, 1300]], boseong: [[0, 1060, 2400, 1300]], paju: [[0, 1085, 2400, 1300, 'all']], ulsan: [[0, 1075, 2400, 1300]], sejong: [[1880, 780, 2340, 980], [0, 1075, 2400, 1300]],
    gwangju: [[0, 1075, 2400, 1300]], cheongju: [[0, 1075, 2400, 1300]], mokpo: [[0, 1075, 2400, 1300]], goheung: [[0, 1075, 2400, 1300]]
  };
  const SNOW = new Set(['ski', 'chuncheon', 'gwanghwamun', 'cheongju', 'mokpo']);
  // sắc ánh sáng: [đỏ, lục, lam], độ đậm của bóng
  const MOOD = {
    suncheon: { tint: [1.06, .99, .9], sh: .36 }, hahoe: { tint: [1.05, 1, .93], sh: .34 }, gwangju: { tint: [1.05, 1, .94], sh: .34 }, sokcho: { tint: [1.03, 1, .96], sh: .34 },
    gwangalli: { tint: [.98, .97, 1.08], sh: .2, night: 1 }, paju: { tint: [.95, .99, 1.05], sh: .14, rain: 1 }, ski: { tint: [.99, 1, 1.03], sh: .26 }, chuncheon: { tint: [.99, 1, 1.03], sh: .24 },
    gwanghwamun: { tint: [.99, 1, 1.03], sh: .2 }, cheongju: { tint: [.99, 1, 1.03], sh: .22 }, mokpo: { tint: [.98, 1, 1.04], sh: .24 }, daegu: { tint: [1.04, 1.01, .95], sh: .38 }, goheung: { tint: [1.04, 1, .96], sh: .34 }
  };
  const PETAL = { hahoe: ['#f0a03a', '#d9572e'], suncheon: ['#f6eedb', '#e6d8b4'], seongsu: ['#ffffff', '#f1eee6'], daegu: ['#fff6d6', '#ffe9a8'], sokcho: ['#ffc43a', '#e5484d'], ulsan: ['#ffffff', '#fff6c8'], sejong: ['#f2c14e', '#e8913a'], gwangju: ['#f2b630', '#d9542f'], gwangalli: ['#ffe9a8', '#ffd1dc'], goheung: ['#ffffff', '#ffe0e8'] };
  // vật nằm trên mặt đất, không dựng đứng
  const FLATDYN = /\b(glFoam|glBridgeLights|glBurst|glDrones|hhRiver|ccLake|ssRiver|ssBridgeCars|dgStream|pjRipples)\(/;
  const SWAY = /tree|pine|cedar|ginkgo|persimmon|camellia|bamboo|crape|reeds|eoksae|cosmos|mugunghwa|grass|azalea/i;
  const NOTHICK = /tree|pine|cedar|ginkgo|persimmon|camellia|bamboo|tomb|fence|railing|wall|bridge|boat|ferry|truck|bus|car$|van|airplane|fountain|garden|row|hedge|laundry|line|rack|mat|table|dock|skywalk|parasol|stones|snowman|playground|goalpost|bikes|ladder|statue|sejong|haechi|laver|stop|podium|cosmos|gukhwa|well|swing|rock|petroglyph|container|skydeck|nrdeck|rocketmodel|kiln/i;

  let T = null, R = null, scene, camera, ok = false, failed = false, rid = null, items = [], pool = [], sprites = new Set();
  let rtMain, rtSh, rtRf, rtA, rtB, quadScene, quadCam, quad, matBlur, matOut, floor, wall, grass, weather, low = null, unit, unitThick, night = 0;
  let VW = 1, VH = 1, Z = 1, fold = FOLD0, q = 0, slow = 0, frames = 0, acc = 0, cullRf = false;
  const QUAL = [1.5, 1.25, 1, .8];
  const U = { uT: { value: 0 }, uFold: { value: FOLD0 }, uHaze: { value: null }, uTint: { value: null }, uCam: { value: null }, uSun: { value: null }, uFar: { value: 1000 }, uNight: { value: 0 } };

  const GL_PLACE = `
    const float SN = ${SN.toFixed(6)}, CS = ${CS.toFixed(6)};
    uniform float uFold;
    vec3 place(float x, float y, float h) { return y >= uFold ? vec3(x, h * ${HU.toFixed(6)}, y / SN - h * ${HB.toFixed(6)}) : vec3(x, (uFold - y + h) / CS, uFold / SN); }
  `;
  const GL_NOISE = `
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  `;

  const SPR_VS = `
    attribute vec3 a; // u, hàng (0 đỉnh, 1 chân, 2 phần dưới chân), lớp
    uniform vec4 uB; uniform vec2 uP; uniform vec4 uM; // uM: đung đưa, bề dày, nằm phẳng, độ dốc của đường chân
    uniform float uMode, uT; uniform vec2 uSun; uniform vec3 uCam;
    varying vec2 vUv; varying float vH, vL, vD;
    ${GL_PLACE}
    void main() {
      float px = uB.x + a.x * uB.z, y1 = uB.y + uB.w;
      float mid = clamp(0., uB.y, y1), py = a.y < .5 ? uB.y : a.y < 1.5 ? mid : y1;
      float ramp = uM.w * px;
      if (uM.w != 0.) py = a.y < .5 ? uB.y : y1;
      if (a.z > 0.) py = min(py, mid);
      vUv = vec2(a.x, (py - uB.y) / uB.w);
      float h = max(0., -py), gy = uP.y + max(0., py);
      if (uM.w != 0.) { gy = uP.y + ramp; h = gy - (uP.y + py); }
      if (uM.z > .5) { gy = uP.y + py; h = 0.; }
      float top = max(1., -uB.y), k = h / top;
      px += sin(uT * 1.15 + uP.x * .013 + uP.y * .02) * uM.x * k * k + sin(uT * 3.1 + uP.x) * uM.x * .22 * k * k;
      vec3 w;
      float back = a.z * uM.y;
      if (uMode < .5) { w = place(uP.x + px, gy, h); w.z -= back; }
      else if (uMode < 1.5) { w = vec3(uP.x + px + h * uSun.x, .0, (gy + h * uSun.y) / SN - back); if (gy < uFold) w.y = -1e5; }
      else { w = vec3(uP.x + px, -h / CS * .92, gy / SN - back); if (gy < uFold || uM.z > .5) w.y = -1e5; }
      vH = k; vL = a.z; vD = distance(w, uCam);
      gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
    }`;
  const SPR_FS = `
    uniform sampler2D map; uniform float uMode, uFar, uNight; uniform vec3 uHaze, uTint;
    varying vec2 vUv; varying float vH, vL, vD;
    void main() {
      if (uMode > .5 && uMode < 1.5) { float s = texture2D(map, vUv, 2.2).a; gl_FragColor = vec4(s * (1. - vH * .45)); return; }
      vec4 c = texture2D(map, vUv, vL > 0. ? 2.4 : -.55);
      if (c.a < .004) discard;
      if (vL > 0.) { c = vec4(c.rgb * mix(.74, .56, vL), c.a) * smoothstep(.35, .75, c.a); }
      c.rgb *= mix(vec3(.9, .9, .97), vec3(1.05, 1.03, 1.), smoothstep(0., .8, vH)) * mix(vec3(1.), uTint, .6);
      c.rgb = mix(c.rgb, uHaze * c.a, smoothstep(uFar * 1.05, uFar * 2.6, vD) * .42);
      if (uMode > 1.5) c *= 1. - vH * .55;
      gl_FragColor = c;
    }`;

  const GND_VS = `
    attribute vec2 p; uniform float uWall; varying vec2 vP; varying float vD; varying vec4 vS; uniform vec3 uCam;
    ${GL_PLACE}
    void main() { vP = p; vec3 w = uWall > .5 ? vec3(p.x, (uFold - p.y) / CS, uFold / SN) : vec3(p.x, 0., p.y / SN); vD = distance(w, uCam); vS = projectionMatrix * viewMatrix * vec4(w, 1.); gl_Position = vS; }`;
  const GND_FS = `
    uniform sampler2D map, uMask, uSh, uRf; uniform vec2 uW; uniform float uWall, uT, uShK, uSnow, uRain, uFar, uNight, uHasW; uniform vec3 uHaze, uTint, uSky, uCam;
    varying vec2 vP; varying float vD; varying vec4 vS;
    ${GL_NOISE}
    vec2 wrap(vec2 p) { vec2 q = p / uW; q.x = abs(mod(q.x + 1., 2.) - 1.); q.y = q.y > 1. ? 2. - q.y : max(q.y, .002); return q; }
    void main() {
      vec2 uv = wrap(vP);
      vec3 c = texture2D(map, uv, -.5).rgb;
      if (uWall > .5) {
        float sky = smoothstep(.55, 0., vP.y / uW.y);
        c *= mix(vec3(1.), uTint, .5);
        c = mix(c, uHaze, .1 + .14 * (1. - sky));
        gl_FragColor = vec4(c, 1.); return;
      }
      vec2 sp = vS.xy / vS.w * .5 + .5;
      float sh = texture2D(uSh, sp).r;
      float m = 0.;
      if (uHasW > .5) {
        float raw = texture2D(uMask, uv).r;
        m = smoothstep(.42, .62, raw + (noise(vP * .05 + uT * .25) - .5) * .12);
        if (m > .001) {
          vec2 n = vec2(noise(vP * vec2(.022, .05) + vec2(uT * .35, uT * .22)), noise(vP * vec2(.026, .055) + vec2(-uT * .28, uT * .3) + 7.)) - .5;
          vec2 n2 = vec2(noise(vP * vec2(.06, .13) + vec2(-uT * .6, uT * .4)), noise(vP * vec2(.07, .15) + vec2(uT * .5, uT * .55) + 3.)) - .5;
          vec2 d = n * 9. + n2 * 4.;
          vec3 w = texture2D(map, wrap(vP + d * vec2(1.2, .8)), .4).rgb;
          float far = smoothstep(uFar * .8, uFar * 1.8, vD);
          float crest = noise(vP * vec2(.03, .09) + vec2(uT * .5, -uT * .35)) * .6 + noise(vP * vec2(.08, .2) + vec2(-uT * .8, uT * .5)) * .4;
          w *= .8 + crest * .34;
          w = mix(w, uSky, (.05 + .16 * far) * (1. - uNight * .6));
          vec4 rf = texture2D(uRf, clamp(sp + (n * .03 + n2 * .018) * vec2(1., .7), .002, .998));
          w = mix(w, rf.rgb / max(rf.a, .01), rf.a * .5);
          float g = noise(vP * vec2(.1, .34) + vec2(uT * .9, uT * .3)) * noise(vP * vec2(.13, .4) - vec2(uT * .7, uT * .2));
          w += smoothstep(.56, .72, g) * mix(vec3(1., .98, .9), vec3(.7, .75, 1.), uNight) * .8;
          float edge = raw + sin(uT * 1.1 + vP.x * .02) * .05;
          float foam = smoothstep(.56, .64, edge) * smoothstep(.86, .7, edge) * smoothstep(.3, .62, noise(vP * .12 + vec2(uT * .3, 0.)));
          w = mix(w, vec3(1.) * (1. - uNight * .45), foam * .55);
          // cầu, đê vẽ màu sáng trên mặt nước thì giữ nguyên nét
          float keep = smoothstep(.7, .84, min(c.r, c.g)) * (1. - uNight) * (1. - smoothstep(.02, .2, c.b - c.r));
          c = mix(c, w, m * (1. - keep * .9));
        }
      }
      if (uRain > .5) {
        vec4 rf = texture2D(uRf, clamp(sp + (vec2(noise(vP * .09), noise(vP * .09 + 9.)) - .5) * .014, .002, .998));
        c = mix(c, rf.rgb / max(rf.a, .01), rf.a * .2 * (1. - m));
        vec2 cell = floor(vP / 26.), f = fract(vP / 26.) - .5; float r0 = hash(cell), ph = fract(uT * .9 + r0 * 7.);
        float ring = length((f - (vec2(hash(cell + 3.), hash(cell + 5.)) - .5) * .5) * vec2(1., 1.5));
        c += smoothstep(.04, .0, abs(ring - ph * .34)) * (1. - ph) * .22;
      }
      if (uSnow > .5) {
        float white = smoothstep(.74, .9, min(c.r, min(c.g, c.b))) * (1. - m);
        vec2 cell = floor(vP / 7.); float r0 = hash(cell);
        c += step(.965, r0) * pow(max(0., sin(uT * 1.6 + r0 * 900.)), 12.) * white * smoothstep(.32, .05, length(fract(vP / 7.) - .5)) * .9;
        c = mix(c, c * vec3(.93, .97, 1.05), white * .5);
      }
      c *= mix(vec3(1.), vec3(.56, .58, .78), sh * uShK * (1. - m * .5));
      float cl = smoothstep(.5, .78, noise(vP * .0021 + vec2(uT * .012, uT * .005)) * .7 + noise(vP * .006 + vec2(uT * .02, 0.)) * .3);
      c *= 1. - cl * .17 * (1. - uNight);
      c *= uTint;
      c = mix(c, uHaze, smoothstep(uFar * 1.05, uFar * 2.6, vD) * .42);
      gl_FragColor = vec4(c, 1.);
    }`;

  const GRASS_VS = `
    attribute vec2 p; attribute vec4 o; attribute vec3 col; uniform float uT; uniform vec3 uCam; varying vec3 vC; varying float vD;
    ${GL_PLACE}
    void main() {
      float h = p.y * o.z, w = sin(uT * 1.7 + o.x * .021 + o.y * .017) * .5 + sin(uT * 3.3 + o.x * .06) * .25;
      vec3 pos = place(o.x + (p.x * 5. + (w + (o.w - .5) * 1.4) * p.y * 4.5) * o.z / 9., o.y, h);
      vC = col * mix(.8, 1.2, p.y); vD = distance(pos, uCam);
      gl_Position = projectionMatrix * viewMatrix * vec4(pos, 1.);
    }`;
  const GRASS_FS = `uniform vec3 uHaze, uTint; uniform float uFar; varying vec3 vC; varying float vD; void main() { gl_FragColor = vec4(mix(vC * uTint, uHaze, smoothstep(uFar * 1.05, uFar * 2.6, vD) * .42), 1.); }`;

  const WX_VS = `
    attribute vec2 p; attribute vec4 s; uniform float uT, uKind, uSize; uniform vec3 uCtr, uBox; varying vec2 vP; varying float vK, vA;
    void main() {
      vec3 v = uKind < .5 ? vec3(26. + s.w * 16., -30. - s.x * 16., 12.) : uKind < 1.5 ? vec3((s.w - .5) * 20., -44. - s.x * 34., 8.) : vec3(-90., -900. - s.x * 200., 0.);
      vec3 q = s.xyz * uBox + v * uT; q.x += sin(uT * .9 + s.w * 40.) * (uKind < 1.5 ? 16. : 0.);
      vec3 w = mod(q - uCtr + uBox * .5, uBox) - uBox * .5 + uCtr;
      vA = smoothstep(.5, .4, abs((w.y - uCtr.y) / uBox.y)) * smoothstep(0., 14., w.y);
      vec4 mv = viewMatrix * vec4(w, 1.);
      float sz = uSize * (.55 + s.w * .9);
      if (uKind < .5) { float a = uT * (1. + s.x * 2.) + s.w * 30., b = cos(uT * (1.4 + s.z) + s.x * 20.); vec2 r = vec2(p.x, p.y * (.35 + .65 * abs(b))); mv.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * r * sz; }
      else if (uKind < 1.5) mv.xy += p * sz * .8;
      else mv.xy += vec2(p.x * .55 - p.y * 1.9, p.y * 19.) * (.7 + s.w * .6);
      vP = p; vK = s.y; gl_Position = projectionMatrix * mv;
    }`;
  const WX_FS = `
    uniform float uKind; uniform vec3 uC0, uC1; varying vec2 vP; varying float vK, vA;
    void main() {
      float a;
      if (uKind < .5) { a = smoothstep(1., .8, length(vP * vec2(1., 1.75))); gl_FragColor = vec4(mix(uC0, uC1, step(.5, vK)) * (.88 + vP.x * .14), 1.) * a * vA * .95; }
      else if (uKind < 1.5) { a = smoothstep(1., .25, length(vP)); gl_FragColor = vec4(1.) * a * vA * .92; }
      else { a = smoothstep(1., .0, abs(vP.y)) * smoothstep(1., .2, abs(vP.x)); gl_FragColor = vec4(.82, .88, .96, 1.) * a * vA * .42; }
    }`;

  const FS_VS = `attribute vec2 p; varying vec2 vUv; void main() { vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
  const BLUR_FS = `uniform sampler2D map; uniform vec2 d; varying vec2 vUv; void main() { vec3 c = texture2D(map, vUv).rgb * .227; c += (texture2D(map, vUv + d * 1.385).rgb + texture2D(map, vUv - d * 1.385).rgb) * .316; c += (texture2D(map, vUv + d * 3.231).rgb + texture2D(map, vUv - d * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }`;
  const OUT_FS = `
    uniform sampler2D map, blur; uniform float uNight, uT, uRain; varying vec2 vUv;
    void main() {
      vec3 b = texture2D(blur, vUv).rgb, c = texture2D(map, vUv).rgb;
      float far = smoothstep(.84, 1.1, vUv.y), near = smoothstep(.17, -.06, vUv.y);
      c = mix(c, b, clamp(far * .3 + near * .45, 0., .9));
      float lum = dot(b, vec3(.3, .59, .11));
      c += b * smoothstep(mix(.86, .4, uNight), 1.08, lum) * mix(.1, .42, uNight);
      vec2 q = vUv - vec2(-.05, 1.12); float ang = atan(q.y, q.x);
      float ray = (sin(ang * 26. + uT * .11) * .5 + .5) * (sin(ang * 11. - uT * .07) * .5 + .5);
      c += vec3(1., .86, .6) * ray * smoothstep(1.15, .1, length(q)) * .085 * (1. - uNight) * (1. - uRain);
      c += vec3(1., .8, .52) * smoothstep(1.1, 0., length(q)) * .05 * (1. - uNight) * (1. - uRain * .8);
      float g = dot(c, vec3(.3, .59, .11));
      c = mix(vec3(g), c, 1.17); c = mix(c, c * c * (3. - 2. * c), .3) * mix(1.01, 1., uNight);
      vec2 v = vUv - .5; c *= 1. - dot(v, v) * .3;
      gl_FragColor = vec4(c, 1.);
    }`;

  const mat = (vs, fs, uniforms, o = {}) => new T.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, ...o });
  const over = () => ({ transparent: true, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true, side: T.DoubleSide });

  async function init(canvas) {
    if (ok || failed) return ok;
    try {
      T = await import('./vendor/three.module.min.js');
      R = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
      R.outputColorSpace = T.LinearSRGBColorSpace; R.autoClear = false; R.info.autoReset = false;
      scene = new T.Scene(); camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 9000);
      U.uHaze.value = new T.Color(); U.uTint.value = new T.Color(1, 1, 1); U.uCam.value = camera.position; U.uSun.value = new T.Vector2(.55, .3);
      unit = strip(0); unitThick = strip(24);
      const o = { type: T.UnsignedByteType, depthBuffer: false, generateMipmaps: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter };
      rtMain = new T.WebGLRenderTarget(4, 4, o); rtSh = new T.WebGLRenderTarget(4, 4, o); rtRf = new T.WebGLRenderTarget(4, 4, o); rtA = new T.WebGLRenderTarget(4, 4, o); rtB = new T.WebGLRenderTarget(4, 4, o);
      quadScene = new T.Scene(); quadCam = new T.Camera();
      const g = new T.BufferGeometry(); g.setAttribute('p', new T.BufferAttribute(new Float32Array([-1, -1, 3, -1, -1, 3]), 2)); g.setIndex([0, 1, 2]);
      matBlur = mat(FS_VS, BLUR_FS, { map: { value: null }, d: { value: new T.Vector2() } });
      matOut = mat(FS_VS, OUT_FS, { map: { value: rtMain.texture }, blur: { value: rtA.texture }, uNight: U.uNight, uT: U.uT, uRain: { value: 0 } });
      quad = new T.Mesh(g, matBlur); quad.frustumCulled = false; quadScene.add(quad);
      const gu = { map: { value: null }, uMask: { value: null }, uSh: { value: rtSh.texture }, uRf: { value: rtRf.texture }, uW: { value: new T.Vector2(1, 1) }, uShK: { value: .3 }, uSnow: { value: 0 }, uRain: { value: 0 }, uHasW: { value: 0 }, uSky: { value: new T.Color() }, ...U };
      floor = new T.Mesh(new T.BufferGeometry(), mat(GND_VS, GND_FS, { ...gu, uWall: { value: 0 } }, { side: T.DoubleSide }));
      wall = new T.Mesh(new T.BufferGeometry(), mat(GND_VS, GND_FS, { ...gu, uWall: { value: 1 } }, { side: T.DoubleSide }));
      for (const m of [floor, wall]) { m.frustumCulled = false; scene.add(m); } wall.renderOrder = -10; floor.renderOrder = -9;
      makeGrass(); makeWeather();
      ok = true;
    } catch (e) { failed = true; console.warn('Không bật được cảnh 3D, dùng cảnh 2D:', e && e.message); }
    return ok;
  }
  // tấm hình: 3 hàng đỉnh, thêm n lớp phía sau để nhà có bề dày
  function strip(n) {
    const a = [], ix = [];
    for (let l = n; l >= 0; l--) { const b = a.length / 3, z = n ? l / n : 0; for (const v of [0, 1, 2]) a.push(0, v, z, .5, v, z, 1, v, z); for (const v of l ? [0] : [0, 1]) for (const u of [0, 1]) { const i = b + v * 3 + u; ix.push(i, i + 3, i + 1, i + 1, i + 3, i + 4); } }
    const g = new T.BufferGeometry(); g.setAttribute('a', new T.BufferAttribute(new Float32Array(a), 3)); g.setIndex(ix); return g;
  }
  function plane(x0, y0, x1, y1) { const g = new T.BufferGeometry(); g.setAttribute('p', new T.BufferAttribute(new Float32Array([x0, y0, x1, y0, x0, y1, x1, y1]), 2)); g.setIndex([0, 2, 1, 1, 2, 3]); return g; }

  const GN = 7000;
  function makeGrass() {
    const g = new T.InstancedBufferGeometry(), v = [];
    for (const [x, w, h] of [[-.62, .2, .7], [-.1, .24, 1], [.45, .2, .8]]) v.push(x - w, 0, x + w, 0, x * 1.5, h);
    g.setAttribute('p', new T.BufferAttribute(new Float32Array(v), 2)); g.setIndex([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    g.setAttribute('o', new T.InstancedBufferAttribute(new Float32Array(GN * 4), 4)); g.setAttribute('col', new T.InstancedBufferAttribute(new Float32Array(GN * 3), 3));
    g.instanceCount = 0;
    grass = new T.Mesh(g, mat(GRASS_VS, GRASS_FS, { ...U }, { side: T.DoubleSide })); grass.frustumCulled = false; grass.renderOrder = -8; scene.add(grass);
  }
  function makeWeather() {
    const g = new T.InstancedBufferGeometry(), N = 420, s = new Float32Array(N * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random();
    g.setAttribute('p', new T.BufferAttribute(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2)); g.setIndex([0, 1, 2, 2, 1, 3]);
    g.setAttribute('s', new T.InstancedBufferAttribute(s, 4)); g.instanceCount = 0;
    weather = new T.Mesh(g, mat(WX_VS, WX_FS, { ...U, uKind: { value: 0 }, uSize: { value: 4 }, uCtr: { value: new T.Vector3() }, uBox: { value: new T.Vector3(1500, 520, 1100) }, uC0: { value: new T.Color() }, uC1: { value: new T.Color() } }, over()));
    weather.frustumCulled = false; weather.renderOrder = 1e6; scene.add(weather);
  }
  const rawColor = (c, css) => { const k = document.createElement('canvas').getContext('2d'); k.fillStyle = css; const h = k.fillStyle; return c.setRGB(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255); };

  function texOf(cv, mip) {
    const t = new T.CanvasTexture(cv); t.colorSpace = T.NoColorSpace; t.flipY = false; t.premultiplyAlpha = true;
    t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.anisotropy = mip ? Math.min(4, R.capabilities.getMaxAnisotropy()) : 1; return t;
  }

  // ───── bản thu nhỏ của mặt đất: tìm nước, cỏ, và loại mặt đường cho tiếng bước chân ─────
  const LD = 4;
  function readGround() {
    const w = Math.ceil(World.WW / LD), h = Math.ceil(World.WH / LD), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const c = cv.getContext('2d', { willReadFrequently: true }); c.drawImage(World.ground, 0, 0, w, h);
    const d = c.getImageData(0, 0, w, h).data, water = new Uint8Array(w * h); let any = false;
    for (const [x0, y0, x1, y1, all] of WATER[World.region] || []) for (let y = Math.max(0, y0 / LD | 0); y < Math.min(h, y1 / LD); y++) for (let x = Math.max(0, x0 / LD | 0); x < Math.min(w, x1 / LD); x++) {
      const i = (y * w + x) * 4, r = d[i], g = d[i + 1], b = d[i + 2];
      if (all || (b > r + 24 && b >= g - 14 && r < 215)) { water[y * w + x] = 255; any = true; }
    }
    return { w, h, d, water, any, rid: World.region };
  }
  function lowMap() { if (!low || low.rid !== World.region) low = readGround(); return low; }
  function blurMask(m, w, h, r) {
    let a = Float32Array.from(m), b = new Float32Array(w * h);
    for (let pass = 0; pass < 2; pass++) {
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0; for (let k = -r; k <= r; k++) s += a[y * w + Math.min(w - 1, Math.max(0, x + k))]; b[y * w + x] = s / (2 * r + 1); }
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0; for (let k = -r; k <= r; k++) s += b[Math.min(h - 1, Math.max(0, y + k)) * w + x]; a[y * w + x] = s / (2 * r + 1); }
    }
    return Uint8Array.from(a);
  }
  const isWater = (x, y) => { const L = lowMap(), i = (y / LD | 0) * L.w + (x / LD | 0); return x >= 0 && y >= 0 && x < World.WW && y < World.WH && L.water[i] > 0; };

  // ───── dựng vùng ─────
  function clear() {
    for (const it of items) { if (it.mesh) { scene.remove(it.mesh); it.mesh.material.dispose(); } if (it.tex) it.tex.dispose(); }
    for (const sp of sprites) if (sp.tex) { sp.tex.dispose(); sp.tex = null; }
    sprites.clear(); items = []; pool = [];
    for (const k of ['map', 'uMask']) { const u = floor.material.uniforms[k]; if (u.value) u.value.dispose(); u.value = null; }
    World.clearSprites();
  }
  function build() {
    clear(); rid = World.region; fold = FOLD[rid] || FOLD0;
    const WW = World.WW, WH = World.WH, M = MOOD[rid] || {}, L = lowMap(), fu = floor.material.uniforms, wu = wall.material.uniforms;
    night = M.night ? 1 : 0; U.uNight.value = night; U.uFold.value = fold; U.uTint.value.setRGB(...(M.tint || [1.02, 1, .97]));
    const gt = texOf(World.ground, true); gt.wrapS = T.ClampToEdgeWrapping; gt.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy());
    fu.map.value = gt; wu.map.value = gt;
    // màu trời của chính bức vẽ dùng làm sương xa và ánh trên mặt nước
    let r = 0, g = 0, b = 0, n = 0; for (let y = 10; y < Math.min(L.h, fold / LD * .35 + 12); y += 3) for (let x = 0; x < L.w; x += 7) { const i = (y * L.w + x) * 4; r += L.d[i]; g += L.d[i + 1]; b += L.d[i + 2]; n++; }
    r /= n * 255; g /= n * 255; b /= n * 255; if (rid === 'village') { r = .74; g = .86; b = .93; }
    for (const u of [fu, wu]) { u.uW.value.set(WW, WH); u.uSky.value.setRGB(r, g, b); u.uShK.value = (M.sh || .34) * 2.3; u.uSnow.value = SNOW.has(rid) ? 1 : 0; u.uRain.value = M.rain ? 1 : 0; u.uHasW.value = L.any ? 1 : 0; }
    const hz = night ? 0 : .35; U.uHaze.value.setRGB(r + (1 - r) * hz, g + (1 - g) * hz, b + (1 - b) * hz);
    matOut.uniforms.uRain.value = M.rain ? 1 : 0; cullRf = L.any || !!M.rain;
    L.soft = blurMask(L.water, L.w, L.h, 2);
    const mk = new T.DataTexture(L.soft, L.w, L.h, T.RedFormat); mk.minFilter = mk.magFilter = T.LinearFilter; mk.unpackAlignment = 1; mk.needsUpdate = true; fu.uMask.value = mk; wu.uMask.value = mk;
    floor.geometry.dispose(); wall.geometry.dispose();
    floor.geometry = plane(-1400, fold, WW + 1400, WH + 420); wall.geometry = plane(-1400, -700, WW + 1400, fold + .5);
    plantGrass(L, WW, WH);
    const kind = M.rain ? 2 : SNOW.has(rid) ? 1 : 0, wx = weather.material.uniforms, col = PETAL[rid] || ['#ffd1dc', '#ffb3c6'];
    wx.uKind.value = kind; wx.uSize.value = kind === 1 ? 3.4 : 4.6; rawColor(wx.uC0.value, col[0]); rawColor(wx.uC1.value, col[1]);
    weather.geometry.instanceCount = Math.min(420, World.petals * (kind === 0 ? 3 : 5));

    for (const ob of World.objs) {
      const flat = ob.kind === 'bridge' || !!ob.o.v;
      const it = { ob, x: ob.x, y: ob.y, flat };
      items.push(it);
      const tree = ob.kind === 'tree' || /tree|pine|cedar/i.test(ob.kind);
      if (tree && ob.x < 700) items.push({ ob, x: -ob.x - 30, y: ob.y });
      if (tree && ob.x > WW - 700) items.push({ ob, x: 2 * WW - ob.x + 30, y: ob.y });
    }
    measureDyn();
    for (const n of World.npcs) items.push({ chibi: n, get x() { return n.x; }, get y() { return n.y; }, hz: 14 });
    for (const car of World.cars) items.push({ car, get x() { return car.x; }, get y() { return car.y; } });
    for (const f of World.flies) items.push({ box: [-7, -32, 14, 12], get x() { return f.x; }, get y() { return f.y + 26; }, hz: 60, ss: 2, noShade: 1, skip: SNOW.has(rid) || !!M.rain, f: c => { const w = Math.abs(Math.sin(f.t * 18)) * 4 + 1; c.fillStyle = f.c; for (const s of [-2.5, 2.5]) { c.beginPath(); c.ellipse(s, -26, w, 3.2, 0, 0, 7); c.fill(); } } });
    if (rid === 'market') items.push({ box: [330, -70, 1700, 100], x: 0, y: 447, wide: 1, hz: 15, ss: 1.4, noShade: 1, f: c => { c.translate(0, -447); World.lanterns(c, U.uT.value, { y: 0, h: 9999 }); } });
    if (rid === 'ski') { const { a, b } = World.LIFT, k = (b[1] - a[1]) / (b[0] - a[0]); items.push({ box: [-60, -400, 980, 480], x: a[0], y: a[1], order: 2000, wide: 1, slope: k, hz: 24, ss: 1.3, noShade: 1, f: c => { c.translate(-a[0], -a[1]); World.liftOverlay(c, U.uT.value); } }); }
    items.push({ pet: true, get x() { return World.pet.x; }, get y() { return World.pet.y; }, box: [-46, -70, 92, 92], hz: 30, f: c => { const p = World.pet; c.scale(p.flip, 1); ART[p.kind](c, U.uT.value, p.moving); } });
    items.push({ me: true, x: 0, y: 0, hz: 60 });
  }

  // vật tự vẽ (người đi đường, thuyền, đài phun nước...): đo khung bằng cách vẽ thử ở nhiều thời điểm
  function measureDyn() {
    const N = 192, sc = .16, cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d', { willReadFrequently: true });
    const own = Object.getOwnPropertyDescriptor(performance, 'now'), real = performance.now.bind(performance), t0 = real();
    try {
      for (const d of World.dyn) {
        const src = d.f.toString(), it = { d, get x() { return d.x; }, get y() { return d.y; }, f: k => { k.translate(-d.x, -d.y); d.f(k); }, hz: 16, ss: 1.6 };
        if (/^c => \{ c\.save\(\); c\.translate\([^;]*; drawChibi\([^;]*; c\.restore\(\); \}$/.test(src)) { it.box = CH; it.hz = 14; it.ss = 0; }
        else if (d.box) { it.box = d.box; it.noShade = d.y < fold || /smoke|bot\(/i.test(src); if (d.box[2] * d.box[3] > 9e4) it.ss = 1.2; }
        else {
          let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
          c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, N, N);
          for (let k = 0; k < 14; k++) { const t = t0 + k * k * 211 + k * 373; performance.now = () => t; c.setTransform(sc, 0, 0, sc, N / 2, N / 2); c.save(); it.f(c); c.restore(); c.globalAlpha = 1; }
          c.setTransform(1, 0, 0, 1, 0, 0); const px = c.getImageData(0, 0, N, N).data;
          for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (px[(y * N + x) * 4 + 3] > 2) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
          if (x1 < 0) continue;
          const pad = 14; it.box = [(x0 - N / 2) / sc - pad, (y0 - N / 2) / sc - pad, (x1 - x0 + 1) / sc + pad * 2, (y1 - y0 + 1) / sc + pad * 2];
          it.flat = FLATDYN.test(src); it.noShade = it.flat || /steam|smoke|mist|balloon|spark|burst|glint|petal|drip|notes/i.test(src); it.wide = it.box[2] > 500;
          if (it.box[2] * it.box[3] > 9e4) it.ss = 1.2;
          if (/ccCable/.test(src)) { it.slope = (1400 - 1066) / (1600 - 2114); it.x0 = 1; }
        }
        items.push(it);
      }
    } finally { if (own) Object.defineProperty(performance, 'now', own); else delete performance.now; }
  }
  const CH = [-46, -112, 92, 128];

  function plantGrass(L, WW, WH) {
    const o = grass.geometry.attributes.o, cl = grass.geometry.attributes.col; let n = 0;
    if (!SNOW.has(rid)) for (let k = 0; k < GN * 5 && n < GN; k++) {
      const x = Math.random() * WW, y = fold + 6 + Math.random() * (WH - fold - 8), i = ((y / LD | 0) * L.w + (x / LD | 0)) * 4, r = L.d[i], g = L.d[i + 1], b = L.d[i + 2];
      if (!(g > r + 14 && g > b + 34 && b < g * .68) || L.soft[i / 4] > 8 || (rid === 'gamcheon' && y > 1040)) continue;
      const v = .86 + Math.random() * .26;
      o.setXYZW(n, x, y, 5 + Math.random() * 6.5, Math.random()); cl.setXYZ(n, r / 255 * v, g / 255 * v, b / 255 * v * .94); n++;
    }
    // xếp từ xa đến gần
    const id = Array.from({ length: n }, (_, i) => i).sort((a, b) => o.getY(a) - o.getY(b)), oa = o.array.slice(0, n * 4), ca = cl.array.slice(0, n * 3);
    id.forEach((s, i) => { o.array.set(oa.subarray(s * 4, s * 4 + 4), i * 4); cl.array.set(ca.subarray(s * 3, s * 3 + 3), i * 3); });
    o.needsUpdate = cl.needsUpdate = true; grass.geometry.instanceCount = n; grass.visible = n > 0;
  }

  function spriteMesh(it, box, tex, thick, sway) {
    const m = new T.Mesh(thick ? unitThick : unit, mat(SPR_VS, SPR_FS, { ...U, map: { value: tex }, uB: { value: new T.Vector4(...box) }, uP: { value: new T.Vector2() }, uM: { value: new T.Vector4(sway || 0, thick || 0, it.flat ? 1 : 0, it.slope || 0) }, uMode: MODE }, over()));
    m.frustumCulled = false; scene.add(m); it.mesh = m; return m;
  }
  const MODE = { value: 0 };
  function ensure(it) {
    if (it.ob || it.car) {
      const ob = it.ob || { kind: 'car', o: { kind: it.car.kind, col: it.car.col, dir: it.car.dir } };
      const sp = World.spriteOf(ob);
      if (!sp.tex) { sp.tex = texOf(sp.cv, true); sprites.add(sp); }
      if (it.sp !== sp) {
        it.sp = sp; const box = [sp.bx, sp.by, sp.bw, sp.bh];
        const thick = !it.flat && it.ob && sp.bw >= 150 && sp.bh >= 105 && !NOTHICK.test(ob.kind) ? Math.min(74, sp.bw * .3) : 0;
        const sway = it.flat ? 0 : ob.kind === 'tree' ? (ob.o.k === 'big' ? 5 : ob.o.k === 'bush' ? 1.6 : 4.2) : SWAY.test(ob.kind) ? 3.6 : 0;
        if (it.mesh) { it.mesh.material.uniforms.map.value = sp.tex; it.mesh.material.uniforms.uB.value.set(...box); } else spriteMesh(it, box, sp.tex, thick, sway);
      }
      return;
    }
    if (!it.mesh) {
      if (it.chibi || it.me) it.box = CH;
      const s = it.s = it.ss || Math.min(2.4, Math.max(1.4, Z * QUAL[q] * 1.15)), cv = document.createElement('canvas'); cv.width = Math.ceil(it.box[2] * s); cv.height = Math.ceil(it.box[3] * s);
      it.cv = cv; it.c = cv.getContext('2d'); it.tex = texOf(cv, false); it.next = 0;
      spriteMesh(it, it.box, it.tex, 0, 0);
    }
  }
  function redraw(it, now, P, state) {
    if (now < it.next) return; it.next = now + 1000 / it.hz - 4;
    const c = it.c, s = it.s; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, it.cv.width, it.cv.height); c.setTransform(s, 0, 0, s, -it.box[0] * s, -it.box[1] * s); c.globalAlpha = 1; c.save();
    if (it.me) drawChibi(c, LOOK[state.char], P.dir, P.t, P.walk); else if (it.chibi) drawChibi(c, it.chibi.look, it.chibi.dir, it.chibi.t, false); else it.f(c);
    c.restore(); it.tex.needsUpdate = true;
  }

  // ───── camera ─────
  const v3 = () => new T.Vector3();
  function placeV(x, y, h, out) { return y >= fold ? out.set(x, h * HU, y / SN - h * HB) : out.set(x, (fold - y + h) / CS, fold / SN); }
  // Chiếu song song, góc nhìn cố định: đi hướng nào thì cả bản đồ trượt đều theo hướng đó, không xoay, không nghiêng.
  const VIEW = 1.1;
  const clamp = (v, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v));
  function aim(cam, P, dt) {
    const vw = cam.w * VIEW, vh = cam.h * VIEW, WH = World.WH, top = Math.max(vh / 2, fold - 100), bot = WH - vh / 2;
    let cx = P.x, cy;
    if (cam.free) { cx = cam.x + cam.w / 2; cy = cam.y + cam.h / 2; }
    else { const k = (P.y - fold - 40) / (WH - 170 - fold); cy = top + (bot - top) * k; } // đi hết chiều dọc của vùng thì khung nhìn cũng trượt hết từ trời tới biển
    cx = clamp(cx, vw / 2, World.WW - vw / 2); cy = clamp(cy, top, bot);
    if (aim.x === undefined || Math.abs(aim.x - cx) > 500 || dt === 0) { aim.x = cx; aim.y = cy; } else { const k = 1 - Math.exp(-dt * 8); aim.x += (cx - aim.x) * k; aim.y += (cy - aim.y) * k; }
    const d = cam.h * DIST, t = placeV(aim.x, aim.y, 0, aim.t || (aim.t = v3()));
    camera.position.set(t.x, t.y + d * SN, t.z + d * CS); camera.lookAt(t.x, t.y, t.z);
    camera.left = -vw / 2; camera.right = vw / 2; camera.top = vh / 2; camera.bottom = -vh / 2; camera.near = -d * 4; camera.far = d * 9; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); U.uFar.value = d;
  }
  let tmp = null;
  // điểm trên bản đồ -> toạ độ màn hình (điểm ảnh CSS)
  function project(x, y, h = 0) { tmp = tmp || v3(); placeV(x, y, h, tmp).project(camera); return [(tmp.x * .5 + .5) * VW, (.5 - tmp.y * .5) * VH]; }
  function unproject(sx, sy) {
    const nx = sx / VW * 2 - 1, ny = 1 - sy / VH * 2, o = v3().set(nx, ny, -1).unproject(camera), d = v3().set(nx, ny, 1).unproject(camera).sub(o); let k = d.y < 0 ? -o.y / d.y : 1e9;
    const y = (o.z + d.z * k) * SN; if (y < fold || k > 1e8) { k = (fold / SN - o.z) / d.z; return { x: o.x + d.x * k, y: fold }; }
    return { x: o.x + d.x * k, y };
  }

  function resize(w, h, z) {
    VW = w; VH = h; Z = z; if (!ok) return;
    const pr = Math.min(window.devicePixelRatio || 1, QUAL[q]); R.setPixelRatio(pr); R.setSize(w, h, false);
    const W = Math.max(2, Math.round(w * pr)), H = Math.max(2, Math.round(h * pr));
    rtMain.setSize(W, H); rtSh.setSize(W >> 1, H >> 1); rtRf.setSize(W >> 1, H >> 1); rtA.setSize(W >> 2, H >> 2); rtB.setSize(W >> 2, H >> 2);
  }
  // máy yếu: giảm dần độ nét; hết mức vẫn chậm thì báo để quay về 2D
  function pace(dt) {
    if (document.hidden || dt > .25) return true;
    frames++; acc += dt; if (acc < 2.5) return true;
    const fps = frames / acc; frames = 0; acc = 0; pace.fps = fps;
    slow = fps < 27 ? slow + 1 : 0;
    if (slow < 2) return true; slow = 0;
    if (lock) return true;
    if (q < QUAL.length - 1) { q++; resize(VW, VH, Z); return true; }
    return fps > 15;
  }

  let lastNow = 0, rev = -1, lock = false;
  function draw(cam, P, state) {
    if (!ok) return false;
    const now = performance.now(), dt = Math.min(.1, (now - lastNow) / 1000), real = (now - lastNow) / 1000; lastNow = now;
    if (rid !== World.region || rev !== World.rev) { build(); rev = World.rev; dtZero(); }
    U.uT.value = state.time % 3600;
    aim(cam, P, draw.snap ? 0 : dt); draw.snap = false;
    const ww = weather.material.uniforms; ww.uCtr.value.set(aim.t.x, 190, aim.t.z - 60);
    const L = [], hw = cam.w * .55;
    let budget = 3;
    for (const it of items) {
      if (it.me) { it.x = P.x; it.y = P.y; }
      if (it.skip) continue;
      const x = it.x, y = it.y, far = (aim.y - y) / cam.h, half = hw * (1.05 + Math.max(0, far) * .75), bx = it.box || (it.sp && [it.sp.bx, it.sp.by, it.sp.bw, it.sp.bh]) || [-200, -200, 400, 220];
      const vis = x + bx[0] + bx[2] > aim.x - half - 40 && x + bx[0] < aim.x + half + 40 && y + bx[1] < aim.y + cam.h * .62 && y + bx[1] + bx[3] > aim.y - cam.h * 1.7;
      if (!vis) { if (it.mesh) it.mesh.visible = false; else if (budget > 0 && (it.ob)) { ensure(it); it.mesh.visible = false; R.initTexture(it.sp.tex); budget--; } continue; }
      ensure(it); if (it.f || it.chibi || it.me) redraw(it, now, P, state);
      it.mesh.visible = true; it.mesh.material.uniforms.uP.value.set(x, y); it.by = it.order || y; L.push(it);
    }
    L.sort((a, b) => a.by - b.by); L.forEach((it, i) => { it.mesh.renderOrder = i; });
    const base = [floor, wall, weather, grass], gv = grass.visible; R.info.reset();
    // bóng đổ
    for (const m of base) m.visible = false;
    const hid = L.filter(it => it.noShade || it.flat || it.wide); hid.forEach(it => { it.mesh.visible = false; });
    MODE.value = 1; for (const it of L) it.mesh.material.blendEquation = T.MaxEquation;
    R.setRenderTarget(rtSh); R.setClearColor(0, 0); R.clear(); R.render(scene, camera);
    for (const it of L) it.mesh.material.blendEquation = T.AddEquation;
    // hình phản chiếu dưới nước
    if (cullRf) {
      MODE.value = 2; const off = []; if (!matOut.uniforms.uRain.value) for (const it of L) if (it.mesh.visible && !nearWater(it)) { it.mesh.visible = false; off.push(it); }
      R.setRenderTarget(rtRf); R.clear(); R.render(scene, camera); off.forEach(it => { it.mesh.visible = true; });
    }
    hid.forEach(it => { it.mesh.visible = true; }); MODE.value = 0;
    floor.visible = wall.visible = weather.visible = true; grass.visible = gv;
    R.setRenderTarget(rtMain); R.setClearColor(U.uHaze.value, 1); R.clear(); R.render(scene, camera);
    const W = rtA.width, H = rtA.height;
    quad.material = matBlur; const bu = matBlur.uniforms;
    const pass = (src, dst, x, y) => { bu.map.value = src.texture; bu.d.value.set(x / W, y / H); R.setRenderTarget(dst); R.render(quadScene, quadCam); };
    pass(rtMain, rtB, 1, 0); pass(rtB, rtA, 0, 1); pass(rtA, rtB, 1.8, 0); pass(rtB, rtA, 0, 1.8);
    quad.material = matOut; R.setRenderTarget(null); R.render(quadScene, quadCam);
    draw.calls = R.info.render.calls;
    return pace(real) || lock;
  }
  function dtZero() { draw.snap = true; aim.x = undefined; frames = 0; acc = 0; slow = 0; }
  function nearWater(it) { if (it.nw !== undefined && (it.ob)) return it.nw; const h = it.box ? -it.box[1] : it.sp ? -it.sp.by : 80; let w = false; for (let k = 4; k <= h && !w; k += 22) w = isWater(it.x, it.y + k); return (it.nw = w); }
  // lớp chữ và dấu hiệu nằm trên cảnh 3D
  function overlay(ctx, dpr, P, state) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.setTransform(dpr * Z, 0, 0, dpr * Z, 0, 0);
    World.drawMarkers(ctx, P, state, (x, y, h) => { const p = project(x, y, h); return [p[0] / Z, p[1] / Z]; });
  }
  // chất liệu dưới chân, dùng cho tiếng bước chân
  function surface(x, y) {
    const L = lowMap(), i = ((y / LD | 0) * L.w + (x / LD | 0)) * 4, r = L.d[i], g = L.d[i + 1], b = L.d[i + 2];
    if (r === undefined) return 'stone';
    if (g > r + 10 && g > b + 24) return 'grass';
    if (SNOW.has(World.region) && Math.min(r, g, b) > 205) return 'snow';
    if (r > b + 62 && r > 190 && g > 150) return 'sand';
    if (r > g + 50) return 'stone'; // gạch đỏ
    if (r > b + 48 && r < 200 && g < 165 && g > 90) return 'wood';
    if (r > b + 34 && r > g + 8) return 'dirt';
    return 'stone';
  }
  return { init, draw, overlay, resize, project, unproject, surface, isWater, get ok() { return ok; }, get region() { return rid; }, get stats() { return { q, fps: pace.fps, calls: draw.calls, items: items.length }; }, forget() { rid = null; }, set lock(v) { lock = v; }, set quality(v) { q = v; resize(VW, VH, Z); } };
})();
