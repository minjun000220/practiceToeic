/* =========================================================
 * bank.js — 문제 은행 통합 (기본 문제 + 실전 모의고사 문제)
 *  난이도 lv: 1 기초(~600점) · 2 중급(~750점) · 3 고급(850점+)
 * ========================================================= */
const LV_GRAMMAR = {
  pos: [1, 1, 1, 1, 1, 1, 2, 1], agree: [1, 1, 2, 1, 1, 2, 2, 2], tense: [2, 1, 1, 2, 1, 2, 1, 3],
  voice: [1, 2, 1, 2, 1, 1, 2, 1], verbal: [1, 2, 1, 2, 2, 2, 1, 2], participle: [1, 2, 1, 1, 2, 3, 2, 1],
  pronoun: [1, 1, 1, 2, 2, 1, 2, 2], relative: [1, 2, 2, 2, 2, 3, 2, 3], conj: [1, 1, 1, 2, 1, 2, 2, 3],
  nounclause: [1, 2, 2, 2, 2, 3, 2, 2], compare: [1, 1, 1, 2, 1, 2, 2, 2], subjunctive: [3, 2, 3, 2, 2, 3, 2, 3],
  adverb: [1, 1, 2, 2, 1, 1, 2, 2], prep: [1, 1, 1, 2, 1, 1, 1, 2], coord: [1, 1, 1, 1, 2, 1, 1, 2], det: [1, 2, 1, 1, 2, 1, 2, 1],
};
const LV_P6 = [1, 1, 2, 1, 2, 2, 1, 2];
const LV_P7 = [1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 1, 2, 3, 2, 1, 3];
const LV_P34 = [1, 1, 2, 1, 1, 2, 2, 1];
const P5_TOPIC_NAME = id => (GRAMMAR.find(g => g.id === id) || { title: '어휘' }).title.split(' (')[0];
const SPK = { M: 0, W: 1, M2: 2, W2: 3 };

function lvBadge(lv) { return lv ? `<span class="lv lv${lv}">${LV_NAMES[lv]}</span>` : ''; }

