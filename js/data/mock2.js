/* 실전 모의고사 2회 */
var MOCKS = window.MOCKS || [];
MOCKS.push({
id: 'm2', title: '실전 모의고사 2회', lv: 2, desc: '출장·IT·제조 상황 중심 · 중급 난이도 (목표 650~750)',
p2: [
['Who\'s in charge of ordering office supplies?', ['Mr. Grant handles that.', 'They were delivered yesterday.', 'In the supply closet.'], 0, 'Who → 사람.', 'Who', 1],
['Where did you park your car?', ['In the underground garage.', 'About twenty minutes.', 'Yes, it\'s a new car.'], 0, 'Where → 장소.', 'Where', 1],
['When is the deadline for the grant application?', ['The end of next week.', 'Mr. Grant applied.', 'At the post office.'], 0, 'When → 시점. Grant 유사어 함정.', 'When', 1],
['How much does the express shipping cost?', ['It depends on the weight.', 'Two days.', 'Yes, it\'s very fast.'], 0, 'How much → "무게에 따라 다름" 간접 응답.', 'How', 2],
['Why was the training session canceled?', ['The trainer is sick.', 'Next Wednesday.', 'In Room 4.'], 0, 'Why → 이유.', 'Why', 1],
['Could you send me the updated price list?', ['Sure, I\'ll e-mail it right now.', 'The prices went up.', 'A list of names.'], 0, '요청 → 수락.', '제안·요청', 1],
['Do you want to grab lunch after the meeting?', ['I brought a sandwich today.', 'The meeting room is booked.', 'It was a long lunch.'], 0, '제안 → 도시락을 가져왔다(간접 거절).', '제안·요청', 2],
['Aren\'t you going to the sales conference?', ['I wasn\'t invited this year.', 'Sales are up.', 'Yes, it was crowded.'], 0, '부정 의문문 → 초대받지 못함.', '부정·부가 의문문', 2],
['Would you prefer a window seat or an aisle seat?', ['Whichever is available.', 'Yes, please.', 'The flight is full.'], 0, '선택 의문문 → 상관없음.', '선택 의문문', 2],
['The heater in the meeting room isn\'t working.', ['I\'ll let facilities know.', 'It\'s working hours.', 'Yes, it\'s very warm.'], 0, '문제 제기 → 해결책.', '평서문', 1],
['What time does the bank open on Saturdays?', ['It\'s closed on weekends.', 'Near the post office.', 'I opened an account.'], 0, 'What time → 주말 휴무(간접).', 'Which·What', 2],
['How often do you visit the factory?', ['About twice a month.', 'For three hours.', 'By train.'], 0, 'How often → 빈도.', 'How', 1],
['Which form do I need to fill out?', ['The blue one on the counter.', 'Yes, it\'s full.', 'Fill it with water.'], 0, 'Which → 특정 대상.', 'Which·What', 1],
['The new interns start on Monday, right?', ['Actually, it\'s been moved to Wednesday.', 'They\'re very talented.', 'Start the engine.'], 0, '부가 의문 → 수요일로 변경.', '부정·부가 의문문', 2],
['Why don\'t you take a few days off?', ['I might after this project.', 'It\'s off the coast.', 'Because I took it.'], 0, '제안 → 프로젝트 후에.', '제안·요청', 2],
['Where can I get my parking ticket validated?', ['At the front desk.', 'It\'s valid for one year.', 'Fifteen dollars.'], 0, 'Where → 장소. valid 유사어 함정.', 'Where', 2],
['Is the new catalog available yet?', ['It\'s being printed now.', 'I caught it.', 'Yes, I\'m available.'], 0, '여부 → 인쇄 중.', '일반 의문문', 2],
['Have you finished reviewing the contract?', ['I\'m on the last page.', 'He contracted a cold.', 'A review session.'], 0, '완료 여부 → 마지막 페이지(간접).', '일반 의문문', 2],
['We\'re running low on printer paper.', ['I just ordered some.', 'It runs every day.', 'A paper airplane.'], 0, '평서문 → 이미 주문함.', '평서문', 1],
['Who should I contact about the refund?', ['The customer service team.', 'Yes, I refunded it.', 'Last Thursday.'], 0, 'Who → 부서.', 'Who', 1],
['Can I borrow your stapler for a minute?', ['It\'s in the top drawer.', 'Staple foods.', 'I borrowed a book.'], 0, '요청 → 위치 알려줌(수락).', '제안·요청', 2],
['When will the renovation be finished?', ['The contractor hasn\'t said yet.', 'In the lobby.', 'It\'s a nice design.'], 0, 'When → 아직 모름.', 'When', 2],
['Didn\'t Maria transfer to the London office?', ['She decided to stay here.', 'A bank transfer.', 'I\'ve been to London.'], 0, '부정 의문 → 남기로 함.', '부정·부가 의문문', 3],
['I can\'t find the file for the Henderson account.', ['Did you check the shared drive?', 'Henderson is a client.', 'I\'ll file a complaint.'], 0, '평서문(문제) → 되묻기 응답.', '평서문', 3],
['Should I book the conference room for two hours or three?', ['Two should be enough.', 'Yes, book it.', 'It has a large table.'], 0, '선택 → 둘 중 하나.', '선택 의문문', 1],
],
p3: [
{ lv: 1, s: `M: Hi, I'm here to see Dr. Patel. I have an appointment at three.
W: Can I have your name, please?
M: It's Henry Walsh.
W: Thank you, Mr. Walsh. The doctor is running about ten minutes behind. Please fill out this form while you wait.`, q: [
  ['Where most likely are the speakers?', ['At a medical clinic', 'At a bank', 'At a law office', 'At a gym'], 0, '의사 진료 예약.'],
  ['What does the woman say about the doctor?', ['She is on vacation.', 'She is running late.', 'She has moved offices.', 'She is with another patient all day.'], 1, '10분 늦음.'],
  ['What is the man asked to do?', ['Show his ID', 'Complete a form', 'Pay a fee', 'Come back later'], 1, 'fill out this form.'] ] },
{ lv: 2, s: `W: Jake, did you see the e-mail about the new expense software?
M: Yes. Starting next month, we have to submit all receipts through the app.
W: I tried it this morning, but I couldn't figure out how to upload photos.
M: There's a training video on the intranet. It explains everything in about five minutes.`, q: [
  ['What are the speakers discussing?', ['A new expense system', 'A photo contest', 'A business trip', 'A product launch'], 0, 'new expense software.'],
  ['What problem does the woman mention?', ['She lost a receipt.', 'She could not upload photos.', 'She missed a deadline.', 'Her phone is broken.'], 1, 'couldn\'t upload photos.'],
  ['What does the man suggest?', ['Calling IT', 'Watching a training video', 'Using paper forms', 'Asking a manager'], 1, 'training video on the intranet.'] ] },
{ lv: 2, s: `M: Good morning, Atlas Airlines. How can I help you?
W: Hi, my flight to Denver was canceled because of the storm. I need to get there for a meeting tomorrow afternoon.
M: Let me see. I can put you on the first flight tomorrow at 6:40 A.M.
W: That's early, but it'll work. Will I need to check in again?
M: No, I'll send the new boarding pass to your e-mail.`, q: [
  ['Why was the woman\'s flight canceled?', ['Mechanical problems', 'Bad weather', 'A staff shortage', 'Low bookings'], 1, 'storm.'],
  ['When will the woman travel?', ['Tonight', 'Tomorrow morning', 'Tomorrow afternoon', 'Next week'], 1, '6:40 A.M. tomorrow.'],
  ['What will the man send by e-mail?', ['A refund receipt', 'A boarding pass', 'A hotel voucher', 'A survey'], 1, 'new boarding pass.'] ] },
{ lv: 2, s: `W: Mr. Hughes, the new packaging machine was installed yesterday. Have you had a chance to test it?
M: Yes, it's about thirty percent faster than the old one.
W: That's great. Will the staff need any training?
M: A little. The manufacturer is sending a technician on Thursday to show everyone how it works.`, q: [
  ['What are the speakers discussing?', ['A new machine', 'A job applicant', 'A shipping delay', 'A safety rule'], 0, 'packaging machine.'],
  ['What does the man say about the machine?', ['It is quieter.', 'It is faster.', 'It is cheaper.', 'It is smaller.'], 1, '30% faster.'],
  ['What will happen on Thursday?', ['A technician will visit.', 'The machine will be returned.', 'Production will stop.', 'An inspection will take place.'], 0, 'technician is coming.'] ] },
{ lv: 3, s: `M: Sophie, the client from Kyoto just e-mailed. She wants to move our video call to tomorrow at eight A.M.
W: Eight A.M.? I have to drop my kids off at school then.
M: I could lead the call, if you send me your notes on the contract terms.
W: That would be a big help. I'll put them in the shared folder tonight.`, q: [
  ['What does the client want to do?', ['Cancel a contract', 'Reschedule a call', 'Visit the office', 'Hire more staff'], 1, '화상회의 시간 변경.'],
  ['Why does the woman say, "I have to drop my kids off at school then"?', ['To explain why she cannot attend', 'To ask for a day off', 'To suggest an earlier time', 'To complain about traffic'], 0, '그 시간에 참석 불가라는 의미.'],
  ['What will the woman do tonight?', ['Call the client', 'Share her notes', 'Sign the contract', 'Book a flight'], 1, 'notes를 공유 폴더에.'] ] },
{ lv: 2, s: `W: Hi, I'm interested in the photography class advertised in the community center newsletter.
M: The beginner class? It starts on May 4 and runs for six weeks.
W: Do I need to bring my own camera?
M: A smartphone is fine for the first few lessons, but later you'll need a digital camera. We can rent you one if needed.`, q: [
  ['How did the woman learn about the class?', ['From a friend', 'From a newsletter', 'From a website', 'From a poster'], 1, 'community center newsletter.'],
  ['How long is the class?', ['Four weeks', 'Five weeks', 'Six weeks', 'Eight weeks'], 2, 'six weeks.'],
  ['What does the man say the center can do?', ['Offer a discount', 'Rent cameras', 'Print photos', 'Provide transportation'], 1, 'We can rent you one.'] ] },
{ lv: 3, s: `M: Aisha, Tom, the board wants a proposal for reducing energy use in the building.
W: We could replace the old lights with LED bulbs. That alone would cut electricity costs by about twenty percent.
M2: Motion sensors in the meeting rooms would help, too. Lights are often left on after meetings.
M: Both good ideas. Aisha, can you get a price estimate for the bulbs? Tom, find out how much the sensors would cost.
M2: I'll call a supplier this afternoon.`, q: [
  ['What has the board requested?', ['A plan to save energy', 'A new office location', 'A budget increase', 'A hiring proposal'], 0, 'reducing energy use.'],
  ['According to the woman, what would LED bulbs do?', ['Last ten years', 'Reduce electricity costs', 'Improve safety', 'Brighten the rooms'], 1, '전기료 20% 절감.'],
  ['What will Tom do this afternoon?', ['Install sensors', 'Contact a supplier', 'Meet the board', 'Turn off the lights'], 1, 'call a supplier.'] ] },
{ lv: 2, s: `W: Excuse me, I bought this jacket here last week, but it's a little too big. Can I exchange it for a smaller size?
M: Of course. Unfortunately, we're out of the medium in black. We have it in navy or gray.
W: Hmm, I'll take the navy one. Do you have it in medium?
M: Yes, here you go. You can try it on in the fitting room over there.`, q: [
  ['What is the problem with the jacket?', ['It is damaged.', 'It is the wrong size.', 'It is the wrong color.', 'It is too expensive.'], 1, 'too big.'],
  ['What color does the woman choose?', ['Black', 'Navy', 'Gray', 'Brown'], 1, 'navy.'],
  ['What does the man suggest?', ['Trying on the jacket', 'Ordering online', 'Coming back tomorrow', 'Getting a refund'], 0, 'fitting room에서 입어 보기.'] ] },
{ lv: 3, s: `M: I've been looking at the results of our customer survey. Most people are happy with our products, but many say our website is hard to use.
W: I'm not surprised. We haven't updated it in five years.
M: Should we hire an outside company to redesign it?
W: Lena in our IT department built the site for her previous employer. Let's talk to her first.`, q: [
  ['What did the survey reveal?', ['Prices are too high.', 'The website is difficult to use.', 'Delivery is slow.', 'Products are low quality.'], 1, 'website is hard to use.'],
  ['What does the woman say about the website?', ['It was recently launched.', 'It has not been updated in years.', 'It was built by Lena.', 'It is popular.'], 1, '5년간 업데이트 안 함.'],
  ['Why does the woman mention Lena?', ['She has relevant experience.', 'She wrote the survey.', 'She is leaving the company.', 'She is the new manager.'], 0, '이전 회사에서 웹사이트 제작 경험.'] ] },
{ lv: 2, s: `W: Hi, I'm calling from Sunrise Bakery. We'd like to place an order for the grand opening of your new office.
M: Oh, actually, I placed the order with you yesterday. Two hundred cupcakes for Friday.
W: Sorry, I meant to say we're calling to confirm it. Would you like us to include the company logo on the cupcakes?
M: That would be great. I'll e-mail you the logo file right now.`, q: [
  ['What event is mentioned?', ['A grand opening', 'A birthday party', 'A retirement party', 'A wedding'], 0, 'grand opening.'],
  ['What is the purpose of the call?', ['To confirm an order', 'To cancel an order', 'To offer a discount', 'To ask for payment'], 0, 'calling to confirm.'],
  ['What will the man send?', ['A payment', 'A logo file', 'A guest list', 'An invoice'], 1, 'logo file.'] ] },
{ lv: 3, g: `<table><tr><th>Floor</th><th>Department</th></tr><tr><td>1</td><td>Reception</td></tr><tr><td>2</td><td>Accounting</td></tr><tr><td>3</td><td>Human Resources</td></tr><tr><td>4</td><td>Marketing</td></tr></table>`, s: `M: Hi, I'm here for a job interview at two o'clock with Ms. Rowe.
W: Ms. Rowe? She's the head of Human Resources, but today she's interviewing candidates in the marketing department's meeting room.
M: Oh, I see. Is there an elevator?
W: Yes, it's just behind you. Here's your visitor badge.`, q: [
  ['Why is the man visiting?', ['To deliver a package', 'To attend a job interview', 'To fix a computer', 'To meet a client'], 1, 'job interview.'],
  ['Look at the graphic. Which floor will the man go to?', ['1', '2', '3', '4'], 3, '마케팅 부서 회의실 → 4층.'],
  ['What does the woman give the man?', ['A map', 'A visitor badge', 'A form', 'A key'], 1, 'visitor badge.'] ] },
{ lv: 2, s: `M: Hello, I'm calling about the sofa I ordered from your website. It was supposed to arrive today, but no one has come.
W: I'm sorry. Could you give me your order number?
M: It's 4-4-7-1-2.
W: I see the problem. The delivery truck broke down this morning. We can deliver it tomorrow between nine and noon.`, q: [
  ['What did the man order?', ['A table', 'A sofa', 'A bed', 'A lamp'], 1, 'sofa.'],
  ['Why was the delivery delayed?', ['The address was wrong.', 'A truck broke down.', 'The item was out of stock.', 'The driver was sick.'], 1, 'truck broke down.'],
  ['When will the item be delivered?', ['This afternoon', 'Tomorrow morning', 'Tomorrow evening', 'Next week'], 1, '9~12시.'] ] },
{ lv: 3, s: `W: Brian, I heard you're moving to the Singapore office next month. Congratulations!
M: Thanks. I'm excited, but there's so much to do. I still haven't found an apartment there.
W: My cousin works for a real estate agency in Singapore. She helps people relocating for work.
M: Really? That would save me a lot of time.
W: I'll send you her contact information.`, q: [
  ['What is the man planning to do?', ['Start a business', 'Relocate overseas', 'Retire', 'Take a vacation'], 1, '싱가포르 사무실로 이동.'],
  ['What does the man say he still needs to do?', ['Sell his car', 'Find a place to live', 'Learn a language', 'Get a visa'], 1, 'apartment.'],
  ['What will the woman send the man?', ['A list of apartments', 'Her cousin\'s contact details', 'A moving checklist', 'A flight schedule'], 1, 'contact information.'] ] },
],
p4: [
{ lv: 1, t: '안내 방송', s: `Good afternoon, passengers. This is your captain speaking. We are now cruising at an altitude of thirty-five thousand feet. Our flight time to Toronto will be about three hours and twenty minutes. The weather in Toronto is sunny, with a temperature of eighteen degrees. In a few minutes, our flight attendants will be coming through the cabin with drinks and light snacks. Please keep your seat belt fastened while seated.`, q: [
  ['Where is the announcement being made?', ['On an airplane', 'On a train', 'On a ship', 'At an airport gate'], 0, 'captain, cruising altitude.'],
  ['What is the weather like in Toronto?', ['Rainy', 'Sunny', 'Snowy', 'Windy'], 1, 'sunny.'],
  ['What will happen in a few minutes?', ['The plane will land.', 'Drinks will be served.', 'A movie will begin.', 'Passengers will board.'], 1, 'drinks and snacks.'] ] },
{ lv: 2, t: '전화 메시지', s: `Hi, this is Rebecca from Pinewood Library. The book you reserved, "The Art of Leadership," is now available for pickup at the front desk. We'll hold it for you until next Tuesday. Also, please note that you have an overdue DVD. The late fee is fifty cents per day, so please return it as soon as possible. If you have any questions, call us at 555-0142.`, q: [
  ['Why is the speaker calling?', ['To report a lost item', 'To say a book is ready', 'To announce new hours', 'To request a donation'], 1, 'reserved book available.'],
  ['Until when will the item be held?', ['Tomorrow', 'This Friday', 'Next Tuesday', 'The end of the month'], 2, 'next Tuesday.'],
  ['What does the speaker remind the listener about?', ['An overdue item', 'A membership renewal', 'A closing time', 'A book sale'], 0, 'overdue DVD.'] ] },
{ lv: 2, t: '회의 발언', s: `Before we finish today's meeting, I have one more announcement. Our company has partnered with Healthy Life Gym to offer discounted memberships to all employees. Members can save up to forty percent on monthly fees. The gym is just a five-minute walk from our office, so you can easily go during lunch. If you're interested, pick up a registration form from the human resources office by the end of this month.`, q: [
  ['What is the announcement mainly about?', ['A health insurance plan', 'A gym membership discount', 'A new cafeteria', 'A company sports team'], 1, 'discounted memberships.'],
  ['What is mentioned about the gym?', ['It is near the office.', 'It opens 24 hours.', 'It is newly built.', 'It offers free classes.'], 0, '5분 거리.'],
  ['What should interested employees do?', ['Visit the gym', 'Get a form from HR', 'E-mail the speaker', 'Sign up online'], 1, 'HR에서 등록 양식.'] ] },
{ lv: 3, t: '뉴스', s: `In business news, Tamura Motors announced today that it will build a new electric vehicle factory in Ohio. The plant is expected to create about two thousand jobs when it opens in three years. Company president Kenji Tamura said the location was chosen because of the region's skilled workforce. However, some analysts question whether demand for electric vehicles will grow fast enough to justify the five-billion-dollar investment.`, q: [
  ['What did Tamura Motors announce?', ['A merger', 'A new factory', 'A product recall', 'A new president'], 1, '전기차 공장 건설.'],
  ['Why was the location chosen?', ['Low taxes', 'Skilled workers', 'Cheap land', 'Good weather'], 1, 'skilled workforce.'],
  ['What concern do some analysts have?', ['The factory is too small.', 'Demand may not grow enough.', 'Construction will be delayed.', 'The jobs will be temporary.'], 1, '수요 증가 의문.'] ] },
{ lv: 2, t: '광고', s: `Planning a trip this summer? Let Wanderway Travel take care of everything. We offer complete vacation packages, including flights, hotels, and guided tours, to more than fifty destinations around the world. Book any package before May 31, and you'll receive a free airport transfer. Visit our website at wanderway.com or stop by one of our twelve offices nationwide.`, q: [
  ['What is being advertised?', ['An airline', 'A travel agency', 'A hotel chain', 'A car rental company'], 1, 'vacation packages.'],
  ['How many destinations are offered?', ['Twelve', 'More than thirty', 'More than fifty', 'One hundred'], 2, 'more than fifty.'],
  ['What will customers get if they book by May 31?', ['A free airport transfer', 'A hotel upgrade', 'A discount coupon', 'Travel insurance'], 0, 'free airport transfer.'] ] },
{ lv: 3, t: '사내 공지', s: `Hello, everyone. I want to remind you that the annual performance reviews begin next week. Your manager will contact you to schedule a meeting. Before that meeting, please complete the self-evaluation form, which you can download from the HR portal. I know everyone is busy, but this form is really important. It's the first thing managers look at, so please take your time with it.`, q: [
  ['What will begin next week?', ['Performance reviews', 'A training program', 'A hiring event', 'Office renovations'], 0, 'performance reviews.'],
  ['What are listeners asked to complete?', ['A survey', 'A self-evaluation form', 'A time sheet', 'An expense report'], 1, 'self-evaluation form.'],
  ['Why does the speaker say, "It\'s the first thing managers look at"?', ['To stress the importance of the form', 'To explain a new policy', 'To apologize for a delay', 'To introduce a manager'], 0, '양식의 중요성 강조.'] ] },
{ lv: 2, t: '견학 안내', s: `Welcome to Green Valley Farm. My name is Tyler, and I'll be showing you around this morning. First, we'll visit the greenhouses, where we grow tomatoes and peppers all year round. After that, you'll get to help feed the goats. Please wash your hands at the station near the barn afterward. At the end of the tour, you can buy fresh vegetables and homemade cheese at our farm shop.`, q: [
  ['Where is the tour taking place?', ['At a farm', 'At a zoo', 'At a market', 'At a factory'], 0, 'Green Valley Farm.'],
  ['What will listeners do after visiting the greenhouses?', ['Pick tomatoes', 'Feed animals', 'Have lunch', 'Watch a video'], 1, 'feed the goats.'],
  ['What can listeners do at the end of the tour?', ['Buy products', 'Ride a tractor', 'Take a class', 'Plant seeds'], 0, 'farm shop에서 구매.'] ] },
{ lv: 3, t: '전화 메시지', s: `Hi, Mr. Jensen. This is Paula Moore from Brightside Properties. I'm calling about the office space on Lake Street that you looked at last week. The owner has agreed to lower the monthly rent by two hundred dollars, as you requested. However, he'd like you to sign a three-year lease instead of two. I know that's longer than you wanted. Let me know what you think by Friday, because another company is also interested.`, q: [
  ['What is the message mainly about?', ['An office rental', 'A home purchase', 'A job offer', 'A repair'], 0, '사무실 임대.'],
  ['What has the owner agreed to do?', ['Paint the office', 'Reduce the rent', 'Include parking', 'Extend the deadline'], 1, '월세 200달러 인하.'],
  ['Why does the speaker mention another company?', ['To encourage a quick decision', 'To recommend a different office', 'To explain a price increase', 'To introduce a client'], 0, '빠른 결정 유도.'] ] },
{ lv: 2, t: '라디오 방송', s: `And now for the weekend weather forecast. Saturday will be sunny and warm, with highs around twenty-six degrees — perfect weather for the city marathon, which starts at eight A.M. downtown. On Sunday, however, expect heavy rain starting in the early afternoon. If you have outdoor plans, try to finish them in the morning. Stay tuned for the traffic report after this short break.`, q: [
  ['What event is taking place on Saturday?', ['A concert', 'A marathon', 'A parade', 'A festival'], 1, 'city marathon.'],
  ['What will the weather be like on Sunday afternoon?', ['Sunny', 'Windy', 'Rainy', 'Snowy'], 2, 'heavy rain.'],
  ['What will listeners hear next?', ['An interview', 'A traffic report', 'Music', 'Sports news'], 1, 'traffic report after a break.'] ] },
{ lv: 3, t: '연설', s: `Good evening, and welcome to our annual fundraising dinner. Thanks to your generous donations last year, we were able to open two new community libraries and provide free reading programs for over five hundred children. This year, our goal is to raise one hundred thousand dollars to build a mobile library that can visit rural areas. Later tonight, we'll hold a silent auction, and all proceeds will go toward this project.`, q: [
  ['What type of organization is the speaker most likely from?', ['A charity', 'A publishing company', 'A school', 'A bank'], 0, '기금 모금 단체.'],
  ['What did the organization do last year?', ['Opened libraries', 'Built a school', 'Bought a bus', 'Hired teachers'], 0, 'two new community libraries.'],
  ['What will happen later tonight?', ['A concert', 'A silent auction', 'An award ceremony', 'A book signing'], 1, 'silent auction.'] ] },
],
p5: [
['The hotel staff were extremely ------- during our stay.', ['help', 'helpful', 'helpfully', 'helpfulness'], 1, 'be 보어 → 형용사.', 'pos', 1],
['Please read the instructions ------- before using the machine.', ['careful', 'carefully', 'care', 'caring'], 1, '동사 read 수식 → 부사.', 'pos', 1],
['Mr. Ito ------- the sales department since last April.', ['manages', 'managed', 'has managed', 'will manage'], 2, 'since → 현재완료.', 'tense', 1],
['The products ------- in this factory are exported to Europe.', ['make', 'making', 'made', 'to make'], 2, '제품이 "만들어지는" → 과거분사.', 'participle', 1],
['Our office is located ------- the bank and the post office.', ['among', 'between', 'through', 'across'], 1, 'between A and B.', 'prep', 1],
['Ms. Lee asked ------- assistant to prepare the documents.', ['she', 'her', 'hers', 'herself'], 1, '명사 앞 소유격.', 'pronoun', 1],
['This year\'s profits were ------- than last year\'s.', ['high', 'higher', 'highest', 'highly'], 1, 'than → 비교급.', 'compare', 1],
['The meeting was postponed ------- the manager was sick.', ['because', 'because of', 'due to', 'despite'], 0, '절 → because.', 'conj', 1],
['Employees are encouraged to ------- in the training program.', ['participate', 'attend', 'join', 'involve'], 0, 'participate in.', 'vocab', 1],
['The store will be closed for ------- on Monday.', ['inventory', 'invention', 'investment', 'interview'], 0, '재고 조사로 휴점.', 'vocab', 1],
['The proposal ------- by the committee is expected to reduce costs.', ['submit', 'submitted', 'submitting', 'submits'], 1, '제안서가 "제출된" → 과거분사.', 'participle', 2],
['It is essential that every staff member ------- the safety guidelines.', ['follow', 'follows', 'followed', 'following'], 0, 'essential that + 동사원형.', 'subjunctive', 2],
['The marketing team ------- a new campaign when the budget was cut.', ['plans', 'was planning', 'has planned', 'will plan'], 1, '과거 진행 중 다른 일 → 과거진행.', 'tense', 2],
['The company\'s success is ------- due to its loyal customers.', ['large', 'largely', 'larger', 'largest'], 1, '부사 largely(주로).', 'adverb', 2],
['------- you need assistance, please call the front desk.', ['Should', 'Would', 'Unless', 'Despite'], 0, 'If you should ~ → Should 도치.', 'subjunctive', 3],
['The board will announce ------- will replace the retiring CEO.', ['who', 'whom', 'whose', 'which'], 0, '명사절 주어 자리 → who.', 'nounclause', 2],
['Applicants must submit a résumé, ------- with two letters of reference.', ['together', 'except', 'besides', 'also'], 0, 'together with: ~와 함께.', 'prep', 2],
['The new policy has received ------- support from employees.', ['wide', 'widely', 'width', 'widen'], 0, '명사 support 수식 → 형용사.', 'pos', 2],
['The seminar is open to ------- who is interested in finance.', ['anyone', 'those', 'whoever', 'everyone of'], 0, '단수 동사 is + who → anyone.', 'pronoun', 2],
['The technician recommended ------- the software immediately.', ['update', 'to update', 'updating', 'updated'], 2, 'recommend + -ing.', 'verbal', 2],
['The CEO\'s remarks were ------- by reporters at the press conference.', ['quoted', 'quote', 'quoting', 'quotes'], 0, 'were + p.p. 수동.', 'voice', 1],
['The restaurant is popular ------- its reasonable prices and friendly service.', ['for', 'with', 'to', 'at'], 0, 'popular for + 이유.', 'prep', 2],
['The supervisor asked us to ------- the error to the IT department.', ['report', 'notify', 'inform', 'tell'], 0, 'report A to B.', 'vocab', 2],
['Hardly ------- the meeting started when the fire alarm went off.', ['had', 'has', 'did', 'was'], 0, 'Hardly had S p.p. ~ when.', 'subjunctive', 3],
['The contract will be renewed ------- both parties agree to the terms.', ['provided that', 'in case of', 'as well as', 'in spite of'], 0, 'provided that + 절: ~라면.', 'conj', 3],
['The company is seeking a ------- candidate with excellent communication skills.', ['qualified', 'qualifying', 'qualification', 'qualify'], 0, '자격을 갖춘 → qualified.', 'vocab', 2],
['Sales figures for the third quarter were ------- disappointing.', ['some', 'somewhat', 'something', 'sometime'], 1, '형용사 수식 부사 somewhat.', 'adverb', 2],
['The manager, along with her assistants, ------- attending the conference.', ['is', 'are', 'were', 'have been'], 0, 'along with는 주어에 영향 없음 → is.', 'agree', 3],
['The shipment was delayed, ------- caused problems for several customers.', ['which', 'that', 'what', 'it'], 0, '앞 절 전체를 받는 계속적 which.', 'relative', 3],
['Please keep all receipts ------- you need to request a refund.', ['in case', 'so that', 'even if', 'whereas'], 0, 'in case: ~할 경우에 대비해.', 'conj', 2],
],
p6: [
{ lv: 2, type: 'Memo', title: 'To: All Employees / Re: New Recycling Program', text: `<p>Starting next Monday, we will begin a new recycling program in the office. Separate bins for paper, plastic, and cans will be placed {1} the kitchen on each floor.</p>
<p>Please make sure that items are clean before you put them in the bins. {2}. Batteries and electronic devices should not be placed in these bins. {3}, please take them to the collection box in the lobby.</p>
<p>We appreciate your {4} in helping us become a greener workplace.</p>`, qs: [
  [['in', 'into', 'onto', 'off'], 0, 'in the kitchen: 부엌 안에.', '문법'],
  [['Food waste can contaminate other recyclables', 'The office will close early on Friday', 'We hired a new cleaning company', 'Coffee will be free next week'], 0, '깨끗이 하라는 이유 → 음식물 오염.', '문장 삽입'],
  [['Therefore', 'Instead', 'Moreover', 'Similarly'], 1, '여기 넣지 말고 대신 → Instead.', '접속부사'],
  [['cooperate', 'cooperation', 'cooperative', 'cooperatively'], 1, 'your + 명사.', '문법'] ] },
{ lv: 2, type: 'E-mail', title: 'Subject: Your Recent Stay', text: `<p>Dear Mr. Fischer,</p>
<p>Thank you for staying at the Blue Harbor Hotel. We hope you {1} your visit. We would be grateful if you could take a few minutes to complete our online survey. Your feedback helps us {2} our services.</p>
<p>{3}. To thank you for your time, we will send you a voucher for 20 percent off your next stay.</p>
<p>We look forward to welcoming you back {4}.</p>`, qs: [
  [['enjoy', 'enjoyed', 'will enjoy', 'enjoying'], 1, '이미 끝난 숙박 → 과거.', '문법'],
  [['improve', 'improvement', 'improving', 'improved'], 0, 'help + 목적어 + 동사원형.', '문법'],
  [['The survey takes less than five minutes to complete', 'Our hotel has 200 rooms', 'Check-out time is noon', 'Breakfast is served in the lobby'], 0, '설문 요청 뒤 소요시간 안내.', '문장 삽입'],
  [['soon', 'lately', 'already', 'yet'], 0, '곧 다시 맞이하기를 → soon.', '어휘'] ] },
{ lv: 2, type: 'Notice', title: 'Westgate Community Center — Volunteers Needed', text: `<p>The Westgate Community Center is looking for volunteers to help with our annual book fair on October 12. Volunteers will help set up tables, sort books, and assist {1} at the checkout.</p>
<p>No previous experience is {2}. All volunteers will receive a free lunch and a T-shirt. {3}.</p>
<p>If you are interested, please sign up at the front desk {4} October 1.</p>`, qs: [
  [['customers', 'customer', 'customary', 'custom'], 0, 'assist 목적어 → 복수 명사 customers.', '문법'],
  [['necessary', 'necessarily', 'necessity', 'necessitate'], 0, 'be 보어 → 형용사.', '문법'],
  [['All proceeds from the fair will support the children\'s reading program', 'The center was painted last year', 'Parking costs five dollars', 'Books must be returned on time'], 0, '행사 목적 안내.', '문장 삽입'],
  [['by', 'until', 'since', 'during'], 0, '마감 → by.', '문법'] ] },
{ lv: 3, type: 'Article', title: 'Local Bakery Expands', text: `<p>Golden Crust Bakery, a family-owned business that opened on Elm Street ten years ago, will open its second location next month. The new store will be {1} larger than the original and will include a small café with seating for 40 customers.</p>
<p>"Our customers have been asking for a place to sit and enjoy our pastries," said owner Maria Lopez. "{2}." The bakery has also hired 15 new employees, {3} of whom will be trained as bakers.</p>
<p>The grand opening celebration will take place on June 1. The first 100 customers will receive a free loaf of bread {4} any purchase.</p>`, qs: [
  [['significant', 'significantly', 'significance', 'signify'], 1, '비교급 larger 수식 → 부사.', '문법'],
  [['We are finally able to give them that', 'Our flour comes from Canada', 'We are closed on Sundays', 'Prices will increase next year'], 0, '고객 요청을 들어줄 수 있게 됨.', '문장 삽입'],
  [['most', 'much', 'any', 'every'], 0, 'most of whom: 그중 대부분.', '문법'],
  [['with', 'for', 'by', 'of'], 0, 'with any purchase: 구매 시.', '문법'] ] },
],
p7: [
{ lv: 1, ps: [{ type: 'Sign', title: 'Employee Lounge', html: `<p><b>Please help keep this lounge clean!</b></p><ul><li>Wash your dishes after use.</li><li>Label any food you store in the refrigerator.</li><li>The refrigerator will be cleaned out every Friday at 5 P.M. Unlabeled items will be thrown away.</li></ul>` }], qs: [
  ['What are employees asked to do?', ['Bring their own cups', 'Label their food', 'Clean the refrigerator', 'Turn off the lights'], 1, 'Label any food.', 'detail'],
  ['What will happen on Fridays?', ['A staff meeting will be held.', 'The refrigerator will be cleaned.', 'Free lunch will be served.', 'The lounge will close early.'], 1, 'cleaned out every Friday.', 'detail'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html: `<p class="chat-line"><b>Paul Kim [11:20 A.M.]</b> Are you still at the supplier's warehouse?</p>
<p class="chat-line"><b>Jenny Wu [11:21 A.M.]</b> Yes, just leaving. Why?</p>
<p class="chat-line"><b>Paul Kim [11:22 A.M.]</b> We're short on packing tape. Could you pick up a box?</p>
<p class="chat-line"><b>Jenny Wu [11:23 A.M.]</b> Sure thing. I'll be back by noon.</p>` }], qs: [
  ['Why did Mr. Kim contact Ms. Wu?', ['To ask her to buy supplies', 'To cancel a meeting', 'To ask for directions', 'To report a delivery'], 0, '포장 테이프 구매 요청.', 'purpose'],
  ['At 11:23 A.M., what does Ms. Wu mean when she writes, "Sure thing"?', ['She agrees to the request.', 'She is uncertain.', 'She has already left.', 'She needs more money.'], 0, '요청 수락.', 'intent'] ] },
{ lv: 2, ps: [{ type: 'Invitation', title: 'You\'re Invited!', html: `<p>Lambert & Co. invites you to celebrate our 25th anniversary.</p><p><b>Date:</b> Friday, November 8<br><b>Time:</b> 6:00–9:00 P.M.<br><b>Place:</b> Rooftop Garden, Lambert Building</p><p>Dinner and live music will be provided. Please RSVP to Karen Bell at extension 214 by November 1. In case of rain, the event will be held in the main lobby.</p>` }], qs: [
  ['What is being celebrated?', ['A company anniversary', 'A retirement', 'A product launch', 'A new office'], 0, '25th anniversary.', 'purpose'],
  ['What will happen if it rains?', ['The event will be canceled.', 'The event will move indoors.', 'The event will be postponed.', 'Umbrellas will be provided.'], 1, 'main lobby에서.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'E-mail', title: 'Subject: Change to Delivery Schedule', html: `<p>Dear Restaurant Partners,</p><p>Due to increased demand, Fresh Farm Produce will change its delivery schedule beginning March 1. Deliveries to the downtown area will now arrive on Mondays and Thursdays instead of Tuesdays and Fridays. Orders must be placed at least 48 hours before the delivery day. There will be no change to our prices.</p><p>Thank you,<br>Fresh Farm Produce</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To announce a schedule change', 'To introduce new products', 'To raise prices', 'To request feedback'], 0, '배송 일정 변경.', 'purpose'],
  ['What is NOT true about the change?', ['It begins March 1.', 'It affects downtown deliveries.', 'Prices will increase.', 'Orders need 48 hours\' notice.'], 2, '가격 변동 없음.', 'notTrue'] ] },
{ lv: 2, ps: [{ type: 'Article', title: 'Tech Firm Moves Headquarters', html: `<p>Nova Systems, a software developer, will move its headquarters from Riverside to the new Parkview Tower next spring. — [1] — The company has grown from 50 to 300 employees over the past five years. — [2] — The new office will feature an employee gym, a rooftop garden, and a cafeteria. — [3] — The company's current building will be sold. — [4] —</p>` }], qs: [
  ['Why is Nova Systems moving?', ['Its rent increased.', 'It needs more space.', 'Its building is old.', 'It merged with another company.'], 1, '직원 급증 → 공간 필요(추론).', 'infer'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Its current office can no longer accommodate all of them."', ['[1]', '[2]', '[3]', '[4]'], 1, '"all of them" = 300 employees → [2].', 'insert'],
  ['What will happen to the current building?', ['It will be renovated.', 'It will be sold.', 'It will be rented.', 'It will be torn down.'], 1, 'will be sold.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Form', title: 'Customer Feedback — Harbor Grill', html: `<p><b>Name:</b> Ethan Moore<br><b>Date of visit:</b> June 14</p><p><b>Food quality:</b> Excellent<br><b>Service:</b> Fair<br><b>Cleanliness:</b> Good</p><p><b>Comments:</b> The seafood pasta was the best I've ever had. However, we waited almost 30 minutes for our order, and our server seemed too busy to check on us. I'll come back, but I hope the service improves.</p>` }], qs: [
  ['What did Mr. Moore like most?', ['The service', 'The food', 'The prices', 'The location'], 1, 'seafood pasta best.', 'detail'],
  ['What problem did Mr. Moore mention?', ['A long wait', 'A wrong order', 'A dirty table', 'A high bill'], 0, '30분 대기.', 'detail'],
  ['What is suggested about Mr. Moore?', ['He will visit again.', 'He works at a restaurant.', 'He asked for a refund.', 'He ate alone.'], 0, '"I\'ll come back".', 'infer'],
  ['How did Mr. Moore rate the cleanliness of the restaurant?', ['Excellent', 'Good', 'Fair', 'Poor'], 1, 'Cleanliness: Good.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Notice', title: 'Building Maintenance Notice', html: `<p>To all tenants of Crestview Office Park:</p><p>Water service will be shut off on Saturday, April 6, from 8 A.M. to 2 P.M. so that pipes in the basement can be replaced. Restrooms will not be available during this time. Portable restrooms will be placed in the parking lot. We expect this work to prevent future leaks that have affected several offices.</p>` }], qs: [
  ['Why will water service be shut off?', ['To clean the tanks', 'To replace pipes', 'To install a heater', 'To test the alarm'], 1, 'pipes replaced.', 'detail'],
  ['What will be provided in the parking lot?', ['Bottled water', 'Portable restrooms', 'Extra parking', 'A food truck'], 1, 'portable restrooms.', 'detail'],
  ['What is indicated about the building?', ['It has had leaks.', 'It is newly built.', 'It is closed on weekends.', 'It has no basement.'], 0, 'leaks that have affected several offices.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Letter', title: 'Dear Ms. Alvarez,', html: `<p>On behalf of the selection committee, I am pleased to inform you that your design has been chosen as the winner of the Riverside Park Sculpture Competition. More than 120 artists submitted proposals this year.</p><p>As the winner, you will receive a commission of $30,000 to create your sculpture, which will be installed at the park's main entrance. We would like to meet with you next month to discuss the materials and timeline.</p><p>Congratulations once again.</p><p>Sincerely,<br>Harold Grey, Parks Department</p>` }], qs: [
  ['Why did Mr. Grey write the letter?', ['To announce a competition result', 'To invite her to judge', 'To request a donation', 'To reject a proposal'], 0, '우승 통보.', 'purpose'],
  ['Where will the sculpture be placed?', ['In the city hall', 'At the park entrance', 'In a museum', 'Near the river'], 1, 'main entrance.', 'detail'],
  ['The word "commission" in paragraph 2, line 1, is closest in meaning to', ['committee', 'payment for work', 'percentage', 'permission'], 1, '작품 제작 의뢰비.', 'vocab'] ] },
{ lv: 2, ps: [{ type: 'Online Chat Discussion', title: '', html: `<p class="chat-line"><b>Rick Evans [10:01 A.M.]</b> The new laptops for the design team arrived this morning.</p>
<p class="chat-line"><b>Mina Cho [10:02 A.M.]</b> Great! When can we start using them?</p>
<p class="chat-line"><b>Rick Evans [10:03 A.M.]</b> IT has to install the design software first. That usually takes a day.</p>
<p class="chat-line"><b>Leo Grant [10:04 A.M.]</b> We have a client presentation on Thursday. Can we have them by Wednesday?</p>
<p class="chat-line"><b>Rick Evans [10:05 A.M.]</b> I'll see what I can do.</p>
<p class="chat-line"><b>Mina Cho [10:06 A.M.]</b> Thanks, Rick. Our old ones keep freezing.</p>` }], qs: [
  ['What arrived this morning?', ['Software', 'Laptops', 'Desks', 'Printers'], 1, 'new laptops.', 'detail'],
  ['What needs to be done before the laptops are used?', ['They must be charged.', 'Software must be installed.', 'Staff must be trained.', 'They must be registered.'], 1, 'install the design software.', 'detail'],
  ['At 10:05 A.M., what does Mr. Evans mean when he writes, "I\'ll see what I can do"?', ['He will try to meet the deadline.', 'He refuses the request.', 'He will buy more laptops.', 'He will attend the presentation.'], 0, '수요일까지 해 보겠다.', 'intent'],
  ['What problem does Ms. Cho mention?', ['Her old laptop keeps freezing.', 'She lost her charger.', 'The client canceled.', 'The software is expensive.'], 0, 'keep freezing.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Café Chain Tests Reusable Cup Program', html: `<p>Bean Street Coffee has launched a trial program in ten of its stores that allows customers to borrow a reusable cup for a $1 deposit. — [1] — The deposit is returned when the cup is brought back to any participating store.</p><p>The company hopes the program will reduce the 2 million paper cups its stores throw away each month. — [2] — Early results are encouraging. — [3] — If the trial is successful, the program will be introduced at all 300 locations next year. — [4] —</p>` }], qs: [
  ['What is the article mainly about?', ['A new coffee flavor', 'A reusable cup program', 'A store closing', 'A price increase'], 1, '재사용 컵 시범 운영.', 'purpose'],
  ['How much is the deposit?', ['$1', '$2', '$3', '$10'], 0, '$1 deposit.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "In the first month, more than 60 percent of borrowed cups were returned."', ['[1]', '[2]', '[3]', '[4]'], 2, 'Early results are encouraging 뒤 근거 → [3].', 'insert'],
  ['What is suggested about Bean Street Coffee?', ['It has 300 stores.', 'It only sells tea.', 'It started last year.', 'It will close ten stores.'], 0, 'all 300 locations.', 'infer'] ] },
{ lv: 3, ps: [
  { type: 'Web Page', title: 'Metro Bike Share — Plans', html: `<table><tr><th>Plan</th><th>Price</th><th>Ride time</th></tr><tr><td>Single Ride</td><td>$3</td><td>30 minutes</td></tr><tr><td>Day Pass</td><td>$12</td><td>Unlimited 45-minute rides for 24 hours</td></tr><tr><td>Monthly</td><td>$25</td><td>Unlimited 45-minute rides</td></tr><tr><td>Annual</td><td>$150</td><td>Unlimited 60-minute rides</td></tr></table><p>Extra time costs $2 per 15 minutes.</p>` },
  { type: 'E-mail', title: 'To: Metro Bike Share / From: Nora Hill', html: `<p>Hello,</p><p>I bought a monthly plan on May 1. On May 12, my ride lasted 55 minutes, and I was charged $2 for extra time. I commute every day, so I'm thinking about switching to a plan that allows longer rides. Can I apply the money I paid for May toward that plan?</p><p>Nora Hill</p>` }], qs: [
  ['Why was Ms. Hill charged $2?', ['Her ride was over 45 minutes.', 'She lost a bike.', 'She paid late.', 'She bought a day pass.'], 0, '월간: 45분 → 55분 초과. 연계.', 'link'],
  ['How much did Ms. Hill pay for her plan?', ['$3', '$12', '$25', '$150'], 2, 'Monthly $25.', 'link'],
  ['Which plan is Ms. Hill most likely interested in?', ['Single Ride', 'Day Pass', 'Monthly', 'Annual'], 3, '더 긴 탑승 시간 → Annual(60분).', 'link'],
  ['What does Ms. Hill ask about?', ['Applying her payment to a new plan', 'Getting a full refund', 'Renting a bike for a friend', 'Changing her address'], 0, '납부 금액 적용 문의.', 'detail'],
  ['What is suggested about Ms. Hill?', ['She rides daily.', 'She is a tourist.', 'She owns a bike.', 'She works for Metro.'], 0, 'commute every day.', 'infer'] ] },
{ lv: 3, ps: [
  { type: 'Memo', title: 'To: All Staff / From: Facilities', html: `<p>Our office will begin using a new key card system on September 2. New cards can be picked up from the security desk in the lobby from August 26 to August 30. Please bring your old card, which must be returned. Employees who do not have a new card by September 2 will need to sign in at the security desk each day.</p>` },
  { type: 'E-mail', title: 'To: Facilities / From: Greg Palmer', html: `<p>Hi,</p><p>I'll be on a business trip in Tokyo from August 24 until September 5, so I won't be able to pick up my new card during the scheduled week. Could my assistant, Amy Chen, collect it for me? She can bring my old card as well.</p><p>Thanks,<br>Greg</p>` }], qs: [
  ['What is the purpose of the memo?', ['To announce a new security system', 'To introduce a new guard', 'To change office hours', 'To request a meeting'], 0, '새 키카드 시스템.', 'purpose'],
  ['Where can staff pick up new cards?', ['In the HR office', 'At the security desk', 'In the parking garage', 'From their manager'], 1, 'security desk in the lobby.', 'detail'],
  ['Why did Mr. Palmer write the e-mail?', ['To ask if someone can pick up his card', 'To report a lost card', 'To request a parking space', 'To book a trip'], 0, '대리 수령 요청.', 'purpose'],
  ['What would Mr. Palmer need to do if his card is not collected?', ['Sign in daily at the security desk', 'Pay a fee', 'Work from home', 'Contact his manager'], 0, '메모: 새 카드 없으면 매일 서명. 연계.', 'link'],
  ['When will Mr. Palmer return?', ['August 24', 'August 30', 'September 2', 'September 5'], 3, 'until September 5.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Advertisement', title: 'City Language Center — Fall Courses', html: `<table><tr><th>Course</th><th>Days</th><th>Time</th></tr><tr><td>French I</td><td>Mon/Wed</td><td>6–8 P.M.</td></tr><tr><td>Spanish I</td><td>Tue/Thu</td><td>6–8 P.M.</td></tr><tr><td>Japanese I</td><td>Saturday</td><td>10 A.M.–2 P.M.</td></tr><tr><td>Business English</td><td>Mon/Wed</td><td>7–9 P.M.</td></tr></table><p>All courses run 10 weeks and cost $300. Register before August 15 for a 10% discount.</p>` },
  { type: 'E-mail', title: 'To: City Language Center / From: Kevin Ross', html: `<p>Hello,</p><p>I'd like to register for a beginner course. I work late on Mondays and Wednesdays, and I take my children to sports on Saturdays, so I need a class on another day. I registered on August 10. Please send me the payment details.</p><p>Kevin Ross</p>` },
  { type: 'E-mail', title: 'To: Kevin Ross / From: City Language Center', html: `<p>Dear Mr. Ross,</p><p>Thank you for registering. Your total is $270. You can pay online or at our front desk. Your textbook will be given to you on the first day of class, September 9. Please arrive 15 minutes early to take a short placement interview.</p>` }], qs: [
  ['Which course will Mr. Ross most likely take?', ['French I', 'Spanish I', 'Japanese I', 'Business English'], 1, '월/수, 토요일 불가 → 화/목 Spanish I. 연계.', 'link'],
  ['Why is Mr. Ross paying $270?', ['He is a returning student.', 'He registered early.', 'He has a coupon.', 'He bought no textbook.'], 1, '8/15 이전 등록 10% 할인. 연계.', 'link'],
  ['What will Mr. Ross receive on the first day?', ['A certificate', 'A textbook', 'A schedule', 'A refund'], 1, 'textbook.', 'detail'],
  ['What is Mr. Ross asked to do?', ['Pay in cash', 'Arrive early', 'Bring a photo', 'Take an online test'], 1, '15분 일찍.', 'detail'],
  ['How long do the courses last?', ['6 weeks', '8 weeks', '10 weeks', '12 weeks'], 2, '10 weeks.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Article', title: 'Harbor Festival Returns', html: `<p>The Harbor Festival will return this year from July 19 to 21 after a two-year break due to pier repairs. The festival will feature live music, a seafood market, and a fireworks show on the final night. Admission is free, but tickets for the fireworks cruise cost $40 and are expected to sell out quickly.</p>` },
  { type: 'E-mail', title: 'To: Festival Volunteers / From: Diane Fox', html: `<p>Hello volunteers,</p><p>Thank you for signing up. Please check your assigned shifts below. Each volunteer will receive a free ticket for the fireworks cruise as a thank-you.</p><p>Shift A: July 19, 10 A.M.–4 P.M. — Information booth<br>Shift B: July 20, 2 P.M.–8 P.M. — Seafood market<br>Shift C: July 21, 4 P.M.–10 P.M. — Pier entrance</p>` },
  { type: 'Text Message', title: 'From: Sam Lee to Diane Fox', html: `<p>Hi Diane, I'm on Shift C, but I'd really like to see the fireworks from the cruise. Could I switch to a different shift? I'm free all weekend.</p>` }], qs: [
  ['Why was the festival not held for two years?', ['Lack of funding', 'Pier repairs', 'Bad weather', 'Low attendance'], 1, 'pier repairs.', 'detail'],
  ['What will volunteers receive?', ['A T-shirt', 'A cruise ticket', 'A meal voucher', 'A cash payment'], 1, 'free ticket for the fireworks cruise.', 'detail'],
  ['Why does Mr. Lee want to change shifts?', ['His shift is during the fireworks.', 'He will be out of town.', 'He prefers the market.', 'He is too busy on Friday.'], 0, '불꽃놀이=마지막 날(7/21), Shift C=7/21 밤. 연계.', 'link'],
  ['Where would Mr. Lee work on his current shift?', ['Information booth', 'Seafood market', 'Pier entrance', 'Cruise ship'], 2, 'Shift C — Pier entrance.', 'detail'],
  ['How much do cruise tickets cost for non-volunteers?', ['Free', '$20', '$40', '$60'], 2, '$40.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Invoice', title: 'Swift Print — Invoice #7742', html: `<table><tr><th>Item</th><th>Qty</th><th>Price</th></tr><tr><td>Business cards</td><td>500</td><td>$45</td></tr><tr><td>Brochures (color)</td><td>200</td><td>$180</td></tr><tr><td>Posters (large)</td><td>20</td><td>$120</td></tr><tr><td colspan="2">Rush fee</td><td>$30</td></tr><tr><td colspan="2"><b>Total</b></td><td><b>$375</b></td></tr></table>` },
  { type: 'E-mail', title: 'To: Swift Print / From: Leah Martin', html: `<p>Hello,</p><p>I received my order today, along with invoice #7742. Everything looks great, but I didn't request rush delivery — I was told the standard five-day service would be fine. Also, I only ordered 10 posters, not 20, although I did receive 20. Could you correct the invoice? I'm happy to return the extra posters.</p><p>Leah Martin</p>` },
  { type: 'E-mail', title: 'To: Leah Martin / From: Swift Print', html: `<p>Dear Ms. Martin,</p><p>We apologize for the errors. We've removed the rush fee and charged you for only 10 posters. Please keep the extra posters at no charge. A corrected invoice is attached.</p>` }], qs: [
  ['What problem does Ms. Martin mention?', ['Items were damaged.', 'She was charged incorrectly.', 'Her order was late.', 'Colors were wrong.'], 1, '잘못된 청구.', 'detail'],
  ['How much did 20 posters cost on the original invoice?', ['$30', '$45', '$120', '$180'], 2, '$120.', 'detail'],
  ['What will Ms. Martin most likely pay now?', ['$285', '$315', '$345', '$375'], 0, '375 − 30(rush) − 60(포스터 10장) = 285. 연계.', 'link'],
  ['What does Swift Print tell Ms. Martin to do with the extra posters?', ['Return them', 'Keep them', 'Pay for them', 'Recycle them'], 1, 'keep at no charge.', 'detail'],
  ['What is attached to the second e-mail?', ['A coupon', 'A corrected invoice', 'A catalog', 'A receipt'], 1, 'corrected invoice.', 'detail'] ] },
],
});
window.MOCKS = MOCKS;
