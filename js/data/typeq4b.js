/* 유형별 연습 추가 문제 — Part 4 (2) 기초: 의도 파악 20담화 + 일반 13담화 */
var TYPEQ = window.TYPEQ || [];
{
const Q = (q, a, b, c, d, exp, t) => [q, [a, b, c, d], 0, exp, t];
const MEAN = (p, line) => `What does the speaker mean when ${p} says, "${line}"?`;
TYPEQ.push({ id: 'tq4b', p4: [
// ---------- 의도 파악 (기초) ----------
{ lv: 1, t: '전화 메시지', s: `Hi, Sarah. It's Mike from the IT team. I'm sorry, but your laptop isn't ready yet. The new screen didn't arrive today. It should come tomorrow morning. Can you use the spare laptop until then? It's on my desk.`, q: [
  Q('What problem does the speaker mention?', 'A part has not arrived.', 'A laptop was lost.', 'A desk is broken.', 'A meeting was canceled.', 'new screen didn\'t arrive.', 'problem'),
  Q(MEAN('he', 'It\'s on my desk'), 'Sarah can pick up the spare laptop there.', 'He is working at his desk.', 'He lost the laptop.', 'Sarah should leave her laptop there.', '여분 노트북 가져가도 됨.', 'intent'),
  Q('What does the speaker ask Sarah to do?', 'Use a spare laptop', 'Buy a new screen', 'Call the store', 'Come back next week', 'use the spare laptop.', 'request') ] },
{ lv: 1, t: '사내 공지', s: `Good morning, everyone. The elevator is not working today. A repair person is coming this afternoon. I know many of you work on the tenth floor. So please take your time, and don't worry if you're a few minutes late.`, q: [
  Q('What problem is mentioned?', 'An elevator is broken.', 'The office is closed.', 'A meeting is late.', 'The stairs are blocked.', 'elevator not working.', 'problem'),
  Q(MEAN('she', 'I know many of you work on the tenth floor'), 'Walking up will take a long time.', 'The tenth floor is crowded.', 'Workers should move offices.', 'The tenth floor is closed.', '10층까지 걸어가야 함.', 'intent'),
  Q('What will happen this afternoon?', 'A repair person will come.', 'A meeting will start.', 'The office will close.', 'New staff will arrive.', 'repair person coming.', 'next') ] },
{ lv: 1, t: '안내 방송', s: `Welcome aboard Bus 52 to the city center. Our trip will take about forty minutes. There is a lot of traffic today, so please be patient. We will stop at the train station first. Please don't forget your belongings.`, q: [
  Q('Who most likely is the speaker?', 'A bus driver', 'A train conductor', 'A tour guide', 'A taxi driver', 'Welcome aboard Bus 52.', 'who'),
  Q(MEAN('he', 'please be patient'), 'The trip may take longer than usual.', 'The bus is full.', 'Passengers should wait outside.', 'The bus will not leave.', '교통 체증 → 늦을 수 있음.', 'intent'),
  Q('Where will the bus stop first?', 'At the train station', 'At the airport', 'At city hall', 'At a hotel', 'train station first.', 'next') ] },
{ lv: 1, t: '전화 메시지', s: `Hello, Mr. Chen. This is Anna from Green Apartments. The plumber can fix your kitchen sink tomorrow at ten. I know you work during the day. Please let me know if someone can open the door for him. You can call me at 555-0167.`, q: [
  Q('Why is the speaker calling?', 'To arrange a repair', 'To collect rent', 'To show an apartment', 'To sell a sink', 'plumber can fix sink.', 'topic'),
  Q(MEAN('she', 'I know you work during the day'), 'Mr. Chen may not be home at ten.', 'Mr. Chen should take a day off.', 'She also works during the day.', 'The repair must be done at night.', '10시에 집에 없을 수 있음.', 'intent'),
  Q('What does the speaker ask Mr. Chen to do?', 'Tell her if someone can open the door', 'Fix the sink himself', 'Pay the plumber', 'Move to another apartment', 'let me know if someone can open the door.', 'request') ] },
{ lv: 1, t: '회의 발언', s: `Before we start today's meeting, I have some good news. Our team sold more phones this month than any other team in the company! The manager wants to take us all out to dinner on Friday. So, don't make other plans.`, q: [
  Q('What is the good news?', 'The team had the best sales.', 'A new phone was released.', 'The office is moving.', 'A new manager was hired.', 'sold more than any other team.', 'topic'),
  Q(MEAN('he', 'don\'t make other plans'), 'Listeners should keep Friday evening free.', 'Listeners should cancel the meeting.', 'The plans have changed.', 'Listeners should work on Friday.', '금요일 저녁 비워 둬라.', 'intent'),
  Q('What will happen on Friday?', 'A team dinner', 'A sales meeting', 'A phone launch', 'A training class', 'take us out to dinner.', 'next') ] },
{ lv: 1, t: '라디오 방송', s: `You're listening to Morning Music on Radio 101. Our next guest is the singer Lily Park. Her new album came out yesterday, and it's already number one. We have two free concert tickets for one lucky listener. The lines are open now!`, q: [
  Q('Who is Lily Park?', 'A singer', 'A radio host', 'A concert organizer', 'A music teacher', 'the singer Lily Park.', 'who'),
  Q(MEAN('she', 'The lines are open now'), 'Listeners can call in now.', 'The concert hall is open.', 'The album is on sale.', 'The station is hiring.', '지금 전화 참여 가능.', 'intent'),
  Q('What can one listener win?', 'Concert tickets', 'A new album', 'A radio', 'A meeting with the singer', 'two free concert tickets.', 'request') ] },
{ lv: 1, t: '사내 공지', s: `Hi, everyone. Our printer ran out of ink this morning, and the new ink won't arrive until Thursday. Please print only what you really need. The printer on the third floor still works. Thank you.`, q: [
  Q('What problem does the speaker mention?', 'A printer has no ink.', 'The third floor is closed.', 'A delivery was lost.', 'Paper is too expensive.', 'ran out of ink.', 'problem'),
  Q(MEAN('she', 'The printer on the third floor still works'), 'Listeners can print on the third floor.', 'The third floor needs ink.', 'The printer should be moved.', 'She works on the third floor.', '3층 프린터 사용 가능.', 'intent'),
  Q('What does the speaker ask listeners to do?', 'Print only what is necessary', 'Order more ink', 'Fix the printer', 'Use less paper at home', 'print only what you need.', 'request') ] },
{ lv: 1, t: '견학 안내', s: `OK, everyone, this is the end of our tour of the chocolate factory. I hope you enjoyed it. Before you go, don't forget to stop by our shop. All visitors get a free box of chocolates. Just show your ticket.`, q: [
  Q('Where most likely are the listeners?', 'At a chocolate factory', 'At a bakery', 'At a museum', 'At a supermarket', 'chocolate factory tour.', 'who'),
  Q(MEAN('he', 'Just show your ticket'), 'Visitors need their ticket to get a gift.', 'Visitors must buy another ticket.', 'Tickets are checked at the exit.', 'The tour is not over.', '티켓 보여주면 무료 초콜릿.', 'intent'),
  Q('What will listeners most likely do next?', 'Visit the shop', 'Start another tour', 'Make chocolate', 'Buy tickets', 'stop by our shop.', 'next') ] },
{ lv: 1, t: '전화 메시지', s: `Hi, Jessica. It's Paul. I'm at the restaurant for our team lunch, but it's closed today! There's a sign on the door. There's a Thai restaurant across the street. Let me know what you think.`, q: [
  Q('What problem does the speaker mention?', 'A restaurant is closed.', 'He is lost.', 'He is late.', 'The lunch was canceled.', 'closed today.', 'problem'),
  Q(MEAN('he', 'There\'s a Thai restaurant across the street'), 'He is suggesting another place to eat.', 'He does not like Thai food.', 'He works across the street.', 'The Thai restaurant is also closed.', '대안 제안.', 'intent'),
  Q('What does the speaker ask Jessica to do?', 'Give her opinion', 'Make a reservation', 'Come quickly', 'Call the restaurant', 'Let me know what you think.', 'request') ] },
{ lv: 1, t: '광고', s: `Is your car making strange noises? Bring it to Joe's Garage! We've been fixing cars in this town for thirty years. Most repairs are finished in one day. And this month, oil changes are just nineteen dollars. Don't wait until it's too late!`, q: [
  Q('What kind of business is advertised?', 'A car repair shop', 'A car dealership', 'A gas station', 'A driving school', 'Joe\'s Garage.', 'topic'),
  Q(MEAN('he', 'We\'ve been fixing cars in this town for thirty years'), 'The business is experienced.', 'The business is closing.', 'The business needs new workers.', 'Cars in town are old.', '경험 많음 강조.', 'intent'),
  Q('What is offered this month?', 'A cheap oil change', 'A free car wash', 'A new car', 'Free parking', 'oil changes $19.', 'next') ] },
{ lv: 1, t: '안내 방송', s: `Good evening, ladies and gentlemen. Tonight's play will begin in five minutes. Please turn off your mobile phones. The play is two hours long, and there will be a fifteen-minute break. Drinks are sold in the lobby.`, q: [
  Q('Where is the announcement being made?', 'At a theater', 'At a stadium', 'At an airport', 'At a library', 'play will begin.', 'who'),
  Q(MEAN('she', 'Drinks are sold in the lobby'), 'Audience members can buy drinks there during the break.', 'Drinks are free tonight.', 'The lobby is closed.', 'Drinks are not allowed.', '쉬는 시간에 로비에서 구매 가능.', 'intent'),
  Q('What are listeners asked to do?', 'Turn off their phones', 'Find their seats quickly', 'Buy a program', 'Wait in the lobby', 'turn off your mobile phones.', 'request') ] },
{ lv: 1, t: '회의 발언', s: `Thanks for coming. As you know, our customers have been waiting too long on the phone. Last week, the average wait was twelve minutes. That's twice as long as last month. So, starting Monday, we'll have three more people answering calls.`, q: [
  Q('What problem is being discussed?', 'Long phone wait times', 'Low sales', 'A broken phone system', 'Late deliveries', 'waiting too long on the phone.', 'problem'),
  Q(MEAN('she', 'That\'s twice as long as last month'), 'The problem has gotten worse.', 'Customers are happier.', 'The data is wrong.', 'Calls are shorter now.', '악화됨.', 'intent'),
  Q('What will happen on Monday?', 'More staff will answer calls.', 'A new phone system will arrive.', 'The office will close.', 'Customers will get refunds.', 'three more people.', 'next') ] },
{ lv: 1, t: '전화 메시지', s: `Hello, this is Nina from City Library. The book you reserved, "Ocean Stories," is now available. We'll hold it for you until Friday. After that, it'll go to the next person on the list. We close at six today.`, q: [
  Q('Who most likely is the speaker?', 'A library employee', 'An author', 'A bookstore owner', 'A teacher', 'from City Library.', 'who'),
  Q(MEAN('she', 'it\'ll go to the next person on the list'), 'The listener should pick up the book soon.', 'The book is very popular with her.', 'She will mail the book.', 'The library will buy more copies.', '금요일까지 안 오면 다음 사람에게.', 'intent'),
  Q('Until when will the book be held?', 'Friday', 'Today', 'Next week', 'Saturday', 'until Friday.', 'next') ] },
{ lv: 1, t: '사내 공지', s: `Attention, staff. The fire alarm test will happen today at two o'clock. You don't need to leave the building. The alarm will be loud, but only for one minute. If you're on a phone call with a customer, just tell them it's a test.`, q: [
  Q('What is the announcement about?', 'A fire alarm test', 'A real fire', 'A new phone system', 'A customer complaint', 'fire alarm test.', 'topic'),
  Q(MEAN('he', 'You don\'t need to leave the building'), 'Staff can keep working during the test.', 'The building is locked.', 'Staff must stay late.', 'The test was canceled.', '대피 불필요.', 'intent'),
  Q('What should staff tell customers on the phone?', 'That it is a test', 'To call back later', 'To leave the building', 'That the office is closed', 'tell them it\'s a test.', 'request') ] },
{ lv: 1, t: '라디오 방송', s: `And now, local news. The city's new swimming pool on Park Avenue opens this Saturday. Entry will be free for the first week. Last summer, the old pool was so crowded that many people couldn't get in. The new one is three times bigger.`, q: [
  Q('What is the news about?', 'A new swimming pool', 'A summer festival', 'A new park', 'A sports competition', 'new swimming pool.', 'topic'),
  Q(MEAN('he', 'The new one is three times bigger'), 'Crowding should be less of a problem.', 'The pool is too big.', 'The pool cost a lot of money.', 'Swimming lessons will be offered.', '혼잡 해소 기대.', 'intent'),
  Q('What will happen on Saturday?', 'The pool will open.', 'The old pool will close.', 'A race will be held.', 'Prices will go up.', 'opens this Saturday.', 'next') ] },
{ lv: 1, t: '전화 메시지', s: `Hi, Dan. It's Laura from the marketing team. I got your e-mail about the poster design. It looks great, but the date is wrong. The event is on the 15th, not the 16th. Can you fix it and send it to me by noon?`, q: [
  Q('What problem does the speaker mention?', 'A date is incorrect.', 'An e-mail was not sent.', 'A poster was lost.', 'An event was canceled.', 'date is wrong.', 'problem'),
  Q(MEAN('she', 'It looks great'), 'She likes the design.', 'She is looking at a photo.', 'She thinks it is finished.', 'She wants a new design.', '디자인 마음에 듦.', 'intent'),
  Q('What does the speaker ask Dan to do?', 'Fix the poster and send it', 'Print the posters', 'Call the event planner', 'Change the event date', 'fix it and send it.', 'request') ] },
{ lv: 1, t: '견학 안내', s: `Welcome to Riverside Zoo! I'm your guide, Tim. Our first stop is the lion area. It's feeding time in ten minutes, so we're just in time. Please don't feed any animals yourself. OK, let's go!`, q: [
  Q('Who most likely is the speaker?', 'A zoo guide', 'An animal doctor', 'A zoo visitor', 'A farmer', 'I\'m your guide.', 'who'),
  Q(MEAN('he', 'we\'re just in time'), 'The group will see the lions being fed.', 'The group is late.', 'The zoo is closing.', 'The tour must end quickly.', '먹이 시간에 맞춰 도착.', 'intent'),
  Q('What will the listeners do first?', 'See the lions', 'Feed the animals', 'Visit a gift shop', 'Eat lunch', 'first stop is the lion area.', 'next') ] },
{ lv: 1, t: '회의 발언', s: `Before we finish, I want to talk about the new parking rules. From next month, employees must park in the back lot. The front lot will be only for customers. I know the back lot is far from the entrance. But our customers come first.`, q: [
  Q('What is the speaker mainly talking about?', 'New parking rules', 'A new building entrance', 'Customer complaints', 'A company bus', 'new parking rules.', 'topic'),
  Q(MEAN('he', 'our customers come first'), 'Customers should get the better parking spaces.', 'Customers arrive earlier.', 'Customers must pay for parking.', 'Customers will be served first at lunch.', '고객 우선 → 앞 주차장 양보.', 'intent'),
  Q('Where must employees park from next month?', 'In the back lot', 'In the front lot', 'On the street', 'In a garage', 'back lot.', 'next') ] },
{ lv: 1, t: '광고', s: `Looking for fresh bread? Visit Golden Bakery! We bake everything every morning. Our bread sells out fast, usually by noon. And on Saturdays, kids can join our free cookie class. Come and taste the difference!`, q: [
  Q('What is being advertised?', 'A bakery', 'A cooking school', 'A supermarket', 'A café', 'Golden Bakery.', 'topic'),
  Q(MEAN('she', 'usually by noon'), 'Customers should come early.', 'The bakery closes at noon.', 'Bread is cheaper at noon.', 'Lunch is served at noon.', '일찍 와야 함.', 'intent'),
  Q('What can children do on Saturdays?', 'Take a cookie class', 'Get free bread', 'Meet a chef', 'Join a contest', 'free cookie class.', 'request') ] },
{ lv: 1, t: '안내 방송', s: `Good morning, students. Today's soccer game against Hillside School has been moved inside to the gym because of the rain. The game will start at three. Parents are welcome, but seats are limited. Come early to get a seat.`, q: [
  Q('Why was the game moved?', 'Because of the rain', 'Because the field is being fixed', 'Because the other team is late', 'Because the gym is new', 'because of the rain.', 'problem'),
  Q(MEAN('he', 'seats are limited'), 'Not everyone may get a seat.', 'Parents cannot come.', 'Seats are expensive.', 'The gym is closed.', '자리 부족 가능.', 'intent'),
  Q('What does the speaker suggest?', 'Arriving early', 'Bringing an umbrella', 'Buying tickets online', 'Watching online', 'Come early.', 'request') ] },
// ---------- 일반 (기초) ----------
{ lv: 1, t: '전화 메시지', s: `Hello, Mr. Brown. This is Sara from Quick Cleaners. I'm sorry, but your suit isn't ready. Our machine broke yesterday, so we're behind. It will be ready tomorrow afternoon. We'll give you ten percent off for the delay.`, q: [
  Q('What problem does the speaker mention?', 'An order is not ready.', 'A suit was damaged.', 'A bill is wrong.', 'A store is closing.', 'suit isn\'t ready.', 'problem'),
  Q('Why is the order late?', 'A machine broke.', 'A worker was sick.', 'The store was closed.', 'The suit was lost.', 'machine broke.', 'reason'),
  Q('Why will Mr. Brown get a discount?', 'Because of the delay', 'Because he is a member', 'Because it is a holiday', 'Because he paid early', 'for the delay.', 'reason') ] },
{ lv: 1, t: '사내 공지', s: `Hi, everyone. The heating system is being repaired today, so it will be cold in the office. We're letting everyone leave at three o'clock today. If you need to finish important work, you can work from home.`, q: [
  Q('What is the problem?', 'The heating is not working.', 'The office is flooded.', 'The lights are off.', 'The computers are down.', 'heating being repaired.', 'problem'),
  Q('Why can employees leave early?', 'It will be cold in the office.', 'It is a holiday.', 'There is a party.', 'The work is finished.', 'cold in the office.', 'reason'),
  Q('What can employees do if they have important work?', 'Work from home', 'Stay late', 'Use another office', 'Call the manager', 'work from home.', 'detail') ] },
{ lv: 1, t: '안내 방송', s: `Attention, shoppers. Our store will close thirty minutes early tonight, at eight thirty, because of a power repair in the area. Please bring your items to the checkout soon. We're sorry for the inconvenience.`, q: [
  Q('What problem is announced?', 'The store will close early.', 'A product is sold out.', 'A checkout is broken.', 'A shopper lost a bag.', 'close early.', 'problem'),
  Q('Why will the store close early?', 'Because of a power repair', 'Because of a holiday', 'Because of bad weather', 'Because of a staff meeting', 'power repair.', 'reason'),
  Q('What are shoppers asked to do?', 'Go to the checkout soon', 'Come back tomorrow', 'Use the stairs', 'Turn off their phones', 'bring your items to the checkout.', 'next') ] },
{ lv: 1, t: '전화 메시지', s: `Hi, this is Ken from Star Travel. I'm calling about your trip to Hawaii. Your flight on Monday was canceled because of a storm. I've booked you on Tuesday's flight instead. Your hotel has also been changed to start one day later.`, q: [
  Q('What problem does the speaker mention?', 'A flight was canceled.', 'A hotel is full.', 'A passport is missing.', 'A trip is too expensive.', 'flight canceled.', 'problem'),
  Q('Why was the flight canceled?', 'Because of a storm', 'Because of a strike', 'Because of a mechanical problem', 'Because the plane was full', 'because of a storm.', 'reason'),
  Q('What has the speaker changed besides the flight?', 'The hotel booking', 'The rental car', 'The destination', 'The return date', 'hotel changed.', 'detail') ] },
{ lv: 1, t: '사내 공지', s: `Hello, team. Our company picnic on Saturday has been moved to next Saturday. The park we reserved is closed for tree planting this weekend. Everything else stays the same — the time and the food. See you there!`, q: [
  Q('What is the announcement mainly about?', 'A change of date for an event', 'A new park', 'A tree planting event', 'A food order', '피크닉 일정 변경.', 'topic'),
  Q('Why was the picnic moved?', 'The park is closed.', 'The weather will be bad.', 'Many people are busy.', 'The food is not ready.', 'park closed.', 'reason'),
  Q('What will stay the same?', 'The time and the food', 'The date', 'The location', 'The number of guests', 'time and food.', 'topic') ] },
{ lv: 1, t: '라디오 방송', s: `This is City News. The Main Street bridge will be closed for repairs for two weeks starting Monday. The bridge is over fifty years old and needs new parts. Drivers should use the North bridge instead. Buses will also take a different route.`, q: [
  Q('What problem is reported?', 'A bridge will be closed.', 'A bus is late.', 'A road is flooded.', 'A car accident happened.', 'bridge closed.', 'problem'),
  Q('Why will the bridge be closed?', 'It needs repairs.', 'A race will be held.', 'It is being painted.', 'It is too crowded.', 'needs new parts.', 'reason'),
  Q('What should drivers do?', 'Use the North bridge', 'Take the bus', 'Stay home', 'Drive slowly', 'use the North bridge.', 'next') ] },
{ lv: 1, t: '전화 메시지', s: `Hi, this is Dr. Wong's office. Unfortunately, Dr. Wong is sick today, so we need to move your appointment. We have openings on Thursday at ten or Friday at two. Please call us back to choose a time.`, q: [
  Q('What problem does the speaker mention?', 'An appointment must be changed.', 'An office is moving.', 'A bill was not paid.', 'A test result is late.', 'move your appointment.', 'problem'),
  Q('Why must the appointment be changed?', 'The doctor is sick.', 'The office is closed for a holiday.', 'The listener is late.', 'The machine is broken.', 'Dr. Wong is sick.', 'reason'),
  Q('What times are available?', 'Thursday at ten or Friday at two', 'Monday at nine', 'Today at four', 'Saturday morning', 'Thursday 10 / Friday 2.', 'detail') ] },
{ lv: 1, t: '회의 발언', s: `Our sales were low in March. I think the main reason was the new store across the street. It opened in February and has lower prices. So, next month, we'll start a special sale to bring customers back.`, q: [
  Q('What problem does the speaker mention?', 'Sales were low.', 'A store closed.', 'Prices went up.', 'Staff quit.', 'sales were low.', 'problem'),
  Q('According to the speaker, why were sales low?', 'A competitor opened nearby.', 'The weather was bad.', 'The store was closed.', 'There were few products.', 'new store across the street.', 'reason'),
  Q('What will happen next month?', 'A special sale will begin.', 'A new store will open.', 'Prices will rise.', 'Staff will be trained.', 'start a special sale.', 'next') ] },
{ lv: 1, t: '안내 방송', s: `Attention, passengers. The 4:30 train to Greenville is delayed by twenty minutes. A tree fell on the tracks near Oak Station. Workers are removing it now. We'll make another announcement soon.`, q: [
  Q('What problem is announced?', 'A train is delayed.', 'A station is closed.', 'Tickets are sold out.', 'A platform changed.', 'delayed by twenty minutes.', 'problem'),
  Q('Why is the train delayed?', 'A tree fell on the tracks.', 'The driver is late.', 'There is a power outage.', 'The train is being cleaned.', 'tree fell on tracks.', 'reason'),
  Q('What are workers doing now?', 'Removing a tree', 'Fixing a train', 'Selling tickets', 'Cleaning the station', 'removing it now.', 'detail') ] },
{ lv: 1, t: '사내 공지', s: `Hi, everyone. The coffee machine in the break room is broken again. A new one will be delivered next week. Until then, the company will pay for coffee at the café downstairs. Just show your employee card.`, q: [
  Q('What problem is mentioned?', 'A coffee machine is broken.', 'The café is closed.', 'The break room is dirty.', 'Employee cards are lost.', 'coffee machine broken.', 'problem'),
  Q('Why can employees get free coffee downstairs?', 'The company\'s machine is not working.', 'It is a holiday.', 'The café is new.', 'They won a prize.', '기계 고장 동안 회사 부담.', 'reason'),
  Q('What will be delivered next week?', 'A new coffee machine', 'New employee cards', 'Office chairs', 'A refrigerator', 'new one next week.', 'next') ] },
{ lv: 1, t: '전화 메시지', s: `Hi, Linda. It's Joe. I can't make it to the gym tonight. My boss asked me to finish a report. Can we go tomorrow instead? Call me when you get this.`, q: [
  Q('Why is the speaker calling?', 'To change plans', 'To invite Linda to work', 'To ask for help with a report', 'To join a new gym', 'can\'t make it tonight.', 'problem'),
  Q('Why can\'t the speaker go to the gym?', 'He has to finish a report.', 'He is sick.', 'The gym is closed.', 'He has a meeting.', 'finish a report.', 'reason'),
  Q('What does the speaker suggest?', 'Going tomorrow', 'Going next week', 'Meeting at his office', 'Skipping the gym', 'tomorrow instead.', 'reason') ] },
{ lv: 1, t: '라디오 방송', s: `Good morning! It's Radio 89's community report. The Spring Flower Festival is this weekend at Central Park. Because last year's festival was so popular, it will last three days instead of two. Parking will be limited, so please take the bus.`, q: [
  Q('Who is the speaker most likely?', 'A radio host', 'A park worker', 'A bus driver', 'A florist', 'Radio 89 report.', 'who'),
  Q('Why will the festival be longer this year?', 'Last year\'s festival was popular.', 'There are more flowers.', 'The weather will be good.', 'The park is bigger.', 'so popular.', 'reason'),
  Q('Why does the speaker suggest taking the bus?', 'Parking will be limited.', 'Buses are free.', 'Roads will be closed.', 'The park is far away.', 'parking limited.', 'reason') ] },
{ lv: 1, t: '회의 발언', s: `Good morning. As you may know, Mr. Harris is retiring next month after twenty years with us. We'd like to have a small party for him. If you'd like to help plan it, please talk to me after the meeting.`, q: [
  Q('What is the speaker mainly talking about?', 'A party for a retiring coworker', 'A new manager', 'A company anniversary', 'A training plan', '은퇴 파티.', 'topic'),
  Q('Why will there be a party?', 'Mr. Harris is retiring.', 'The company won an award.', 'It is a holiday.', 'A new office opened.', 'retiring next month.', 'reason'),
  Q('What should listeners do if they want to help?', 'Talk to the speaker after the meeting', 'Send an e-mail', 'Call Mr. Harris', 'Buy a gift', 'talk to me after.', 'detail') ] },
]});
}