const Bank = {
  p1: [], p5: [], p6: [], p7: [], p2: [], p34: [], mocks: [],

  init() {
    GRAMMAR.forEach(g => P5.byTopic[g.id].forEach((q, i) => { Object.assign(q, { lv: (LV_GRAMMAR[g.id] || [])[i] || 2, src: 'base', topic: g.id }); this.p5.push(q); }));
    RC.p6Sets().forEach((st, i) => this.p6.push(this.tag(st, LV_P6[i] || 2, 'base', PART6[i].title, PART6[i].type)));
    RC.p7Sets().forEach((st, i) => this.p7.push(this.tag(st, LV_P7[i] || 2, 'base')));
    // Part 5 유형별 추가 문제 (js/data/part5a~d.js) — 유형마다 기본 50문제
    Object.entries(window.P5_EXTRA || {}).forEach(([t, arr]) => arr.forEach((x, i) => {
      const id = `p5x-${t}-${i}`, [ch, a] = this.mix(id, x[1], x[2]);
      this.p5.push({ id, cat: 'p5:' + t, tag: P5_TOPIC_NAME(t), q: x[0].replace('-------', '<span class="gap">&nbsp;</span>'),
        choices: ch.map(U.esc), a, exp: x[3], lv: x[4] || 2, src: 'base', topic: t });
    }));
    (window.PART1 || []).filter(x => !x.m).forEach(x => this.p1.push(this.p1Set(x, 'base')));
    PART2.forEach((x, i) => this.p2.push(Object.assign(this.tag(RC.p2Set(i), ['평서문', '부정·부가 의문문', '선택 의문문'].includes(x[4]) ? 2 : 1, 'base'), { part: 2, ptype: x[4], preview: x[0] })));
    PART34.forEach((x, i) => {
      const [p, t] = x.type.split(' · ');
      this.p34.push(Object.assign(this.tag(RC.p34Set(i), LV_P34[i] || 1, 'base'), { part: p === 'Part 3' ? 3 : 4, ptype: p === 'Part 3' ? (t === '3인 대화' ? '3인 대화' : '2인 대화') : t === '투어 안내' ? '견학 안내' : t, preview: x.qs[0].q }));
    });
    (window.MOCKS || []).forEach(m => this.addMock(m));
  },
  tag(st, lv, src, title, type) {
    st.lv = lv; st.src = src; if (title) st.title = title; if (type) st.ptype = type;
    st.questions.forEach(q => { q.lv = q.lv || lv; q.src = src; });
    return st;
  },

  /** Part 1 사진 묘사: {id, img, lv, t(유형), m(모의고사 id), s:[문장 4], a, exp, by(출처)} → 세트 */
  p1Set(x, src) {
    const id = 'p1-' + x.id, [ch, a] = this.mix(id, x.s, x.a);
    return { id, label: 'PART 1 · 사진 묘사', lv: x.lv || 1, src, part: 1, ptype: x.t, preview: x.img,
      passages: [{ type: '', title: '', html: `<figure class="p1-photo"><img src="${x.img}" alt="Part 1 사진" loading="lazy"><figcaption>Photo: Pixabay</figcaption></figure>` }],
      audio: { label: 'Part 1 · 사진을 가장 잘 묘사한 문장을 고르세요', lines: ch.map((t, k) => ({ text: `${LBL[k]}. ${t}`, voice: x.v || 0, pause: 1100 })) },
      questions: [{ id, cat: 'lc:p1', tag: 'Part 1 · ' + x.t, q: '', choices: ch.map(U.esc), a, exp: x.exp, lcHide: true, lv: x.lv || 1, src,
        script: ch.map((t, k) => `(${LBL[k]}) ${U.esc(t)}`).join('<br>') }] };
  },

  /* ----- 모의고사 데이터 → 세트 ----- */
  parseScript(s) {
    return s.trim().split('\n').map(l => {
      const m = l.match(/^\s*(M2|W2|M|W|S):\s*(.*)$/);
      return m ? { who: m[1], text: m[2] } : { who: 'S', text: l.trim() };
    }).filter(x => x.text);
  },
  /** 보기 순서를 문항 id 기준으로 고정 셔플 (정답 위치 분산). [1]~[4] 위치·시각자료 순서형 보기는 유지 */
  mix(id, choices, a) {
    if (choices.every(c => /^\[\d\]$/.test(c))) return [choices, a];
    const r = U.rng('mix:' + id), idx = U.shuffle(choices.map((_, i) => i), r);
    return [idx.map(i => choices[i]), idx.indexOf(a)];
  },
  addMock(m) {
    const P = { p1: [], p2: [], p3: [], p4: [], p5: [], p6: [], p7: [] };
    (window.PART1 || []).filter(x => x.m === m.id).forEach(x => P.p1.push(this.p1Set(x, m.id)));
    m = JSON.parse(JSON.stringify(m));
    const mixQ = (id, y, ci, ai) => { const [c, a] = this.mix(id, y[ci], y[ai]); y[ci] = c; y[ai] = a; };
    m.p2.forEach((x, i) => mixQ(`${m.id}-p2-${i}`, x, 1, 2));
    [...m.p3, ...m.p4].forEach((x, i) => x.q.forEach((y, k) => mixQ(`${m.id}-t${i}-${k}`, y, 1, 2)));
    m.p5.forEach((x, i) => mixQ(`${m.id}-p5-${i}`, x, 1, 2));
    m.p6.forEach((x, i) => x.qs.forEach((y, k) => mixQ(`${m.id}-p6-${i}-${k}`, y, 0, 1)));
    m.p7.forEach((x, i) => x.qs.forEach((y, k) => mixQ(`${m.id}-p7-${i}-${k}`, y, 1, 2)));
    m.p2.forEach((x, i) => {
      const [q, rs, a, exp, type, lv] = x, id = `${m.id}-p2-${i}`;
      P.p2.push({ id, label: 'PART 2 · 질의응답', lv: lv || 1, src: m.id, part: 2, ptype: type || '기타', preview: q,
        audio: { label: 'Part 2 · 질문을 듣고 가장 알맞은 응답을 고르세요', lines: [{ text: q, voice: 0, pause: 900 }, ...rs.map((r, k) => ({ text: `${LBL[k]}. ${r}`, voice: 1, pause: 700 }))] },
        questions: [{ id, cat: 'lc:p2', tag: 'Part 2 · ' + (type || '응답'), q: '', choices: rs.map(U.esc), a, exp, lcHide: true, lv: lv || 1, src: m.id,
          script: `Q. ${U.esc(q)}<br>${rs.map((r, k) => `(${LBL[k]}) ${U.esc(r)}`).join('<br>')}` }] });
    });
    const talk = (arr, part) => arr.forEach((x, i) => {
      const id = `${m.id}-${part}-${i}`, lines = this.parseScript(x.s);
      const script = lines.map(l => (l.who === 'S' ? '' : `<b>${l.who}:</b> `) + U.esc(l.text)).join('<br>');
      const label = part === 'p3' ? 'PART 3 · 대화' : `PART 4 · ${x.t || '담화'}`;
      const ptype = part === 'p4' ? (x.t || '담화') : x.g ? '시각 자료 연계' : new Set(lines.map(l => l.who).filter(w => w !== 'S')).size > 2 ? '3인 대화' : '2인 대화';
      P[part].push({ id, label, lv: x.lv || 2, src: m.id, part: part === 'p3' ? 3 : 4, ptype, preview: x.q[0][0],
        passages: x.g ? [{ type: '시각 자료', title: '', html: x.g }] : undefined,
        audio: { label: (part === 'p3' ? 'Part 3 · 대화' : 'Part 4 · ' + (x.t || '담화')) + '를 듣고 문제에 답하세요', lines: lines.map(l => ({ text: l.text, voice: SPK[l.who] ?? 0, pause: 450 })) },
        questions: x.q.map((y, k) => ({ id: `${id}-${k}`, cat: 'lc:p34', tag: part === 'p3' ? 'Part 3' : 'Part 4', q: y[0], choices: y[1].map(U.esc), a: y[2], exp: y[3], lv: x.lv || 2, src: m.id, script: k === 0 ? script : '' })) });
    });
    talk(m.p3, 'p3'); talk(m.p4, 'p4');
    m.p5.forEach((x, i) => {
      const [q, ch, a, exp, topic, lv] = x;
      P.p5.push({ id: `${m.id}-p5-${i}`, cat: 'p5:' + (topic || 'vocab'), tag: topic === 'vocab' || !topic ? 'Part 5 · 어휘' : P5_TOPIC_NAME(topic),
        q: q.replace('-------', '<span class="gap">&nbsp;</span>'), choices: ch.map(U.esc), a, exp, lv: lv || 2, src: m.id, topic: topic || 'vocab' });
    });
    m.p6.forEach((x, i) => {
      const id = `${m.id}-p6-${i}`;
      P.p6.push({ id, label: 'PART 6 · 장문 빈칸', lv: x.lv || 2, src: m.id, title: x.title, ptype: x.type,
        passages: [{ type: 'Part 6 · ' + x.type, title: U.esc(x.title), html: x.text.replace(/\{(\d)\}/g, '<span class="blank">($1)</span>') }],
        questions: x.qs.map((y, k) => ({ id: `${id}-${k}`, cat: 'p6', tag: 'Part 6 · ' + y[3], q: `빈칸 (${k + 1})에 들어갈 가장 알맞은 것은?`, choices: y[0].map(U.esc), a: y[1], exp: y[2], lv: x.lv || 2, src: m.id })) });
    });
    m.p7.forEach((x, i) => {
      const id = `${m.id}-p7-${i}`;
      P.p7.push({ id, label: `PART 7 · ${x.ps.length === 1 ? '단일' : x.ps.length === 2 ? '이중' : '삼중'} 지문`, lv: x.lv || 2, src: m.id,
        passages: x.ps.map(p => ({ type: 'Part 7 · ' + p.type, title: U.esc(p.title || ''), html: p.html })),
        questions: x.qs.map((y, k) => ({ id: `${id}-${k}`, cat: 'p7:' + y[4], tag: P7_TYPES[y[4]].name, q: y[0], choices: y[1].map(U.esc), a: y[2], exp: y[3], k: y[4], lv: x.lv || 2, src: m.id })) });
    });
    this.mocks.push({ id: m.id, title: m.title, desc: m.desc || '', lv: m.lv || 2, parts: P });
    this.p1.push(...P.p1); this.p2.push(...P.p2); this.p34.push(...P.p3, ...P.p4); this.p5.push(...P.p5); this.p6.push(...P.p6); this.p7.push(...P.p7);
  },

  /* ----- 연습용 풀 ----- */
  /** opts: {lv: 0|1|2|3 (기본: 설정값), topic, k(Part7 유형), mock: 모의고사 포함 여부} */
  pool(part, opts = {}) {
    const lv = opts.lv ?? (Store.data.settings.level || 0);
    const withMock = opts.mock ?? Store.data.settings.mockInPractice !== false;
    let arr = this[part].filter(x => (withMock || x.src === 'base') && (!lv || x.lv === lv));
    if (part === 'p5' && opts.topic) arr = arr.filter(q => q.topic === opts.topic);
    if (opts.part) arr = arr.filter(st => st.part === opts.part);
    if (opts.ptype) arr = arr.filter(st => st.ptype === opts.ptype);
    if (part === 'p7' && opts.k) {
      arr = arr.map(st => ({ ...st, questions: st.questions.filter(q => q.k === opts.k) })).filter(st => st.questions.length);
    }
    return arr;
  },
  p5Sets(qs) { return qs.map(q => ({ questions: [{ ...q }] })); },
  count(part, opts) { return this.pool(part, opts).reduce((n, x) => n + (x.questions ? x.questions.length : 1), 0); },
  findSet(id) { return [...this.p6, ...this.p7, ...this.p1, ...this.p2, ...this.p34].find(s => s.id === id); },
  /** LC 파트의 유형별 세트 수 [[유형, 개수], ...] (많은 순) */
  lcTypes(part, opts = {}) {
    const c = {};
    this.pool(Bank.lcKey(part), { ...opts, part }).forEach(st => { c[st.ptype] = (c[st.ptype] || 0) + 1; });
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  },

  lcKey(part) { return part === 1 ? 'p1' : part === 2 ? 'p2' : 'p34'; },

  /* ----- 모의고사 구성 ----- */
  mockSets(mockId, section) {
    const m = this.mocks.find(x => x.id === mockId);
    const P = m.parts;
    const lc = [...P.p1, ...P.p2, ...P.p3, ...P.p4];
    const rc = [...P.p5.map(q => ({ label: 'PART 5 · 단문 빈칸', questions: [{ ...q }] })), ...P.p6, ...P.p7];
    return section === 'lc' ? lc : section === 'rc' ? rc : [...lc, ...rc];
  },
};

