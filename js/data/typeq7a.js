/* 유형별 연습 추가 문제 — Part 7 (1) 기초: 문자·채팅 7세트 + 이중 지문 10세트 */
var TYPEQ = window.TYPEQ || [];
{
const C = (who, t, msg) => `<p class="chat-line"><b>${who} [${t}]</b> ${msg}</p>`;
const MEAN = (t, who, q) => `At ${t}, what does ${who} most likely mean when ${who.includes('Ms.') || /^(Emma|Sara|Anna|Mia|Lucy|Jane|Nina|Rosa|Kate|Amy|Hana|Grace|Olivia|Leah)/.test(who) ? 'she' : 'he'} writes, "${q}"?`;
TYPEQ.push({ id: 'tq7a', p7: [
// ---------- 문자·채팅 (기초) ----------
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Amy Chen', '9:02 A.M.', 'Hi Leo, are you at the office yet? The printer on our floor isn\'t working.') +
  C('Leo Park', '9:04 A.M.', 'I\'m on the bus. I\'ll be there in ten minutes.') +
  C('Amy Chen', '9:05 A.M.', 'OK. I need to print the handouts for the 10 o\'clock meeting.') +
  C('Leo Park', '9:06 A.M.', 'Use the one on the third floor. It\'s usually free in the morning.') +
  C('Amy Chen', '9:07 A.M.', 'Good idea.') }], qs: [
  [MEAN('9:07 A.M.', 'Amy Chen', 'Good idea'), ['She will use the printer on the third floor.', 'She will wait for Leo.', 'She will cancel the meeting.', 'She will fix the printer.'], 0, '3층 프린터를 쓰라는 제안에 동의.', 'intent'],
  [MEAN('9:04 A.M.', 'Leo Park', 'I\'ll be there in ten minutes'), ['He will arrive at the office soon.', 'He will finish the handouts.', 'He is leaving the office.', 'He will call a technician.'], 0, '곧 사무실 도착.', 'intent'],
  ['What is suggested about Ms. Chen?', ['She will attend a meeting at 10 A.M.', 'She works on the third floor.', 'She is on a bus.', 'She repairs printers.'], 0, '10시 회의 자료 인쇄 → 회의 참석 추론.', 'infer'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Sara Lopez', '1:15 P.M.', 'Tom, did you order the cake for Ms. Grant\'s farewell party?') +
  C('Tom Reed', '1:17 P.M.', 'Not yet. I was going to do it this afternoon.') +
  C('Sara Lopez', '1:18 P.M.', 'The bakery needs two days\' notice, and the party is on Thursday.') +
  C('Tom Reed', '1:19 P.M.', 'I\'ll call them right now.') }], qs: [
  [MEAN('1:19 P.M.', 'Tom Reed', 'I\'ll call them right now'), ['He will order the cake immediately.', 'He will cancel the party.', 'He will call Ms. Grant.', 'He will buy a cake at a store.'], 0, '빵집에 바로 전화해 주문.', 'intent'],
  [MEAN('1:17 P.M.', 'Tom Reed', 'Not yet'), ['He has not ordered the cake.', 'He has not met Ms. Grant.', 'The party has not been planned.', 'The bakery is not open.'], 0, '아직 주문 안 함.', 'intent'],
  ['What is suggested about the party?', ['It is for an employee who is leaving.', 'It will take place on Tuesday.', 'It has been canceled.', 'It will be held at a bakery.'], 0, 'farewell party = 송별회.', 'infer'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Kevin Moore', '4:40 P.M.', 'Hi Jane. Are we still meeting the client at 5?') +
  C('Jane Ford', '4:41 P.M.', 'They just e-mailed. They want to move it to tomorrow morning.') +
  C('Kevin Moore', '4:42 P.M.', 'That works for me. What time?') +
  C('Jane Ford', '4:43 P.M.', '9:30, at their office.') +
  C('Kevin Moore', '4:44 P.M.', 'Perfect. See you there.') }], qs: [
  [MEAN('4:42 P.M.', 'Kevin Moore', 'That works for me'), ['He is available tomorrow morning.', 'He has finished his work.', 'He likes the client\'s office.', 'He will send an e-mail.'], 0, '내일 아침 가능.', 'intent'],
  [MEAN('4:44 P.M.', 'Kevin Moore', 'Perfect'), ['He agrees with the time and place.', 'He thinks the client is perfect.', 'He finished the report.', 'He wants to meet today.'], 0, '시간·장소에 동의.', 'intent'],
  ['Where will the meeting most likely take place?', ['At the client\'s office', 'At Ms. Ford\'s office', 'At a restaurant', 'Online'], 0, '"at their office"(고객사).', 'infer'] ] },
{ lv: 1, ps: [{ type: 'Online Chat', title: '', html:
  C('Customer Service', '10:20 A.M.', 'Hello, how can I help you today?') +
  C('Hana Yoon', '10:21 A.M.', 'I ordered a blue jacket, but I received a black one.') +
  C('Customer Service', '10:22 A.M.', 'I\'m sorry about that. Could you give me your order number?') +
  C('Hana Yoon', '10:23 A.M.', 'Sure. It\'s 58210.') +
  C('Customer Service', '10:25 A.M.', 'Thank you. We\'ll send the blue jacket today. You can keep the black one.') +
  C('Hana Yoon', '10:25 A.M.', 'Really? That\'s great!') }], qs: [
  [MEAN('10:25 A.M.', 'Hana Yoon', 'Really? That\'s great'), ['She is pleased with the solution.', 'She does not believe the agent.', 'She wants a refund.', 'She prefers the black jacket.'], 0, '해결책에 기뻐함.', 'intent'],
  [MEAN('10:23 A.M.', 'Hana Yoon', 'Sure'), ['She will provide her order number.', 'She is sure about the color.', 'She will return the jacket.', 'She agrees to pay more.'], 0, '요청에 응함.', 'intent'],
  ['What is suggested about Ms. Yoon\'s order?', ['She received the wrong item.', 'It arrived late.', 'It was damaged.', 'It was very expensive.'], 0, '파란색 대신 검은색 → 잘못 배송.', 'infer'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Ben Carter', '7:50 A.M.', 'Grace, the road to the factory is closed because of an accident.') +
  C('Grace Kim', '7:52 A.M.', 'Oh no. The inspector is coming at 8:30.') +
  C('Ben Carter', '7:53 A.M.', 'I know. I\'m taking the long way around.') +
  C('Grace Kim', '7:54 A.M.', 'Don\'t worry. I\'m already here. I\'ll show him around until you arrive.') }], qs: [
  [MEAN('7:54 A.M.', 'Grace Kim', 'Don\'t worry'), ['She can handle the inspector\'s visit for now.', 'She thinks the road will open soon.', 'She will drive to Mr. Carter.', 'She will cancel the inspection.'], 0, '본인이 먼저 안내하겠다.', 'intent'],
  [MEAN('7:52 A.M.', 'Grace Kim', 'Oh no'), ['She is worried about being late for the inspection.', 'She was in the accident.', 'She forgot her keys.', 'She does not like the inspector.'], 0, '점검 시간 걱정.', 'intent'],
  ['What is suggested about Mr. Carter?', ['He will arrive at the factory late.', 'He works as an inspector.', 'He was injured in an accident.', 'He is already at the factory.'], 0, '돌아가는 길 → 늦게 도착.', 'infer'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Olivia Hunt', '12:10 P.M.', 'Are you going to the café for lunch?') +
  C('Ryan Scott', '12:11 P.M.', 'Yes, I\'m leaving now. Do you want anything?') +
  C('Olivia Hunt', '12:12 P.M.', 'A chicken sandwich, please. I\'m stuck at my desk.') +
  C('Ryan Scott', '12:12 P.M.', 'Got it.') }], qs: [
  [MEAN('12:12 P.M.', 'Ryan Scott', 'Got it'), ['He will buy a sandwich for Ms. Hunt.', 'He found the café.', 'He finished his work.', 'He received a package.'], 0, '부탁 접수.', 'intent'],
  [MEAN('12:12 P.M.', 'Olivia Hunt', 'I\'m stuck at my desk'), ['She is too busy to leave.', 'Her chair is broken.', 'She cannot find her desk.', 'She is waiting for a call from the café.'], 0, '바빠서 자리를 못 뜸.', 'intent'],
  ['What will Mr. Scott most likely do next?', ['Go to a café', 'Call a client', 'Return to his desk', 'Order supplies'], 0, '지금 카페로 출발.', 'infer'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html:
  C('Nina Patel', '3:30 P.M.', 'Hi Mark. Can you cover my shift at the front desk on Saturday?') +
  C('Mark Lee', '3:35 P.M.', 'Sorry, I\'m visiting my parents this weekend.') +
  C('Nina Patel', '3:36 P.M.', 'No problem. I\'ll ask Julie.') }], qs: [
  [MEAN('3:36 P.M.', 'Nina Patel', 'No problem'), ['She understands that Mr. Lee cannot help.', 'She has no problems at work.', 'She will work on Saturday.', 'She will visit Mr. Lee\'s parents.'], 0, '거절을 이해함.', 'intent'],
  ['What does Ms. Patel ask Mr. Lee to do?', ['Work in her place on Saturday', 'Visit his parents', 'Call Julie', 'Fix the front desk'], 0, 'cover my shift = 대신 근무.', 'infer'] ] },
