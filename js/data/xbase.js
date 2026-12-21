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
