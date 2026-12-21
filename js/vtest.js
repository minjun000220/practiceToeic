/* =========================================================
 * vtest.js — Day별 단어 시험 (100일 플랜과 별개로 개별 응시)
 *  #/vtest          : Day 목록 + 범위 시험
 *  #/vtest/:key     : key = '7' (Day 7) 또는 '1-5' (Day 1~5)
 * 기록은 Store.data.vtest[key] 에만 저장 (오늘의 학습·플랜 진도에 반영 안 됨)
 * ========================================================= */
const VTest = {
  TYPES: {
    meaning: { name: '뜻 고르기', desc: '영어 단어 → 알맞은 한국어 뜻' },
    reverse: { name: '단어 고르기', desc: '한국어 뜻 → 알맞은 영어 단어' },
    listen: { name: '듣고 뜻 고르기', desc: '발음을 듣고 뜻 고르기' },
    spell: { name: '철자 쓰기', desc: '뜻·예문을 보고 영어 단어 직접 입력' },
    context: { name: '예문 빈칸', desc: '예문 빈칸에 알맞은 단어 고르기' },
  },
  parse(key) {
    const m = String(key).match(/^(\d+)(?:-(\d+))?$/);
    if (!m) return null;
    let a = +m[1], b = +(m[2] || m[1]);
    if (a > b) [a, b] = [b, a];
    a = Math.max(1, a); b = Math.min(Vocab.byDay.length, b);
    if (a > b) return null;
    const days = Vocab.byDay.slice(a - 1, b);
    return { a, b, key: a === b ? String(a) : `${a}-${b}`, label: a === b ? `Day ${a}` : `Day ${a}~${b}`, words: days.flatMap(d => d.words), theme: a === b ? days[0].theme : `${b - a + 1}일치 · ${days.length * 10}단어` };
  },
  rec(key) { return (Store.data.vtest || {})[key]; },
  save(key, r, wrongWords, opts) {
    Store.data.vtest = Store.data.vtest || {};
    const old = Store.data.vtest[key] || { best: 0, tries: 0, log: [] };
    const log = [{ at: Date.now(), score: r.score, c: r.correct, n: r.total, types: opts.types }, ...(old.log || [])].slice(0, 10);
    Store.data.vtest[key] = { best: Math.max(old.best || 0, r.score), last: r.score, tries: (old.tries || 0) + 1, at: Date.now(), wrong: wrongWords, log };
    Store.save();
  },
  spell(w) {
    const m = w.exPlain && w.ex.match(/<b>([^<]+)<\/b>/);
    const sentence = m ? U.esc(w.exPlain).replace(U.esc(m[1]), `<span class="gap">&nbsp;${U.esc(w.word[0])}${'_'.repeat(Math.max(1, w.word.length - 1))}&nbsp;</span>`) : '';
    const inflected = m && m[1].toLowerCase() !== w.word.toLowerCase();
    return { id: 'vs-' + w.word, type: 'dict', answer: w.word, cat: 'vocab:spell', tag: '철자 쓰기',
      q: `<span style="font-size:1.2rem"><b>${U.esc(w.mean)}</b></span> <span class="small muted">(${POS_KO[w.pos] || ''})</span>${sentence ? `<div class="small" style="margin-top:6px">${sentence}</div>` : ''}<div class="small muted" style="margin-top:4px">알맞은 영어 단어를 입력하세요${inflected ? ' (예문에서는 형태가 바뀌어 있어요 — <b>기본형</b>으로 입력)' : ''}</div>`,
      exp: `<b>${U.esc(w.word)}</b> ${sayBtn(w.word)} — ${w.ex}` };
  },
  /** 단어 × 유형 조합으로 n문제. 같은 단어가 연달아 나오지 않도록 라운드별로 섞음 */
  build(words, types, n) {
    const sets = [], rand = Math.random;
    for (let round = 0; sets.length < n && round < types.length; round++) {
      const ws = U.shuffle(words.slice());
      for (let i = 0; i < ws.length && sets.length < n; i++) {
        const w = ws[i];
        let t = types[(i + round) % types.length];
        if (t === 'context' && !w.blank) t = types.find(x => x !== 'context') || 'meaning';
        let st;
        if (t === 'listen') st = Gen.listenWord(w, rand).set;
        else st = { questions: [t === 'spell' ? this.spell(w) : t === 'reverse' ? Gen.reverse(w, rand) : t === 'context' ? Gen.context(w, rand) : Gen.meaning(w, rand)] };
        st.questions.forEach(q => { q.word = w.word; if (t === 'context') q.tag = '예문 빈칸'; });
        sets.push(st);
      }
    }
    return U.shuffle(sets);
  },
  start(key, opts) {
    const R = this.parse(key);
    if (!R) return go('#/vtest');
    const words = opts.only ? R.words.filter(w => opts.only.includes(w.word)) : R.words;
    if (!words.length) return U.toast('시험 볼 단어가 없어요');
    const n = Math.min(opts.n, words.length * opts.types.length);
    Quiz.start({
      title: `📝 ${R.label} 단어 시험${opts.only ? ' · 틀린 단어' : ''}`,
      sets: this.build(words, opts.types, n),
      mode: opts.exam ? 'exam' : 'instant',
      timeLimit: opts.exam && opts.sec ? n * opts.sec : 0,
      backHref: `#/vtest/${R.key}`,
      nextHref: `#/vtest/${R.key}`, nextLabel: '시험 기록 보기 →',
      onFinish: r => {
        const wrong = [...new Set(r.all.filter(q => !r.answers.get(q)?.correct).map(q => q.word).filter(Boolean))];
        if (!opts.only) this.save(R.key, r, wrong, opts);
        else { const rec = this.rec(R.key); if (rec) { rec.wrong = wrong; Store.save(); } }
      },
    });
  },
  badge(rec) {
    if (!rec) return '<span class="badge">미응시</span>';
    const cls = rec.best >= 90 ? 'green' : rec.best >= 70 ? 'blue' : '';
    return `<span class="badge ${cls}" ${cls ? '' : 'style="background:var(--warn);color:#fff"'}>최고 ${rec.best}점</span>`;
  },
};

