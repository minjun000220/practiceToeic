/* =========================================================
 * LC 듣기 문제 (브라우저 음성 합성으로 재생)
 * PART2: [질문, [응답 A, B, C], 정답, 해설, 유형]
 * PART34: 대화/담화 + 문제
 * ========================================================= */
const PART2 = [
['Where is the nearest post office?', ['It\'s two blocks from here.', 'Yes, I sent it yesterday.', 'At 9 o\'clock.'], 0, 'Where 의문문 → 장소로 답한 (A). (B) post 연상 오답, (C) 시간.', 'Where'],
['When will the new manager start?', ['In the main office.', 'Next Monday, I believe.', 'She has a lot of experience.'], 1, 'When → 시점 응답 (B).', 'When'],
['Who is in charge of the budget report?', ['By Friday.', 'Mr. Choi in Accounting.', 'It costs about $500.'], 1, 'Who → 사람/부서 응답 (B).', 'Who'],
['Why was the meeting canceled?', ['Because the director is sick.', 'In Conference Room B.', 'Yes, it was a good meeting.'], 0, 'Why → Because 응답 (A). 의문사 의문문에 Yes/No 불가 (C).', 'Why'],
['How long will the repairs take?', ['About three days.', 'He repaired it well.', 'By bus.'], 0, 'How long → 기간 (A).', 'How'],
['Would you like some coffee?', ['No, thanks. I just had some.', 'It\'s in the kitchen.', 'The coffee shop is closed.'], 0, '제안/권유 → 수락·거절 (A). (C) coffee 반복 함정.', '제안·요청'],
['Could you help me move these boxes?', ['Sure, where do they go?', 'They\'re very heavy boxes.', 'I moved last year.'], 0, '요청 → Sure + 되물음 (A). (C) move 다의어 함정.', '제안·요청'],
['Have you finished the sales presentation?', ['I\'m still working on it.', 'Sales have increased.', 'He presented yesterday.'], 0, '완료 여부 → 아직 하는 중 (A). 간접 응답.', '일반 의문문'],
['Isn\'t the store open on Sundays?', ['Only in the afternoon.', 'I bought some shoes.', 'The door is open.'], 0, '부정 의문문 → 조건부 응답 (A).', '부정·부가 의문문'],
['Do you want to take a taxi or the subway?', ['The subway is faster at this hour.', 'Yes, I do.', 'It takes 20 minutes.'], 0, '선택 의문문 → 하나를 고른 (A). 선택 의문문에 Yes/No 불가.', '선택 의문문'],
['The printer on the third floor is out of order.', ['I\'ll call the technician.', 'Three copies, please.', 'In alphabetical order.'], 0, '평서문(문제 제기) → 해결책 (A). (C) order 다의어 함정.', '평서문'],
['Which hotel did you book for the conference?', ['The one near the convention center.', 'I read that book.', 'For three nights.'], 0, 'Which → The one ~ (A). (B) book 다의어 함정.', 'Which·What'],
['What time does the flight leave?', ['At gate 12.', 'It\'s been delayed until 4.', 'I left it on the plane.'], 1, 'What time → 시간 (B). 지연 정보로 간접 응답.', 'Which·What'],
['You\'ve met Ms. Garcia before, haven\'t you?', ['Yes, at last year\'s conference.', 'She will meet us at noon.', 'No, I haven\'t eaten.'], 0, '부가 의문문 → Yes + 근거 (A).', '부정·부가 의문문'],
['Why don\'t we order lunch from the Thai restaurant?', ['That sounds good.', 'Because it was closed.', 'In alphabetical order.'], 0, 'Why don\'t we = 제안 → 수락 (A). Because 함정 (B).', '제안·요청'],
['How often do you visit the Seoul branch?', ['About once a month.', 'It\'s a big branch.', 'By train.'], 0, 'How often → 빈도 (A).', 'How'],
['Where should I put these files?', ['On my desk, please.', 'They\'re confidential.', 'I filed a complaint.'], 0, 'Where → 장소 (A).', 'Where'],
['Who\'s going to lead the training session?', ['It hasn\'t been decided yet.', 'In the training room.', 'It starts at 2.'], 0, 'Who → "아직 결정되지 않음" 간접 응답 (A). 토익 빈출 정답 패턴!', 'Who'],
['When is the deadline for the proposal?', ['Didn\'t you get the e-mail?', 'The proposal was accepted.', 'At the front desk.'], 0, '되묻기형 간접 응답 (A) — "이메일 못 받았어요?"', 'When'],
['Should I send the invoice today or tomorrow?', ['Today would be better.', 'Yes, you should.', 'I received it.'], 0, '선택 의문문 → Today (A).', '선택 의문문'],
['I can\'t find my security badge.', ['Did you check your car?', 'The security guard is new.', 'It was a good find.'], 0, '평서문 → 되묻기 도움 (A). (B) security 반복 함정.', '평서문'],
['Are you attending the awards dinner tonight?', ['I have to work late, unfortunately.', 'She won the award.', 'Dinner was delicious.'], 0, '참석 여부 → 이유로 거절 간접 응답 (A).', '일반 의문문'],
['How much does it cost to ship this package?', ['It depends on the weight.', 'Two days.', 'Yes, I shipped it.'], 0, 'How much → "무게에 따라 다르다" 간접 응답 (A).', 'How'],
['Why is the parking lot so crowded today?', ['There\'s a job fair in the building.', 'I parked on the second level.', 'Yes, it is.'], 0, 'Why → 이유 (A).', 'Why'],
['Let\'s review the contract before the client arrives.', ['Good idea. I\'ll get a copy.', 'He arrived yesterday.', 'The review was positive.'], 0, '제안 평서문 → 동의 (A).', '평서문'],
['Didn\'t Mr. Wong transfer to the Tokyo office?', ['Yes, last month.', 'I\'ll transfer the money.', 'The office is closed.'], 0, '부정 의문문 → Yes + 시점 (A). transfer 반복 함정 (B).', '부정·부가 의문문'],
['Would you mind closing the window?', ['Not at all.', 'It\'s close to here.', 'I mind the store.'], 0, 'Would you mind ~? → Not at all(전혀요, 해드릴게요) (A).', '제안·요청'],
['Which of these designs do you prefer?', ['I like the blue one.', 'He designed the logo.', 'Yes, I do.'], 0, 'Which → the blue one (A).', 'Which·What'],
['Where can I get a copy of the schedule?', ['It\'s posted on the website.', 'At 10 A.M.', 'I\'ll copy you on the e-mail.'], 0, 'Where → 웹사이트 (A). copy 다의어 함정 (C).', 'Where'],
['Who left these documents in the copy room?', ['I think it was Ms. Jones.', 'Twenty copies.', 'To the left.'], 0, 'Who → 사람 (A). left 다의어 함정 (C).', 'Who'],
['When are you going on vacation?', ['I haven\'t booked anything yet.', 'To Hawaii.', 'For two weeks.'], 0, 'When → 아직 예약 안 함 (간접 응답) (A).', 'When'],
['How did the product launch go?', ['Better than we expected.', 'At noon.', 'We had lunch.'], 0, 'How(어땠는지) → 평가 (A). launch/lunch 유사 발음 함정 (C).', 'How'],
['Is this seat taken?', ['No, go ahead.', 'I took it yesterday.', 'Please take a seat.'], 0, '빈자리 여부 → No, go ahead (A).', '일반 의문문'],
['Can you send me the updated price list?', ['I\'ll e-mail it right away.', 'Prices went up.', 'It\'s a long list.'], 0, '요청 → 수락 (A).', '제안·요청'],
['Why don\'t you ask Kevin for help?', ['He\'s on vacation this week.', 'Because I asked.', 'Yes, he helped.'], 0, '제안 → 불가능 이유 (A).', '제안·요청'],
['The client wants to change the meeting time.', ['What time works for them?', 'We changed the menu.', 'It was a long meeting.'], 0, '평서문 → 되묻기 (A).', '평서문'],
['Should we hire more staff or pay overtime?', ['Let\'s discuss it with the manager.', 'Yes, we should.', 'They work hard.'], 0, '선택 의문문 → 제3의 응답(논의하자) (A).', '선택 의문문'],
['Weren\'t the brochures supposed to arrive today?', ['The printer called to say they\'d be late.', 'I read the brochure.', 'They arrived at the airport.'], 0, '부정 의문문 → 지연 소식 (A).', '부정·부가 의문문'],
['What did you think of the new office layout?', ['It\'s much more open.', 'I think so too.', 'On the fourth floor.'], 0, '의견 묻기 → 평가 (A).', 'Which·What'],
['How many people signed up for the workshop?', ['Over fifty so far.', 'Sign here, please.', 'It was a great workshop.'], 0, 'How many → 숫자 (A). sign 반복 함정 (B).', 'How'],
];