// ---------- 이중 지문 (기초) ----------
{ lv: 1, ps: [
  { type: 'Notice', title: 'Riverside Gym — Class Schedule', html: `<table><tr><th>Class</th><th>Day</th><th>Time</th></tr><tr><td>Yoga</td><td>Monday</td><td>7 P.M.</td></tr><tr><td>Spinning</td><td>Tuesday</td><td>6 P.M.</td></tr><tr><td>Swimming</td><td>Wednesday</td><td>7 A.M.</td></tr><tr><td>Dance</td><td>Friday</td><td>6 P.M.</td></tr></table><p>All classes are free for members. Please sign up at the front desk.</p>` },
  { type: 'E-mail', title: 'To: Riverside Gym / From: Lucy Hart / Subject: Class question', html: `<p>Hello,</p><p>I am a new member. I would like to take a class after work, but I work late on Mondays and Fridays. I can come on any other day after 5:30 P.M. Which class would be good for me?</p><p>Lucy Hart</p>` }], qs: [
  ['Why did Ms. Hart write the e-mail?', ['To ask about a class', 'To cancel her membership', 'To complain about a teacher', 'To apply for a job'], 0, 'Which class would be good → 수업 문의.', 'purpose'],
  ['Which class will Ms. Hart most likely take?', ['Spinning', 'Yoga', 'Swimming', 'Dance'], 0, '월·금 불가, 5:30 이후 가능 → 화요일 6시 Spinning.', 'link'],
  ['How much will Ms. Hart pay for the class?', ['Nothing', '$5', '$10', '$20'], 0, '회원은 무료 + 그녀는 신규 회원.', 'link'],
  ['In the e-mail, the word "late" in line 1 is closest in meaning to', ['until a late hour', 'recently', 'slowly', 'previously'], 0, 'work late = 늦게까지 일하다.', 'vocab'] ] },
{ lv: 1, ps: [
  { type: 'Advertisement', title: 'City Bike Rentals', html: `<p>Explore the city by bike!</p><table><tr><th>Rental</th><th>Price</th></tr><tr><td>1 hour</td><td>$5</td></tr><tr><td>Half day (4 hours)</td><td>$15</td></tr><tr><td>Full day</td><td>$25</td></tr></table><p>Students get 20% off with a valid student ID. Helmets are free.</p>` },
  { type: 'E-mail', title: 'To: City Bike Rentals / From: Mia Jones / Subject: Thank you', html: `<p>Hi,</p><p>My friends and I rented bikes from you last Saturday for four hours. We had a wonderful time riding along the river. I showed my student ID, so I got a discount. Thank you for the great service!</p><p>Mia</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To thank the company', 'To ask about prices', 'To report a problem', 'To book a bike'], 0, '감사 표현.', 'purpose'],
  ['How much did Ms. Jones most likely pay for her rental?', ['$12', '$15', '$20', '$25'], 0, '4시간 $15에서 학생 20% 할인 → $12.', 'link'],
  ['What did Ms. Jones get for free?', ['A helmet', 'A map', 'A drink', 'A second bike'], 0, '광고: 헬멧 무료 → 그녀도 해당(연계 추론).', 'link'],
  ['In the e-mail, the word "showed" in line 2 is closest in meaning to', ['presented', 'taught', 'explained', 'performed'], 0, '학생증을 <b>제시하다</b>.', 'vocab'] ] },
{ lv: 1, ps: [
  { type: 'Menu', title: 'Green Leaf Café — Lunch Specials', html: `<table><tr><th>Day</th><th>Special</th><th>Price</th></tr><tr><td>Monday</td><td>Tomato soup and salad</td><td>$8</td></tr><tr><td>Tuesday</td><td>Chicken sandwich</td><td>$9</td></tr><tr><td>Wednesday</td><td>Vegetable pasta</td><td>$10</td></tr><tr><td>Thursday</td><td>Fish tacos</td><td>$11</td></tr></table><p>Free delivery to offices within two blocks.</p>` },
  { type: 'E-mail', title: 'To: Green Leaf Café / From: Daniel Ross / Subject: Lunch order', html: `<p>Hello,</p><p>I'd like to order lunch for my team for this Wednesday. There will be six of us. We are at Baker Building, just one block from your café. Please deliver at 12:30.</p><p>Daniel Ross</p>` }], qs: [
  ['Why did Mr. Ross send the e-mail?', ['To place an order', 'To ask for a job', 'To change a reservation', 'To complain about a meal'], 0, '점심 주문.', 'purpose'],
  ['What will Mr. Ross\'s team most likely eat?', ['Vegetable pasta', 'Chicken sandwiches', 'Fish tacos', 'Tomato soup'], 0, '수요일 스페셜.', 'link'],
  ['How much will Mr. Ross pay for delivery?', ['Nothing', '$2', '$5', '$10'], 0, '한 블록 거리 → 2블록 이내 무료 배달.', 'link'],
  ['In the menu, the word "specials" is closest in meaning to', ['featured dishes', 'unusual guests', 'experts', 'discounts'], 0, 'lunch specials = 특선 메뉴.', 'vocab'] ] },
{ lv: 1, ps: [
  { type: 'Notice', title: 'Office Supply Ordering', html: `<p>Staff may order office supplies once a month. Orders must be sent to Ms. Diaz by the 20th of each month. Supplies arrive on the first Monday of the next month.</p><p>Each department may spend up to $200 per month.</p>` },
  { type: 'E-mail', title: 'To: Rosa Diaz / From: Peter Hall / Subject: Supply order', html: `<p>Hi Rosa,</p><p>Here is the marketing department's order for this month: printer paper ($80), pens ($30), and folders ($40). I\'m sending it on the 18th, so I hope it\'s not too late.</p><p>Peter</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To submit an order', 'To complain about supplies', 'To ask for a higher budget', 'To introduce a new employee'], 0, '이번 달 주문 제출.', 'purpose'],
  ['What is true about Mr. Hall\'s order?', ['It is under the monthly limit.', 'It is over $200.', 'It was sent after the deadline.', 'It includes a printer.'], 0, '80+30+40=150 < 200.', 'link'],
  ['Is Mr. Hall\'s order on time?', ['Yes, because it was sent before the 20th.', 'No, because it was sent after the 20th.', 'No, because supplies arrive on Monday.', 'Yes, because Ms. Diaz is on vacation.'], 0, '18일 < 20일 마감.', 'link'],
  ['In the notice, the phrase "up to" is closest in meaning to', ['a maximum of', 'at least', 'exactly', 'over'], 0, 'up to = 최대.', 'vocab'] ] },
{ lv: 1, ps: [
  { type: 'Web Page', title: 'Sunrise Hotel — Room Rates', html: `<table><tr><th>Room</th><th>Price per night</th></tr><tr><td>Standard</td><td>$90</td></tr><tr><td>Deluxe (ocean view)</td><td>$130</td></tr><tr><td>Family suite</td><td>$180</td></tr></table><p>Breakfast is included with Deluxe rooms and Family suites.</p>` },
  { type: 'E-mail', title: 'To: Sunrise Hotel / From: Anna White / Subject: Reservation', html: `<p>Hello,</p><p>I would like to book a room for two nights, July 5 and 6. I want to see the ocean from my room. Is there a parking lot at the hotel?</p><p>Anna White</p>` }], qs: [
  ['Why did Ms. White write the e-mail?', ['To make a reservation', 'To cancel a booking', 'To ask for a refund', 'To complain about breakfast'], 0, '예약 요청.', 'purpose'],
  ['Which room will Ms. White most likely book?', ['Deluxe', 'Standard', 'Family suite', 'None'], 0, '바다 전망 → Deluxe.', 'link'],
  ['What will Ms. White most likely receive?', ['Free breakfast', 'Free parking', 'A third night free', 'An airport shuttle'], 0, 'Deluxe → 조식 포함.', 'link'],
  ['In the web page, the word "included" is closest in meaning to', ['provided as part of the price', 'not allowed', 'very popular', 'served late'], 0, 'included = 가격에 포함된.', 'vocab'] ] },
{ lv: 1, ps: [
  { type: 'Flyer', title: 'Maple Street Book Fair', html: `<p>Saturday, May 11, 10 A.M. – 4 P.M.</p><ul><li>10:00 — Children's story time</li><li>12:00 — Cooking demonstration</li><li>2:00 — Talk by author Ellen Park</li></ul><p>Entry is free. Used books start at $1.</p>` },
  { type: 'Text Message', title: 'From: Jake / To: Lisa', html: `<p>Hi Lisa! I'm going to the book fair on Saturday. I can only stay in the afternoon because I have soccer practice in the morning. I really want to hear the author talk. Want to come?</p>` }], qs: [
  ['Why did Jake send the message?', ['To invite Lisa to an event', 'To cancel a plan', 'To ask about soccer', 'To sell a book'], 0, 'Want to come? → 초대.', 'purpose'],
  ['What time will Jake most likely arrive at the fair?', ['Around 2 P.M.', 'At 10 A.M.', 'At noon', 'At 4 P.M.'], 0, '오후 + 작가 강연(2시).', 'link'],
  ['Who will Jake listen to at the fair?', ['Ellen Park', 'A chef', 'A children\'s storyteller', 'His soccer coach'], 0, 'author talk = Ellen Park.', 'link'],
  ['In the flyer, the phrase "start at" is closest in meaning to', ['have a lowest price of', 'begin at the time of', 'open at', 'leave from'], 0, 'start at $1 = 최저가 $1부터.', 'vocab'] ] },
{ lv: 1, ps: [
  { type: 'Notice', title: 'Westwood Apartments — Laundry Room', html: `<p>The laundry room is open from 7 A.M. to 10 P.M. every day. Washing machines cost $2 per load, and dryers cost $1.50.</p><p>The room will be closed on Tuesday, June 4, for cleaning.</p>` },
  { type: 'E-mail', title: 'To: Building Manager / From: Carlos Ruiz (Apt. 4B) / Subject: Laundry room', html: `<p>Hello,</p><p>I came home from work at 10:30 last night and wanted to do my laundry, but the room was locked. I work late most days. Could the laundry room stay open longer?</p><p>Carlos Ruiz</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To make a request', 'To report a broken machine', 'To pay rent', 'To apply for a job'], 0, '더 늦게까지 열어 달라는 요청.', 'purpose'],
  ['Why was the laundry room locked when Mr. Ruiz arrived?', ['It was after closing time.', 'It was being cleaned.', 'The machines were broken.', 'He lost his key.'], 0, '10:30 > 10 P.M. 마감.', 'link'],
  ['How much would Mr. Ruiz pay to wash and dry one load?', ['$3.50', '$2.00', '$1.50', '$4.00'], 0, '$2 + $1.50.', 'link'],
  ['In the notice, the word "load" is closest in meaning to', ['a batch of clothes', 'a heavy weight', 'a delivery', 'a responsibility'], 0, '세탁 1회 분량.', 'vocab'] ] },
{ lv: 1, ps: [
  { type: 'Job Posting', title: 'Part-time Cashier — Bloom Flower Shop', html: `<p>We are looking for a part-time cashier. Hours: Saturdays and Sundays, 9 A.M. to 3 P.M. Pay: $15 per hour. Experience is helpful but not required. To apply, send your résumé to jobs@bloomflowers.com by April 15.</p>` },
  { type: 'E-mail', title: 'To: jobs@bloomflowers.com / From: Emma Stone / Subject: Cashier position', html: `<p>Hello,</p><p>I am a university student and I would like to apply for the cashier position. I have classes on weekdays, so I am free on weekends. I have never worked as a cashier, but I learn quickly. My résumé is attached.</p><p>Emma Stone</p>` }], qs: [
  ['Why did Ms. Stone write the e-mail?', ['To apply for a job', 'To buy flowers', 'To ask about classes', 'To complain about a cashier'], 0, '지원.', 'purpose'],
  ['Why is Ms. Stone a good fit for the schedule?', ['She is available on weekends.', 'She has cashier experience.', 'She lives near the shop.', 'She can work every weekday.'], 0, '주말 근무 + 주말 가능.', 'link'],
  ['What is suggested about Ms. Stone\'s lack of experience?', ['It should not prevent her from being hired.', 'It means she cannot apply.', 'It will lower her pay.', 'It was required by the shop.'], 0, '경험 필수 아님(공고) → 지원에 문제 없음.', 'link'],
  ['In the job posting, the word "helpful" is closest in meaning to', ['useful', 'friendly', 'necessary', 'difficult'], 0, 'helpful = 도움이 되는(유용한).', 'vocab'] ] },
{ lv: 1, ps: [
  { type: 'Schedule', title: 'Harbor Ferry Timetable', html: `<table><tr><th>Departs Port City</th><th>Arrives Green Island</th></tr><tr><td>8:00 A.M.</td><td>9:00 A.M.</td></tr><tr><td>11:00 A.M.</td><td>12:00 P.M.</td></tr><tr><td>2:00 P.M.</td><td>3:00 P.M.</td></tr></table><p>Tickets: Adults $12, Children $6.</p>` },
  { type: 'E-mail', title: 'To: Kate Brown / From: Sam Brown / Subject: Saturday trip', html: `<p>Hi Kate,</p><p>For our trip to Green Island on Saturday, let's arrive there in time for lunch at noon. I'll buy the tickets for us and the two kids tonight.</p><p>Sam</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To discuss travel plans', 'To cancel a trip', 'To ask for a ticket refund', 'To invite Kate to lunch at home'], 0, '여행 계획.', 'purpose'],
  ['Which ferry will the family most likely take?', ['The 11:00 A.M. ferry', 'The 8:00 A.M. ferry', 'The 2:00 P.M. ferry', 'The 9:00 A.M. ferry'], 0, '정오 도착 → 11시 출발.', 'link'],
  ['How much will Sam pay for the tickets?', ['$36', '$24', '$48', '$30'], 0, '어른 2×12 + 아이 2×6 = 36.', 'link'],
  ['In the e-mail, the phrase "in time for" is closest in meaning to', ['early enough for', 'during', 'after', 'instead of'], 0, 'in time for = ~에 늦지 않게.', 'vocab'] ] },
{ lv: 1, ps: [
  { type: 'Notice', title: 'Company Picnic', html: `<p>Our annual company picnic will be held on Saturday, August 17, at Lakeview Park. Food and drinks will be provided. Employees may bring family members.</p><p>Please tell Mr. Walker how many people are coming by August 10.</p>` },
  { type: 'E-mail', title: 'To: Brian Walker / From: Grace Lin / Subject: Picnic', html: `<p>Hi Brian,</p><p>My husband and our two children will come to the picnic with me. Also, my son can't eat nuts, so please let me know if any dishes contain them.</p><p>Thanks,<br>Grace</p>` }], qs: [
  ['Why did Ms. Lin write to Mr. Walker?', ['To respond to a request in the notice', 'To cancel her attendance', 'To suggest a new location', 'To offer to bring food'], 0, '참석 인원 회신.', 'purpose'],
  ['How many people will attend the picnic in Ms. Lin\'s group?', ['Four', 'Two', 'Three', 'Five'], 0, '본인 + 남편 + 아이 2 = 4.', 'link'],
  ['What is suggested about the food at the picnic?', ['Ms. Lin will not need to bring any.', 'It will all be nut-free.', 'Employees must pay for it.', 'It will be served at 10 A.M.'], 0, '음식 제공(공지) → 가져갈 필요 없음.', 'link'],
  ['In the e-mail, the word "contain" is closest in meaning to', ['include', 'control', 'keep', 'stop'], 0, 'contain = 포함하다.', 'vocab'] ] },
]});
}
