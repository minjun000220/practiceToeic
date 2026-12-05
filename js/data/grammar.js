/* =========================================================
 * 문법 개념 + Part 5 유형별 문제 은행
 * qs: [문제, [보기4], 정답 인덱스, 해설]
 * cards: [앞면, 뒷면]  — 암기 카드
 * ========================================================= */
const GRAMMAR = [
{
  id: 'pos', icon: '🧱', title: '품사 자리 (명사·형용사·부사)',
  summary: 'Part 5 출제 1순위. 빈칸 앞뒤만 보고 알맞은 품사를 고르는 유형.',
  html: `
<h3>1. 명사 자리</h3>
<ul>
<li>관사(a/the)·소유격(his, the company's)·형용사 <b>뒤</b></li>
<li>주어 / 목적어 / 보어 자리, 전치사 <b>뒤</b></li>
</ul>
<div class="ex-box">The <b>approval</b> of the budget is expected soon. (관사 뒤 → 명사)<br>We are waiting for <b>confirmation</b>. (전치사 뒤 → 명사)</div>
<h3>2. 형용사 자리</h3>
<ul><li>명사 <b>앞</b> (명사 수식): a <b>reliable</b> supplier</li>
<li>be / become / remain / seem 뒤 <b>보어</b>: The results are <b>impressive</b>.</li>
<li>5형식 목적보어: keep / find / make + 목적어 + <b>형용사</b></li></ul>
<h3>3. 부사 자리</h3>
<ul><li>동사 수식: work <b>efficiently</b>, have <b>recently</b> moved</li>
<li>형용사·부사 수식: <b>extremely</b> busy</li>
<li>be + ___ + p.p./-ing 사이: is <b>carefully</b> reviewed</li>
<li>완전한 문장 앞뒤 (문장 전체 수식)</li></ul>
<div class="tip">💡 빈칸을 빼도 문장이 완전하면 → <b>부사</b>! 명사 앞 빈칸은 형용사, 관사와 전치사 사이는 명사.</div>
<h3>4. 대표 접미사</h3>
<table><tr><th>명사</th><td>-tion, -ment, -ness, -ity, -ance/-ence, -er/-or, -ist, -al(approval, arrival)</td></tr>
<tr><th>형용사</th><td>-able/-ible, -ful, -ous, -ive, -al, -ic, -ent/-ant, -y</td></tr>
<tr><th>부사</th><td>-ly (단, friendly·costly·timely·likely는 형용사!)</td></tr></table>`,
  cards: [
    ['명사 자리 대표 위치', '관사·소유격·형용사 뒤 / 주어·목적어·보어 / 전치사 뒤'],
    ['형용사 자리 대표 위치', '명사 앞, be·become·remain·seem 뒤, keep/find/make + O + ___'],
    ['부사 자리 판단법', '빈칸을 빼도 문장이 완전하면 부사'],
    ['be ___ p.p. 사이 빈칸', '부사 (is carefully reviewed)'],
    ['-ly로 끝나지만 형용사인 단어', 'friendly, costly, timely, likely, lively, orderly, elderly'],
    ['-al로 끝나는 명사', 'approval, arrival, proposal, removal, rental, referral'],
    ['사람명사 vs 사물명사', 'a/an + 단수 가산명사 → 사람명사(applicant) / 관사 없으면 불가산(application X → 복수 or the)'],
  ],
  qs: [
    ['The new software allows employees to complete their reports more -------.', ['efficient', 'efficiently', 'efficiency', 'efficiencies'], 1, '동사 complete를 수식하는 부사 자리. <b>more efficiently</b> = 더 효율적으로.'],
    ['Ms. Tanaka received ------- from her supervisor to attend the conference in Seoul.', ['approve', 'approving', 'approval', 'approved'], 2, 'received의 목적어 자리 → 명사 <b>approval</b>(승인).'],
    ['Customers have found the redesigned website much more ------- than the previous version.', ['use', 'usefully', 'usefulness', 'useful'], 3, 'find + 목적어 + <b>형용사</b>(목적보어). much more가 비교급 형용사 수식.'],
    ['The marketing team will present its ------- for the spring campaign on Friday.', ['propose', 'proposal', 'proposed', 'proposing'], 1, '소유격 its 뒤 → 명사 <b>proposal</b>.'],
    ['All applications must be ------- reviewed before interviews are scheduled.', ['thorough', 'thoroughly', 'thoroughness', 'more thorough'], 1, 'be와 p.p. 사이 → 부사 <b>thoroughly</b>.'],
    ['Belton Corp. is known as a ------- supplier of office furniture.', ['rely', 'reliably', 'reliable', 'reliability'], 2, '관사 a와 명사 supplier 사이 → 형용사 <b>reliable</b>.'],
    ['The hotel offers ------- rates for guests who stay longer than a week.', ['competitive', 'competitively', 'competition', 'compete'], 0, '명사 rates를 수식하는 형용사 <b>competitive</b>(경쟁력 있는).'],
    ['Due to the ------- of the CEO, the board meeting was postponed.', ['absent', 'absence', 'absently', 'absented'], 1, '관사 the와 전치사 of 사이 → 명사 <b>absence</b>.'],
  ],
},
{
  id: 'agree', icon: '🔗', title: '동사의 형태 · 수 일치',
  summary: '주어가 단수인지 복수인지, 빈칸이 동사 자리인지 먼저 확인.',
  html: `
<h3>1. 동사 자리 확인</h3>
<ul><li>한 문장(절)에는 <b>동사가 반드시 하나</b>. 동사가 없으면 빈칸은 동사 자리.</li>
<li>to부정사·동명사·분사(준동사)는 동사 자리에 올 수 없다.</li></ul>
<h3>2. 수 일치</h3>
<ul><li>단수 주어 → 단수 동사(-s), 복수 주어 → 복수 동사</li>
<li>주어와 동사 사이 수식어(전치사구, 관계절, 분사)는 무시: The <b>list</b> of new employees <b>is</b> posted.</li>
<li>each / every + 단수명사 → 단수 동사</li>
<li>a number of + 복수 → 복수동사 / the number of + 복수 → 단수동사</li>
<li>동명사·명사절 주어 → 단수 동사: Reducing costs <b>is</b> important.</li></ul>
<h3>3. 명령문 · 조동사 뒤</h3>
<ul><li>조동사(will, can, must, should) 뒤 → 동사원형</li>
<li>Please + 동사원형 (명령문)</li>
<li>요구·제안 동사(request, require, suggest, recommend, insist) + that + 주어 + <b>(should) 동사원형</b></li>
<li>It is important/essential/necessary that + 주어 + 동사원형</li></ul>
<div class="tip">💡 주어 찾기 → 수식어 괄호 치기 → 단수/복수 판단 → 시제·태 확인 순서로!</div>`,
  cards: [
    ['한 절에 동사는 몇 개?', '반드시 하나 (준동사는 동사 자리 X)'],
    ['each / every + ?', '단수명사 + 단수동사'],
    ['a number of vs the number of', 'a number of + 복수 → 복수동사 / the number of → 단수동사'],
    ['동명사 주어의 동사', '단수동사 (Reducing costs is ...)'],
    ['suggest/require/request that S ___', '(should) 동사원형'],
    ['It is essential that S ___', '동사원형 (be, submit 등)'],
    ['Please ___', '동사원형 (명령문)'],
  ],
  qs: [
    ['The list of approved vendors ------- updated every quarter.', ['are', 'is', 'were', 'have been'], 1, '주어는 The list(단수). of approved vendors는 수식어 → <b>is</b>.'],
    ['Every employee ------- required to complete the safety training by May 1.', ['is', 'are', 'were', 'being'], 0, 'Every + 단수명사 → 단수동사 <b>is</b>.'],
    ['The manager requested that each team member ------- a progress report by Friday.', ['submits', 'submitted', 'submit', 'submitting'], 2, 'request that + 주어 + (should) <b>동사원형</b>.'],
    ['A number of customers ------- complained about the delayed shipments.', ['has', 'have', 'is', 'was'], 1, 'a number of + 복수명사 → 복수동사 <b>have</b>.'],
    ['Please ------- the attached form and return it to the front desk.', ['complete', 'completes', 'completing', 'to complete'], 0, 'Please + <b>동사원형</b>(명령문).'],
    ['Expanding into overseas markets ------- a key goal for the company this year.', ['are', 'remain', 'is', 'have been'], 2, '동명사 주어(Expanding ~)는 단수 → <b>is</b>.'],
    ['It is essential that all visitors ------- their identification at the entrance.', ['shows', 'show', 'showed', 'will show'], 1, 'It is essential that + 주어 + <b>동사원형</b>.'],
    ['The employees who work in the accounting department ------- a bonus last month.', ['receive', 'receives', 'received', 'receiving'], 2, '주어는 employees(복수), last month → 과거 <b>received</b>. 관계절은 수식어.'],
  ],
},
{
  id: 'tense', icon: '⏳', title: '시제',
  summary: '시간 표현(단서)을 찾아 시제를 결정.',
  html: `
<h3>시제별 대표 단서</h3>
<table>
<tr><th>시제</th><th>단서 표현</th></tr>
<tr><td>현재</td><td>every day, usually, often, always (습관·사실)</td></tr>
<tr><td>과거</td><td>yesterday, last ~, ~ ago, in 2020, recently(과거·현재완료 둘 다)</td></tr>
<tr><td>미래</td><td>tomorrow, next ~, soon, upcoming, by the end of this month</td></tr>
<tr><td>현재완료</td><td>since + 과거시점, for + 기간, so far, over the past ~ years, already, yet</td></tr>
<tr><td>과거완료</td><td>by the time + 과거, before + 과거 (과거보다 더 이전)</td></tr>
<tr><td>미래완료</td><td>by the time + 현재, by next ~ (그때까지 완료)</td></tr>
</table>
<div class="tip">💡 <b>시간·조건 부사절</b>(when, if, as soon as, before, after, once, until)에서는 미래 대신 <b>현재 시제</b>! — When the shipment <b>arrives</b>, we will call you.</div>
<ul><li>since + 과거시점 / since + 주어 + 과거동사 → 주절은 현재완료</li>
<li>by the time + 주어 + 과거 → 주절은 과거완료(had p.p.)</li></ul>`,
  cards: [
    ['since + 과거시점 → 주절 시제', '현재완료 (have p.p.)'],
    ['over the past five years', '현재완료'],
    ['시간·조건 부사절의 미래', '현재시제로 대신 (When it arrives, ...)'],
    ['by the time + 과거동사, 주절?', '과거완료 (had p.p.)'],
    ['by the time + 현재동사, 주절?', '미래완료 (will have p.p.)'],
    ['~ ago / last week', '과거시제'],
    ['next week / upcoming', '미래시제 (will, be going to, 현재진행)'],
  ],
  qs: [
    ['Sales of the new smartphone ------- steadily since it was launched in March.', ['increase', 'increased', 'have increased', 'will increase'], 2, 'since + 과거 → 주절은 현재완료 <b>have increased</b>.'],
    ['When the shipment ------- , Mr. Kim will inspect the items.', ['arrives', 'will arrive', 'arrived', 'has arrive'], 0, '시간 부사절(When)에서는 미래 대신 <b>현재</b>시제.'],
    ['The company ------- its annual report two weeks ago.', ['publishes', 'published', 'has published', 'will publish'], 1, '~ ago → 과거시제 <b>published</b>.'],
    ['By the time the director arrived, the meeting ------- .', ['already ended', 'has already ended', 'had already ended', 'will end'], 2, 'by the time + 과거 → 그보다 이전 = 과거완료 <b>had ended</b>.'],
    ['Ms. Patel ------- the Tokyo branch next month.', ['visited', 'has visited', 'will visit', 'visits usually'], 2, 'next month → 미래 <b>will visit</b>.'],
    ['Over the past ten years, Hanley Motors ------- more than 30 new models.', ['introduces', 'introduced', 'has introduced', 'will be introducing'], 2, 'Over the past ten years → 현재완료.'],
    ['The maintenance staff ------- the elevators every Monday morning.', ['inspect', 'inspected', 'is inspecting', 'will have inspected'], 0, 'every Monday → 반복·습관 = 현재시제. staff는 집합명사로 복수 취급 가능 → <b>inspect</b>.'],
    ['By the end of this year, the firm ------- offices in five countries.', ['opens', 'opened', 'will have opened', 'had opened'], 2, 'By the end of this year(미래 시점까지 완료) → 미래완료 <b>will have opened</b>.'],
  ],
},
{
  id: 'voice', icon: '🔄', title: '능동태 · 수동태',
  summary: '빈칸 뒤에 목적어가 있으면 능동, 없으면 수동.',
  html: `
<h3>1. 기본 판단법</h3>
<ul><li>타동사 뒤에 <b>목적어(명사)가 있으면 능동</b>, 없으면 <b>수동(be p.p.)</b></li>
<li>주어가 동작을 하는가(능동), 당하는가(수동)를 의미로도 확인</li></ul>
<div class="ex-box">The manager <b>approved</b> the plan. (목적어 O → 능동)<br>The plan <b>was approved</b> by the manager. (목적어 X → 수동)</div>
<h3>2. 4·5형식 수동태 — 뒤에 명사가 남는다!</h3>
<ul><li>4형식: He was <b>given</b> an award. / She was <b>offered</b> a position.</li>
<li>5형식: The room is <b>kept</b> clean. / He was <b>named</b> CEO. / He was <b>considered</b> an expert.</li></ul>
<h3>3. 자동사는 수동태 불가</h3>
<p>occur, happen, arrive, rise, remain, exist, appear, emerge → be p.p. 불가</p>
<h3>4. 수동태 + 전치사 관용표현</h3>
<table><tr><td>be satisfied with</td><td>be interested in</td></tr>
<tr><td>be involved in</td><td>be committed to (-ing)</td></tr>
<tr><td>be dedicated to (-ing)</td><td>be located in/at</td></tr>
<tr><td>be equipped with</td><td>be known for / as</td></tr>
<tr><td>be required to do</td><td>be expected to do</td></tr></table>`,
  cards: [
    ['능동/수동 판단 1순위', '빈칸 뒤 목적어 유무: 있으면 능동, 없으면 수동'],
    ['4형식 수동태 특징', 'be p.p. 뒤에 명사가 남음 (was given an award)'],
    ['수동태 불가 자동사', 'occur, happen, arrive, rise, remain, exist, appear'],
    ['be committed to / dedicated to', '뒤에 명사 또는 동명사(-ing)'],
    ['be equipped ___', 'with'],
    ['be expected / required / scheduled ___', 'to 동사원형'],
    ['be named / appointed + 명사', '5형식 수동 (was named CEO)'],
  ],
  qs: [
    ['The quarterly report must ------- to the finance department by Thursday.', ['submit', 'be submitted', 'submitting', 'have submitting'], 1, '보고서는 "제출되는" 대상, 뒤에 목적어 없음 → 수동 <b>be submitted</b>.'],
    ['Ms. Lee ------- the employee of the year award at last night\'s banquet.', ['gave', 'was given', 'giving', 'has give'], 1, '4형식 수동태: was given + 명사(award).'],
    ['The new branch office ------- in the heart of the business district.', ['locates', 'is locating', 'is located', 'has located'], 2, 'be located in: ~에 위치하다.'],
    ['Several problems ------- during the installation of the new system.', ['were occurred', 'occurred', 'have been occurred', 'occurring'], 1, 'occur는 자동사 → 수동태 불가. <b>occurred</b>.'],
    ['The committee ------- the proposal after a long discussion.', ['approved', 'was approved', 'has been approved', 'approving'], 0, '뒤에 목적어(the proposal) → 능동 <b>approved</b>.'],
    ['All laboratories are ------- with state-of-the-art equipment.', ['equipping', 'equip', 'equipped', 'equipment'], 2, 'be equipped with ~: ~을 갖추다.'],
    ['Mr. Garcia was ------- head of the research team last week.', ['named', 'naming', 'name', 'to name'], 0, '5형식 수동: be named + 명사(직책).'],
    ['Staff members are ------- to wear their ID badges at all times.', ['require', 'required', 'requiring', 'requirement'], 1, 'be required to do: ~하도록 요구되다.'],
  ],
},
{
  id: 'verbal', icon: '🎯', title: 'to부정사 · 동명사',
  summary: '동사가 목적어로 무엇을 취하는지 암기가 핵심.',
  html: `
<h3>1. to부정사를 목적어로 취하는 동사 (미래·의도)</h3>
<p>want, hope, plan, decide, agree, refuse, expect, offer, intend, aim, strive, fail, afford, manage</p>
<h3>2. 동명사를 목적어로 취하는 동사 (과거·경험·중단)</h3>
<p>enjoy, consider, suggest, recommend, avoid, finish, postpone, delay, mind, discontinue, include</p>
<h3>3. 5형식: 동사 + 목적어 + to부정사</h3>
<p>ask, allow, enable, encourage, require, invite, advise, remind, permit, expect, urge</p>
<div class="ex-box">The software <b>enables</b> users <b>to share</b> files.</div>
<h3>4. 전치사 to + 동명사 (★빈출)</h3>
<p>look forward to -ing, be committed to -ing, be dedicated to -ing, be devoted to -ing, contribute to -ing, object to -ing, be used to -ing, in addition to -ing</p>
<h3>5. to부정사의 역할</h3>
<ul><li>목적(~하기 위해): <b>To</b> receive a refund, keep your receipt. (= In order to)</li>
<li>명사 수식: the ability <b>to lead</b>, plans <b>to expand</b>, an effort <b>to reduce</b></li>
<li>be about to / be likely to / be eligible to / be able to</li></ul>
<div class="tip">💡 전치사 뒤에는 동명사! (by -ing, before -ing, without -ing, upon -ing)</div>`,
  cards: [
    ['to부정사 목적어 동사', 'want, plan, decide, agree, refuse, expect, offer, aim, strive, fail, afford'],
    ['동명사 목적어 동사', 'enjoy, consider, suggest, recommend, avoid, finish, postpone, mind, discontinue'],
    ['동사 + O + to do', 'ask, allow, enable, encourage, require, invite, advise, remind, urge'],
    ['look forward to ___', '-ing (전치사 to)'],
    ['be committed / dedicated to ___', '명사 / -ing'],
    ['문장 맨 앞 To do, ~', '목적: ~하기 위해서'],
    ['전치사 뒤 동사 형태', '동명사 (by -ing, without -ing)'],
  ],
  qs: [
    ['The company plans ------- a new factory in Vietnam next year.', ['open', 'opening', 'to open', 'opened'], 2, 'plan + <b>to부정사</b>.'],
    ['We look forward to ------- with you on this project.', ['work', 'working', 'be working', 'worked'], 1, 'look forward to + <b>-ing</b> (to는 전치사).'],
    ['The manager suggested ------- the meeting until next week.', ['postpone', 'to postpone', 'postponing', 'postponed'], 2, 'suggest + <b>동명사</b>.'],
    ['The new system enables employees ------- their work schedules online.', ['check', 'checking', 'to check', 'checked'], 2, 'enable + 목적어 + <b>to부정사</b>.'],
    ['------- for the discount, customers must present a membership card.', ['Qualify', 'To qualify', 'Qualified', 'Qualification'], 1, '목적(~하기 위해) → <b>To qualify</b>.'],
    ['Kingston Bank is committed to ------- excellent customer service.', ['provide', 'providing', 'provided', 'be provided'], 1, 'be committed to + <b>-ing</b>.'],
    ['Please avoid ------- personal belongings in the conference room.', ['leave', 'to leave', 'leaving', 'left'], 2, 'avoid + <b>동명사</b>.'],
    ['Mr. Owens made an effort ------- production costs by 10 percent.', ['reduce', 'to reduce', 'reducing', 'reduced'], 1, 'an effort to do: ~하려는 노력 (명사 수식 to부정사).'],
  ],
},
{
  id: 'participle', icon: '🌿', title: '분사 (현재분사·과거분사)',
  summary: '수식받는 명사가 동작을 하면 -ing, 당하면 p.p.',
  html: `
<h3>1. 명사 수식 분사</h3>
<ul><li><b>현재분사(-ing)</b>: 능동·진행 — 명사가 직접 하는 것 (a <b>growing</b> company, <b>rising</b> costs)</li>
<li><b>과거분사(p.p.)</b>: 수동·완료 — 명사가 당하는 것 (a <b>revised</b> schedule, <b>attached</b> file)</li>
<li>뒤에서 수식: the products <b>displayed</b> in the window / employees <b>wishing</b> to attend</li></ul>
<h3>2. 감정 분사</h3>
<table><tr><th>사물이 감정을 유발</th><th>사람이 감정을 느낌</th></tr>
<tr><td>interesting, exciting, satisfying, disappointing</td><td>interested, excited, satisfied, disappointed</td></tr></table>
<h3>3. 빈출 분사 + 명사 표현</h3>
<p>experienced staff, qualified applicants, detailed information, limited time, enclosed document, existing customers, leading company, demanding job, challenging task, missing items, lasting impression</p>
<h3>4. 분사구문</h3>
<ul><li>접속사+주어 생략: <b>Located</b> near the station, the hotel is popular. (수동)</li>
<li><b>Having worked</b> here for ten years, he knows everyone.</li>
<li>When/While/Before/After/Once + <b>-ing / p.p.</b>: When <b>using</b> the machine, ... / Once <b>approved</b>, ...</li></ul>
<div class="tip">💡 뒤에 목적어가 있으면 -ing, 없으면 p.p.가 정답일 확률이 높다.</div>`,
  cards: [
    ['현재분사 vs 과거분사 기준', '명사가 하면 -ing(능동), 당하면 p.p.(수동)'],
    ['사람이 감정을 느낄 때', '과거분사 (I am satisfied)'],
    ['사물이 감정을 줄 때', '현재분사 (satisfying results)'],
    ['자격 있는 지원자', 'qualified applicants'],
    ['경험 많은 직원', 'experienced staff'],
    ['기존 고객', 'existing customers'],
    ['Once ___ , the form ...', 'p.p. (Once approved / completed)'],
  ],
  qs: [
    ['Please review the ------- document before signing the contract.', ['attach', 'attaching', 'attached', 'attachment'], 2, '문서는 "첨부된" 것 → 과거분사 <b>attached</b>.'],
    ['Employees ------- to attend the workshop should register by Friday.', ['wish', 'wishing', 'wished', 'wishes'], 1, '직원들이 "원하는" 능동, 뒤에 to attend → <b>wishing</b>.'],
    ['Customers were ------- with the quick response from the support team.', ['satisfy', 'satisfying', 'satisfied', 'satisfaction'], 2, '사람이 만족을 느낌 → <b>satisfied</b>.'],
    ['Only ------- applicants will be contacted for an interview.', ['qualify', 'qualified', 'qualifying', 'qualification'], 1, 'qualified applicants: 자격을 갖춘 지원자.'],
    ['The results of the survey were quite -------.', ['surprise', 'surprised', 'surprising', 'surprisingly'], 2, '결과(사물)가 놀라움을 유발 → <b>surprising</b>.'],
    ['------- in 1985, Dalton Industries has become a global leader.', ['Found', 'Founding', 'Founded', 'To found'], 2, '회사는 "설립된" 것 → 수동 분사구문 <b>Founded</b>.'],
    ['When ------- the equipment, always wear protective gloves.', ['operate', 'operating', 'operated', 'operation'], 1, 'When + -ing: 뒤에 목적어(the equipment) → 능동 <b>operating</b>.'],
    ['The ------- schedule will be distributed to all staff members tomorrow.', ['revise', 'revising', 'revised', 'revises'], 2, '일정은 "수정된" 것 → 과거분사 <b>revised</b>. (revision은 명사라 보기에 없어도 명사 앞 수식은 분사)'],
  ],
},
{
  id: 'pronoun', icon: '👤', title: '대명사',
  summary: '격(주격·목적격·소유격·재귀)과 수 일치.',
  html: `
<h3>1. 인칭대명사 격</h3>
<table><tr><th>주격</th><th>목적격</th><th>소유격</th><th>소유대명사</th><th>재귀대명사</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>-</td><td>itself</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr></table>
<ul><li>명사 앞 → <b>소유격</b> (their offices)</li>
<li>동사 앞 주어 → <b>주격</b> / 동사·전치사 뒤 → <b>목적격</b></li>
<li>주어와 목적어가 같은 대상 → <b>재귀대명사</b> / 완전한 문장 뒤 강조 → 재귀대명사</li>
<li>by oneself = 혼자서 / on one's own = 스스로</li></ul>
<h3>2. 지시·부정대명사</h3>
<ul><li>those who ~ : ~하는 사람들 (Those who registered early ...)</li>
<li>that / those of : 앞 명사 반복 회피 (The price of A is higher than <b>that</b> of B)</li>
<li>one / another / the other / others / the others</li>
<li>each other (둘), one another (셋 이상)</li></ul>
<div class="tip">💡 소유격 + own: their <b>own</b> equipment (자신의)</div>`,
  cards: [
    ['명사 앞 대명사 격', '소유격 (their, its)'],
    ['주어=목적어일 때', '재귀대명사 (himself)'],
    ['by oneself', '혼자서 (= alone)'],
    ['those who + 동사', '~하는 사람들'],
    ['앞 명사 반복: 단수/복수', 'that of / those of'],
    ['둘 중 나머지 하나', 'the other'],
    ['its vs it\'s', 'its = 그것의(소유격), it\'s = it is'],
  ],
  qs: [
    ['Mr. Davis prefers to handle client complaints -------.', ['he', 'him', 'his', 'himself'], 3, '완전한 문장 뒤 강조 → 재귀대명사 <b>himself</b>.'],
    ['The company has relocated ------- headquarters to Singapore.', ['it', 'its', 'it\'s', 'itself'], 1, '명사 headquarters 앞 → 소유격 <b>its</b>.'],
    ['------- who wish to join the tour should sign up at the lobby.', ['They', 'Those', 'Them', 'These'], 1, 'Those who ~: ~하는 사람들.'],
    ['Ms. Rivera asked her assistant to send the files to ------- by noon.', ['she', 'her', 'hers', 'herself'], 1, '전치사 to 뒤 → 목적격 <b>her</b>. (주어 Ms. Rivera가 asked의 주어이고, send의 의미상 주어는 assistant이므로 재귀대명사 X)'],
    ['The price of our product is lower than ------- of our competitors.', ['it', 'that', 'those', 'one'], 1, 'The price(단수) 반복 → <b>that</b> of.'],
    ['Employees are encouraged to bring ------- own laptops to the training.', ['they', 'them', 'their', 'theirs'], 2, '소유격 + own: <b>their</b> own.'],
    ['Although the report was due yesterday, Mr. Ito completed ------- this morning.', ['it', 'its', 'itself', 'them'], 0, 'the report(단수, 사물)를 받는 목적격 <b>it</b>.'],
    ['Of the two candidates, one has more experience, and ------- has better technical skills.', ['another', 'other', 'the other', 'others'], 2, '둘 중 하나는 one, 나머지 하나는 <b>the other</b>.'],
  ],
},
{
  id: 'relative', icon: '🪢', title: '관계대명사 · 관계부사',
  summary: '선행사(사람/사물)와 빈칸 뒤 문장 구조(불완전/완전)로 판단.',
  html: `
<h3>1. 관계대명사 (뒤 문장이 불완전)</h3>
<table><tr><th>선행사</th><th>주격</th><th>목적격</th><th>소유격</th></tr>
<tr><td>사람</td><td>who</td><td>whom / who</td><td>whose</td></tr>
<tr><td>사물</td><td>which</td><td>which</td><td>whose</td></tr>
<tr><td>둘 다</td><td>that</td><td>that</td><td>-</td></tr></table>
<ul><li>주격: 빈칸 뒤 <b>동사</b> 바로 옴 — the man <b>who</b> works here</li>
<li>목적격: 빈칸 뒤 <b>주어+동사</b>, 목적어 없음 — the book <b>which</b> I bought</li>
<li>소유격 whose: 빈칸 뒤 <b>관사 없는 명사 + 완전한 문장</b> — the company <b>whose</b> products are popular</li>
<li>what = the thing which (선행사 없음): <b>What</b> we need is time.</li>
<li>콤마(,) 뒤와 전치사 뒤에는 that 불가</li></ul>
<h3>2. 관계부사 (뒤 문장이 완전)</h3>
<p>where(장소), when(시간), why(이유), how(방법 — the way와 함께 쓰지 않음)</p>
<div class="ex-box">the office <b>where</b> I work (= in which) / the day <b>when</b> we met</div>
<h3>3. 복합관계사</h3>
<p>whoever(누구든지), whatever(무엇이든), whichever(어느 것이든), however + 형/부(아무리 ~해도)</p>`,
  cards: [
    ['사람 선행사 + 빈칸 + 동사', 'who (주격)'],
    ['빈칸 + 무관사 명사 + 완전한 문장', 'whose (소유격)'],
    ['선행사 없음 + 불완전한 문장', 'what'],
    ['장소 선행사 + 완전한 문장', 'where (= in/at which)'],
    ['콤마 / 전치사 뒤 that?', '불가 → which, whom 사용'],
    ['whoever', '~하는 사람은 누구든지 (= anyone who)'],
    ['however + 형용사/부사', '아무리 ~하더라도'],
  ],
  qs: [
    ['Applicants ------- have at least three years of experience are preferred.', ['who', 'which', 'whose', 'what'], 0, '선행사 Applicants(사람) + 빈칸 뒤 동사 have → 주격 <b>who</b>.'],
    ['We are looking for a supplier ------- products meet international standards.', ['who', 'which', 'whose', 'whom'], 2, '빈칸 뒤 무관사 명사(products) + 완전한 절 → 소유격 <b>whose</b>.'],
    ['The conference room ------- the seminar will be held has 200 seats.', ['which', 'where', 'what', 'who'], 1, '뒤 문장 완전(수동태 완전문) + 장소 선행사 → <b>where</b>.'],
    ['------- the customers want most is fast delivery.', ['That', 'Which', 'What', 'Who'], 2, '선행사 없음 + wants의 목적어 없는 불완전문 → <b>What</b>.'],
    ['The report, ------- was written by Ms. Chen, received positive feedback.', ['that', 'which', 'what', 'who'], 1, '콤마 뒤 사물 선행사, 주격 → <b>which</b> (that 불가).'],
    ['------- submits the best design will receive a prize.', ['Whoever', 'Whatever', 'Anyone', 'Who'], 0, '"~하는 사람은 누구든지" 주어 역할 → <b>Whoever</b>.'],
    ['The manager ------- I spoke with yesterday will call you back.', ['which', 'whose', 'whom', 'what'], 2, '사람 선행사 + 목적격(spoke with의 목적어) → <b>whom</b>.'],
    ['------- busy you are, please reply to customer e-mails within 24 hours.', ['Whatever', 'However', 'Whenever', 'Although'], 1, '<b>However</b> + 형용사 + 주어 + 동사: 아무리 ~해도.'],
  ],
},
{
  id: 'conj', icon: '🔀', title: '부사절 접속사 vs 전치사',
  summary: '뒤에 절(주어+동사)이 오면 접속사, 명사(구)가 오면 전치사.',
  html: `
<h3>1. 같은 의미, 다른 품사 (★최빈출)</h3>
<table><tr><th>의미</th><th>접속사 (+ 주어+동사)</th><th>전치사 (+ 명사)</th></tr>
<tr><td>~때문에</td><td>because, since, as</td><td>because of, due to, owing to</td></tr>
<tr><td>~에도 불구하고</td><td>although, though, even though</td><td>despite, in spite of</td></tr>
<tr><td>~동안</td><td>while</td><td>during, for</td></tr>
<tr><td>~하자마자</td><td>as soon as, once</td><td>upon (+ -ing)</td></tr>
<tr><td>~하지 않으면</td><td>unless</td><td>without</td></tr>
<tr><td>~인 경우에</td><td>in case, if</td><td>in case of, in the event of</td></tr></table>
<h3>2. 부사절 접속사 의미</h3>
<ul><li>조건: if, unless, provided (that), as long as, once</li>
<li>양보: although, even if, whereas(반면에), while(반면에)</li>
<li>목적: so that + 주어 + can/may (~하도록)</li>
<li>결과: so + 형용사 + that (너무 ~해서 …하다)</li>
<li>시간: when, before, after, until, by the time, as soon as</li></ul>
<h3>3. 접속부사(문장 연결, 접속사 아님)</h3>
<p>however, therefore, moreover, otherwise, nevertheless — 두 절을 콤마만으로 연결 불가 (; however, 또는 마침표 뒤)</p>
<div class="tip">💡 빈칸 뒤 동사가 있는지부터! 의미는 그다음.</div>`,
  cards: [
    ['because vs because of', 'because + 절 / because of + 명사'],
    ['although vs despite', 'although + 절 / despite + 명사'],
    ['while vs during', 'while + 절(또는 -ing) / during + 명사'],
    ['unless', '~하지 않으면 (= if not)'],
    ['so that + S + can', '~하도록 (목적)'],
    ['provided (that) / as long as', '~라면 (조건)'],
    ['however는 접속사?', '아니다! 접속부사 (절 연결 불가)'],
  ],
  qs: [
    ['------- the heavy rain, the outdoor concert was held as scheduled.', ['Although', 'Despite', 'Because', 'Even though'], 1, '뒤에 명사구(the heavy rain) → 전치사 <b>Despite</b>.'],
    ['The flight was delayed ------- the pilot was ill.', ['because of', 'due to', 'because', 'despite'], 2, '뒤에 절(the pilot was ill) → 접속사 <b>because</b>.'],
    ['------- you have any questions, please contact our help desk.', ['If', 'Unless', 'Despite', 'During'], 0, '조건 "만약 질문이 있으면" → <b>If</b>.'],
    ['No one may enter the laboratory ------- they have proper authorization.', ['if', 'unless', 'without', 'despite'], 1, '"허가가 없으면 들어갈 수 없다" → <b>unless</b>(~하지 않으면) + 절.'],
    ['Please turn off your mobile phones ------- the presentation.', ['while', 'during', 'when', 'as'], 1, '뒤에 명사 → 전치사 <b>during</b>.'],
    ['Ms. Choi arrived early ------- she could prepare the meeting room.', ['so that', 'because of', 'in order to', 'such'], 0, '목적 "~할 수 있도록" + 절 → <b>so that</b>.'],
    ['------- the new policy was announced, many employees had questions.', ['As soon as', 'Upon', 'During', 'Despite'], 0, '뒤에 절 + 의미 "발표되자마자" → <b>As soon as</b>.'],
    ['Free shipping is available ------- your order exceeds $50.', ['as long as', 'in spite of', 'unless', 'so that'], 0, '"주문이 50달러를 넘기만 하면" 조건 → <b>as long as</b>.'],
  ],
},
{
  id: 'nounclause', icon: '📦', title: '명사절 접속사',
  summary: 'that, whether/if, 의문사, what — 절이 주어·목적어·보어 역할.',
  html: `
<h3>1. that (완전한 문장)</h3>
<ul><li>~라는 것: We believe <b>that</b> the plan will succeed.</li>
<li>동격: the fact/news/idea <b>that</b> + 완전한 절</li></ul>
<h3>2. whether / if (~인지 아닌지, 완전한 문장)</h3>
<ul><li>whether는 주어·목적어·보어·전치사 뒤 모두 가능 / if는 목적어 자리만</li>
<li>whether A or B, whether or not, whether to do</li></ul>
<h3>3. 의문사 (who, when, where, why, how, which)</h3>
<ul><li>간접의문문 어순: 의문사 + <b>주어 + 동사</b> — Please tell me <b>where the office is</b>.</li>
<li>how + 형용사/부사: how long, how much</li></ul>
<h3>4. what (불완전한 문장)</h3>
<p>what = ~하는 것: <b>What</b> impressed me was the service.</p>
<div class="tip">💡 뒤가 완전 → that / whether / 의문부사, 뒤가 불완전 → what / who / which</div>`,
  cards: [
    ['that 명사절 뒤 문장', '완전한 문장'],
    ['what 명사절 뒤 문장', '불완전한 문장 (주어/목적어 빠짐)'],
    ['전치사 뒤 "~인지"', 'whether (if 불가)'],
    ['whether ___ or not', '~인지 아닌지'],
    ['간접의문문 어순', '의문사 + 주어 + 동사'],
    ['the fact ___ + 완전한 절', 'that (동격)'],
    ['whether to do', '~할지 말지'],
  ],
  qs: [
    ['The CEO announced ------- the company would open a new branch in Paris.', ['what', 'that', 'whether', 'which'], 1, '뒤 문장 완전 + "~라는 것" → <b>that</b>.'],
    ['We have not decided ------- to renew the contract.', ['that', 'what', 'whether', 'if'], 2, '<b>whether to do</b>: ~할지 말지 (if to 불가).'],
    ['------- the client liked most was the creative design.', ['That', 'What', 'Whether', 'Which'], 1, '선행사 없음 + liked의 목적어 없음 → <b>What</b>.'],
    ['Please let us know ------- you will attend the dinner.', ['what', 'whether', 'that', 'which'], 1, '"참석할지 아닐지" → <b>whether</b>.'],
    ['The manager asked ------- the shipment had been sent.', ['when', 'what', 'who', 'which'], 0, '뒤 완전한 문장 + 의미상 "언제" → <b>when</b>.'],
    ['There is some concern about ------- the project will be completed on time.', ['that', 'what', 'whether', 'if'], 2, '전치사 about 뒤 + "~인지" → <b>whether</b>.'],
    ['The news ------- the merger had been approved surprised everyone.', ['that', 'what', 'which', 'whether'], 0, 'The news + 완전한 절 → 동격의 <b>that</b>.'],
    ['Visitors can find out ------- the museum opens on its website.', ['what', 'how', 'when', 'which'], 2, '"박물관이 언제 여는지" → <b>when</b>.'],
  ],
},
{
  id: 'compare', icon: '📈', title: '비교급 · 최상급',
  summary: 'than → 비교급, the + 범위(in/of) → 최상급, as ~ as → 원급.',
  html: `
<h3>1. 원급 비교</h3>
<p>as + 원급 + as (~만큼 …한) — as <b>quickly</b> as possible</p>
<h3>2. 비교급</h3>
<ul><li>비교급 + than: higher <b>than</b>, more efficient <b>than</b></li>
<li>비교급 강조: <b>much, even, still, far, a lot</b> + 비교급 (very는 불가!)</li>
<li>the 비교급, the 비교급: The sooner, the better.</li></ul>
<h3>3. 최상급</h3>
<ul><li>the + 최상급 + in/of/among ~, 또는 that + 주어 + have ever p.p.</li>
<li>one of the + 최상급 + 복수명사</li>
<li>최상급 강조: by far, the very</li></ul>
<h3>4. 주의할 형태</h3>
<p>good/well-better-best, bad-worse-worst, many/much-more-most, little-less-least, few-fewer-fewest</p>
<div class="tip">💡 빈칸 뒤 than → 비교급, 빈칸 앞 the + 뒤 in/of/ever → 최상급, 앞뒤 as → 원급</div>`,
  cards: [
    ['as ___ as', '원급'],
    ['비교급 강조 부사', 'much, even, still, far, a lot (very X)'],
    ['the 비교급, the 비교급', '~할수록 더 …하다'],
    ['one of the + ?', '최상급 + 복수명사'],
    ['최상급 단서', 'the ___ in/of/among, ever'],
    ['few의 비교급', 'fewer (가산) / little → less (불가산)'],
    ['as soon as possible', '가능한 한 빨리'],
  ],
  qs: [
    ['This year\'s sales figures are ------- than last year\'s.', ['high', 'higher', 'highest', 'highly'], 1, 'than → 비교급 <b>higher</b>.'],
    ['Please respond to this survey as ------- as possible.', ['quick', 'quicker', 'quickly', 'quickest'], 2, 'as ~ as 원급, 동사 respond 수식 → 부사 <b>quickly</b>.'],
    ['Gracefield Hotel is the ------- hotel in the downtown area.', ['large', 'larger', 'largest', 'most large'], 2, 'the + 최상급 + in → <b>largest</b>.'],
    ['The new model is ------- more energy-efficient than the old one.', ['very', 'much', 'many', 'so'], 1, '비교급 강조 → <b>much</b> (very 불가).'],
    ['Dr. Moore is one of the most respected ------- in the field.', ['researcher', 'researchers', 'research', 'researching'], 1, 'one of the 최상급 + <b>복수명사</b>.'],
    ['The ------- you book your tickets, the cheaper they are.', ['early', 'earlier', 'earliest', 'most early'], 1, 'The 비교급, the 비교급 → <b>earlier</b>.'],
    ['This is the most ------- product we have ever developed.', ['innovate', 'innovative', 'innovation', 'innovatively'], 1, 'the most + 형용사 + 명사 → <b>innovative</b>.'],
    ['Our new printer uses ------- ink than previous models.', ['less', 'fewer', 'little', 'least'], 0, 'ink는 불가산 + than → <b>less</b>.'],
  ],
},
{
  id: 'subjunctive', icon: '🔮', title: '가정법 · 도치',
  summary: '가정법 시제 공식 + if 생략 도치(Should, Had, Were).',
  html: `
<h3>1. 가정법 공식</h3>
<table><tr><th>종류</th><th>if절</th><th>주절</th></tr>
<tr><td>가정법 과거 (현재 반대)</td><td>If + 주어 + 과거동사(were)</td><td>would/could + 동사원형</td></tr>
<tr><td>가정법 과거완료 (과거 반대)</td><td>If + 주어 + had p.p.</td><td>would/could + have p.p.</td></tr>
<tr><td>가정법 미래 (혹시라도)</td><td>If + 주어 + should + 동사원형</td><td>명령문 / will + 동사원형</td></tr></table>
<h3>2. if 생략 도치 (★토익 빈출)</h3>
<ul><li>If you should need help → <b>Should</b> you need help, please call us.</li>
<li>If I had known → <b>Had</b> I known, I would have come.</li>
<li>If I were you → <b>Were</b> I you, ...</li></ul>
<h3>3. 부정어 도치</h3>
<p>Never / Rarely / Seldom / Not only / Only + 부사구 + <b>조동사 + 주어</b> + 동사<br>
— <b>Not only</b> did sales increase, but profits also rose.</p>
<h3>4. 보어 도치</h3>
<p><b>Attached</b> is the agenda. / <b>Enclosed</b> are the documents. (주어는 뒤의 명사 → 수 일치 주의)</p>`,
  cards: [
    ['If + 과거, 주절?', 'would/could + 동사원형 (현재 반대)'],
    ['If + had p.p., 주절?', 'would/could + have p.p. (과거 반대)'],
    ['Should you need ~', 'If you should need의 도치 (혹시 ~하면)'],
    ['Had I known ~', 'If I had known의 도치'],
    ['Not only + ?', '조동사 + 주어 + 동사 (도치)'],
    ['Attached / Enclosed is(are) ~', '보어 도치: 뒤 명사에 수 일치'],
    ['가정법 과거의 be동사', '인칭 상관없이 were'],
  ],
  qs: [
    ['------- you have any further questions, please do not hesitate to contact me.', ['If', 'Should', 'Had', 'Were'], 1, 'If you should have의 도치 → <b>Should</b> you have (조동사 뒤 동사원형 have).'],
    ['If the company had invested earlier, it ------- more profit.', ['makes', 'would make', 'would have made', 'had made'], 2, '가정법 과거완료 → <b>would have made</b>.'],
    ['------- I known about the traffic, I would have left earlier.', ['If', 'Had', 'Should', 'Were'], 1, 'If I had known의 도치 → <b>Had</b> I known.'],
    ['If I ------- you, I would accept the job offer.', ['am', 'was being', 'were', 'had been'], 2, '가정법 과거: If I <b>were</b> you.'],
    ['------- is a copy of the revised contract for your review.', ['Attach', 'Attaching', 'Attached', 'To attach'], 2, '보어 도치: <b>Attached</b> is ~ (~이 첨부되어 있다).'],
    ['Not only ------- the new design attractive, but it is also very practical.', ['is', 'it is', 'does', 'being'], 0, 'Not only 도치: be동사 + 주어 → <b>is</b> the new design.'],
    ['If we received the materials today, we ------- the work by Friday.', ['can finish', 'could finish', 'could have finished', 'finished'], 1, '가정법 과거(received) → <b>could finish</b>.'],
    ['Rarely ------- such a positive response to a new product.', ['we have seen', 'have we seen', 'we saw', 'seen we have'], 1, '부정어 Rarely 문두 → 조동사 + 주어 도치: <b>have we seen</b>.'],
  ],
},
{
  id: 'adverb', icon: '⚡', title: '빈출 부사 (시간·빈도·강조)',
  summary: '의미와 쓰임이 정해진 부사 — 문맥과 시제 단서로 고르기.',
  html: `
<h3>1. 시간 부사</h3>
<ul><li><b>already</b>: 이미 (긍정문, 현재완료) / <b>yet</b>: 아직 (부정문·의문문, 문장 끝) / <b>still</b>: 여전히 (부정문에서는 not 앞)</li>
<li><b>recently / lately</b>: 최근에 (현재완료·과거) / <b>soon / shortly</b>: 곧 (미래) / <b>previously / formerly</b>: 이전에</li>
<li><b>once</b>: 한때 / <b>currently</b>: 현재 (현재·현재진행)</li></ul>
<h3>2. 수량·정도 부사</h3>
<ul><li><b>nearly / almost / approximately / roughly</b> + 숫자: 거의, 약</li>
<li><b>only / just</b>: 오직 / <b>at least</b>: 적어도 / <b>up to</b>: 최대</li>
<li><b>hardly / scarcely / barely</b>: 거의 ~않다 (부정어)</li></ul>
<h3>3. 의미 혼동 부사</h3>
<table><tr><td>hard 열심히 / hardly 거의 ~않는</td><td>late 늦게 / lately 최근에</td></tr>
<tr><td>high 높이 / highly 매우</td><td>near 가까이 / nearly 거의</td></tr>
<tr><td>close 가까이 / closely 면밀히</td><td>short 짧게 / shortly 곧</td></tr></table>
<h3>4. 빈출 콜로케이션</h3>
<p>highly recommended, closely monitor, strictly prohibited, newly renovated, fully refundable, readily available, conveniently located, temporarily closed, previously scheduled</p>`,
  cards: [
    ['already / yet / still', '이미(긍정) / 아직(부정·의문, 문미) / 여전히'],
    ['nearly / approximately + ?', '숫자 (거의, 약)'],
    ['hardly', '거의 ~않다 (부정의 의미)'],
    ['highly recommended', '적극 추천되는'],
    ['strictly prohibited', '엄격히 금지된'],
    ['shortly', '곧 (= soon)'],
    ['conveniently located', '편리하게 위치한'],
  ],
  qs: [
    ['The shipment has not arrived -------.', ['already', 'still', 'yet', 'soon'], 2, '부정문 끝 → <b>yet</b>.'],
    ['------- 300 people attended the annual charity event.', ['Approximately', 'Approximate', 'Approximation', 'Approximated'], 0, '숫자 수식 부사 → <b>Approximately</b>.'],
    ['Smoking is ------- prohibited inside the building.', ['strict', 'strictly', 'stricter', 'strictness'], 1, 'strictly prohibited: 엄격히 금지된.'],
    ['The restaurant is ------- located near the subway station.', ['convenient', 'conveniently', 'convenience', 'conveniences'], 1, 'conveniently located.'],
    ['Mr. Park has ------- completed the training program, so he can start work on Monday.', ['yet', 'already', 'still', 'ever'], 1, '긍정문 현재완료 "이미" → <b>already</b>.'],
    ['The new manager will arrive -------, so please wait in the lobby.', ['shortly', 'shortage', 'short', 'shorten'], 0, 'shortly = 곧.'],
    ['Ms. Kim is ------- regarded as an expert in international law.', ['high', 'highly', 'higher', 'height'], 1, 'highly regarded: 높이 평가받는. highly = 매우.'],
    ['Despite the price increase, demand for the product is ------- strong.', ['still', 'yet', 'already', 'ever'], 0, '"여전히" 강하다 → <b>still</b>.'],
  ],
},
{
  id: 'prep', icon: '📍', title: '전치사',
  summary: '시간·장소 전치사와 빈출 전치사 관용 표현.',
  html: `
<h3>1. 시간 전치사</h3>
<ul><li><b>at</b> + 시각 (at 3 p.m.) / <b>on</b> + 날짜·요일 (on May 5, on Monday) / <b>in</b> + 월·연도·계절 (in June, in 2025)</li>
<li><b>by</b>: ~까지 (완료) / <b>until</b>: ~까지 (계속)</li>
<li><b>for</b> + 기간(숫자) / <b>during</b> + 특정 기간 명사 / <b>within</b>: ~ 이내에</li>
<li><b>since</b>: ~ 이래로 / <b>prior to</b> = before / <b>following</b> = after</li></ul>
<h3>2. 장소·위치</h3>
<p>at(지점), in(공간 안), on(표면), between A and B, among(셋 이상), across, along, throughout(전역에), near, next to, opposite</p>
<h3>3. 기타 빈출 전치사</h3>
<ul><li>regarding / concerning / about: ~에 관하여</li>
<li>according to: ~에 따르면 / instead of: ~ 대신에 / along with: ~와 함께</li>
<li>as of + 날짜: ~부로 / effective + 날짜: ~부터 시행</li>
<li>except (for): ~을 제외하고 / beyond: ~을 넘어서 / throughout: ~ 내내</li></ul>
<div class="tip">💡 by(마감, 한 번 완료: submit by Friday) vs until(지속: stay until Friday)</div>`,
  cards: [
    ['by vs until', 'by = 완료 기한 / until = 계속'],
    ['for vs during', 'for + 숫자 기간 / during + 특정 기간 명사'],
    ['within', '~ 이내에 (within 30 days)'],
    ['prior to', '~ 이전에 (= before)'],
    ['regarding / concerning', '~에 관하여'],
    ['as of + 날짜', '~부로, ~ 현재'],
    ['throughout', '~ 내내, 도처에'],
  ],
  qs: [
    ['All expense reports must be submitted ------- Friday.', ['until', 'by', 'since', 'during'], 1, '제출 마감(완료) → <b>by</b>.'],
    ['The store will be closed ------- the holiday weekend.', ['while', 'for', 'during', 'within'], 2, '특정 기간 명사(the holiday weekend) → <b>during</b>.'],
    ['Refunds are available ------- 30 days of purchase.', ['within', 'among', 'since', 'until'], 0, '30일 이내 → <b>within</b>.'],
    ['Please read the safety instructions ------- using the machine.', ['prior to', 'because of', 'instead', 'except'], 0, '사용 "전에" → <b>prior to</b> + -ing.'],
    ['------- the latest report, sales rose by 15 percent.', ['Instead of', 'According to', 'In spite of', 'Prior to'], 1, '보고서에 따르면 → <b>According to</b>.'],
    ['The museum will remain open ------- 9 p.m. on weekends.', ['by', 'until', 'within', 'for'], 1, '계속 열려 있음 → <b>until</b>.'],
    ['Mr. Silva has worked at the firm ------- 2015.', ['for', 'since', 'during', 'from'], 1, '현재완료 + 과거시점 → <b>since</b>.'],
    ['The new policy will be applied ------- all departments.', ['throughout', 'between', 'among', 'beside'], 0, '전 부서에 걸쳐 → <b>throughout</b>.'],
  ],
},
{
  id: 'coord', icon: '⚖️', title: '등위·상관접속사',
  summary: '짝꿍 표현을 통째로 암기 (both A and B ...).',
  html: `
<h3>1. 상관접속사</h3>
<table><tr><td>both A and B</td><td>A와 B 둘 다 (복수 취급)</td></tr>
<tr><td>either A or B</td><td>A 또는 B 둘 중 하나 (B에 수 일치)</td></tr>
<tr><td>neither A nor B</td><td>A도 B도 아닌 (B에 수 일치)</td></tr>
<tr><td>not only A but (also) B</td><td>A뿐만 아니라 B도 (= B as well as A, B에 수 일치)</td></tr>
<tr><td>not A but B</td><td>A가 아니라 B</td></tr>
<tr><td>whether A or B</td><td>A이든 B이든</td></tr></table>
<h3>2. 등위접속사</h3>
<p>and, but, or, so, yet — <b>같은 형태</b>(병렬 구조)를 연결: quickly <b>and</b> accurately / to review <b>and</b> (to) sign</p>
<div class="tip">💡 빈칸 앞에 both → and, either → or, neither → nor, not only → but also 를 바로 찾아라!</div>`,
  cards: [
    ['both A ___ B', 'and (복수 취급)'],
    ['either A ___ B', 'or (B에 수 일치)'],
    ['neither A ___ B', 'nor'],
    ['not only A but also B', 'A뿐만 아니라 B도 (B에 수 일치)'],
    ['B as well as A', 'A뿐만 아니라 B도 (B에 수 일치)'],
    ['병렬 구조', '등위접속사 앞뒤는 같은 품사·형태'],
    ['not A but B', 'A가 아니라 B'],
  ],
  qs: [
    ['The position requires both technical skills ------- leadership experience.', ['or', 'nor', 'and', 'but'], 2, 'both A <b>and</b> B.'],
    ['You can pay either by credit card ------- by bank transfer.', ['and', 'or', 'nor', 'but'], 1, 'either A <b>or</b> B.'],
    ['Neither the manager ------- his assistant was available for comment.', ['or', 'and', 'nor', 'but'], 2, 'neither A <b>nor</b> B.'],
    ['The new laptop is not only lighter ------- more powerful than the previous model.', ['and', 'but also', 'or', 'as well'], 1, 'not only A <b>but also</b> B.'],
    ['Please complete the survey quickly and -------.', ['accurate', 'accuracy', 'accurately', 'more accurate'], 2, '병렬구조: quickly and <b>accurately</b> (부사-부사).'],
    ['------- the sales team nor the marketing team met their targets.', ['Either', 'Neither', 'Both', 'Not only'], 1, '뒤에 nor → <b>Neither</b>.'],
    ['The workshop is open to all staff, ------- registration is required.', ['but', 'or', 'nor', 'either'], 0, '"참석 가능하지만 등록 필요" 대조 → <b>but</b>.'],
    ['Interns will learn ------- to analyze data but also to present findings.', ['both', 'either', 'not only', 'neither'], 2, 'but also와 짝 → <b>not only</b>.'],
  ],
},
{
  id: 'det', icon: '🔢', title: '한정사 · 수량 표현',
  summary: '뒤에 오는 명사가 단수·복수·불가산인지 확인.',
  html: `
<h3>1. 수량 형용사</h3>
<table><tr><th>+ 단수 가산명사</th><td>each, every, another, a/an, one</td></tr>
<tr><th>+ 복수 가산명사</th><td>many, (a) few, several, various, a number of, both, numerous, a variety of</td></tr>
<tr><th>+ 불가산명사</th><td>much, (a) little, a great deal of, an amount of</td></tr>
<tr><th>+ 복수/불가산 둘 다</th><td>all, most, some, any, a lot of, plenty of, more</td></tr></table>
<h3>2. 대표 불가산명사 (a/an X, 복수형 X)</h3>
<p>information, equipment, furniture, advice, luggage/baggage, merchandise, machinery, access, research, feedback, clothing</p>
<h3>3. of the 구문</h3>
<ul><li>each of the + 복수명사 + 단수동사</li>
<li>one of the + 복수명사 + 단수동사</li>
<li>most of / some of / all of + the + 명사 → 명사에 수 일치</li></ul>
<div class="tip">💡 every + 숫자 + 복수명사 = ~마다 (every three months)</div>`,
  cards: [
    ['each / every / another + ?', '단수 가산명사'],
    ['many / several / various + ?', '복수 가산명사'],
    ['much / little + ?', '불가산명사'],
    ['대표 불가산명사', 'information, equipment, furniture, advice, merchandise, feedback'],
    ['each of the + ?', '복수명사 + 단수동사'],
    ['every three months', '3개월마다'],
    ['a few vs few', 'a few 약간 있는 / few 거의 없는 (복수명사)'],
  ],
  qs: [
    ['------- employee must attend the orientation session.', ['All', 'Every', 'Many', 'Several'], 1, '단수명사 employee → <b>Every</b>.'],
    ['We received ------- useful feedback from customers.', ['many', 'a few', 'much', 'several'], 2, 'feedback은 불가산 → <b>much</b>.'],
    ['------- of the participants received a certificate.', ['Every', 'Each', 'Another', 'Much'], 1, 'Each of the + 복수명사. (Every of 불가)'],
    ['The store sells ------- kitchen appliances.', ['various', 'every', 'much', 'a little'], 0, '복수명사 appliances → <b>various</b>.'],
    ['The office will purchase new ------- next month.', ['furnitures', 'furniture', 'a furniture', 'furnishing'], 1, 'furniture는 불가산 → 복수형·관사 불가.'],
    ['The air filters should be replaced every six -------.', ['month', 'months', 'monthly', 'month\'s'], 1, 'every + 숫자 + <b>복수명사</b>.'],
    ['Only ------- tickets are left for tonight\'s performance, so book now.', ['a little', 'much', 'a few', 'little'], 2, '복수 가산명사 + "몇 장 남음" → <b>a few</b>.'],
    ['Please take ------- brochure on your way out.', ['another', 'other', 'others', 'the others'], 0, '단수명사 brochure 앞 → <b>another</b>(또 하나의).'],
  ],
},
];
