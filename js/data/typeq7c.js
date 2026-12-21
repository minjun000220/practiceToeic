/* 유형별 연습 추가 문제 — Part 7 (3) 중급: 채팅 7세트 + 이중 지문 9세트 */
var TYPEQ = window.TYPEQ || [];
{
const C = (who, t, msg) => `<p class="chat-line"><b>${who} [${t}]</b> ${msg}</p>`;
const MEAN = (t, who, p, q) => `At ${t}, what does ${who} most likely mean when ${p} writes, "${q}"?`;
TYPEQ.push({ id: 'tq7c', p7: [
// ---------- 채팅 (중급) ----------
{ lv: 2, ps: [{ type: 'Online Chat Discussion', title: '', html:
  C('Rachel Adams', '10:02 A.M.', 'The Hartman Foods proposal is due to the client at 5 today. Where are we on the budget section?') +
  C('Victor Lane', '10:04 A.M.', 'I\'m still waiting on the shipping estimates from logistics.') +
  C('Rachel Adams', '10:05 A.M.', 'Diego, can you chase that down?') +
  C('Diego Ruiz', '10:07 A.M.', 'Already on it. They promised the figures by noon.') +
  C('Rachel Adams', '10:08 A.M.', 'Good. Victor, send me whatever you have so far, and we\'ll fill in the gaps later.') +
  C('Victor Lane', '10:09 A.M.', 'Will do.') }], qs: [
  [MEAN('10:07 A.M.', 'Mr. Ruiz', 'he', 'Already on it'), ['He has started contacting the logistics department.', 'He has finished the budget section.', 'He is on his way to the client.', 'He has already sent the proposal.'], 0, 'chase down 요청에 이미 하고 있음.', 'intent'],
  [MEAN('10:04 A.M.', 'Mr. Lane', 'he', 'I\'m still waiting on the shipping estimates from logistics'), ['He cannot complete his work yet.', 'He wants to change the deadline.', 'He is unhappy with the logistics team.', 'He needs help writing the estimates.'], 0, '아직 견적 대기 → 완성 불가.', 'intent'] ] },
{ lv: 2, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Helen Park', '2:15 P.M.', 'The projector in Conference Room B just stopped working. My presentation starts in 20 minutes.') +
  C('Owen Blake', '2:16 P.M.', 'Room D has the same model, and it\'s free all afternoon.') +
  C('Helen Park', '2:17 P.M.', 'The clients are already sitting in Room B, though.') +
  C('Owen Blake', '2:18 P.M.', 'I\'ll bring the portable one from IT. Give me five minutes.') +
  C('Helen Park', '2:18 P.M.', 'You\'re a lifesaver.') }], qs: [
  [MEAN('2:17 P.M.', 'Ms. Park', 'she', 'The clients are already sitting in Room B, though'), ['She would prefer not to move to another room.', 'She thinks Room D is too small.', 'She wants the clients to leave.', 'She has finished her presentation.'], 0, 'though → 방 이동 제안에 대한 난색.', 'intent'],
  [MEAN('2:18 P.M.', 'Ms. Park', 'she', 'You\'re a lifesaver'), ['She is grateful for Mr. Blake\'s help.', 'She thinks Mr. Blake should work in IT.', 'She is worried about safety.', 'She wants Mr. Blake to present.'], 0, '고마움 표현.', 'intent'] ] },
{ lv: 2, ps: [{ type: 'Online Chat Discussion', title: '', html:
  C('Marcus Webb', '9:30 A.M.', 'Has anyone heard back from the printer about the brochures?') +
  C('Ivy Tran', '9:32 A.M.', 'They called yesterday. There\'s a paper shortage, so delivery is pushed to the 18th.') +
  C('Marcus Webb', '9:33 A.M.', 'The trade fair opens on the 16th.') +
  C('Ivy Tran', '9:35 A.M.', 'I know. I\'ve asked a second printer for a quote on a smaller run.') +
  C('Marcus Webb', '9:36 A.M.', 'Let\'s go with that, even if it costs more.') }], qs: [
  [MEAN('9:33 A.M.', 'Mr. Webb', 'he', 'The trade fair opens on the 16th'), ['The brochures will arrive too late.', 'The date of the fair has changed.', 'He cannot attend the trade fair.', 'He wants to order more brochures.'], 0, '18일 납품 → 16일 박람회에 못 맞춤.', 'intent'],
  [MEAN('9:36 A.M.', 'Mr. Webb', 'he', 'Let\'s go with that'), ['He approves using another printer.', 'He wants to cancel the order.', 'He will attend the fair with Ms. Tran.', 'He will wait until the 18th.'], 0, '두 번째 인쇄소 소량 주문 승인.', 'intent'],
  ['What is suggested about the second printer?', ['It may charge a higher price.', 'It caused the paper shortage.', 'It has already delivered the brochures.', 'It is located at the trade fair.'], 0, 'even if it costs more.', 'infer'] ] },
{ lv: 2, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Daniel Cho', '8:05 A.M.', 'Laura, my flight to Chicago was canceled. The next one isn\'t until 3 P.M.') +
  C('Laura Gibbs', '8:07 A.M.', 'That means you\'ll miss the 1 o\'clock meeting with Brennan Corp.') +
  C('Daniel Cho', '8:08 A.M.', 'Could you lead it? You know the account as well as I do.') +
  C('Laura Gibbs', '8:10 A.M.', 'I suppose so. Send me your notes, and call in if you can.') }], qs: [
  [MEAN('8:10 A.M.', 'Ms. Gibbs', 'she', 'I suppose so'), ['She agrees, somewhat reluctantly, to lead the meeting.', 'She thinks the flight will be on time.', 'She believes the meeting should be canceled.', 'She knows the client better than Mr. Cho.'], 0, '마지못한 수락.', 'intent'],
  [MEAN('8:08 A.M.', 'Mr. Cho', 'he', 'You know the account as well as I do'), ['Ms. Gibbs is qualified to handle the client.', 'Ms. Gibbs should check the bank account.', 'Ms. Gibbs made a mistake on the account.', 'Ms. Gibbs needs to learn about the client.'], 0, '대신 맡을 자격 있음.', 'intent'],
  ['What is suggested about Mr. Cho?', ['He planned to attend a meeting in Chicago.', 'He works for Brennan Corp.', 'He will drive to Chicago.', 'He canceled the meeting.'], 0, '시카고행 취소 → 1시 회의 불참.', 'infer'] ] },
{ lv: 2, ps: [{ type: 'Online Chat Discussion', title: '', html:
  C('Priya Shah', '11:40 A.M.', 'The new hire orientation packets still list the old dental plan.') +
  C('Tom Fischer', '11:42 A.M.', 'We printed 200 of those last week.') +
  C('Priya Shah', '11:43 A.M.', 'Orientation is Monday. We can\'t hand out wrong information.') +
  C('Tom Fischer', '11:45 A.M.', 'I could print a one-page update sheet to insert in each packet.') +
  C('Priya Shah', '11:46 A.M.', 'That would do the trick.') }], qs: [
  [MEAN('11:42 A.M.', 'Mr. Fischer', 'he', 'We printed 200 of those last week'), ['Reprinting the packets would be wasteful.', 'There are not enough packets.', 'He did not print the packets.', 'The packets are ready to hand out.'], 0, '이미 200부 인쇄 → 재인쇄 부담.', 'intent'],
  [MEAN('11:46 A.M.', 'Ms. Shah', 'she', 'That would do the trick'), ['The update sheet will solve the problem.', 'She wants to cancel orientation.', 'She thinks the trick is dishonest.', 'She will print new packets herself.'], 0, '해결책 수용.', 'intent'] ] },
{ lv: 2, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Gina Moretti', '4:50 P.M.', 'Mr. Okafor from Delta Supplies wants to visit our warehouse tomorrow.') +
  C('Sean Doyle', '4:52 P.M.', 'Tomorrow? We\'re doing inventory all day.') +
  C('Gina Moretti', '4:53 P.M.', 'He\'s only in town until Thursday.') +
  C('Sean Doyle', '4:55 P.M.', 'Then Wednesday morning it is. I\'ll clear my schedule.') }], qs: [
  [MEAN('4:52 P.M.', 'Mr. Doyle', 'he', 'Tomorrow?'), ['He thinks tomorrow is inconvenient.', 'He forgot what day it is.', 'He is pleased about the visit.', 'He wants Mr. Okafor to come today.'], 0, '재고 조사 → 곤란.', 'intent'],
  [MEAN('4:53 P.M.', 'Ms. Moretti', 'she', 'He\'s only in town until Thursday'), ['The visit cannot be delayed for long.', 'Mr. Okafor lives in town.', 'The inventory must finish by Thursday.', 'She will meet Mr. Okafor alone.'], 0, '목요일 전까지만 → 미루기 어려움.', 'intent'] ] },
{ lv: 2, ps: [{ type: 'Online Chat Discussion', title: '', html:
  C('Alicia Gomez', '3:00 P.M.', 'Quick update: the Lisbon office approved our software rollout plan.') +
  C('Kenji Mori', '3:01 P.M.', 'Finally! It took them six weeks.') +
  C('Alicia Gomez', '3:02 P.M.', 'They want us to start with the accounting team.') +
  C('Kenji Mori', '3:04 P.M.', 'That\'s not what we proposed, but fine. Accounting is the smallest team anyway.') }], qs: [
  [MEAN('3:01 P.M.', 'Mr. Mori', 'he', 'Finally!'), ['He thinks the approval took a long time.', 'He is finishing his last task.', 'He is surprised the plan was rejected.', 'He wants to end the discussion.'], 0, '6주 → 오래 걸림.', 'intent'],
  [MEAN('3:04 P.M.', 'Mr. Mori', 'he', 'That\'s not what we proposed, but fine'), ['He accepts a change to the original plan.', 'He wants to reject the decision.', 'He thinks the accounting team is too large.', 'He will rewrite the proposal.'], 0, '원안과 다르지만 수용.', 'intent'] ] },
