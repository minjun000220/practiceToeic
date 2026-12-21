/* 유형별 연습 추가 문제 — Part 3 (3) 기초 보충 3세트 + 중급 시각 자료 연계 20세트 */
var TYPEQ = window.TYPEQ || [];
{
const Q = (q, a, b, c, d, exp, t) => [q, [a, b, c, d], 0, exp, t];
const T = (head, rows) => `<table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const G = 'Look at the graphic. ';
TYPEQ.push({ id: 'tq3c', p3: [
// ---------- 기초 보충 ----------
{ lv: 1, s: `W: Hi, I bought this lamp yesterday, but the light doesn't turn on.
M: Did you try a different bulb?
W: Yes, I tried two. It still doesn't work.
M: Then I'll exchange it for a new one.`, q: [
  Q('Who most likely is the man?', 'A store employee', 'An electrician', 'A delivery driver', 'A designer', '교환 처리 → 매장 직원.', 'who'),
  Q('What is the problem with the lamp?', 'It does not turn on.', 'It is too heavy.', 'It is the wrong color.', 'It arrived late.', 'doesn\'t turn on.', 'problem'),
  Q('What will the man most likely do next?', 'Give the woman a new lamp', 'Repair the lamp', 'Give a refund', 'Call the factory', 'exchange it.', 'next') ] },
{ lv: 1, s: `M: Hello, I have a reservation, but my room key isn't working.
W: I'm sorry. Let me make you a new one.
M: Thanks. Also, the TV in my room has no sound.
W: I'll send someone to check it right away.`, q: [
  Q('What problem does the man mention first?', 'His key does not work.', 'His room is too small.', 'He lost his wallet.', 'He was charged twice.', 'room key isn\'t working.', 'problem'),
  Q('What is wrong with the TV?', 'It has no sound.', 'It has no picture.', 'It is too small.', 'It has no remote control.', 'no sound.', 'problem'),
  Q('Why will someone go to the man\'s room?', 'To check the TV', 'To clean the room', 'To deliver food', 'To change the key', 'TV 확인.', 'reason') ] },
{ lv: 1, s: `W: Excuse me, my bag got wet in the rain, and my papers are ruined.
M: Oh no. Do you need to print them again?
W: Yes, before my interview at noon.
M: You can use the printer in our business center.`, q: [
  Q('What is the woman\'s problem?', 'Her papers got wet.', 'She is late.', 'She lost her bag.', 'The printer is broken.', 'papers are ruined.', 'problem'),
  Q('What does the woman have at noon?', 'An interview', 'A lunch meeting', 'A flight', 'A class', 'interview at noon.', 'detail'),
  Q('What does the man suggest?', 'Using a printer in the business center', 'Buying a new bag', 'Calling the company', 'Drying the papers', 'business center printer.', 'request') ] },
{ lv: 1, s: `M: Hi, I ordered a blue shirt online, but you sent me a green one.
W: I'm sorry about that. Do you have the order number?
M: Yes, it's 4721. Also, the shirt is too small.
W: I'll send you a blue one in a larger size today.`, q: [
  Q('What is the man\'s problem?', 'He received the wrong item.', 'His order was late.', 'He was charged twice.', 'He lost his order number.', '파란색 대신 초록색.', 'problem'),
  Q('What else is wrong with the shirt?', 'It is too small.', 'It is torn.', 'It is too expensive.', 'It is dirty.', 'too small.', 'problem'),
  Q('What will the woman do today?', 'Send a different shirt', 'Give a refund', 'Call the factory', 'Cancel the order', 'send a blue one.', 'next') ] },
{ lv: 2, g: T(['Parking level', 'Spaces available'], [['P1', '0'], ['P2', '4'], ['P3', '27'], ['P4', '55']]), s: `W: I'm going to be late for the client lunch. The garage near the restaurant is almost full.
M: Which level are you on?
W: The second one, but the few spaces left are reserved for electric cars.
M: Then go to the next level down. There should be plenty there.`, q: [
  Q('What problem does the woman mention?', 'She cannot find a parking space.', 'She lost her car keys.', 'The restaurant is closed.', 'The client canceled lunch.', 'garage almost full.', 'problem'),
  Q(G + 'How many spaces are available on the level the man suggests?', '27', '0', '4', '55', '다음 층 = P3, 27.', 'graphic'),
  Q('Why can\'t the woman park on her current level?', 'The spaces are reserved for electric cars.', 'The level is closed.', 'Her car is too large.', 'She has no ticket.', 'reserved for electric cars.', 'reason') ] },
