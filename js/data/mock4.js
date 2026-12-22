/* 실전 모의고사 4회 */
var MOCKS = window.MOCKS || [];
MOCKS.push({
id: 'm4', title: '실전 모의고사 4회', lv: 2, desc: '호텔·출판·물류 상황 중심 · 중급~중상 난이도 (목표 700~800)',
p2: [
['Where are the extra chairs stored?', ['In the basement storage room.', 'For the seminar.', 'About thirty of them.'], 0, 'Where → 장소.', 'Where', 1],
['Who\'s responsible for updating the website?', ['That\'s Kevin\'s job.', 'Every Monday.', 'It looks great.'], 0, 'Who → 사람.', 'Who', 1],
['When did the new manager start?', ['About two weeks ago.', 'At the main office.', 'She\'s very friendly.'], 0, 'When → 과거 시점.', 'When', 1],
['Why are the lights off in the lobby?', ['They\'re replacing the fixtures.', 'Turn left at the lobby.', 'It\'s very light.'], 0, 'Why → 이유.', 'Why', 1],
['How can I get to the convention center?', ['The shuttle leaves from the hotel.', 'It\'s a large convention.', 'Next Monday.'], 0, 'How(방법) → 셔틀.', 'How', 1],
['Would you like a copy of the agenda?', ['Yes, thanks.', 'It\'s a good copy machine.', 'The agent called.'], 0, '제안 → 수락.', '제안·요청', 1],
['Can you finish the slides by noon?', ['I\'ll do my best.', 'It slid off the table.', 'At noon sharp.'], 0, '요청 → 노력하겠다.', '제안·요청', 2],
['Didn\'t you order more toner last week?', ['It hasn\'t been delivered yet.', 'In order of size.', 'I like the tone.'], 0, '부정 의문 → 아직 배송 안 됨.', '부정·부가 의문문', 2],
['Should we meet in your office or mine?', ['Mine has a bigger table.', 'Yes, we should.', 'At three o\'clock.'], 0, '선택 → 내 사무실.', '선택 의문문', 1],
['The client called to complain about the delivery.', ['I\'ll call her back right away.', 'It was delivered by truck.', 'She\'s a long-time client.'], 0, '평서문 → 조치.', '평서문', 2],
['What\'s the topic of tomorrow\'s workshop?', ['Customer retention strategies.', 'In Room 210.', 'About fifty people.'], 0, 'What → 내용.', 'Which·What', 1],
['How far is the hotel from the airport?', ['About fifteen minutes by taxi.', 'Two nights.', 'Yes, it\'s a nice hotel.'], 0, 'How far → 거리/시간.', 'How', 1],
['Which design did the client choose?', ['She hasn\'t decided yet.', 'A graphic designer.', 'Yes, it\'s chosen.'], 0, 'Which → 아직 결정 안 함.', 'Which·What', 2],
['You\'re coming to the training session, aren\'t you?', ['I have to finish a report first.', 'The train was late.', 'Yes, it was useful.'], 0, '부가 의문 → 간접(보고서 먼저).', '부정·부가 의문문', 3],
['Let\'s take a short break.', ['Good idea. I need some coffee.', 'It broke yesterday.', 'A short story.'], 0, '제안 → 동의.', '제안·요청', 1],
['Where did you buy that briefcase?', ['It was a gift from my sister.', 'For my documents.', 'It was expensive.'], 0, 'Where → 선물이었다(간접).', 'Where', 2],
['Is the cafeteria open on weekends?', ['Only on Saturdays.', 'The food is great.', 'Yes, it\'s a weekend.'], 0, '여부 → 토요일만.', '일반 의문문', 1],
['Has anyone contacted the caterer?', ['I\'m about to.', 'A catered lunch.', 'Contact lenses.'], 0, '여부 → 곧 할 예정.', '일반 의문문', 2],
['The meeting room is too small for twenty people.', ['Let\'s use the auditorium, then.', 'It\'s a small world.', 'Twenty dollars.'], 0, '평서문(문제) → 대안.', '평서문', 2],
['When should I submit my time sheet?', ['By Friday at five.', 'It\'s a big sheet.', 'At the HR office.'], 0, 'When → 기한.', 'When', 1],
['Could you introduce me to the new director?', ['Sure, she\'s right over there.', 'A new direction.', 'I introduced it.'], 0, '요청 → 수락.', '제안·요청', 1],
['Who\'s going to lead the project?', ['The board will decide tomorrow.', 'It\'s a lead pipe.', 'The project is long.'], 0, 'Who → 내일 결정(간접).', 'Who', 2],
['Isn\'t the store having a sale this week?', ['It starts next Monday.', 'Yes, I sold it.', 'It\'s a big store.'], 0, '부정 의문 → 다음 주 시작.', '부정·부가 의문문', 2],
['I think we need to hire more staff.', ['The budget won\'t allow it.', 'She was hired last week.', 'Higher than last year.'], 0, '의견 → 반대 근거.', '평서문', 3],
['Do you want to take the stairs or the elevator?', ['I\'m only going one floor up.', 'Yes, I want to.', 'The elevator is new.'], 0, '선택 → 계단(간접).', '선택 의문문', 3],
],
p3: [
{ lv: 1, s: `M: Hi, I'd like to check in. I have a reservation under the name Harris.
W: Welcome, Mr. Harris. I see you're staying three nights in a double room.
M: That's right. Is breakfast included?
W: Yes, it's served in the restaurant on the second floor from six thirty to ten.`, q: [
  ['Where most likely are the speakers?', ['At a hotel', 'At an airport', 'At a restaurant', 'At a travel agency'], 0, 'check in, double room.'],
  ['How long will the man stay?', ['One night', 'Two nights', 'Three nights', 'A week'], 2, 'three nights.'],
  ['Where is breakfast served?', ['In the lobby', 'In his room', 'On the second floor', 'At a café nearby'], 2, 'second floor restaurant.'] ] },
{ lv: 2, s: `W: Dan, the author we're publishing, Ms. Ellis, wants to change the cover design of her book.
M: Really? We already approved it last month, and printing begins next week.
W: She thinks the colors are too dark for a children's book.
M: Well, she has a point. Let's ask the design team if they can make a lighter version by Friday.`, q: [
  ['What type of business do the speakers work for?', ['A publishing company', 'A bookstore', 'A school', 'A printing shop'], 0, 'author we\'re publishing.'],
  ['What does Ms. Ellis want?', ['A new title', 'A different cover design', 'A later release date', 'More copies'], 1, 'change the cover design.'],
  ['What does the man suggest?', ['Asking the design team for a new version', 'Canceling the printing', 'Calling the author', 'Keeping the original'], 0, 'design team, lighter version.'] ] },
{ lv: 2, s: `M: Excuse me, I'm looking for a gift for my mother. She loves gardening.
W: We have some nice gardening tool sets over here. This one comes with gloves and a carrying bag.
M: That looks great. How much is it?
W: It's normally sixty dollars, but it's twenty percent off this week. We can also gift-wrap it for free.`, q: [
  ['What is the man shopping for?', ['A gift', 'Clothing', 'Plants', 'Furniture'], 0, 'gift for my mother.'],
  ['What is included in the set?', ['Seeds', 'Gloves and a bag', 'A book', 'Flower pots'], 1, 'gloves and a carrying bag.'],
  ['What service does the woman offer?', ['Free delivery', 'Free gift-wrapping', 'An extended warranty', 'A membership card'], 1, 'gift-wrap it for free.'] ] },
{ lv: 2, s: `W: Michael, our warehouse is running out of space. We have too much stock from last season.
M: Should we hold a clearance sale?
W: That's one option. Or we could rent extra space at the storage facility next door.
M: A sale would bring in money instead of costing us. Let's discuss it with Ms. Owens tomorrow.`, q: [
  ['What problem are the speakers discussing?', ['A lack of storage space', 'Low sales', 'A delivery delay', 'A staff shortage'], 0, 'running out of space.'],
  ['Why does the man prefer a sale?', ['It would generate income.', 'It is faster.', 'Customers requested it.', 'It is required by law.'], 0, 'bring in money.'],
  ['What will the speakers do tomorrow?', ['Talk to Ms. Owens', 'Rent storage space', 'Hold a sale', 'Order new stock'], 0, 'discuss with Ms. Owens.'] ] },
{ lv: 3, s: `M: Hi, Rachel. I'm reviewing the travel expenses from your trip to Chicago. There's a taxi receipt for one hundred twenty dollars.
W: Oh, yes. The trains weren't running that day because of a strike.
M: I see. Our policy usually limits taxi expenses to fifty dollars, but in that case, you'll need a manager's signature.
W: Mr. Jones was on the trip with me. I'll ask him to sign it today.`, q: [
  ['What are the speakers discussing?', ['An expense claim', 'A train schedule', 'A conference agenda', 'A hotel booking'], 0, 'travel expenses.'],
  ['Why did the woman take a taxi?', ['The trains were not running.', 'She was late.', 'She had heavy luggage.', 'The hotel was far away.'], 0, 'strike.'],
  ['What will the woman do today?', ['Get a manager\'s signature', 'Pay the difference', 'Call the taxi company', 'Submit a new receipt'], 0, 'ask Mr. Jones to sign.'] ] },
{ lv: 2, s: `W: Hello, I'm calling about my internet service. It's been very slow since yesterday.
M: I'm sorry to hear that. Have you tried restarting your modem?
W: Yes, twice, but it didn't help.
M: Let me run a test from here. Hmm, there seems to be a problem in your area. Our technicians are working on it, and it should be fixed by this evening.`, q: [
  ['What problem does the woman have?', ['Slow internet', 'A high bill', 'A broken phone', 'No electricity'], 0, 'internet very slow.'],
  ['What has the woman already done?', ['Restarted her modem', 'Bought a new router', 'Called a technician', 'Changed her password'], 0, 'restarted twice.'],
  ['When will the problem be fixed?', ['In an hour', 'By this evening', 'Tomorrow', 'Next week'], 1, 'by this evening.'] ] },
{ lv: 3, s: `M: Hi, Laura, Ken. Thanks for meeting. We need to decide on a theme for this year's company retreat.
W: Last year's outdoor adventure was really popular. Maybe we could do something similar.
M2: Some people found the hiking too difficult, though. What about a cooking competition?
W: That would be fun, and everyone could participate.
M: Great. Ken, can you look for venues with a large kitchen?
M2: Sure. I know a culinary school that rents out its space.`, q: [
  ['What are the speakers planning?', ['A company retreat', 'A product launch', 'A charity event', 'A training course'], 0, 'company retreat.'],
  ['What problem with last year\'s event is mentioned?', ['It was too expensive.', 'Some activities were too hard.', 'It rained.', 'Few people attended.'], 1, 'hiking too difficult.'],
  ['What does Ken say he knows about?', ['A culinary school', 'A hiking guide', 'A hotel', 'A catering company'], 0, 'culinary school.'] ] },
{ lv: 2, s: `W: Excuse me, is this the line for the museum tour?
M: Yes, but the eleven o'clock tour is full. The next one is at one.
W: Oh, that's too bad. Are there any audio guides available?
M: Yes, you can rent one at the information desk for five dollars and explore on your own.`, q: [
  ['What does the woman want to do?', ['Join a museum tour', 'Buy a ticket for a show', 'Find a restroom', 'Meet a friend'], 0, 'museum tour.'],
  ['What is the problem?', ['A tour is full.', 'The museum is closed.', 'The guide is sick.', 'Tickets are expensive.'], 0, 'eleven o\'clock tour is full.'],
  ['What does the man suggest?', ['Renting an audio guide', 'Coming back tomorrow', 'Calling ahead', 'Visiting the café'], 0, 'rent an audio guide.'] ] },
{ lv: 3, s: `M: Ms. Kim, I've looked at your proposal for the new employee training program. I like the idea of using online modules.
W: Thank you. It would save a lot of time compared to in-person sessions.
M: The only concern is that some of our warehouse staff don't have computers at work.
W: Then we could set up a few tablets in the break room.
M: That could work. Can you find out how much they would cost?`, q: [
  ['What is the woman proposing?', ['Online training modules', 'A new warehouse', 'Longer breaks', 'Hiring more trainers'], 0, 'online modules.'],
  ['What concern does the man mention?', ['Some staff lack computers.', 'The program is too long.', 'The cost is too high.', 'Staff dislike training.'], 0, '창고 직원은 컴퓨터 없음.'],
  ['What will the woman probably do next?', ['Research tablet prices', 'Cancel the program', 'Train the staff', 'Buy computers'], 0, '태블릿 가격 알아보기.'] ] },
{ lv: 2, s: `W: Hi, Tom. I heard you're running the city marathon next month.
M: Yes, it's my first one. I've been training every morning.
W: That's great. My running club meets every Saturday in Riverside Park. You're welcome to join us.
M: Thanks! Running with a group would keep me motivated.`, q: [
  ['What is the man preparing for?', ['A marathon', 'A job interview', 'A cooking contest', 'A trip'], 0, 'city marathon.'],
  ['When does the running club meet?', ['Every morning', 'Every Saturday', 'Every Sunday', 'Twice a month'], 1, 'every Saturday.'],
  ['Why is the man interested in joining the club?', ['To stay motivated', 'To meet clients', 'To lose weight', 'To learn new routes'], 0, 'keep me motivated.'] ] },
{ lv: 3, g: `<table><tr><th>Package</th><th>Price</th><th>Delivery</th></tr><tr><td>Economy</td><td>$8</td><td>7 days</td></tr><tr><td>Standard</td><td>$15</td><td>3 days</td></tr><tr><td>Express</td><td>$25</td><td>2 days</td></tr><tr><td>Overnight</td><td>$40</td><td>Next day</td></tr></table>`, s: `M: Hi, I need to send these documents to our office in Atlanta.
W: When do they need to arrive?
M: The meeting is on Friday, and today's Monday. So anything that gets there before then is fine, but I'd like to keep the cost down.
W: Then I'd suggest this option. It'll arrive on Thursday.`, q: [
  ['What is the man sending?', ['Documents', 'Samples', 'A gift', 'Equipment'], 0, 'documents.'],
  ['Look at the graphic. Which option will the man most likely choose?', ['Economy', 'Standard', 'Express', 'Overnight'], 1, '월요일 + 3일 = 목요일 도착(금요일 전) + 가장 저렴 → Standard.'],
  ['What does the man say is important?', ['Keeping costs low', 'Getting a receipt', 'Tracking the package', 'Insurance'], 0, 'keep the cost down.'] ] },
{ lv: 2, s: `W: Hello, Brookside Dental Clinic. How can I help you?
M: Hi, I have a toothache, and I was wondering if I could see a dentist today.
W: Let me check. Dr. Wong has an opening at four thirty.
M: That's perfect. I get off work at four.
W: Great. Please arrive ten minutes early to fill out some forms.`, q: [
  ['Why is the man calling?', ['He has a toothache.', 'He wants to cancel.', 'He needs a bill.', 'He wants a job.'], 0, 'toothache.'],
  ['When is the appointment?', ['At 4:00', 'At 4:10', 'At 4:30', 'At 5:00'], 2, '4:30.'],
  ['What is the man asked to do?', ['Arrive early', 'Bring his insurance card', 'Call back later', 'Pay in advance'], 0, '10분 일찍.'] ] },
{ lv: 3, s: `M: Elena, have you seen the latest sales numbers for our new energy drink?
W: Yes. Sales are strong among young adults, but not with older customers.
M: Maybe we should change the advertising. Our current ads only run on social media.
W: Good point. Older customers are more likely to see TV or newspaper ads.
M: Let's ask the marketing agency for a proposal.`, q: [
  ['What product are the speakers discussing?', ['An energy drink', 'A phone app', 'A snack bar', 'A video game'], 0, 'energy drink.'],
  ['What does the woman say about sales?', ['They are low among older customers.', 'They are falling overall.', 'They are highest online.', 'They doubled.'], 0, '고령층에서 저조.'],
  ['What will the speakers do?', ['Request a proposal from an agency', 'Lower the price', 'Change the flavor', 'Stop selling the product'], 0, 'ask the marketing agency.'] ] },
],
p4: [
{ lv: 1, t: '안내 방송', s: `Good morning, and welcome to Riverside Mall. We'd like to remind shoppers that our annual summer sale begins today. Many stores are offering discounts of up to fifty percent. Also, the food court on the third floor now has three new restaurants. And if you spend over one hundred dollars today, you can pick up a free reusable shopping bag at the customer service desk.`, q: [
  ['Where is the announcement being made?', ['At a shopping mall', 'At a supermarket', 'At a train station', 'At a museum'], 0, 'Riverside Mall.'],
  ['What is new in the food court?', ['Restaurants', 'Seating', 'Prices', 'Hours'], 0, 'three new restaurants.'],
  ['How can shoppers get a free bag?', ['By spending over $100', 'By signing up online', 'By using a coupon', 'By visiting three stores'], 0, 'spend over $100.'] ] },
{ lv: 2, t: '전화 메시지', s: `Hi, this is Monica from Elite Events. I'm calling to confirm the details for your company dinner on the fifteenth. We've reserved the Garden Room for sixty guests, and the menu includes salmon, chicken, and a vegetarian pasta. I just need you to confirm the final number of guests by this Friday so we can tell the kitchen. You can reach me at 555-0184.`, q: [
  ['What type of business does the speaker work for?', ['An event planning company', 'A restaurant supplier', 'A hotel', 'A travel agency'], 0, 'Elite Events.'],
  ['How many guests have been reserved for?', ['Fifteen', 'Forty', 'Sixty', 'One hundred'], 2, 'sixty guests.'],
  ['What does the speaker need by Friday?', ['The final number of guests', 'A deposit', 'A menu choice', 'A seating chart'], 0, 'final number.'] ] },
{ lv: 2, t: '회의 발언', s: `Before we wrap up, I'd like to talk about our new remote work policy. Starting next month, employees can work from home up to two days a week. You'll need to agree on your remote days with your team leader. Please remember that everyone must be in the office on Wednesdays for our weekly team meeting. A full copy of the policy will be e-mailed to you this afternoon.`, q: [
  ['What is the speaker mainly discussing?', ['A remote work policy', 'A new office', 'A training program', 'A holiday schedule'], 0, 'remote work policy.'],
  ['What must employees do on Wednesdays?', ['Come to the office', 'Submit reports', 'Work from home', 'Meet clients'], 0, '수요일 출근.'],
  ['What will be sent this afternoon?', ['The policy document', 'A survey', 'A schedule', 'A meeting invitation'], 0, 'full copy of the policy.'] ] },
{ lv: 3, t: '뉴스', s: `In local news, the Greenfield Public Library will close for renovations beginning June 1. The eight-month project will add a technology lab, a children's reading room, and a café. During the closure, a temporary library will operate in the community center on Oak Street with a smaller selection of books. Library director Ann Moore says the renovation was made possible by a donation from a local business owner who wished to remain anonymous.`, q: [
  ['What will happen on June 1?', ['A library will close.', 'A café will open.', 'A new director will start.', 'A book sale will begin.'], 0, 'close for renovations.'],
  ['Where will the temporary library be located?', ['In a school', 'In the community center', 'In city hall', 'In a shopping mall'], 1, 'community center on Oak Street.'],
  ['How was the renovation funded?', ['By a donation', 'By a tax increase', 'By a government grant', 'By ticket sales'], 0, 'donation from a business owner.'] ] },
{ lv: 2, t: '광고', s: `Is your old phone slowing you down? Bring it to TechTrade and get cash on the spot! We buy used smartphones, tablets, and laptops in any condition. Our experts will check your device and give you a price in just ten minutes. This month only, we'll add an extra twenty dollars to any trade-in when you buy a new device from our store. Visit one of our five locations today.`, q: [
  ['What does TechTrade do?', ['Buys used devices', 'Repairs computers', 'Teaches tech classes', 'Sells software'], 0, 'buy used smartphones...'],
  ['How long does it take to get a price?', ['Five minutes', 'Ten minutes', 'One hour', 'One day'], 1, 'ten minutes.'],
  ['What special offer is available this month?', ['An extra $20 with a purchase', 'Free repairs', 'A free case', 'Double points'], 0, 'extra twenty dollars.'] ] },
{ lv: 3, t: '사내 공지', s: `Hi, everyone. I just wanted to let you know about a change to our lunch arrangements. The company cafeteria will be closed next week while new kitchen equipment is installed. To make up for this, we'll be providing meal vouchers that can be used at three nearby restaurants. You can pick up your vouchers from reception on Monday morning. I know the cafeteria is popular, but trust me — the new menu will be worth the wait.`, q: [
  ['Why will the cafeteria be closed?', ['New equipment will be installed.', 'The staff are on vacation.', 'There is a health inspection.', 'It is being moved.'], 0, 'new kitchen equipment.'],
  ['What will employees receive?', ['Meal vouchers', 'Free snacks', 'A longer lunch break', 'Cash'], 0, 'meal vouchers.'],
  ['What does the speaker imply when she says, "the new menu will be worth the wait"?', ['The cafeteria food will improve.', 'The closure will be longer than planned.', 'Prices will go up.', 'The restaurants are expensive.'], 0, '새 메뉴가 기대할 만함.'] ] },
{ lv: 2, t: '견학 안내', s: `Hello, and welcome to the Ocean Bay Aquarium. I'm Jake, and I'll be your guide this afternoon. We'll start at the shark tunnel, which is our most popular exhibit. After that, we'll visit the penguin area just in time for feeding at three o'clock. Please don't tap on the glass, as it can disturb the animals. The tour ends at the gift shop, where you'll get ten percent off with your tour ticket.`, q: [
  ['Where is the tour taking place?', ['At an aquarium', 'At a zoo', 'At a farm', 'At a park'], 0, 'aquarium.'],
  ['What will happen at three o\'clock?', ['Penguin feeding', 'A shark show', 'A film', 'The tour will end'], 0, 'feeding at three.'],
  ['What are listeners asked not to do?', ['Tap on the glass', 'Take photos', 'Eat food', 'Touch the animals'], 0, 'don\'t tap on the glass.'] ] },
{ lv: 3, t: '전화 메시지', s: `Hi, Mr. Lopez. This is Grace from Horizon Publishing. I'm calling about the manuscript you submitted last month. Our editorial team really enjoyed it, and we'd like to discuss publishing it. However, we feel the second half of the book could be shortened. I know you've worked hard on it. Could you come to our office next Tuesday or Wednesday to talk about it? Please call me back at 555-0167.`, q: [
  ['Who most likely is the listener?', ['An author', 'An editor', 'A bookstore owner', 'A printer'], 0, 'manuscript you submitted.'],
  ['What does the speaker suggest about the manuscript?', ['Part of it could be shorter.', 'It needs illustrations.', 'It should be translated.', 'The title should change.'], 0, 'second half shortened.'],
  ['Why does the speaker say, "I know you\'ve worked hard on it"?', ['To show understanding before suggesting changes', 'To praise the book\'s length', 'To explain a delay', 'To offer more money'], 0, '수정 제안 전 배려.'] ] },
{ lv: 2, t: '라디오 방송', s: `Good evening, listeners. Tonight on "Business Today," we're talking with Linda Park, founder of Green Thread, a clothing company that makes all of its products from recycled materials. Ms. Park started the business in her garage just five years ago. Today, Green Thread sells its products in over two hundred stores nationwide. After the interview, we'll take your calls, so get ready with your questions.`, q: [
  ['Who is Linda Park?', ['A company founder', 'A radio host', 'A fashion model', 'A store manager'], 0, 'founder of Green Thread.'],
  ['What is special about Green Thread\'s products?', ['They are made from recycled materials.', 'They are handmade.', 'They are sold online only.', 'They are imported.'], 0, 'recycled materials.'],
  ['What will happen after the interview?', ['Listeners can call in.', 'A song will play.', 'The news will be read.', 'A prize will be given.'], 0, 'take your calls.'] ] },
{ lv: 3, t: '연설', s: `Good afternoon, everyone. I'm proud to welcome you to the opening of our new research center. This facility will allow our scientists to develop medicines more quickly and test them more safely. It took three years to build and includes some of the most advanced laboratories in the country. I want to thank the city of Brookfield for its support and the construction team, who finished the project two months ahead of schedule. Now, let's begin the tour.`, q: [
  ['What is being celebrated?', ['The opening of a research center', 'A company anniversary', 'A new medicine', 'A city festival'], 0, 'opening of our new research center.'],
  ['What is mentioned about the construction?', ['It finished early.', 'It went over budget.', 'It took one year.', 'It was delayed.'], 0, 'two months ahead.'],
  ['What will listeners do next?', ['Take a tour', 'Eat lunch', 'Watch a video', 'Hear another speech'], 0, 'begin the tour.'] ] },
],
p5: [
['The hotel\'s restaurant is ------- for its seafood dishes.', ['famous', 'fame', 'famously', 'famed by'], 0, 'be famous for.', 'pos', 1],
['All visitors must ------- at the front desk.', ['register', 'registration', 'registered', 'registering'], 0, 'must + 동사원형.', 'pos', 1],
['The package ------- yesterday afternoon.', ['arrives', 'arrived', 'has arrived', 'will arrive'], 1, 'yesterday → 과거.', 'tense', 1],
['Mr. Jones ------- in the marketing department.', ['work', 'works', 'working', 'to work'], 1, '3인칭 단수.', 'agree', 1],
['The conference will be held ------- March 3.', ['on', 'in', 'at', 'by'], 0, '날짜 → on.', 'prep', 1],
['This laptop is ------- than the one I bought last year.', ['light', 'lighter', 'lightest', 'more light'], 1, 'than → 비교급.', 'compare', 1],
['Ms. Wang will lead the meeting ------- Mr. Kim is away.', ['while', 'during', 'for', 'within'], 0, '절 → while.', 'conj', 1],
['The staff ------- the new procedures last week.', ['were taught', 'taught', 'teach', 'are teaching'], 0, '배운 쪽 → 수동.', 'voice', 1],
['The museum has an impressive ------- of modern art.', ['collection', 'collect', 'collective', 'collector'], 0, 'an + 형용사 + 명사.', 'pos', 1],
['Please ------- the manager if you have any questions.', ['contact', 'talk', 'speak', 'reply'], 0, 'contact + 목적어(타동사).', 'vocab', 1],
['The new product line has been ------- successful.', ['remarkably', 'remarkable', 'remark', 'remarked'], 0, '형용사 수식 부사.', 'adverb', 2],
['The company is looking for someone ------- can speak Spanish.', ['who', 'which', 'whose', 'whom'], 0, '주격 관계대명사.', 'relative', 1],
['The tickets will be available ------- the box office opens.', ['as soon as', 'as well as', 'so that', 'in order to'], 0, '~하자마자.', 'conj', 2],
['The director suggested ------- the launch until spring.', ['delay', 'to delay', 'delaying', 'delayed'], 2, 'suggest + -ing.', 'verbal', 2],
['If I ------- more time, I would take the advanced course.', ['have', 'had', 'will have', 'would have'], 1, '가정법 과거.', 'subjunctive', 2],
['The report was written by Ms. Diaz and ------- assistant.', ['her', 'she', 'hers', 'herself'], 0, '소유격.', 'pronoun', 1],
['The company announced ------- it would expand into Asia.', ['that', 'what', 'which', 'whether to'], 0, '명사절 that.', 'nounclause', 2],
['The workshop was ------- attended than last year\'s.', ['better', 'well', 'good', 'best'], 0, 'well의 비교급 better.', 'compare', 2],
['------- to the seminar is free for members.', ['Admission', 'Admit', 'Admitted', 'Admitting'], 0, '주어 → 명사.', 'pos', 2],
['The manager reminded the staff ------- the meeting at nine.', ['of', 'for', 'with', 'about to'], 0, 'remind A of B.', 'prep', 2],
['The project was completed ------- budget and on time.', ['within', 'among', 'between', 'beside'], 0, 'within budget.', 'prep', 2],
['The equipment must be handled with extreme -------.', ['caution', 'cautious', 'cautiously', 'cautioned'], 0, 'with + 명사.', 'pos', 2],
['Sales have been ------- since the new advertising campaign started.', ['rising', 'raising', 'rose', 'raised'], 0, '자동사 rise 진행.', 'vocab', 2],
['The CEO, ------- speech was well received, thanked the employees.', ['whose', 'who', 'whom', 'which'], 0, '소유격 관계대명사.', 'relative', 2],
['------- had the store opened when customers began lining up.', ['No sooner', 'Hardly', 'Rarely', 'Seldom'], 1, 'Hardly had ~ when.', 'subjunctive', 3],
['The contract states that payment must be made ------- 30 days.', ['within', 'by', 'until', 'since'], 0, 'within + 기간.', 'prep', 2],
['The new software is designed to ------- productivity.', ['enhance', 'enlarge', 'enroll', 'entitle'], 0, 'enhance productivity.', 'vocab', 2],
['Customers ------- their orders online will receive a 5% discount.', ['placing', 'placed', 'place', 'to place'], 0, '능동 → 현재분사.', 'participle', 2],
['Were it not for your help, we ------- the deadline.', ['would miss', 'will miss', 'missed', 'had missed'], 0, 'Were it not for = If it were not for → would + 동사원형.', 'subjunctive', 3],
['The board members, ------- of whom have extensive experience, approved the plan.', ['all', 'every', 'each one', 'whole'], 0, 'all of whom.', 'det', 3],
],
p6: [
{ lv: 2, type: 'E-mail', title: 'Subject: Your Order Has Shipped', text: `<p>Dear Ms. Harper,</p>
<p>Good news! Your order #4521 has shipped and is {1} to arrive within three to five business days.</p>
<p>You can track your package using the link below. {2}. If you are not completely satisfied with your purchase, you may return it {3} 30 days for a full refund.</p>
<p>Thank you for shopping with Bloom Home. We hope to serve you again {4}.</p>`, qs: [
  [['expected', 'expecting', 'expects', 'expectation'], 0, 'be expected to.', '문법'],
  [['Please note that a signature may be required upon delivery', 'Our store opened in 1998', 'We sell furniture and decor', 'Prices may vary by region'], 0, '배송 관련 추가 안내.', '문장 삽입'],
  [['within', 'during', 'since', 'until'], 0, 'within 30 days.', '문법'],
  [['soon', 'yet', 'already', 'ever'], 0, '곧 다시.', '어휘'] ] },
{ lv: 2, type: 'Memo', title: 'To: All Staff / Re: Fire Drill', text: `<p>A fire drill will be held on Thursday, October 10, at 10 A.M. When the alarm sounds, please leave the building {1} the nearest exit.</p>
<p>Do not use the elevators. {2}. Once outside, gather in the parking lot across the street, where floor managers will take attendance.</p>
<p>The drill should last no {3} than 20 minutes. Thank you for your {4}.</p>`, qs: [
  [['through', 'among', 'over', 'beside'], 0, '출구를 통해 → through.', '문법'],
  [['Staff with mobility issues should inform their manager in advance', 'The cafeteria will serve lunch at noon', 'New fire extinguishers were purchased last year', 'Visitors must sign in'], 0, '엘리베이터 불가 → 거동 불편자 사전 알림.', '문장 삽입'],
  [['more', 'later', 'less', 'fewer'], 0, 'no more than: 많아야.', '문법'],
  [['cooperation', 'cooperate', 'cooperative', 'cooperatively'], 0, 'your + 명사.', '문법'] ] },
{ lv: 2, type: 'Letter', title: 'Dear Mr. Novak,', text: `<p>Thank you for your interest in the Senior Accountant position at Fairfield Financial. We were very impressed by your {1} and experience.</p>
<p>We would like to invite you to a second interview with our finance director, Ms. Laura Chen. {2}. The interview will take place on May 14 at 10 A.M. and will last {3} two hours.</p>
<p>Please confirm your availability by replying to this letter by May 7. We look forward to {4} you again.</p>`, qs: [
  [['qualifications', 'qualify', 'qualified', 'qualifying'], 0, '소유격 + 명사.', '문법'],
  [['During this interview, you will be asked to complete a short skills test', 'Our office is closed on Sundays', 'Ms. Chen joined us last year from a bank', 'Parking is available downtown'], 0, '2차 면접 내용.', '문장 삽입'],
  [['approximately', 'approximate', 'approximation', 'approximating'], 0, '숫자 수식 부사.', '문법'],
  [['meeting', 'meet', 'met', 'to meet'], 0, 'look forward to -ing.', '문법'] ] },
{ lv: 3, type: 'Article', title: 'City Introduces Electric Buses', text: `<p>The city of Maplewood introduced its first fleet of electric buses on Monday. The 20 new buses will replace older diesel vehicles on the city's busiest routes, {1} the downtown loop and the airport line.</p>
<p>City officials say the buses will cut carbon emissions significantly and are much quieter than diesel buses. "{2}," said Mayor Ruth Collins. The buses can travel up to 250 kilometers on a single charge.</p>
<p>The city plans to replace its {3} fleet with electric vehicles by 2030. Riders can expect to see more electric buses on the streets {4} the coming months.</p>`, qs: [
  [['including', 'included', 'include', 'inclusion'], 0, 'including + 명사: ~을 포함하여.', '문법'],
  [['Residents along these routes will notice the difference immediately', 'Our airport is the second largest in the state', 'Bus fares rose last year', 'The mayor drives an electric car'], 0, '조용함·배출 감소 → 주민 체감.', '문장 삽입'],
  [['entire', 'entirely', 'entirety', 'enter'], 0, '명사 수식 형용사.', '문법'],
  [['in', 'at', 'on', 'by'], 0, 'in the coming months.', '문법'] ] },
],
p7: [
{ lv: 1, ps: [{ type: 'Notice', title: 'Attention Customers', html: `<p>Our store will be closed on Monday, May 27, for Memorial Day. We will reopen on Tuesday, May 28, at 9 A.M. Online orders placed during the holiday will be shipped on Tuesday. Thank you for your understanding.</p><p>— Hillside Hardware</p>` }], qs: [
  ['Why will the store be closed?', ['For a holiday', 'For renovations', 'For inventory', 'For a private event'], 0, 'Memorial Day.', 'purpose'],
  ['What will happen to online orders placed on May 27?', ['They will be canceled.', 'They will ship on Tuesday.', 'They will ship immediately.', 'They will be discounted.'], 1, 'shipped on Tuesday.', 'detail'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html: `<p class="chat-line"><b>Ana Torres [1:05 P.M.]</b> Is the 2 o'clock meeting still on?</p>
<p class="chat-line"><b>Chris Bell [1:06 P.M.]</b> Yes, but it's been moved to Room 305.</p>
<p class="chat-line"><b>Ana Torres [1:07 P.M.]</b> Got it. Should I bring the sales figures?</p>
<p class="chat-line"><b>Chris Bell [1:08 P.M.]</b> Please do. Ten copies, if you can.</p>` }], qs: [
  ['What has changed about the meeting?', ['The time', 'The location', 'The topic', 'The attendees'], 1, 'Room 305.', 'detail'],
  ['At 1:07 P.M., what does Ms. Torres mean when she writes, "Got it"?', ['She understands the change.', 'She received a package.', 'She found the report.', 'She has a question.'], 0, '알겠다.', 'intent'] ] },
{ lv: 2, ps: [{ type: 'Advertisement', title: 'Apartment for Rent', html: `<p>Bright two-bedroom apartment in the Westwood area. Recently renovated kitchen and bathroom. Five-minute walk to Westwood Station and close to shops and restaurants. Rent: $1,400/month, utilities not included. No pets. Available from August 1. Contact Mr. Shaw at 555-0139.</p>` }], qs: [
  ['What is mentioned about the apartment?', ['It was recently renovated.', 'It includes utilities.', 'It allows pets.', 'It has three bedrooms.'], 0, 'recently renovated.', 'notTrue'],
  ['When can someone move in?', ['Immediately', 'July 1', 'August 1', 'September 1'], 2, 'from August 1.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'E-mail', title: 'Subject: Conference Registration', html: `<p>Dear Ms. Patel,</p><p>Thank you for registering for the National Marketing Conference, to be held at the Grand Hotel from September 12 to 14. Your registration fee of $350 has been received. You will receive your conference badge and materials when you check in at the registration desk on the first day. Please note that the opening session begins at 9 A.M., and the registration desk opens at 8 A.M.</p><p>Conference Team</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To confirm a registration', 'To request a payment', 'To cancel an event', 'To invite a speaker'], 0, '등록 확인.', 'purpose'],
  ['What will Ms. Patel receive at the registration desk?', ['A badge and materials', 'A refund', 'A hotel key', 'A parking pass'], 0, 'badge and materials.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Memo', title: 'To: All Staff / From: Human Resources', html: `<p>We are pleased to announce that our company will offer a new employee wellness program beginning next month. — [1] — The program includes free yoga classes twice a week, health check-ups, and discounts at local gyms. — [2] — Participation is voluntary. — [3] — Those interested should sign up on the HR portal by the end of this month. — [4] —</p>` }], qs: [
  ['What is the memo about?', ['A wellness program', 'A new HR manager', 'A change in salary', 'A holiday schedule'], 0, 'wellness program.', 'purpose'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Yoga classes will be held in the conference room on the fifth floor."', ['[1]', '[2]', '[3]', '[4]'], 1, 'yoga classes 언급 직후 → [2].', 'insert'],
  ['What are interested employees asked to do?', ['Sign up online', 'Contact a gym', 'Attend a meeting', 'Submit a medical form'], 0, 'HR portal.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Article', title: 'Bakery Wins National Award', html: `<p>Sweet Crumbs Bakery in Oakdale has been named "Best Small Bakery" by Food & Home magazine. Owner Lily Tran opened the bakery six years ago after working as a pastry chef in Paris. The bakery is best known for its croissants, which sell out by 10 A.M. most days. Ms. Tran said she plans to open a second location next year but has not yet chosen a site.</p>` }], qs: [
  ['What is the article mainly about?', ['A bakery receiving an award', 'A new cooking school', 'A magazine launch', 'A food festival'], 0, '수상.', 'purpose'],
  ['What is suggested about the croissants?', ['They are very popular.', 'They are expensive.', 'They are made in Paris.', 'They are sold online.'], 0, '10시면 매진.', 'infer'],
  ['What is NOT mentioned about Ms. Tran?', ['She worked in Paris.', 'She plans a second store.', 'She has chosen a new location.', 'She opened the bakery six years ago.'], 2, '아직 장소 미정.', 'notTrue'] ] },
{ lv: 2, ps: [{ type: 'Web Page', title: 'Greenway Bike Rentals', html: `<p><b>Rates</b><br>1 hour: $8 · Half day (4 hours): $25 · Full day: $40</p><p>All rentals include a helmet and lock. Children's bikes are available at half price. A credit card is required as a deposit. Bikes must be returned by 7 P.M. A late fee of $10 per hour applies.</p>` }], qs: [
  ['What is included with all rentals?', ['A helmet and lock', 'A map', 'A water bottle', 'Insurance'], 0, 'helmet and lock.', 'detail'],
  ['How much would a child\'s bike cost for a full day?', ['$8', '$20', '$25', '$40'], 1, '$40의 반 = $20.', 'infer'],
  ['What is required as a deposit?', ['Cash', 'A credit card', 'A passport', 'A driver\'s license'], 1, 'credit card.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Letter', title: 'Dear Valued Member,', html: `<p>We are writing to let you know that, beginning March 1, Fitzone Gym will extend its hours on weekdays. The gym will now open at 5 A.M. instead of 6 A.M. and close at 11 P.M. instead of 10 P.M.</p><p>This change is in response to member feedback collected in our recent survey. In addition, we will add three new evening classes: Pilates, kickboxing, and dance fitness. Membership fees will not change.</p><p>We look forward to seeing you soon.</p><p>Fitzone Management</p>` }], qs: [
  ['What is the purpose of the letter?', ['To announce longer hours', 'To raise fees', 'To close a location', 'To hire trainers'], 0, '운영시간 연장.', 'purpose'],
  ['Why is the change being made?', ['Members requested it.', 'A new manager was hired.', 'The building was renovated.', 'A competitor opened nearby.'], 0, 'member feedback.', 'detail'],
  ['The word "response" in paragraph 2, line 1, is closest in meaning to', ['reaction', 'answer sheet', 'duty', 'reply letter'], 0, 'in response to = ~에 대응하여.', 'vocab'] ] },
{ lv: 2, ps: [{ type: 'Online Chat Discussion', title: '', html: `<p class="chat-line"><b>Sam Ortiz [9:30 A.M.]</b> The client from Berlin just confirmed the visit for next Thursday.</p>
<p class="chat-line"><b>Grace Lim [9:31 A.M.]</b> Great. Should I book a restaurant for dinner?</p>
<p class="chat-line"><b>Sam Ortiz [9:32 A.M.]</b> Yes, somewhere near the office. They'll have a long day.</p>
<p class="chat-line"><b>Peter Hall [9:34 A.M.]</b> I'll prepare a factory tour for the afternoon.</p>
<p class="chat-line"><b>Grace Lim [9:35 A.M.]</b> How about Bella Vista? It's two blocks away.</p>
<p class="chat-line"><b>Sam Ortiz [9:36 A.M.]</b> You read my mind.</p>` }], qs: [
  ['What will happen next Thursday?', ['A client visit', 'A staff meeting', 'A product launch', 'A factory opening'], 0, 'client visit.', 'detail'],
  ['What will Mr. Hall do?', ['Book a restaurant', 'Prepare a tour', 'Pick up the client', 'Write a report'], 1, 'factory tour.', 'detail'],
  ['At 9:36 A.M., what does Mr. Ortiz mean when he writes, "You read my mind"?', ['He was thinking of the same restaurant.', 'He wants a different restaurant.', 'He forgot the restaurant\'s name.', 'He will make the reservation himself.'], 0, '같은 생각.', 'intent'],
  ['Why does Mr. Ortiz want a restaurant near the office?', ['The client will be tired.', 'It is cheaper.', 'It has parking.', 'The client requested it.'], 0, 'long day.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Local Airport to Add International Flights', html: `<p>Westport Regional Airport will begin offering international flights next spring, airport officials announced on Wednesday. — [1] — Initially, there will be direct flights to Toronto and Mexico City three times a week. — [2] —</p><p>To prepare, the airport is building a new terminal with a customs area and additional security lanes. — [3] — The project is expected to create about 300 jobs. — [4] — Local business leaders say the new routes will attract tourists and make it easier for companies to do business abroad.</p>` }], qs: [
  ['What is the article mainly about?', ['New international flights', 'A new airline', 'Airport parking', 'Higher ticket prices'], 0, '국제선 신설.', 'purpose'],
  ['How often will the flights operate at first?', ['Daily', 'Twice a week', 'Three times a week', 'Once a month'], 2, 'three times a week.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "More destinations may be added if demand is strong."', ['[1]', '[2]', '[3]', '[4]'], 1, '첫 노선 언급 뒤 추가 가능성 → [2].', 'insert'],
  ['What do business leaders expect?', ['More tourists', 'Lower taxes', 'Fewer jobs', 'Higher rents'], 0, 'attract tourists.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Information', title: 'Harbor City Ferry — Passenger Information', html: `<p>Ferries to Gull Island depart from Pier 3 every 40 minutes between 6 A.M. and 9 P.M. The crossing takes approximately 25 minutes. Tickets can be purchased at the pier or through our mobile app; app users save $1 on each ticket. Bicycles are allowed on all ferries for an extra $2, but cars are permitted only on the 7 A.M., noon, and 5 P.M. departures. In bad weather, departures may be canceled with little notice, so please check the app before traveling.</p>` }], qs: [
  ['How can passengers save money?', ['By buying tickets on the app', 'By traveling early', 'By bringing a bicycle', 'By buying a return ticket'], 0, 'app users save $1.', 'detail'],
  ['What is indicated about cars?', ['They are allowed only on certain ferries.', 'They are not allowed at all.', 'They travel for free.', 'They must be booked a week ahead.'], 0, '7시·정오·5시만.', 'notTrue'],
  ['Why are passengers advised to check the app?', ['Departures may be canceled.', 'Prices change daily.', 'Seats must be reserved.', 'The pier may change.'], 0, '악천후 결항 가능.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'E-mail', title: 'Subject: Supplier Change', html: `<p>Dear Kitchen Staff,</p><p>Starting next Monday, our restaurant will receive its produce from Valley Fresh Farms instead of City Wholesale. — [1] — Valley Fresh is a local, family-run farm located just 20 kilometers away, so our vegetables will arrive within hours of being harvested. — [2] —</p><p>Deliveries will arrive at 6 A.M. on Mondays, Wednesdays, and Fridays. — [3] — Please check each delivery against the order sheet and report any problems to me immediately. — [4] —</p><p>Chef Marco Bellini</p>` }], qs: [
  ['What is the main purpose of the e-mail?', ['To announce a new supplier', 'To change the menu', 'To hire kitchen staff', 'To complain about a delivery'], 0, '공급업체 변경.', 'purpose'],
  ['What is mentioned about Valley Fresh Farms?', ['It is located nearby.', 'It is the largest farm in the region.', 'It also supplies meat.', 'It delivers daily.'], 0, '20km 거리 지역 농장.', 'notTrue'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "This means fresher ingredients for our customers."', ['[1]', '[2]', '[3]', '[4]'], 1, '수확 후 몇 시간 내 도착 → 더 신선 → [2].', 'insert'] ] },
{ lv: 3, ps: [
  { type: 'Advertisement', title: 'Pixel Perfect Photo Studio', html: `<p><b>Portrait Packages</b></p><ul><li>Basic: 30-minute session, 5 edited photos — $90</li><li>Standard: 1-hour session, 15 edited photos — $160</li><li>Premium: 2-hour session, 40 edited photos, 1 large print — $280</li></ul><p>Book online and receive a free photo album with any package over $150.</p>` },
  { type: 'E-mail', title: 'To: Pixel Perfect / From: Jason Reed', html: `<p>Hello,</p><p>I'd like a professional photo session for my company's new website. I need about 12 to 15 high-quality headshots of myself, and I don't need any prints. I booked the Standard package online yesterday for next Saturday. Could you confirm my booking?</p><p>Jason Reed</p>` }], qs: [
  ['Why does Mr. Reed need photos?', ['For a company website', 'For a wedding', 'For a passport', 'For a magazine'], 0, 'company\'s new website.', 'detail'],
  ['How much will Mr. Reed pay?', ['$90', '$150', '$160', '$280'], 2, 'Standard $160.', 'link'],
  ['What will Mr. Reed most likely receive for free?', ['A photo album', 'A large print', 'Extra photos', 'A frame'], 0, '온라인 예약 + $150 초과 → 앨범. 연계.', 'link'],
  ['How long will Mr. Reed\'s session last?', ['30 minutes', '1 hour', '2 hours', '3 hours'], 1, 'Standard 1시간.', 'link'],
  ['When is Mr. Reed\'s session?', ['Today', 'Tomorrow', 'Next Saturday', 'Next month'], 2, 'next Saturday.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Notice', title: 'Parkview Community Garden — Plot Rentals', html: `<p>Garden plots are available for the upcoming season (April–October).</p><table><tr><th>Plot Size</th><th>Season Fee</th></tr><tr><td>Small (2m × 3m)</td><td>$40</td></tr><tr><td>Medium (3m × 4m)</td><td>$65</td></tr><tr><td>Large (4m × 6m)</td><td>$100</td></tr></table><p>Seniors (65+) receive a 50% discount. Water and tools are provided.</p>` },
  { type: 'E-mail', title: 'To: Parkview Community Garden / From: Helen Moss', html: `<p>Hello,</p><p>I retired last year at the age of 67 and would love to start gardening. I'd like the largest plot available so I can grow vegetables for my family. Do I need to bring my own tools?</p><p>Helen Moss</p>` }], qs: [
  ['How much will Ms. Moss most likely pay?', ['$20', '$40', '$50', '$100'], 2, 'Large $100 × 50% = $50. 연계.', 'link'],
  ['Why is Ms. Moss eligible for a discount?', ['She is over 65.', 'She is a new member.', 'She paid early.', 'She volunteers.'], 0, '67세. 연계.', 'link'],
  ['What does Ms. Moss want to grow?', ['Flowers', 'Vegetables', 'Fruit trees', 'Herbs'], 1, 'vegetables.', 'detail'],
  ['What is the answer to Ms. Moss\'s question?', ['She does not need to bring tools.', 'She must buy tools.', 'She must rent tools.', 'Tools are sold at a discount.'], 0, 'tools are provided. 연계.', 'link'],
  ['How long is the gardening season?', ['Four months', 'Five months', 'Seven months', 'Twelve months'], 2, 'April–October = 7개월.', 'infer'] ] },
{ lv: 3, ps: [
  { type: 'E-mail', title: 'To: All Sales Staff / From: Victoria Lane', html: `<p>Hello team,</p><p>Our annual sales conference will be held in Denver from June 10 to 12. All sales staff are expected to attend. Please book your flights through our travel agency, TravelPro, by May 15 to get the company rate. Hotel rooms at the Mountain Inn have already been reserved for everyone.</p><p>Victoria</p>` },
  { type: 'E-mail', title: 'To: Victoria Lane / From: Omar Haddad', html: `<p>Hi Victoria,</p><p>I'll be visiting a client in Phoenix on June 9, so I plan to fly from Phoenix to Denver on the evening of June 9 instead of from here. Will TravelPro be able to book that for me? Also, I've been asked to give a short presentation on the 11th. Could you tell me how long it should be?</p><p>Omar</p>` },
  { type: 'E-mail', title: 'To: Omar Haddad / From: Victoria Lane', html: `<p>Hi Omar,</p><p>Yes, TravelPro can book a flight from any city. Just let them know your plans. Your presentation should be about 20 minutes, followed by 10 minutes of questions. Since you'll arrive a night early, I'll ask the Mountain Inn to add an extra night to your reservation.</p><p>Victoria</p>` }], qs: [
  ['What is the purpose of the first e-mail?', ['To give information about a conference', 'To cancel a trip', 'To introduce a travel agency', 'To request a presentation'], 0, '회의 안내.', 'purpose'],
  ['Where will Mr. Haddad fly from?', ['Denver', 'Phoenix', 'His home city', 'Los Angeles'], 1, 'Phoenix.', 'detail'],
  ['How long will Mr. Haddad\'s entire session last?', ['10 minutes', '20 minutes', '30 minutes', '60 minutes'], 2, '20분 발표 + 10분 질의.', 'detail'],
  ['What will Ms. Lane do for Mr. Haddad?', ['Extend his hotel reservation', 'Book his flight', 'Meet his client', 'Shorten his presentation'], 0, 'extra night.', 'detail'],
  ['When will Mr. Haddad check in to the Mountain Inn?', ['June 9', 'June 10', 'June 11', 'June 12'], 0, '6/9 저녁 도착 → 하루 일찍(6/9). 연계.', 'link'] ] },
{ lv: 3, ps: [
  { type: 'Web Page', title: 'City Art Museum — Membership', html: `<table><tr><th>Level</th><th>Annual Fee</th><th>Benefits</th></tr><tr><td>Individual</td><td>$60</td><td>Free admission for 1</td></tr><tr><td>Dual</td><td>$95</td><td>Free admission for 2</td></tr><tr><td>Family</td><td>$130</td><td>Free admission for 2 adults + children under 18</td></tr><tr><td>Patron</td><td>$300</td><td>Family benefits + invitations to exhibition openings</td></tr></table><p>All members receive 10% off in the museum shop.</p>` },
  { type: 'E-mail', title: 'To: Membership Office / From: Carla Ruiz', html: `<p>Hello,</p><p>I purchased a Dual membership in January for my husband and myself. Since then, we've visited many times. We'd now like to bring our two children, ages 8 and 11, too. Is it possible to upgrade my membership? Also, will I get credit for what I've already paid?</p>` },
  { type: 'E-mail', title: 'To: Carla Ruiz / From: Membership Office', html: `<p>Dear Ms. Ruiz,</p><p>Thank you for your continued support. You can upgrade at any time by paying only the difference between your current level and the new level. Your membership expiration date will remain the same. You can complete the upgrade at the front desk on your next visit.</p>` }], qs: [
  ['Which membership level will Ms. Ruiz most likely upgrade to?', ['Individual', 'Dual', 'Family', 'Patron'], 2, '부부 + 18세 미만 자녀 → Family. 연계.', 'link'],
  ['How much will Ms. Ruiz most likely pay to upgrade?', ['$35', '$70', '$130', '$205'], 0, '130 − 95 = 35. 연계.', 'link'],
  ['What is a benefit for all members?', ['A shop discount', 'Free parking', 'Exhibition invitations', 'Free guest passes'], 0, '10% off in the museum shop.', 'detail'],
  ['What is indicated about Ms. Ruiz\'s membership expiration date?', ['It will not change.', 'It will be extended.', 'It will be shortened.', 'It will be reset.'], 0, 'remain the same.', 'detail'],
  ['Where can Ms. Ruiz complete the upgrade?', ['Online', 'At the front desk', 'By phone', 'By mail'], 1, 'front desk.', 'detail'] ] },
],
});
window.MOCKS = MOCKS;
