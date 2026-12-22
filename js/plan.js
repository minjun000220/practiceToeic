/* =========================================================
 * plan.js — 데이터 가공 + 문제 생성기 + 100일 플랜 구성
 * ========================================================= */
const POS_KO = { n: '명', v: '동', a: '형', ad: '부', p: '전', c: '접', ph: '구' };

/* ---------- 어휘 ---------- */
const Vocab = {
  all: [], byDay: [], map: {},
  init() {
    (window.VOCAB_DAYS || []).forEach((d, di) => {
      const list = d.w.trim().split('\n').map(line => {
        const [word, pos, mean, ex] = line.split('|').map(s => s.trim());
        const m = ex.match(/\*([^*]+)\*([a-z]*)/i);
        const form = m ? m[1] : word;
        const after = m ? m[2] : '';
        const item = {
          word, pos, mean, day: di + 1,
          ex: ex.replace(/\*([^*]+)\*/, '<b>$1</b>'),
          exPlain: ex.replace(/\*/g, ''),
          blank: (m && !after && form.toLowerCase() === word.toLowerCase()) ? ex.replace(/\*[^*]+\*/, '<span class="gap">&nbsp;</span>') : null,
        };
        this.map[word.toLowerCase()] = item;
        return item;
      });
      this.byDay.push({ day: di + 1, theme: d.t, words: list });
      this.all.push(...list);
    });
  },
  get(word) { return this.map[String(word).toLowerCase()]; },
  learnedWords() { return this.all.filter(w => Store.data.srs[w.word]); },
  distractors(w, n, key, rand, samePos = true) {
    const dayWords = this.byDay[w.day - 1].words.filter(x => x !== w && (!samePos || x.pos === w.pos));
    let pool = this.all.filter(x => x !== w && (!samePos || x.pos === w.pos) && x[key] !== w[key]);
    const picks = U.sample(dayWords, Math.min(2, dayWords.length), rand);
    const rest = U.sample(pool.filter(x => !picks.includes(x)), n - picks.length, rand);
    return [...picks, ...rest].slice(0, n);
  },
};

const Gen = {
  build(choicesObjs, correctObj, key, rand) {
    const arr = U.shuffle([correctObj, ...choicesObjs], rand);
    return { choices: arr.map(x => U.esc(x[key])), a: arr.indexOf(correctObj) };
  },
  meaning(w, rand = Math.random) {
    const { choices, a } = this.build(Vocab.distractors(w, 3, 'mean', rand, false), w, 'mean', rand);
    return { id: 'vm-' + w.word, cat: 'vocab:meaning', tag: '단어 → 뜻', q: `<span style="font-size:1.3rem">${U.esc(w.word)}</span> ${sayBtn(w.word)}<div class="small muted">알맞은 뜻을 고르세요</div>`, choices, a, exp: `<b>${U.esc(w.word)}</b> (${POS_KO[w.pos] || ''}) ${U.esc(w.mean)}<br><span class="muted">${w.ex}</span>` };
  },
  reverse(w, rand = Math.random) {
    const { choices, a } = this.build(Vocab.distractors(w, 3, 'word', rand, true), w, 'word', rand);
    return { id: 'vr-' + w.word, cat: 'vocab:reverse', tag: '뜻 → 단어', q: `"${U.esc(w.mean)}" 에 해당하는 단어는?`, choices, a, exp: `<b>${U.esc(w.word)}</b> ${sayBtn(w.word)} — ${w.ex}` };
  },
  context(w, rand = Math.random) {
    if (!w.blank) return null;
    const { choices, a } = this.build(Vocab.distractors(w, 3, 'word', rand, true), w, 'word', rand);
    return { id: 'vc-' + w.word, cat: 'p5:vocab', tag: 'Part 5 · 어휘', q: w.blank, choices, a, exp: `<b>${U.esc(w.word)}</b> = ${U.esc(w.mean)}<br>${U.esc(w.exPlain)} ${sayBtn(w.exPlain)}` };
  },
  listenWord(w, rand = Math.random) {
    const { choices, a } = this.build(Vocab.distractors(w, 3, 'mean', rand, false), w, 'mean', rand);
    return {
      set: { audio: { lines: [{ text: w.word, pause: 700 }, { text: w.word }], label: '단어를 듣고 알맞은 뜻을 고르세요' }, questions: [
        { id: 'vl-' + w.word, cat: 'lc:word', tag: '단어 듣기', q: '들리는 단어의 뜻은?', choices, a, exp: `<b>${U.esc(w.word)}</b> — ${U.esc(w.mean)}` }] },
    };
  },
  dict(w) {
    return { id: 'vd-' + w.word, type: 'dict', cat: 'lc:dict', tag: '받아쓰기', q: '들리는 문장을 그대로 받아 적으세요. (🔊를 눌러 재생)', say: w.exPlain, exp: `핵심 단어 <b>${U.esc(w.word)}</b> = ${U.esc(w.mean)}` };
  },
  dictSet(w) {
    return { audio: { lines: [{ text: w.exPlain, pause: 1200 }, { text: w.exPlain }], label: '문장을 듣고 받아쓰세요 (두 번 재생)' }, questions: [this.dict(w)] };
  },
};

