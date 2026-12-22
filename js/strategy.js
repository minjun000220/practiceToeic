/* =========================================================
 * strategy.js — 파트별 유형 공략 + 유형별·난이도별 20문제 연습
 * ========================================================= */
const TYPE_N = 20;

Object.assign(Bank, {
  /** 유형 연습 풀: 세트 배열 (세트 안 문제는 해당 유형만) */
  typeSets(part, k, lv) {
    const o = { lv, mock: true };
    const filt = (sets, fn) => sets.map(st => {
      const qs = st.questions.filter(fn);
      if (qs.length && !qs[0].script && st.questions[0].script) qs[0] = { ...qs[0], script: st.questions[0].script };
      return { ...st, questions: qs };
    }).filter(st => st.questions.length);
    switch (part) {
      case 1: return this.pool('p1', { ...o, ptype: k });
      case 2: return this.pool('p2', { ...o, ptype: k });
      case 3: case 4: return filt(this.pool('p34', { ...o, part }), q => q.qt === k);
      case 5: return this.p5Sets(this.pool('p5', { ...o, topic: k }));
      case 6: return filt(this.pool('p6', o), q => q.p6t === k);
      case 7: return filt(this.pool('p7', o), q => q.k === k);
    }
    return [];
  },
  typeCount(part, k, lv) { return this.typeSets(part, k, lv).reduce((n, st) => n + st.questions.length, 0); },
});

const stPart = n => (window.STRATEGY || []).find(p => p.part === n);
const statKey = (part, k) => part === 5 ? 'p5:' + k : part === 7 ? 'p7:' + k : null;

on('/strategy', () => {
  const S = window.STRATEGY || [];
  const tile = P => {
    const total = P.types.reduce((n, t) => n + [1, 2, 3].reduce((m, lv) => m + Math.min(TYPE_N, Bank.typeCount(P.part, t.k, lv)), 0), 0);
    return `<a class="tile" href="#/strategy/${P.part}"><div class="row"><span class="t-icon">${P.icon}</span><span class="badge ${P.sec === 'LC' ? 'blue' : 'green'}">${P.sec}</span></div>
      <div class="t-title">${U.esc(P.name)}</div><div class="t-desc">${P.info.split(' · ')[0]} · 세부 유형 <b>${P.types.length}개</b></div>
      <div class="small muted" style="margin-top:6px">유형별 연습 ${total}문제</div></a>`;
  };
  $app().innerHTML = `
    ${header('📘 파트별 유형 공략', '토익 7개 파트의 <b>세부 유형 · 출제 패턴 · 추천 접근법 · 풀이 순서 · 함정</b>을 정리했어요. 유형마다 <b>기초 · 중급 · 고급 20문제</b>씩 바로 연습할 수 있어요.')}
    <h2>🎧 LC (Listening)</h2><div class="grid grid-2">${S.filter(P => P.sec === 'LC').map(tile).join('')}</div>
    <h2>📖 RC (Reading)</h2><div class="grid grid-2">${S.filter(P => P.sec === 'RC').map(tile).join('')}</div>
    <div class="card small" style="margin-top:16px">📌 <b>추천 공부 순서</b>: 공략 읽기 → 기초 20문제 → 틀린 문제 해설 확인 → 중급 → 고급. 정답률이 70% 이하인 유형은 공략의 <b>함정</b> 부분을 다시 읽어 보세요.</div>`;
});

