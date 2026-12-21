/* 유형별 연습 추가 문제 — Part 3 (4) 중급: 의도 파악 20세트 */
var TYPEQ = window.TYPEQ || [];
{
const Q = (q, a, b, c, d, exp, t) => [q, [a, b, c, d], 0, exp, t];
const MEAN = (who, line) => `Why does the ${who} say, "${line}"?`;
const IMP = (who, line) => `What does the ${who} imply when ${who === 'man' ? 'he' : 'she'} says, "${line}"?`;
TYPEQ.push({ id: 'tq3d', p3: [
{ lv: 2, s: `M: Hi, Jenna. I'm putting together the agenda for Thursday's budget meeting.
W: Are you including the proposal for new laptops?
M: I was planning to. Do you think it'll be approved?
W: Well, the director rejected a similar request last quarter.
M: Hmm. Then I'd better add more data on how the old ones are slowing us down.`, q: [
  Q('Who most likely is the man?', 'An office employee preparing a meeting', 'A laptop salesperson', 'A company director', 'A computer technician', '안건 준비 중인 직원.', 'who'),
  Q(IMP('woman', 'the director rejected a similar request last quarter'), 'The proposal may not be approved.', 'The director has left the company.', 'The laptops have already been purchased.', 'The meeting should be canceled.', '비슷한 요청 거절 → 승인 어려울 수도.', 'intent'),
  Q('What will the man most likely do next?', 'Add more supporting data', 'Cancel the proposal', 'Buy new laptops', 'Talk to the director', 'add more data.', 'next') ] },
{ lv: 2, s: `W: Excuse me, are you the building manager?
M: Yes, I'm Carl. How can I help?
W: I'm in Suite 410. The heating hasn't worked since Monday.
M: I'm sorry. Our technician is fully booked this week.
W: It's below ten degrees in our office.
M: I understand. I'll call an outside company today.`, q: [
  Q('Who most likely is the man?', 'A building manager', 'A heating technician', 'A real estate agent', 'A security guard', 'Yes, I\'m Carl (building manager).', 'who'),
  Q(MEAN('woman', 'It\'s below ten degrees in our office'), 'To stress that the problem is urgent', 'To ask for a cooler office', 'To complain about the weather', 'To explain why she is late', '긴급함 강조.', 'intent'),
  Q('What will the man do today?', 'Contact an outside company', 'Fix the heater himself', 'Move the woman\'s office', 'Give a discount on rent', 'call an outside company.', 'next') ] },
{ lv: 2, s: `M: Did you hear that Sunrise Bakery is closing its downtown shop?
W: Really? It's always full of customers.
M: The rent there went up by almost forty percent.
W: Wow. That would hurt any small business.
M: They're moving to a smaller place near the train station.`, q: [
  Q('What are the speakers mainly discussing?', 'A business that is relocating', 'A new train station', 'A bakery\'s new menu', 'Rising food prices', '빵집 이전.', 'topic'),
  Q(MEAN('woman', 'It\'s always full of customers'), 'She is surprised the shop is closing.', 'She thinks the shop is too crowded.', 'She wants to work there.', 'She does not like waiting in line.', '장사 잘 되는데 의외.', 'intent'),
  Q('Why is the bakery leaving its current location?', 'The rent increased.', 'It lost customers.', 'The building is being sold.', 'It needs a bigger kitchen.', 'rent went up.', 'reason') ] },
{ lv: 2, s: `W: The catering company just called. They can't deliver the lunch for tomorrow's seminar.
M: Tomorrow? That doesn't give us much time.
W: I know. I've already called two other caterers, and they're both booked.
M: There's a deli across the street. They do large orders.
W: Good thinking. I'll go over there now.`, q: [
  Q('What problem does the woman report?', 'A caterer canceled a delivery.', 'A seminar was postponed.', 'A speaker is sick.', 'The deli is closed.', 'can\'t deliver lunch.', 'problem'),
  Q(MEAN('man', 'That doesn\'t give us much time'), 'He is worried about finding a replacement quickly.', 'He wants to delay the seminar.', 'He has no time to attend.', 'He thinks the caterer is late.', '대체 업체 찾기 시간 부족.', 'intent'),
  Q('What will the woman do next?', 'Visit a deli', 'Call the speaker', 'Cancel the seminar', 'Order pizza online', 'go over there now.', 'next') ] },
{ lv: 2, s: `M: Ms. Taylor, the client from Hanson Corporation is waiting in the lobby.
W: Already? Our meeting isn't until eleven.
M: He said his previous appointment finished early.
W: OK. Could you take him to the conference room and offer him some coffee? I'll be there in ten minutes.`, q: [
  Q('Why did the client arrive early?', 'His earlier appointment ended early.', 'He had the wrong time.', 'He wanted a tour.', 'His train arrived early.', 'previous appointment finished early.', 'reason'),
  Q(MEAN('woman', 'Our meeting isn\'t until eleven'), 'She did not expect the client so soon.', 'She wants to cancel the meeting.', 'She is not ready to leave.', 'She forgot about the meeting.', '예상보다 일찍 옴.', 'intent'),
  Q('What does the woman ask the man to do?', 'Take the client to a conference room', 'Reschedule the meeting', 'Call Hanson Corporation', 'Prepare a contract', 'take him to the conference room.', 'request') ] },
{ lv: 2, s: `W: Hi, I'm calling from Fresh Market. Your grocery order is ready, but we're out of the organic milk you ordered.
M: Oh. Do you have any other brand of organic milk?
W: We have Green Valley, but it's a dollar more.
M: That's fine. Just add it to my order.
W: OK. The driver will be there between four and five.`, q: [
  Q('Who most likely is the woman?', 'A grocery store employee', 'A farmer', 'A delivery driver', 'A restaurant owner', 'Fresh Market에서 전화.', 'who'),
  Q(MEAN('man', 'That\'s fine'), 'He accepts the higher price.', 'He feels well.', 'He wants to cancel the order.', 'He will pick up the milk himself.', '1달러 더 비싸도 괜찮다.', 'intent'),
  Q('When will the order arrive?', 'Between four and five', 'Tomorrow morning', 'In one hour', 'At noon', 'between four and five.', 'detail') ] },
{ lv: 2, s: `M: Linda, the marketing team wants to move the product launch up by two weeks.
W: Two weeks? The packaging design isn't even finished.
M: They said a competitor is releasing a similar product next month.
W: I see why they're worried. Let me talk to the design team and see what's possible.`, q: [
  Q('Why does the marketing team want an earlier launch?', 'A competitor is releasing a similar product.', 'Customers asked for it.', 'The packaging is finished.', 'Sales have dropped.', 'competitor releasing.', 'reason'),
  Q(MEAN('woman', 'The packaging design isn\'t even finished'), 'She doubts the new schedule is realistic.', 'She wants to change the design.', 'She is responsible for the packaging.', 'She thinks the product is not ready.', '일정 앞당기기 어렵다.', 'intent'),
  Q('What will the woman do next?', 'Talk to the design team', 'Contact the competitor', 'Cancel the launch', 'Change the price', 'talk to the design team.', 'next') ] },
{ lv: 2, s: `W: Thanks for coming in, Mr. Lim. I've looked over your résumé.
M: Thank you for having me.
W: I see you managed a team of fifteen at your last job.
M: Yes, for about three years.
W: That's more than we usually see for this position. Can you tell me about a challenge you faced as a manager?`, q: [
  Q('Where most likely are the speakers?', 'At a job interview', 'At a team meeting', 'At a training session', 'At a résumé workshop', '이력서 검토 + 질문.', 'who'),
  Q(MEAN('woman', 'That\'s more than we usually see for this position'), 'She is impressed by the man\'s experience.', 'She thinks the man is too old.', 'She wants a larger team.', 'She is worried about the salary.', '경력이 기대 이상 → 긍정 평가.', 'intent'),
  Q('What does the woman ask the man about?', 'A difficulty he dealt with', 'His salary expectations', 'His start date', 'His education', 'a challenge you faced.', 'detail') ] },
{ lv: 2, s: `M: Excuse me. I booked a car for three days, but the one you gave me has a warning light on.
W: I'm so sorry. Which light is it?
M: The tire pressure one. I'm driving to the mountains this afternoon.
W: Let's not take any chances. I'll give you a different car right away, and there's no extra charge for the upgrade.`, q: [
  Q('Who most likely is the woman?', 'A car rental agent', 'A mechanic', 'A tour guide', 'A hotel clerk', '렌터카 교체.', 'who'),
  Q(MEAN('woman', 'Let\'s not take any chances'), 'She wants to avoid any risk to the man.', 'She thinks the man drives badly.', 'She will check the tire later.', 'She does not want to rent the car.', '위험 감수 X → 차 교체.', 'intent'),
  Q('What does the woman say about the new car?', 'There is no extra charge.', 'It is smaller.', 'It must be returned today.', 'It uses more fuel.', 'no extra charge.', 'detail') ] },
{ lv: 2, s: `W: How did the presentation to the investors go?
M: Well, they asked a lot of questions about our expansion costs.
W: That's a good sign, isn't it?
M: Maybe. But they also asked for a revised financial plan by next week.
W: Then we'd better get started. I'll book a meeting room for tomorrow morning.`, q: [
  Q('What are the speakers mainly discussing?', 'A meeting with investors', 'A new store opening', 'A job candidate', 'A travel budget', '투자자 발표.', 'topic'),
  Q(MEAN('woman', 'That\'s a good sign, isn\'t it?'), 'She thinks the investors are interested.', 'She sees a sign on the wall.', 'She disagrees with the man.', 'She wants to end the project.', '질문 많음 = 관심.', 'intent'),
  Q('What will the woman do?', 'Reserve a meeting room', 'Call the investors', 'Write a financial plan alone', 'Visit a bank', 'book a meeting room.', 'next') ] },
{ lv: 2, s: `M: I'm calling about the apartment on Maple Street. Is it still available?
W: Yes, but three other people are coming to see it this afternoon.
M: Could I come by during my lunch break, around twelve?
W: Sure. I'll meet you there. Please bring a copy of your ID and proof of income.`, q: [
  Q('Who most likely is the woman?', 'A rental agent', 'A bank employee', 'A moving company worker', 'A building inspector', '아파트 안내.', 'who'),
  Q(IMP('woman', 'three other people are coming to see it this afternoon'), 'The man should act quickly.', 'The apartment is too crowded.', 'She is too busy to meet the man.', 'The apartment has been rented.', '경쟁자 있음 → 서둘러라.', 'intent'),
  Q('What does the woman ask the man to bring?', 'Identification and proof of income', 'A deposit check', 'A moving schedule', 'A reference letter', 'ID and proof of income.', 'request') ] },
{ lv: 2, s: `W: Have you started the training videos for new staff?
M: I've written the scripts, but we don't have a studio to record in.
W: What about the empty office on the third floor?
M: It's quiet, but the lighting isn't great.
W: I can lend you the lights from my photography kit.
M: Perfect. I'll set up there on Wednesday.`, q: [
  Q('What problem does the man mention?', 'There is no place to record.', 'The scripts are not written.', 'The office is noisy.', 'The camera is broken.', 'don\'t have a studio.', 'problem'),
  Q(MEAN('man', 'the lighting isn\'t great'), 'The room is not ideal for filming.', 'He wants to move offices.', 'The electricity is off.', 'He prefers working at night.', '촬영에 조명 부적합.', 'intent'),
  Q('What will the man do on Wednesday?', 'Set up to record videos', 'Buy lights', 'Hire new staff', 'Rewrite the scripts', 'set up there.', 'next') ] },
{ lv: 2, s: `M: Good morning. I'd like to open a business account for my new café.
W: Congratulations. Do you have your business registration certificate?
M: I applied for it last week, but it hasn't arrived yet.
W: Unfortunately, I can't open the account without it.
M: I see. I'll come back once I have it.`, q: [
  Q('Where most likely does the woman work?', 'At a bank', 'At a café', 'At a government office', 'At a post office', 'business account 개설.', 'who'),
  Q(MEAN('man', 'I applied for it last week'), 'To explain that he does not have the document yet', 'To show that he is well prepared', 'To ask for a faster process', 'To complain about the bank', '아직 서류 없음.', 'intent'),
  Q('What will the man most likely do?', 'Return later with a document', 'Open a personal account', 'Apply for a loan', 'Call the government office', 'come back once I have it.', 'next') ] },
{ lv: 2, s: `W: Did you see the e-mail about the new expense software?
M: Yes. Everyone has to start using it on the first of the month.
W: I tried it yesterday. It took me thirty minutes to submit one receipt.
M: There's a training session on Friday. Maybe that will help.`, q: [
  Q('What are the speakers mainly discussing?', 'New expense software', 'A training budget', 'A delayed payment', 'A team schedule', '새 경비 프로그램.', 'topic'),
  Q(MEAN('woman', 'It took me thirty minutes to submit one receipt'), 'To indicate that the software is difficult to use', 'To show she works quickly', 'To explain why she was late', 'To praise the new system', '사용 어려움.', 'intent'),
  Q('What does the man mention about Friday?', 'There is a training session.', 'The software will be removed.', 'Receipts are due.', 'The office is closed.', 'training session on Friday.', 'detail') ] },
{ lv: 2, s: `M: Hi, I ordered a sofa from your store last month. It was supposed to arrive today.
W: Let me check... I'm afraid it's still at our warehouse.
M: I took the day off work to wait for it.
W: I'm very sorry. I can arrange delivery for Saturday and refund the delivery fee.`, q: [
  Q('What is the man\'s problem?', 'His furniture was not delivered.', 'His sofa is damaged.', 'He was charged twice.', 'He ordered the wrong color.', 'still at our warehouse.', 'problem'),
  Q(MEAN('man', 'I took the day off work to wait for it'), 'To express frustration', 'To ask for a day off', 'To explain he is free today', 'To request an earlier delivery', '불만 표현.', 'intent'),
  Q('What does the woman offer?', 'A refund of the delivery fee', 'A discount on the sofa', 'A free chair', 'Same-day delivery', 'refund the delivery fee.', 'detail') ] },
{ lv: 2, s: `W: The printer in our department keeps jamming. Should we call the repair company again?
M: They've been here three times this month.
W: True. Maybe it's time to replace it.
M: I agree. I'll ask purchasing for a few quotes.`, q: [
  Q('What problem are the speakers discussing?', 'A printer that keeps jamming', 'A late repair bill', 'A missing delivery', 'A broken computer', 'keeps jamming.', 'problem'),
  Q(IMP('man', 'They\'ve been here three times this month'), 'Repairs have not solved the problem.', 'The repair company is very fast.', 'The printer is new.', 'He likes the repair company.', '수리해도 소용없음.', 'intent'),
  Q('What will the man do?', 'Request price quotes', 'Fix the printer himself', 'Call the repair company', 'Move to another office', 'ask purchasing for quotes.', 'next') ] },
{ lv: 2, s: `M: Are you going to the networking event downtown tonight?
W: I wasn't planning to. I have a lot of work to finish.
M: The CEO of Barton Media will be there. You said you wanted to meet her.
W: Oh, that changes things. What time does it start?`, q: [
  Q('What are the speakers mainly discussing?', 'An event tonight', 'A job offer', 'A media report', 'A work deadline', 'networking event.', 'topic'),
  Q(MEAN('woman', 'that changes things'), 'She will probably attend the event.', 'She will change her job.', 'She is upset about the news.', 'She cannot finish her work.', 'CEO 온다 → 갈 생각.', 'intent'),
  Q('Who will be at the event?', 'The CEO of a media company', 'The woman\'s manager', 'A famous writer', 'A city official', 'CEO of Barton Media.', 'detail') ] },
{ lv: 2, s: `W: Hello, this is Dr. Lee's office. I'm calling to confirm your appointment for tomorrow at nine.
M: Thanks for calling. Actually, I need to reschedule. I have a business trip.
W: We have an opening next Tuesday at two.
M: I'm flying back Tuesday afternoon.
W: How about Wednesday morning, then?`, q: [
  Q('Why does the man want to change his appointment?', 'He is going on a business trip.', 'He feels better.', 'He has a meeting at nine.', 'He forgot the date.', 'business trip.', 'reason'),
  Q(MEAN('man', 'I\'m flying back Tuesday afternoon'), 'He is not available at the suggested time.', 'He wants a morning flight.', 'He will come right after landing.', 'He has canceled his trip.', '화요일 2시 불가.', 'intent'),
  Q('What does the woman suggest next?', 'An appointment on Wednesday', 'A phone consultation', 'Another doctor', 'An appointment tomorrow', 'Wednesday morning.', 'detail') ] },
{ lv: 2, s: `M: I've reviewed the draft of the annual report.
W: What did you think?
M: The writing is clear, but the charts in section three use last year's numbers.
W: Oh no. I must have opened the wrong file.
M: It happens. Just send me the updated charts by Thursday.`, q: [
  Q('What problem does the man find?', 'Some charts contain old data.', 'The report is too long.', 'A file was deleted.', 'The writing is unclear.', 'last year\'s numbers.', 'problem'),
  Q(MEAN('man', 'It happens'), 'To reassure the woman', 'To explain a computer error', 'To describe a common event', 'To criticize the woman', '흔한 실수 → 안심시킴.', 'intent'),
  Q('What does the man ask the woman to do?', 'Send updated charts', 'Rewrite section three', 'Present the report', 'Call the printer', 'send me the updated charts.', 'request') ] },
{ lv: 2, s: `W: The city approved our permit for the outdoor concert in June.
M: Great news! Did they have any conditions?
W: The music has to stop by ten P.M.
M: Our headline band usually plays until eleven.
W: Then we'll need to start the whole program earlier.`, q: [
  Q('What are the speakers mainly discussing?', 'Plans for an outdoor concert', 'A new band member', 'A city election', 'A noise complaint', '야외 콘서트.', 'topic'),
  Q(IMP('man', 'Our headline band usually plays until eleven'), 'The schedule will need to be changed.', 'The band is very popular.', 'The concert should be canceled.', 'He wants a different band.', '10시 종료 조건과 충돌.', 'intent'),
  Q('What will the speakers most likely do?', 'Start the program earlier', 'Apply for another permit', 'Move the concert indoors', 'Hire a new band', 'start earlier.', 'next') ] },
]});
}