/* ---------- 문법 / Part 5 ---------- */
const P5 = {
  byTopic: {},
  all: [],
  init() {
    GRAMMAR.forEach(g => {
      this.byTopic[g.id] = g.qs.map((x, i) => ({
        id: `g-${g.id}-${i}`, cat: `p5:${g.id}`, tag: g.title.split(' (')[0],
        q: x[0].replace('-------', '<span class="gap">&nbsp;</span>'), choices: x[1].map(U.esc), a: x[2], exp: x[3],
      }));
      this.all.push(...this.byTopic[g.id]);
    });
  },
  clone(q) { return { ...q }; },
};

/* ---------- Part 6 / 7 / LC ---------- */
const RC = {
  p6Sets() {
    return PART6.map(p => ({
      id: p.id,
      passages: [{ type: 'Part 6 · ' + p.type, title: U.esc(p.title), html: p.text.replace(/\{(\d)\}/g, '<span class="blank">($1)</span>') }],
      questions: p.qs.map((x, i) => ({ id: `${p.id}-${i}`, cat: 'p6', tag: 'Part 6 · ' + x[3], q: `빈칸 (${i + 1})에 들어갈 가장 알맞은 것은?`, choices: x[0].map(U.esc), a: x[1], exp: x[2], ko: p.ko })),
    }));
  },
  p7Sets(type) {
    return PART7.map(p => ({
      id: p.id,
      passages: p.passages.map(ps => ({ type: 'Part 7 · ' + ps.type, title: U.esc(ps.title), html: ps.html })),
      questions: p.qs.map((x, i) => ({ id: `${p.id}-${i}`, cat: `p7:${x.k}`, tag: P7_TYPES[x.k].name, q: x.q, choices: x.c.map(U.esc), a: x.a, exp: x.exp, ko: p.ko, k: x.k }))
        .filter(q => !type || q.k === type),
    })).filter(s => s.questions.length);
  },
  p2Set(i) {
    const [q, rs, a, exp, type] = PART2[i];
    return {
      id: 'p2-' + i,
      audio: { label: 'Part 2 · 질문을 듣고 가장 알맞은 응답을 고르세요', lines: [{ text: q, voice: 0, pause: 900 }, ...rs.map((r, k) => ({ text: `${LBL[k]}. ${r}`, voice: 1, pause: 700 }))] },
      questions: [{ id: 'p2-' + i, cat: 'lc:p2', tag: 'Part 2 · ' + type, q: '', choices: rs.map(U.esc), a, exp, lcHide: true, script: `Q. ${U.esc(q)}<br>${rs.map((r, k) => `(${LBL[k]}) ${U.esc(r)}`).join('<br>')}` }],
    };
  },
  p34Set(i) {
    const s = PART34[i];
    const script = s.lines.map(l => `<b>${['M', 'W', 'M2'][l[0]] || 'S'}:</b> ${U.esc(l[1])}`).join('<br>');
    return {
      id: s.id,
      audio: { label: s.type + ' · 듣고 문제에 답하세요', lines: s.lines.map(l => ({ text: l[1], voice: l[0], pause: 500 })) },
      questions: s.qs.map((x, k) => ({ id: `${s.id}-${k}`, cat: 'lc:p34', tag: s.type.split(' · ')[0], q: x.q, choices: x.c.map(U.esc), a: x.a, exp: x.exp, ko: s.ko, script: k === 0 ? script : '' })),
    };
  },
};

