/* 유형별 연습 추가 문제 — Part 4 (1) 기초: 시각 자료 연계 20담화 */
var TYPEQ = window.TYPEQ || [];
{
const Q = (q, a, b, c, d, exp, t) => [q, [a, b, c, d], 0, exp, t];
const T = (head, rows) => `<table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const G = 'Look at the graphic. ';
TYPEQ.push({ id: 'tq4a', p4: [
{ lv: 1, t: '안내 방송', g: T(['Gate', 'Flight'], [['A1', 'Tokyo'], ['A2', 'Paris'], ['A3', 'Rome'], ['A4', 'London']]), s: `Attention, passengers on Flight 208 to Paris. Your flight has been moved to the gate next to its original gate, Gate A3. Boarding will begin in twenty minutes. Please have your boarding pass and passport ready. Thank you.`, q: [
  Q('Where is the announcement being made?', 'At an airport', 'At a train station', 'At a hotel', 'At a bus terminal', 'flight, gate, boarding.', 'who'),
  Q(G + 'Which gate was the flight originally scheduled to use?', 'A2', 'A1', 'A3', 'A4', '원래 Paris = A2.', 'graphic'),
  Q('What are passengers asked to do?', 'Have documents ready', 'Check their bags', 'Buy a new ticket', 'Go to the information desk', 'boarding pass and passport ready.', 'request') ] },
{ lv: 1, t: '전화 메시지', g: T(['Day', 'Opening hours'], [['Monday', 'Closed'], ['Tuesday', '9–5'], ['Wednesday', '9–7'], ['Thursday', '9–5']]), s: `Hello, this is Kate from Bright Smile Dental. I'm calling to remind you about your check-up this week. Your appointment is on the day we stay open late, at six o'clock. If you need to change the time, please call us back. Thank you.`, q: [
  Q('Who most likely is the speaker?', 'A dental office worker', 'A doctor', 'A pharmacist', 'A patient', 'Bright Smile Dental.', 'who'),
  Q(G + 'When is the listener\'s appointment?', 'Wednesday', 'Monday', 'Tuesday', 'Thursday', '늦게까지 여는 날 = 수요일.', 'graphic'),
  Q('What should the listener do to change the time?', 'Call the office', 'Send an e-mail', 'Visit the Web site', 'Come in person', 'call us back.', 'request') ] },
{ lv: 1, t: '사내 공지', g: T(['Floor', 'Department'], [['1', 'Reception'], ['2', 'Sales'], ['3', 'Accounting'], ['4', 'Human Resources']]), s: `Good morning, everyone. Starting next Monday, the sales department will move up one floor, to where accounting is now. Accounting will move to the second floor. Please pack your desks by Friday. Boxes are available at reception.`, q: [
  Q('What is the announcement mainly about?', 'Departments changing floors', 'A new receptionist', 'A sales event', 'A company holiday', '부서 이동.', 'topic'),
  Q(G + 'Which floor will the sales department move to?', '3', '1', '2', '4', '한 층 위 = 3층.', 'graphic'),
  Q('What are listeners asked to do by Friday?', 'Pack their desks', 'Meet the new manager', 'Submit a report', 'Clean the reception area', 'pack your desks.', 'request') ] },
{ lv: 1, t: '라디오 방송', g: T(['Day', 'Weather'], [['Friday', '☀ Sunny'], ['Saturday', '🌧 Rain'], ['Sunday', '☁ Cloudy'], ['Monday', '☀ Sunny']]), s: `Good evening, this is Radio 98 with your weekend weather. It will be warm and sunny tomorrow, Friday. But bring your umbrella the next day, because we're expecting heavy rain. If you're planning the city marathon, don't worry — it's on Sunday, and it will just be cloudy.`, q: [
  Q('What is the broadcast mainly about?', 'The weather forecast', 'A traffic report', 'A sports result', 'A music festival', 'weekend weather.', 'topic'),
  Q(G + 'On which day should listeners bring an umbrella?', 'Saturday', 'Friday', 'Sunday', 'Monday', 'the next day = Saturday.', 'graphic'),
  Q('What event is mentioned?', 'A marathon', 'A concert', 'A parade', 'A soccer game', 'city marathon.', 'detail') ] },
{ lv: 1, t: '견학 안내', g: T(['Stop', 'Place'], [['1', 'Gift Shop'], ['2', 'Old Kitchen'], ['3', 'Main Hall'], ['4', 'Garden']]), s: `Welcome to Hillcrest Castle. I'm Ben, and I'll be your guide today. We'll start our tour in the Main Hall. After that, we'll see the Old Kitchen. Please don't take photos inside the castle. At the end of the tour, you can visit the gift shop.`, q: [
  Q('Who most likely is the speaker?', 'A tour guide', 'A chef', 'A shop clerk', 'A gardener', 'I\'ll be your guide.', 'who'),
  Q(G + 'Which stop will the group visit first?', 'Stop 3', 'Stop 1', 'Stop 2', 'Stop 4', 'Main Hall = 3번.', 'graphic'),
  Q('What are listeners asked not to do?', 'Take photos inside', 'Touch the walls', 'Eat in the garden', 'Talk loudly', 'don\'t take photos.', 'request') ] },
{ lv: 1, t: '광고', g: T(['Size', 'Price'], [['Small', '$8'], ['Medium', '$12'], ['Large', '$15'], ['Family', '$20']]), s: `Hungry? Come to Tony's Pizza on Main Street! This week only, get our large pizza for the price of a medium. That's a great deal! Free delivery is available for orders over fifteen dollars. Call us today!`, q: [
  Q('What is being advertised?', 'A pizza restaurant', 'A grocery store', 'A cooking class', 'A delivery company', 'Tony\'s Pizza.', 'topic'),
  Q(G + 'How much will a large pizza cost this week?', '$12', '$8', '$15', '$20', 'medium 가격 = $12.', 'graphic'),
  Q('What does the speaker encourage listeners to do?', 'Call the restaurant', 'Visit a Web site', 'Bring a coupon', 'Come early', 'Call us today.', 'request') ] },
{ lv: 1, t: '회의 발언', g: T(['Month', 'Visitors'], [['June', '2,000'], ['July', '3,500'], ['August', '4,200'], ['September', '1,800']]), s: `Let's look at the number of visitors to our museum this summer. As you can see, the busiest month was when we opened the dinosaur exhibit. I'd like to thank everyone for their hard work. Next, let's talk about plans for the fall.`, q: [
  Q('Where does the speaker most likely work?', 'At a museum', 'At a zoo', 'At a hotel', 'At a school', 'our museum.', 'who'),
  Q(G + 'When did the dinosaur exhibit open?', 'August', 'June', 'July', 'September', '가장 많은 달 = 8월.', 'graphic'),
  Q('What will the speaker talk about next?', 'Plans for the fall', 'The museum budget', 'A new employee', 'Ticket prices', 'plans for the fall.', 'next') ] },
{ lv: 1, t: '전화 메시지', g: T(['Item', 'Quantity'], [['Chairs', '20'], ['Tables', '5'], ['Lamps', '10'], ['Rugs', '3']]), s: `Hi, Mr. Lee. This is Amy from Comfort Furniture. I'm calling about your order. Everything is ready except the tables. We only have three in stock right now. The rest will arrive next week. Please call me to let me know if you want us to deliver the other items first.`, q: [
  Q('Why is the speaker calling?', 'To discuss an order', 'To cancel a delivery', 'To ask for payment', 'To offer a job', 'about your order.', 'topic'),
  Q(G + 'How many of the item that is short did Mr. Lee order?', '5', '20', '10', '3', 'tables 5개.', 'graphic'),
  Q('What does the speaker ask Mr. Lee to do?', 'Call her back', 'Pick up the items', 'Pay a deposit', 'Change the order', 'call me.', 'request') ] },
{ lv: 1, t: '안내 방송', g: T(['Store', 'Floor'], [['Shoe World', '1'], ['Book Corner', '2'], ['Toy Land', '3'], ['Food Court', '4']]), s: `Good afternoon, shoppers. A young boy named Sam is waiting for his parents at the information desk. The information desk is on the same floor as the toy store. Sam is wearing a red jacket. Parents, please come to the desk. Thank you.`, q: [
  Q('Where is the announcement being made?', 'At a shopping mall', 'At a school', 'At a hospital', 'At a library', 'shoppers.', 'who'),
  Q(G + 'On which floor is the information desk?', '3', '1', '2', '4', 'Toy Land와 같은 층 = 3층.', 'graphic'),
  Q('What will Sam\'s parents most likely do next?', 'Go to the information desk', 'Call the police', 'Buy a toy', 'Leave the mall', 'come to the desk.', 'next') ] },
{ lv: 1, t: '워크숍 안내', g: T(['Time', 'Activity'], [['9:00', 'Welcome'], ['10:00', 'Group work'], ['12:00', 'Lunch'], ['1:00', 'Presentations']]), s: `Welcome to today's writing workshop. We're running a little late, so we'll skip the group work this morning. We'll go straight to lunch and then start the presentations. Please write your name on the sign-up sheet if you'd like to present.`, q: [
  Q('What kind of event is this?', 'A workshop', 'A job fair', 'A sports game', 'A cooking contest', 'writing workshop.', 'topic'),
  Q(G + 'Which activity will be skipped?', 'The 10:00 activity', 'The 9:00 activity', 'The 12:00 activity', 'The 1:00 activity', 'group work = 10:00.', 'graphic'),
  Q('What should listeners do if they want to present?', 'Write their name on a sheet', 'Talk to the speaker after lunch', 'Send an e-mail', 'Raise their hand', 'sign-up sheet.', 'request') ] },
{ lv: 1, t: '라디오 방송', g: T(['Road', 'Status'], [['Highway 1', 'Open'], ['Highway 5', 'Closed'], ['River Road', 'Slow'], ['Main Street', 'Open']]), s: `This is your morning traffic report. There was an accident on Highway 5 this morning, so the road is closed. Drivers should use Highway 1 instead. Also, traffic is slow on the road near the river because of construction. Stay tuned for more news after this song.`, q: [
  Q('What is the report mainly about?', 'Traffic conditions', 'The weather', 'A new highway', 'A car sale', 'traffic report.', 'topic'),
  Q(G + 'Which road is slow because of construction?', 'River Road', 'Highway 1', 'Highway 5', 'Main Street', 'road near the river.', 'graphic'),
  Q('What will listeners hear next?', 'A song', 'An interview', 'A weather report', 'An advertisement', 'after this song.', 'next') ] },
{ lv: 1, t: '사내 공지', g: T(['Day', 'Cleaning area'], [['Monday', 'Kitchen'], ['Tuesday', 'Meeting rooms'], ['Wednesday', 'Restrooms'], ['Thursday', 'Windows']]), s: `Hello, team. Just a reminder that the cleaning company will come this week. On the day they clean the meeting rooms, please don't book any meetings in the morning. Also, please take your food out of the kitchen refrigerator by Sunday night.`, q: [
  Q('Who is the speaker most likely talking to?', 'Coworkers', 'Cleaning staff', 'Customers', 'Students', 'Hello, team.', 'who'),
  Q(G + 'On which day should listeners not book morning meetings?', 'Tuesday', 'Monday', 'Wednesday', 'Thursday', 'meeting rooms = 화요일.', 'graphic'),
  Q('What are listeners asked to do by Sunday night?', 'Remove food from the refrigerator', 'Clean their desks', 'Book a meeting room', 'Pay a fee', 'take your food out.', 'request') ] },
{ lv: 1, t: '광고', g: T(['Class', 'Day'], [['Beginner', 'Monday'], ['Intermediate', 'Wednesday'], ['Advanced', 'Friday'], ['Kids', 'Saturday']]), s: `Do you want to learn to play the guitar? Melody Music School offers classes for all levels. If you have never played before, our first-level class is perfect for you. Sign up this month and get your first lesson free! Visit our Web site to register.`, q: [
  Q('What is being advertised?', 'Music lessons', 'A guitar store', 'A concert', 'A singing contest', 'guitar classes.', 'topic'),
  Q(G + 'On what day is the class for people who have never played?', 'Monday', 'Wednesday', 'Friday', 'Saturday', 'Beginner = 월요일.', 'graphic'),
  Q('How can listeners register?', 'Through a Web site', 'By phone', 'In person', 'By e-mail', 'Visit our Web site.', 'detail') ] },
{ lv: 1, t: '견학 안내', g: T(['Area', 'Time'], [['Farm animals', '10:00'], ['Vegetable field', '10:30'], ['Cheese shop', '11:00'], ['Picnic area', '11:30']]), s: `Hi, everyone, and welcome to Sunny Hill Farm. Unfortunately, the vegetable field is too muddy after last night's rain, so we'll skip it. After we see the farm animals, we'll go to the cheese shop a little early. Please stay together and follow me.`, q: [
  Q('Where most likely are the listeners?', 'At a farm', 'At a zoo', 'At a market', 'At a restaurant', 'Sunny Hill Farm.', 'who'),
  Q(G + 'Which area will the group skip?', 'Vegetable field', 'Farm animals', 'Cheese shop', 'Picnic area', 'muddy vegetable field.', 'graphic'),
  Q('What does the speaker ask listeners to do?', 'Stay together', 'Wear boots', 'Buy cheese', 'Take photos', 'stay together.', 'request') ] },
{ lv: 1, t: '전화 메시지', g: T(['Room', 'Price per night'], [['Single', '$70'], ['Double', '$90'], ['Suite', '$150'], ['Family', '$120']]), s: `Hello, Ms. Park. This is Leo from the Lakeside Hotel. You booked a double room for this weekend. I'm sorry, but we don't have any doubles left because of a booking error. We'll upgrade you to a suite at no extra cost. See you on Saturday!`, q: [
  Q('Who most likely is the speaker?', 'A hotel employee', 'A travel agent', 'A tour guide', 'A pilot', 'from the Lakeside Hotel.', 'who'),
  Q(G + 'How much will Ms. Park pay per night?', '$90', '$70', '$150', '$120', '추가 비용 없이 → 원래 double $90.', 'graphic'),
  Q('When will Ms. Park arrive at the hotel?', 'On Saturday', 'On Friday', 'On Sunday', 'Tonight', 'See you on Saturday.', 'detail') ] },
{ lv: 1, t: '연설', g: T(['Award', 'Winner'], [['Best Salesperson', 'Mia Chen'], ['Best Team', 'Marketing'], ['Rookie of the Year', 'Jay Kim'], ['Customer Service', 'Lisa Wong']]), s: `Thank you all for coming to our annual awards dinner. Our first award goes to the newest member of our company who did amazing work this year. He joined us only ten months ago! Please come up to the stage and accept your award.`, q: [
  Q('What is the event?', 'An awards dinner', 'A job interview', 'A training class', 'A retirement party', 'annual awards dinner.', 'topic'),
  Q(G + 'Who will receive the first award?', 'Jay Kim', 'Mia Chen', 'Lisa Wong', 'The marketing team', 'newest member = Rookie of the Year.', 'graphic'),
  Q('What will the award winner do next?', 'Come up to the stage', 'Give a presentation', 'Eat dinner', 'Leave the event', 'come up to the stage.', 'next') ] },
{ lv: 1, t: '안내 방송', g: T(['Platform', 'Train to'], [['1', 'Northville'], ['2', 'Eastport'], ['3', 'Southbay'], ['4', 'Westfield']]), s: `Attention, passengers. Due to repair work on Platform 2, the train to Eastport will depart from the platform for Westfield today. We are sorry for the inconvenience. The train will leave on time at 3:15.`, q: [
  Q('Where is the announcement being made?', 'At a train station', 'At an airport', 'At a bus stop', 'At a harbor', 'platform, train.', 'who'),
  Q(G + 'From which platform will the Eastport train leave?', 'Platform 4', 'Platform 1', 'Platform 2', 'Platform 3', 'Westfield = 4번.', 'graphic'),
  Q('What time will the train leave?', 'At 3:15', 'At 2:15', 'At 3:50', 'At 4:15', '3:15.', 'detail') ] },
{ lv: 1, t: '회의 발언', g: T(['Color', 'Votes'], [['Blue', '12'], ['Green', '8'], ['Red', '5'], ['Yellow', '15']]), s: `OK, everyone, here are the results of our survey about the new logo color. The color with the most votes wasn't the one I expected! I'll send the result to the design team today. They will show us a sample next week.`, q: [
  Q('What is the speaker mainly talking about?', 'Survey results', 'A sales report', 'A new office', 'A team trip', 'survey results.', 'topic'),
  Q(G + 'Which color won the vote?', 'Yellow', 'Blue', 'Green', 'Red', '15표 = Yellow.', 'graphic'),
  Q('What will the design team do next week?', 'Show a sample', 'Hold another vote', 'Paint the office', 'Hire a designer', 'show us a sample.', 'next') ] },
{ lv: 1, t: '광고', g: T(['Coupon', 'Discount'], [['Coupon A', '10% off'], ['Coupon B', '20% off'], ['Coupon C', '30% off'], ['Coupon D', '50% off']]), s: `Spring is here, and Green Garden Center is having a big sale! All flowers and plants are on sale. Bring this week's newspaper coupon for twenty percent off any purchase. We're open every day from eight to six.`, q: [
  Q('What kind of business is advertised?', 'A garden center', 'A newspaper', 'A florist school', 'A farm', 'Green Garden Center.', 'topic'),
  Q(G + 'Which coupon is mentioned in the advertisement?', 'Coupon B', 'Coupon A', 'Coupon C', 'Coupon D', '20% = B.', 'graphic'),
  Q('What does the speaker tell listeners to bring?', 'A coupon', 'A receipt', 'Their own bags', 'A membership card', 'Bring this week\'s coupon.', 'request') ] },
{ lv: 1, t: '전화 메시지', g: T(['Time', 'Bus'], [['8:00', 'Bus 10'], ['8:20', 'Bus 12'], ['8:40', 'Bus 14'], ['9:00', 'Bus 16']]), s: `Hi, Tom. It's Rachel. I'm sorry, but I missed the 8 o'clock bus. I'll take the next one, so I'll be about twenty minutes late for our meeting. Could you start without me? I'll bring the coffee.`, q: [
  Q('Why is the speaker calling?', 'She will be late.', 'She is sick.', 'She lost her bag.', 'She forgot the meeting.', 'twenty minutes late.', 'topic'),
  Q(G + 'Which bus will the speaker take?', 'Bus 12', 'Bus 10', 'Bus 14', 'Bus 16', '다음 버스 = 8:20 Bus 12.', 'graphic'),
  Q('What does the speaker ask Tom to do?', 'Start the meeting without her', 'Buy coffee', 'Pick her up', 'Call the manager', 'start without me.', 'request') ] },
]});
}
