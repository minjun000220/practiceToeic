/* 유형별 연습 추가 문제 — Part 3 (1) 기초: 시각 자료 연계 20세트 */
var TYPEQ = window.TYPEQ || [];
{
// Q(질문, 정답, 오답1, 오답2, 오답3, 해설, 유형) — 보기 순서는 Bank 가 섞음
const Q = (q, a, b, c, d, exp, t) => [q, [a, b, c, d], 0, exp, t];
const T = (head, rows) => `<table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const G = 'Look at the graphic. ';
TYPEQ.push({ id: 'tq3a', p3: [
{ lv: 1, g: T(['Item', 'Price'], [['Small coffee', '$2'], ['Large coffee', '$3'], ['Tea', '$2.50'], ['Muffin', '$3.50']]), s: `M: Hi, can I get a large coffee, please?
W: Sure. Would you like anything to eat with that?
M: No, thanks. Just the coffee.
W: OK. You can pick it up at the end of the counter.`, q: [
  Q('Where most likely are the speakers?', 'At a café', 'At a bank', 'At a library', 'At a hotel', '커피 주문 → 카페.', 'who'),
  Q(G + 'How much will the man pay?', '$3', '$2', '$2.50', '$3.50', 'Large coffee = $3.', 'graphic'),
  Q('What does the woman tell the man to do?', 'Pick up his order at the counter', 'Pay with a card', 'Sit at a table', 'Come back later', '"pick it up at the end of the counter"', 'request') ] },
{ lv: 1, g: T(['Floor', 'Department'], [['1', 'Shoes'], ['2', 'Women\'s Clothing'], ['3', 'Men\'s Clothing'], ['4', 'Home Goods']]), s: `W: Excuse me. I'm looking for a winter jacket for my husband.
M: Men's clothing is upstairs. Take the elevator right over there.
W: Thank you. Is there a sale this week?
M: Yes, all jackets are 20 percent off.`, q: [
  Q('What is the woman shopping for?', 'A jacket', 'Shoes', 'A lamp', 'A dress', 'winter jacket.', 'topic'),
  Q(G + 'Which floor will the woman most likely go to?', 'Floor 3', 'Floor 1', 'Floor 2', 'Floor 4', 'Men\'s Clothing = 3층.', 'graphic'),
  Q('What does the man say about jackets?', 'They are on sale.', 'They are sold out.', 'They come in one size.', 'They are new arrivals.', '20 percent off.', 'detail') ] },
{ lv: 1, g: T(['Bus', 'Destination', 'Departs'], [['10', 'Airport', '9:00'], ['15', 'City Hall', '9:15'], ['22', 'Central Park', '9:30'], ['31', 'University', '9:45']]), s: `M: Excuse me, which bus goes to the airport?
W: Bus 10. But it leaves in two minutes, so you should hurry.
M: Oh no, I need to buy a ticket first.
W: You can buy one from the driver.`, q: [
  Q('What is the man\'s problem?', 'He has not bought a ticket.', 'He missed his flight.', 'He lost his bag.', 'He is at the wrong station.', '"I need to buy a ticket first."', 'problem'),
  Q(G + 'What time is it now?', '8:58', '9:13', '9:28', '9:43', 'Bus 10 9:00 출발까지 2분 → 8:58.', 'graphic'),
  Q('What does the woman suggest?', 'Buying a ticket from the driver', 'Taking a taxi', 'Waiting for the next bus', 'Calling the airport', '"buy one from the driver"', 'request') ] },
{ lv: 1, g: T(['Room', 'Size', 'Price per night'], [['Standard', '1 bed', '$80'], ['Twin', '2 beds', '$100'], ['Suite', '2 beds + sofa', '$150'], ['Family', '3 beds', '$180']]), s: `W: Hello, I'd like to book a room for this Friday.
M: Of course. How many people will be staying?
W: Just me and my sister. We'd like separate beds, please.
M: No problem. I can book that for you now. May I have your name?`, q: [
  Q('Who most likely is the man?', 'A hotel clerk', 'A travel writer', 'A taxi driver', 'A restaurant server', '객실 예약 응대.', 'who'),
  Q(G + 'How much will the woman pay per night?', '$100', '$80', '$150', '$180', '2명, 침대 따로 → Twin $100.', 'graphic'),
  Q('What will the woman most likely do next?', 'Give her name', 'Pay for the room', 'Check out', 'Call her sister', '"May I have your name?"', 'next') ] },
{ lv: 1, g: T(['Day', 'Weather'], [['Monday', '☀ Sunny'], ['Tuesday', '🌧 Rainy'], ['Wednesday', '☁ Cloudy'], ['Thursday', '☀ Sunny']]), s: `M: We should plan the team picnic for this week.
W: Good idea. But we can't do it on a rainy day.
M: Right. And I'm busy on Monday.
W: Then let's choose the other sunny day.`, q: [
  Q('What are the speakers discussing?', 'Planning a team event', 'Buying an umbrella', 'A sales report', 'A new office', 'team picnic 계획.', 'topic'),
  Q(G + 'When will the picnic most likely be held?', 'Thursday', 'Monday', 'Tuesday', 'Wednesday', '월요일 불가, 다른 맑은 날 = 목요일.', 'graphic'),
  Q('Why can\'t the man go on Monday?', 'He is busy.', 'It will rain.', 'He will be traveling.', 'The park is closed.', '"I\'m busy on Monday."', 'reason') ] },
{ lv: 1, g: T(['Class', 'Time'], [['Yoga', '7 A.M.'], ['Swimming', '9 A.M.'], ['Tennis', '5 P.M.'], ['Dance', '7 P.M.']]), s: `W: Hi, I just joined the gym. I'd like to take a class.
M: Great. When are you free?
W: I work during the day, so only after work. I finish at 6, though.
M: Then this evening class would be perfect for you.`, q: [
  Q('Why is the woman talking to the man?', 'To sign up for a class', 'To cancel a membership', 'To apply for a job', 'To buy equipment', 'take a class.', 'topic'),
  Q(G + 'Which class will the woman most likely take?', 'Dance', 'Yoga', 'Swimming', 'Tennis', '6시 이후 → 7 P.M. Dance.', 'graphic'),
  Q('Why can the woman only come in the evening?', 'She works during the day.', 'She has classes in the morning.', 'She lives far away.', 'She takes care of children.', '"I work during the day."', 'reason') ] },
{ lv: 1, g: T(['Size', 'Price'], [['Small (8 in.)', '$10'], ['Medium (12 in.)', '$14'], ['Large (16 in.)', '$18'], ['Party (20 in.)', '$24']]), s: `M: Hi, I'd like to order a pizza for delivery.
W: Sure. What size would you like?
M: The biggest one you have. We're having a party at the office.
W: OK. It'll be there in about 30 minutes.`, q: [
  Q('Why is the man ordering food?', 'For an office party', 'For a family dinner', 'For a picnic', 'For a cooking class', '"having a party at the office"', 'reason'),
  Q(G + 'How much will the man pay for the pizza?', '$24', '$10', '$14', '$18', '가장 큰 것 = Party $24.', 'graphic'),
  Q('According to the woman, when will the pizza arrive?', 'In about 30 minutes', 'In an hour', 'In 10 minutes', 'Tomorrow', '"about 30 minutes"', 'detail') ] },
{ lv: 1, g: T(['Office', 'Room'], [['Human Resources', '101'], ['Accounting', '102'], ['Marketing', '201'], ['IT Support', '202']]), s: `W: Excuse me. My computer won't turn on. Who should I talk to?
M: You should go to the IT support office. It's on the second floor.
W: Thanks. Do they open early?
M: Yes, at 8. You can go right now.`, q: [
  Q('What problem does the woman have?', 'Her computer is not working.', 'She lost her ID card.', 'She is late for a meeting.', 'She cannot find a document.', '"My computer won\'t turn on."', 'problem'),
  Q(G + 'Which room will the woman go to?', '202', '101', '102', '201', 'IT Support = 202.', 'graphic'),
  Q('What will the woman most likely do next?', 'Visit the IT office', 'Call a technician', 'Buy a new computer', 'Go home', '"You can go right now."', 'next') ] },
{ lv: 1, g: T(['Movie', 'Start time'], [['Space Trip', '5:00'], ['Happy Farm', '6:30'], ['The Detective', '8:00'], ['Ocean Life', '9:30']]), s: `M: Do you want to see a movie tonight?
W: Sure. But I finish work at 7, and I need time to eat dinner.
M: Then let's see the 9:30 show.
W: Sounds good. I'll buy the tickets online.`, q: [
  Q('What are the speakers mainly discussing?', 'Plans for the evening', 'A work project', 'A new restaurant', 'A train schedule', '오늘 밤 영화 계획.', 'topic'),
  Q(G + 'Which movie will the speakers see?', 'Ocean Life', 'Space Trip', 'Happy Farm', 'The Detective', '9:30 = Ocean Life.', 'graphic'),
  Q('What will the woman do?', 'Buy tickets online', 'Make dinner', 'Call a friend', 'Leave work early', '"I\'ll buy the tickets online."', 'next') ] },
{ lv: 1, g: T(['Parking Area', 'Rate per hour'], [['Lot A', '$2'], ['Lot B', '$3'], ['Lot C', '$4'], ['Garage D', '$5']]), s: `W: Where did you park this morning?
M: In the lot next to the bank. It cost three dollars an hour.
W: That's expensive. Lot A is cheaper, but it's a ten-minute walk.
M: I'll try Lot A tomorrow. I could use the exercise.`, q: [
  Q('What are the speakers discussing?', 'Where to park', 'Where to eat', 'How to open a bank account', 'Which bus to take', '주차장 얘기.', 'topic'),
  Q(G + 'Where did the man park this morning?', 'Lot B', 'Lot A', 'Lot C', 'Garage D', '$3 = Lot B.', 'graphic'),
  Q('What does the woman say about Lot A?', 'It is a ten-minute walk away.', 'It is always full.', 'It is closed tomorrow.', 'It is the most expensive.', '"ten-minute walk"', 'detail') ] },
{ lv: 1, g: T(['Speaker', 'Topic', 'Time'], [['Dr. Lee', 'Healthy Eating', '10:00'], ['Ms. Brown', 'Saving Money', '11:00'], ['Mr. Davis', 'Online Safety', '1:00'], ['Ms. Kim', 'Travel Tips', '2:00']]), s: `M: Are you going to any talks at the community fair?
W: Yes, I want to hear the one about saving money.
M: Me too. But I have a doctor's appointment in the morning.
W: That's too bad. I'll take notes for you.`, q: [
  Q('Why can\'t the man attend the talk?', 'He has a doctor\'s appointment.', 'He has to work.', 'He is not interested.', 'He will be traveling.', 'doctor\'s appointment.', 'reason'),
  Q(G + 'Which speaker does the woman want to hear?', 'Ms. Brown', 'Dr. Lee', 'Mr. Davis', 'Ms. Kim', 'Saving Money = Ms. Brown.', 'graphic'),
  Q('What does the woman offer to do?', 'Take notes for the man', 'Drive the man to the fair', 'Record the talk', 'Buy tickets', '"I\'ll take notes for you."', 'request') ] },
{ lv: 1, g: T(['Plan', 'Data', 'Price per month'], [['Basic', '5 GB', '$20'], ['Plus', '10 GB', '$30'], ['Premium', '20 GB', '$40'], ['Unlimited', 'No limit', '$50']]), s: `W: Hi, I want to change my phone plan. I always use more than my data limit.
M: How much data do you use each month?
W: About 15 gigabytes.
M: Then I'd recommend the plan with 20 gigabytes.`, q: [
  Q('Who most likely is the man?', 'A phone store employee', 'A bank teller', 'A computer repair person', 'A delivery driver', '요금제 상담.', 'who'),
  Q(G + 'How much will the woman most likely pay each month?', '$40', '$20', '$30', '$50', '20GB = Premium $40.', 'graphic'),
  Q('Why does the woman want to change her plan?', 'She uses too much data.', 'She is moving abroad.', 'Her phone is broken.', 'She wants a lower price.', '데이터 한도 초과.', 'reason') ] },
{ lv: 1, g: T(['Flight', 'To', 'Gate'], [['KA 301', 'Tokyo', '12'], ['KA 455', 'Seoul', '15'], ['KA 520', 'Bangkok', '18'], ['KA 610', 'Sydney', '21']]), s: `M: Excuse me, I'm on the flight to Seoul. Is this the right gate?
W: No, this is Gate 12. You need to go to your gate down the hall.
M: Thanks. Do I have time to buy a coffee?
W: Yes, boarding starts in 40 minutes.`, q: [
  Q('Where most likely are the speakers?', 'At an airport', 'At a train station', 'At a hotel', 'At a café', 'gate, boarding.', 'who'),
  Q(G + 'Which gate will the man go to?', 'Gate 15', 'Gate 12', 'Gate 18', 'Gate 21', 'Seoul = Gate 15.', 'graphic'),
  Q('What will the man most likely do before boarding?', 'Buy a coffee', 'Change his ticket', 'Check his bag', 'Call a taxi', '커피 살 시간 있음.', 'next') ] },
{ lv: 1, g: T(['Color', 'In stock'], [['Black', 'Yes'], ['White', 'No'], ['Blue', 'Yes'], ['Red', 'No']]), s: `W: I'd like to buy these running shoes in white.
M: Sorry, we don't have white right now.
W: Oh. Then I'll take the other color you have besides black.
M: Sure. Let me get them from the back.`, q: [
  Q('What problem does the woman have?', 'The color she wants is not available.', 'The shoes are too small.', 'The price is too high.', 'The store is closing.', '흰색 품절.', 'problem'),
  Q(G + 'Which color will the woman buy?', 'Blue', 'Black', 'White', 'Red', '검정 외 재고 있는 색 = Blue.', 'graphic'),
  Q('What will the man do next?', 'Get shoes from the back', 'Call another store', 'Give a refund', 'Measure the woman\'s feet', '"get them from the back"', 'next') ] },
{ lv: 1, g: T(['Step', 'Task'], [['1', 'Fill out form'], ['2', 'Take photo'], ['3', 'Pay fee'], ['4', 'Receive card']]), s: `M: Hi, I'm here to get a library card.
W: Have you filled out the form?
M: Yes, here it is. And I already took the photo over there.
W: Great. Then you just need to do the next step at the counter.`, q: [
  Q('What does the man want to do?', 'Get a library card', 'Borrow a book', 'Return a book', 'Print a document', 'library card.', 'topic'),
  Q(G + 'Which step will the man do next?', 'Pay fee', 'Fill out form', 'Take photo', 'Receive card', '1·2 완료 → 3단계.', 'graphic'),
  Q('Where most likely are the speakers?', 'At a library', 'At a bookstore', 'At a school', 'At a bank', '도서관 카드.', 'who') ] },
{ lv: 1, g: T(['Lunch Special', 'Day'], [['Pasta', 'Monday'], ['Curry', 'Tuesday'], ['Fried rice', 'Wednesday'], ['Sandwich', 'Thursday']]), s: `W: The cafeteria has a new lunch special each day.
M: Really? I love curry. I hope they have it today.
W: Today is Wednesday, so no curry. Sorry.
M: That's OK. I'll have today's special anyway.`, q: [
  Q('What are the speakers discussing?', 'Lunch options', 'A cooking class', 'A restaurant opening', 'A recipe', '구내식당 점심.', 'topic'),
  Q(G + 'What will the man most likely eat today?', 'Fried rice', 'Pasta', 'Curry', 'Sandwich', '수요일 = Fried rice.', 'graphic'),
  Q('What does the man say he likes?', 'Curry', 'Pasta', 'Sandwiches', 'Salad', '"I love curry."', 'detail') ] },
{ lv: 1, g: T(['Box', 'Size', 'Shipping cost'], [['A', 'Small', '$5'], ['B', 'Medium', '$8'], ['C', 'Large', '$12'], ['D', 'Extra large', '$15']]), s: `M: I need to mail these books to my brother.
W: They'll fit in a medium box.
M: Great. How long will it take?
W: About three days. Please write the address on this label.`, q: [
  Q('Where most likely are the speakers?', 'At a post office', 'At a library', 'At a bookstore', 'At a school', '우편 발송.', 'who'),
  Q(G + 'How much will the man pay for shipping?', '$8', '$5', '$12', '$15', 'Medium = $8.', 'graphic'),
  Q('What does the woman ask the man to do?', 'Write an address', 'Show an ID', 'Pay in cash', 'Come back tomorrow', '"write the address on this label"', 'request') ] },
{ lv: 1, g: T(['Training', 'Date'], [['Computer basics', 'May 3'], ['Customer service', 'May 10'], ['Safety', 'May 17'], ['Leadership', 'May 24']]), s: `W: Have you signed up for any training sessions this month?
M: Not yet. My manager wants me to improve how I deal with customers.
W: Then you should take the one on May 10.
M: Good idea. I'll sign up today.`, q: [
  Q('Why does the man need training?', 'His manager wants him to improve.', 'He is a new employee.', 'He wants a promotion.', 'He failed a test.', 'manager wants me to improve.', 'reason'),
  Q(G + 'Which training will the man most likely take?', 'Customer service', 'Computer basics', 'Safety', 'Leadership', 'May 10 = Customer service.', 'graphic'),
  Q('What will the man do today?', 'Sign up for training', 'Meet his manager', 'Call a customer', 'Take a day off', '"I\'ll sign up today."', 'next') ] },
{ lv: 1, g: T(['Coupon', 'Discount'], [['Coupon 1', '$5 off $30'], ['Coupon 2', '$10 off $50'], ['Coupon 3', '$20 off $80'], ['Coupon 4', '$30 off $100']]), s: `M: Your total is 55 dollars.
W: I have some coupons. Can I use one?
M: Sure, but only one per purchase.
W: OK. Then I'll use the best one I can.`, q: [
  Q('Who most likely is the man?', 'A cashier', 'A delivery driver', 'A bank teller', 'A chef', '계산 담당.', 'who'),
  Q(G + 'Which coupon will the woman use?', 'Coupon 2', 'Coupon 1', 'Coupon 3', 'Coupon 4', '$55 → $50 이상 쿠폰 2가 최선.', 'graphic'),
  Q('What does the man say about coupons?', 'Only one can be used.', 'They have expired.', 'They are for members only.', 'They cannot be used today.', 'one per purchase.', 'detail') ] },
{ lv: 1, g: T(['Seat', 'Section', 'Price'], [['Row A', 'Front', '$60'], ['Row F', 'Middle', '$45'], ['Row M', 'Back', '$30'], ['Balcony', 'Upstairs', '$20']]), s: `W: I'd like two tickets for Saturday's concert.
M: Where would you like to sit?
W: Somewhere in the middle, please. Not too close and not too far.
M: All right. Would you like to pay by card?`, q: [
  Q('What does the woman want to buy?', 'Concert tickets', 'Train tickets', 'A music album', 'A movie ticket', 'concert tickets.', 'topic'),
  Q(G + 'How much will one ticket cost?', '$45', '$60', '$30', '$20', 'Middle = $45.', 'graphic'),
  Q('What does the man ask about?', 'How the woman will pay', 'The woman\'s name', 'The concert date', 'The number of tickets', '"pay by card?"', 'detail') ] },
]});
}