on('/vtest', () => {
  const all = Store.data.vtest || {};
  const dayRecs = Vocab.byDay.map(d => all[String(d.day)]);
  const taken = dayRecs.filter(Boolean).length, passed = dayRecs.filter(r => r && r.best >= 90).length;
  const opt = sel => Vocab.byDay.map(d => `<option value="${d.day}" ${d.day === sel ? 'selected' : ''}>Day ${d.day}</option>`).join('');
  const ranges = Object.keys(all).filter(k => k.includes('-'));
  $app().innerHTML = `
    ${header('📝 Day별 단어 시험', '원하는 Day를 골라 단어 시험을 볼 수 있어요. <b>오늘의 학습·100일 플랜 진도와는 별개</b>로 기록돼요.')}
    <div class="grid grid-3">
      <div class="card"><div class="muted small">응시한 Day</div><div class="stat-num">${taken}</div><div class="small muted">/ ${Vocab.byDay.length}</div></div>
      <div class="card"><div class="muted small">90점 이상 통과</div><div class="stat-num">${passed}</div><div class="small muted">Day</div></div>
      <div class="card"><div class="muted small">틀린 단어 (최근 시험 기준)</div><div class="stat-num">${Object.values(all).reduce((n, r) => n + ((r && r.wrong) || []).length, 0)}</div><div class="small muted">개</div></div>
    </div>
    <h2>여러 Day 묶어서 시험</h2>
    <div class="card"><div class="row">
      <select id="rgA" style="width:auto">${opt(1)}</select> <span>~</span> <select id="rgB" style="width:auto">${opt(5)}</select>
      <button class="btn primary" id="rgGo">범위 시험 설정 →</button>
    </div>
    ${ranges.length ? `<div class="row small" style="margin-top:8px">최근 범위 시험: ${ranges.slice(-6).map(k => `<a class="badge blue" href="#/vtest/${k}">Day ${k.replace('-', '~')} · ${all[k].best}점</a>`).join(' ')}</div>` : ''}</div>
    <h2>Day별 시험</h2>
    <div class="grid grid-4">${Vocab.byDay.map((d, i) => {
      const r = dayRecs[i];
      return `<a class="tile" href="#/vtest/${d.day}"><div class="row"><b>Day ${d.day}</b><span class="spacer"></span>${VTest.badge(r)}</div>
        <div class="t-desc">${U.esc(d.theme)}</div>${r && r.wrong && r.wrong.length ? `<div class="small muted">틀린 단어 ${r.wrong.length}개</div>` : ''}</a>`;
    }).join('')}</div>`;
  document.getElementById('rgGo').addEventListener('click', () => go(`#/vtest/${document.getElementById('rgA').value}-${document.getElementById('rgB').value}`));
});

