/* =========================================================
 * 문법 심화 정리 (2) — 접속사·명사절·비교·가정법·부사·전치사·상관접속사·한정사
 * ========================================================= */
var GRAMMAR_MORE = window.GRAMMAR_MORE || {};
Object.assign(GRAMMAR_MORE, {
conj: { html: `
<details open><summary>① 접속사 · 전치사 · 접속부사 3분류 (★)</summary>
<table><tr><th>의미</th><th>접속사 (+ 주어 + 동사)</th><th>전치사 (+ 명사/-ing)</th><th>접속부사 (. / ; 뒤)</th></tr>
<tr><td>양보</td><td>although, though, even though, even if, while, whereas</td><td>despite, in spite of, notwithstanding</td><td>however, nevertheless, nonetheless</td></tr>
<tr><td>이유</td><td>because, since, as, now that</td><td>because of, due to, owing to, on account of, thanks to</td><td>therefore, thus, consequently, as a result, hence</td></tr>
<tr><td>시간</td><td>when, while, before, after, until, once, as soon as, by the time</td><td>during, before, after, until, following, prior to, upon</td><td>meanwhile, afterward, subsequently</td></tr>
<tr><td>조건</td><td>if, unless, provided (that), providing, as long as, in case, only if</td><td>in case of, in the event of, without, barring</td><td>otherwise</td></tr>
<tr><td>목적</td><td>so that, in order that</td><td>for, in order to(+동사원형)</td><td>—</td></tr>
<tr><td>추가</td><td>—</td><td>in addition to, besides, along with</td><td>in addition, moreover, furthermore, also</td></tr></table>
<div class="tip">💡 먼저 빈칸 뒤가 <b>절(주어+동사)</b>인지 <b>명사(구)</b>인지 → 품사 그룹 결정 → 그 다음 의미로 선택</div></details>
<details><summary>② 헷갈리는 짝</summary>
<ul><li><b>while</b>: ~하는 동안(시간) / 반면에(대조) — 둘 다 접속사. while -ing 분사구문도 가능</li>
<li><b>since</b>: ~이후로(시간, 현재완료와) / ~때문에(이유)</li>
<li><b>until</b>(계속) vs <b>by</b>(완료 기한): stay <b>until</b> 5 / submit <b>by</b> 5</li>
<li><b>as</b>: ~때문에 / ~할 때 / ~처럼 / ~로서(전치사)</li>
<li><b>unless</b> = if ~ not (부정어와 중복 ✗)</li>
<li><b>once</b>: 일단 ~하면 (접속사) — Once the form <b>is</b> signed, ...</li>
<li><b>so that</b> + 주어 + can/will (목적) vs <b>so</b> 형용사 <b>that</b> (결과)</li></ul></details>`,
  cards: [
    ['despite / although 차이', 'despite + 명사 / although + 절'],
    ['due to / because 차이', 'due to + 명사 / because + 절'],
    ['until vs by', '계속(~까지 쭉) / 완료 기한(~까지 끝내기)'],
    ['unless 의미', 'if ~ not (~하지 않으면)'],
    ['접속부사 however의 위치', '문장 앞(콤마) 또는 ; 뒤 — 두 절을 직접 연결 불가'],
  ] },

nounclause: { html: `
<details open><summary>① 명사절 접속사 비교</summary>
<table><tr><th>접속사</th><th>뒤 구조</th><th>의미 · 특징</th></tr>
<tr><td>that</td><td>완전</td><td>~라는 것 / 전치사 뒤 불가 (in that 예외: ~라는 점에서)</td></tr>
<tr><td>whether / if</td><td>완전</td><td>~인지 아닌지 / if는 주어 자리·전치사 뒤 불가, whether <b>or not</b> / whether <b>to do</b> 가능</td></tr>
<tr><td>what</td><td>불완전</td><td>~하는 것 (선행사 포함)</td></tr>
<tr><td>who / which / whom</td><td>불완전</td><td>누가 / 어느 것이</td></tr>
<tr><td>when / where / why / how</td><td>완전</td><td>언제 / 어디서 / 왜 / 어떻게</td></tr>
<tr><td>의문사 + to do</td><td>—</td><td>how to apply, where to go, what to bring</td></tr></table></details>
<details><summary>② that vs what (최빈출)</summary>
<ul><li>뒤 문장이 완전 → <b>that</b>: We believe <b>that</b> the plan will work.</li>
<li>뒤 문장에 주어·목적어가 빠짐 → <b>what</b>: <b>What</b> we need is more time. (need의 목적어 없음)</li>
<li>명사절은 주어 자리에서 <b>단수</b> 취급: <b>Whether</b> the event will be held <b>depends</b> on the weather.</li></ul></details>
<details><summary>③ that절을 쓰는 형용사·명사 / 간접의문문 어순</summary>
<ul><li>be aware/confident/sure/certain/convinced <b>that</b> ~</li>
<li>동격 that: the <b>fact/news/idea/belief/assurance</b> that + 완전한 절</li>
<li>간접의문문 어순 = <b>의문사 + 주어 + 동사</b>: Please tell me where <b>the office is</b>. (where is the office ✗)</li></ul>
<div class="ex-box">The manager has not decided ------- the conference will be held online. → 완전한 문장 + 결정 안 함(~인지) → <b>whether</b></div></details>`,
  cards: [
    ['that vs what', '뒤 완전 → that / 뒤 불완전 → what'],
    ['whether vs if 차이', 'if는 주어 자리·전치사 뒤 불가, whether to do 가능'],
    ['간접의문문 어순', '의문사 + 주어 + 동사'],
    ['명사절 주어의 동사 수', '단수'],
    ['동격 that을 취하는 명사', 'fact, news, idea, belief, assurance, evidence'],
  ] },

compare: { html: `
<details open><summary>① 비교 구문 공식</summary>
<table><tr><th>구문</th><th>형태</th><th>예</th></tr>
<tr><td>원급</td><td>as + 원급 + as</td><td>as <b>efficient</b> as / as <b>many</b> customers as</td></tr>
<tr><td>비교급</td><td>-er / more ~ + than</td><td>faster <b>than</b>, more reliable <b>than</b></td></tr>
<tr><td>최상급</td><td>the -est / the most ~ + of/in/범위</td><td>the most popular <b>in the region</b>, <b>of all</b> the candidates</td></tr>
<tr><td>최상급 대용</td><td>비교급 + than any other + 단수명사</td><td>faster than any other <b>model</b></td></tr>
<tr><td>the 비교급, the 비교급</td><td>~할수록 더 ~하다</td><td><b>The sooner</b> you apply, <b>the better</b>.</td></tr></table></details>
<details><summary>② 비교급 강조 · 최상급 강조</summary>
<ul><li>비교급 강조: <b>much, even, still, far, a lot, significantly, considerably</b> + 비교급 (very ✗)</li>
<li>최상급 강조: <b>by far</b> the best, the <b>very</b> best, <b>easily</b> the largest</li>
<li>배수 비교: <b>twice as</b> large <b>as</b> / <b>three times</b> more than</li>
<li>최상급 + <b>ever</b>(현재완료와): the best results we have <b>ever</b> achieved</li></ul></details>
<details><summary>③ 단서별 판단 · 함정</summary>
<ul><li>빈칸 뒤 <b>than</b> → 비교급 / 앞에 <b>as</b> 뒤에 as → 원급 / 앞에 <b>the</b> + 범위(in/of/ever) → 최상급</li>
<li>라틴어 비교: superior/inferior/prior/senior/junior <b>to</b> (than ✗)</li>
<li>비교 대상 일치: The cost of A is higher than <b>that</b> of B</li>
<li>less + 원급 + than (덜 ~한), the least + 원급</li>
<li>2음절 이상은 more/most (more <b>effective</b>, effectiver ✗)</li></ul></details>`,
  cards: [
    ['비교급 강조 부사', 'much, even, still, far, a lot, significantly (very ✗)'],
    ['비교급 + than any other + ___', '단수명사'],
    ['superior / prior 뒤', 'to (than ✗)'],
    ['the 비교급, the 비교급', '~할수록 더 ~하다'],
    ['최상급 강조', 'by far, the very, easily'],
  ] },

subjunctive: { html: `
<details open><summary>① 가정법 4가지 공식</summary>
<table><tr><th>종류</th><th>if절</th><th>주절</th></tr>
<tr><td>가정법 과거 (현재 반대)</td><td>If + 주어 + 과거동사 (be → were)</td><td>would/could/might + 동사원형</td></tr>
<tr><td>가정법 과거완료 (과거 반대)</td><td>If + 주어 + had p.p.</td><td>would/could/might + have p.p.</td></tr>
<tr><td>가정법 미래 (가능성 낮음)</td><td>If + 주어 + should + 동사원형</td><td>will/would/명령문</td></tr>
<tr><td>혼합 가정법</td><td>If + had p.p. (과거)</td><td>would + 동사원형 (+ now)</td></tr></table></details>
<details><summary>② if 생략 도치 (★토익 빈출)</summary>
<ul><li><b>Should</b> you have any questions, please contact us. (= If you should have)</li>
<li><b>Had</b> we known earlier, we would have changed the date. (= If we had known)</li>
<li><b>Were</b> I in your position, I would accept. (= If I were)</li></ul>
<div class="tip">💡 문장 맨 앞 빈칸 + 뒤에 주어 + 동사원형 → <b>Should</b>! 뒤에 주어 + p.p. → <b>Had</b>!</div></details>
<details><summary>③ 당위의 가정법 (요구·제안·필요)</summary>
<ul><li>동사: suggest, recommend, request, require, ask, demand, insist, propose, advise + that + 주어 + <b>(should) 동사원형</b></li>
<li>형용사: important, essential, necessary, vital, imperative, crucial + that + 주어 + <b>동사원형</b></li>
<li>명사: request, recommendation, requirement, suggestion + that + <b>동사원형</b></li>
<li>예: It is essential that every employee <b>attend</b> the session. (attends ✗)</li>
<li>기타: without/but for (~이 없다면), as if + 가정법, I wish + 가정법, It's time + 주어 + 과거동사</li></ul></details>`,
  cards: [
    ['___ you have any questions, please call. (맨 앞)', 'Should (if 생략 도치)'],
    ['___ we known, we would have ... (맨 앞)', 'Had'],
    ['가정법 과거완료 주절', 'would/could + have p.p.'],
    ['It is essential that he ___ (attend)', 'attend (동사원형)'],
    ['recommend/require/insist that + 주어 + ___', '(should) 동사원형'],
  ] },

adverb: { html: `
<details open><summary>① 의미별 빈출 부사</summary>
<table><tr><th>시간·빈도</th><td>recently, currently, previously, formerly, shortly, soon, promptly, immediately, regularly, frequently, occasionally, rarely, seldom, periodically</td></tr>
<tr><th>정도·강조</th><td>highly(매우; highly recommended), extremely, considerably, significantly, substantially, slightly, nearly, almost, approximately, roughly, fully, entirely</td></tr>
<tr><th>태도·방법</th><td>carefully, thoroughly, closely(면밀히), efficiently, accurately, successfully, effectively, directly, separately, individually, jointly</td></tr>
<tr><th>연결·문장 수식</th><td>however, therefore, consequently, otherwise, instead, meanwhile, additionally, unfortunately, fortunately, accordingly</td></tr></table></details>
<details><summary>② 혼동 부사 짝 (의미 함정)</summary>
<table><tr><td>hard 열심히 / <b>hardly</b> 거의 ~않다</td><td>late 늦게 / <b>lately</b> 최근에</td></tr>
<tr><td>high 높이 / <b>highly</b> 매우</td><td>near 가까이 / <b>nearly</b> 거의</td></tr>
<tr><td>close 가까이 / <b>closely</b> 면밀히</td><td>most 가장 / <b>mostly</b> 대부분</td></tr>
<tr><td>short 짧게 / <b>shortly</b> 곧</td><td>free 무료로 / <b>freely</b> 자유롭게</td></tr></table></details>
<details><summary>③ 위치 · 짝 표현</summary>
<ul><li><b>already</b>(긍정·현재완료) / <b>yet</b>(부정·의문, not ~ yet) / <b>still</b>(여전히, 부정문에서는 부정어 앞: still haven't)</li>
<li><b>ever</b>(의문·최상급) / <b>never</b> / <b>even</b>(~조차, 비교급 강조)</li>
<li><b>so</b> + 형/부 + that / <b>such</b> (a) + 형 + 명사 + that / <b>too</b> ~ to / 형 + <b>enough</b> to</li>
<li><b>only</b> + 부사구 문두 → 도치: Only after the review <b>will we</b> decide.</li>
<li><b>Seldom/Rarely/Never/Hardly</b> 문두 → 도치: Rarely <b>does</b> the system fail.</li>
<li><b>well</b>(부사: 잘) vs <b>good</b>(형용사) / <b>well</b> in advance (훨씬 이전에)</li></ul></details>`,
  cards: [
    ['hardly / lately / nearly 의미', '거의 ~않다 / 최근에 / 거의'],
    ['highly recommended의 highly', '매우 (높이 ✗)'],
    ['not ~ yet / still haven\'t', '아직 ~않다 (yet은 부정문 끝, still은 부정어 앞)'],
    ['such vs so 구조', 'such (a) + 형 + 명사 / so + 형·부'],
    ['Rarely/Only after 문두', '주어-동사 도치'],
  ] },

prep: { html: `
<details open><summary>① 시간 전치사 세부</summary>
<table><tr><td><b>at</b> 시각 (at 3 P.M., at noon)</td><td><b>on</b> 날짜·요일 (on May 5, on Monday)</td><td><b>in</b> 월·연도·계절 (in June, in 2025)</td></tr>
<tr><td><b>for</b> + 숫자 기간 (for two weeks)</td><td><b>during</b> + 행사·기간명사 (during the meeting)</td><td><b>within</b> ~이내에 (within 24 hours)</td></tr>
<tr><td><b>by</b> 완료 기한</td><td><b>until</b> 계속</td><td><b>since</b> ~이래로 (현재완료)</td></tr>
<tr><td><b>prior to</b> = before</td><td><b>following</b> = after</td><td><b>upon</b> + 명사/-ing ~하자마자</td></tr>
<tr><td><b>throughout</b> ~내내</td><td><b>as of / effective</b> + 날짜 ~부터 (시행)</td><td><b>over</b> the past 5 years</td></tr></table></details>
<details><summary>② 장소 · 기타 의미 전치사</summary>
<ul><li>장소: at(지점), in(공간), on(표면·층·거리), along(~을 따라), across(~을 가로질러/전역에), throughout(곳곳에), among(셋 이상 사이), between(둘 사이), next to, opposite, near, within walking distance of</li>
<li>기타: <b>regarding / concerning / as to / with regard to</b> (~에 관해), <b>according to</b>(~에 따르면), <b>instead of</b>, <b>except (for)</b>, <b>including</b>, <b>excluding</b>, <b>beyond</b>(~을 넘어서; beyond repair), <b>in accordance with</b>(~에 따라), <b>on behalf of</b>(~을 대표해), <b>in charge of</b>(~을 책임지는)</li>
<li>수단: <b>by</b> mail/car/check, <b>via</b> e-mail, <b>through</b> the Web site</li></ul></details>
<details><summary>③ 동사·명사·형용사 + 전치사 짝</summary>
<table><tr><td>comply <b>with</b></td><td>respond <b>to</b></td><td>apply <b>for</b>(지원) / <b>to</b>(적용)</td><td>depend <b>on</b></td></tr>
<tr><td>participate <b>in</b></td><td>consist <b>of</b></td><td>refer <b>to</b></td><td>account <b>for</b></td></tr>
<tr><td>access <b>to</b></td><td>demand <b>for</b></td><td>increase <b>in</b></td><td>solution <b>to</b></td></tr>
<tr><td>eligible <b>for</b></td><td>responsible <b>for</b></td><td>familiar <b>with</b></td><td>subject <b>to</b>(~될 수 있는)</td></tr></table>
<div class="tip">💡 access(명사)·approach·discuss·reach·contact는 <b>타동사</b>로 전치사 없이 목적어: discuss the issue (discuss about ✗), contact us (contact to ✗)</div></details>`,
  cards: [
    ['for vs during', 'for + 숫자 기간 / during + 기간명사·행사'],
    ['prior to / following / upon', '~전에 / ~후에 / ~하자마자'],
    ['as of / effective + 날짜', '~부터 (시행)'],
    ['subject to', '~될 수 있는, ~을 조건으로'],
    ['전치사 없이 목적어를 취하는 동사', 'discuss, contact, reach, approach, attend, enter'],
  ] },

coord: { html: `
<details open><summary>① 상관접속사 짝 (짝 맞추기 문제)</summary>
<table><tr><td><b>both</b> A <b>and</b> B</td><td>A와 B 둘 다 (복수 동사)</td></tr>
<tr><td><b>either</b> A <b>or</b> B</td><td>A 또는 B (B에 수 일치)</td></tr>
<tr><td><b>neither</b> A <b>nor</b> B</td><td>A도 B도 아닌 (B에 수 일치)</td></tr>
<tr><td><b>not only</b> A <b>but (also)</b> B = B as well as A</td><td>A뿐 아니라 B도 (B에 수 일치)</td></tr>
<tr><td><b>not</b> A <b>but</b> B</td><td>A가 아니라 B</td></tr>
<tr><td><b>whether</b> A <b>or</b> B</td><td>A이든 B이든</td></tr>
<tr><td><b>between</b> A <b>and</b> B / <b>from</b> A <b>to</b> B</td><td>(전치사 짝)</td></tr></table>
<div class="tip">💡 보기 중 짝이 문장 안에 이미 있으면 바로 답: neither ~ ------- → <b>nor</b> / ------- A and B → <b>both</b></div></details>
<details><summary>② 병렬 구조</summary>
<ul><li>and / or / but 앞뒤는 <b>같은 형태</b>: to design, (to) produce, and (to) <b>market</b> / quickly and <b>accurately</b> / reviewing and <b>approving</b></li>
<li>비교 대상도 병렬: Taking the train is faster than <b>driving</b>.</li>
<li>Not only 문두 → 도치: <b>Not only did</b> sales increase, but costs also fell.</li></ul></details>
<details><summary>③ 등위접속사 so / yet / for</summary>
<ul><li><b>so</b>(그래서), <b>yet</b>(그러나), <b>for</b>(왜냐하면) — 절과 절 연결, 문두 불가 (for, so는 콤마 뒤)</li>
<li><b>nor</b> 단독 사용 시 도치: He didn't call, <b>nor did</b> he e-mail.</li></ul></details>`,
  cards: [
    ['neither A nor B / either A or B 수 일치', 'B에 일치'],
    ['not only A but also B = ', 'B as well as A'],
    ['and 뒤 병렬 (to design, produce, and ___)', '같은 형태: market (동사원형)'],
    ['Not only 문두', '도치: Not only did sales increase ...'],
    ['whether A or B', 'A이든 B이든'],
  ] },

det: { html: `
<details open><summary>① 수량 형용사 + 명사 종류</summary>
<table><tr><th>가산 단수</th><td>each, every, another, either, neither, a single</td></tr>
<tr><th>가산 복수</th><td>many, (a) few, several, a number of, various, numerous, both, a variety of, a range of, other</td></tr>
<tr><th>불가산</th><td>much, (a) little, a great deal of, an amount of</td></tr>
<tr><th>둘 다</th><td>all, most, some, any, no, a lot of, lots of, plenty of, more, the other</td></tr></table>
<div class="tip">💡 few/little = 거의 없는(부정) / a few / a little = 약간 있는(긍정) / quite a few = 꽤 많은</div></details>
<details><summary>② 토익 빈출 불가산명사 (복수형·a 불가)</summary>
<p>information, equipment, furniture, merchandise, baggage/luggage, advice, feedback, research, machinery, stationery, clothing, mail, access, approval, permission, knowledge, software, transportation, staff(집합), money, evidence, news, progress, assistance</p>
<p>✗ an equipment / informations / furnitures → ✓ a piece of equipment / some information</p></details>
<details><summary>③ another / other / the other · each / every</summary>
<ul><li><b>another</b> + 단수 (또 하나), another + 숫자 + 복수 (another three days)</li>
<li><b>other</b> + 복수/불가산, <b>the other</b> + 단수(둘 중 나머지)/복수(나머지 전부)</li>
<li><b>each</b> = 대명사·형용사 둘 다 (each of the + 복수), <b>every</b> = 형용사만 (every of ✗), every + 숫자 + 복수 (every two weeks = 2주마다)</li>
<li><b>all</b> + 복수/불가산 / <b>whole</b> + 단수 (the whole team)</li>
<li><b>almost</b> + all/every (almost all employees; almost employees ✗) / <b>most</b> + 명사 = most of the + 명사</li></ul></details>`,
  cards: [
    ['each/every 뒤 명사', '가산 단수 (every two weeks 예외: 숫자+복수)'],
    ['a few vs few', '약간 있는 / 거의 없는'],
    ['equipment, information, furniture, merchandise', '불가산 (a·복수형 ✗)'],
    ['almost ___ employees', 'almost all (almost employees ✗)'],
    ['another + 숫자 + 복수명사', 'another three days (또 3일)'],
  ] },
});
