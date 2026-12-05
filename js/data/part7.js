/* =========================================================
 * Part 7 독해 — 유형별 태그
 * k: purpose(주제·목적) detail(세부사항) infer(추론) notTrue(NOT·사실확인)
 *    vocab(동의어) insert(문장 삽입) intent(의도 파악) link(연계 문제)
 * ========================================================= */
const P7_TYPES = {
  purpose: { name: '주제 · 목적', icon: '🎯', tip: '첫 1~2문장에 정답이 있는 경우가 대부분. "I am writing to ~", "This is to ~" 에 주목하세요.' },
  detail: { name: '세부 사항', icon: '🔍', tip: '질문의 키워드(날짜, 사람 이름, 숫자)를 지문에서 찾고, 정답은 지문 표현이 "바꿔 말하기(paraphrase)" 된 보기입니다.' },
  infer: { name: '추론', icon: '🧠', tip: 'suggested / implied / most likely 가 있으면 추론 문제. 지문 근거로 "확실히 말할 수 있는" 것만 고르세요.' },
  notTrue: { name: 'NOT · 사실 확인', icon: '✅', tip: '보기 4개를 지문과 하나씩 대조하는 소거법. 시간이 걸리니 마지막에 푸는 것도 전략입니다.' },
  vocab: { name: '동의어', icon: '🔤', tip: '사전적 의미가 아닌 "문맥 속 의미"를 고르세요. 해당 단어 자리에 보기를 넣어 읽어보면 쉽습니다.' },
  insert: { name: '문장 삽입', icon: '🧩', tip: '주어진 문장의 지시어(this, these, such), 접속부사(however, also)를 단서로 앞뒤 문맥을 확인하세요.' },
  intent: { name: '의도 파악 (문자·채팅)', icon: '💬', tip: '인용된 문장의 바로 앞뒤 대화를 반드시 읽으세요. 표면적 의미가 아닌 대화 흐름 속 의도를 묻습니다.' },
  link: { name: '이중 · 삼중 지문 연계', icon: '🔗', tip: '한 지문의 정보만으로는 풀 수 없는 문제. 표·일정·가격 정보와 이메일 내용을 연결하세요.' },
};