/* ---------- 100일 플랜 ---------- */
const Plan = {
  DAYS: 100,
  info(n) {
    const g = GRAMMAR[(n - 1) % GRAMMAR.length];
    const vocab = Vocab.byDay[n - 1];
    const rc = n % 3 === 0 ? { kind: 'p6', idx: (n / 3 - 1) % PART6.length } : { kind: 'p7', idx: (n - 1 - Math.floor(n / 3)) % PART7.length };
    return { n, grammar: g, vocab, rc, review: n % 10 === 0, p34: n % 2 === 0 ? (n / 2 - 1) % PART34.length : -1 };
  },
  state(n) { return Store.data.plan[n] || {}; },
  isDone(n) { const s = this.state(n); return !!(s.vocabTest != null && s.listen != null && s.practice != null); },
  current() { for (let i = 1; i <= this.DAYS; i++) if (!this.isDone(i)) return i; return this.DAYS; },
  doneCount() { let c = 0; for (let i = 1; i <= this.DAYS; i++) if (this.isDone(i)) c++; return c; },
  mark(n, key, val) {
    const s = Store.data.plan[n] = Store.data.plan[n] || {};
    s[key] = val;
    if (key === 'words') Vocab.byDay[n - 1].words.forEach(w => Store.srsAdd(w.word));
    if (this.isDone(n) && !s.doneAt) { s.doneAt = U.today(); U.toast(`🎉 Day ${n} 완료! 내일도 만나요`); }
    Store.markActive();
    Store.save();
  },

  /** 단어 테스트: 10문제 (뜻 4 + 역방향 3 + 듣기 3) / 복습일엔 누적 10문제 추가 */
  vocabTestSets(n) {
    const rand = U.rng('vt' + n + ':' + Date.now());
    const ws = U.shuffle(Vocab.byDay[n - 1].words, rand);
    const sets = [];
    ws.forEach((w, i) => {
      if (i < 4) sets.push({ questions: [Gen.meaning(w, rand)] });
      else if (i < 7) sets.push({ questions: [Gen.reverse(w, rand)] });
      else sets.push(Gen.listenWord(w, rand).set);
    });
    if (n % 10 === 0) {
      const prev = Vocab.all.filter(w => w.day < n && w.day > n - 10);
      U.sample(prev, 10, rand).forEach((w, i) => sets.push({ questions: [i % 2 ? Gen.reverse(w, rand) : Gen.meaning(w, rand)] }));
    }
    return sets;
  },
  /** 듣기 훈련: Part 1 ×1, Part 2 ×3, (짝수날) Part 3·4 1세트, 받아쓰기 ×2 */
  listenSets(n) {
    const rand = U.rng('ls' + n);
    const info = this.info(n);
    const sets = [];
    const p2 = Bank.pool('p2', { lv: 0 }), p34 = Bank.pool('p34', { lv: 0 }), p1 = Bank.pool('p1', { lv: 0 });
    if (p1.length) sets.push(p1[(n - 1) % p1.length]);
    for (let k = 0; k < 3; k++) sets.push(p2[((n - 1) * 3 + k) % p2.length]);
    if (info.p34 >= 0) sets.push(p34[(n / 2 - 1) % p34.length]);
    U.sample(Vocab.byDay[n - 1].words.filter(w => w.pos !== 'ph' || w.exPlain.length < 70), 2, rand).forEach(w => sets.push(Gen.dictSet(w)));
    return sets;
  },
  /** 실전 문제: 문법 4(오늘 주제) + 문법 2(랜덤) + 어휘 3 + Part6/7 1세트 */
  practiceSets(n) {
    const rand = U.rng('pr' + n);
    const info = this.info(n);
    const cycle = Math.floor((n - 1) / GRAMMAR.length);
    const topicQs = P5.byTopic[info.grammar.id];
    const focus = [0, 1, 2, 3].map(k => topicQs[(cycle * 4 + k) % topicQs.length]);
    const others = U.sample(P5.all.filter(q => !q.cat.endsWith(':' + info.grammar.id)), 2, rand);
    const vocabQs = U.sample(Vocab.byDay[n - 1].words.filter(w => w.blank), 3, rand).map(w => Gen.context(w, rand));
    const sets = [...focus, ...others, ...vocabQs].map(q => ({ questions: [P5.clone(q)] }));
    const rcPool = Bank.pool(info.rc.kind, { lv: 0 });
    const rcSet = rcPool[(info.rc.kind === 'p6' ? n / 3 - 1 : n - 1 - Math.floor(n / 3)) % rcPool.length];
    sets.push(rcSet);
    return sets;
  },
};

Vocab.init();
P5.init();