// ---------- 이중 지문 (중급) ----------
{ lv: 2, ps: [
  { type: 'Web Page', title: 'Corvel Conference Center — Room Options', html: `<table><tr><th>Room</th><th>Capacity</th><th>Daily rate</th><th>Notes</th></tr><tr><td>Aspen</td><td>30</td><td>$400</td><td>Projector included</td></tr><tr><td>Birch</td><td>60</td><td>$650</td><td>Projector and sound system included</td></tr><tr><td>Cedar</td><td>120</td><td>$1,100</td><td>Stage, sound system; projector $50 extra</td></tr></table><p>Catering is available for groups of 25 or more. A 10% discount applies to bookings of three or more consecutive days.</p>` },
  { type: 'E-mail', title: 'To: bookings@corvelcenter.com / From: Martin Fuller / Subject: Training event', html: `<p>Hello,</p><p>I am organizing a two-day sales training event for 45 employees on May 12–13. We will need a projector and microphones for the presenters, as well as lunch on both days. Could you confirm whether a suitable room is available and send a catering menu?</p><p>Martin Fuller, Kestrel Pharmaceuticals</p>` }], qs: [
  ['Why did Mr. Fuller write the e-mail?', ['To inquire about booking a room', 'To cancel an event', 'To complain about catering', 'To request a refund'], 0, '예약 가능 여부 문의.', 'purpose'],
  ['Which room is most suitable for Mr. Fuller\'s event?', ['Birch', 'Aspen', 'Cedar', 'None of them'], 0, '45명 + 프로젝터·음향 포함 → Birch.', 'link'],
  ['What is indicated about Mr. Fuller\'s booking?', ['It will not qualify for the multi-day discount.', 'It will require an extra projector fee.', 'It is too small for catering.', 'It will be held on a stage.'], 0, '2일 → 3일 이상 할인 대상 아님.', 'link'],
  ['In the web page, the word "consecutive" is closest in meaning to', ['successive', 'separate', 'weekend', 'expensive'], 0, 'consecutive = 연속된.', 'vocab'] ] },
{ lv: 2, ps: [
  { type: 'Job Advertisement', title: 'Marketing Coordinator — Fenwick Outdoor Gear', html: `<p>Fenwick Outdoor Gear seeks a marketing coordinator to manage social media campaigns and assist with product launches. Requirements: a degree in marketing or a related field, at least two years of relevant experience, and fluency in Spanish. Experience with video editing is a plus. Send a cover letter and résumé to careers@fenwickgear.com by June 30.</p>` },
  { type: 'E-mail', title: 'To: careers@fenwickgear.com / From: Clara Jensen / Subject: Marketing Coordinator', html: `<p>Dear Hiring Manager,</p><p>I am writing to apply for the marketing coordinator position. I hold a degree in communications and have spent three years running online campaigns for a sporting goods retailer. I grew up in Madrid and speak Spanish as a native language. In my free time, I produce short hiking videos for my own channel.</p><p>Sincerely,<br>Clara Jensen</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To apply for a position', 'To promote a video channel', 'To order outdoor gear', 'To recommend a colleague'], 0, '지원.', 'purpose'],
  ['Which requirement does Ms. Jensen\'s background show she meets?', ['The language requirement', 'Only the degree requirement', 'None of the requirements', 'The requirement to live near the company'], 0, '스페인어 원어민.', 'link'],
  ['What is suggested about Ms. Jensen?', ['She has a skill the company considers desirable.', 'She lacks the required experience.', 'She has worked for Fenwick before.', 'She studied marketing in Madrid.'], 0, '영상 제작 → is a plus.', 'link'],
  ['In the advertisement, the word "plus" is closest in meaning to', ['advantage', 'addition sign', 'salary', 'requirement'], 0, 'a plus = 우대 사항.', 'vocab'] ] },
{ lv: 2, ps: [
  { type: 'Invoice', title: 'Brightline Office Furniture — Invoice #2291', html: `<table><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Total</th></tr><tr><td>Ergonomic chair</td><td>10</td><td>$180</td><td>$1,800</td></tr><tr><td>Standing desk</td><td>4</td><td>$450</td><td>$1,800</td></tr><tr><td>Filing cabinet</td><td>2</td><td>$220</td><td>$440</td></tr></table><p>Amount due: $4,040. Payment due within 30 days.</p>` },
  { type: 'E-mail', title: 'To: billing@brightline.com / From: Nadia Osei / Subject: Invoice #2291', html: `<p>Hello,</p><p>We received our furniture order yesterday. However, our purchase order was for five standing desks, not four, and only four were delivered. We were charged correctly for what arrived, but we still need the fifth desk. Please let us know when it can be sent, and send a separate invoice for it.</p><p>Nadia Osei, Office Manager</p>` }], qs: [
  ['Why did Ms. Osei write the e-mail?', ['To report a problem with an order', 'To cancel an order', 'To request a discount', 'To complain about a late payment'], 0, '수량 문제.', 'purpose'],
  ['How much will the separate invoice most likely be?', ['$450', '$180', '$220', '$1,800'], 0, '스탠딩 책상 1개 단가.', 'link'],
  ['What is suggested about the invoice #2291?', ['Its total matches the items delivered.', 'It contains an error in the chair price.', 'It has already been paid.', 'It includes five desks.'], 0, '"charged correctly for what arrived".', 'link'],
  ['In the e-mail, the word "separate" is closest in meaning to', ['different', 'divided', 'distant', 'private'], 0, 'separate invoice = 별도의 청구서.', 'vocab'] ] },
{ lv: 2, ps: [
  { type: 'Notice', title: 'Fairview Transit — Route 12 Changes', html: `<p>Effective September 1, Route 12 buses will no longer stop at Grove Street. Instead, a new stop will be added at Pine Avenue, two blocks east. Weekday service will run every 15 minutes, and weekend service every 30 minutes. Monthly passes will increase from $60 to $65.</p>` },
  { type: 'E-mail', title: 'To: Fairview Transit / From: Joel Mason / Subject: Route 12', html: `<p>Hello,</p><p>I have taken the Route 12 bus from Grove Street to work every weekday for five years. The new stop will add about ten minutes to my walk each way. Also, I just bought my September pass last week. Will I be asked to pay the difference?</p><p>Joel Mason</p>` }], qs: [
  ['What is one purpose of Mr. Mason\'s e-mail?', ['To ask about a fare change', 'To request a new route', 'To apply for a job', 'To report a late bus'], 0, '차액 지불 여부 문의.', 'purpose'],
  ['Where will Mr. Mason most likely board the bus in September?', ['Pine Avenue', 'Grove Street', 'His workplace', 'The central station'], 0, 'Grove 정류장 폐지 → Pine Avenue.', 'link'],
  ['How much more might Mr. Mason be asked to pay?', ['$5', '$15', '$60', '$65'], 0, '$65 − $60.', 'link'],
  ['In the notice, the word "Effective" is closest in meaning to', ['Starting', 'Successful', 'Efficient', 'Impressive'], 0, 'Effective + 날짜 = ~부터 시행.', 'vocab'] ] },
{ lv: 2, ps: [
  { type: 'Brochure', title: 'Ridgeway Cooking School — Autumn Courses', html: `<table><tr><th>Course</th><th>Day</th><th>Weeks</th><th>Fee</th></tr><tr><td>Italian Basics</td><td>Mon</td><td>6</td><td>$240</td></tr><tr><td>Baking Bread</td><td>Wed</td><td>4</td><td>$180</td></tr><tr><td>Thai Cuisine</td><td>Thu</td><td>6</td><td>$260</td></tr><tr><td>Knife Skills</td><td>Sat</td><td>2</td><td>$90</td></tr></table><p>All classes start at 6:30 P.M. except Saturday classes, which start at 10 A.M. Students who sign up for two courses receive 15% off the total.</p>` },
  { type: 'E-mail', title: 'To: Ridgeway Cooking School / From: Erin Walsh / Subject: Registration', html: `<p>Hello,</p><p>I would like to register for Baking Bread. I also want to improve my technique with kitchen knives, but I work late on Thursdays, so I can only attend one other class on a weekend. Please confirm the total cost.</p><p>Erin Walsh</p>` }], qs: [
  ['What is NOT mentioned in the brochure?', ['The names of the instructors', 'The course fees', 'The class start times', 'A discount for two courses'], 0, '강사 이름 없음.', 'notTrue'],
  ['What other course will Ms. Walsh most likely take?', ['Knife Skills', 'Thai Cuisine', 'Italian Basics', 'None'], 0, '칼 기술 + 주말 → Knife Skills.', 'link'],
  ['How much will Ms. Walsh most likely pay in total?', ['$229.50', '$270.00', '$180.00', '$255.00'], 0, '(180+90)×0.85 = 229.50.', 'link'],
  ['In the e-mail, the word "technique" is closest in meaning to', ['method', 'equipment', 'recipe', 'schedule'], 0, 'technique = 기술, 방법.', 'vocab'] ] },
{ lv: 2, ps: [
  { type: 'Article', title: 'Halvorsen Electronics to Open Service Center', html: `<p>Halvorsen Electronics announced that it will open its first customer service center in Westbury in March. The center will offer repairs for laptops and tablets bought from Halvorsen within the past three years. Customers whose devices are still under warranty will not be charged for repairs. The center will be managed by Simone Duval, who previously led the company\'s online support team.</p>` },
  { type: 'E-mail', title: 'To: Westbury Service Center / From: Arthur Bell / Subject: Tablet repair', html: `<p>Hello,</p><p>I purchased a Halvorsen tablet two years ago, and its screen recently cracked. My warranty expired last month. I understand the center opens next month. Can I bring the tablet in then, and roughly how much would a screen replacement cost?</p><p>Arthur Bell</p>` }], qs: [
  ['What is NOT true about the service center?', ['It will repair all brands of devices.', 'It will open in March.', 'It is in Westbury.', 'It will be managed by Ms. Duval.'], 0, 'Halvorsen 제품만.', 'notTrue'],
  ['What is suggested about Mr. Bell\'s tablet?', ['It is eligible for repair at the center.', 'It will be repaired for free.', 'It was bought more than three years ago.', 'It was bought online.'], 0, '2년 전 구매 → 3년 이내 조건 충족.', 'link'],
  ['Why will Mr. Bell most likely have to pay for the repair?', ['His warranty is no longer valid.', 'He bought the tablet from another company.', 'The screen damage is too serious.', 'The center charges all customers.'], 0, '보증 만료.', 'link'],
  ['In the article, the word "led" is closest in meaning to', ['managed', 'followed', 'guided out', 'caused'], 0, 'led a team = 팀을 이끌었다.', 'vocab'] ] },
{ lv: 2, ps: [
  { type: 'Notice', title: 'Westgate Business Park — Shuttle Service', html: `<p>The free shuttle between Westgate Business Park and Lindon Station now runs every 20 minutes from 7:00 to 9:40 A.M. and from 4:30 to 7:10 P.M. Midday service has been discontinued due to low ridership. Riders must show a valid tenant ID badge.</p>` },
  { type: 'E-mail', title: 'To: Park Management / From: Felix Grant / Subject: Shuttle', html: `<p>Hello,</p><p>Our firm moved into Building 4 last week, and our staff badges will not be issued until next Monday. Several of our employees take the train and need to reach the office by 9:00 A.M. Is there any way they can use the shuttle this week? Also, I have a client arriving at Lindon Station at 12:30 P.M. on Thursday.</p><p>Felix Grant</p>` }], qs: [
  ['What is NOT stated about the shuttle?', ['It costs $2 per ride.', 'It runs every 20 minutes.', 'It no longer runs at midday.', 'It requires an ID badge.'], 0, '무료.', 'notTrue'],
  ['What problem does Mr. Grant\'s staff have?', ['They do not yet have the required badges.', 'They arrive after the shuttle stops running.', 'They cannot find Building 4.', 'They live too far from Lindon Station.'], 0, '배지 미발급.', 'link'],
  ['What is suggested about Mr. Grant\'s client?', ['The client will not be able to take the shuttle at that time.', 'The client works in Building 4.', 'The client will take the 12:20 shuttle.', 'The client needs a badge by Monday.'], 0, '12:30 → 점심 운행 중단.', 'link'],
  ['In the notice, the word "discontinued" is closest in meaning to', ['stopped', 'delayed', 'reduced', 'reported'], 0, 'discontinued = 중단된.', 'vocab'] ] },
{ lv: 2, ps: [
  { type: 'Review', title: 'Customer Review — Lumen 300 Desk Lamp', html: `<p>★★★☆☆ I bought the Lumen 300 because it advertised three brightness levels and a built-in USB charging port. The light is excellent for reading, but the USB port stopped working after just two weeks. I contacted customer service and am still waiting for a reply. — <i>Posted by H. Novak</i></p>` },
  { type: 'E-mail', title: 'To: H. Novak / From: Lumen Customer Care / Subject: Your recent review', html: `<p>Dear Ms. Novak,</p><p>We saw your review and apologize for the delay in responding. A small number of lamps from one production batch had a faulty part. We will send you a replacement lamp at no charge, along with a prepaid label to return the original. We have also improved our response system so that all inquiries are answered within 48 hours.</p><p>Lumen Customer Care</p>` }], qs: [
  ['What is NOT mentioned about the Lumen 300?', ['It is available in several colors.', 'It has three brightness levels.', 'It has a USB port.', 'It works well for reading.'], 0, '색상 없음.', 'notTrue'],
  ['What feature of Ms. Novak\'s lamp most likely contained the faulty part?', ['The USB charging port', 'The brightness control', 'The light bulb', 'The power cord'], 0, '리뷰: USB 고장 + 이메일: 불량 부품.', 'link'],
  ['Which complaint in the review does the company address with its new system?', ['The slow customer service reply', 'The price of the lamp', 'The brightness of the light', 'The shipping cost'], 0, '48시간 내 답변 체계.', 'link'],
  ['In the e-mail, the word "batch" is closest in meaning to', ['group of products made together', 'shipment to a store', 'type of light', 'customer complaint'], 0, 'production batch = 생산 배치.', 'vocab'] ] },
{ lv: 2, ps: [
  { type: 'Schedule', title: 'Northfield Library Talks — October', html: `<table><tr><th>Date</th><th>Speaker</th><th>Topic</th></tr><tr><td>Oct. 3</td><td>Dr. Ines Ward</td><td>Local Bird Life</td></tr><tr><td>Oct. 10</td><td>Raj Mehta</td><td>Starting a Small Business</td></tr><tr><td>Oct. 17</td><td>Carol Hughes</td><td>Writing Family Histories</td></tr><tr><td>Oct. 24</td><td>Leo Banks</td><td>Home Energy Savings</td></tr></table><p>Talks begin at 7 P.M. Seating is limited; registration is required for the business talk only.</p>` },
  { type: 'E-mail', title: 'To: Northfield Library / From: Carol Hughes / Subject: My talk', html: `<p>Hello,</p><p>Unfortunately, I will be traveling during the week of my scheduled talk. Would it be possible to switch dates with the speaker scheduled the following week? I have already contacted Mr. Banks, and he is happy to change.</p><p>Carol Hughes</p>` }], qs: [
  ['What is NOT true according to the schedule?', ['Registration is required for every talk.', 'Talks begin at 7 P.M.', 'Seating is limited.', 'There are four talks in October.'], 0, '사업 강연만 등록 필요.', 'notTrue'],
  ['If the change is approved, when will Ms. Hughes give her talk?', ['October 24', 'October 17', 'October 10', 'October 3'], 0, '다음 주 연사(Banks, 24일)와 교환.', 'link'],
  ['What topic will most likely be presented on October 17?', ['Home Energy Savings', 'Writing Family Histories', 'Local Bird Life', 'Starting a Small Business'], 0, 'Banks의 주제가 17일로.', 'link'],
  ['In the e-mail, the word "switch" is closest in meaning to', ['exchange', 'turn on', 'cancel', 'repeat'], 0, 'switch dates = 날짜를 바꾸다.', 'vocab'] ] },
]});
}