const PART7 = [
{
  id: 'p7-1',
  passages: [{ type: 'E-mail', title: 'From: Karen Wu / To: Daniel Ortiz / Subject: Supplier meeting', html: `
<p>Hi Daniel,</p>
<p>I'm writing to let you know that the meeting with Bramford Packaging has been moved from Tuesday to Thursday at 2 P.M. Their sales director, Mr. Greene, had a scheduling conflict and asked if we could meet later in the week.</p>
<p>Since you will be presenting our annual order estimates, could you send me your slides by Wednesday noon? I'd like to review them before the meeting. Also, Mr. Greene mentioned that he would bring samples of their new recycled boxes, so please invite someone from the design team as well.</p>
<p>Thanks,<br>Karen</p>` }],
  qs: [
    { q: 'What is the purpose of the e-mail?', c: ['To announce a schedule change', 'To request a price reduction', 'To introduce a new employee', 'To cancel an order'], a: 0, exp: '첫 문장 "the meeting ... has been moved from Tuesday to Thursday" → 일정 변경 공지.', k: 'purpose' },
    { q: 'What is Mr. Ortiz asked to do by Wednesday?', c: ['Contact Mr. Greene', 'Send presentation materials', 'Book a meeting room', 'Order new boxes'], a: 1, exp: '"could you send me your slides by Wednesday noon?" → slides = presentation materials (패러프레이즈).', k: 'detail' },
    { q: 'What is suggested about Bramford Packaging?', c: ['It is located overseas.', 'It recently hired Mr. Greene.', 'It offers environmentally friendly products.', 'It will lower its prices.'], a: 2, exp: '"samples of their new recycled boxes" → 재활용 상자 = 친환경 제품.', k: 'infer' },
  ],
},
{
  id: 'p7-2',
  passages: [{ type: 'Text Message Chain', title: '', html: `
<p class="chat-line"><b>Minho Lee [10:02 A.M.]</b> Hi Sara, are you at the convention center yet?</p>
<p class="chat-line"><b>Sara Collins [10:04 A.M.]</b> Just arrived. The booth looks great, but the banner hasn't been delivered.</p>
<p class="chat-line"><b>Minho Lee [10:05 A.M.]</b> That's strange. The print shop said it would be there by 9.</p>
<p class="chat-line"><b>Sara Collins [10:06 A.M.]</b> Should I call them?</p>
<p class="chat-line"><b>Minho Lee [10:07 A.M.]</b> I'm on it. You focus on setting up the product displays.</p>
<p class="chat-line"><b>Minho Lee [10:15 A.M.]</b> Good news. Their driver was stuck in traffic. He'll be there in 20 minutes.</p>
<p class="chat-line"><b>Sara Collins [10:16 A.M.]</b> Perfect. The doors open at 11, so we'll have time.</p>` }],
  qs: [
    { q: 'At 10:07 A.M., what does Mr. Lee most likely mean when he writes, "I\'m on it"?', c: ['He is already at the booth.', 'He will contact the print shop himself.', 'He is driving to the convention center.', 'He has finished the product displays.'], a: 1, exp: 'Sara가 "Should I call them?"라고 묻자 "I\'m on it(내가 처리할게)" → 본인이 직접 연락하겠다는 의도.', k: 'intent' },
    { q: 'Why was the banner late?', c: ['It was printed incorrectly.', 'The order was never placed.', 'The delivery vehicle was delayed by traffic.', 'The convention center was closed.'], a: 2, exp: '"Their driver was stuck in traffic."', k: 'detail' },
    { q: 'What time does the event open to visitors?', c: ['9:00 A.M.', '10:15 A.M.', '10:35 A.M.', '11:00 A.M.'], a: 3, exp: '"The doors open at 11"', k: 'detail' },
  ],
},
{
  id: 'p7-3',
  passages: [{ type: 'Notice', title: 'Westbrook Public Library — Summer Hours', html: `
<p>Beginning June 1, Westbrook Public Library will adjust its hours of operation for the summer season. — [1] — The library will be open from 9 A.M. to 6 P.M. Monday through Friday and from 10 A.M. to 4 P.M. on Saturdays. — [2] — The library will be closed on Sundays.</p>
<p>In addition, the children's reading room will host free storytelling sessions every Wednesday morning at 10:30. — [3] — Parents are encouraged to register in advance, as space is limited to 25 children per session.</p>
<p>The library's computer lab will undergo renovations in July. — [4] — During this period, patrons may use the laptops available for loan at the front desk.</p>` }],
  qs: [
    { q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?<br>"These sessions are designed for children aged four to eight."', c: ['[1]', '[2]', '[3]', '[4]'], a: 2, exp: '"These sessions"가 앞 문장의 storytelling sessions를 가리킴 → [3].', k: 'insert' },
    { q: 'What is NOT mentioned about the library?', c: ['It will close on Sundays.', 'It will offer laptops for loan.', 'It will hire new staff for the summer.', 'It will renovate its computer lab.'], a: 2, exp: '직원 채용에 대한 언급은 없음. 나머지는 모두 지문에 있음.', k: 'notTrue' },
    { q: 'Why are parents encouraged to register in advance?', c: ['Sessions have limited capacity.', 'A fee must be paid.', 'Sessions will be recorded.', 'The library will close early.'], a: 0, exp: '"space is limited to 25 children per session"', k: 'detail' },
  ],
},
{
  id: 'p7-4',
  passages: [{ type: 'Article', title: 'Harbor City Gets New Ferry Service', html: `
<p>HARBOR CITY — Commuters traveling between Harbor City and Pine Island will soon have a faster option. Blue Wave Ferries announced on Monday that it will launch a high-speed ferry service in September, cutting the travel time from 70 minutes to just 35.</p>
<p>The company has purchased three new vessels, each able to carry up to 300 passengers. Tickets will cost $12 for a one-way trip, with discounted monthly passes available for regular riders.</p>
<p>"Demand for transportation to the island has grown rapidly since the new technology park opened there last year," said Blue Wave CEO Thomas Reid. "We expect this service to be very popular with workers at the park."</p>
<p>Ferries will depart every 30 minutes during peak hours. The company is also considering adding an evening route on weekends, depending on customer response.</p>` }],
  qs: [
    { q: 'What is the article mainly about?', c: ['The opening of a technology park', 'A new transportation service', 'The retirement of a CEO', 'Rising ticket prices'], a: 1, exp: '고속 페리 서비스 출범 소식이 중심 내용.', k: 'purpose' },
    { q: 'The word "carry" in paragraph 2, line 1, is closest in meaning to', c: ['sell', 'transport', 'support', 'keep'], a: 1, exp: '배가 승객 300명을 "실어 나르다" → <b>transport</b>.', k: 'vocab' },
    { q: 'According to Mr. Reid, why has demand increased?', c: ['Fuel prices have dropped.', 'A bridge was closed.', 'A business facility opened on the island.', 'More tourists visit in summer.'], a: 2, exp: '"since the new technology park opened there last year" → 비즈니스 시설 개장.', k: 'detail' },
    { q: 'What is suggested about the weekend evening route?', c: ['It has already been approved.', 'It may be offered in the future.', 'It will cost more than $12.', 'It will begin in September.'], a: 1, exp: '"is also considering adding ... depending on customer response" → 향후 제공될 수도 있음.', k: 'infer' },
  ],
},
{
  id: 'p7-5',
  passages: [
    { type: 'Advertisement', title: 'Crestview Catering — Event Packages', html: `
<table><tr><th>Package</th><th>Includes</th><th>Price (per person)</th></tr>
<tr><td>Basic</td><td>Sandwiches, salad, beverages</td><td>$15</td></tr>
<tr><td>Standard</td><td>Hot buffet, salad, dessert, beverages</td><td>$25</td></tr>
<tr><td>Premium</td><td>Three-course plated dinner, dessert, beverages</td><td>$40</td></tr>
<tr><td>Deluxe</td><td>Premium package + live music</td><td>$55</td></tr></table>
<p>* Orders for more than 100 guests receive a 10% discount.<br>* Orders must be placed at least two weeks in advance.</p>` },
    { type: 'E-mail', title: 'To: orders@crestviewcatering.com / From: Paul Nguyen', html: `
<p>Hello,</p>
<p>I'm organizing a retirement dinner for our company's chief engineer on May 20. We are expecting about 80 guests. We would like a hot meal with dessert, but a plated dinner is not necessary, and we have already hired a band.</p>
<p>Could you also tell me whether you provide vegetarian options? Several of our guests do not eat meat.</p>
<p>Thank you,<br>Paul Nguyen, Lindell Engineering</p>` },
  ],
  qs: [
    { q: 'Which package will Mr. Nguyen most likely choose?', c: ['Basic', 'Standard', 'Premium', 'Deluxe'], a: 1, exp: '따뜻한 식사 + 디저트, 플레이팅 불필요, 밴드 이미 고용 → 표에서 <b>Standard</b>(hot buffet, dessert). 이중지문 연계.', k: 'link' },
    { q: 'Why will Mr. Nguyen\'s order NOT receive a discount?', c: ['It was placed too late.', 'The number of guests is too small.', 'The event is on a weekend.', 'He is not a regular customer.'], a: 1, exp: '할인은 100명 초과 주문에만 적용, 손님은 약 80명 → 인원 부족. 두 지문 연계.', k: 'link' },
    { q: 'What does Mr. Nguyen ask about?', c: ['Delivery fees', 'Dietary options', 'Payment methods', 'Music selections'], a: 1, exp: '"whether you provide vegetarian options" → 식단(채식) 옵션.', k: 'detail' },
  ],
},
{
  id: 'p7-6',
  passages: [{ type: 'Letter', title: 'Dear Ms. Hoffman,', html: `
<p>On behalf of the Riverside Business Association, I am pleased to inform you that you have been selected as this year's recipient of the Community Leadership Award. The award recognizes your outstanding efforts in organizing job training programs for local young people.</p>
<p>The award will be presented at our annual banquet on November 18 at the Grandview Hotel. We would be honored if you could say a few words after receiving the award. Your speech need not be long; five minutes would be ideal.</p>
<p>Please confirm your attendance by contacting my assistant, Brian Cole, at 555-0147 by November 1. You are welcome to bring up to two guests.</p>
<p>Sincerely,<br>Patricia Gomez, President</p>` }],
  qs: [
    { q: 'Why was the letter written?', c: ['To invite Ms. Hoffman to join an association', 'To notify Ms. Hoffman that she has won an award', 'To ask Ms. Hoffman to organize a banquet', 'To thank Ms. Hoffman for a donation'], a: 1, exp: '"you have been selected as this year\'s recipient of the ... Award" → 수상 통보.', k: 'purpose' },
    { q: 'What is Ms. Hoffman asked to do at the event?', c: ['Present an award', 'Introduce a guest', 'Give a short speech', 'Lead a training session'], a: 2, exp: '"say a few words ... five minutes would be ideal" → 짧은 연설.', k: 'detail' },
    { q: 'The word "recognizes" in paragraph 1, line 2, is closest in meaning to', c: ['identifies', 'remembers', 'honors', 'admits'], a: 2, exp: '상이 노고를 "인정·표창하다" → <b>honors</b>.', k: 'vocab' },
    { q: 'What is indicated about Ms. Hoffman?', c: ['She is the president of the association.', 'She has helped young people find work.', 'She works at the Grandview Hotel.', 'She will attend the event alone.'], a: 1, exp: '"organizing job training programs for local young people" → 청년 취업을 도움.', k: 'notTrue' },
  ],
},
{
  id: 'p7-7',
  passages: [{ type: 'Online Chat Discussion', title: '', html: `
<p class="chat-line"><b>Grace Kim [2:10 P.M.]</b> Team, the client wants to see the final logo designs tomorrow instead of Friday.</p>
<p class="chat-line"><b>Omar Haddad [2:11 P.M.]</b> Tomorrow? We still need to finalize the color options.</p>
<p class="chat-line"><b>Lucy Tran [2:12 P.M.]</b> I can work on the colors tonight if Omar sends me the latest files.</p>
<p class="chat-line"><b>Omar Haddad [2:13 P.M.]</b> Sending them now.</p>
<p class="chat-line"><b>Grace Kim [2:15 P.M.]</b> Thank you both. I'll book Meeting Room 3 for 10 A.M. and prepare the presentation slides.</p>
<p class="chat-line"><b>Lucy Tran [2:16 P.M.]</b> Should we include the earlier versions too?</p>
<p class="chat-line"><b>Grace Kim [2:17 P.M.]</b> Couldn't hurt. The client might like to see how the design evolved.</p>` }],
  qs: [
    { q: 'At 2:11 P.M., why does Mr. Haddad write, "Tomorrow?"', c: ['He is confused about the client\'s name.', 'He is concerned the deadline is too soon.', 'He is happy about the change.', 'He will be out of the office tomorrow.'], a: 1, exp: '바로 뒤 "We still need to finalize the color options" → 마감이 너무 촉박하다는 우려.', k: 'intent' },
    { q: 'At 2:17 P.M., what does Ms. Kim mean when she writes, "Couldn\'t hurt"?', c: ['She thinks including earlier versions is a good idea.', 'She is worried about the client\'s reaction.', 'She does not have the earlier files.', 'She wants to cancel the meeting.'], a: 0, exp: '"Couldn\'t hurt(해서 나쁠 것 없다)" + 디자인 발전 과정을 보여줄 수 있다 → 포함하는 것에 찬성.', k: 'intent' },
    { q: 'What will Ms. Tran most likely do tonight?', c: ['Book a meeting room', 'Prepare presentation slides', 'Work on color options', 'Call the client'], a: 2, exp: '"I can work on the colors tonight"', k: 'detail' },
  ],
},
{
  id: 'p7-8',
  passages: [{ type: 'Job Posting', title: 'Marketing Coordinator — Fenwick Outdoor Gear', html: `
<p>Fenwick Outdoor Gear, a leading retailer of camping and hiking equipment, is seeking a Marketing Coordinator for its Denver headquarters.</p>
<p><b>Responsibilities:</b></p>
<ul><li>Manage the company's social media accounts</li><li>Coordinate promotional events at retail stores</li><li>Prepare monthly reports on campaign performance</li></ul>
<p><b>Requirements:</b></p>
<ul><li>Bachelor's degree in marketing or a related field</li><li>At least two years of marketing experience</li><li>Excellent written communication skills</li><li>Willingness to travel occasionally</li></ul>
<p>Experience with outdoor activities is a plus but not required. To apply, send a cover letter and résumé to jobs@fenwickgear.com by March 15. Only candidates selected for an interview will be contacted.</p>` }],
  qs: [
    { q: 'What is NOT listed as a responsibility of the position?', c: ['Managing social media', 'Organizing in-store events', 'Writing performance reports', 'Training new sales staff'], a: 3, exp: '신입 영업사원 교육은 언급되지 않음.', k: 'notTrue' },
    { q: 'What is mentioned as a preferred but optional qualification?', c: ['A marketing degree', 'Outdoor experience', 'Writing skills', 'Ability to travel'], a: 1, exp: '"Experience with outdoor activities is a plus but not required."', k: 'detail' },
    { q: 'What is suggested about Fenwick Outdoor Gear?', c: ['It has multiple store locations.', 'It is moving its headquarters.', 'It only sells products online.', 'It will contact all applicants.'], a: 0, exp: '"Coordinate promotional events at retail stores" → 여러 매장을 운영함을 추론. (지원자 전원 연락 X)', k: 'infer' },
  ],
},
{
  id: 'p7-9',
  passages: [{ type: 'E-mail', title: 'Subject: Your Recent Stay at Lakeside Resort', html: `
<p>Dear Mr. Fischer,</p>
<p>Thank you for staying at Lakeside Resort last weekend. We were sorry to read in your review that the air conditioning in your room was not working properly. — [1] — Our maintenance team has since inspected the unit and replaced a faulty part.</p>
<p>We take all guest feedback seriously. — [2] — To show our appreciation for your patience, we would like to offer you a complimentary one-night stay on your next visit. — [3] — Simply mention the code LKS-208 when making your reservation.</p>
<p>The offer is valid until the end of the year. — [4] — We hope to welcome you back soon.</p>
<p>Warm regards,<br>Anna Petrova, Guest Relations Manager</p>` }],
  qs: [
    { q: 'Why did Ms. Petrova write to Mr. Fischer?', c: ['To confirm a reservation', 'To respond to a complaint', 'To advertise a new resort', 'To request payment'], a: 1, exp: '리뷰에서 에어컨 문제를 지적한 고객에게 답장 → 불만에 대한 응답.', k: 'purpose' },
    { q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?<br>"It cannot be combined with other promotions, however."', c: ['[1]', '[2]', '[3]', '[4]'], a: 3, exp: '혜택의 유효기간 설명 뒤 추가 제한 조건 "다른 프로모션과 중복 불가"가 자연스러움 → [4].', k: 'insert' },
    { q: 'The word "valid" in paragraph 3, line 1, is closest in meaning to', c: ['logical', 'usable', 'official', 'strong'], a: 1, exp: '쿠폰이 연말까지 "유효한(사용 가능한)" → <b>usable</b>.', k: 'vocab' },
  ],
},
{
  id: 'p7-10',
  passages: [
    { type: 'Schedule', title: 'Tech Forward Conference — Day 1', html: `
<table><tr><th>Time</th><th>Session</th><th>Room</th></tr>
<tr><td>9:00</td><td>Opening Keynote — Dr. Alice Ng</td><td>Main Hall</td></tr>
<tr><td>10:30</td><td>Cloud Security Basics — Ravi Patel</td><td>Room A</td></tr>
<tr><td>10:30</td><td>Designing Mobile Apps — Laura Kim</td><td>Room B</td></tr>
<tr><td>1:00</td><td>AI in Customer Service — Mark Ellis</td><td>Room A</td></tr>
<tr><td>3:00</td><td>Panel: The Future of Work</td><td>Main Hall</td></tr></table>` },
    { type: 'E-mail', title: 'From: Laura Kim / To: Conference Organizers', html: `
<p>Hello,</p>
<p>Unfortunately, my flight has been rescheduled and I will not arrive until 12:30 on the first day. Would it be possible to switch my session with Mr. Ellis's? I have already spoken with him, and he is happy to present in the morning. Also, I will need a room with a projector and at least 50 seats.</p>
<p>Best,<br>Laura Kim</p>` },
  ],
  qs: [
    { q: 'What time does Ms. Kim want to give her presentation?', c: ['9:00', '10:30', '1:00', '3:00'], a: 2, exp: 'Mr. Ellis의 세션(1:00)과 바꾸고 싶어함 → 1:00. 일정표와 이메일 연계.', k: 'link' },
    { q: 'What is the topic of the session Mr. Ellis will most likely present in the morning?', c: ['Cloud security', 'Mobile app design', 'AI in customer service', 'The future of work'], a: 2, exp: 'Ellis는 자기 세션(AI in Customer Service)을 오전에 발표하게 됨.', k: 'link' },
    { q: 'Why is Ms. Kim unable to present at her original time?', c: ['She is ill.', 'Her travel plans changed.', 'The room is unavailable.', 'She has another meeting.'], a: 1, exp: '"my flight has been rescheduled" → 여행 일정 변경.', k: 'detail' },
  ],
},
{
  id: 'p7-11',
  passages: [{ type: 'Review', title: '★★★★☆ "Great value for a small office" — reviewed by J. Moreno', html: `
<p>Our office purchased the PrintPro 500 last month to replace an old printer that kept jamming. Setup was surprisingly easy; it took less than 15 minutes to connect it to all six computers in our office.</p>
<p>The print quality is excellent, and the machine is much quieter than our previous one. My only complaint is that the ink cartridges are expensive and need to be replaced fairly often. Still, considering the low price of the printer itself, I would recommend it to any small business.</p>` }],
  qs: [
    { q: 'What is indicated about Mr. Moreno\'s office?', c: ['It has six computers.', 'It recently moved.', 'It prints mostly in color.', 'It bought two printers.'], a: 0, exp: '"connect it to all six computers in our office"', k: 'notTrue' },
    { q: 'What does Mr. Moreno dislike about the PrintPro 500?', c: ['It is noisy.', 'It is difficult to set up.', 'Its supplies are costly.', 'It jams frequently.'], a: 2, exp: '"the ink cartridges are expensive" → supplies are costly (패러프레이즈).', k: 'detail' },
    { q: 'Why did the office buy a new printer?', c: ['The old one had frequent problems.', 'The staff size doubled.', 'A discount was offered.', 'The old one was stolen.'], a: 0, exp: '"replace an old printer that kept jamming" → 잦은 고장.', k: 'purpose' },
  ],
},
{
  id: 'p7-12',
  passages: [{ type: 'Memo', title: 'To: All Kitchen Staff / From: Chef Roberto / Re: New Ordering System', html: `
<p>Starting Monday, we will use a new digital system to order ingredients from our suppliers. The tablets will be mounted next to the walk-in refrigerator. — [1] —</p>
<p>All orders must be entered by 8 P.M. for next-day delivery. Orders placed after that time will arrive two days later. — [2] — Please double-check quantities before submitting, as changes cannot be made once an order has been sent.</p>
<p>A short training session will be held on Saturday at 3 P.M. — [3] — Attendance is required for anyone responsible for placing orders. — [4] — If you cannot attend, please see me to arrange another time.</p>` }],
  qs: [
    { q: 'What is the main purpose of the memo?', c: ['To introduce a new menu', 'To explain a new procedure', 'To announce a new supplier', 'To schedule a staff party'], a: 1, exp: '새 디지털 주문 시스템의 사용 절차 안내.', k: 'purpose' },
    { q: 'What will happen if an order is placed at 9 P.M.?', c: ['It will be canceled.', 'It will arrive the next day.', 'It will arrive in two days.', 'It will cost more.'], a: 2, exp: '8시 이후 주문은 이틀 후 도착.', k: 'detail' },
    { q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?<br>"It should last about 30 minutes."', c: ['[1]', '[2]', '[3]', '[4]'], a: 2, exp: '"It"이 training session을 가리키며 소요시간 설명 → [3].', k: 'insert' },
  ],
},
{
  id: 'p7-13',
  passages: [
    { type: 'Web Page', title: 'Metro Bike Share — Membership Plans', html: `
<table><tr><th>Plan</th><th>Price</th><th>Ride Limit</th></tr>
<tr><td>Day Pass</td><td>$8</td><td>Unlimited 30-min rides for 24 hours</td></tr>
<tr><td>Monthly</td><td>$25</td><td>Unlimited 45-min rides</td></tr>
<tr><td>Annual</td><td>$120</td><td>Unlimited 60-min rides</td></tr>
<tr><td>Student Annual</td><td>$80</td><td>Unlimited 60-min rides (valid student ID required)</td></tr></table>
<p>Rides exceeding the time limit are charged $2 per additional 15 minutes.</p>` },
    { type: 'E-mail', title: 'To: support@metrobike.com / From: Hana Sato', html: `
<p>Hello,</p>
<p>I signed up for an annual membership last week and paid $120. However, I am a graduate student at Central University and only learned about the student plan afterward. Is it possible to switch my plan and receive a refund for the difference? I can send a copy of my student ID.</p>
<p>Also, yesterday I was charged $2 for a ride that lasted 70 minutes. Could you confirm that this charge is correct?</p>
<p>Thank you,<br>Hana Sato</p>` },
  ],
  qs: [
    { q: 'How much money does Ms. Sato hope to get back?', c: ['$8', '$25', '$40', '$120'], a: 2, exp: '연간 $120 – 학생 연간 $80 = <b>$40</b>. 두 지문 연계 계산.', k: 'link' },
    { q: 'What can be concluded about the $2 charge?', c: ['It is incorrect because annual members have no limit.', 'It is correct because the ride exceeded 60 minutes.', 'It is a membership fee.', 'It is a late payment penalty.'], a: 1, exp: '연간 회원은 60분 한도, 70분 이용 → 추가 15분 단위 $2 부과는 정확함. 표와 이메일 연계.', k: 'link' },
    { q: 'What does Ms. Sato offer to provide?', c: ['A receipt', 'Proof of student status', 'Her bank details', 'A photo of the bike'], a: 1, exp: '"I can send a copy of my student ID" → 학생 신분 증명.', k: 'detail' },
  ],
},
{
  id: 'p7-14',
  passages: [{ type: 'Article', title: 'Small Town Coffee Roaster Goes Global', html: `
<p>When Jae-won Park opened Morning Peak Coffee in the small town of Hillsdale eight years ago, he roasted beans in his garage and sold them at the local farmers' market. Today, his company ships coffee to customers in more than 20 countries.</p>
<p>Mr. Park credits much of his success to social media. "A customer posted a video of our roasting process, and it was viewed over a million times," he said. "Orders started coming in from all over the world almost overnight."</p>
<p>To keep up with demand, Morning Peak moved into a larger facility last spring and now employs 45 people. Despite the company's growth, Mr. Park insists on visiting coffee farms personally to select beans. "Quality has always been our priority," he explained.</p>` }],
  qs: [
    { q: 'What is the article mainly about?', c: ['How to roast coffee at home', 'The growth of a local business', 'A new farmers\' market', 'Trends in social media'], a: 1, exp: '차고에서 시작해 해외로 수출하게 된 지역 기업의 성장 이야기.', k: 'purpose' },
    { q: 'The word "credits" in paragraph 2, line 1, is closest in meaning to', c: ['pays', 'attributes', 'lends', 'believes'], a: 1, exp: 'credit A to B: A를 B의 덕분으로 돌리다 → <b>attributes</b>.', k: 'vocab' },
    { q: 'What is NOT true about Morning Peak Coffee?', c: ['It started in a garage.', 'It has 45 employees.', 'It owns several coffee farms.', 'It moved to a bigger space.'], a: 2, exp: '농장을 직접 방문해 원두를 고를 뿐, 농장 소유는 언급 없음.', k: 'notTrue' },
    { q: 'What can be inferred about Mr. Park?', c: ['He plans to sell the company.', 'He is closely involved in choosing products.', 'He dislikes social media.', 'He recently moved abroad.'], a: 1, exp: '"insists on visiting coffee farms personally to select beans" → 제품 선택에 직접 관여.', k: 'infer' },
  ],
},
{
  id: 'p7-15',
  passages: [{ type: 'Text Message Chain', title: '', html: `
<p class="chat-line"><b>Tom Becker [4:45 P.M.]</b> Hi Jenny, are you still at the office?</p>
<p class="chat-line"><b>Jenny Moss [4:46 P.M.]</b> Yes, but I'm leaving at 5. What's up?</p>
<p class="chat-line"><b>Tom Becker [4:47 P.M.]</b> I left the Hartley contract on my desk. I need to bring it to the client meeting tomorrow at 8, before the office opens.</p>
<p class="chat-line"><b>Jenny Moss [4:48 P.M.]</b> I pass your neighborhood on my way home.</p>
<p class="chat-line"><b>Tom Becker [4:48 P.M.]</b> Really? That would save me a lot of trouble!</p>
<p class="chat-line"><b>Jenny Moss [4:49 P.M.]</b> No problem. Text me your address and I'll drop it off around 6.</p>` }],
  qs: [
    { q: 'At 4:48 P.M., what does Ms. Moss imply when she writes, "I pass your neighborhood on my way home"?', c: ['She lives near Mr. Becker.', 'She can deliver the document to Mr. Becker.', 'She will be late for the meeting.', 'She wants Mr. Becker to give her a ride.'], a: 1, exp: '계약서가 필요한 상황에서 "퇴근길에 너희 동네를 지나간다" → 가져다줄 수 있다는 제안.', k: 'intent' },
    { q: 'Why can\'t Mr. Becker get the contract tomorrow morning?', c: ['He will be traveling.', 'The meeting is before the office opens.', 'He lost his office key.', 'Ms. Moss has the contract.'], a: 1, exp: '"before the office opens" → 출근 전에 회의가 있음.', k: 'detail' },
  ],
},
{
  id: 'p7-16',
  passages: [
    { type: 'Invoice', title: 'Brightline Office Furniture — Invoice #4471', html: `
<table><tr><th>Item</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr>
<tr><td>Ergonomic desk chair</td><td>10</td><td>$150</td><td>$1,500</td></tr>
<tr><td>Standing desk</td><td>5</td><td>$400</td><td>$2,000</td></tr>
<tr><td>Filing cabinet</td><td>4</td><td>$120</td><td>$480</td></tr>
<tr><td colspan="3">Delivery & assembly</td><td>$200</td></tr>
<tr><th colspan="3">Total</th><th>$4,180</th></tr></table>
<p>Payment due within 30 days.</p>` },
    { type: 'E-mail', title: 'To: billing@brightline.com / From: Sophie Laurent', html: `
<p>Hello,</p>
<p>We received our furniture order today, and everything looks great. However, I noticed that we were charged for delivery and assembly. When I placed the order, your sales representative told me that this service would be free for orders over $4,000. Could you please send a corrected invoice?</p>
<p>Also, only three filing cabinets were delivered. Please let me know when the remaining one will arrive.</p>
<p>Best regards,<br>Sophie Laurent</p>` },
  ],
  qs: [
    { q: 'What amount should appear on the corrected invoice if Ms. Laurent\'s request is approved?', c: ['$3,980', '$4,060', '$4,180', '$3,500'], a: 0, exp: '배송·조립비 $200 제외 → $4,180 - $200 = <b>$3,980</b>. (캐비닛 미배송분은 별도 문제)', k: 'link' },
    { q: 'Which item was delivered in an incorrect quantity?', c: ['Desk chairs', 'Standing desks', 'Filing cabinets', 'All items'], a: 2, exp: '4개 주문, 3개만 배송 → filing cabinets. 송장과 이메일 연계.', k: 'link' },
    { q: 'What is the purpose of the e-mail?', c: ['To place a new order', 'To report billing and delivery issues', 'To cancel an order', 'To praise a sales representative'], a: 1, exp: '요금 오류 + 수량 누락 → 청구·배송 문제 보고.', k: 'purpose' },
  ],
},
];
