/* 실전 모의고사 3회 */
var MOCKS = window.MOCKS || [];
MOCKS.push({
id: 'm3', title: '실전 모의고사 3회', lv: 2, desc: '금융·부동산·행사 상황 중심 · 중급 난이도 (목표 700~800)',
p2: [
['Where is the nearest pharmacy?', ['Two blocks north of here.', 'It opens at eight.', 'Yes, I need some medicine.'], 0, 'Where → 위치.', 'Where', 1],
['Who will be giving the keynote speech?', ['A professor from Stanford.', 'It was very inspiring.', 'In the main hall.'], 0, 'Who → 사람.', 'Who', 1],
['When are you leaving for Paris?', ['Right after the board meeting.', 'For a week.', 'I loved Paris.'], 0, 'When → 시점(회의 직후).', 'When', 1],
['Why is the café so crowded today?', ['They\'re offering free pastries.', 'Two lattes, please.', 'It\'s across the street.'], 0, 'Why → 이유.', 'Why', 1],
['How did the product launch go?', ['Better than we expected.', 'At the convention center.', 'Launch it tomorrow.'], 0, 'How(상태) → 결과.', 'How', 1],
['Could you help me move these boxes?', ['Give me just a minute.', 'They\'re cardboard boxes.', 'I moved last year.'], 0, '요청 → 잠깐만(수락).', '제안·요청', 2],
['Why don\'t we order pizza for the team?', ['Great idea. I\'ll call now.', 'Because it\'s late.', 'The team won.'], 0, '제안 → 동의.', '제안·요청', 1],
['Hasn\'t the budget been approved?', ['We\'re still waiting on finance.', 'Yes, it\'s a big budget.', 'I approve of it.'], 0, '부정 의문 → 아직 대기 중.', '부정·부가 의문문', 2],
['Do you want the report printed or e-mailed?', ['E-mail is fine.', 'Yes, I want it.', 'It\'s a long report.'], 0, '선택 → E-mail.', '선택 의문문', 1],
['The client wants to meet earlier.', ['How about nine thirty?', 'She\'s a new client.', 'We met earlier.'], 0, '평서문 → 시간 제안.', '평서문', 2],
['What\'s the password for the guest Wi-Fi?', ['It\'s written on the whiteboard.', 'The signal is weak.', 'I forgot my wallet.'], 0, 'What → 위치 안내(간접).', 'Which·What', 2],
['How many people signed up for the tour?', ['Around forty.', 'It lasts two hours.', 'By bus.'], 0, 'How many → 수량.', 'How', 1],
['Which supplier offers the lowest price?', ['I\'m still comparing quotes.', 'It\'s very low.', 'They supply paper.'], 0, 'Which → 아직 비교 중.', 'Which·What', 2],
['You\'ve met Mr. Duval before, haven\'t you?', ['Only once, at a conference.', 'He\'s meeting us at noon.', 'Yes, he\'s from France.'], 0, '부가 의문 → 한 번.', '부정·부가 의문문', 2],
['Would you like to join us for dinner tonight?', ['I\'d love to, but I have plans.', 'The dinner was good.', 'Join the two pieces.'], 0, '제안 → 거절+이유.', '제안·요청', 1],
['Where should we hold the company picnic?', ['How about Lakeside Park?', 'Next Saturday.', 'Sandwiches and salad.'], 0, 'Where → 장소 제안.', 'Where', 1],
['Did you remember to lock the office?', ['Kate said she would.', 'A locksmith.', 'I remember him.'], 0, '여부 → 케이트가 하기로(간접).', '일반 의문문', 2],
['Is this seat taken?', ['No, go ahead.', 'Take it to the post office.', 'He took a taxi.'], 0, '여부 → 앉으세요.', '일반 의문문', 1],
['The quarterly sales figures look excellent.', ['The new ad campaign really helped.', 'I can\'t figure it out.', 'Look at the sales tag.'], 0, '평서문 → 원인 언급.', '평서문', 2],
['When does the warranty expire?', ['Let me check the paperwork.', 'It expired yesterday afternoon at the store.', 'A two-year warranty is expensive.'], 0, 'When → 확인해 보겠다.', 'When', 2],
['Can you recommend a good accountant?', ['I use Ms. Ford on Pine Street.', 'I\'ll count them.', 'An account number.'], 0, '요청 → 추천.', '제안·요청', 2],
['Who left these documents on the printer?', ['They\'re probably Ron\'s.', 'Print two copies.', 'About ten pages.'], 0, 'Who → 추측.', 'Who', 1],
['Shouldn\'t we check the figures again before sending them?', ['Ana already double-checked them.', 'Send it by courier.', 'The figures are high.'], 0, '부정 의문 → 이미 확인함.', '부정·부가 의문문', 3],
['I heard the CEO is visiting our branch next week.', ['Then we\'d better tidy up.', 'He branched out.', 'I visited last week.'], 0, '평서문 → 대응.', '평서문', 3],
['Will the workshop be held online or in person?', ['Both options are available.', 'Yes, it will.', 'At ten o\'clock.'], 0, '선택 → 둘 다 가능.', '선택 의문문', 2],
],
p3: [
{ lv: 1, s: `W: Hi, I'd like to open a savings account.
M: Certainly. Do you have a photo ID and proof of address?
W: I have my driver's license, but I forgot to bring a utility bill.
M: That's OK. A bank statement or a lease agreement on your phone will also work.`, q: [
  ['Where most likely are the speakers?', ['At a bank', 'At a post office', 'At a car dealer', 'At a utility company'], 0, 'savings account.'],
  ['What did the woman forget to bring?', ['Her ID', 'A utility bill', 'Her phone', 'Cash'], 1, 'utility bill.'],
  ['What does the man say is acceptable?', ['A digital document', 'A passport only', 'A letter from her employer', 'A credit card'], 0, '폰에 있는 lease/statement 가능.'] ] },
{ lv: 2, s: `M: Sarah, the projector in Conference Room B isn't turning on, and my presentation starts in ten minutes.
W: Did you check the power cable? The cleaning staff sometimes unplug it.
M: Oh, you're right. It's unplugged. Thanks!
W: No problem. Good luck with the presentation.`, q: [
  ['What problem does the man have?', ['His laptop is missing.', 'A projector will not turn on.', 'A room is double-booked.', 'He forgot his notes.'], 1, 'projector isn\'t turning on.'],
  ['What does the woman suggest?', ['Checking the cable', 'Calling IT', 'Using another room', 'Postponing'], 0, 'power cable.'],
  ['What will the man probably do next?', ['Give a presentation', 'Clean the room', 'Buy a projector', 'Call the cleaning staff'], 0, '곧 발표 시작.'] ] },
{ lv: 2, s: `W: Hello, this is Megan from Ridgeview Realty. You inquired about the house on Birch Lane?
M: Yes. Is it still on the market?
W: It is. In fact, there's an open house this Sunday from one to four.
M: Perfect. My wife and I will stop by. Is there anything we should bring?
W: Just a copy of your mortgage pre-approval letter, if you have one.`, q: [
  ['What is the man interested in?', ['Renting an office', 'Buying a house', 'Selling a car', 'Hiring a realtor'], 1, 'house on the market.'],
  ['What will happen on Sunday?', ['An open house', 'A contract signing', 'An inspection', 'A moving sale'], 0, 'open house.'],
  ['What does the woman suggest bringing?', ['A pre-approval letter', 'A deposit', 'Photo ID', 'A list of questions'], 0, 'mortgage pre-approval letter.'] ] },
{ lv: 2, s: `M: Excuse me, I ordered the grilled salmon about thirty minutes ago, but it still hasn't come.
W: I'm so sorry. The kitchen is very busy tonight. Let me check on it for you.
M: Thank you. I have a train to catch at eight.
W: I'll ask the chef to prepare it right away, and dessert will be on the house.`, q: [
  ['What is the man\'s complaint?', ['His food is cold.', 'His order is late.', 'He got the wrong dish.', 'The bill is wrong.'], 1, '30분째 안 나옴.'],
  ['Why is the man in a hurry?', ['He has a meeting.', 'He has a train to catch.', 'The restaurant is closing.', 'He is meeting a friend.'], 1, 'train at eight.'],
  ['What does the woman offer?', ['A free dessert', 'A discount', 'A different table', 'A refund'], 0, 'dessert on the house.'] ] },
{ lv: 3, s: `W: Greg, did you hear back from the city about our permit for the outdoor concert?
M: Not yet. I called twice this week, but no one answered.
W: The concert is only three weeks away. We need to start selling tickets.
M: I know. I'll go to city hall in person tomorrow morning.
W: Good. Bring a copy of the application just in case.`, q: [
  ['What are the speakers planning?', ['A concert', 'A conference', 'A sports event', 'A city tour'], 0, 'outdoor concert.'],
  ['What is the woman concerned about?', ['Ticket prices', 'The timing', 'The weather', 'The performers'], 1, '3주밖에 안 남음.'],
  ['What will the man do tomorrow?', ['Sell tickets', 'Visit city hall', 'Call the band', 'Book a venue'], 1, 'city hall in person.'] ] },
{ lv: 2, s: `M: Hi, I'd like two tickets for the seven o'clock showing of "Ocean Deep."
W: I'm sorry, that showing is sold out. We have seats at nine fifteen.
M: That's a bit late. Is it showing anywhere else nearby?
W: Our Westside location has a seven-thirty showing. It's about ten minutes away by car.`, q: [
  ['Where most likely are the speakers?', ['At a theater', 'At a museum', 'At a train station', 'At a concert hall'], 0, 'movie showing.'],
  ['What problem does the woman mention?', ['The film is canceled.', 'A showing is sold out.', 'The theater is closing.', 'Prices increased.'], 1, 'sold out.'],
  ['What does the woman suggest?', ['Going to another location', 'Buying online', 'Coming tomorrow', 'Watching a different film'], 0, 'Westside location.'] ] },
{ lv: 3, s: `W: Thanks for coming in, Mr. Barnes. I've reviewed your loan application for the restaurant.
M: Thank you. Is there any problem?
W: Your business plan is strong, but we need more information about your expected monthly expenses.
M: I have a detailed spreadsheet. I just didn't think to include it.
W: Please e-mail it to me today, and we can make a decision by Friday.`, q: [
  ['What is the man applying for?', ['A job', 'A business loan', 'A credit card', 'A lease'], 1, 'loan for the restaurant.'],
  ['What additional information is needed?', ['Expected expenses', 'Tax records', 'References', 'A menu'], 0, 'monthly expenses.'],
  ['When will a decision be made?', ['Today', 'Tomorrow', 'By Friday', 'Next month'], 2, 'by Friday.'] ] },
{ lv: 2, s: `M: Hi, Tina. Are you going to the career fair at the convention center on Thursday?
W: I'd like to, but I have a client meeting in the morning.
M: The fair runs until six. You could come after lunch.
W: That's true. Do you want to drive there together?
M: Sure. I'll pick you up at two.`, q: [
  ['What event are the speakers discussing?', ['A career fair', 'A trade show', 'A concert', 'A product demo'], 0, 'career fair.'],
  ['Why can\'t the woman go in the morning?', ['She has a client meeting.', 'She is working from home.', 'She has a doctor\'s appointment.', 'She is traveling.'], 0, 'client meeting.'],
  ['What will the man do at two?', ['Pick up the woman', 'Give a talk', 'Call a client', 'Leave the fair'], 0, 'pick you up at two.'] ] },
{ lv: 3, s: `W: Jamal, Ellen, the new hires start on Monday, and the welcome packets aren't ready.
M: I finished the employee handbooks yesterday. They're on my desk.
W2: But the ID cards haven't arrived yet. The vendor said they'd ship on Friday.
W: That's cutting it close. Ellen, can you call the vendor and ask for overnight delivery?
W2: I'll do it right now.`, q: [
  ['What are the speakers preparing for?', ['New employees', 'A client visit', 'An office party', 'A sales meeting'], 0, 'new hires.'],
  ['What has the man already completed?', ['ID cards', 'Employee handbooks', 'Name badges', 'Training videos'], 1, 'employee handbooks.'],
  ['What will Ellen do?', ['Contact a vendor', 'Print the handbooks', 'Meet new hires', 'Order lunch'], 0, 'call the vendor.'] ] },
{ lv: 2, s: `M: Good afternoon. I'm here to pick up a package. I received a notice that you tried to deliver it this morning.
W: Can I see the notice and some ID, please?
M: Here you go.
W: Thanks. Hmm, this package requires a signature, and it's addressed to your company. Are you authorized to sign for it?
M: Yes, I'm the office manager.`, q: [
  ['Where most likely are the speakers?', ['At a post office', 'At a bank', 'At a hotel', 'At a library'], 0, 'package pickup.'],
  ['What does the woman ask for?', ['A notice and ID', 'A payment', 'A tracking number', 'A phone number'], 0, 'notice and some ID.'],
  ['Who most likely is the man?', ['A courier', 'An office manager', 'A postal worker', 'A lawyer'], 1, 'I\'m the office manager.'] ] },
{ lv: 3, g: `<table><tr><th>Bus</th><th>Departs</th><th>Arrives Downtown</th></tr><tr><td>No. 12</td><td>8:05</td><td>8:50</td></tr><tr><td>No. 30</td><td>8:15</td><td>8:45</td></tr><tr><td>No. 7</td><td>8:25</td><td>9:10</td></tr><tr><td>No. 41</td><td>8:40</td><td>9:20</td></tr></table>`, s: `W: Excuse me, I need to get downtown by nine for a job interview. Which bus should I take?
M: It's 8:10 now, so you've just missed the first one.
W: Oh, no. Is the next one fast enough?
M: Yes, it's an express. It'll get you there with time to spare.`, q: [
  ['Why does the woman need to go downtown?', ['For a job interview', 'For a medical appointment', 'To meet a friend', 'To go shopping'], 0, 'job interview.'],
  ['Look at the graphic. Which bus will the woman take?', ['No. 12', 'No. 30', 'No. 7', 'No. 41'], 1, '8:10 이후 첫 버스, 9시 전 도착 → No. 30.'],
  ['What does the man say about the bus?', ['It is an express.', 'It is often late.', 'It is crowded.', 'It costs more.'], 0, 'it\'s an express.'] ] },
{ lv: 2, s: `W: Hello, I'm calling because I'd like to cancel my gym membership.
M: I'm sorry to hear that. May I ask why?
W: I'm moving to another city next month.
M: I see. We actually have locations in fifteen cities. Where are you moving to?
W: Portland.
M: We have two gyms there. You could transfer your membership at no cost.`, q: [
  ['Why is the woman calling?', ['To cancel a membership', 'To book a class', 'To complain about a trainer', 'To ask about prices'], 0, 'cancel membership.'],
  ['Why does the woman want to make a change?', ['She is moving.', 'The fee is too high.', 'She is injured.', 'She found a cheaper gym.'], 0, 'moving.'],
  ['What does the man suggest?', ['Transferring her membership', 'Pausing her membership', 'Upgrading her plan', 'Paying a fee'], 0, 'transfer at no cost.'] ] },
{ lv: 3, s: `M: Nicole, I saw the draft of the annual report. The charts look great, but the section on international sales seems short.
W: I know. I'm still waiting for data from our Asia office.
M: The printer needs the final version by the 20th.
W: The Asia team says they'll send it by the 15th. I'll add it as soon as I get it.
M: OK. Just let me know if it looks like it'll be late.`, q: [
  ['What document are the speakers discussing?', ['An annual report', 'A sales contract', 'A press release', 'A job description'], 0, 'annual report.'],
  ['Why is a section incomplete?', ['Some data is missing.', 'The writer is sick.', 'The printer is broken.', 'The charts are wrong.'], 0, 'Asia office 데이터 대기.'],
  ['What does the man ask the woman to do?', ['Inform him of any delay', 'Call the printer', 'Shorten the report', 'Visit the Asia office'], 0, 'let me know if it\'ll be late.'] ] },
],
p4: [
{ lv: 1, t: '안내 방송', s: `Attention, all passengers. The 3:15 train to Boston has been delayed by approximately twenty minutes due to a signal problem near Hartford. The train will now depart from platform six instead of platform four. We apologize for the inconvenience. Passengers can enjoy free coffee at the station café while they wait. Simply show your train ticket.`, q: [
  ['What is the cause of the delay?', ['Bad weather', 'A signal problem', 'A staff shortage', 'Track repairs'], 1, 'signal problem.'],
  ['What has changed?', ['The destination', 'The platform', 'The ticket price', 'The train number'], 1, 'platform six.'],
  ['What can passengers get at the café?', ['A free coffee', 'A discount on food', 'A newspaper', 'A seat upgrade'], 0, 'free coffee.'] ] },
{ lv: 2, t: '전화 메시지', s: `Hi, Ms. Duncan. This is Larry from Larry's Auto Repair. We've finished the inspection of your car. The brakes are in good condition, but the front tires are worn and should be replaced soon. We can do it today for two hundred forty dollars, or you can wait until your next visit. Please call me back at 555-0193 to let me know. Your car will be ready for pickup after four either way.`, q: [
  ['Who most likely is the speaker?', ['A car mechanic', 'A salesperson', 'An insurance agent', 'A driving instructor'], 0, 'auto repair.'],
  ['What does the speaker recommend?', ['Replacing tires', 'Fixing brakes', 'Buying a new car', 'Changing the oil'], 0, 'front tires should be replaced.'],
  ['When can the car be picked up?', ['Before noon', 'After four', 'Tomorrow', 'Next week'], 1, 'after four.'] ] },
{ lv: 2, t: '회의 발언', s: `Thanks for coming, everyone. I'm happy to share that our customer satisfaction scores rose by fifteen percent this quarter. Much of the credit goes to our new online chat service, which lets customers get answers in under two minutes. Next, we're going to add a feature that lets customers track their orders through the chat. I'll need two volunteers to help test it next week. Please e-mail me if you're interested.`, q: [
  ['What has increased this quarter?', ['Sales', 'Customer satisfaction', 'Staff numbers', 'Website visits'], 1, 'satisfaction scores rose.'],
  ['What new feature will be added?', ['Order tracking', 'Video calls', 'Discount codes', 'Product reviews'], 0, 'track their orders.'],
  ['What does the speaker ask for?', ['Volunteers', 'Feedback forms', 'Budget ideas', 'Customer names'], 0, 'two volunteers.'] ] },
{ lv: 2, t: '라디오 방송', s: `This is Radio 88 with your local news. The Maple Street Bridge will be closed for repairs beginning Monday and is expected to reopen in mid-August. During the closure, drivers should use the Oak Avenue Bridge. City officials also announced that extra buses will run during morning and evening rush hours to reduce traffic. More details are available on the city's transportation website.`, q: [
  ['What will happen on Monday?', ['A bridge will close.', 'A new bus line will open.', 'A road will be widened.', 'A festival will begin.'], 0, 'bridge closed.'],
  ['When will the bridge reopen?', ['Next week', 'In July', 'In mid-August', 'At the end of the year'], 2, 'mid-August.'],
  ['What will the city do to reduce traffic?', ['Add more buses', 'Lower parking fees', 'Open new roads', 'Offer free taxis'], 0, 'extra buses.'] ] },
{ lv: 3, t: '견학 안내', s: `Welcome to the Hartley Paper Mill. Before we start, a few safety reminders. Please stay on the yellow walkways at all times, and keep your ear protection on in the production area — it gets very loud in there. Photography is allowed, but please don't use flash near the machines. The tour takes about an hour. Afterward, we'll head to the visitor center, where you'll get to make your own sheet of paper.`, q: [
  ['Where is the tour taking place?', ['At a paper mill', 'At a printing shop', 'At a museum', 'At a library'], 0, 'paper mill.'],
  ['Why should listeners wear ear protection?', ['The area is noisy.', 'It is required by law.', 'It is cold.', 'It is a dusty area.'], 0, 'very loud.'],
  ['What will listeners do at the visitor center?', ['Make paper', 'Watch a film', 'Buy souvenirs', 'Have lunch'], 0, 'make your own sheet of paper.'] ] },
{ lv: 2, t: '광고', s: `Are you tired of cooking after a long day at work? Try Fresh Box! Every week, we deliver fresh ingredients and easy-to-follow recipes right to your door. Each meal takes less than thirty minutes to prepare. You can choose from over forty recipes each week, including vegetarian options. Sign up today with the code FRESH50 and get half off your first box.`, q: [
  ['What is being advertised?', ['A restaurant', 'A meal kit service', 'A cooking class', 'A grocery store'], 1, '재료+레시피 배송.'],
  ['What is mentioned about the meals?', ['They take under 30 minutes.', 'They are frozen.', 'They are imported.', 'They are low in sugar.'], 0, 'less than thirty minutes.'],
  ['How can listeners get a discount?', ['By using a code', 'By referring a friend', 'By ordering twice', 'By calling a number'], 0, 'code FRESH50.'] ] },
{ lv: 3, t: '사내 공지', s: `Hi, everyone. As some of you know, Janet Ross will be retiring at the end of this month after twenty-two years with us. We're planning a farewell party for her next Friday afternoon in the cafeteria. We're also collecting money for a gift. If you'd like to contribute, please give it to Kyle in accounting. And please don't mention any of this to Janet — it's a surprise.`, q: [
  ['What is being planned?', ['A retirement party', 'A welcome lunch', 'A training session', 'A client dinner'], 0, 'farewell party.'],
  ['What are listeners asked to do if they want to contribute?', ['Give money to Kyle', 'Sign a card', 'Bring food', 'E-mail the speaker'], 0, 'give it to Kyle.'],
  ['Why does the speaker say, "it\'s a surprise"?', ['To ask listeners to keep a secret', 'To explain a schedule change', 'To announce a new hire', 'To apologize'], 0, '비밀 유지 요청.'] ] },
{ lv: 2, t: '연설', s: `Good morning, and welcome to the Small Business Expo. My name is Diana Price, and I'm the president of the Chamber of Commerce. This year, we have over two hundred exhibitors, the most in our history. Be sure to attend the panel discussion on online marketing at eleven in Hall C. And don't forget to visit the information booth to enter our prize drawing — the winner receives free advertising for a year.`, q: [
  ['Who is the speaker?', ['An exhibitor', 'A Chamber of Commerce president', 'A marketing consultant', 'A reporter'], 1, 'president of the Chamber of Commerce.'],
  ['What is mentioned about this year\'s expo?', ['It has a record number of exhibitors.', 'It is shorter than usual.', 'It is free to attend.', 'It is held outdoors.'], 0, 'most in our history.'],
  ['What prize is offered?', ['A trip', 'Free advertising', 'A laptop', 'Cash'], 1, 'free advertising for a year.'] ] },
{ lv: 3, t: '전화 메시지', s: `Hello, this is Victor Chen from Summit Consulting. I'm returning your call about our team-building workshops. We do have availability on the date you mentioned, March 18. Our standard workshop is four hours and costs twelve hundred dollars for up to twenty people. Since you mentioned your team has twenty-five members, there would be an additional charge. But honestly, groups that size work best if we split them into two sessions. Call me back and we can discuss options.`, q: [
  ['What service does the speaker\'s company provide?', ['Team-building workshops', 'Catering', 'Recruitment', 'Event venues'], 0, 'team-building workshops.'],
  ['How many people are on the listener\'s team?', ['Twelve', 'Eighteen', 'Twenty', 'Twenty-five'], 3, 'twenty-five members.'],
  ['What does the speaker suggest?', ['Holding two sessions', 'Choosing a different date', 'Reducing the workshop length', 'Paying in advance'], 0, 'split into two sessions.'] ] },
{ lv: 2, t: '워크숍 안내', s: `Welcome to this evening's financial planning seminar. Tonight, we'll talk about how to create a monthly budget and start saving for retirement. At your seat, you'll find a worksheet that we'll use throughout the session. Please hold your questions until the end — we'll have a thirty-minute question-and-answer period. Also, all attendees will receive a free one-hour consultation with one of our advisors.`, q: [
  ['What is the topic of the seminar?', ['Financial planning', 'Real estate', 'Starting a business', 'Health insurance'], 0, 'financial planning.'],
  ['What will listeners use during the session?', ['A worksheet', 'A laptop', 'A textbook', 'A calculator app'], 0, 'worksheet.'],
  ['What will attendees receive?', ['A free consultation', 'A book', 'A certificate', 'A gift card'], 0, 'free one-hour consultation.'] ] },
],
p5: [
['The new manager is very ------- with the staff.', ['popular', 'popularity', 'popularly', 'popularize'], 0, 'be 보어 → 형용사.', 'pos', 1],
['Ms. Rossi ------- to the head office next month.', ['transfers', 'transferred', 'will transfer', 'has transferred'], 2, 'next month → 미래.', 'tense', 1],
['The documents must be signed ------- the manager.', ['by', 'at', 'with', 'from'], 0, '수동 행위자 by.', 'prep', 1],
['The company ------- new staff every spring.', ['hire', 'hires', 'hiring', 'to hire'], 1, '3인칭 단수 현재.', 'agree', 1],
['This is the ------- hotel in the city.', ['old', 'older', 'oldest', 'more old'], 2, 'the + 최상급.', 'compare', 1],
['Mr. Grant introduced ------- to the new clients.', ['he', 'him', 'his', 'himself'], 3, '주어=목적어 → 재귀대명사.', 'pronoun', 1],
['The museum is closed on Mondays ------- holidays.', ['and', 'but', 'or', 'so'], 0, '월요일과 공휴일.', 'coord', 1],
['Please ------- the attached form and return it by Friday.', ['complete', 'completion', 'completely', 'completed'], 0, '명령문 → 동사원형.', 'pos', 1],
['The hotel offers free ------- to the airport.', ['transportation', 'transport', 'transporting', 'transported'], 0, 'free + 명사.', 'pos', 1],
['Our sales team exceeded its ------- for the year.', ['target', 'aim', 'point', 'record'], 0, 'exceed a target.', 'vocab', 1],
['The software update will ------- the system more secure.', ['make', 'let', 'keep', 'get'], 0, 'make + 목적어 + 형용사.', 'verbal', 2],
['------- the heavy rain, the outdoor concert continued as planned.', ['Although', 'Despite', 'However', 'Even though'], 1, '명사구 → Despite.', 'conj', 2],
['The candidate ------- we interviewed yesterday has accepted the offer.', ['whom', 'whose', 'which', 'what'], 0, '사람 목적격 → whom.', 'relative', 2],
['By the time the CEO arrived, the meeting -------.', ['already started', 'had already started', 'has already started', 'already starts'], 1, 'By the time + 과거 → 과거완료.', 'tense', 2],
['The factory\'s output has increased ------- 20 percent this year.', ['by', 'to', 'at', 'for'], 0, '증가 폭 → by.', 'prep', 2],
['The marketing plan was ------- revised after the client\'s feedback.', ['extensive', 'extensively', 'extension', 'extend'], 1, '부사.', 'pos', 2],
['Employees who wish to work from home must obtain ------- from their supervisor.', ['approval', 'approve', 'approving', 'approved'], 0, 'obtain + 명사.', 'pos', 2],
['The report contains ------- information about the new market.', ['value', 'valuable', 'valuably', 'valuation'], 1, '명사 수식 → 형용사.', 'pos', 2],
['The new branch will open ------- the end of the year.', ['toward', 'until', 'since', 'among'], 0, 'toward the end: 말 무렵.', 'prep', 2],
['The company has ------- its prices for the first time in five years.', ['raised', 'risen', 'rose', 'arisen'], 0, '타동사 raise.', 'vocab', 2],
['------- employees attend the training, the more productive the team will be.', ['The more', 'More', 'The most', 'Most'], 0, 'The 비교급, the 비교급.', 'compare', 3],
['Ms. Kang is ------- to lead the new project.', ['likely', 'possible', 'probably', 'perhaps'], 0, 'be likely to.', 'vocab', 2],
['The CEO requested that the meeting ------- until next week.', ['postpone', 'be postponed', 'is postponed', 'was postponed'], 1, 'request that + (should) be p.p.', 'subjunctive', 3],
['Not until the data was analyzed ------- the problem.', ['we understood', 'did we understand', 'we did understand', 'understood we'], 1, 'Not until ~ 도치.', 'subjunctive', 3],
['The firm specializes ------- corporate tax law.', ['in', 'on', 'at', 'for'], 0, 'specialize in.', 'prep', 1],
['------- the sales report is finished, please send it to me.', ['Once', 'During', 'Upon', 'Since then'], 0, 'Once + 절: ~하자마자.', 'conj', 2],
['The company relies ------- on online advertising.', ['heavy', 'heavily', 'heaviness', 'heavier'], 1, '동사 수식 부사.', 'adverb', 2],
['Every manager and employee ------- required to attend the safety briefing.', ['is', 'are', 'were', 'have been'], 0, 'Every A and B → 단수.', 'agree', 3],
['The proposal will be ------- considered by the board.', ['serious', 'seriously', 'seriousness', 'more serious'], 1, 'be + 부사 + p.p.', 'adverb', 1],
['Please inform us ------- any changes to your contact details.', ['of', 'for', 'with', 'about to'], 0, 'inform A of B.', 'prep', 2],
],
p6: [
{ lv: 2, type: 'E-mail', title: 'Subject: Welcome to Pinnacle Fitness', text: `<p>Dear Ms. Grant,</p>
<p>Welcome to Pinnacle Fitness! Your membership is now {1}, and you can start using our facilities immediately.</p>
<p>As a new member, you are entitled to two free sessions with a personal trainer. {2}. To book your sessions, simply speak with a staff member at the front desk.</p>
<p>Please remember to bring your membership card {3} you visit. If you have any questions, feel free to contact us. We look forward to {4} you reach your fitness goals.</p>`, qs: [
  [['active', 'action', 'actively', 'activate'], 0, 'be 보어 → 형용사.', '문법'],
  [['These sessions must be used within your first month', 'Our gym opened in 2010', 'Towels cost two dollars', 'The pool is closed'], 0, '무료 세션 이용 조건.', '문장 삽입'],
  [['whenever', 'whatever', 'however', 'wherever'], 0, '방문할 때마다 → whenever.', '문법'],
  [['help', 'helping', 'helped', 'helps'], 1, 'look forward to -ing.', '문법'] ] },
{ lv: 2, type: 'Notice', title: 'Notice to Residents', text: `<p>The Elmwood Apartments management office will be {1} to a new location on the ground floor of Building C, starting May 1.</p>
<p>Office hours will remain the same: Monday to Friday, 9 A.M. to 6 P.M. {2}. Rent payments can still be made online or by dropping a check in the box outside the office.</p>
<p>We apologize for any inconvenience this move may cause and thank you for your {3}. If you have any questions, please contact us at 555-0170 {4} e-mail at office@elmwood.com.</p>`, qs: [
  [['relocating', 'relocated', 'relocation', 'relocate'], 0, 'will be + -ing 진행.', '문법'],
  [['However, the office will be closed on April 30 for the move', 'Building C has six floors', 'Rent will increase next year', 'The pool opens in June'], 0, '시간 동일 + 하지만 이전일 휴무.', '문장 삽입'],
  [['patient', 'patience', 'patiently', 'patients'], 1, 'your + 명사.', '문법'],
  [['or', 'but', 'so', 'yet'], 0, '전화 또는 이메일.', '문법'] ] },
{ lv: 2, type: 'Advertisement', title: 'Lakeview Conference Center', text: `<p>Looking for the perfect place for your next business event? Lakeview Conference Center offers {1} meeting rooms for groups from 10 to 500 people.</p>
<p>All rooms are equipped with the latest audio-visual technology. Our on-site catering team can prepare anything from a light breakfast to a formal dinner. {2}.</p>
<p>Located just 20 minutes from the airport, Lakeview is {3} for out-of-town guests. Book your event {4} the end of March and receive 15 percent off.</p>`, qs: [
  [['various', 'variety', 'vary', 'variously'], 0, '명사 수식 형용사.', '문법'],
  [['Free parking is also available for all guests', 'The lake froze last winter', 'Our chef studied in Paris for ten years and moved here', 'Rooms are painted blue'], 0, '시설 장점 나열.', '문장 삽입'],
  [['convenient', 'convenience', 'conveniently', 'conveniences'], 0, 'be 보어 → 형용사.', '문법'],
  [['before', 'since', 'during', 'while'], 0, '기한 → before.', '문법'] ] },
{ lv: 3, type: 'Article', title: 'Online Sales Boost Local Retailer', text: `<p>Martin's Hardware, a family business that has served the town for over 40 years, has seen its sales rise {1} since launching an online store last year.</p>
<p>"We were worried that large chains would push us out of business," said owner Tom Martin. "{2}." The store now ships products to customers across the country.</p>
<p>The company recently hired five new employees to handle the increased number of orders, and it plans to {3} its warehouse next year. Mr. Martin credits the store's success to {4} customer service.</p>`, qs: [
  [['sharp', 'sharply', 'sharpness', 'sharpen'], 1, '동사 rise 수식 부사.', '문법'],
  [['Going online has opened up a whole new market for us', 'We sell more paint in the spring', 'Our store is closed on Sundays', 'My father opened the store'], 0, '걱정 → 온라인으로 새 시장.', '문장 삽입'],
  [['expand', 'expansion', 'expanding', 'expanded'], 0, 'plan to + 동사원형.', '문법'],
  [['its', 'their', 'his', 'our'], 0, '회사(단수) → its.', '문법'] ] },
],
p7: [
{ lv: 1, ps: [{ type: 'Coupon', title: 'Sunny Side Café', html: `<p><b>Buy one breakfast, get one free!</b></p><p>Valid Monday through Friday, 7–10 A.M. Not valid with other offers. One coupon per table. Expires June 30.</p>` }], qs: [
  ['What does the coupon offer?', ['A free breakfast', 'A free coffee', 'A 10% discount', 'Free delivery'], 0, 'buy one, get one free.', 'detail'],
  ['When can the coupon be used?', ['On weekends', 'On weekday mornings', 'In the evening', 'Any time'], 1, 'Mon–Fri 7–10 A.M.', 'detail'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html: `<p class="chat-line"><b>Lisa Park [2:40 P.M.]</b> The client wants to see the new samples tomorrow at 10.</p>
<p class="chat-line"><b>Dan Moore [2:41 P.M.]</b> The samples are still at the factory.</p>
<p class="chat-line"><b>Lisa Park [2:42 P.M.]</b> Can they be shipped overnight?</p>
<p class="chat-line"><b>Dan Moore [2:44 P.M.]</b> I'll call them now. Leave it with me.</p>` }], qs: [
  ['What does the client want to do?', ['Look at samples', 'Visit the factory', 'Sign a contract', 'Cancel an order'], 0, 'see the new samples.', 'detail'],
  ['At 2:44 P.M., what does Mr. Moore mean when he writes, "Leave it with me"?', ['He will handle the problem.', 'He wants to be left alone.', 'He will keep the samples.', 'He cannot help.'], 0, '내가 처리하겠다.', 'intent'] ] },
{ lv: 2, ps: [{ type: 'Notice', title: 'Westside Library — Summer Reading Challenge', html: `<p>Children ages 6 to 12 are invited to join our Summer Reading Challenge from June 15 to August 15. Participants who read ten books will receive a certificate and a free ticket to the City Aquarium. Sign-up is free and can be done at the children's desk. Reading logs can be picked up there as well.</p>` }], qs: [
  ['Who can participate in the challenge?', ['Children', 'Teenagers', 'Adults', 'Seniors'], 0, 'ages 6 to 12.', 'detail'],
  ['What will participants who read ten books receive?', ['A free book', 'An aquarium ticket', 'A gift card', 'A T-shirt'], 1, 'certificate + aquarium ticket.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'E-mail', title: 'Subject: Interview Confirmation', html: `<p>Dear Mr. Silva,</p><p>Thank you for applying for the position of graphic designer at Bluewave Media. We would like to invite you for an interview on Tuesday, April 9, at 2 P.M. at our office on 5th Avenue. Please bring a portfolio of your recent work. The interview will last approximately one hour. Kindly confirm your attendance by replying to this e-mail.</p><p>Best regards,<br>Helen Ford, HR Manager</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To schedule an interview', 'To offer a job', 'To request references', 'To reject an application'], 0, '면접 일정.', 'purpose'],
  ['What is Mr. Silva asked to bring?', ['A résumé', 'A portfolio', 'An ID card', 'A reference letter'], 1, 'portfolio.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Memo', title: 'To: All Department Heads / Re: Budget Requests', html: `<p>Budget requests for next fiscal year are due by October 15. — [1] — Please use the new template, which is available on the finance page of the intranet. — [2] — Requests that are submitted in the old format will be returned. — [3] — If you need help completing the form, Mark Liu in finance will hold a short training session on October 3. — [4] —</p>` }], qs: [
  ['What will happen to requests in the old format?', ['They will be accepted.', 'They will be returned.', 'They will be deleted.', 'They will be reviewed later.'], 1, 'will be returned.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "It includes several new categories for technology spending."', ['[1]', '[2]', '[3]', '[4]'], 1, '"It" = new template → [2].', 'insert'],
  ['What will Mr. Liu do on October 3?', ['Review budgets', 'Lead a training session', 'Update the intranet', 'Meet department heads individually'], 1, 'training session.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Article', title: 'Farmers Market Moves to Weekends', html: `<p>The Centerville Farmers Market, which has been held on Wednesday afternoons for the past eight years, will move to Saturday mornings starting May 4. Organizers said the change was made because many residents work during the week and could not attend. The market will now run from 8 A.M. to 1 P.M. and will include more than 40 local vendors, twice as many as last year.</p>` }], qs: [
  ['Why is the market changing days?', ['To attract more visitors', 'Because of construction', 'To reduce costs', 'Because of weather'], 0, '평일 근무자 참석 불가 → 방문객 확대.', 'infer'],
  ['How many vendors participated last year?', ['About 10', 'About 20', 'About 40', 'About 80'], 1, '40개는 작년의 두 배 → 20.', 'infer'],
  ['What is true about the market?', ['It has been held for eight years.', 'It will run in the evening.', 'It is moving to a new location.', 'It charges admission.'], 0, 'past eight years.', 'notTrue'] ] },
{ lv: 2, ps: [{ type: 'Web Page', title: 'Riverside Cooking School — Classes', html: `<p><b>Italian Basics</b> — Learn to make fresh pasta and sauces. Tuesdays, 6–8 P.M. $45 per class.</p><p><b>Thai Street Food</b> — Cook five popular Thai dishes. Thursdays, 6–9 P.M. $60 per class.</p><p><b>Baking for Beginners</b> — Breads, muffins, and cookies. Saturdays, 10 A.M.–12 P.M. $50 per class.</p><p>All ingredients are included. Aprons are provided. Classes are limited to 12 students.</p>` }], qs: [
  ['Which class is the longest?', ['Italian Basics', 'Thai Street Food', 'Baking for Beginners', 'They are all the same length.'], 1, 'Thai 3시간(6~9시) — 가장 김.', 'detail'],
  ['What is included in the price?', ['Ingredients', 'A cookbook', 'A knife set', 'Lunch'], 0, 'All ingredients included.', 'detail'],
  ['What is indicated about the classes?', ['They are small.', 'They are online.', 'They are free for children.', 'They last six weeks.'], 0, 'limited to 12.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Letter', title: 'Dear Mr. Brooks,', html: `<p>We regret to inform you that, due to a scheduling conflict, the Westfield Business Forum originally planned for September 20 will be postponed to October 11. The venue and program will remain unchanged.</p><p>Your registration will automatically be transferred to the new date. However, if you are unable to attend, you may request a full refund by September 30.</p><p>We sincerely apologize for any inconvenience.</p><p>Westfield Business Association</p>` }], qs: [
  ['What is the main purpose of the letter?', ['To announce a postponement', 'To confirm a registration', 'To request a payment', 'To introduce a speaker'], 0, '연기 안내.', 'purpose'],
  ['What will happen to Mr. Brooks\'s registration?', ['It will be canceled.', 'It will be moved to the new date.', 'It will be refunded automatically.', 'It must be renewed.'], 1, 'automatically transferred.', 'detail'],
  ['The word "conflict" in paragraph 1, line 1, is closest in meaning to', ['argument', 'clash', 'battle', 'difference'], 1, '일정 충돌 → clash.', 'vocab'] ] },
{ lv: 2, ps: [{ type: 'Online Chat Discussion', title: '', html: `<p class="chat-line"><b>Olivia Grant [4:10 P.M.]</b> Does anyone know if the shipment to Lyon left today?</p>
<p class="chat-line"><b>Raj Patel [4:12 P.M.]</b> It was supposed to, but customs needed one more document.</p>
<p class="chat-line"><b>Olivia Grant [4:13 P.M.]</b> Which one?</p>
<p class="chat-line"><b>Raj Patel [4:14 P.M.]</b> A certificate of origin. Kim is preparing it now.</p>
<p class="chat-line"><b>Kim Lee [4:16 P.M.]</b> Just sent it. They said the shipment can leave first thing tomorrow.</p>
<p class="chat-line"><b>Olivia Grant [4:17 P.M.]</b> Perfect. I'll update the client.</p>` }], qs: [
  ['Why was the shipment delayed?', ['A document was missing.', 'A truck broke down.', 'The client canceled.', 'Bad weather'], 0, '서류 하나 더 필요.', 'detail'],
  ['What document was needed?', ['An invoice', 'A certificate of origin', 'A packing list', 'An insurance form'], 1, 'certificate of origin.', 'detail'],
  ['When will the shipment most likely leave?', ['Today', 'Tomorrow morning', 'Next week', 'In two days'], 1, 'first thing tomorrow.', 'detail'],
  ['At 4:17 P.M., what does Ms. Grant mean when she writes, "Perfect"?', ['She is satisfied with the update.', 'She thinks the document is flawless.', 'She wants to cancel.', 'She needs more information.'], 0, '해결되어 만족.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'New Rules for Short-Term Rentals', html: `<p>The Bayside City Council approved new rules on Monday for homeowners who rent out their properties to tourists. — [1] — Starting January 1, owners must register with the city and pay an annual fee of $250. — [2] — Properties will also be inspected once a year to make sure they meet safety standards. — [3] —</p><p>Council member Rosa Diaz said the rules are intended to protect neighborhoods from noise and overcrowding. — [4] — Owners who do not comply could face fines of up to $1,000.</p>` }], qs: [
  ['What is the article mainly about?', ['New regulations for rentals', 'A hotel opening', 'A tourism festival', 'Property taxes'], 0, '단기 임대 규정.', 'purpose'],
  ['How much is the annual fee?', ['$100', '$250', '$500', '$1,000'], 1, '$250.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Several residents had complained about loud parties at rental homes."', ['[1]', '[2]', '[3]', '[4]'], 3, '소음 보호 목적 뒤 근거 → [4].', 'insert'],
  ['What could happen to owners who break the rules?', ['They could be fined.', 'They could lose their homes.', 'They could be arrested.', 'They could be taxed more.'], 0, 'fines up to $1,000.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Review', title: 'Customer Review — ZenAir Purifier ★★★★☆', html: `<p>I bought the ZenAir purifier for my home office two months ago. It's very quiet, even on the highest setting, and I've noticed that I sneeze much less than before. The filter is easy to replace, though replacements are a bit expensive at $40 each. My only real complaint is that the remote control stopped working after a few weeks. Customer service sent a new one within three days, free of charge.</p><p>— Tom Hale</p>` }], qs: [
  ['What does Mr. Hale like about the product?', ['It is inexpensive.', 'It is quiet.', 'It is lightweight.', 'It comes in many colors.'], 1, 'very quiet.', 'detail'],
  ['What problem did Mr. Hale have?', ['The filter broke.', 'The remote control stopped working.', 'The product arrived late.', 'The machine was noisy.'], 1, 'remote control stopped working.', 'detail'],
  ['What is suggested about the company\'s customer service?', ['It responded quickly.', 'It charged a fee.', 'It is closed on weekends.', 'It refused to help.'], 0, '3일 내 무료 교체.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'E-mail', title: 'Subject: Office Relocation Update', html: `<p>Dear Team,</p><p>As you know, our office will relocate to the Harbor Point building on July 22. — [1] — Movers will pack the shared equipment, but each employee is responsible for packing personal items. — [2] — Boxes will be delivered to each floor on July 15.</p><p>Please note that the Harbor Point parking garage requires a permit. — [3] — Permits can be requested through the facilities page by July 10. Those who commute by train will be pleased to hear that the new office is next to Harbor Station. — [4] —</p><p>Best,<br>Facilities Management</p>` }], qs: [
  ['What is the e-mail mainly about?', ['An office move', 'A new train line', 'A parking fee increase', 'A building renovation'], 0, '사무실 이전.', 'purpose'],
  ['What must employees do by July 10 if they want to park?', ['Pay a fee', 'Request a permit', 'Register their car with security', 'Buy a train pass'], 1, 'permit 신청.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Please label each box clearly with your name and new desk number."', ['[1]', '[2]', '[3]', '[4]'], 1, '개인 짐 포장 안내 뒤 → [2].', 'insert'] ] },
{ lv: 3, ps: [
  { type: 'Schedule', title: 'Lakeside Hotel — Shuttle to Airport', html: `<table><tr><th>Departs Hotel</th><th>Arrives Airport</th></tr><tr><td>5:30 A.M.</td><td>6:10 A.M.</td></tr><tr><td>7:00 A.M.</td><td>7:40 A.M.</td></tr><tr><td>9:00 A.M.</td><td>9:40 A.M.</td></tr><tr><td>11:00 A.M.</td><td>11:40 A.M.</td></tr></table><p>Reservations required. Please book at the front desk at least 12 hours in advance.</p>` },
  { type: 'E-mail', title: 'To: Lakeside Hotel / From: Andrew Yu', html: `<p>Hello,</p><p>I'm staying in Room 512 and have a flight at 10:30 A.M. tomorrow. The airline recommends arriving at least two hours before departure for international flights. Could you reserve a seat for me on the shuttle? I'll be checking out early, so please also prepare my bill tonight if possible.</p><p>Andrew Yu</p>` }], qs: [
  ['Which shuttle will Mr. Yu most likely take?', ['5:30 A.M.', '7:00 A.M.', '9:00 A.M.', '11:00 A.M.'], 1, '10:30 비행 − 2시간 = 8:30까지 도착 → 7:00 출발(7:40 도착). 연계.', 'link'],
  ['What is suggested about Mr. Yu\'s flight?', ['It is international.', 'It is delayed.', 'It is in the evening.', 'It has been canceled.'], 0, '국제선 권고 언급.', 'infer'],
  ['What does Mr. Yu ask the hotel to do tonight?', ['Prepare his bill', 'Call a taxi', 'Clean his room', 'Wake him up'], 0, 'prepare my bill tonight.', 'detail'],
  ['What is required for the shuttle?', ['A reservation', 'A fee', 'A boarding pass', 'A room key'], 0, 'Reservations required.', 'detail'],
  ['How long does the shuttle ride take?', ['20 minutes', '30 minutes', '40 minutes', '60 minutes'], 2, '40분.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Advertisement', title: 'Comfort Home Cleaning', html: `<p>Basic Clean (2 hours): $80<br>Deep Clean (4 hours): $150<br>Move-Out Clean (6 hours): $220</p><p>Add window cleaning to any service for $30. First-time customers get 10% off.</p>` },
  { type: 'E-mail', title: 'To: Comfort Home Cleaning / From: Maya Fields', html: `<p>Hello,</p><p>I'm moving out of my apartment at the end of the month and need it cleaned thoroughly before I return the keys. I'd also like the windows cleaned. I've never used your service before. Could you come on May 29?</p><p>Maya Fields</p>` }], qs: [
  ['Which service does Ms. Fields most likely need?', ['Basic Clean', 'Deep Clean', 'Move-Out Clean', 'Window cleaning only'], 2, '이사 나갈 때 청소 → Move-Out. 연계.', 'link'],
  ['How much will Ms. Fields most likely pay?', ['$220', '$225', '$250', '$277'], 1, '(220+30)×0.9 = 225. 연계.', 'link'],
  ['Why does Ms. Fields qualify for a discount?', ['She is a new customer.', 'She booked early.', 'She has a coupon.', 'She is a student.'], 0, '첫 이용.', 'link'],
  ['When does Ms. Fields want the service?', ['May 1', 'May 15', 'May 29', 'June 1'], 2, 'May 29.', 'detail'],
  ['How long is a Deep Clean?', ['2 hours', '4 hours', '6 hours', '8 hours'], 1, '4 hours.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Job Posting', title: 'Delivery Driver — QuickShip Logistics', html: `<p>QuickShip Logistics is hiring full-time delivery drivers.</p><p>Requirements: valid driver\'s license, clean driving record, ability to lift 25 kg. Previous delivery experience is a plus.</p><p>Shifts: Morning (6 A.M.–2 P.M.) or Evening (2 P.M.–10 P.M.). Evening drivers earn an extra $2 per hour.</p>` },
  { type: 'E-mail', title: 'To: QuickShip HR / From: Leo Martins', html: `<p>Hello,</p><p>I'm interested in the delivery driver position. I have a valid license and have worked as a courier for two years. I'm a student and attend classes every morning, so I can only work in the afternoons and evenings.</p><p>Leo Martins</p>` },
  { type: 'E-mail', title: 'To: Leo Martins / From: QuickShip HR', html: `<p>Dear Mr. Martins,</p><p>Thank you for your interest. Your experience makes you a strong candidate. Please come to our warehouse on Friday at 3 P.M. for an interview and a short driving test. Bring your driver\'s license and a copy of your driving record.</p>` }], qs: [
  ['Which shift will Mr. Martins most likely work?', ['Morning', 'Evening', 'Overnight', 'Weekend only'], 1, '오전 수업 → 저녁 근무. 연계.', 'link'],
  ['What advantage will Mr. Martins have on that shift?', ['Higher pay', 'Shorter hours', 'A company car', 'Free meals'], 0, '저녁 +$2. 연계.', 'link'],
  ['What qualification is described as a plus?', ['A university degree', 'Delivery experience', 'A truck license', 'Language skills'], 1, 'delivery experience is a plus.', 'detail'],
  ['What will Mr. Martins do on Friday?', ['Start work', 'Take a driving test', 'Attend a class', 'Sign a contract'], 1, 'interview + driving test.', 'detail'],
  ['What is Mr. Martins asked to bring?', ['A photo', 'His driving record', 'A reference', 'His class schedule'], 1, 'copy of driving record.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Notice', title: 'Grand Theater — Seating Prices', html: `<table><tr><th>Section</th><th>Price</th></tr><tr><td>Orchestra</td><td>$90</td></tr><tr><td>Mezzanine</td><td>$70</td></tr><tr><td>Balcony</td><td>$45</td></tr></table><p>Groups of 10 or more receive 20% off. Students with valid ID: $30 any section (Tuesday and Wednesday performances only).</p>` },
  { type: 'E-mail', title: 'To: Grand Theater Box Office / From: Ms. Ramos', html: `<p>Hello,</p><p>I'm a teacher and would like to bring my drama class of 15 students to a performance of "The Last Lighthouse." We'd prefer to sit in the orchestra section. Which days would give us the lowest price? We are flexible on dates.</p>` },
  { type: 'E-mail', title: 'To: Ms. Ramos / From: Grand Theater Box Office', html: `<p>Dear Ms. Ramos,</p><p>Thank you for your inquiry. For your students, I recommend a Tuesday or Wednesday performance. As for yourself, you would pay the regular price unless you are part of a group of 10 or more adults. The play runs until November 30.</p>` }], qs: [
  ['How much will each student most likely pay?', ['$30', '$45', '$72', '$90'], 0, '화/수 학생 $30 어느 구역이든. 연계.', 'link'],
  ['Why does the box office recommend Tuesday or Wednesday?', ['Student discounts apply.', 'Seats are larger.', 'The play is shorter.', 'Parking is free.'], 0, '학생 할인 요일. 연계.', 'link'],
  ['How much will Ms. Ramos pay for an orchestra seat?', ['$30', '$70', '$72', '$90'], 3, '정가 $90.', 'link'],
  ['Who most likely is Ms. Ramos?', ['A teacher', 'An actor', 'A theater manager', 'A student'], 0, 'I\'m a teacher.', 'detail'],
  ['Until when will the play run?', ['October 30', 'November 15', 'November 30', 'December 31'], 2, 'November 30.', 'detail'] ] },
],
});
window.MOCKS = MOCKS;
