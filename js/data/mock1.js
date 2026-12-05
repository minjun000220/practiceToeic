/* 실전 모의고사 1회 — p2:[질문,[보기3],정답,해설,유형,난이도] · p3/p4:{lv,s:"M: …\nW: …",g?:표,q:[[문제,[보기4],정답,해설]]} · p5:[문장(-------),[보기4],정답,해설,문법id,난이도] · p6:{text "{1}…",qs} · p7:{ps:[지문],qs:[[문제,[보기4],정답,해설,유형]]} */
var MOCKS = window.MOCKS || [];
MOCKS.push({
id: 'm1', title: '실전 모의고사 1회', lv: 2, desc: '기본 실력 점검용 · 중급 난이도 중심 (목표 650~750)',
p2: [
['Where can I find the meeting agenda?', ['It was posted on the intranet.', 'At two o\'clock.', 'Yes, I agree.'], 0, 'Where → 장소(인트라넷).', 'Where', 1],
['When does the store close tonight?', ['At the corner of Main Street.', 'Not until nine.', 'Close the door, please.'], 1, 'When → 시간. 질문의 close를 반복한 오답 주의.', 'When', 1],
['Who\'s organizing the year-end party?', ['In the main ballroom.', 'Ms. Hayes volunteered.', 'It was a great party.'], 1, 'Who → 사람.', 'Who', 1],
['Why is the elevator out of service?', ['It\'s being inspected.', 'On the fifth floor.', 'I\'ll take the stairs, then.'], 0, 'Why → 이유(점검 중). "계단 이용"은 그럴듯하지만 이유가 아님.', 'Why', 2],
['How do I register for the workshop?', ['Just fill out the online form.', 'About thirty people.', 'It was very informative.'], 0, 'How(방법) → 온라인 양식.', 'How', 1],
['Would you like me to print the report for you?', ['Thanks, that would help.', 'The printer is new.', 'He reported it yesterday.'], 0, '제안 → 수락.', '제안·요청', 1],
['Can you cover my shift on Saturday?', ['Sorry, I\'m out of town that weekend.', 'The cover is blue.', 'From nine to five.'], 0, '요청 → 거절 + 이유.', '제안·요청', 2],
['Haven\'t you met our new director yet?', ['No, but I\'ve heard good things.', 'She directed the film.', 'Yes, we\'ll meet at noon.'], 0, '부정 의문문 → No + 부연.', '부정·부가 의문문', 2],
['Should we take the train or drive to the conference?', ['The train would be less stressful.', 'Yes, we should.', 'The conference is in May.'], 0, '선택 의문문 → 하나 선택.', '선택 의문문', 1],
['The copier is jammed again.', ['I\'ll call maintenance.', 'Two copies, please.', 'Strawberry jam.'], 0, '평서문(문제) → 해결책.', '평서문', 1],
['What did the client say about our proposal?', ['She wants a few changes.', 'On Thursday morning.', 'I proposed it.'], 0, 'What → 내용.', 'Which·What', 1],
['How long have you worked in the marketing department?', ['For almost six years.', 'It\'s a long hallway.', 'In the main building.'], 0, 'How long → 기간.', 'How', 1],
['Which hotel are we staying at in Boston?', ['Ken hasn\'t booked it yet.', 'For three nights.', 'Yes, it\'s a nice hotel.'], 0, 'Which → "아직 예약 안 됨" 간접 응답.', 'Which·What', 2],
['You sent the invoice to Mr. Patel, didn\'t you?', ['I\'m doing it right now.', 'He paid in cash.', 'The voice was clear.'], 0, '부가 의문문 → 지금 하는 중(간접 응답). invoice/voice 유사 발음.', '부정·부가 의문문', 2],
['Why don\'t we ask for a bigger budget?', ['That\'s worth a try.', 'Because it was expensive.', 'A budget meeting.'], 0, 'Why don\'t we = 제안 → 동의.', '제안·요청', 2],
['Where should I put these new chairs?', ['Along the back wall.', 'Yes, they\'re comfortable.', 'Please have a seat.'], 0, 'Where → 위치.', 'Where', 1],
['Has the shipment from Canada arrived?', ['It\'s scheduled for tomorrow.', 'I shipped it myself.', 'A Canadian company.'], 0, '도착 여부 → 내일 예정(간접).', '일반 의문문', 1],
['Do you know who has the key to the storage room?', ['Check with the receptionist.', 'It\'s the key factor.', 'In the storage room.'], 0, '간접 의문 → "접수처에 물어봐라".', '일반 의문문', 2],
['I think the presentation went really well.', ['Yes, the audience seemed engaged.', 'It went to the third floor.', 'I\'ll present next.'], 0, '평서문(의견) → 동의.', '평서문', 2],
['When will the new software be installed?', ['The IT team is working on it.', 'It\'s very soft.', 'On every computer.'], 0, 'When → "IT팀이 작업 중" 간접 응답.', 'When', 2],
['Would you mind reviewing my cover letter?', ['Not at all. Send it over.', 'I don\'t mind the weather.', 'A letter from the bank.'], 0, 'Would you mind → Not at all (해 줄게).', '제안·요청', 1],
['Who approved these expense reports?', ['They haven\'t been approved yet.', 'For the trip to Seoul.', 'Yes, it\'s expensive.'], 0, 'Who → 아직 승인 안 됨(간접).', 'Who', 2],
['Isn\'t the parking lot being repaved this week?', ['That\'s been postponed.', 'I paid for parking.', 'No, I parked here.'], 0, '부정 의문문 → 연기됨.', '부정·부가 의문문', 3],
['Let\'s finalize the schedule before lunch.', ['I still need Tom\'s availability.', 'The lunch was delicious.', 'It\'s final.'], 0, '제안 평서문 → 아직 필요한 정보 있음(간접).', '평서문', 3],
['Are the brochures ready for the trade fair?', ['The printer is delivering them at noon.', 'It was a fair price.', 'Yes, I read them.'], 0, '준비 여부 → 정오 배달(간접).', '일반 의문문', 2],
],
p3: [
{ lv: 1, s: `W: Hi, I'd like to return this coffee maker. It stopped working after only two days.
M: I'm sorry about that. Do you have the receipt with you?
W: Yes, here it is. I'd prefer a replacement rather than a refund, if possible.
M: Let me check our stock. We have the same model in the back, so I can exchange it right away.`, q: [
  ['Why is the woman at the store?', ['To buy a gift', 'To return a faulty product', 'To apply for a job', 'To pick up an order'], 1, '고장 난 커피메이커 반품.'],
  ['What does the man ask for?', ['An ID card', 'A receipt', 'A phone number', 'A credit card'], 1, '"Do you have the receipt?"'],
  ['What does the woman want?', ['A replacement item', 'A full refund', 'A discount', 'Store credit'], 0, '"I\'d prefer a replacement."'] ] },
{ lv: 2, s: `M: Linda, have you finished the slides for Thursday's client presentation?
W: Almost. I'm still waiting for the updated sales figures from the finance team.
M: They told me those figures won't be ready until Wednesday afternoon.
W: That's cutting it close. I'll leave space for the numbers and finish everything else today.`, q: [
  ['What are the speakers preparing for?', ['A training session', 'A client presentation', 'A budget review', 'A job interview'], 1, 'Thursday\'s client presentation.'],
  ['What is the woman waiting for?', ['Approval from a manager', 'Updated sales data', 'A new laptop', 'A meeting room booking'], 1, 'updated sales figures.'],
  ['What will the woman do today?', ['Contact the finance team', 'Complete the rest of the slides', 'Postpone the presentation', 'Call the client'], 1, '"finish everything else today"'] ] },
{ lv: 2, s: `W: Thanks for calling Riverside Dental. How can I help you?
M: Hi, this is Carlos Mendes. I have a cleaning appointment tomorrow at ten, but something came up at work.
W: No problem. We have openings on Friday at eleven or next Monday at three.
M: Friday at eleven works. Could you also send me a text reminder the day before?`, q: [
  ['Why is the man calling?', ['To cancel his insurance', 'To change an appointment', 'To ask about prices', 'To complain about a service'], 1, '일정 변경.'],
  ['When will the man most likely visit the office?', ['Tomorrow at 10', 'Friday at 11', 'Monday at 3', 'Monday at 11'], 1, '"Friday at eleven works."'],
  ['What does the man request?', ['A text message reminder', 'A parking pass', 'A copy of his records', 'A different dentist'], 0, '"send me a text reminder"'] ] },
{ lv: 2, s: `M: Excuse me, I'm looking for the conference on renewable energy. Is it in this building?
W: Yes, it's on the third floor, but registration is in the lobby, next to the café.
M: Great. I registered online. Do I still need to stop at the desk?
W: You do. You'll need to pick up your name badge and the conference program there.`, q: [
  ['Where most likely are the speakers?', ['At an airport', 'At a conference venue', 'At a café', 'At a power plant'], 1, '컨퍼런스 장소.'],
  ['Where is the registration desk?', ['On the third floor', 'In the lobby', 'Inside the café', 'In the parking garage'], 1, '"registration is in the lobby"'],
  ['What will the man pick up?', ['A name badge', 'A parking ticket', 'A meal voucher', 'A receipt'], 0, '"pick up your name badge and the program"'] ] },
{ lv: 3, s: `W: Raj, the printer in our department keeps showing an error message.
M: Again? I called the technician last week, and he said a part needed to be replaced.
W: Well, we've got forty reports to print for tomorrow's board meeting.
M: Hmm, the marketing department just got a new printer.
W: Good idea. I'll ask Ms. Kwon if we can use it this afternoon.`, q: [
  ['What problem are the speakers discussing?', ['A printer is malfunctioning.', 'A meeting was canceled.', 'Some reports contain errors.', 'A technician is late.'], 0, '프린터 오류.'],
  ['What does the man imply when he says, "the marketing department just got a new printer"?', ['They should buy the same model.', 'They could use another department\'s printer.', 'Marketing caused the problem.', 'The technician works in marketing.'], 1, '다른 부서 프린터를 쓰자는 의도.'],
  ['What will the woman do next?', ['Call a technician', 'Speak with Ms. Kwon', 'Cancel the board meeting', 'Order a replacement part'], 1, '"I\'ll ask Ms. Kwon"'] ] },
{ lv: 2, s: `M: Welcome to Harbor View Restaurant. Do you have a reservation?
W: Yes, under the name Sato, for four people at seven.
M: I see it. Your table by the window is being prepared. It should be ready in about five minutes.
W: That's fine. Could we see the wine list while we wait?
M: Of course. You can have a seat at the bar, and I'll bring it right over.`, q: [
  ['Who most likely is the man?', ['A chef', 'A restaurant host', 'A hotel clerk', 'A delivery driver'], 1, '예약 확인하는 식당 직원.'],
  ['How many people are in the woman\'s party?', ['Two', 'Three', 'Four', 'Seven'], 2, '"for four people"'],
  ['What does the woman ask to see?', ['A dessert menu', 'A wine list', 'The bill', 'The specials board'], 1, '"see the wine list"'] ] },
{ lv: 2, s: `W: Hi, Peter. Did you hear that the company is offering a free language course this fall?
M: No, I didn't. Which languages?
W: Spanish and Mandarin. Classes are twice a week after work, starting in September.
M: I'd love to take Mandarin. We work with a lot of suppliers in China.
W: Then you should sign up soon. Only fifteen spots are available for each language.`, q: [
  ['What are the speakers mainly discussing?', ['A business trip', 'A language course', 'A new supplier', 'A job opening'], 1, '무료 어학 강좌.'],
  ['Why is the man interested in Mandarin?', ['He plans to move abroad.', 'He works with suppliers in China.', 'His manager requires it.', 'He studied it before.'], 1, '"We work with a lot of suppliers in China."'],
  ['Why does the woman suggest signing up soon?', ['The price will increase.', 'Space is limited.', 'The deadline is today.', 'The class starts next week.'], 1, '"Only fifteen spots"'] ] },
{ lv: 3, s: `M: Ms. Rivera, thanks for meeting with me. I wanted to talk about the delivery delays we've had this month.
W: Yes, our trucks have been held up by the road construction on Highway 9.
M: Our customers are starting to complain. Is there anything you can do?
W: We could start using the coastal route. It's longer, but there's no construction.
M: Even if it costs a little more, that would be worth it.`, q: [
  ['Why are deliveries delayed?', ['A truck broke down.', 'There is road construction.', 'Staff are on strike.', 'Bad weather closed the roads.'], 1, 'Highway 9 공사.'],
  ['What does the woman suggest?', ['Hiring more drivers', 'Taking a different route', 'Delivering at night', 'Using a new supplier'], 1, '"start using the coastal route"'],
  ['What does the man indicate?', ['He is willing to pay extra.', 'He will cancel the contract.', 'He will speak to customers.', 'He prefers the current route.'], 0, '"Even if it costs a little more, that would be worth it."'] ] },
{ lv: 2, s: `W: Hello, I'm calling about the apartment for rent on Pine Street.
M: Yes, the one-bedroom unit. It's still available.
W: Does the rent include parking? I have a car.
M: Parking is an extra fifty dollars a month, but there's a space right behind the building.
W: That's reasonable. When could I come and see it?
M: I'm showing it to someone at four today. You could come at the same time.`, q: [
  ['What is the woman asking about?', ['A parking ticket', 'An apartment', 'A used car', 'A job'], 1, '임대 아파트.'],
  ['What does the man say about parking?', ['It is free.', 'It costs extra.', 'It is not available.', 'It is on the street.'], 1, '"an extra fifty dollars"'],
  ['What does the man suggest?', ['Coming at four o\'clock', 'Sending an application', 'Calling back tomorrow', 'Looking at another unit'], 0, '"You could come at the same time (four)."'] ] },
{ lv: 3, s: `M: Hi Grace, Jun. Thanks for joining. We need to choose a caterer for the shareholders' meeting.
W: I got quotes from three companies. Bella Foods is the cheapest, but they can't do vegetarian meals.
M2: What about Green Table? I used them last year, and everyone loved the food.
W: They're a bit more expensive, but they have plenty of vegetarian options.
M: Let's go with Green Table, then. Jun, could you call them to confirm the date?
M2: Sure, I'll do it this afternoon.`, q: [
  ['What are the speakers planning?', ['A shareholders\' meeting', 'A product launch', 'A retirement party', 'A cooking class'], 0, 'shareholders\' meeting 케이터링.'],
  ['What is the problem with Bella Foods?', ['It is too expensive.', 'It does not offer vegetarian meals.', 'It is fully booked.', 'It is too far away.'], 1, '"can\'t do vegetarian meals"'],
  ['What will Jun do this afternoon?', ['Visit a restaurant', 'Contact a caterer', 'Send invitations', 'Prepare a budget'], 1, 'Green Table에 전화해 확인.'] ] },
{ lv: 3, g: `<table><tr><th>Room</th><th>Capacity</th><th>Projector</th></tr><tr><td>Room A</td><td>10</td><td>No</td></tr><tr><td>Room B</td><td>20</td><td>Yes</td></tr><tr><td>Room C</td><td>40</td><td>Yes</td></tr><tr><td>Room D</td><td>60</td><td>No</td></tr></table>`, s: `W: Daniel, I need to book a room for the training session next Tuesday.
M: How many people are attending?
W: About thirty-five, and we'll definitely need a projector for the videos.
M: Then there's only one option. I'll reserve it for you right now.`, q: [
  ['What event is the woman planning?', ['A training session', 'A job interview', 'A board meeting', 'A product demonstration'], 0, 'training session.'],
  ['Look at the graphic. Which room will the man reserve?', ['Room A', 'Room B', 'Room C', 'Room D'], 2, '35명 + 프로젝터 → Room C(40명, 프로젝터 있음).'],
  ['When will the event take place?', ['This afternoon', 'Next Monday', 'Next Tuesday', 'Next Friday'], 2, '"next Tuesday"'] ] },
{ lv: 2, s: `M: Excuse me, does this bus go to the National Museum?
W: It does, but it takes almost an hour because it stops everywhere.
M: Oh, I have a tour booked there at two.
W: Then you'd better take the subway. The Green Line will get you there in fifteen minutes. The station is just around the corner.`, q: [
  ['Where does the man want to go?', ['To the airport', 'To a museum', 'To a subway station', 'To a hotel'], 1, 'National Museum.'],
  ['What is the problem with the bus?', ['It is too crowded.', 'It is slow.', 'It is not running today.', 'It is expensive.'], 1, '"takes almost an hour"'],
  ['What does the woman recommend?', ['Taking a taxi', 'Walking', 'Taking the subway', 'Rescheduling the tour'], 2, 'Green Line subway.'] ] },
{ lv: 3, s: `W: Mr. Lin, I've reviewed your proposal for the new mobile app. The design looks great.
M: Thank you. Do you think we can start development next month?
W: I'd like to, but we'll need approval from the finance director first. The budget is higher than we planned.
M: I understand. Should I prepare a cost breakdown for her?
W: Yes, please. If you send it by Friday, I'll bring it to our meeting on Monday.`, q: [
  ['What is the man\'s proposal about?', ['A marketing campaign', 'A mobile application', 'An office renovation', 'A hiring plan'], 1, 'new mobile app.'],
  ['What is the woman concerned about?', ['The design', 'The cost', 'The schedule', 'The staff'], 1, '"budget is higher than we planned"'],
  ['What will the man send by Friday?', ['A revised design', 'A cost breakdown', 'A contract', 'A project timeline'], 1, '"prepare a cost breakdown"'] ] },
],
p4: [
{ lv: 1, t: '안내 방송', s: `Attention, shoppers. Today only, all winter coats and jackets are thirty percent off. You'll find them in the clothing department on the second floor. Also, don't forget that our store will be closing early today, at six P.M., because of the holiday. We will reopen tomorrow at our regular time of nine A.M. Thank you for shopping at Brightway.`, q: [
  ['Where is the announcement being made?', ['At a store', 'At an airport', 'At a library', 'At a hotel'], 0, 'shoppers → 매장.'],
  ['What is on sale?', ['Shoes', 'Winter clothing', 'Electronics', 'Furniture'], 1, 'winter coats and jackets.'],
  ['Why will the store close early?', ['For repairs', 'For a holiday', 'For inventory', 'For a staff meeting'], 1, '"because of the holiday"'] ] },
{ lv: 2, t: '전화 메시지', s: `Hello, this is Nadia from Swift Car Rentals, calling for Mr. Thomas Grant. You reserved a compact car for this Friday, but unfortunately, all of our compact cars have been booked. However, we can offer you a mid-size car at the same price. If that's acceptable, you don't need to do anything. If you'd prefer to cancel, please call us back at 555-0128 by Thursday afternoon.`, q: [
  ['Why is the speaker calling?', ['To confirm a payment', 'To report a problem with a reservation', 'To advertise a new service', 'To request a review'], 1, '예약 차량이 없음.'],
  ['What does the speaker offer?', ['A discount', 'A larger car at no extra cost', 'A free GPS', 'A later pickup time'], 1, 'mid-size car at the same price.'],
  ['What should the listener do to cancel?', ['Visit the office', 'Send an e-mail', 'Call by Thursday afternoon', 'Reply to a text'], 2, '"call us back ... by Thursday afternoon"'] ] },
{ lv: 2, t: '회의 발언', s: `Good morning, everyone. As you know, we've been testing a new scheduling system in the warehouse for the past month. The results have been very positive. Shipping errors dropped by twenty percent, and staff spent less time on paperwork. Because of this, we'll start using the system in all three of our warehouses next month. Training sessions will be held next week, and every employee is required to attend one. Please sign up with your supervisor by Friday.`, q: [
  ['What is the speaker mainly discussing?', ['A new scheduling system', 'A warehouse relocation', 'A hiring plan', 'A safety inspection'], 0, '새 스케줄링 시스템.'],
  ['What result does the speaker mention?', ['Sales increased.', 'Shipping errors decreased.', 'Costs doubled.', 'More staff were hired.'], 1, '"Shipping errors dropped by twenty percent"'],
  ['What are listeners asked to do?', ['Submit a report', 'Sign up for training', 'Test the system', 'Contact customers'], 1, '"sign up with your supervisor by Friday"'] ] },
{ lv: 2, t: '라디오 방송', s: `You're listening to WKRP Morning News. Drivers heading downtown should expect delays this morning. A water main broke overnight on Fifth Avenue, and two lanes are closed while crews make repairs. City officials say the work should be finished by noon. Until then, drivers are advised to use Lincoln Boulevard instead. In other news, the annual Riverside Food Festival begins this Saturday at Central Park.`, q: [
  ['What caused the delays?', ['A traffic accident', 'A broken water pipe', 'A parade', 'Bad weather'], 1, 'water main broke.'],
  ['When is the work expected to finish?', ['By 9 A.M.', 'By noon', 'By this evening', 'By Saturday'], 1, '"finished by noon"'],
  ['What will begin on Saturday?', ['A road project', 'A food festival', 'A concert', 'A marathon'], 1, 'Riverside Food Festival.'] ] },
{ lv: 3, t: '견학 안내', s: `Welcome to the Kessler Chocolate Factory. I'm Mia, and I'll be guiding you today. We'll begin in the history room, where you'll see how our company started in a small kitchen more than eighty years ago. Then we'll walk through the production area. For safety reasons, you'll need to wear the hairnets I'm handing out now. And yes, I know what you're all waiting for — the tour ends in our tasting room.`, q: [
  ['Who most likely are the listeners?', ['Factory workers', 'Tour participants', 'Chefs', 'Investors'], 1, '견학 참가자.'],
  ['What are listeners asked to wear?', ['Gloves', 'Hairnets', 'Safety glasses', 'Name tags'], 1, 'hairnets.'],
  ['Why does the speaker say, "I know what you\'re all waiting for"?', ['To introduce a tasting at the end', 'To apologize for a delay', 'To answer a question', 'To announce a discount'], 0, '시식실로 끝난다는 것을 예고.'] ] },
{ lv: 2, t: '광고', s: `Is your home office too small or too cluttered? Let Space Smart help. Our professional designers will visit your home, measure your space, and create a custom storage plan that fits your budget. All of our shelves and cabinets are made from recycled wood. Call us this month to receive a free consultation and fifteen percent off your first order.`, q: [
  ['What does Space Smart provide?', ['Cleaning services', 'Home office storage solutions', 'Moving services', 'Computer repairs'], 1, '맞춤형 수납 설계.'],
  ['What is mentioned about the products?', ['They are imported.', 'They are made from recycled materials.', 'They come in five colors.', 'They are easy to assemble.'], 1, 'recycled wood.'],
  ['What is offered this month?', ['Free delivery', 'A free consultation and a discount', 'An extended warranty', 'A gift card'], 1, 'free consultation + 15% off.'] ] },
{ lv: 3, t: '사내 공지', s: `Hi, team. This is a quick update about the office move. The movers will arrive on Friday at four, so please have all your belongings packed by then. Boxes and labels are available in the supply room. Label each box with your name and new desk number. One more thing — the IT department will disconnect all computers on Friday morning. So if you have files you need over the weekend, save them to the cloud before then.`, q: [
  ['What is the speaker mainly talking about?', ['An office relocation', 'A new computer system', 'A weekend event', 'A cleaning schedule'], 0, '사무실 이전.'],
  ['What should listeners write on the boxes?', ['Their phone number', 'Their name and new desk number', 'The contents', 'Their department'], 1, 'name and new desk number.'],
  ['Why should listeners save files to the cloud?', ['Computers will be disconnected.', 'The network is slow.', 'Their manager requested it.', 'New laptops will be issued.'], 0, 'IT가 금요일 오전 컴퓨터 분리.'] ] },
{ lv: 2, t: '연설', s: `Thank you all for coming to tonight's awards dinner. It's my pleasure to present this year's Employee of the Year award to Sarah Kim from customer service. Sarah has received more positive customer reviews than anyone else in the company's history. She also trained six new team members this year. Sarah, please come up to the stage to receive your award.`, q: [
  ['What is the purpose of the speech?', ['To introduce a new manager', 'To present an award', 'To announce a retirement', 'To welcome new employees'], 1, 'Employee of the Year 시상.'],
  ['What department does Sarah Kim work in?', ['Sales', 'Human Resources', 'Customer service', 'Accounting'], 2, 'customer service.'],
  ['What did Sarah do this year?', ['She opened a new branch.', 'She trained new staff.', 'She designed a product.', 'She won a sales contest.'], 1, '"trained six new team members"'] ] },
{ lv: 3, t: '전화 메시지', s: `Hi, Ms. Ortega. It's Kevin from Lakeside Print Shop. I'm calling about the posters you ordered for your gallery opening. We printed a test copy this morning, and the colors look a bit darker than in the file you sent. Before we print all two hundred, I'd like you to take a look. We're open until seven tonight. If you can't make it, I can e-mail you a photo, but it won't show the colors as accurately.`, q: [
  ['What did the listener order?', ['Business cards', 'Posters', 'Brochures', 'Invitations'], 1, 'posters.'],
  ['What problem does the speaker mention?', ['The order is late.', 'The colors are darker than expected.', 'The price has increased.', 'The file was damaged.'], 1, 'colors look darker.'],
  ['What does the speaker imply about the photo?', ['It is the best option.', 'It may not be reliable for checking colors.', 'It will be sent tonight.', 'It costs extra.'], 1, '"won\'t show the colors as accurately"'] ] },
{ lv: 2, t: '워크숍 안내', s: `Welcome to today's workshop on effective time management. Before we start, please make sure you have a copy of the workbook. You'll find it on the table by the door. We'll begin with a short video, and then you'll work in small groups. We'll take a fifteen-minute break at ten thirty, and coffee will be served in the hallway. At the end of the day, please fill out the feedback form so we can improve future workshops.`, q: [
  ['What is the topic of the workshop?', ['Public speaking', 'Time management', 'Customer service', 'Leadership'], 1, 'time management.'],
  ['Where can listeners get a workbook?', ['From the speaker', 'On a table by the door', 'Online', 'At the front desk'], 1, '"on the table by the door"'],
  ['What will happen at 10:30?', ['A video will be shown.', 'A break will begin.', 'Groups will present.', 'Lunch will be served.'], 1, '15분 휴식.'] ] },
],
p5: [
['Ms. Chen will ------- the new employees during their first week.', ['supervise', 'supervisor', 'supervision', 'supervisory'], 0, 'will + 동사원형.', 'pos', 1],
['The seminar was so ------- that many participants asked for a second session.', ['inform', 'informative', 'information', 'informatively'], 1, 'be 보어 + so ~ that → 형용사.', 'pos', 1],
['All employees must wear their ID badges ------- they are in the building.', ['during', 'while', 'among', 'despite'], 1, '뒤에 절 → 접속사 while.', 'conj', 1],
['The quarterly report ------- by the accounting team last week.', ['prepared', 'was prepared', 'has prepared', 'is preparing'], 1, '목적어 없음 + last week → 과거 수동.', 'voice', 1],
['Mr. Okafor has worked for the company ------- more than fifteen years.', ['since', 'for', 'during', 'by'], 1, 'for + 기간(숫자).', 'prep', 1],
['Please submit your application ------- the end of the month.', ['until', 'by', 'within', 'since'], 1, '제출 기한 → by.', 'prep', 1],
['The new printer is ------- faster than the old one.', ['very', 'much', 'more', 'most'], 1, '비교급 강조 much.', 'compare', 1],
['Customers ------- purchase three items will receive a free gift.', ['who', 'which', 'whose', 'whom'], 0, '사람 선행사 + 동사 → who.', 'relative', 1],
['The restaurant offers a wide ------- of vegetarian dishes.', ['selection', 'selective', 'select', 'selected'], 0, 'a wide selection of: 다양한 선택.', 'vocab', 1],
['Due to the heavy snow, the flight was ------- until the next morning.', ['delayed', 'extended', 'prevented', 'removed'], 0, '항공편이 "지연되었다".', 'vocab', 1],
['Neither the manager nor the assistants ------- aware of the change.', ['was', 'were', 'is', 'has been'], 1, 'neither A nor B → B(assistants)에 수 일치.', 'coord', 2],
['The company plans to ------- its operations to South America next year.', ['expand', 'extend', 'expend', 'expose'], 0, 'expand operations: 사업을 확장하다.', 'vocab', 2],
['Visitors are asked to ------- from using flash photography in the gallery.', ['refrain', 'prevent', 'prohibit', 'avoid'], 0, 'refrain from -ing: ~을 삼가다.', 'vocab', 2],
['The marketing director asked that the report ------- by Friday.', ['complete', 'be completed', 'completes', 'will complete'], 1, 'ask that + (should) 동사원형, 수동 → be completed.', 'agree', 2],
['------- the budget cuts, the project was completed on schedule.', ['Although', 'Despite', 'Because', 'Even'], 1, '명사구 앞 → Despite.', 'conj', 2],
['Applicants should have experience ------- with large databases.', ['work', 'working', 'worked', 'to working'], 1, 'experience (in) -ing: ~한 경험.', 'verbal', 2],
['The board was impressed by the ------- growth in online sales.', ['remark', 'remarkable', 'remarkably', 'remarking'], 1, '명사 growth 수식 → 형용사.', 'pos', 2],
['Sales of the product have increased ------- since the price was reduced.', ['steady', 'steadily', 'steadiness', 'steadier'], 1, '동사 increased 수식 → 부사.', 'pos', 2],
['Each of the candidates ------- interviewed by two members of the hiring committee.', ['was', 'were', 'have been', 'are'], 0, 'Each of + 복수명사 → 단수동사.', 'det', 2],
['The hotel is ------- located near the convention center and the train station.', ['convenient', 'conveniently', 'convenience', 'conveniences'], 1, 'be + 부사 + p.p.', 'adverb', 2],
['Our team will ------- the proposal carefully before making a decision.', ['evaluate', 'evaluation', 'evaluative', 'evaluator'], 0, 'will + 동사원형.', 'pos', 1],
['If the shipment had arrived on time, we ------- the order last week.', ['complete', 'would complete', 'would have completed', 'had completed'], 2, '가정법 과거완료.', 'subjunctive', 3],
['The new safety regulations will take ------- on July 1.', ['effect', 'affect', 'effective', 'effectively'], 0, 'take effect: 시행되다.', 'vocab', 2],
['Ms. Park, ------- has led the design team for six years, will retire in May.', ['who', 'that', 'whom', 'which'], 0, '콤마 뒤 사람 주격 → who (that 불가).', 'relative', 2],
['------- all the candidates, Mr. Silva had the most international experience.', ['Between', 'Among', 'Within', 'Along'], 1, '셋 이상 중에서 → Among.', 'prep', 2],
['The CEO\'s speech was ------- received by the shareholders.', ['favor', 'favorable', 'favorably', 'favorite'], 2, 'was + 부사 + p.p.', 'pos', 2],
['Only after the contract was signed ------- the project officially begin.', ['did', 'does', 'was', 'had'], 0, 'Only after ~ 문두 → 도치 did + 주어 + 동사원형.', 'subjunctive', 3],
['The factory has been operating at full ------- for the past three months.', ['capacity', 'ability', 'quantity', 'volume'], 0, 'at full capacity: 최대 가동으로.', 'vocab', 2],
['The training materials will be sent to participants ------- in advance.', ['good', 'well', 'better', 'best'], 1, 'well in advance: 훨씬 미리.', 'adverb', 3],
['The survey results ------- that most customers prefer online payment.', ['indicate', 'indicates', 'indicating', 'to indicate'], 0, '주어 results(복수) → indicate.', 'agree', 1],
],
p6: [
{ lv: 2, type: 'E-mail', title: 'To: All Staff / Subject: Parking Lot Repairs', text: `<p>Dear Employees,</p>
<p>The east parking lot will be closed for repairs from Monday, June 3, to Friday, June 7. During this period, employees may park in the west lot or in the public garage on Elm Street. The company will {1} parking fees at the garage. Simply keep your receipts and submit them to the finance office.</p>
<p>{2}. We expect the west lot to fill up quickly, so please arrive early or consider using public transportation. The company shuttle from Central Station will run every fifteen minutes {3} the repairs.</p>
<p>Thank you for your {4}.</p>`, qs: [
  [['reimburse', 'refund', 'charge', 'require'], 0, '주차비를 "환급해 주다" → reimburse.', '어휘'],
  [['The repairs were approved by the board last year', 'Spaces in the west lot are limited', 'The garage is closed on weekends', 'New parking permits will be issued'], 1, '뒤 문장 "서쪽 주차장이 빨리 찰 것" 앞에 공간 제한 언급이 자연스럽다.', '문장 삽입'],
  [['while', 'during', 'when', 'as'], 1, '명사 앞 → during.', '문법'],
  [['understand', 'understanding', 'understood', 'understandable'], 1, '소유격 your 뒤 → 명사 understanding.', '문법'] ] },
{ lv: 2, type: 'Advertisement', title: 'Summit Language Academy', text: `<p>Want to improve your business English? Summit Language Academy offers small classes {1} by experienced native-speaking instructors. Our courses focus on practical skills such as writing e-mails, giving presentations, and leading meetings.</p>
<p>Classes are held in the evenings and on weekends, so they fit {2} into a busy schedule. {3}. New students who enroll before March 1 will receive a free textbook.</p>
<p>{4} more about our programs, visit www.summitlang.com or call 555-0199.</p>`, qs: [
  [['teach', 'taught', 'teaching', 'teaches'], 1, '수업이 강사에 의해 "가르쳐지는" → 과거분사.', '문법'],
  [['easy', 'easily', 'ease', 'easier'], 1, '동사 fit 수식 → 부사.', '문법'],
  [['Online classes are also available for students who travel frequently', 'Our building was constructed in 1985', 'Instructors must pass a language test', 'Parking is not available'], 0, '바쁜 일정에 맞춘다는 맥락 → 온라인 수업도 가능.', '문장 삽입'],
  [['Learn', 'To learn', 'Learning', 'Learned'], 1, '목적 "~하기 위해" → To learn.', '문법'] ] },
{ lv: 2, type: 'Letter', title: 'Dear Ms. Tanaka,', text: `<p>Thank you for choosing Oakwood Hotel for your company's annual conference. We are pleased to confirm your reservation of the Grand Ballroom for October 14.</p>
<p>As requested, the room will be set up for 150 guests, and a projector and microphone will be provided. Lunch will be served at 12:30 P.M. {1}, please let us know the final number of guests by October 7.</p>
<p>A deposit of 30 percent is required to {2} your booking. {3}. If you have any questions, do not hesitate to contact me directly.</p>
<p>We look forward to {4} you.</p>`, qs: [
  [['However', 'For example', 'In addition', 'Instead'], 2, '앞 안내에 추가 요청 → In addition.', '접속부사'],
  [['secure', 'secures', 'securing', 'secured'], 0, 'to + 동사원형.', '문법'],
  [['The remaining balance is due on the day of the event', 'Our hotel opened in 2001', 'The ballroom has been renovated twice', 'Breakfast is not included'], 0, '보증금 언급 뒤 잔금 안내가 자연스럽다.', '문장 삽입'],
  [['host', 'hosting', 'hosted', 'be hosting'], 1, 'look forward to + -ing.', '문법'] ] },
{ lv: 3, type: 'Article', title: 'City Library Launches Digital Service', text: `<p>The Fairview Public Library has introduced a new service that allows members to borrow e-books and audiobooks from home. The service, {1} is free for all library members, can be accessed through the library's website or mobile app.</p>
<p>"Many of our members have busy schedules and cannot always visit in person," said head librarian Joan Miller. "This service makes our collection more {2}."</p>
<p>Since its launch two weeks ago, more than 3,000 titles {3}. {4}.</p>`, qs: [
  [['that', 'which', 'what', 'who'], 1, '콤마 뒤 사물 선행사 → which.', '문법'],
  [['access', 'accessible', 'accessibly', 'accessing'], 1, 'make + 목적어 + 형용사.', '문법'],
  [['have been borrowed', 'borrowed', 'are borrowing', 'will borrow'], 0, 'since → 현재완료, 책은 "빌려진" → 수동.', '문법'],
  [['The library plans to add more titles next month', 'Ms. Miller has worked there for ten years', 'Late fees will increase', 'The building closes at 8 P.M.'], 0, '인기 소식 뒤 향후 확장 계획이 자연스러운 마무리.', '문장 삽입'] ] },
],
p7: [
{ lv: 1, ps: [{ type: 'Notice', title: 'Notice to Gym Members', html: `<p>Please be informed that the swimming pool at Fitwell Gym will be closed from August 5 to August 9 for cleaning and maintenance. All other facilities, including the weight room and fitness studios, will remain open as usual. We apologize for the inconvenience. Members who have booked swimming lessons during this period will be contacted to reschedule.</p>` }], qs: [
  ['What is the purpose of the notice?', ['To announce a temporary closure', 'To introduce a new class', 'To increase membership fees', 'To hire a swim instructor'], 0, '수영장 일시 폐쇄.', 'purpose'],
  ['What will happen to members with swimming lessons?', ['They will get a refund.', 'They will be contacted.', 'They can use the weight room free.', 'Their lessons will be canceled permanently.'], 1, '"will be contacted to reschedule"', 'detail'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html: `<p class="chat-line"><b>Emma Ross [9:12 A.M.]</b> Hi Ben, I'm stuck in traffic. I might be 15 minutes late for the client meeting.</p>
<p class="chat-line"><b>Ben Clarke [9:13 A.M.]</b> No worries. They just called to say they're running late, too.</p>
<p class="chat-line"><b>Emma Ross [9:14 A.M.]</b> What a relief! Could you set up the projector in the meantime?</p>
<p class="chat-line"><b>Ben Clarke [9:15 A.M.]</b> Already done.</p>` }], qs: [
  ['At 9:14 A.M., what does Ms. Ross mean when she writes, "What a relief"?', ['She is glad the clients will also be late.', 'She has found a parking space.', 'She finished her slides.', 'She is happy the meeting is canceled.'], 0, '고객도 늦는다는 말에 안도.', 'intent'],
  ['What does Mr. Clarke indicate?', ['He has prepared the equipment.', 'He will call the clients.', 'He is also stuck in traffic.', 'He forgot the projector.'], 0, '"Already done." → 프로젝터 설치 완료.', 'detail'],
  ['Why might the meeting start later than planned?', ['Both Ms. Ross and the clients are delayed.', 'The projector is broken.', 'The room is unavailable.', 'Mr. Clarke is sick.'], 0, '두 쪽 모두 늦음.', 'infer'] ] },
{ lv: 2, ps: [{ type: 'Advertisement', title: 'Greenleaf Office Cleaning', html: `<p>Keep your workplace spotless with Greenleaf! We offer daily, weekly, and monthly cleaning plans for offices of all sizes. All our cleaning products are environmentally friendly and safe for people with allergies. Our staff are fully insured and background-checked. Call 555-0177 for a free estimate. New customers receive 20% off their first month.</p>` }], qs: [
  ['What is mentioned about Greenleaf\'s products?', ['They are imported.', 'They are eco-friendly.', 'They are sold in stores.', 'They are fragrance-free.'], 1, 'environmentally friendly.', 'detail'],
  ['What is offered to new customers?', ['A free cleaning', 'A discount', 'A gift card', 'A longer contract'], 1, '20% off first month.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'E-mail', title: 'Subject: Order #58210', html: `<p>Dear Mr. Novak,</p><p>Thank you for your order of 12 ergonomic keyboards. Unfortunately, the model you selected is temporarily out of stock. We expect new stock to arrive on May 20. Alternatively, we can send a similar model, the KX-400, which is $5 cheaper per unit, immediately. Please reply to let us know which option you prefer.</p><p>Best regards,<br>Ana Lopes, Customer Service</p>` }], qs: [
  ['Why did Ms. Lopes write the e-mail?', ['To confirm a delivery date', 'To explain a stock problem', 'To request payment', 'To advertise a sale'], 1, '품절 안내.', 'purpose'],
  ['What is indicated about the KX-400?', ['It is more expensive.', 'It is available now.', 'It will arrive on May 20.', 'It has been discontinued.'], 1, '"immediately" 발송 가능.', 'notTrue'] ] },
{ lv: 2, ps: [{ type: 'Memo', title: 'To: Sales Staff / From: Rachel Diaz / Re: Quarterly Results', html: `<p>I'm happy to report that our team exceeded its sales target for the first quarter by 12 percent. — [1] — Much of this success came from our new online ordering platform, which accounted for nearly half of all sales. — [2] — To celebrate, we will hold a team lunch on Friday at Bella Italia. — [3] — Please let my assistant know by Wednesday if you have any dietary restrictions. — [4] —</p>` }], qs: [
  ['What contributed to the team\'s success?', ['A new online platform', 'A price reduction', 'New staff', 'A TV advertisement'], 0, 'new online ordering platform.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The company will cover the cost."', ['[1]', '[2]', '[3]', '[4]'], 2, '점심 행사 안내 바로 뒤에 비용 부담 안내 → [3].', 'insert'],
  ['What are staff asked to do by Wednesday?', ['Submit sales reports', 'Inform the assistant of dietary needs', 'Make a reservation', 'Choose a restaurant'], 1, 'dietary restrictions 알리기.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Article', title: 'Local Startup Wins Award', html: `<p>Bright Path, a software company founded just three years ago by two university friends, has won the Regional Innovation Award. The company's app helps small farms track crop growth and predict harvest times using weather data. More than 2,000 farms in the region now use the app. The company plans to use the $50,000 prize to hire additional engineers and expand into neighboring countries.</p>` }], qs: [
  ['What does Bright Path\'s app do?', ['It sells farm equipment.', 'It helps farms track crops.', 'It forecasts stock prices.', 'It teaches cooking.'], 1, 'track crop growth.', 'detail'],
  ['What is NOT mentioned about Bright Path?', ['It was founded by friends.', 'It has over 2,000 users.', 'It plans to expand abroad.', 'It has offices in five countries.'], 3, '사무실 5개국 언급 없음.', 'notTrue'],
  ['What will the prize money be used for?', ['Buying land', 'Hiring staff', 'Marketing', 'Paying debt'], 1, 'hire additional engineers.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Web Page', title: 'Harborside Museum — Visitor Information', html: `<p><b>Hours:</b> Tuesday–Sunday, 10 A.M.–6 P.M. (Thursdays until 9 P.M.). Closed Mondays.</p><p><b>Admission:</b> Adults $15, Students $8, Children under 12 free.</p><p><b>Guided tours</b> depart from the main lobby every hour on the hour. Audio guides are available in six languages for $3.</p><p>Photography without flash is permitted in all permanent galleries.</p>` }], qs: [
  ['When can visitors stay latest?', ['Tuesday', 'Thursday', 'Saturday', 'Monday'], 1, 'Thursdays until 9 P.M.', 'detail'],
  ['How much does a student pay for admission?', ['$3', '$8', '$12', '$15'], 1, 'Students $8.', 'detail'],
  ['What is suggested about photography?', ['It is banned everywhere.', 'Flash photography is not allowed.', 'It costs extra.', 'It is allowed only on tours.'], 1, '"without flash is permitted" → 플래시는 금지.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Letter', title: 'Dear Valued Customer,', html: `<p>Starting September 1, Clearwave Internet will introduce new service plans. Our Basic plan will increase from $40 to $45 per month, while the Premium plan will remain at $70 but will now include unlimited data and a free router upgrade.</p><p>Customers who wish to switch plans can do so online at no charge before August 31. After that date, a $10 change fee will apply.</p><p>We appreciate your continued business.</p><p>Clearwave Customer Care</p>` }], qs: [
  ['What is the purpose of the letter?', ['To announce changes to service plans', 'To apologize for an outage', 'To welcome a new customer', 'To request a payment'], 0, '요금제 변경 안내.', 'purpose'],
  ['What is true about the Premium plan?', ['Its price will increase.', 'It will include extra benefits.', 'It will be discontinued.', 'It requires a new contract.'], 1, 'unlimited data + free router upgrade.', 'notTrue'],
  ['The word "apply" in paragraph 2, line 2, is closest in meaning to', ['request', 'be charged', 'register', 'attach'], 1, '수수료가 "적용되다(부과되다)".', 'vocab'] ] },
{ lv: 2, ps: [{ type: 'Online Chat Discussion', title: '', html: `<p class="chat-line"><b>Hannah Lee [3:02 P.M.]</b> The caterer just called. They can't deliver until 6:30 instead of 6.</p>
<p class="chat-line"><b>Marco Ruiz [3:03 P.M.]</b> The reception starts at 6. Guests will be hungry.</p>
<p class="chat-line"><b>Sofia Park [3:04 P.M.]</b> We have snacks left over from this morning's meeting. We could put those out first.</p>
<p class="chat-line"><b>Hannah Lee [3:05 P.M.]</b> Good thinking. Marco, can you also move the welcome speech to 6:15?</p>
<p class="chat-line"><b>Marco Ruiz [3:06 P.M.]</b> I'll let the director know.</p>` }], qs: [
  ['What problem are the writers discussing?', ['A late food delivery', 'A canceled speech', 'A lack of chairs', 'A wrong address'], 0, '케이터링 배달 지연.', 'detail'],
  ['At 3:05 P.M., what does Ms. Lee mean when she writes, "Good thinking"?', ['She agrees with Ms. Park\'s suggestion.', 'She wants to cancel the reception.', 'She will call the caterer.', 'She thinks the guests will arrive late.'], 0, '남은 간식 제공 제안에 동의.', 'intent'],
  ['What will Mr. Ruiz most likely do next?', ['Contact the director', 'Buy more snacks', 'Call the caterer', 'Give a speech'], 0, '"I\'ll let the director know."', 'infer'],
  ['When will the welcome speech begin?', ['6:00', '6:15', '6:30', '7:00'], 1, '6:15로 이동.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Rail Line Expansion Approved', html: `<p>The city council voted on Tuesday to approve the long-awaited extension of the Blue Line, which will connect downtown to the rapidly growing northern suburbs. — [1] — Construction is expected to begin next spring and take about four years.</p><p>The $1.2 billion project will add six new stations. — [2] — Officials estimate that the extension will remove 15,000 cars from local roads each day. — [3] —</p><p>Some residents, however, have raised concerns about noise during construction. — [4] — The council promised to limit work hours near residential areas.</p>` }], qs: [
  ['What is the article mainly about?', ['A new highway', 'A rail line extension', 'A council election', 'A real estate boom'], 1, 'Blue Line 연장.', 'purpose'],
  ['How long will construction take?', ['About one year', 'About two years', 'About four years', 'About six years'], 2, '"about four years"', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Two of them will include large parking garages for commuters."', ['[1]', '[2]', '[3]', '[4]'], 1, '"Two of them" = six new stations → [2].', 'insert'],
  ['The word "raised" in paragraph 3, line 1, is closest in meaning to', ['lifted', 'expressed', 'increased', 'grown'], 1, 'concerns를 "제기하다" → expressed.', 'vocab'] ] },
{ lv: 3, ps: [
  { type: 'E-mail', title: 'To: Kevin Hall / From: Julia Stone / Subject: Training rooms', html: `<p>Hi Kevin,</p><p>I'd like to book a room for the new-hire orientation on March 12. We expect 25 participants, and we'll need a projector and a whiteboard. The session will run from 9 A.M. to 3 P.M., and lunch will be delivered at noon, so a room where food is allowed would be ideal.</p><p>Thanks,<br>Julia</p>` },
  { type: 'Room List', title: 'Training Center Rooms', html: `<table><tr><th>Room</th><th>Seats</th><th>Equipment</th><th>Food allowed</th></tr><tr><td>101</td><td>20</td><td>Projector, whiteboard</td><td>Yes</td></tr><tr><td>102</td><td>30</td><td>Projector, whiteboard</td><td>No</td></tr><tr><td>201</td><td>30</td><td>Projector, whiteboard</td><td>Yes</td></tr><tr><td>202</td><td>50</td><td>Projector only</td><td>Yes</td></tr></table>` }], qs: [
  ['What is the purpose of the e-mail?', ['To request a room reservation', 'To cancel an orientation', 'To order lunch', 'To hire new staff'], 0, '방 예약 요청.', 'purpose'],
  ['Which room best meets Ms. Stone\'s needs?', ['101', '102', '201', '202'], 2, '25명 + 프로젝터·화이트보드 + 음식 가능 → 201.', 'link'],
  ['Why is Room 102 unsuitable?', ['It is too small.', 'Food is not allowed.', 'It has no projector.', 'It is booked.'], 1, '음식 불가.', 'link'],
  ['How long will the session last?', ['Three hours', 'Four hours', 'Six hours', 'Eight hours'], 2, '9시~3시 = 6시간.', 'detail'],
  ['What will happen at noon?', ['A break will be taken.', 'Lunch will arrive.', 'A speaker will present.', 'The session will end.'], 1, 'lunch will be delivered at noon.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Advertisement', title: 'Pro Desk Furniture — Spring Sale', html: `<p>Save on our best-selling office furniture this April!</p><ul><li>Standing desks: 25% off</li><li>Ergonomic chairs: 20% off</li><li>Bookshelves: 15% off</li></ul><p>Free delivery on orders over $500. Offer valid April 1–30.</p>` },
  { type: 'E-mail', title: 'To: Pro Desk Customer Service / From: Liam Brooks', html: `<p>Hello,</p><p>On April 10, I ordered two standing desks and one ergonomic chair, for a total of $640 after the discount. However, I was charged a $40 delivery fee. Could you please check this? Also, one of the desks arrived with a scratch on the surface. I've attached a photo.</p><p>Thank you,<br>Liam Brooks</p>` }], qs: [
  ['What discount did Mr. Brooks receive on the desks?', ['15%', '20%', '25%', '30%'], 2, '광고: standing desks 25% off.', 'link'],
  ['Why should Mr. Brooks not have paid for delivery?', ['He ordered online.', 'His order was over $500.', 'He is a member.', 'He picked the items up.'], 1, '$640 > $500 → 무료 배송. 연계.', 'link'],
  ['What problem with the desk does Mr. Brooks mention?', ['It is the wrong color.', 'It is damaged.', 'It is missing parts.', 'It arrived late.'], 1, 'scratch → damaged.', 'detail'],
  ['What did Mr. Brooks include with his e-mail?', ['A receipt', 'A photograph', 'A contract', 'A coupon'], 1, 'attached a photo.', 'detail'],
  ['When did Mr. Brooks place his order?', ['April 1', 'April 10', 'April 30', 'May 1'], 1, 'April 10.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Job Advertisement', title: 'Assistant Store Manager — Fresh Market', html: `<p>Fresh Market is hiring an assistant manager for its new Westfield location, opening in June.</p><p>Requirements: 2+ years of retail management experience, ability to work weekends, strong communication skills. Experience with inventory software preferred.</p><p>Send your résumé to hr@freshmarket.com by May 1.</p>` },
  { type: 'E-mail', title: 'To: hr@freshmarket.com / From: Olivia Grant', html: `<p>Dear Hiring Manager,</p><p>I am applying for the assistant store manager position at your Westfield store. I have managed the produce department at Valley Grocers for three years and trained more than 20 employees. I am familiar with several inventory programs. Although I currently work weekdays, I am available to work weekends.</p><p>Sincerely,<br>Olivia Grant</p>` },
  { type: 'E-mail', title: 'To: Olivia Grant / From: Tom Reyes, HR', html: `<p>Dear Ms. Grant,</p><p>Thank you for your application. We would like to invite you for an interview on April 28 at our head office. Please bring a copy of any management certificates you hold. The interview will take about 45 minutes.</p><p>Best,<br>Tom Reyes</p>` }], qs: [
  ['What is indicated about the Westfield store?', ['It is closing soon.', 'It has not opened yet.', 'It is the head office.', 'It sells only produce.'], 1, 'opening in June.', 'infer'],
  ['Which preferred qualification does Ms. Grant have?', ['A business degree', 'Inventory software experience', 'Bakery experience', 'A driver\'s license'], 1, '"familiar with several inventory programs" ↔ 우대사항. 연계.', 'link'],
  ['How long has Ms. Grant worked at Valley Grocers?', ['One year', 'Two years', 'Three years', 'Five years'], 2, 'three years.', 'detail'],
  ['What is Ms. Grant asked to bring?', ['A reference letter', 'Certificates', 'A photo ID', 'A portfolio'], 1, 'management certificates.', 'detail'],
  ['Where will the interview take place?', ['At the Westfield store', 'At Valley Grocers', 'At the head office', 'Online'], 2, 'at our head office.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Schedule', title: 'Green Business Forum — Program', html: `<table><tr><th>Time</th><th>Session</th><th>Speaker</th></tr><tr><td>9:30</td><td>Opening Remarks</td><td>Mayor Ellen Price</td></tr><tr><td>10:00</td><td>Reducing Office Waste</td><td>Dr. Sam Okoye</td></tr><tr><td>11:00</td><td>Solar Power for Small Businesses</td><td>Maria Chen</td></tr><tr><td>1:30</td><td>Green Marketing</td><td>Paul Ferris</td></tr></table>` },
  { type: 'E-mail', title: 'To: Forum Organizers / From: Maria Chen', html: `<p>Hello,</p><p>I'm afraid my train arrives at 11:30, so I can't present at my scheduled time. Paul Ferris has agreed to switch time slots with me. I hope this is acceptable.</p><p>Regards,<br>Maria Chen</p>` },
  { type: 'Text Message', title: 'From: Event Coordinator', html: `<p>Hi Dr. Okoye — due to a schedule change, the session after yours will now be on marketing. Please keep your talk to 50 minutes so the next speaker can set up. Thanks!</p>` }], qs: [
  ['Why did Ms. Chen write the e-mail?', ['To cancel her talk', 'To request a time change', 'To ask for a projector', 'To register for the forum'], 1, '시간대 교환 요청.', 'purpose'],
  ['What time will Ms. Chen most likely give her talk?', ['9:30', '10:00', '11:00', '1:30'], 3, 'Ferris의 1:30과 교환.', 'link'],
  ['Who will speak at 11:00?', ['Ellen Price', 'Sam Okoye', 'Maria Chen', 'Paul Ferris'], 3, 'Ferris가 11시로 이동.', 'link'],
  ['What is Dr. Okoye asked to do?', ['Arrive early', 'Shorten his talk', 'Switch rooms', 'Introduce the mayor'], 1, '50분 이내로.', 'detail'],
  ['What is the topic of Dr. Okoye\'s session?', ['Solar power', 'Office waste', 'Green marketing', 'City planning'], 1, 'Reducing Office Waste.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Notice', title: 'Westbury Apartments — Gym Renovation', html: `<p>The fitness room on the ground floor will be renovated from July 1 to July 21. During this time, residents may use Corefit Gym on Maple Street free of charge by showing their resident ID card. New equipment, including rowing machines and a stretching area, will be added.</p>` },
  { type: 'E-mail', title: 'To: Westbury Management / From: Diego Santos, Apt. 4B', html: `<p>Hello,</p><p>I went to Corefit Gym yesterday, but the staff said they had no information about Westbury residents. I had my lease agreement with me but no resident ID card because I just moved in last week. Could you help me?</p><p>Diego Santos</p>` },
  { type: 'E-mail', title: 'To: Diego Santos / From: Westbury Management', html: `<p>Dear Mr. Santos,</p><p>We apologize. Your resident ID card is ready, and you can pick it up at the management office between 9 A.M. and 5 P.M. We have also called Corefit to make sure their front desk staff have been informed.</p><p>Westbury Management</p>` }], qs: [
  ['What is the purpose of the notice?', ['To announce a renovation', 'To raise rent', 'To advertise a gym membership', 'To welcome new residents'], 0, '피트니스룸 보수.', 'purpose'],
  ['Why was Mr. Santos unable to use Corefit Gym?', ['He arrived after closing.', 'He did not have a resident ID card.', 'The gym was full.', 'He forgot his lease.'], 1, '공지: ID 필요 ↔ 이메일: ID 없음. 연계.', 'link'],
  ['What is suggested about Mr. Santos?', ['He is a new resident.', 'He works at Corefit.', 'He lives on the ground floor.', 'He prefers rowing machines.'], 0, '"just moved in last week"', 'infer'],
  ['What did the management office do?', ['Refunded his rent', 'Contacted Corefit', 'Extended the renovation', 'Bought new equipment'], 1, '"called Corefit"', 'detail'],
  ['The word "informed" in the second e-mail is closest in meaning to', ['trained', 'notified', 'hired', 'warned'], 1, '"알림을 받은" → notified.', 'vocab'] ] },
],
});
window.MOCKS = MOCKS;
