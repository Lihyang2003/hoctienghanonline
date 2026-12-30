// Màn học: hội thoại, thẻ từ, câu hỏi nghe/đọc/viết, thi thử
// nhóm từ khám phá (biển hiệu) của mọi vùng: không dùng làm đáp án nhiễu
const EXPLORE_T = new Set(Object.values(REGIONS).map(r => r.explore));
const Lesson = (() => {
  let L = null;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ICO = {
    spk: '<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M20 12H9m0 0l4-4m-4 4l4 4M4 5v14" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const NUM = ['①', '②', '③', '④'];

  function word(id) {
    const w = W[id];
    return { id, ko: App.fill(w.ko), rom: App.fill(w.rom), vi: App.fill(w.vi), ic: w.ic, t: w.t };
  }
  function opt(o) {
    if (typeof o === 'string') return { ...word(o), wid: o };
    return { ko: App.fill(o[0]), rom: App.fill(o[1]), vi: App.fill(o[2]), why: o[3] };
  }
  const romOn = () => App.set.rom;
  // tra nghĩa tiếng Việt của một câu tiếng Hàn có trong từ điển
  function viOf(ko) {
    const k = HG.clean(App.fill(ko));
    for (const id in W) if (HG.clean(App.fill(W[id].ko)) === k) return App.fill(W[id].vi);
    return '';
  }
  const romHTML = r => romOn() ? `<div class="rom">${esc(r)}</div>` : '';
  const viHTML = v => App.set.vi ? `<div class="vi">${esc(v)}</div>` : `<button class="vi peek" data-a="peek" data-v="${esc(v)}">Xem nghĩa</button>`;
  const spkBtns = () => `<button class="ib" data-a="spk" aria-label="Nghe lại">${ICO.spk}</button><button class="ib sm" data-a="slow" aria-label="Nghe chậm">Chậm</button>`;

  const PORT = {};
  function portrait(id, big) {
    const key = id + (big ? 'b' : '');
    if (!PORT[key]) PORT[key] = portraitCanvas(LOOK[id], big ? 180 : 120, big ? 240 : 150, big ? 3.6 : 2.4);
    const cv = document.createElement('canvas');
    cv.width = PORT[key].width; cv.height = PORT[key].height;
    cv.getContext('2d').drawImage(PORT[key], 0, 0);
    return cv;
  }

  // ───── bắt đầu ─────
  function start(kind, id) {
    let steps, npc, title;
    const R = App.region;
    if (kind === 'topic') {
      const T = TOPICS[id]; npc = T.npc; title = TOPIC_NAME[id];
      steps = T.steps.flatMap(st => st.gram ? [st, ...GRAMMAR[st.gram].drill.map(d => ({ q: 'mc', ...d, g: st.gram }))] : [st]);
    } else if (kind === 'test') {
      npc = REGIONS[R].test; title = 'Thi thử';
      steps = [...TEST_INTRO[R], ...TESTS[R].map((t, i) => ({ q: 'mc', test: true, n: i + 1, ...t }))];
    } else {
      npc = null; title = 'Ôn nhanh';
      steps = reviewSteps();
      if (!steps.length) return false;
    }
    L = { kind, id, region: R, steps, i: 0, sub: 0, mist: 0, npc, title, fresh: [], score: { nghe: 0, 'đọc': 0 }, right: 0, total: 0, lastSay: null, who: null };
    const el = $('#lesson');
    el.innerHTML = `<div class="lz-top"><button class="ib ghost" data-a="quit" aria-label="Thoát">${ICO.x}</button><div class="bar"><i></i></div><span class="chip">${esc(title)}</span></div><div class="lz-body"></div><div class="lz-fb"></div>`;
    el.hidden = false; el.classList.add('on');
    render();
    return true;
  }

  function reviewSteps() {
    const ids = App.learnedIds();
    if (ids.length < 4) return [];
    const pick = ids.map(id => ({ id, k: App.box(id) + Math.random() * 1.5 })).sort((a, b) => a.k - b.k).slice(0, 8).map(o => o.id);
    const out = shuffle(pick).map(id => {
      const w = W[id];
      const types = w.ic ? ['lp', 'rp', 'lv', 'rv'] : ['lv', 'rv', 'lk', 'vk'];
      return { q: types[Math.floor(Math.random() * types.length)], w: id, review: true };
    });
    // thêm 2 câu ngữ pháp đã học
    const gq = shuffle(App.gramIds().flatMap(g => GRAMMAR[g].drill.map(d => ({ q: 'mc', ...d, g, review: true })))).slice(0, 2);
    gq.forEach((q, i) => out.splice(3 + i * 3, 0, q));
    return out;
  }

  function progress() { const b = $('#lesson .bar i'); if (b) b.style.width = Math.round(L.i / L.steps.length * 100) + '%'; }

  function render() {
    progress();
    const st = L.steps[L.i];
    $('#lesson .lz-fb').className = 'lz-fb'; $('#lesson .lz-fb').innerHTML = '';
    const body = $('#lesson .lz-body');
    body.className = 'lz-body';
    body.innerHTML = '';
    L.sub = 0; L.who = null;
    if (st.s) rSay(body, st);
    else if (st.r) rReply(body, st);
    else if (st.learn) rLearn(body, st);
    else if (st.note) rNote(body, st);
    else if (st.gram) rGram(body, st);
    else if (st.q === 'build') rBuild(body, st);
    else if (st.q === 'type' || st.q === 'dict') rType(body, st);
    else rQuiz(body, st);
  }

  function next() {
    L.i++;
    if (L.i >= L.steps.length) return finish();
    render();
  }

  // ───── lời thoại ─────
  function lineOf(st) { return st.w ? word(st.w) : { ko: App.fill(st.ko), rom: App.fill(st.rom), vi: App.fill(st.vi) }; }
  function rSay(body, st) {
    const ln = lineOf(st);
    L.lastSay = ln;
    if (st.w && App.learn(st.w)) L.fresh.push(st.w);
    body.classList.add('say');
    body.innerHTML = `<div class="por"></div>
      <div class="bub"><div class="who">${esc(NPCS[L.npc].name)} <span>${esc(NPCS[L.npc].ko)}</span></div>
        <div class="bb"><div class="ko big" data-a="spk">${esc(ln.ko)}</div>${romHTML(ln.rom)}${viHTML(ln.vi)}</div>
        <div class="row">${spkBtns()}<span class="sp"></span><button class="btn pri" data-a="next">Tiếp</button></div></div>
      ${st.pic ? '<div class="pic"></div>' : ''}`;
    body.querySelector('.por').appendChild(portrait(L.npc, true));
    if (st.pic) body.querySelector('.pic').appendChild(picCanvas(st.pic));
    L.speak = ln.ko; L.who = L.npc;
    setTimeout(() => App.speak(ln.ko, false, L.npc), 200);
  }

  function rReply(body, st) {
    const opts = shuffle(st.r.map((o, i) => ({ ...opt(o), ok: st.ok.includes(i) })));
    L.opts = opts;
    const last = L.lastSay;
    body.classList.add('say');
    body.innerHTML = `<div class="por"></div>
      <div class="bub reply">${last ? `<div class="ctx"><b>${esc(last.ko)}</b><span>${esc(last.vi)}</span></div>` : ''}
        <div class="ins">Bạn nói gì? <span>${esc(st.h || '')}</span><button class="ib sm peekall" data-a="rvi">Xem nghĩa</button></div>
        <div class="bb"><div class="opts">${opts.map((o, i) => `<button class="opt" data-a="reply" data-i="${i}"><b>${esc(o.ko)}</b>${romOn() ? `<small>${esc(o.rom)}</small>` : ''}<span class="ov" hidden>${esc(o.vi)}</span></button>`).join('')}</div></div>
        <div class="hintline" aria-live="polite"></div></div>
      <div class="por me"></div>`;
    body.querySelector('.por').appendChild(portrait(L.npc, false));
    body.querySelector('.por.me').appendChild(portrait(App.char, false));
  }
  function onReply(btn) {
    const o = L.opts[+btn.dataset.i];
    if (o.ok) {
      L.opts.forEach(x => x.ok && x.wid && App.learn(x.wid) && L.fresh.push(x.wid));
      btn.classList.add('ok');
      body().querySelectorAll('.opt').forEach(b => b.disabled = true);
      body().querySelectorAll('.ov').forEach(v => v.hidden = false);
      App.sfx('ok'); App.speak(o.ko);
      setTimeout(next, 1300);
    } else {
      btn.classList.add('bad'); btn.disabled = true; L.mist++;
      btn.querySelector('.ov').hidden = false;
      App.sfx('bad');
      body().querySelector('.hintline').innerHTML = `<b>${esc(o.ko)}</b> nghĩa là “${esc(o.vi)}”. ${o.why ? esc(o.why) + '. ' : ''}Thử câu khác nhé.`;
    }
  }
  const body = () => $('#lesson .lz-body');

  // ───── thẻ từ ─────
  function rLearn(body, st) {
    const id = st.learn[L.sub], w = word(id);
    App.learn(id) && L.fresh.push(id);
    body.classList.add('learn');
    body.innerHTML = `<div class="card">
        ${w.ic ? `<img class="ic" src="${iconURL(w.ic)}" alt="">` : `<div class="ic glyph">${esc(w.ko.split(' ')[0].slice(0, 2))}</div>`}
        <div class="txt"><div class="tag">Từ mới · ${L.sub + 1}/${st.learn.length}</div><div class="ko huge" data-a="spk">${esc(w.ko)}</div>${romHTML(w.rom)}<div class="vi">${esc(w.vi)}</div></div>
      </div>
      <div class="row">${spkBtns()}<span class="dots">${st.learn.map((_, i) => `<i class="${i === L.sub ? 'on' : i < L.sub ? 'was' : ''}"></i>`).join('')}</span><button class="btn pri" data-a="lnext">${L.sub < st.learn.length - 1 ? 'Tiếp' : 'Xong'}</button></div>`;
    L.speak = w.ko;
    setTimeout(() => App.speak(w.ko), 150);
  }
  function learnNext() {
    const st = L.steps[L.i];
    if (L.sub < st.learn.length - 1) { L.sub++; const b = body(); b.innerHTML = ''; rLearn(b, st); }
    else next();
  }

  function rNote(body, st) {
    const n = st.note;
    (st.learnIds || []).forEach(id => App.learn(id) && L.fresh.push(id));
    body.classList.add('note');
    body.innerHTML = `<div class="ncard"><h3>${esc(n.title)}</h3>
      <div class="rows">${n.rows.map(r => `<button class="nrow" data-a="say" data-k="${esc(App.fill(r[0]))}"><b>${esc(App.fill(r[0]))}</b>${romOn() ? `<small>${esc(App.fill(r[1]))}</small>` : ''}<span>${esc(App.fill(r[2]))}</span></button>`).join('')}</div>
      <p>${esc(n.text)}</p></div>
      <div class="row"><span class="tip">Chạm vào từng dòng để nghe</span><span class="sp"></span><button class="btn pri" data-a="next">Hiểu rồi</button></div>`;
  }

  function rGram(body, st) {
    const g = GRAMMAR[st.gram];
    App.gram(st.gram);
    (st.learnIds || []).forEach(id => App.learn(id) && L.fresh.push(id));
    body.classList.add('note');
    body.innerHTML = `<div class="ncard gcard"><span class="gtag">Ngữ pháp</span><h3>${esc(App.fill(g.title))} <small>= ${esc(g.mean)}</small></h3>
      <div class="rows${g.rows.length > 6 ? ' many' : ''}">${g.rows.map(r => `<button class="nrow" data-a="say" data-k="${esc(App.fill(r[0]))}"><b>${esc(App.fill(r[0]))}</b>${romOn() ? `<small>${esc(App.fill(r[1]))}</small>` : ''}<span>${esc(App.fill(r[2]))}</span></button>`).join('')}</div>
      <p>${esc(App.fill(g.text))}</p></div>
      <div class="row"><span class="tip">Chạm vào từng dòng để nghe · Sau thẻ này có ${g.drill.length} câu luyện</span><span class="sp"></span><button class="btn pri" data-a="next">Hiểu rồi</button></div>`;
  }

  // ───── câu hỏi chọn đáp án ─────
  function distract(id, n, pool, field) {
    const w = W[id];
    let cands = pool ? pool.slice() : Object.keys(W).filter(k => W[k].t === w.t && k !== id && (k.startsWith('s_') === id.startsWith('s_')) && !/^m\d$/.test(k) === !/^m\d$/.test(id));
    if (field === 'ic') cands = cands.filter(k => W[k].ic && W[k].ic !== w.ic && W[k].ic[0] === w.ic[0]);
    if (cands.length < n) {
      const extra = Object.keys(W).filter(k => k !== id && !cands.includes(k) && !EXPLORE_T.has(W[k].t) && (field !== 'ic' || (W[k].ic && W[k].ic !== w.ic && W[k].ic[0] === w.ic[0])) && k.startsWith('s_') === id.startsWith('s_'));
      cands = cands.concat(shuffle(extra));
    }
    const out = [], seen = new Set([w[field]]);
    for (const k of shuffle(cands.slice(0, 40))) {
      const v = App.fill(W[k][field]);
      if (seen.has(v)) continue;
      seen.add(v); out.push(k); if (out.length >= n) break;
    }
    return out;
  }

  function quizModel(st) {
    if (st.q === 'mc') {
      const ch = shuffle(st.ch.map((c, i) => { const ko = /[가-힣]/.test(c) ? c : null; return { c, ok: i === st.a, ko, sub: (st.chv && st.chv[i]) || (ko ? viOf(c) : '') }; }))
        .map((o, i) => ({ ...o, html: `${st.test ? `<em>${NUM[i]}</em>` : ''}<span class="${o.ko ? 'k' : ''}">${esc(o.c)}</span>` }));
      return {
        ins: (st.g && !st.test ? 'Ngữ pháp · ' : '') + st.ins, audio: st.audio || null, ko: st.ko || null, choices: ch, pics: false,
        answer: st.ch[st.a], explain: st.vi, pv: st.pv || (st.audio || st.ko ? viOf(st.audio || st.ko) : ''), sec: st.sec, headKo: st.test ? `${st.n}. ${st.sec === 'nghe' ? '듣기 · Nghe' : '읽기 · Đọc'}` : null
      };
    }
    const w = word(st.w);
    const t = st.q;
    const field = (t === 'lp' || t === 'rp') ? 'ic' : (t === 'lk' || t === 'vk') ? 'ko' : 'vi';
    const ds = distract(st.w, 3, st.pool, field);
    const all = shuffle([st.w, ...ds]).map(id => {
      const x = word(id);
      return field === 'ic' ? { html: `<img src="${iconURL(x.ic)}" alt="">`, ok: id === st.w, pic: true, sub: `${x.ko} · ${x.vi}` }
        : { html: `<span class="${field === 'ko' ? 'k' : ''}">${esc(x[field])}</span>`, ok: id === st.w, sub: field === 'ko' ? x.vi : x.ko };
    });
    const ins = { lv: 'Nghe và chọn nghĩa đúng', lk: 'Nghe và chọn chữ đúng', lp: 'Nghe và chọn hình đúng', rv: 'Đọc và chọn nghĩa đúng', rp: 'Đọc và chọn hình đúng', vk: 'Chọn chữ Hàn đúng' }[t];
    return {
      ins, audio: t[0] === 'l' ? w.ko : null, ko: t[0] === 'r' ? w.ko : null, vi: t === 'vk' ? w.vi : null,
      choices: all, pics: field === 'ic', answer: w.ko, explain: `${w.ko} · ${w.vi}`, pv: t[0] === 'l' || t[0] === 'r' ? w.vi : '', wid: st.w, sayAfter: w.ko
    };
  }

  function rQuiz(body, st) {
    const m = quizModel(st);
    L.m = m;
    body.classList.add('quiz');
    if (m.pics) body.classList.add('pics');
    const prompt = m.audio
      ? `<div class="aud"><button class="play" data-a="spk" aria-label="Nghe">${ICO.spk}</button><button class="ib sm" data-a="slow">Chậm</button></div>${m.ko ? `<div class="ko read">${esc(m.ko).replace(/\n/g, '<br>')}</div>` : ''}`
      : m.ko ? `<div class="ko read">${esc(m.ko).replace(/\n/g, '<br>')}</div>` : `<div class="vi read">${esc(m.vi)}</div>`;
    body.innerHTML = `<div class="qhead">${m.headKo ? `<span class="topik">${esc(m.headKo)}</span>` : ''}<span class="ins">${esc(m.ins)}</span></div>
      <div class="qwrap"><div class="prompt">${prompt}${m.pv ? `<div class="pv" hidden>Nghĩa: ${esc(m.pv)}</div>` : ''}</div>
      <div class="choices">${m.choices.map((c, i) => `<button class="ch${c.pic ? ' pic' : ''}" data-a="pick" data-i="${i}"><span class="cm">${c.html}</span>${c.sub ? `<small class="cv" hidden>${esc(c.sub)}</small>` : ''}</button>`).join('')}</div></div>`;
    L.speak = m.audio;
    if (m.audio && !App.hasKo()) body.querySelector('.aud').insertAdjacentHTML('beforeend', `<div class="nov">Máy chưa có giọng Hàn: <b>${esc(m.audio)}</b></div>`);
    if (m.audio) setTimeout(() => App.speak(m.audio), 300);
  }
  function onPick(btn) {
    const m = L.m, st = L.steps[L.i], c = m.choices[+btn.dataset.i];
    const all = body().querySelectorAll('.ch');
    all.forEach(b => b.disabled = true);
    body().querySelectorAll('.cv,.pv').forEach(v => v.hidden = false);
    const okIdx = m.choices.findIndex(x => x.ok);
    all[okIdx].classList.add('ok');
    if (!c.ok) btn.classList.add('bad');
    L.total++;
    if (c.ok) { L.right++; if (st.test) L.score[m.sec]++; }
    else L.mist++;
    if (m.wid) App.mark(m.wid, c.ok);
    if (!c.ok && !st.test && !st.rq) L.steps.push({ ...st, rq: true });
    App.sfx(c.ok ? 'ok' : 'bad');
    const sayK = m.sayAfter || m.choices[okIdx].ko;
    if (sayK && !m.audio) setTimeout(() => App.speak(sayK), 250);
    feedback(c.ok, c.ok ? (m.explain && (m.ko || m.vi || st.q === 'mc') ? m.explain : '') : `Đáp án: ${m.answer}${m.explain && m.explain !== m.answer ? ' — ' + m.explain : ''}`);
  }

  function feedback(ok, text) {
    const fb = $('#lesson .lz-fb');
    fb.className = 'lz-fb on ' + (ok ? 'good' : 'wrong');
    fb.innerHTML = `<div class="fbt"><b>${ok ? ['Đúng rồi!', 'Giỏi quá!', 'Chính xác!'][Math.floor(Math.random() * 3)] : 'Chưa đúng'}</b>${text ? `<span>${esc(text)}</span>` : ''}</div><button class="btn ${ok ? 'pri' : 'warn'}" data-a="next">Tiếp</button>`;
    fb.querySelector('button').focus({ preventScroll: true });
  }

  // ───── xếp câu ─────
  function rBuild(body, st) {
    const w = st.w ? word(st.w) : null;
    const vi = st.vi || w.vi;
    L.bank = shuffle([...st.tiles, ...(st.extra || [])].map((t, i) => ({ t, i })));
    L.line = [];
    L.target = st.tiles.join(' ');
    L.sayB = st.say || (w && w.ko) || L.target;
    body.classList.add('build');
    body.innerHTML = `<div class="qhead"><span class="ins">Xếp thành câu tiếng Hàn</span></div>
      <div class="vi read">${esc(vi)}</div>
      <div class="line" aria-label="Câu của bạn"></div>
      <div class="bank"></div>
      <div class="row"><span class="sp"></span><button class="btn pri" data-a="bcheck" disabled>Kiểm tra</button></div>`;
    drawBuild();
  }
  function drawBuild() {
    const b = body();
    b.querySelector('.line').innerHTML = L.line.map((o, k) => `<button class="tile" data-a="bout" data-k="${k}">${esc(o.t)}</button>`).join('') || '<span class="ph">Chạm vào các ô bên dưới</span>';
    b.querySelector('.bank').innerHTML = L.bank.map((o, k) => `<button class="tile${o.used ? ' used' : ''}" data-a="bin" data-k="${k}" ${o.used ? 'disabled' : ''}>${esc(o.t)}</button>`).join('');
    b.querySelector('[data-a=bcheck]').disabled = !L.line.length;
  }
  function bCheck() {
    const got = L.line.map(o => o.t).join(' ');
    const ok = got === L.target;
    const st = L.steps[L.i];
    if (st.w && App.learn(st.w)) L.fresh.push(st.w);
    L.total++; if (ok) L.right++; else { L.mist++; if (!st.rq) L.steps.push({ ...st, rq: true }); }
    App.sfx(ok ? 'ok' : 'bad'); App.speak(L.sayB);
    body().querySelectorAll('.tile').forEach(t => t.disabled = true);
    body().querySelector('[data-a=bcheck]').hidden = true;
    feedback(ok, ok ? L.target : `Đáp án: ${L.target}`);
  }

  // ───── gõ chữ ─────
  const KB = [
    ['ㅂ', 'ㅈ', 'ㄷ', 'ㄱ', 'ㅅ', 'ㅛ', 'ㅕ', 'ㅑ', 'ㅐ', 'ㅔ'],
    ['ㅁ', 'ㄴ', 'ㅇ', 'ㄹ', 'ㅎ', 'ㅗ', 'ㅓ', 'ㅏ', 'ㅣ'],
    ['⇧', 'ㅋ', 'ㅌ', 'ㅊ', 'ㅍ', 'ㅠ', 'ㅜ', 'ㅡ', '⌫']
  ];
  const SHIFT = { 'ㅂ': 'ㅃ', 'ㅈ': 'ㅉ', 'ㄷ': 'ㄸ', 'ㄱ': 'ㄲ', 'ㅅ': 'ㅆ', 'ㅐ': 'ㅒ', 'ㅔ': 'ㅖ' };
  const UNSHIFT = Object.fromEntries(Object.entries(SHIFT).map(([a, b]) => [b, a]));
  const QW = { q: 'ㅂ', w: 'ㅈ', e: 'ㄷ', r: 'ㄱ', t: 'ㅅ', y: 'ㅛ', u: 'ㅕ', i: 'ㅑ', o: 'ㅐ', p: 'ㅔ', a: 'ㅁ', s: 'ㄴ', d: 'ㅇ', f: 'ㄹ', g: 'ㅎ', h: 'ㅗ', j: 'ㅓ', k: 'ㅏ', l: 'ㅣ', z: 'ㅋ', x: 'ㅌ', c: 'ㅊ', v: 'ㅍ', b: 'ㅠ', n: 'ㅜ', m: 'ㅡ', Q: 'ㅃ', W: 'ㅉ', E: 'ㄸ', R: 'ㄲ', T: 'ㅆ', O: 'ㅒ', P: 'ㅖ' };

  function rType(body, st) {
    const w = word(st.w);
    L.keys = []; L.shift = false; L.tries = 0; L.hint = false;
    L.tgt = HG.clean(w.ko); L.tkeys = HG.keysOf(L.tgt); L.tw = w;
    const dict = st.q === 'dict';
    body.classList.add('type');
    body.innerHTML = `<div class="tleft">
        <div class="qhead"><span class="ins">${dict ? 'Nghe rồi gõ lại bằng chữ Hàn' : 'Gõ từ này bằng chữ Hàn'}</span></div>
        ${dict ? `<div class="aud"><button class="play" data-a="spk" aria-label="Nghe">${ICO.spk}</button><button class="ib sm" data-a="slow">Chậm</button></div>` : `<div class="vi read">${esc(w.vi)}</div>`}
        <div class="rom hintrom" hidden>${esc(w.rom)}</div>
        <div class="tbox" aria-live="polite"><span class="tv"></span><i class="caret"></i></div>
        <div class="row"><button class="btn ghost" data-a="hint">Gợi ý</button><span class="sp"></span><button class="btn pri" data-a="tcheck">Kiểm tra</button></div>
        <div class="hintline"></div>
      </div>
      <div class="kb">${KB.map(r => `<div class="kr">${r.map(k => `<button class="key ${k === '⇧' ? 'fn sh' : k === '⌫' ? 'fn bs' : HG.isV(k) ? 'v' : 'c'}" data-a="key" data-k="${k}">${k === '⌫' ? ICO.back : k}</button>`).join('')}</div>`).join('')}
        <div class="kr"><button class="key fn space" data-a="key" data-k=" ">cách</button></div>
        <div class="kbleg"><i class="c"></i>Phụ âm <i class="v"></i>Nguyên âm · Bấm phụ âm rồi nguyên âm để ghép thành chữ, ví dụ ㄴ + ㅔ = 네</div></div>`;
    L.speak = dict ? w.ko : null;
    if (dict) setTimeout(() => App.speak(w.ko), 300);
    drawType();
  }
  function drawType() {
    const b = body();
    b.querySelector('.tv').textContent = HG.compose(L.keys);
    b.querySelectorAll('.key').forEach(k => {
      const base = k.dataset.k;
      if (k.classList.contains('c') || k.classList.contains('v')) {
        const sk = L.shift ? (SHIFT[base] || base) : base;
        k.textContent = sk; k.dataset.v = sk;
      }
      k.classList.toggle('hl', false);
    });
    b.querySelector('.sh').classList.toggle('on', L.shift);
    if (L.hint) {
      const ok = L.keys.every((k, i) => k === L.tkeys[i]);
      let el;
      if (!ok) el = b.querySelector('.bs');
      else if (L.keys.length < L.tkeys.length) {
        const nk = L.tkeys[L.keys.length];
        if (nk === ' ') el = b.querySelector('.space');
        else if (UNSHIFT[nk] && !L.shift) el = b.querySelector('.sh');
        else el = [...b.querySelectorAll('.key')].find(k => k.dataset.v === nk);
      } else el = b.querySelector('[data-a=tcheck]');
      if (el) el.classList.add('hl');
    }
  }
  function onKey(k) {
    if (k === '⇧') { L.shift = !L.shift; return drawType(); }
    if (k === '⌫') { L.keys.pop(); return drawType(); }
    let v = k;
    if (k !== ' ' && L.shift) v = SHIFT[k] || k;
    L.keys.push(v); L.shift = false; App.sfx('key');
    drawType();
  }
  function tCheck() {
    const got = HG.clean(HG.compose(L.keys));
    const ok = got === L.tgt;
    const st = L.steps[L.i];
    if (ok) {
      L.total++; L.right++; App.mark(st.w, true); App.sfx('ok'); App.speak(L.tw.ko);
      lockType(); feedback(true, `${L.tw.ko} · ${L.tw.vi}`);
    } else {
      L.tries++; L.mist++; App.sfx('bad');
      if (L.tries >= 2) {
        L.total++; App.mark(st.w, false); App.speak(L.tw.ko); lockType();
        if (!st.rq) L.steps.push({ ...st, rq: true });
        feedback(false, `Đáp án: ${L.tw.ko} (${L.tw.rom}) — ${L.tw.vi}`);
      } else {
        const tb = body().querySelector('.tbox'); tb.classList.remove('shake'); void tb.offsetWidth; tb.classList.add('shake');
        body().querySelector('.hintline').textContent = 'Chưa đúng. Bấm “Gợi ý” để xem phím cần bấm.';
      }
    }
  }
  function lockType() { body().querySelectorAll('.key,[data-a=hint],[data-a=tcheck]').forEach(b => b.disabled = true); }

  // ───── kết thúc ─────
  function finish() {
    progress();
    const b = body();
    b.className = 'lz-body done';
    $('#lesson .lz-fb').className = 'lz-fb';
    if (L.kind === 'topic') {
      const stars = L.mist <= 1 ? 3 : L.mist <= 4 ? 2 : 1;
      b.innerHTML = `<div class="por"></div><div class="endc"><div class="stars">${[0, 1, 2].map(i => `<i class="${i < stars ? 'on' : ''}" style="animation-delay:${.2 + i * .25}s"></i>`).join('')}</div>
        <h2>Xong chủ đề ${esc(TOPIC_NAME[L.id])}</h2><p>${TOPIC_KO[L.id]} · ${L.fresh.length} từ mới vào Sổ từ</p>
        <button class="btn pri big" data-a="close">Tiếp tục</button></div>`;
      b.querySelector('.por').appendChild(portrait(L.npc, true));
      App.sfx('star');
      App.topicDone(L.id, stars);
    } else if (L.kind === 'test') {
      const total = L.score.nghe + L.score['đọc'], pass = total >= 7, RG = REGIONS[L.region];
      b.innerHTML = `<div class="por"></div><div class="endc"><div class="score"><b>${total}</b>/10</div>
        <h2>${pass ? `합격! Bạn đã qua Vùng ${RG.n}` : 'Chưa đạt, cần 7/10'}</h2>
        <div class="secs"><span>Nghe ${L.score.nghe}/6</span><span>Đọc ${L.score['đọc']}/4</span></div>
        <p>${pass ? `${esc(NPCS[L.npc].name)} trao bạn giấy chứng nhận ${esc(RG.name)}.` : 'Không sao! Ôn lại trong Sổ từ rồi thi lại nhé.'}</p>
        <button class="btn pri big" data-a="close">${pass ? 'Nhận chứng nhận' : 'Tiếp tục'}</button></div>`;
      b.querySelector('.por').appendChild(portrait(L.npc, true));
      App.speak(pass ? '합격이에요! 축하해요!' : '괜찮아요! 다시 해요.');
      App.sfx(pass ? 'star' : 'tap');
      App.testDone(L.region, total, pass);
    } else {
      b.innerHTML = `<div class="endc solo"><div class="score"><b>${L.right}</b>/${L.total}</div><h2>Ôn xong!</h2><p>Từ nào sai sẽ được hỏi lại sớm hơn.</p><button class="btn pri big" data-a="close">Đóng</button></div>`;
      App.sfx('star');
    }
  }

  function close() {
    const el = $('#lesson');
    el.classList.remove('on'); el.hidden = true; el.innerHTML = '';
    const was = L; L = null;
    App.lessonClosed(was);
  }

  // ───── sự kiện ─────
  document.addEventListener('click', e => {
    const b = e.target.closest('#lesson [data-a]');
    if (!b || !L || b.disabled) return;
    const a = b.dataset.a;
    if (a !== 'key') App.sfx('tap');
    if (a === 'next') next();
    else if (a === 'spk') L.speak && App.speak(L.speak, false, L.who);
    else if (a === 'slow') L.speak && App.speak(L.speak, true, L.who);
    else if (a === 'say') App.speak(b.dataset.k);
    else if (a === 'rvi') { body().querySelectorAll('.ov').forEach(v => v.hidden = false); b.hidden = true; }
    else if (a === 'peek') { b.outerHTML = `<div class="vi">${esc(b.dataset.v)}</div>`; }
    else if (a === 'reply') onReply(b);
    else if (a === 'lnext') learnNext();
    else if (a === 'pick') onPick(b);
    else if (a === 'bin') { const o = L.bank[+b.dataset.k]; o.used = true; L.line.push(o); drawBuild(); }
    else if (a === 'bout') { const o = L.line.splice(+b.dataset.k, 1)[0]; o.used = false; drawBuild(); }
    else if (a === 'bcheck') bCheck();
    else if (a === 'key') onKey(b.dataset.k);
    else if (a === 'hint') { L.hint = true; body().querySelector('.hintrom').hidden = false; drawType(); }
    else if (a === 'tcheck') tCheck();
    else if (a === 'close') close();
    else if (a === 'quit') App.confirm('Thoát bài học? Tiến độ bài này sẽ không được lưu.', 'Thoát', () => close());
  });
  document.addEventListener('keydown', e => {
    if (!L || App.modalOpen()) return;
    const st = L.steps[L.i];
    if (st && (st.q === 'type' || st.q === 'dict') && !body().querySelector('[data-a=tcheck]').disabled) {
      if (e.key === 'Backspace') { e.preventDefault(); onKey('⌫'); return; }
      if (e.key === 'Enter') { e.preventDefault(); tCheck(); return; }
      if (e.key === ' ') { e.preventDefault(); onKey(' '); return; }
      const j = QW[e.key] || QW[e.key.toLowerCase()];
      if (j && !e.ctrlKey && !e.metaKey) { e.preventDefault(); L.keys.push(j); drawType(); return; }
    }
    if (e.key === 'Enter') { const n = document.querySelector('#lesson .lz-fb.on [data-a=next], #lesson .lz-body [data-a=next], #lesson [data-a=lnext], #lesson [data-a=close]'); if (n) { e.preventDefault(); n.click(); } }
  });

  return { start, active: () => !!L, get _L() { return /[?&]dev/.test(location.search) ? L : null; } };
})();