on('/strategy/:part', partArg => {
  const P = stPart(+partArg);
  if (!P) return go('#/strategy');
  const S = window.STRATEGY || [];
  const typeCard = (t, i) => {
    const cnt = [1, 2, 3].map(lv => Bank.typeCount(P.part, t.k, lv));
    const sk = statKey(P.part, t.k);
    const x = ((window.STRAT_X || {})[P.part] || {})[t.k] || {};
    return `<div class="card st-type" id="t-${i}">
      <div class="row"><span class="st-num">${i + 1}</span><b style="font-size:1.05rem">${U.esc(t.name)}</b><span class="badge">${t.freq}</span><span class="spacer"></span>${sk ? accBadge(statOf(sk)) : ''}</div>
      <p class="small" style="margin:8px 0">${t.what}</p>
      <div class="row lv-btns">${[1, 2, 3].map((lv, j) => cnt[j]
        ? `<a class="btn sm ${j === 0 ? 'primary' : ''}" href="#/do/type/${P.part}~${encodeURIComponent(t.k)}~${lv}">${'⭐'.repeat(lv)} ${LV_NAMES[lv]} ${Math.min(TYPE_N, cnt[j])}문제</a>`
        : `<span class="btn sm" style="opacity:.45;cursor:default">${'⭐'.repeat(lv)} ${LV_NAMES[lv]} 준비 중</span>`).join('')}</div>
      <details class="st-detail"><summary>📌 개념 설명 · 출제 패턴 · 접근법 · 함정 · 예시 해석</summary>
        ${x.c ? `<h4>📘 개념 설명</h4><p>${x.c}</p>` : ''}
        <h4>🔎 출제 패턴</h4><ul>${t.patterns.map(x => `<li>${x}</li>`).join('')}</ul>
        <h4>🧭 추천 접근법</h4><ol>${t.approach.map(x => `<li>${x}</li>`).join('')}</ol>
        <h4>⚠️ 자주 빠지는 함정</h4><ul>${t.traps.map(x => `<li>${x}</li>`).join('')}</ul>
        ${t.ex ? `<h4>✍️ 예시</h4><div class="ex-box">${t.ex}</div>` : ''}
        ${x.ko ? `${t.ex ? '' : '<h4>✍️ 예시</h4>'}<div class="ko-box">🇰🇷 ${x.ko}</div>` : ''}
      </details></div>`;
  };
  $app().innerHTML = `
    ${header(`${P.icon} ${U.esc(P.name)}`, P.info, '<a href="#/strategy">← 파트별 유형 공략</a>')}
    <div class="tabs" style="margin-top:0">${S.map(x => `<a class="tab ${x.part === P.part ? 'active' : ''}" href="#/strategy/${x.part}">Part ${x.part}</a>`).join('')}</div>
    <div class="concept"><h3 style="margin-top:0">🧩 풀이 순서</h3><ol>${P.flow.map(x => `<li>${x}</li>`).join('')}</ol></div>
    <h2>세부 유형 (${P.types.length}) <span class="small muted">— 유형마다 난이도별 ${TYPE_N}문제</span></h2>
    <div class="st-index">${P.types.map((t, i) => `<a href="javascript:void(0)" data-jump="${i}">${i + 1}. ${U.esc(t.name)}</a>`).join('')}</div>
    ${P.types.map(typeCard).join('')}
    ${P.extra ? `<div class="concept">${P.extra}</div>` : ''}`;
  $app().querySelectorAll('[data-jump]').forEach(a => a.addEventListener('click', () => {
    const el = document.getElementById('t-' + a.dataset.jump); el.querySelector('details').open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
});

/** #/do/type/<part>~<k>~<lv> */
function doTypePractice(arg) {
  const [p, k, l] = arg.split('~'), part = +p, lv = +l;
  const P = stPart(part), t = P && P.types.find(x => x.k === k);
  if (!t) return go('#/strategy');
  const sets = U.shuffle(Bank.typeSets(part, k, lv).slice()), pick = [];
  let n = 0;
  for (const st of sets) { if (n >= TYPE_N) break; const qs = st.questions.slice(0, TYPE_N - n); pick.push({ ...st, questions: qs }); n += qs.length; }
  if (!pick.length) { $app().innerHTML = `<div class="empty">이 난이도에는 아직 문제가 없어요.<br><br><a class="btn" href="#/strategy/${part}">돌아가기</a></div>`; return; }
  Quiz.start({ title: `Part ${part} · ${t.name} · ${LV_NAMES[lv]} ${n}문제`, sets: pick, backHref: `#/strategy/${part}` });
}