// ---------- 중급 시각 자료 ----------
{ lv: 2, g: T(['Supplier', 'Price per box', 'Delivery'], [['Ace Paper', '$28', '5 days'], ['Brightline', '$32', '2 days'], ['Copyco', '$25', '10 days'], ['Delta Office', '$35', 'Next day']]), s: `W: We're almost out of printer paper, and the quarterly reports have to be printed by Friday.
M: Copyco is the cheapest, but that delivery time won't work for us.
W: Right. And Delta is too expensive for our budget.
M: Then let's go with the one that gets here in two days. I'll place the order this afternoon.`, q: [
  Q('Why does the woman need paper soon?', 'Reports must be printed by Friday.', 'A client is visiting.', 'The printer was replaced.', 'An event was rescheduled.', 'quarterly reports by Friday.', 'reason'),
  Q(G + 'Which supplier will the speakers use?', 'Brightline', 'Ace Paper', 'Copyco', 'Delta Office', '2일 배송 = Brightline.', 'graphic'),
  Q('What will the man do this afternoon?', 'Place an order', 'Print the reports', 'Visit a supplier', 'Review the budget', 'place the order.', 'next') ] },
{ lv: 2, g: T(['Workshop', 'Room', 'Time'], [['Time Management', '201', '9:00'], ['Public Speaking', '202', '10:30'], ['Data Analysis', '203', '1:00'], ['Team Leadership', '204', '3:00']]), s: `M: Hi, I'm registered for the public speaking workshop, but the sign says that room is being painted.
W: Yes, sorry about that. That session has been moved to Room 204.
M: Won't that conflict with the afternoon session?
W: No, the leadership workshop doesn't start until three. Here's an updated program.`, q: [
  Q('Where most likely are the speakers?', 'At a training event', 'At a paint store', 'At a hotel front desk', 'At a job interview', '워크숍 등록.', 'who'),
  Q(G + 'Which room was originally scheduled for the man\'s workshop?', '202', '201', '203', '204', 'Public Speaking = 202.', 'graphic'),
  Q('What does the woman give the man?', 'An updated program', 'A room key', 'A name tag', 'A refund', 'updated program.', 'detail') ] },
{ lv: 2, g: T(['Model', 'Battery life', 'Weight'], [['NovaBook 13', '10 hours', '1.2 kg'], ['NovaBook 14', '12 hours', '1.5 kg'], ['NovaBook Pro', '15 hours', '1.9 kg'], ['NovaBook Air', '8 hours', '0.9 kg']]), s: `W: I travel a lot for work, so I need a laptop that's light and lasts on long flights.
M: How long are your flights usually?
W: Around eleven hours. And I don't want anything heavier than one and a half kilos.
M: Then this model is exactly what you need.`, q: [
  Q('Who most likely is the man?', 'A salesperson', 'A pilot', 'A computer programmer', 'A travel agent', '노트북 추천.', 'who'),
  Q(G + 'Which model does the man recommend?', 'NovaBook 14', 'NovaBook 13', 'NovaBook Pro', 'NovaBook Air', '11시간 이상 + 1.5kg 이하 → 14.', 'graphic'),
  Q('Why does the woman need a laptop with a long battery life?', 'She takes long flights.', 'She works outdoors.', 'Her office has no outlets.', 'She gives long presentations.', 'long flights.', 'reason') ] },
{ lv: 2, g: T(['Plan', 'Monthly fee', 'Classes per week'], [['Starter', '$40', '1'], ['Regular', '$70', '2'], ['Plus', '$95', '3'], ['Unlimited', '$120', 'Any']]), s: `M: I'd like to sign up for yoga classes, but I'm not sure which plan to choose.
W: How often would you like to come?
M: My doctor said I should exercise at least three times a week, but I can't come more than that.
W: Then this plan would be the best fit. I'll just need you to fill out this health form.`, q: [
  Q('Why does the man want to take classes?', 'His doctor recommended exercise.', 'He wants to become an instructor.', 'His friend invited him.', 'He received a free pass.', 'doctor said.', 'reason'),
  Q(G + 'How much will the man most likely pay per month?', '$95', '$40', '$70', '$120', '주 3회 → Plus $95.', 'graphic'),
  Q('What does the woman ask the man to do?', 'Fill out a form', 'Pay in cash', 'Take a trial class', 'Show an ID card', 'health form.', 'request') ] },
{ lv: 2, g: T(['Shuttle', 'Departs hotel'], [['1', '6:30 A.M.'], ['2', '7:15 A.M.'], ['3', '8:00 A.M.'], ['4', '8:45 A.M.']]), s: `W: Good morning. My flight leaves at ten, and I need to be at the airport two hours early.
M: The airport shuttle takes about forty-five minutes.
W: So which one should I take?
M: This one will get you there just in time. Would you like me to hold a seat for you?`, q: [
  Q('Where most likely are the speakers?', 'At a hotel', 'At an airport', 'At a bus station', 'At a travel agency', 'shuttle departs hotel.', 'who'),
  Q(G + 'Which shuttle will the woman most likely take?', 'Shuttle 2', 'Shuttle 1', 'Shuttle 3', 'Shuttle 4', '8시 도착 필요 − 45분 → 7:15.', 'graphic'),
  Q('What does the man offer to do?', 'Reserve a seat', 'Call a taxi', 'Change a flight', 'Carry luggage', 'hold a seat.', 'request') ] },
{ lv: 2, g: T(['Contractor', 'Estimate', 'Start date'], [['Hill Renovations', '$8,500', 'May 2'], ['Park & Sons', '$7,200', 'June 10'], ['Quick Build', '$9,800', 'April 20'], ['Stone Works', '$7,900', 'May 15']]), s: `M: We got four estimates for the office renovation.
W: The lease on our temporary space ends on May 31, so the work has to be done before then.
M: It takes about three weeks. That means we need to start no later than the first week of May.
W: OK, and Quick Build is way over budget. Let's go with the other one.`, q: [
  Q('What are the speakers mainly discussing?', 'Choosing a contractor', 'Moving to a new city', 'Signing a lease', 'Hiring an architect', '공사 업체 선정.', 'topic'),
  Q(G + 'Which contractor will the speakers choose?', 'Hill Renovations', 'Park & Sons', 'Quick Build', 'Stone Works', '5월 첫 주 이전 시작 + 예산 → Hill.', 'graphic'),
  Q('When does the lease on the temporary space end?', 'May 31', 'May 2', 'June 10', 'April 20', 'May 31.', 'detail') ] },
{ lv: 2, g: T(['Speaker', 'Session'], [['Dr. Grace Wu', 'Keynote — 9:00'], ['Tom Reyes', 'Panel — 10:30'], ['Nadia Kim', 'Workshop — 1:00'], ['Leo Hart', 'Closing — 4:00']]), s: `W: I just got a call from Tom Reyes. His train is delayed, and he won't arrive until after lunch.
M: Can we switch his session with someone else's?
W: Nadia said she's flexible. She can take his morning slot.
M: Great. I'll update the schedule on the screen.`, q: [
  Q('What problem does the woman report?', 'A speaker will arrive late.', 'A room is unavailable.', 'A train ticket was lost.', 'Lunch has not arrived.', 'train delayed.', 'problem'),
  Q(G + 'What time will Nadia Kim most likely speak?', '10:30', '9:00', '1:00', '4:00', 'Tom의 오전 슬롯(10:30).', 'graphic'),
  Q('What will the man do next?', 'Update a schedule', 'Call Tom Reyes', 'Order lunch', 'Book a train ticket', 'update the schedule.', 'next') ] },
{ lv: 2, g: T(['Size', 'Dimensions', 'Monthly rent'], [['S', '1.5 m × 1.5 m', '$45'], ['M', '2 m × 3 m', '$80'], ['L', '3 m × 4 m', '$130'], ['XL', '4 m × 6 m', '$190']]), s: `M: Hi, I'm moving out of my apartment, and I need to store some furniture for a couple of months.
W: What kind of furniture?
M: A sofa, a bed, and a few boxes. The sofa alone is about two and a half meters long.
W: Then you'll need at least the unit that's three by four.`, q: [
  Q('Why does the man need storage?', 'He is moving out of his apartment.', 'He bought new furniture.', 'His office is being renovated.', 'He is opening a store.', 'moving out.', 'reason'),
  Q(G + 'How much will the man most likely pay per month?', '$130', '$45', '$80', '$190', '3×4 = L $130.', 'graphic'),
  Q('According to the man, how long is the sofa?', 'About 2.5 meters', 'About 1.5 meters', 'About 3 meters', 'About 4 meters', 'two and a half meters.', 'detail') ] },
{ lv: 2, g: T(['Date', 'Event'], [['March 4', 'Board meeting'], ['March 11', 'Product launch'], ['March 18', 'Staff training'], ['March 25', 'Client visit']]), s: `W: I'm thinking of taking a few days off next month.
M: When were you planning to go?
W: Around the middle of the month. But I have to be here for the launch.
M: Then you could leave the day after the training. You don't really need to be at that client visit.`, q: [
  Q('What are the speakers mainly discussing?', 'Scheduling time off', 'Planning a product launch', 'Preparing for a client', 'Training new staff', '휴가 일정.', 'topic'),
  Q(G + 'When will the woman most likely leave?', 'March 19', 'March 5', 'March 12', 'March 26', '교육(18일) 다음 날.', 'graphic'),
  Q('What does the man imply about the client visit?', 'The woman does not have to attend it.', 'It has been canceled.', 'It will be held online.', 'He will lead it alone.', 'You don\'t need to be there.', 'detail') ] },
{ lv: 2, g: T(['Trail', 'Length', 'Difficulty'], [['Lakeside Loop', '3 km', 'Easy'], ['Pine Ridge', '7 km', 'Moderate'], ['Eagle Peak', '12 km', 'Hard'], ['River Path', '5 km', 'Easy']]), s: `M: Welcome to Greenwood Park. Can I help you choose a trail?
W: Yes. I'm hiking with my two kids, so nothing difficult.
M: How much time do you have?
W: About two hours. We'd like the longest easy one, if possible.`, q: [
  Q('Who most likely is the man?', 'A park employee', 'A sports coach', 'A school teacher', 'A tour bus driver', 'Welcome to the park.', 'who'),
  Q(G + 'Which trail will the woman most likely choose?', 'River Path', 'Lakeside Loop', 'Pine Ridge', 'Eagle Peak', '쉬운 코스 중 가장 긴 것 = 5km.', 'graphic'),
  Q('What will the woman do with her children?', 'Go hiking', 'Go swimming', 'Have a picnic', 'Take a boat tour', 'hiking with kids.', 'detail') ] },
{ lv: 2, g: T(['Floor', 'Tenant'], [['1', 'Lobby / Café'], ['2', 'Brenner Law'], ['3', 'Vista Design'], ['4', 'Open for lease']]), s: `W: Hi, I'm here for a two o'clock interview with the design firm.
M: Sure. Could you sign in here first?
W: Of course. Do I need a visitor badge?
M: Yes, here you go. Take the elevator on your right.`, q: [
  Q('Why is the woman visiting the building?', 'To attend an interview', 'To rent an office', 'To meet a lawyer', 'To have lunch', 'interview.', 'reason'),
  Q(G + 'Which floor will the woman go to?', '3', '1', '2', '4', 'design firm = Vista Design 3층.', 'graphic'),
  Q('What does the man ask the woman to do first?', 'Sign in', 'Show an ID', 'Wait in the café', 'Call the firm', 'sign in here first.', 'detail') ] },
{ lv: 2, g: T(['Month', 'Sales (units)'], [['January', '1,200'], ['February', '950'], ['March', '1,500'], ['April', '1,100']]), s: `M: Have you seen the first-quarter sales figures for the blender?
W: Yes. Sales dropped quite a bit in one month, didn't they?
M: That was when our main supplier had a shortage. We couldn't fill a lot of orders.
W: Well, the next month made up for it. Let's present this at Monday's meeting.`, q: [
  Q('What are the speakers mainly discussing?', 'Sales results', 'A new product design', 'A hiring plan', 'A supplier contract', '1분기 판매.', 'topic'),
  Q(G + 'When did the supplier have a shortage?', 'In February', 'In January', 'In March', 'In April', '판매 급감 = 2월.', 'graphic'),
  Q('What will the speakers do on Monday?', 'Present the figures at a meeting', 'Visit a supplier', 'Launch a new blender', 'Hire new staff', 'present at Monday\'s meeting.', 'next') ] },
{ lv: 2, g: T(['Option', 'Delivery time', 'Fee'], [['Standard', '5–7 days', 'Free'], ['Express', '2–3 days', '$9'], ['Overnight', 'Next day', '$25'], ['Same-day', 'Today', '$40']]), s: `W: I need to send these samples to a client in Boston.
M: When do they need them?
W: Their meeting is on Thursday, and today is Monday. But the budget is tight, so I don't want to pay for the fastest ones.
M: Then this option should get there in time without costing too much.`, q: [
  Q('What problem does the woman mention?', 'She has a limited budget.', 'The samples are damaged.', 'The client canceled.', 'She lost the address.', 'budget is tight.', 'problem'),
  Q(G + 'How much will the woman most likely pay?', '$9', 'Nothing', '$25', '$40', '목요일까지 + 저렴 → Express.', 'graphic'),
  Q('When is the client\'s meeting?', 'On Thursday', 'On Monday', 'On Friday', 'Today', 'Thursday.', 'detail') ] },
{ lv: 2, g: T(['Dish', 'Contains'], [['Garden Salad', 'Nuts'], ['Mushroom Soup', 'Dairy'], ['Grilled Fish', '—'], ['Pasta Alfredo', 'Dairy, Wheat']]), s: `M: Excuse me, I have a few food allergies. I can't eat dairy or nuts.
W: I understand. Our menu lists which dishes contain those.
M: Thanks. I'll have the only one that's safe for me, then.
W: Good choice. It's one of our most popular dishes.`, q: [
  Q('Where most likely are the speakers?', 'At a restaurant', 'At a grocery store', 'At a doctor\'s office', 'At a cooking class', '메뉴 주문.', 'who'),
  Q(G + 'What will the man order?', 'Grilled Fish', 'Garden Salad', 'Mushroom Soup', 'Pasta Alfredo', '유제품·견과 없는 유일한 메뉴.', 'graphic'),
  Q('What does the woman say about the dish?', 'It is popular.', 'It is new.', 'It is on sale.', 'It takes a long time.', 'most popular.', 'detail') ] },
{ lv: 2, g: T(['Exit', 'Leads to'], [['Exit A', 'City Hall'], ['Exit B', 'Central Library'], ['Exit C', 'Harbor Mall'], ['Exit D', 'Grand Hotel']]), s: `W: Excuse me, I'm trying to get to a conference at a hotel near this station.
M: Which hotel?
W: I'm not sure. It's across the street from the library, I think.
M: Then use the exit for the library. The hotel will be right in front of you.`, q: [
  Q('Why is the woman asking for directions?', 'She is going to a conference.', 'She is looking for a book.', 'She wants to go shopping.', 'She lost her ticket.', 'conference at a hotel.', 'reason'),
  Q(G + 'Which exit will the woman most likely use?', 'Exit B', 'Exit A', 'Exit C', 'Exit D', '도서관 출구 = B.', 'graphic'),
  Q('Where is the hotel located?', 'Across from the library', 'Next to City Hall', 'Inside the mall', 'Near the harbor', 'across the street from the library.', 'detail') ] },
{ lv: 2, g: T(['Package', 'Includes', 'Price'], [['Silver', 'Photos only', '$800'], ['Gold', 'Photos + video', '$1,300'], ['Platinum', 'Photos + video + album', '$1,800'], ['Diamond', 'All + drone footage', '$2,500']]), s: `M: Thanks for meeting with me. We'd like a photographer for our company's anniversary event.
W: Do you want video as well?
M: Yes, video would be great. But we don't need a printed album, and drone footage isn't allowed at the venue.
W: Then this package will cover everything you need.`, q: [
  Q('Who most likely is the woman?', 'A photographer', 'An event planner', 'A venue manager', 'A video editor', '사진 촬영 패키지 안내.', 'who'),
  Q(G + 'How much will the man most likely pay?', '$1,300', '$800', '$1,800', '$2,500', '사진+영상, 앨범·드론 X → Gold.', 'graphic'),
  Q('Why isn\'t the man interested in drone footage?', 'It is not permitted at the venue.', 'It is too expensive.', 'It takes too long.', 'His company owns a drone.', 'isn\'t allowed at the venue.', 'reason') ] },
{ lv: 2, g: T(['Line', 'Problem'], [['Line 1', 'None'], ['Line 2', 'Slow belt'], ['Line 3', 'None'], ['Line 4', 'Sensor error']]), s: `W: The maintenance report came in. Two production lines have issues.
M: Which one is more urgent?
W: The sensor error. If it isn't fixed, products could be packed incorrectly.
M: OK, I'll shut that line down now and call a technician.`, q: [
  Q('What are the speakers mainly discussing?', 'Equipment problems', 'A new product', 'A staff schedule', 'A shipping delay', '생산 라인 문제.', 'topic'),
  Q(G + 'Which line will the man shut down?', 'Line 4', 'Line 1', 'Line 2', 'Line 3', 'sensor error = Line 4.', 'graphic'),
  Q('What will the man do after shutting down the line?', 'Call a technician', 'Write a report', 'Pack products', 'Order new sensors', 'call a technician.', 'next') ] },
{ lv: 2, g: T(['Category', 'Budget', 'Spent'], [['Advertising', '$5,000', '$4,800'], ['Travel', '$3,000', '$1,200'], ['Equipment', '$4,000', '$3,900'], ['Training', '$2,000', '$500']]), s: `M: We need to buy two new monitors for the design team.
W: Hmm, the equipment budget is almost used up.
M: Could we move money from another category?
W: The one with the most left over is travel. I'll ask the finance director if we can use some of that.`, q: [
  Q('What problem does the woman mention?', 'A budget is nearly spent.', 'A monitor is broken.', 'A trip was canceled.', 'An order was wrong.', 'equipment budget almost used up.', 'problem'),
  Q(G + 'How much money is left in the category the woman mentions?', '$1,800', '$200', '$100', '$1,500', 'Travel 3,000−1,200 = 1,800.', 'graphic'),
  Q('What will the woman do next?', 'Talk to the finance director', 'Buy monitors', 'Cancel a trip', 'Hire a designer', 'ask the finance director.', 'next') ] },
{ lv: 2, g: T(['Bus', 'Route', 'Next arrival'], [['7', 'Downtown', '3 min'], ['12', 'University', '8 min'], ['18', 'Airport', '15 min'], ['25', 'Stadium', '20 min']]), s: `W: Excuse me, is this the right stop for the airport?
M: Yes, but the airport bus won't come for a while.
W: My flight check-in closes soon. Is there a faster way?
M: Take the downtown bus and transfer to the airport train. It's quicker.`, q: [
  Q('Why is the woman in a hurry?', 'Her check-in closes soon.', 'She is late for class.', 'She has a meeting downtown.', 'She missed a bus.', 'check-in closes soon.', 'reason'),
  Q(G + 'How soon will the bus the man recommends arrive?', 'In 3 minutes', 'In 8 minutes', 'In 15 minutes', 'In 20 minutes', 'Downtown 버스 = 3분.', 'graphic'),
  Q('What will the woman most likely do next?', 'Take the downtown bus', 'Take a taxi', 'Wait for bus 18', 'Change her flight', '추천대로.', 'next') ] },
]});
}