on('/vtest/:key', (key) => {
  const R = VTest.parse(key);
  if (!R) return go('#/vtest');
  if (R.key !== key) return go('#/vtest/' + R.key);
  const rec = VTest.rec(R.key);
  const last = Store.data.settings.vtestOpts || { types: ['meaning', 'reverse', 'spell'], exam: false, sec: 0 };
  const counts = [10, 20, 30, 50].filter(c => c < R.words.length * 5);
  const defN = Math.min(R.words.length, 50);
  $app().innerHTML = `
    ${header(`📝 ${R.label} 단어 시험`, U.esc(R.theme), `<a href="#/vtest">📝 단어 시험</a> › ${R.label}`)}
    <div class="card">
      <h3 style="margin-top:0">문제 유형 <span class="small muted">(여러 개 선택하면 섞어서 출제)</span></h3>
      <div class="grid grid-3">${Object.entries(VTest.TYPES).map(([k, t]) => `
        <label class="tile" style="cursor:pointer"><div class="row"><input type="checkbox" class="vtType" value="${k}" ${last.types.includes(k) ? 'checked' : ''}><b>${t.name}</b></div><div class="t-desc">${t.desc}</div></label>`).join('')}</div>
      <h3>문항 수</h3>
      <div class="row">${[...new Set([...counts, defN])].sort((a, b) => a - b).map(c => `<label class="row small" style="gap:4px"><input type="radio" name="vtN" value="${c}" ${c === defN ? 'checked' : ''}> ${c}문제${c === R.words.length ? ' (전체 단어)' : ''}</label>`).join('')}</div>
      <h3>채점 방식</h3>
      <div class="row">
        <label class="row small" style="gap:4px"><input type="radio" name="vtMode" value="0" ${!last.exam ? 'checked' : ''}> 한 문제씩 바로 채점 + 해설</label>
        <label class="row small" style="gap:4px"><input type="radio" name="vtMode" value="1" ${last.exam ? 'checked' : ''}> 시험 모드 (끝까지 풀고 한 번에 채점)</label>
        <select id="vtSec" title="시험 모드 제한 시간" style="width:auto"><option value="0">시간 제한 없음</option>${[5, 8, 12].map(s => `<option value="${s}" ${last.sec === s ? 'selected' : ''}>문제당 ${s}초</option>`).join('')}</select>
      </div>
      <div class="row" style="margin-top:16px">
        <button class="btn primary" id="vtGo">시험 시작 →</button>
        ${rec && rec.wrong && rec.wrong.length ? `<button class="btn" id="vtWrong">❌ 틀린 단어만 다시 (${rec.wrong.length}개)</button>` : ''}
        <span class="spacer"></span>
        ${R.a === R.b ? `<a class="btn ghost" href="#/vocab/day/${R.a}">📖 단어장 보기</a>` : ''}
      </div>
    </div>
    <h2>시험 기록</h2>
    <div class="card">${rec ? `
      <div class="row"><span>최고 점수 <b>${rec.best}점</b></span><span>최근 <b>${rec.last}점</b></span><span class="muted small">응시 ${rec.tries}회</span></div>
      ${rec.wrong && rec.wrong.length ? `<div style="margin-top:8px"><span class="small muted">최근 시험에서 틀린 단어:</span> ${rec.wrong.map(w => { const x = Vocab.get(w); return `<span class="badge" title="${U.esc(x ? x.mean : '')}">${U.esc(w)}${x ? ' · ' + U.esc(x.mean) : ''}</span>`; }).join(' ')}</div>` : '<div class="small" style="margin-top:8px">🎉 최근 시험에서 모두 맞혔어요!</div>'}
      <table style="margin-top:10px"><tr><th>날짜</th><th>점수</th><th>정답</th><th>유형</th></tr>${(rec.log || []).map(l => `<tr><td class="small">${new Date(l.at).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</td><td><b>${l.score}</b></td><td class="small">${l.c} / ${l.n}</td><td class="small muted">${(l.types || []).map(t => (VTest.TYPES[t] || {}).name).join(', ')}</td></tr>`).join('')}</table>`
      : '<p class="muted">아직 응시 기록이 없어요.</p>'}</div>`;
  const read = () => {
    const types = [...document.querySelectorAll('.vtType:checked')].map(x => x.value);
    if (!types.length) { U.toast('문제 유형을 하나 이상 골라 주세요'); return null; }
    const o = { types, exam: document.querySelector('[name=vtMode]:checked').value === '1', sec: +document.getElementById('vtSec').value, n: +document.querySelector('[name=vtN]:checked').value };
    Store.data.settings.vtestOpts = { types: o.types, exam: o.exam, sec: o.sec }; Store.save();
    return o;
  };
  document.getElementById('vtGo').addEventListener('click', () => { const o = read(); if (o) VTest.start(R.key, o); });
  document.getElementById('vtWrong')?.addEventListener('click', () => { const o = read(); if (o) VTest.start(R.key, { ...o, n: rec.wrong.length * o.types.length, only: rec.wrong }); });
});
