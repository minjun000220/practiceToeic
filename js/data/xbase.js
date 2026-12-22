/* 상세 해설 공통 도우미 — x*.js 오버레이 파일이 사용 (EXPL 항목 생성) */
var EXPL = window.EXPL || {};
var XH = window.XH || {
  esc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
  /* 문자열 해설: 해석 / 풀이 / 오답 */
  X: (ko, sol, wr) => `<div class="xp"><p><span class="xl">📖 해석</span> ${ko}</p><p><span class="xl">✅ 풀이</span> ${sol}</p>${wr ? `<p><span class="xl">❌ 오답</span> ${wr}</p>` : ''}</div>`,
  /* 보기별 해설 함수: P(질문 해석, 풀이, '보기1 해석|오답 이유', '보기2 해석', ...) — 보기는 원래(섞기 전) 순서
     Bank가 (질문, 원래 보기, 정답 index)로 호출해 HTML을 만든다 */
  P: (t, s, ...cs) => (q, ch, a) => `<div class="xp">${t ? `<p><span class="xl">📖 해석</span> ${q ? `<i>${XH.esc(q)}</i><br>→ ` : ''}${t}</p>` : ''}<ul class="xc">${ch.map((c, i) => {
      const [ko, why] = String(cs[i] || '').split('|');
      return `<li class="${i === a ? 'ok' : 'no'}">${i === a ? '✅' : '❌'} <b>${XH.esc(c)}</b>${ko ? ` — ${ko}` : ''}${why ? `<br><span class="why">↳ ${why}</span>` : ''}</li>`;
    }).join('')}</ul><p><span class="xl">💡 풀이</span> ${s}</p></div>`,
};
/* 원본 데이터 배열에 직접 덮어쓰기: arr[i][ei] ← list[i] (함수면 (문제, 원래 보기, 정답)으로 호출). 기본 풀(GRAMMAR·P5_EXTRA·PART2 등)용 */
XH.ov = XH.ov || ((arr, list, ci, ai, ei) => (list || []).forEach((f, i) => { const x = arr && arr[i]; if (x && f) x[ei] = typeof f === 'function' ? f(x[0], x[ci], x[ai]) : f; }));
/* 세트형 원본(PART34·PART6·PART7)에 덮어쓰기: list[i] = {ko, q:[...]} → 세트.ko, 문항 해설. 문항이 배열([보기, 정답, 해설])이면 Part 6 형식 */
XH.ovs = XH.ovs || ((arr, list) => (list || []).forEach((e, i) => { const s = arr && arr[i]; if (!s || !e) return; if (e.ko) s.ko = e.ko;
  (e.q || []).forEach((f, k) => { const y = (s.qs || [])[k]; if (!y || !f) return;
    if (Array.isArray(y)) y[2] = typeof f === 'function' ? f('', y[0], y[1]) : f; else y.exp = typeof f === 'function' ? f(y.q, y.c, y.a) : f; }); }));