const PART34 = [
{
  id: 'p34-1', type: 'Part 3 · 대화',
  lines: [[1, 'Hi, I\'m calling about the apartment on Elm Street that was advertised online. Is it still available?'], [0, 'Yes, it is. It\'s a two-bedroom unit on the fourth floor, and the rent is fourteen hundred dollars a month.'], [1, 'Great. Does the rent include utilities?'], [0, 'Water is included, but tenants pay for electricity and gas. Would you like to see it this week?'], [1, 'Yes, could I come by on Thursday after work, around six?'], [0, 'Six works. I\'ll meet you in the lobby.']],
  qs: [
    { q: 'Why is the woman calling?', c: ['To complain about a repair', 'To ask about an apartment', 'To pay her rent', 'To cancel a lease'], a: 1, exp: '광고된 아파트가 아직 있는지 문의.' },
    { q: 'What is included in the rent?', c: ['Electricity', 'Gas', 'Water', 'Internet'], a: 2, exp: '"Water is included"' },
    { q: 'When will the speakers meet?', c: ['Thursday at 6', 'Thursday at 4', 'Friday at 6', 'This weekend'], a: 0, exp: '"Thursday after work, around six" → "Six works."' },
  ],
},
{
  id: 'p34-2', type: 'Part 3 · 대화',
  lines: [[0, 'Lisa, did you hear that the training session on the new accounting software has been moved?'], [1, 'No, I didn\'t. When is it now?'], [0, 'It\'s next Wednesday instead of Tuesday. The instructor had a scheduling conflict.'], [1, 'Oh no, I\'m meeting a client on Wednesday morning.'], [0, 'There\'s also an afternoon session at 3. Maybe you could attend that one.'], [1, 'That\'s a good idea. I\'ll e-mail the organizer to sign up.']],
  qs: [
    { q: 'What are the speakers mainly discussing?', c: ['A client meeting', 'A schedule change for training', 'A new accounting manager', 'A software purchase'], a: 1, exp: '교육 세션 일정 변경에 대한 대화.' },
    { q: 'What problem does the woman mention?', c: ['She has a prior appointment.', 'She cannot install the software.', 'She missed an e-mail.', 'She is going on vacation.'], a: 0, exp: '"I\'m meeting a client on Wednesday morning" → 선약.' },
    { q: 'What will the woman most likely do next?', c: ['Call the client', 'Contact the organizer', 'Cancel the training', 'Talk to the instructor'], a: 1, exp: '"I\'ll e-mail the organizer to sign up."' },
  ],
},
{
  id: 'p34-3', type: 'Part 3 · 3인 대화',
  lines: [[0, 'Thanks for meeting with us. We\'d like to discuss catering for our company anniversary party in June.'], [2, 'Of course. How many guests are you expecting?'], [1, 'Around one hundred and fifty. We\'d prefer a buffet rather than a sit-down dinner.'], [2, 'No problem. We can also provide vegetarian and gluten-free options.'], [0, 'That would be great. Could you send us a price estimate by Friday?'], [2, 'Certainly. I\'ll e-mail it to you by Thursday.']],
  qs: [
    { q: 'What event are the speakers planning?', c: ['A product launch', 'A company anniversary party', 'A retirement dinner', 'A wedding'], a: 1, exp: '"company anniversary party in June"' },
    { q: 'What type of meal do the clients want?', c: ['A sit-down dinner', 'A buffet', 'Box lunches', 'Light snacks only'], a: 1, exp: '"We\'d prefer a buffet"' },
    { q: 'What does the caterer agree to do?', c: ['Visit the venue', 'Provide a cost estimate', 'Lower the price', 'Hire more staff'], a: 1, exp: '견적서(price estimate)를 목요일까지 이메일로 보내기로 함.' },
  ],
},
{
  id: 'p34-4', type: 'Part 3 · 대화',
  lines: [[1, 'Excuse me, I bought this jacket here last week, but the zipper broke after I wore it twice.'], [0, 'I\'m sorry about that. Do you have your receipt?'], [1, 'Yes, here it is. I\'d like to exchange it for the same jacket, if possible.'], [0, 'Let me check our inventory. Hmm, it looks like we\'re out of your size in black, but we have it in navy.'], [1, 'Navy is fine. Thanks for your help.']],
  qs: [
    { q: 'What problem does the woman report?', c: ['She was charged twice.', 'A product is damaged.', 'An item was not delivered.', 'The store closed early.'], a: 1, exp: '지퍼가 고장남 → 제품 손상.' },
    { q: 'What does the man ask the woman for?', c: ['Her phone number', 'A receipt', 'Her membership card', 'A credit card'], a: 1, exp: '"Do you have your receipt?"' },
    { q: 'What does the woman decide to do?', c: ['Get a refund', 'Take a jacket in a different color', 'Order online', 'Come back later'], a: 1, exp: '검정 사이즈 없음 → 네이비로 교환.' },
  ],
},
{
  id: 'p34-5', type: 'Part 4 · 안내 방송',
  lines: [[0, 'Attention, passengers on Flight 208 to Vancouver. Due to severe weather in Vancouver, this flight has been delayed by approximately two hours. The new departure time is 5:45 P.M. We apologize for the inconvenience. Passengers may pick up a meal voucher at the customer service desk near Gate 14. We will provide further updates as soon as more information becomes available. Thank you for your patience.']],
  qs: [
    { q: 'What is the reason for the delay?', c: ['A mechanical problem', 'Bad weather', 'A crew shortage', 'Heavy traffic'], a: 1, exp: '"Due to severe weather"' },
    { q: 'What time will the flight depart?', c: ['3:45 P.M.', '4:45 P.M.', '5:45 P.M.', '6:45 P.M.'], a: 2, exp: '"The new departure time is 5:45 P.M."' },
    { q: 'What can passengers receive at the customer service desk?', c: ['A meal voucher', 'A hotel room', 'A full refund', 'A seat upgrade'], a: 0, exp: '"pick up a meal voucher"' },
  ],
},
{
  id: 'p34-6', type: 'Part 4 · 전화 메시지',
  lines: [[1, 'Hello, Mr. Fernandez. This is Julia from Clearview Dental Clinic. I\'m calling to remind you of your appointment tomorrow at 10:30 A.M. with Dr. Patel. Please arrive fifteen minutes early to fill out some updated insurance forms. If you need to reschedule, please call us at 555-0193 before 5 P.M. today. Also, please note that our parking lot is being repaved, so you\'ll need to park on Oak Street. Thank you, and see you tomorrow.']],
  qs: [
    { q: 'What is the purpose of the message?', c: ['To confirm a payment', 'To remind a patient of an appointment', 'To announce a new dentist', 'To cancel an appointment'], a: 1, exp: '내일 예약을 상기시키는 전화.' },
    { q: 'Why should Mr. Fernandez arrive early?', c: ['To complete some forms', 'To find parking', 'To meet a new doctor', 'To pay a bill'], a: 0, exp: '"to fill out some updated insurance forms"' },
    { q: 'What does the speaker say about the parking lot?', c: ['It is full.', 'It is under repair.', 'It is free.', 'It has moved.'], a: 1, exp: '"our parking lot is being repaved" → 공사 중.' },
  ],
},
{
  id: 'p34-7', type: 'Part 4 · 회의 발언',
  lines: [[0, 'Good morning, everyone. Before we begin, I have some exciting news. Our online sales increased by thirty percent last quarter, mainly thanks to the new mobile app. To keep this momentum going, we\'re going to hire two more developers next month. I\'d also like each team leader to submit ideas for improving the app by Friday. We\'ll review them at next week\'s meeting. Now, let\'s move on to the budget.']],
  qs: [
    { q: 'What contributed to the sales increase?', c: ['A new store', 'A mobile application', 'Lower prices', 'A TV commercial'], a: 1, exp: '"mainly thanks to the new mobile app"' },
    { q: 'What will the company do next month?', c: ['Open a branch', 'Hire more developers', 'Launch a new product', 'Reduce the budget'], a: 1, exp: '"hire two more developers next month"' },
    { q: 'What are team leaders asked to do?', c: ['Submit suggestions', 'Prepare a budget', 'Train new staff', 'Contact customers'], a: 0, exp: '"submit ideas for improving the app by Friday"' },
  ],
},
{
  id: 'p34-8', type: 'Part 4 · 투어 안내',
  lines: [[1, 'Welcome to the Riverside Art Museum. My name is Emma, and I\'ll be your guide today. Our tour will last about an hour. We\'ll start in the modern art gallery on the second floor, and then visit our special exhibition of Korean ceramics, which opened just last week. Please note that photography is not allowed in the special exhibition. At the end of the tour, you\'re welcome to visit the gift shop, where tour participants receive ten percent off any purchase.']],
  qs: [
    { q: 'Where does the talk most likely take place?', c: ['At a museum', 'At a factory', 'At a university', 'At a shopping mall'], a: 0, exp: '"Welcome to the Riverside Art Museum"' },
    { q: 'What is mentioned about the special exhibition?', c: ['It is closing soon.', 'It opened recently.', 'It requires a fee.', 'It is on the first floor.'], a: 1, exp: '"which opened just last week"' },
    { q: 'What benefit do tour participants receive?', c: ['Free parking', 'A discount at the gift shop', 'A free drink', 'A guidebook'], a: 1, exp: '"tour participants receive ten percent off"' },
  ],
},
];