/** 정답 수 → 예상 점수 (참고용 환산표, 5~495) */
function estScore(correct, total, section) {
  if (!total) return 0;
  const raw = correct / total * 100;
  const T = section === 'lc'
    ? [[0, 5], [10, 30], [20, 75], [30, 125], [40, 180], [50, 235], [60, 290], [70, 345], [80, 400], [90, 450], [96, 490], [100, 495]]
    : [[0, 5], [10, 25], [20, 65], [30, 110], [40, 160], [50, 210], [60, 265], [70, 320], [80, 380], [90, 435], [97, 485], [100, 495]];
  for (let i = 1; i < T.length; i++) {
    if (raw <= T[i][0]) {
      const [x0, y0] = T[i - 1], [x1, y1] = T[i];
      return Math.round((y0 + (y1 - y0) * (raw - x0) / (x1 - x0)) / 5) * 5;
    }
  }
  return 495;
}

/* 난이도 선택 탭 */
function levelTabs(note = '') {
  const lv = Store.data.settings.level || 0;
  return `<div class="tabs" id="lvTabs">${[0, 1, 2, 3].map(v => `<button class="tab ${lv === v ? 'active' : ''}" data-lv="${v}">${v ? '⭐'.repeat(v) + ' ' + LV_NAMES[v] : '전체 난이도'}</button>`).join('')}${note ? `<span class="small muted" style="align-self:center">${note}</span>` : ''}</div>`;
}
function bindLevelTabs() {
  document.querySelectorAll('#lvTabs [data-lv]').forEach(b => b.addEventListener('click', () => { Store.data.settings.level = +b.dataset.lv; Store.save(); route(); }));
}

Bank.init();
