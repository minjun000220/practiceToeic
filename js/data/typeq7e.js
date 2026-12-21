/* 유형별 연습 추가 문제 — Part 7 (5) 고급: 채팅 7세트 + 단일 지문 10세트 */
var TYPEQ = window.TYPEQ || [];
{
const C = (who, t, msg) => `<p class="chat-line"><b>${who} [${t}]</b> ${msg}</p>`;
const MEAN = (t, who, p, q) => `At ${t}, what does ${who} most likely mean when ${p} writes, "${q}"?`;
const INS = (s, a, exp) => ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "' + s + '"', ['[1]', '[2]', '[3]', '[4]'], a, exp, 'insert'];
const M = n => ` — [${n}] — `;
TYPEQ.push({ id: 'tq7e', p7: [
// ---------- 채팅 (고급) ----------
{ lv: 3, ps: [{ type: 'Online Chat Discussion', title: '', html:
  C('Beatrice Kwan', '9:12 A.M.', 'Legal flagged clause 7 in the Norland contract. They say the liability cap is too low.') +
  C('Henry Osgood', '9:14 A.M.', 'Norland won\'t budge on that. We pushed twice during negotiations.') +
  C('Beatrice Kwan', '9:15 A.M.', 'Then we may need to offset the risk another way. Insurance, maybe?') +
  C('Farah Siddiqui', '9:18 A.M.', 'I can get a quote from our broker today. It won\'t be cheap, though.') +
  C('Henry Osgood', '9:19 A.M.', 'Cheaper than walking away from a three-year deal.') }], qs: [
  [MEAN('9:14 A.M.', 'Mr. Osgood', 'he', 'Norland won\'t budge on that'), ['Norland is unlikely to change the clause.', 'Norland has not read the contract.', 'Norland wants to end the negotiations.', 'Norland will pay for insurance.'], 0, 'budge = 양보하다 → 바꿀 가능성 낮음.', 'intent'],
  [MEAN('9:19 A.M.', 'Mr. Osgood', 'he', 'Cheaper than walking away from a three-year deal'), ['The cost of insurance is worth accepting.', 'The contract should be canceled.', 'The deal is too expensive.', 'Insurance quotes are usually low.'], 0, '보험료가 비싸도 계약 포기보다 낫다.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Lucas Brandt', '6:42 P.M.', 'Just landed. The keynote speaker\'s slides never arrived, did they?') +
  C('Mei Takahashi', '6:44 P.M.', 'They did, an hour ago. But the file is from last year\'s conference.') +
  C('Lucas Brandt', '6:45 P.M.', 'You\'re kidding.') +
  C('Mei Takahashi', '6:47 P.M.', 'I\'ve e-mailed her assistant. If we don\'t hear back by 9, I\'ll draft a title slide and she can speak without the rest.') +
  C('Lucas Brandt', '6:48 P.M.', 'That\'s a last resort, but I see your point.') }], qs: [
  [MEAN('6:45 P.M.', 'Mr. Brandt', 'he', 'You\'re kidding'), ['He is dismayed by the news.', 'He thinks Ms. Takahashi is joking about his flight.', 'He finds the slides amusing.', 'He did not hear the message.'], 0, '황당함·실망 표현.', 'intent'],
  [MEAN('6:48 P.M.', 'Mr. Brandt', 'he', 'That\'s a last resort, but I see your point'), ['He reluctantly accepts the backup plan.', 'He rejects the plan completely.', 'He wants to cancel the keynote.', 'He will create the slides himself.'], 0, '최후의 수단이지만 수긍.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'Online Chat Discussion', title: '', html:
  C('Gavin Price', '1:05 P.M.', 'Q3 returns on the Atlas backpack are up 40 percent. Most cite a broken zipper.') +
  C('Selin Arda', '1:07 P.M.', 'We changed zipper suppliers in June.') +
  C('Gavin Price', '1:08 P.M.', 'That can\'t be a coincidence.') +
  C('Selin Arda', '1:10 P.M.', 'I\'ll pull the inspection reports. If the new supplier is the cause, we revert immediately.') +
  C('Gavin Price', '1:11 P.M.', 'Do that. And hold the next shipment until we know.') }], qs: [
  [MEAN('1:08 P.M.', 'Mr. Price', 'he', 'That can\'t be a coincidence'), ['He suspects the new supplier caused the problem.', 'He thinks the returns are unrelated to quality.', 'He believes the June sales were unusual.', 'He doubts the return figures.'], 0, '공급업체 변경과 반품 증가를 연결.', 'intent'],
  [MEAN('1:11 P.M.', 'Mr. Price', 'he', 'Do that'), ['He approves Ms. Arda\'s plan.', 'He wants Ms. Arda to stop working.', 'He will contact the supplier himself.', 'He disagrees with reverting.'], 0, '계획 승인.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Rosa Delgado', '11:20 A.M.', 'The city wants an updated site plan before they\'ll issue the permit.') +
  C('Isaac Wren', '11:22 A.M.', 'Again? We revised it in March.') +
  C('Rosa Delgado', '11:23 A.M.', 'The new zoning rules took effect in May. The setback from the street is now 6 meters.') +
  C('Isaac Wren', '11:25 A.M.', 'Ours is 5. That\'s going to eat into the parking area.') +
  C('Rosa Delgado', '11:26 A.M.', 'Afraid so. I\'ll ask the architect to rework it this week.') }], qs: [
  [MEAN('11:22 A.M.', 'Mr. Wren', 'he', 'Again?'), ['He is frustrated about revising the plan once more.', 'He did not hear Ms. Delgado.', 'He wants to submit the same plan.', 'He is pleased with the city\'s request.'], 0, '또? → 반복 수정에 대한 불만.', 'intent'],
  [MEAN('11:26 A.M.', 'Ms. Delgado', 'she', 'Afraid so'), ['She agrees the parking area will be reduced.', 'She is afraid of the city officials.', 'She thinks the permit will be denied.', 'She disagrees with Mr. Wren.'], 0, '유감이지만 그렇다(주차 공간 축소).', 'intent'] ] },
{ lv: 3, ps: [{ type: 'Online Chat Discussion', title: '', html:
  C('Nathan Kerr', '4:02 P.M.', 'Survey results are in: 62 percent of staff prefer a four-day compressed week.') +
  C('Yuki Hara', '4:04 P.M.', 'That\'s hardly a landslide.') +
  C('Nathan Kerr', '4:05 P.M.', 'True, but customer support would struggle with Friday coverage regardless.') +
  C('Yuki Hara', '4:07 P.M.', 'Then a pilot in one department first? Engineering, say.') +
  C('Nathan Kerr', '4:08 P.M.', 'Now you\'re talking.') }], qs: [
  [MEAN('4:04 P.M.', 'Ms. Hara', 'she', 'That\'s hardly a landslide'), ['The level of support is not overwhelming.', 'The survey had technical problems.', 'Most staff oppose the idea.', 'The results were surprising.'], 0, '압도적이지 않다.', 'intent'],
  [MEAN('4:08 P.M.', 'Mr. Kerr', 'he', 'Now you\'re talking'), ['He likes Ms. Hara\'s suggestion.', 'He wants Ms. Hara to speak louder.', 'He thinks engineering should be consulted.', 'He wants to end the conversation.'], 0, '이제야 말이 통한다 = 제안에 찬성.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Clara Voss', '8:31 A.M.', 'Morning. Did the Ellison shipment clear customs?') +
  C('Pedro Alves', '8:40 A.M.', 'Partially. Two pallets are being held for additional documentation.') +
  C('Clara Voss', '8:41 A.M.', 'Which two? If it\'s the display units, the store opening is in jeopardy.') +
  C('Pedro Alves', '8:43 A.M.', 'Shelving only. The displays are on their way.') +
  C('Clara Voss', '8:44 A.M.', 'Phew. We can work around that.') }], qs: [
  [MEAN('8:40 A.M.', 'Mr. Alves', 'he', 'Partially'), ['Only part of the shipment has been released.', 'The shipment is partly damaged.', 'He has partly finished the paperwork.', 'He partially agrees with Ms. Voss.'], 0, '일부만 통관.', 'intent'],
  [MEAN('8:44 A.M.', 'Ms. Voss', 'she', 'We can work around that'), ['The delay will not seriously affect the opening.', 'She will rebuild the shelving herself.', 'The store opening must be postponed.', 'She wants the displays returned.'], 0, '선반은 대처 가능.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'Online Chat Discussion', title: '', html:
  C('Abel Moreno', '2:30 P.M.', 'The client loved the redesign but wants it live by the 1st instead of the 15th.') +
  C('Tanya Ruiz', '2:32 P.M.', 'Two weeks earlier? Testing alone takes ten days.') +
  C('Abel Moreno', '2:33 P.M.', 'They\'d pay a rush fee.') +
  C('Tanya Ruiz', '2:36 P.M.', 'Money isn\'t the issue. I\'d need two more developers, and everyone\'s booked.') +
  C('Abel Moreno', '2:37 P.M.', 'Fair enough. I\'ll see if they can live with launching the main pages first.') }], qs: [
  [MEAN('2:36 P.M.', 'Ms. Ruiz', 'she', 'Money isn\'t the issue'), ['A lack of staff is the real problem.', 'The rush fee is too low.', 'The client has not paid yet.', 'She does not care about the budget.'], 0, '인력 부족이 진짜 문제.', 'intent'],
  [MEAN('2:37 P.M.', 'Mr. Moreno', 'he', 'Fair enough'), ['He accepts Ms. Ruiz\'s explanation.', 'He thinks the fee is fair.', 'He will hire two developers.', 'He believes the deadline is reasonable.'], 0, '설명 수긍.', 'intent'] ] },
// ---------- 단일 지문 (고급) ----------
{ lv: 3, ps: [{ type: 'Article', title: 'Port Authority Approves Terminal Expansion', html: `<p>The Bellmore Port Authority voted on Tuesday to approve a $340 million expansion of its container terminal, ending nearly two years of debate.${M(1)}The project will lengthen the main pier by 400 meters and add four cranes capable of servicing the largest cargo vessels now in operation.${M(2)}</p><p>Critics had argued that increased truck traffic would strain local roads.${M(3)}In response, the authority has committed to building a dedicated freight corridor connecting the terminal directly to the highway.${M(4)}Construction is slated to begin in the spring and conclude within three years.</p>` }], qs: [
  ['What is NOT mentioned about the expansion?', ['It will create 1,200 permanent jobs.', 'It will lengthen a pier.', 'It will add cranes.', 'It was debated for about two years.'], 0, '일자리 수치 없음.', 'notTrue'],
  INS('Residents of the nearby Eastfield neighborhood had been especially vocal on this point.', 2, '비판(교통) 직후 [3].'),
  ['The word "slated" in paragraph 2, line 3, is closest in meaning to', ['scheduled', 'criticized', 'covered', 'estimated'], 0, 'be slated to = ~할 예정이다.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Memo', title: 'To: All Regional Managers / From: Diane Corbett, COO / Re: Expense reporting', html: `<p>An internal audit found that roughly one in five expense reports submitted last quarter lacked adequate documentation.${M(1)}Effective immediately, receipts must be uploaded for every expense over $25, and reports must be filed within 14 days of the expense.${M(2)}</p><p>Reports that do not comply will be returned unpaid.${M(3)}I recognize that this adds a step for busy staff, but these measures are essential to maintaining our compliance with tax regulations.${M(4)}</p>` }], qs: [
  ['What is NOT a new requirement described in the memo?', ['Managers must approve every expense in advance.', 'Receipts are needed for expenses over $25.', 'Reports must be filed within 14 days.', 'Noncompliant reports will not be paid.'], 0, '사전 승인 요구 없음.', 'notTrue'],
  INS('Finance staff will be available to answer questions about the new rules.', 3, '맺음 문장 뒤 [4] — 지원 안내.'),
  ['The word "adequate" in paragraph 1, line 2, is closest in meaning to', ['sufficient', 'accurate', 'average', 'official'], 0, 'adequate = 충분한.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Press Release', title: 'Verity Labs Names New Chief Scientist', html: `<p>Verity Labs announced today that Dr. Anika Rao will become its chief scientist on August 1, succeeding Dr. Paul Lindqvist, who is retiring after 22 years with the company.${M(1)}Dr. Rao joined Verity in 2014 as a research associate and has since led the development of two of its best-selling diagnostic kits.${M(2)}</p><p>Before joining Verity, Dr. Rao completed her doctorate at Halden University.${M(3)}Dr. Lindqvist will remain with the company in an advisory role through the end of the year.${M(4)}</p>` }], qs: [
  ['What is NOT stated about Dr. Rao?', ['She previously worked at a competitor.', 'She joined Verity in 2014.', 'She studied at Halden University.', 'She led the development of diagnostic kits.'], 0, '경쟁사 근무 언급 없음.', 'notTrue'],
  INS('This arrangement is intended to ensure a smooth transition.', 3, '전임자 자문 역할 직후 [4].'),
  ['The word "succeeding" in paragraph 1, line 2, is closest in meaning to', ['replacing', 'achieving', 'following behind', 'prospering'], 0, 'succeed A = A의 뒤를 잇다.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Retailers Rethink Self-Checkout', html: `<p>After a decade of rapid growth, self-checkout machines are being scaled back at several major retailers.${M(1)}Executives cite higher-than-expected losses from scanning errors and theft, as well as customer frustration with machines that frequently require staff assistance.${M(2)}</p><p>Some chains are limiting self-checkout to customers buying fifteen items or fewer, while others are removing machines entirely from smaller stores.${M(3)}Analysts note, however, that the technology is unlikely to disappear, as labor costs continue to rise.${M(4)}</p>` }], qs: [
  ['What is NOT given as a reason for reducing self-checkout?', ['High maintenance costs', 'Scanning errors', 'Theft', 'Customer frustration'], 0, '유지보수 비용 없음.', 'notTrue'],
  INS('Instead, they are reassigning those employees to staffed checkout lanes.', 2, '기계 철거 직후 [3] — Instead.'),
  ['The word "cite" in paragraph 1, line 2, is closest in meaning to', ['point to', 'quote exactly', 'summon', 'praise'], 0, 'cite = 이유로 들다.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Letter', title: 'Dear Ms. Ferraro,', html: `<p>On behalf of the Whitcombe Foundation, I am pleased to inform you that your organization\'s application for a community arts grant has been approved in the amount of $18,000.${M(1)}This is somewhat less than the $25,000 you requested, reflecting the unusually large number of applications we received this cycle.${M(2)}</p><p>Funds will be disbursed in two equal installments, the second contingent upon receipt of a mid-year progress report.${M(3)}Please sign and return the enclosed agreement by March 1.${M(4)}</p><p>Sincerely,<br>Gregory Haines, Program Director</p>` }], qs: [
  ['What is NOT true about the grant?', ['It is the full amount requested.', 'It totals $18,000.', 'It will be paid in two parts.', 'It requires a progress report.'], 0, '요청액보다 적음.', 'notTrue'],
  INS('We nonetheless believe your project will make a meaningful contribution to the community.', 1, '감액 설명 직후 [2] — nonetheless.'),
  ['The word "contingent" in paragraph 2, line 1, is closest in meaning to', ['dependent', 'sudden', 'temporary', 'grouped'], 0, 'contingent upon = ~에 달린.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Web Page', title: 'Linden Coworking — House Rules', html: `<p>Members may reserve meeting rooms for up to four hours per day through the member portal.${M(1)}Rooms not claimed within 15 minutes of the reservation start time are released to other members.${M(2)}Guests are welcome but must be registered at the front desk and accompanied by a member at all times.${M(3)}Phone calls should be taken in the designated booths rather than in the open work area.${M(4)}</p>` }], qs: [
  ['What is NOT stated in the house rules?', ['Guests must pay a daily fee.', 'Meeting rooms can be reserved online.', 'Unclaimed reservations are released.', 'Calls should be made in booths.'], 0, '게스트 요금 없음.', 'notTrue'],
  INS('Members who repeatedly fail to show up may lose booking privileges for a month.', 1, '미사용 예약 해제 직후 [2].'),
  ['The word "claimed" in paragraph 1 is closest in meaning to', ['occupied', 'asserted', 'demanded', 'purchased'], 0, '예약을 차지(사용)하다.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Orchard Growers Turn to Drones', html: `<p>Apple growers in the Calder Valley are increasingly using drones to monitor their orchards.${M(1)}Equipped with thermal cameras, the drones can detect irrigation problems and early signs of disease well before they are visible from the ground.${M(2)}Growers say the technology has reduced water use by up to 20 percent, though the upfront cost—often more than $15,000—remains prohibitive for smaller farms.${M(3)}</p><p>Some growers have begun sharing drones through local cooperatives.${M(4)}</p>` }], qs: [
  ['What is NOT mentioned as a benefit of the drones?', ['Faster harvesting of fruit', 'Detecting irrigation problems', 'Spotting disease early', 'Reducing water use'], 0, '수확 속도 언급 없음.', 'notTrue'],
  INS('This early warning allows growers to treat affected trees before problems spread.', 1, '조기 발견 기능 직후 [2].'),
  ['The word "prohibitive" in paragraph 1 is closest in meaning to', ['too expensive', 'illegal', 'unnecessary', 'dangerous'], 0, 'prohibitive (비용) = 엄두를 못 낼 만큼 비싼.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'E-mail', title: 'To: Supplier Partners / From: Ondine Cosmetics Procurement / Subject: Packaging standards', html: `<p>Beginning with orders placed after January 1, Ondine will require all suppliers to use packaging that is at least 50 percent recycled material. Suppliers must provide certification from an accredited third party. Partners unable to meet this standard by the deadline should contact procurement to discuss a transition plan; failure to do so may affect future contract renewals.</p>` }], qs: [
  ['What is NOT stated in the e-mail?', ['Ondine will pay for new packaging.', 'Packaging must be at least half recycled material.', 'Third-party certification is required.', 'Suppliers can request a transition plan.'], 0, '비용 부담 언급 없음.', 'notTrue'],
  ['The word "accredited" in line 2 is closest in meaning to', ['officially recognized', 'well paid', 'recently founded', 'foreign'], 0, 'accredited = 공인된.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Review', title: 'Restaurant Review: Saltmarsh', html: `<p>Saltmarsh, the latest venture from chef Owen Tallis, occupies a converted boathouse on the harbor. The seasonal menu leans heavily on local seafood, and the scallops with brown butter are a standout. Service, while attentive, was occasionally slow on a busy Saturday. Prices are steep, but the setting and the quality of the cooking largely justify them.</p>` }], qs: [
  ['What is NOT mentioned in the review?', ['The restaurant offers live music.', 'The building used to be a boathouse.', 'The menu changes with the seasons.', 'Service was sometimes slow.'], 0, '라이브 음악 없음.', 'notTrue'],
  ['The word "steep" in line 4 is closest in meaning to', ['high', 'sharp', 'sloped', 'unfair'], 0, 'steep prices = 비싼 가격.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Notice', title: 'Tenant Notice — Fire Alarm Testing', html: `<p>The building\'s fire alarm system will undergo its annual inspection on Wednesday, October 16, between 10 A.M. and 2 P.M. Alarms will sound intermittently during this period; tenants need not evacuate unless instructed by building staff. Inspectors may need brief access to individual suites to test smoke detectors, and tenants are asked to ensure someone is present to admit them.</p>` }], qs: [
  ['What is NOT true according to the notice?', ['Tenants must leave the building during the test.', 'The inspection happens once a year.', 'Alarms will sound at times.', 'Inspectors may enter suites.'], 0, '지시 없으면 대피 불필요.', 'notTrue'],
  ['The word "intermittently" in line 2 is closest in meaning to', ['on and off', 'loudly', 'constantly', 'briefly once'], 0, '간헐적으로.', 'vocab'] ] },
]});
}
