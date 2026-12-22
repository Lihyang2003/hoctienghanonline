// Ghép chữ Hangul từ phím chữ cái (kiểu bàn phím 2 hàng Hàn Quốc)
const HG = (() => {
  const CHO = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const JUNG = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
  const JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const CV = { 'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ', 'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ', 'ㅡㅣ': 'ㅢ' };
  const CJ = { 'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ', 'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ', 'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ', 'ㅂㅅ': 'ㅄ' };
  const VS = {}, JS = {};
  for (const k in CV) VS[CV[k]] = [k[0], k[1]];
  for (const k in CJ) JS[CJ[k]] = [k[0], k[1]];
  const isV = k => JUNG.includes(k);

  function block(s) {
    if (s.c && s.v) return String.fromCharCode(0xAC00 + (CHO.indexOf(s.c) * 21 + JUNG.indexOf(s.v)) * 28 + JONG.indexOf(s.j));
    return (s.c || '') + (s.v || '');
  }

  function compose(keys) {
    const out = [];
    let cur = null;
    const flush = () => { if (cur) { out.push(block(cur)); cur = null; } };
    for (const k of keys) {
      if (k === ' ') { flush(); out.push(' '); continue; }
      if (!isV(k)) {
        if (cur && cur.c && cur.v) {
          if (!cur.j) { if (JONG.includes(k)) { cur.j = k; continue; } }
          else if (CJ[cur.j + k]) { cur.j = CJ[cur.j + k]; continue; }
        }
        flush(); cur = { c: k, v: '', j: '' };
      } else {
        if (cur && cur.c && !cur.v) { cur.v = k; continue; }
        if (cur && cur.v && !cur.j && CV[cur.v + k]) { cur.v = CV[cur.v + k]; continue; }
        if (cur && cur.c && cur.v && cur.j) {
          let keep = '', move = cur.j;
          if (JS[cur.j]) [keep, move] = JS[cur.j];
          cur.j = keep; flush(); cur = { c: move, v: k, j: '' }; continue;
        }
        flush(); cur = { c: '', v: k, j: '' };
      }
    }
    flush();
    return out.join('');
  }

  // Tách chữ thành dãy phím cần bấm
  function keysOf(str) {
    const keys = [];
    for (const ch of str) {
      const code = ch.charCodeAt(0) - 0xAC00;
      if (code >= 0 && code < 11172) {
        const c = CHO[Math.floor(code / 588)], v = JUNG[Math.floor((code % 588) / 28)], j = JONG[code % 28];
        keys.push(c);
        keys.push(...(VS[v] || [v]));
        if (j) keys.push(...(JS[j] || [j]));
      } else if (ch === ' ') keys.push(' ');
      else if (CHO.includes(ch) || JUNG.includes(ch)) keys.push(ch);
    }
    return keys;
  }

  const clean = s => s.replace(/[.,!?~·…]/g, '').replace(/\s+/g, ' ').trim();

  // Có phụ âm cuối (patchim) không
  const hasJong = ch => { const c = ch.charCodeAt(0) - 0xAC00; return c >= 0 && c < 11172 && c % 28 !== 0; };

  return { compose, keysOf, clean, hasJong, isV };
})();
