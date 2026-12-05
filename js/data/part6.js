/* =========================================================
 * Part 6 장문 빈칸 채우기
 * 지문의 {1}~{4}가 빈칸. qs: [보기, 정답, 해설, 유형]
 * 유형: 문법 / 어휘 / 접속부사 / 문장 삽입
 * ========================================================= */
const PART6 = [
{
  id: 'p6-1', type: 'E-mail', title: 'To: All Staff / Subject: Office Renovation',
  text: `<p>Dear Staff,</p>
<p>Please be advised that the third floor of our building will be {1} starting Monday, April 8. During this time, all employees working on that floor will temporarily move to the conference rooms on the fifth floor.</p>
<p>{2}. Please pack your personal items in the boxes provided by Friday afternoon. The moving company will transport the boxes over the weekend.</p>
<p>We expect the work to be completed {3} three weeks. We apologize for any inconvenience and appreciate your {4} during this period.</p>
<p>Sincerely,<br>Facilities Management</p>`,
  qs: [
    [['renovate', 'renovated', 'renovating', 'renovation'], 1, 'will be + p.p. (수동태): 3층이 "보수되는" 것 → <b>renovated</b>.', '문법'],
    [['The new carpet was chosen by a committee of employees', 'Boxes and labels will be delivered to your desk on Wednesday', 'The cafeteria will offer a discount next month', 'Parking spaces are assigned on a first-come basis'], 1, '다음 문장 "제공된 상자에 짐을 싸라"와 자연스럽게 연결 → 상자와 라벨이 수요일에 배달된다.', '문장 삽입'],
    [['within', 'among', 'since', 'until'], 0, '"3주 이내에" 완료 → <b>within</b>.', '어휘'],
    [['patience', 'patient', 'patiently', 'patients'], 0, '소유격 your 뒤 → 명사 <b>patience</b>(인내).', '문법'],
  ],
},
{
  id: 'p6-2', type: 'Advertisement', title: 'Greenfield Fitness Center',
  text: `<p>Looking for a convenient place to stay in shape? Greenfield Fitness Center has just opened its doors on Maple Avenue!</p>
<p>Our {1} facility features the latest exercise equipment, a heated indoor pool, and spacious locker rooms. Certified trainers are available to help you design a workout plan that {2} your personal goals.</p>
<p>{3}, members who sign up before June 30 will receive their first month free. {4}. Visit www.greenfieldfit.com or stop by the front desk to learn more.</p>`,
  qs: [
    [['modern', 'modernly', 'modernize', 'modernity'], 0, '명사 facility 앞 → 형용사 <b>modern</b>.', '문법'],
    [['suits', 'suit', 'suiting', 'to suit'], 0, '관계절 that의 동사, 선행사 a workout plan(단수) → <b>suits</b>.', '문법'],
    [['However', 'In addition', 'Otherwise', 'Instead'], 1, '앞서 시설 장점을 소개한 뒤 추가 혜택 → <b>In addition</b>(게다가).', '접속부사'],
    [['This special offer cannot be combined with other discounts', 'Our trainers studied at top universities', 'The pool will be closed for cleaning', 'Membership fees were reduced last year'], 0, '앞의 무료 혜택(special offer)에 대한 조건 설명이 자연스럽다.', '문장 삽입'],
  ],
},
{
  id: 'p6-3', type: 'Letter', title: 'Dear Mr. Watanabe,',
  text: `<p>Thank you for your recent order from Hillside Office Supplies. Unfortunately, the ergonomic chairs you requested are {1} out of stock.</p>
<p>Our supplier has informed us that a new shipment will arrive on May 15. We can send your chairs as soon as they {2}. {3}.</p>
<p>If you would prefer not to wait, we would be happy to issue a full refund. Please let us know your decision by replying to this letter or calling our customer service team at 555-0182. We {4} regret any inconvenience this may cause.</p>
<p>Best regards,<br>Linda Moore, Customer Service Manager</p>`,
  qs: [
    [['current', 'currently', 'currency', 'currents'], 1, 'be동사와 형용사구(out of stock) 사이 → 부사 <b>currently</b>.', '문법'],
    [['arrive', 'will arrive', 'arrived', 'arriving'], 0, '시간 부사절(as soon as)에서는 미래 대신 현재 → <b>arrive</b>.', '문법'],
    [['As a token of our apology, shipping will be free of charge', 'The chairs come in five different colors', 'Our store is located near the train station', 'Thank you for applying for the position'], 0, '배송 지연 안내 후 사과의 의미로 무료 배송 제공 → 문맥상 가장 자연스럽다.', '문장 삽입'],
    [['sincere', 'sincerely', 'sincerity', 'more sincere'], 1, '동사 regret 수식 → 부사 <b>sincerely</b>.', '문법'],
  ],
},
{
  id: 'p6-4', type: 'Notice', title: 'Notice to All Tenants',
  text: `<p>The management office would like to remind all tenants that the building's water supply will be shut off on Thursday, from 9 A.M. to 1 P.M. This is necessary {1} the installation of new water pipes.</p>
<p>We recommend that you {2} enough water for drinking and cooking before 9 A.M. {3}, the elevators will operate as usual.</p>
<p>{4}. If you have any questions, please contact the management office at extension 100.</p>`,
  qs: [
    [['because', 'for', 'although', 'so that'], 1, '뒤에 명사구(the installation) → 전치사 <b>for</b>(~을 위해).', '문법'],
    [['store', 'stores', 'stored', 'storing'], 0, 'recommend that + 주어 + (should) <b>동사원형</b>.', '문법'],
    [['Therefore', 'However', 'For example', 'As a result'], 1, '물이 끊기지만 엘리베이터는 정상 운행 → 대조 <b>However</b>.', '접속부사'],
    [['We appreciate your cooperation with this important upgrade', 'The new pipes were made in Germany', 'Rent is due on the first of the month', 'A new gym will open on the first floor'], 0, '공지 마무리로 협조에 대한 감사 표현이 자연스럽다.', '문장 삽입'],
  ],
},
{
  id: 'p6-5', type: 'Article', title: 'Local Bakery Expands',
  text: `<p>Sunrise Bakery, a family-owned business that has served the Riverside community for over 20 years, will open its second location next month. The new store, {1} on Oak Street, will be twice the size of the original shop.</p>
<p>Owner Maria Santos said the expansion was made possible by the {2} popularity of the bakery's whole-grain breads. "Our customers have been asking for more seating," she said. {3}.</p>
<p>The new location will also offer cooking classes on weekends. Those {4} in attending can register on the bakery's website.</p>`,
  qs: [
    [['locate', 'located', 'locating', 'location'], 1, '앞의 명사(The new store)를 뒤에서 수식, "위치한" → 과거분사 <b>located</b>.', '문법'],
    [['grow', 'growth', 'growing', 'grows'], 2, '명사 popularity 수식 + "커지고 있는" → 현재분사 <b>growing</b>.', '문법'],
    [['"The new store will have room for 60 guests."', '"We are closing the original shop."', '"Our prices will go up next year."', '"I started baking when I was ten."'], 0, '좌석을 더 원했다는 말 뒤에 새 매장 수용 인원 언급이 자연스럽다.', '문장 삽입'],
    [['interest', 'interesting', 'interested', 'interests'], 2, 'Those (who are) interested in: ~에 관심 있는 사람들 → <b>interested</b>.', '문법'],
  ],
},
{
  id: 'p6-6', type: 'Memo', title: 'MEMO — From: Jason Park, HR Director',
  text: `<p>Starting next month, Velo Tech will introduce a new flexible working policy. Employees will be allowed to work from home up to two days per week, {1} their managers approve the arrangement.</p>
<p>To apply, please complete the request form available on the company intranet and submit it to your supervisor. {2}. All requests will be reviewed within five business days.</p>
<p>We believe this policy will improve work-life balance and increase {3}. We will {4} the policy after six months and make adjustments based on your feedback.</p>`,
  qs: [
    [['provided that', 'despite', 'in case of', 'whereas'], 0, '뒤에 절 + "관리자가 승인한다면" 조건 → <b>provided that</b>.', '어휘'],
    [['Please indicate which days you would prefer to work remotely', 'The cafeteria menu changes weekly', 'Our sales grew by 10 percent last year', 'The office will be painted next week'], 0, '신청서 작성 안내 뒤 원하는 요일 기재 요청이 자연스럽다.', '문장 삽입'],
    [['productive', 'productively', 'productivity', 'produce'], 2, 'increase의 목적어 → 명사 <b>productivity</b>.', '문법'],
    [['evaluate', 'evaluation', 'evaluated', 'evaluating'], 0, 'will + 동사원형 → <b>evaluate</b>.', '문법'],
  ],
},
{
  id: 'p6-7', type: 'E-mail', title: 'Subject: Conference Registration Confirmation',
  text: `<p>Dear Ms. Alvarez,</p>
<p>Thank you for registering for the International Marketing Conference, which will be held at the Bayview Convention Center from October 12 to 14. Your registration has been {1}.</p>
<p>Your conference pass will be available for pickup at the registration desk on the first day. Please bring a photo ID. {2}, you may download the conference app to view the full schedule of sessions.</p>
<p>{3}. Special room rates are available at three nearby hotels for conference participants. Please mention the conference when you {4} a reservation.</p>
<p>We look forward to seeing you in October.</p>`,
  qs: [
    [['confirm', 'confirmed', 'confirming', 'confirmation'], 1, 'has been + p.p. (현재완료 수동) → <b>confirmed</b>.', '문법'],
    [['In the meantime', 'Nevertheless', 'In contrast', 'Otherwise'], 0, '행사 전 그동안 앱을 받아 볼 수 있다 → <b>In the meantime</b>.', '접속부사'],
    [['If you need accommodation, we can help', 'The conference was first held in 2005', 'Lunch will not be provided', 'Please return your pass after the event'], 0, '뒤 문장(근처 호텔 특가)과 연결되는 숙박 안내 도입 문장.', '문장 삽입'],
    [['make', 'take', 'do', 'have'], 0, 'make a reservation: 예약하다 (콜로케이션).', '어휘'],
  ],
},
{
  id: 'p6-8', type: 'Press Release', title: 'Norland Electronics Unveils New Laptop',
  text: `<p>SEOUL — Norland Electronics today announced the launch of the AeroBook X, its {1} laptop to date. Weighing just 900 grams, the AeroBook X is designed for professionals who travel frequently.</p>
<p>The device offers up to 20 hours of battery life and comes with a fast-charging adapter. {2}. "We listened carefully to customer feedback," said product manager Eun-ji Cho. "Battery life was {3} the most requested improvement."</p>
<p>The AeroBook X will be available in stores {4} November 1 at a starting price of $1,299.</p>`,
  qs: [
    [['light', 'lighter', 'lightest', 'lightly'], 2, 'its + 최상급 + to date(지금까지) → <b>lightest</b>.', '문법'],
    [['It can be charged to 50 percent in just 30 minutes', 'Our headquarters is in Busan', 'The company was founded by two brothers', 'Desktop sales have declined'], 0, '고속 충전기 언급 뒤 충전 속도 설명이 자연스럽다.', '문장 삽입'],
    [['by far', 'very', 'so', 'too'], 0, '최상급 강조 → <b>by far</b> the most.', '문법'],
    [['beginning', 'begin', 'began', 'begins'], 0, 'beginning + 날짜: ~부터 (= starting).', '어휘'],
  ],
},
];
