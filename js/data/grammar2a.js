/* =========================================================
 * 문법 심화 정리 (1) — 품사·수일치·시제·태·준동사·분사·대명사·관계사
 * GRAMMAR_MORE[id] = { html: 심화 정리, cards: 추가 암기카드 }
 * 문법 개념 페이지의 기본 정리 아래에 "📚 심화 정리"로 표시됩니다.
 * ========================================================= */
var GRAMMAR_MORE = window.GRAMMAR_MORE || {};
Object.assign(GRAMMAR_MORE, {
pos: { html: `
<details open><summary>① 자리별 세부 규칙 · 예외</summary>
<h3>명사 자리 — 놓치기 쉬운 위치</h3>
<ul>
<li><b>타동사 바로 뒤</b> 목적어: submit an <b>application</b> / require <b>approval</b></li>
<li><b>to부정사·동명사의 목적어</b>: to finalize the <b>agreement</b>, after reviewing the <b>proposal</b></li>
<li><b>복합명사</b>(명사+명사): <b>safety</b> regulations, <b>customer</b> satisfaction, <b>job</b> openings, <b>sales</b> figures — 앞 명사가 형용사 역할을 해도 형용사형을 쓰지 않는다 (safe regulations ✗)</li>
<li><b>가산 단수명사</b>는 관사 없이 못 쓴다 → 빈칸 앞에 a/the가 없으면 <b>복수형 또는 불가산</b> 명사: We need <b>approval</b> / <b>supplies</b> (supply ✗)</li>
<li>사람명사 vs 사물명사: an <b>applicant</b>(지원자) / an <b>application</b>(지원서) — 의미로 구별, 관사 a가 있으면 가산명사</li>
</ul>
<h3>형용사 자리 — 함정 위치</h3>
<ul>
<li><b>2형식 감각·상태동사</b> 뒤: look, sound, seem, appear, remain, stay, become, prove + <b>형용사</b> (부사 ✗) → The plan <b>proved</b> <b>successful</b>.</li>
<li><b>5형식</b>: make/keep/find/consider/deem + 목적어 + <b>형용사</b> → keep the files <b>confidential</b></li>
<li><b>-thing/-one/-body 뒤</b>(후치 수식): something <b>unusual</b>, anyone <b>interested</b></li>
<li>수량 표현 뒤: a <b>wide</b> range of, a <b>significant</b> number of</li>
</ul>
<h3>부사 자리 — 세부</h3>
<ul>
<li><b>조동사와 본동사 사이</b>: will <b>soon</b> announce, can <b>easily</b> access</li>
<li><b>have와 p.p. 사이</b>: has <b>recently</b> expanded</li>
<li><b>to와 동사원형 사이</b>(분리부정사): to <b>fully</b> understand</li>
<li><b>수사 앞</b>: <b>approximately</b> 50 people, <b>nearly</b> half, <b>almost</b> all</li>
<li><b>전치사구 앞</b>: <b>shortly</b> after the meeting, <b>directly</b> behind the building</li>
</ul></details>
<details><summary>② 토익 함정 패턴 (이렇게 틀린다)</summary>
<table><tr><th>함정</th><th>예시</th><th>포인트</th></tr>
<tr><td>-ly 형용사</td><td>a <b>timely</b> response / a <b>costly</b> mistake</td><td>-ly지만 형용사 → 명사 앞 OK</td></tr>
<tr><td>형태가 같은 형·부</td><td>hard, late, fast, early, daily, monthly</td><td>hardly(거의 ~않다), lately(최근에)는 의미가 다름</td></tr>
<tr><td>분사형 형용사 vs 동사</td><td>an <b>experienced</b> technician / the <b>proposed</b> plan</td><td>명사 앞 빈칸에 -ed/-ing 형용사 정답 빈출</td></tr>
<tr><td>의미가 다른 두 형용사</td><td>considerable(상당한) / considerate(사려 깊은)<br>reliable(믿을 만한) / reliant(의존하는)<br>economic(경제의) / economical(절약되는)<br>responsible(책임 있는) / responsive(반응하는)<br>sensible(분별 있는) / sensitive(민감한)<br>comprehensive(포괄적인) / comprehensible(이해할 수 있는)</td><td>품사가 같으면 <b>의미</b>로 결정</td></tr>
<tr><td>명사 두 개</td><td>advertising(광고업) / advertisement(광고물)<br>accounting(회계) / accountant(회계사)</td><td>-ing 명사도 존재 → 사람/사물/분야 구별</td></tr>
</table></details>
<details><summary>③ 실전 풀이 순서</summary>
<ol>
<li>보기 4개가 <b>같은 어근 + 다른 품사</b>인지 확인 (예: rely / reliable / reliably / reliance) → 품사 문제 확정</li>
<li>빈칸 <b>바로 앞·뒤 한 단어</b>만 본다: 관사/전치사 뒤 → 명사, 명사 앞 → 형용사, 완전한 문장 → 부사</li>
<li>명사 자리라면 <b>관사·수</b> 확인 (a + 단수 / 관사 없음 → 복수·불가산), 사람 vs 사물 의미 확인</li>
<li>보기 중 같은 품사가 2개 이상이면 그때 해석</li>
</ol>
<div class="ex-box">The new software allows employees to work more ------- . (A) efficiency (B) efficient (C) efficiently (D) efficiencies<br>→ work(자동사) 뒤, more 수식 대상 = 동사 → 부사 <b>(C)</b></div></details>`,
  cards: [
    ['감각·상태동사(look, seem, remain, prove) 뒤', '형용사 보어 (부사 ✗)'],
    ['관사 없는 빈칸 + 가산명사', '복수형 또는 불가산명사'],
    ['수사(50, half) 앞 빈칸', '부사 (approximately, nearly, almost)'],
    ['considerable vs considerate', '상당한 / 사려 깊은'],
    ['economic vs economical', '경제의 / 절약되는(경제적인)'],
  ] },

agree: { html: `
<details open><summary>① 수 일치 세부 규칙</summary>
<table><tr><th>주어</th><th>동사</th><th>예</th></tr>
<tr><td>each / every / either / neither + 단수명사</td><td>단수</td><td>Every employee <b>has</b> a locker.</td></tr>
<tr><td>one of + 복수명사</td><td>단수</td><td>One of the printers <b>is</b> broken.</td></tr>
<tr><td>a number of + 복수</td><td>복수</td><td>A number of clients <b>have</b> complained.</td></tr>
<tr><td>the number of + 복수</td><td>단수</td><td>The number of visitors <b>has</b> increased.</td></tr>
<tr><td>all / most / some / half / the rest + <b>of</b> + 명사</td><td>of 뒤 명사에 일치</td><td>Most of the <b>money is</b> / Most of the <b>items are</b></td></tr>
<tr><td>both A and B</td><td>복수</td><td>Both the manager and the assistant <b>are</b> ...</td></tr>
<tr><td>either A or B / neither A nor B / not only A but also B</td><td><b>B</b>에 일치</td><td>Neither the director nor the <b>staff members are</b> ...</td></tr>
<tr><td>A as well as B / A along with B</td><td><b>A</b>에 일치</td><td>The <b>manager</b>, as well as his assistants, <b>is</b> ...</td></tr>
<tr><td>동명사·to부정사·명사절 주어</td><td>단수</td><td>What we need <b>is</b> more time.</td></tr>
<tr><td>금액·거리·기간 (한 덩어리)</td><td>단수</td><td>Ten dollars <b>is</b> the fee.</td></tr>
<tr><td>회사·기관명 (-s로 끝나도)</td><td>단수</td><td>Benson Industries <b>is</b> hiring.</td></tr>
</table></details>
<details><summary>② 관계절·도치 속 수 일치</summary>
<ul>
<li>주격 관계대명사 뒤 동사는 <b>선행사</b>에 일치: the <b>reports</b> that <b>were</b> submitted / an <b>employee</b> who <b>works</b> ...</li>
<li>There is/are + <b>뒤의 명사</b>에 일치: There <b>are</b> several options.</li>
<li>도치 문장: Attached <b>is</b> the <b>invoice</b>. / Enclosed <b>are</b> the <b>forms</b>. → 동사 뒤 주어를 찾아 일치</li>
</ul></details>
<details><summary>③ 동사 자리 판별 함정</summary>
<ul>
<li>문장에 이미 동사가 있으면 빈칸은 <b>준동사</b>(to부정사·분사·동명사) — 접속사·관계사가 없는데 동사가 두 개 ✗</li>
<li>동사 자리 빈칸 보기에 to do / doing / done이 섞여 있으면 → 시제·수·태가 맞는 <b>정동사</b>만 남긴다</li>
<li>명령문은 주어 없이 동사원형: <b>Please</b> <b>submit</b> / <b>Kindly</b> <b>return</b></li>
</ul>
<div class="tip">💡 풀이 순서: ① 동사 자리인가? ② 주어 찾기(수식어 괄호) ③ 단·복수 ④ 시제 ⑤ 능동·수동 — 보기를 하나씩 지워 나간다.</div></details>`,
  cards: [
    ['either A or B / neither A nor B 동사 일치', 'B에 일치'],
    ['A as well as B 동사 일치', 'A에 일치'],
    ['most/some/half of + 명사', 'of 뒤 명사에 수 일치'],
    ['Attached ___ the invoice.', 'is (도치, 뒤 주어 invoice 단수)'],
    ['회사명(Benson Industries)·금액(ten dollars) 주어', '단수 동사'],
  ] },

tense: { html: `
<details open><summary>① 시제별 단서 총정리</summary>
<table><tr><th>시제</th><th>단서 표현</th></tr>
<tr><td>현재</td><td>usually, often, always, every day/week, each month, generally, regularly</td></tr>
<tr><td>과거</td><td>yesterday, last week/month, ago, in 2019, recently(과거·현재완료 둘 다), previously</td></tr>
<tr><td>미래</td><td>tomorrow, next week, soon, upcoming, by the end of this month(미래 의미), as of next Monday</td></tr>
<tr><td>현재완료</td><td>since + 과거시점, for + 기간, so far, over the past/last + 기간, already, yet, just, recently, lately</td></tr>
<tr><td>과거완료</td><td>by the time + 과거, before + 과거 (과거보다 더 이전)</td></tr>
<tr><td>미래완료</td><td>by the time + 현재, by + 미래시점, by next year</td></tr>
<tr><td>현재진행</td><td>currently, now, at the moment, at present</td></tr>
</table></details>
<details><summary>② 시간·조건 부사절 = 현재가 미래 대신</summary>
<ul>
<li>when, before, after, until, as soon as, once, if, unless, provided that 이 이끄는 <b>부사절</b> 안에서는 미래 대신 <b>현재(완료)</b>: As soon as the shipment <b>arrives</b>, we will notify you.</li>
<li>단, <b>명사절</b>(know when / ask if)에서는 미래 그대로: I don't know when he <b>will arrive</b>.</li>
</ul></details>
<details><summary>③ 혼동 포인트</summary>
<ul>
<li><b>since</b> 뒤 과거시점 → 주절 현재완료 / <b>for</b> + 기간 → 현재완료·과거 모두 가능(문맥)</li>
<li><b>ago</b>는 항상 과거 (현재완료 ✗) — has opened two years ago ✗</li>
<li><b>by + 시점</b>은 완료 시제 신호 (by the time ~, by next Friday)</li>
<li>제안·요구 동사 that절 → 시제 무관하게 <b>동사원형</b> (recommend that he <b>attend</b>)</li>
<li>시제 일치: 주절이 과거면 that절도 과거/과거완료 (said that the meeting <b>had been</b> postponed)</li>
</ul>
<div class="ex-box">By the time the new manager arrives next month, the renovation ------- . → by the time + 현재(미래 의미) → 미래완료 <b>will have been completed</b></div></details>`,
  cards: [
    ['since + 과거시점 / over the past 3 years', '현재완료'],
    ['by the time + 현재시제(미래 의미)', '주절 미래완료'],
    ['by the time + 과거시제', '주절 과거완료'],
    ['when/as soon as/if 부사절 속 미래', '현재시제로 대신'],
    ['ago와 함께 못 쓰는 시제', '현재완료'],
  ] },

voice: { html: `
<details open><summary>① 능동 vs 수동 판별 3단계</summary>
<ol><li>빈칸 뒤에 <b>목적어(명사)</b>가 있는가? 있으면 능동, 없으면 수동 후보</li>
<li>그 동사가 <b>타동사</b>인가? 자동사(occur, arise, happen, remain, rise, take place, expire)는 수동 불가</li>
<li>주어가 그 동작을 <b>하는</b> 쪽인가, <b>받는</b> 쪽인가? (The report was <b>submitted</b>)</li></ol>
<div class="tip">💡 4형식(give, send, offer, grant, award)과 5형식(consider, elect, name, appoint)은 수동태 뒤에도 명사가 남는다: He was <b>awarded</b> a prize. / She was <b>appointed</b> director.</div></details>
<details><summary>② 수동태 + 전치사 빈출 표현</summary>
<table><tr><td>be satisfied <b>with</b></td><td>be interested <b>in</b></td><td>be involved <b>in</b></td></tr>
<tr><td>be engaged <b>in</b></td><td>be located <b>in/at</b></td><td>be based <b>on/in</b></td></tr>
<tr><td>be committed <b>to</b></td><td>be dedicated <b>to</b></td><td>be devoted <b>to</b></td></tr>
<tr><td>be exposed <b>to</b></td><td>be entitled <b>to</b></td><td>be accustomed <b>to</b></td></tr>
<tr><td>be equipped <b>with</b></td><td>be associated <b>with</b></td><td>be faced <b>with</b></td></tr>
<tr><td>be known <b>for</b>(이유) / <b>as</b>(자격) / <b>to</b>(대상)</td><td>be concerned <b>about</b>(걱정) / <b>with</b>(관련)</td><td>be composed <b>of</b></td></tr>
</table></details>
<details><summary>③ 시제 + 수동 결합형</summary>
<table><tr><th>시제</th><th>수동형</th></tr>
<tr><td>현재진행</td><td>is being reviewed</td></tr><tr><td>현재완료</td><td>has been approved</td></tr>
<tr><td>미래</td><td>will be delivered</td></tr><tr><td>조동사</td><td>must be submitted / should be signed</td></tr>
<tr><td>to부정사</td><td>to be completed</td></tr><tr><td>동명사</td><td>being promoted</td></tr></table>
<div class="ex-box">All requests must ------- by Friday. (A) submit (B) be submitted (C) submitting (D) have submitted → 뒤 목적어 없음 + 요청은 제출되는 대상 → <b>(B)</b></div></details>`,
  cards: [
    ['수동태가 불가능한 동사', 'occur, happen, arise, rise, remain, take place, expire, consist of'],
    ['수동태 뒤에 명사가 남는 경우', '4형식(award, grant, offer)·5형식(appoint, name, elect, consider)'],
    ['be entitled ___ / be equipped ___', 'to / with'],
    ['be known for / as / to', '이유 / 자격 / 대상'],
    ['현재진행 수동 / 현재완료 수동', 'is being p.p. / has been p.p.'],
  ] },

verbal: { html: `
<details open><summary>① 목적어 형태별 동사 총정리</summary>
<table><tr><th>to부정사만</th><td>want, hope, wish, plan, decide, agree, refuse, offer, promise, expect, intend, aim, strive, fail, manage, afford, hesitate, tend</td></tr>
<tr><th>동명사만</th><td>enjoy, avoid, consider, suggest, recommend, finish, mind, postpone, delay, deny, discontinue, include, involve, keep, quit, practice, risk</td></tr>
<tr><th>둘 다(의미 차이)</th><td>remember/forget <b>to do</b>(할 일) vs <b>doing</b>(한 일), stop <b>doing</b>(그만두다) vs stop <b>to do</b>(하려고 멈추다), try <b>to do</b>(노력) vs <b>doing</b>(시험 삼아)</td></tr>
<tr><th>5형식 + to do</th><td>ask, require, allow, enable, encourage, advise, remind, urge, invite, permit, expect, persuade, instruct + 목적어 + <b>to do</b></td></tr>
<tr><th>사역·지각</th><td>make/have/let + 목적어 + <b>동사원형</b>, help + 목적어 + (to) 동사원형, have + 사물 + <b>p.p.</b> (have the copier repaired)</td></tr></table></details>
<details><summary>② to + 동명사 (전치사 to) — 최다 함정</summary>
<p>아래 표현의 to는 <b>전치사</b> → 뒤에 <b>-ing</b>:</p>
<p>look forward <b>to</b> meeting / be committed <b>to</b> providing / be dedicated <b>to</b> improving / be devoted <b>to</b> -ing / be used(accustomed) <b>to</b> -ing / object <b>to</b> -ing / contribute <b>to</b> -ing / in addition <b>to</b> -ing / with a view <b>to</b> -ing / when it comes <b>to</b> -ing</p>
<div class="tip">💡 be used <b>to</b> -ing(익숙하다) vs be used <b>to do</b>(~하는 데 사용되다) vs used <b>to do</b>(과거 습관)</div></details>
<details><summary>③ to부정사 형용사 짝 · 명사 짝</summary>
<ul>
<li>be <b>able/likely/eager/willing/ready/reluctant/sure/about</b> to do</li>
<li>명사 + to do: the ability <b>to</b>, an effort <b>to</b>, a plan <b>to</b>, a decision <b>to</b>, an opportunity <b>to</b>, the right <b>to</b>, a chance <b>to</b></li>
<li>목적 의미: <b>in order to</b> / <b>so as to</b> + 동사원형 (= ~하기 위해)</li>
<li>전치사 뒤는 항상 동명사: <b>by</b> -ing(~함으로써), <b>upon/on</b> -ing(~하자마자), <b>without</b> -ing, <b>before/after</b> -ing</li>
</ul></details>`,
  cards: [
    ['look forward to / be committed to 뒤', '동명사(-ing) — to는 전치사'],
    ['consider, suggest, recommend, avoid 목적어', '동명사'],
    ['ask/require/allow/encourage + O + ___', 'to부정사'],
    ['have + 사물 + ___ (수리받다)', 'p.p. (have the copier repaired)'],
    ['remember to do vs remember doing', '할 일을 기억 / 한 일을 기억'],
  ] },

participle: { html: `
<details open><summary>① 현재분사(-ing) vs 과거분사(-ed) 판단</summary>
<ul><li>수식받는 명사가 동작을 <b>하면</b> -ing, <b>당하면</b> -ed: <b>rising</b> costs / <b>revised</b> schedule</li>
<li>뒤에 <b>목적어</b>가 있으면 -ing: employees <b>attending</b> the seminar / 없으면 -ed: the documents <b>attached</b></li>
<li>감정동사: 사람이 느끼면 <b>-ed</b>(interested, satisfied, impressed), 사물이 감정을 주면 <b>-ing</b>(interesting, satisfying, impressive)</li></ul></details>
<details><summary>② 토익 빈출 분사 형용사 (통째 암기)</summary>
<table><tr><th>-ed 형</th><td>attached files, enclosed brochure, limited time, qualified candidates, experienced staff, detailed report, proposed plan, revised schedule, preferred method, dedicated team, scheduled meeting, damaged items, established company, discounted price, reserved seats</td></tr>
<tr><th>-ing 형</th><td>existing customers, leading company, remaining tasks, growing demand, challenging task, upcoming event, outstanding balance(미지불 잔액), missing items, lasting impression, promising candidate, rewarding job, demanding schedule, opening remarks</td></tr></table></details>
<details><summary>③ 분사구문</summary>
<ul><li>접속사 + 주어 생략, 동사 → 분사: <b>Having finished</b> the report, she left. (완료) / <b>Located</b> near the station, the hotel is popular. (수동)</li>
<li>접속사를 남겨도 된다: <b>When</b> <b>using</b> the machine, ... / <b>Once</b> <b>approved</b>, the plan ... / <b>If</b> <b>needed</b>, ... / <b>Unless</b> <b>otherwise</b> <b>noted</b></li>
<li>판단: 주절 주어가 그 동작을 하면 -ing, 받으면 p.p. — <b>When contacted</b>, he agreed. (그가 연락을 받음)</li></ul>
<div class="ex-box">------- in 1985, Harlow Inc. has grown into a global brand. → 회사가 설립'된' → <b>Founded</b></div></details>`,
  cards: [
    ['명사 뒤 분사 + 목적어 있음', '현재분사 -ing (employees attending the event)'],
    ['사람이 느끼는 감정 / 사물이 주는 감정', '-ed / -ing'],
    ['outstanding balance', '미지불 잔액 (outstanding = 미결제의)'],
    ['Once ___, the plan will take effect. (승인되면)', 'approved (접속사 + p.p.)'],
    ['___ in 1985, the company ... (설립된)', 'Founded'],
  ] },

pronoun: { html: `
<details open><summary>① 격 선택 세부</summary>
<table><tr><th>자리</th><th>형태</th><th>예</th></tr>
<tr><td>동사 앞 주어</td><td>주격</td><td><b>They</b> will attend.</td></tr>
<tr><td>명사 앞</td><td>소유격</td><td><b>their</b> report, <b>its</b> policy (it's ✗)</td></tr>
<tr><td>동사·전치사 뒤</td><td>목적격</td><td>contact <b>us</b>, for <b>him</b></td></tr>
<tr><td>주어 = 목적어</td><td>재귀대명사</td><td>introduce <b>herself</b></td></tr>
<tr><td>강조·혼자서</td><td>재귀(생략 가능) / by oneself / on one's own</td><td>He fixed it <b>himself</b>. / <b>by himself</b></td></tr>
<tr><td>소유격 + 명사 대신</td><td>소유대명사</td><td>Her proposal is better than <b>mine</b>.</td></tr></table>
<div class="tip">💡 소유격 강조: <b>one's own</b> + 명사 (their own office), of one's own (an office of their own)</div></details>
<details><summary>② 부정대명사 · 지시대명사</summary>
<ul><li><b>one</b>(같은 종류 하나) vs <b>it</b>(바로 그것): I lost my pen; I need to buy <b>one</b>. / I found <b>it</b>.</li>
<li>둘 중: <b>one</b> ~ <b>the other</b> / 셋 이상: <b>one</b> ~ <b>another</b> ~ <b>the others</b>(나머지 전부) / <b>others</b>(다른 일부)</li>
<li>비교 대상 반복 → <b>that</b>(단수) / <b>those</b>(복수): The prices this year are higher than <b>those</b> of last year.</li>
<li><b>those who</b> ~ = ~하는 사람들: <b>Those</b> interested should register.</li>
<li>each other(둘) / one another(셋 이상) — 거의 구별 안 함</li></ul></details>
<details><summary>③ 대명사 함정</summary>
<ul><li>회사·팀·부서는 <b>it/its</b> (they ✗가 원칙) — The company announced <b>its</b> new policy.</li>
<li>everyone/each + 단수 → his or her / their 모두 허용, 보기에서 단수·복수만 확인</li>
<li>주어가 사람인데 보기에 him/himself가 있으면 → 목적어가 주어 자신인지 확인</li></ul></details>`,
  cards: [
    ['비교 대상 복수명사 반복 (higher than ___ of last year)', 'those'],
    ['Those ___ in the job should apply.', 'interested — those (who are) interested'],
    ['혼자서 (2가지)', 'by oneself / on one\'s own'],
    ['셋 이상 중 나머지 전부', 'the others'],
    ['회사명 대신 받는 소유격', 'its'],
  ] },

relative: { html: `
<details open><summary>① 관계대명사 선택표</summary>
<table><tr><th>선행사</th><th>주격</th><th>목적격</th><th>소유격</th></tr>
<tr><td>사람</td><td>who / that</td><td>whom / that (생략 가능)</td><td rowspan="2">whose + 명사</td></tr>
<tr><td>사물</td><td>which / that</td><td>which / that (생략 가능)</td></tr>
<tr><td>선행사 없음</td><td colspan="3">what (= the thing which) — 뒤 불완전, 명사절</td></tr></table>
<ul><li><b>whose</b> 뒤에는 관사 없는 <b>명사</b> + 완전한 구조: a client <b>whose</b> order was delayed</li>
<li>콤마(,) 뒤와 전치사 뒤에는 <b>that 불가</b>: , which / in which / to whom</li>
<li>수량 + of + 관계대명사: <b>many of whom</b>, <b>some of which</b>, <b>all of which</b></li></ul></details>
<details><summary>② 관계부사 · 전치사 + 관계대명사</summary>
<ul><li>관계부사 뒤는 <b>완전한 문장</b>: where(장소), when(시간), why(이유), how(방법; the way how ✗)</li>
<li>관계부사 = 전치사 + which: the city <b>where</b> = the city <b>in which</b></li>
<li>판단: 빈칸 뒤 문장이 <b>불완전</b>(주어/목적어 빠짐) → 관계대명사, <b>완전</b> → 관계부사 / 전치사+which</li></ul></details>
<details><summary>③ 복합관계사 · 함정</summary>
<ul><li><b>whoever</b>(누구든지) — 뒤 불완전, 명사절 주어/목적어: <b>Whoever</b> wins will receive ...</li>
<li><b>whatever / whichever</b>(무엇이든/어느 것이든) + 명사 가능: <b>whichever</b> option you choose</li>
<li><b>however</b> + 형용사/부사 + 주어 + 동사 (아무리 ~해도): <b>However</b> busy you are, ...</li>
<li><b>wherever / whenever</b> + 완전한 문장</li>
<li>관계절 동사 수 일치 = 선행사 / 주격 관계대명사 + be 생략 → 분사만 남음 (the report <b>submitted</b> yesterday)</li></ul>
<div class="ex-box">The firm hired a consultant ------- experience in retail is extensive. → 뒤에 명사(experience) + 완전 → <b>whose</b></div></details>`,
  cards: [
    ['관계대명사 vs 관계부사 판단', '뒤 문장 불완전 → 관계대명사 / 완전 → 관계부사'],
    ['whose 뒤 구조', '관사 없는 명사 + 완전한 절'],
    ['콤마·전치사 뒤에 못 쓰는 관계사', 'that'],
    ['수량 + of + 관계대명사 (사람)', 'many of whom / some of whom'],
    ['However + ___ + 주어 + 동사', '형용사/부사 (아무리 ~해도)'],
  ] },
});
