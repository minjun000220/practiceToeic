/* 실전 모의고사 5회 */
var MOCKS = window.MOCKS || [];
MOCKS.push({
id: 'm5', title: '실전 모의고사 5회', lv: 2, desc: '의료·IT·공공기관 상황 중심 · 중상 난이도 (목표 750~850)',
p2: [
['Where\'s the closest place to get a coffee?', ['There\'s a café in the lobby.', 'Two sugars, please.', 'It closes at six.'], 0, 'Where → 장소.', 'Where', 1],
['Who\'s presenting the sales figures today?', ['I thought you were.', 'They went up by ten percent.', 'In the boardroom.'], 0, 'Who → 되묻기(간접).', 'Who', 3],
['When will the new printer be delivered?', ['Sometime this afternoon.', 'In the copy room.', 'A color printer.'], 0, 'When → 시점.', 'When', 1],
['Why did the shipment come back?', ['The address was incorrect.', 'Ship it by Friday.', 'It came by truck.'], 0, 'Why → 이유.', 'Why', 1],
['How was your flight from Tokyo?', ['A little bumpy, but fine.', 'About twelve hours.', 'I fly every month.'], 0, 'How(경험) → 상태.', 'How', 2],
['Would you mind turning down the music?', ['Oh, sorry. Is that better?', 'It\'s my favorite song.', 'I don\'t mind at all, it\'s jazz.'], 0, '요청 → 응함.', '제안·요청', 2],
['Why don\'t we hire a temporary assistant?', ['That\'s what I was thinking.', 'Because she\'s temporary.', 'A higher salary.'], 0, '제안 → 동의.', '제안·요청', 1],
['Hasn\'t the conference room been cleaned yet?', ['The cleaning crew is on its way.', 'It\'s a clean design.', 'Yes, the room is large.'], 0, '부정 의문 → 오는 중.', '부정·부가 의문문', 2],
['Do you want to pay by card or in cash?', ['Card, please.', 'Yes, I want to.', 'It\'s fifty dollars.'], 0, '선택 → 카드.', '선택 의문문', 1],
['The quarterly meeting has been moved to Friday.', ['I\'ll update my calendar.', 'It was a good meeting.', 'Move the chairs.'], 0, '평서문 → 조치.', '평서문', 1],
['What did you think of the new logo?', ['It\'s much more modern.', 'I think it\'s Tuesday.', 'In the marketing office.'], 0, 'What → 의견.', 'Which·What', 1],
['How soon can you start?', ['As early as next Monday.', 'It was a soon start.', 'For six months.'], 0, 'How soon → 시점.', 'How', 2],
['Which train goes to the airport?', ['The red line, platform two.', 'It goes fast.', 'I trained for it.'], 0, 'Which → 특정 노선.', 'Which·What', 1],
['You\'ve read the safety manual, haven\'t you?', ['I\'m halfway through it.', 'Yes, it\'s a manual car.', 'Safety first.'], 0, '부가 의문 → 절반 읽음.', '부정·부가 의문문', 2],
['Could you lend me your calculator?', ['I\'m using it right now.', 'I calculated it.', 'Lend me a hand.'], 0, '요청 → 거절(간접).', '제안·요청', 2],
['Where are the visitor badges kept?', ['Ask security.', 'For all visitors.', 'Yes, keep them.'], 0, 'Where → 경비에게 물어라(간접).', 'Where', 2],
['Has the board made a decision on the merger?', ['They\'ll announce it next week.', 'A merger agreement.', 'The board is wooden.'], 0, '여부 → 다음 주 발표.', '일반 의문문', 2],
['Are you attending the workshop on Thursday?', ['I\'m on vacation that day.', 'The workshop was helpful.', 'Thirsty? Have some water.'], 0, '여부 → 휴가(간접 거절).', '일반 의문문', 2],
['The air conditioning is too cold in here.', ['I\'ll adjust the temperature.', 'It\'s a cold drink.', 'Yes, it\'s new.'], 0, '평서문 → 조치.', '평서문', 1],
['When do you expect the results?', ['Hopefully by the end of the week.', 'I expected that.', 'In the lab.'], 0, 'When → 시점.', 'When', 1],
['Can you show me how to use the new database?', ['Sure, do you have a few minutes now?', 'It shows the data.', 'I used it yesterday.'], 0, '요청 → 수락.', '제안·요청', 1],
['Who approved the vacation request?', ['It\'s still pending.', 'For two weeks.', 'Yes, it\'s approved.'], 0, 'Who → 아직 대기(간접).', 'Who', 2],
['Isn\'t Mr. Gomez supposed to be here by now?', ['His flight was delayed.', 'He supposed so.', 'Here you are.'], 0, '부정 의문 → 지연 이유.', '부정·부가 의문문', 2],
['We should probably reorder some supplies.', ['I put in an order this morning.', 'They\'re in order.', 'The supply is high.'], 0, '평서문(제안) → 이미 함.', '평서문', 3],
['Is it cheaper to rent equipment or buy it?', ['That depends on how long we need it.', 'Yes, it\'s cheap.', 'We bought it last year.'], 0, '선택 → 조건에 따라.', '선택 의문문', 3],
],
p3: [
{ lv: 1, s: `M: Good morning. I'd like to pick up a prescription for Paul Rogers.
W: Sure. Can I see some identification?
M: Here's my driver's license.
W: Thank you. Your prescription is ready. Do you have any questions about the medication?
M: Yes, should I take it with food?`, q: [
  ['Where most likely are the speakers?', ['At a pharmacy', 'At a bank', 'At a restaurant', 'At a library'], 0, 'prescription.'],
  ['What does the woman ask for?', ['Identification', 'A credit card', 'A doctor\'s note', 'A phone number'], 0, 'identification.'],
  ['What does the man ask about?', ['How to take a medicine', 'The price', 'Store hours', 'Parking'], 0, 'take it with food?'] ] },
{ lv: 2, s: `W: Hi, Alex. Did you get a chance to look at the draft of the press release?
M: I did. It looks good, but the date of the product launch is wrong. It should be March 15, not March 5.
W: Oh, thanks for catching that. I'll fix it right away.
M: Also, could you add a quote from our CEO? That would make it more interesting.`, q: [
  ['What are the speakers discussing?', ['A press release', 'A sales report', 'A job posting', 'A contract'], 0, 'press release.'],
  ['What mistake does the man point out?', ['An incorrect date', 'A spelling error', 'A wrong price', 'A missing name'], 0, 'March 15, not 5.'],
  ['What does the man suggest adding?', ['A quote from the CEO', 'A photo', 'A chart', 'A website link'], 0, 'quote from CEO.'] ] },
{ lv: 2, s: `M: Hello, I'm calling to ask about volunteering at the city hospital.
W: Thank you for your interest. We're looking for volunteers to help at the information desk and in the gift shop.
M: I'm available on weekends. Is that OK?
W: Yes, weekends are actually when we need the most help. You'll need to attend a two-hour orientation first.`, q: [
  ['Why is the man calling?', ['To volunteer', 'To make an appointment', 'To visit a patient', 'To apply for a job'], 0, 'volunteering.'],
  ['What does the woman say about weekends?', ['Help is most needed then.', 'The hospital is closed.', 'Volunteers are not needed.', 'There is a waiting list.'], 0, 'need the most help.'],
  ['What must the man do first?', ['Attend an orientation', 'Get a health check', 'Submit references', 'Buy a uniform'], 0, 'two-hour orientation.'] ] },
{ lv: 2, s: `W: Excuse me, I bought this laptop here two weeks ago, and the battery only lasts about an hour.
M: That's unusual. It's still under warranty, so we can send it to the manufacturer for repair.
W: How long will that take? I need it for work.
M: About ten days. But we can lend you a laptop in the meantime.`, q: [
  ['What problem does the woman have?', ['A laptop battery does not last long.', 'A screen is cracked.', 'A charger is missing.', 'The keyboard is broken.'], 0, 'battery lasts an hour.'],
  ['What does the man say about the laptop?', ['It is under warranty.', 'It is an old model.', 'It cannot be repaired.', 'It was a display model.'], 0, 'under warranty.'],
  ['What does the man offer?', ['A loaner laptop', 'A full refund', 'A discount', 'A new battery'], 0, 'lend you a laptop.'] ] },
{ lv: 3, s: `M: Valerie, I just heard that the city approved our application for the outdoor seating area.
W: That's great news! We can finally put tables on the sidewalk.
M: There's one condition, though. We have to remove them by ten every night.
W: That's fine. We close at nine thirty on weekdays anyway.
M: Not on weekends, though. We'll need to adjust our weekend hours.`, q: [
  ['What has the city approved?', ['Outdoor seating', 'A new menu', 'A building expansion', 'A liquor license'], 0, 'outdoor seating area.'],
  ['What condition does the man mention?', ['Tables must be removed by 10 P.M.', 'A fee must be paid.', 'Only four tables are allowed.', 'Umbrellas are required.'], 0, 'remove by ten.'],
  ['What does the man imply about weekends?', ['The restaurant stays open past ten.', 'The restaurant is closed.', 'Sales are low.', 'Staff are unavailable.'], 0, '주말엔 10시 이후 영업 → 조정 필요.'] ] },
{ lv: 2, s: `W: Hi, I'm looking for a book called "The Silent Coast." Do you have it?
M: Let me check. We sold our last copy yesterday, but I can order one for you. It should arrive by Thursday.
W: That would be great. Do I have to pay now?
M: No, you can pay when you pick it up. I just need your name and phone number.`, q: [
  ['Where most likely are the speakers?', ['At a bookstore', 'At a library', 'At a publishing house', 'At a post office'], 0, 'order a book.'],
  ['When will the item arrive?', ['Today', 'Tomorrow', 'By Thursday', 'Next week'], 2, 'by Thursday.'],
  ['What does the man ask for?', ['Contact details', 'A deposit', 'An ID', 'A membership card'], 0, 'name and phone number.'] ] },
{ lv: 3, s: `W: Thanks for joining, Brian, Kate. Our new mobile banking app launches next month, and we need to promote it.
M: What about offering a cash bonus to customers who sign up in the first month?
W2: That could be expensive. Maybe we could give them free access to premium features for three months instead.
W: I like that. It wouldn't cost us much, and they might continue paying after the trial.
M: Fair enough. I'll draft a promotion plan based on that.`, q: [
  ['What are the speakers discussing?', ['Promoting a mobile app', 'Opening a new branch', 'Hiring staff', 'Updating a website'], 0, 'promote the app.'],
  ['Why does Kate disagree with the man\'s idea?', ['It could cost too much.', 'It is too complicated.', 'It is illegal.', 'Customers dislike it.'], 0, 'could be expensive.'],
  ['What will the man do next?', ['Draft a plan', 'Contact customers', 'Test the app', 'Meet the CEO'], 0, 'draft a promotion plan.'] ] },
{ lv: 2, s: `M: Hi, I'm here to see Ms. Park in accounting. I'm from Delta Office Supplies.
W: Do you have an appointment?
M: Yes, at eleven. I'm here to show her our new line of office chairs.
W: Please have a seat. I'll let her know you're here. Would you like some water while you wait?`, q: [
  ['Who most likely is the man?', ['A salesperson', 'A new employee', 'An accountant', 'A delivery driver'], 0, '제품 소개하러 온 업체 직원.'],
  ['What will the man show Ms. Park?', ['Office chairs', 'Software', 'Printers', 'Desks'], 0, 'office chairs.'],
  ['What does the woman offer?', ['Some water', 'A brochure', 'A parking pass', 'A tour'], 0, 'water.'] ] },
{ lv: 3, s: `W: Mr. Adams, I've finished reviewing the safety inspection report for the factory.
M: How did we do?
W: Most areas passed, but two fire exits were blocked by boxes.
M: That's a serious issue. Who's responsible for that area?
W: The shipping department. I've already asked their manager to clear the exits by the end of the day.
M: Good. Let's also schedule a safety training session for that team.`, q: [
  ['What problem was found during the inspection?', ['Fire exits were blocked.', 'Machines were broken.', 'Lights were not working.', 'Workers lacked helmets.'], 0, 'two fire exits blocked.'],
  ['Which department is responsible for the problem?', ['Shipping', 'Production', 'Maintenance', 'Sales'], 0, 'shipping department.'],
  ['What does the man want to do?', ['Schedule safety training', 'Hire inspectors', 'Close the factory', 'Move the boxes himself'], 0, 'safety training session.'] ] },
{ lv: 2, s: `M: Excuse me, does this train stop at Central Station?
W: No, this is an express. It goes directly to the airport.
M: Oh, no. I need to get to Central Station for a meeting.
W: You can get off at the next stop and take the local train back. It runs every ten minutes.`, q: [
  ['What is the man\'s problem?', ['He is on the wrong train.', 'He lost his ticket.', 'He missed his flight.', 'His train is delayed.'], 0, '급행에 탐.'],
  ['Where does the man need to go?', ['To Central Station', 'To the airport', 'To a hotel', 'To his office'], 0, 'Central Station.'],
  ['What does the woman suggest?', ['Changing trains', 'Taking a taxi', 'Calling the meeting organizer', 'Waiting at the airport'], 0, 'local train back.'] ] },
{ lv: 3, g: `<table><tr><th>Speaker</th><th>Topic</th><th>Time</th></tr><tr><td>J. Owens</td><td>Cloud Security</td><td>9:00</td></tr><tr><td>M. Ito</td><td>Data Analytics</td><td>10:30</td></tr><tr><td>R. Silva</td><td>Mobile Design</td><td>1:00</td></tr><tr><td>A. Grant</td><td>AI in Business</td><td>2:30</td></tr></table>`, s: `W: Hi, Dev. Are you going to any sessions at the tech conference tomorrow?
M: Definitely the one on AI in business. That's my main reason for going.
W: I'm interested in that too, but I have a client call in the afternoon.
M: Too bad. Maybe I can take notes for you.
W: That would be great. I'll go to the data analytics session in the morning.`, q: [
  ['Look at the graphic. What time will the man attend his main session?', ['9:00', '10:30', '1:00', '2:30'], 3, 'AI in Business → 2:30.'],
  ['Why can\'t the woman attend that session?', ['She has a client call.', 'She is giving a talk.', 'She has a flight.', 'It is full.'], 0, 'client call in the afternoon.'],
  ['What does the man offer to do?', ['Take notes', 'Record the session', 'Introduce the speaker', 'Buy her a ticket'], 0, 'take notes for you.'] ] },
{ lv: 2, s: `W: Hello, I'd like to book a table for six people this Saturday at seven.
M: Let me check. I'm sorry, we're fully booked at seven. Would six or eight thirty work?
W: Eight thirty is fine. Also, one of our guests uses a wheelchair.
M: No problem. I'll reserve a table near the entrance where there's more space.`, q: [
  ['Why is the woman calling?', ['To make a reservation', 'To order food', 'To complain', 'To apply for a job'], 0, 'book a table.'],
  ['What time will the woman most likely arrive?', ['6:00', '7:00', '7:30', '8:30'], 3, '8:30.'],
  ['What does the man say he will do?', ['Reserve a table near the entrance', 'Offer a free dessert', 'Send a menu', 'Call back later'], 0, 'near the entrance.'] ] },
{ lv: 3, s: `M: Hi, Jenna. How did the job fair go yesterday?
W: Really well. We talked to over a hundred candidates, and about twenty seemed like strong fits for the engineering positions.
M: That's more than we expected. When will the interviews start?
W: Next week. But we'll need more interviewers. Would you be willing to help?
M: I can probably do a few on Wednesday.`, q: [
  ['What event took place yesterday?', ['A job fair', 'A product launch', 'A training session', 'A board meeting'], 0, 'job fair.'],
  ['What does the woman say about the candidates?', ['Many were promising.', 'Few attended.', 'Most were students.', 'They were all hired.'], 0, '20명이 적합.'],
  ['What does the man agree to do?', ['Conduct some interviews', 'Organize another fair', 'Review résumés', 'Write job descriptions'], 0, 'a few on Wednesday.'] ] },
],
p4: [
{ lv: 1, t: '안내 방송', s: `Welcome aboard the Coastal Express bus to San Diego. Our trip will take about two and a half hours, with one fifteen-minute rest stop in Oceanside. Free Wi-Fi is available on board — the password is posted above the driver's seat. Please keep the aisle clear of bags at all times. We hope you enjoy the ride.`, q: [
  ['Where is the announcement being made?', ['On a bus', 'On a train', 'On a plane', 'On a boat'], 0, 'bus to San Diego.'],
  ['Where will the rest stop be?', ['In Oceanside', 'In San Diego', 'In Los Angeles', 'At the airport'], 0, 'Oceanside.'],
  ['What are listeners asked to do?', ['Keep the aisle clear', 'Turn off phones', 'Wear seat belts', 'Show tickets'], 0, 'aisle clear.'] ] },
{ lv: 2, t: '전화 메시지', s: `Good afternoon, Ms. Baker. This is Tom from Evergreen Landscaping. I'm calling about the garden design you requested. I've finished the plan, and I think you'll love it. It includes a small fountain and a stone path. The estimated cost is a little higher than we discussed, mainly because of the fountain. I'd like to go over it with you in person. Are you free on Thursday afternoon?`, q: [
  ['What type of business does the speaker work for?', ['A landscaping company', 'A construction firm', 'A flower shop', 'A real estate agency'], 0, 'Evergreen Landscaping.'],
  ['Why is the cost higher than expected?', ['Because of a fountain', 'Because of labor costs', 'Because of the weather', 'Because of new trees'], 0, 'because of the fountain.'],
  ['What does the speaker want to do?', ['Meet with the listener', 'Start work immediately', 'Send an invoice', 'Change the design'], 0, 'go over it in person.'] ] },
{ lv: 2, t: '회의 발언', s: `Good morning, team. I want to update you on the website redesign. The new design is almost finished, and we plan to launch it on April 1. Before then, we need every department to review the pages related to their work and check for errors. Please send your comments to Lisa Chen by March 20. After the launch, we'll monitor customer feedback for a month before making any further changes.`, q: [
  ['What is the speaker mainly discussing?', ['A website redesign', 'A new product', 'A training plan', 'A budget'], 0, 'website redesign.'],
  ['What are departments asked to do?', ['Review web pages', 'Write new content', 'Test the app', 'Attend training'], 0, 'review pages.'],
  ['When is the deadline for comments?', ['March 1', 'March 20', 'April 1', 'May 1'], 1, 'March 20.'] ] },
{ lv: 3, t: '뉴스', s: `In health news, a new study from Lakeshore University suggests that office workers who take short walks every hour are more productive than those who stay seated all day. Researchers followed two hundred employees for six months. Those who took five-minute walks reported less fatigue and completed tasks faster. The study's lead author recommends that companies encourage regular breaks, adding that the benefits seem to outweigh the time lost.`, q: [
  ['What did the study examine?', ['The effects of short walks', 'Office lighting', 'Healthy diets', 'Working from home'], 0, 'short walks every hour.'],
  ['How long did the study last?', ['One month', 'Three months', 'Six months', 'One year'], 2, 'six months.'],
  ['What does the lead author recommend?', ['Encouraging regular breaks', 'Longer workdays', 'Standing desks', 'Daily exercise classes'], 0, 'encourage regular breaks.'] ] },
{ lv: 2, t: '광고', s: `Looking for a reliable car without the high price? Come to Sunrise Motors, where every used car is inspected by our certified mechanics before it goes on sale. We offer flexible payment plans and a free one-year warranty on all vehicles. This weekend only, take a test drive and receive a free tank of gas. Sunrise Motors — quality you can trust.`, q: [
  ['What is being advertised?', ['A used car dealership', 'A repair shop', 'A gas station', 'A driving school'], 0, 'used car.'],
  ['What is offered with all vehicles?', ['A one-year warranty', 'Free insurance', 'Free maintenance', 'A discount'], 0, 'free one-year warranty.'],
  ['What will customers receive this weekend?', ['A free tank of gas', 'A car wash', 'A gift card', 'A discount'], 0, 'free tank of gas.'] ] },
{ lv: 3, t: '사내 공지', s: `Attention, all staff. As you know, our annual charity run is coming up on October 5. This year, we're raising money for the children's hospital. So far, eighty employees have signed up, which is great, but we're hoping to reach one hundred. Remember, you don't have to run the whole course — walking is perfectly fine. Registration closes this Friday. And by the way, the department with the most participants gets a free lunch.`, q: [
  ['What is the purpose of the event?', ['To raise money for a hospital', 'To celebrate an anniversary', 'To promote health insurance', 'To welcome new staff'], 0, 'children\'s hospital.'],
  ['Why does the speaker say, "walking is perfectly fine"?', ['To encourage more people to join', 'To change the route', 'To warn about injuries', 'To explain a rule change'], 0, '참여 독려.'],
  ['What will the department with the most participants receive?', ['A free lunch', 'A trophy', 'Extra vacation', 'Cash'], 0, 'free lunch.'] ] },
{ lv: 2, t: '견학 안내', s: `Welcome to Castle Rock National Park. I'm Ranger Ellis. Today's hike is about five kilometers and will take around three hours. We'll stop at Eagle Point, where you'll have an amazing view of the valley. Please stay on the marked trails and don't feed the wildlife. Make sure you have enough water — there's nowhere to refill along the way. Let's get started.`, q: [
  ['Who is the speaker?', ['A park ranger', 'A tour bus driver', 'A photographer', 'A hotel guide'], 0, 'Ranger Ellis.'],
  ['What will happen at Eagle Point?', ['Listeners will enjoy a view.', 'Lunch will be served.', 'A ranger will give a talk.', 'The hike will end.'], 0, 'amazing view.'],
  ['Why should listeners bring enough water?', ['There is no place to refill.', 'It is very hot.', 'The hike is long.', 'Water is expensive.'], 0, 'nowhere to refill.'] ] },
{ lv: 3, t: '전화 메시지', s: `Hi, this is Natalie Ward from Crown Hotel's events department. I'm calling about your company's conference next month. Unfortunately, the ballroom you reserved will be under renovation that week. We can offer you our Riverside Hall instead, which is slightly smaller but has a beautiful view. It holds a hundred and twenty people. I believe you mentioned about a hundred guests. To make up for the change, we'll include free coffee breaks for both days.`, q: [
  ['Why is the speaker calling?', ['To report a change in venue', 'To confirm a payment', 'To cancel a conference', 'To advertise a new hall'], 0, 'ballroom 공사로 장소 변경.'],
  ['What does the speaker imply about Riverside Hall?', ['It is big enough for the event.', 'It is more expensive.', 'It is far away.', 'It is outdoors.'], 0, '120명 수용 > 100명.'],
  ['What will the hotel provide for free?', ['Coffee breaks', 'Lunch', 'Parking', 'Room upgrades'], 0, 'free coffee breaks.'] ] },
{ lv: 2, t: '라디오 방송', s: `You're listening to City FM. This weekend, the Downtown Jazz Festival returns to Riverside Plaza. Over twenty bands will perform on three stages from Friday evening to Sunday night. Admission is free, but seating is limited, so bring a blanket or a chair. Food trucks will be on site all weekend. For a full schedule, visit our website. Now, back to the music.`, q: [
  ['What event is being described?', ['A jazz festival', 'A food fair', 'A film festival', 'A sports event'], 0, 'Jazz Festival.'],
  ['What are listeners advised to bring?', ['A blanket or chair', 'Cash', 'Tickets', 'Umbrellas'], 0, 'blanket or chair.'],
  ['Where can listeners find the schedule?', ['On a website', 'In a newspaper', 'At the plaza', 'By calling the station'], 0, 'our website.'] ] },
{ lv: 3, t: '연설', s: `Thank you all for being here. As the founder of Bright Minds Tutoring, it's my honor to celebrate our tenth anniversary with you. We started with just three tutors in a small rented room. Today, we have over two hundred tutors in fifteen cities and have helped more than thirty thousand students. None of this would have been possible without our dedicated staff. To show our appreciation, every employee will receive an extra day of paid vacation this year.`, q: [
  ['What is being celebrated?', ['A company\'s anniversary', 'A new branch', 'A student award', 'A retirement'], 0, 'tenth anniversary.'],
  ['How many tutors did the company start with?', ['Three', 'Fifteen', 'Two hundred', 'Thirty'], 0, 'three tutors.'],
  ['What will employees receive?', ['An extra day of vacation', 'A bonus', 'A gift card', 'A dinner'], 0, 'extra day of paid vacation.'] ] },
],
p5: [
['The new employee was very ------- about learning the job.', ['enthusiastic', 'enthusiasm', 'enthusiastically', 'enthuse'], 0, 'be 보어 → 형용사.', 'pos', 1],
['The manager ------- the report before sending it to the client.', ['reviewed', 'review', 'reviewing', 'to review'], 0, '과거 동사.', 'tense', 1],
['Please return the books ------- the due date.', ['before', 'during', 'since', 'among'], 0, '~전에.', 'prep', 1],
['Our office will be closed ------- the holidays.', ['during', 'while', 'when', 'since'], 0, '명사 → during.', 'prep', 1],
['The presentation was ------- interesting than I expected.', ['more', 'most', 'much', 'very'], 0, '비교급 more.', 'compare', 1],
['------- of the employees has a parking space.', ['Each', 'All', 'Both', 'Many'], 0, 'Each of + 단수 동사 has.', 'det', 1],
['The company will hire ------- staff next month.', ['additional', 'addition', 'additionally', 'add'], 0, '명사 수식 형용사.', 'pos', 1],
['Mr. Chen is the person ------- you should talk to.', ['whom', 'which', 'whose', 'what'], 0, '사람 목적격.', 'relative', 1],
['The seminar ------- for next Tuesday has been canceled.', ['scheduled', 'scheduling', 'schedules', 'to schedule'], 0, '예정된 → 과거분사.', 'participle', 1],
['The hotel offers a ------- view of the ocean.', ['spectacular', 'spectacle', 'spectacularly', 'spectate'], 0, '명사 수식 형용사.', 'pos', 1],
['The company has ------- reduced its energy consumption.', ['significantly', 'significant', 'significance', 'signify'], 0, '동사 수식 부사.', 'pos', 2],
['The new manager is responsible ------- training all new staff.', ['for', 'to', 'with', 'of'], 0, 'responsible for.', 'prep', 1],
['------- the meeting ran late, we missed the last train.', ['Because', 'Because of', 'Due to', 'Owing to'], 0, '절 → Because.', 'conj', 2],
['The CEO wants all managers ------- the new policy.', ['to implement', 'implement', 'implementing', 'implemented'], 0, 'want + O + to-v.', 'verbal', 2],
['The applicants ------- by the hiring committee next week.', ['will be interviewed', 'will interview', 'interviewed', 'are interviewing'], 0, '미래 수동.', 'voice', 2],
['Ms. Davis has been working here ------- she graduated.', ['since', 'for', 'during', 'from'], 0, 'since + 절.', 'conj', 2],
['The report must be submitted no ------- than Friday.', ['later', 'late', 'latest', 'lately'], 0, 'no later than: 늦어도.', 'compare', 2],
['The marketing campaign was ------- successful that it was extended.', ['so', 'such', 'too', 'very'], 0, 'so 형용사 that.', 'adverb', 2],
['Please let me know ------- you will attend the conference.', ['whether', 'what', 'which', 'that'], 0, '~인지 아닌지 → whether.', 'nounclause', 2],
['The factory\'s new machines are ------- more efficient than the old ones.', ['far', 'very', 'so', 'too'], 0, '비교급 강조 far.', 'compare', 2],
['We need to find a ------- solution to this problem.', ['practical', 'practice', 'practically', 'practicing'], 0, '명사 수식 형용사.', 'pos', 2],
['The board ------- the proposal if it had been submitted earlier.', ['would have approved', 'would approve', 'approved', 'had approved'], 0, '가정법 과거완료.', 'subjunctive', 3],
['------- in 1995, the company now employs over 5,000 people.', ['Founded', 'Founding', 'Found', 'To found'], 0, '분사구문(수동).', 'participle', 3],
['The new policy will ------- all employees, regardless of position.', ['apply to', 'apply for', 'apply with', 'apply on'], 0, 'apply to: ~에 적용되다.', 'vocab', 2],
['Under no circumstances ------- confidential documents be removed from the office.', ['should', 'do', 'are', 'have'], 0, '부정어 도치 → should.', 'subjunctive', 3],
['The shipment arrived ------- than we had expected.', ['sooner', 'soon', 'soonest', 'more soon'], 0, '비교급 sooner.', 'compare', 2],
['Customers can ------- their reward points for discounts.', ['redeem', 'refund', 'retain', 'reserve'], 0, 'redeem points: 포인트를 사용하다.', 'vocab', 3],
['The survey was sent to customers ------- had purchased the product.', ['who', 'which', 'whose', 'whom'], 0, '주격 who.', 'relative', 1],
['------- the sales figures improve, we will have to reduce costs.', ['Unless', 'If', 'Because', 'Although'], 0, '~하지 않으면 → Unless.', 'conj', 2],
['The technician\'s advice was ------- helpful in solving the problem.', ['extremely', 'extreme', 'extremity', 'extremes'], 0, '형용사 수식 부사.', 'adverb', 1],
],
p6: [
{ lv: 2, type: 'E-mail', title: 'Subject: Library Card Renewal', text: `<p>Dear Mr. Carter,</p>
<p>Our records show that your library card will {1} on June 30. To continue borrowing books and using our online resources, please renew your card before this date.</p>
<p>You can renew your card online, by phone, or in person at any branch. {2}. Renewal is free for residents of Oakton County.</p>
<p>{3} you have any questions, please contact us at 555-0110. We look forward to {4} you.</p>`, qs: [
  [['expire', 'expiration', 'expired', 'expiring'], 0, 'will + 동사원형.', '문법'],
  [['If you renew in person, please bring proof of your current address', 'Our library has 50,000 books', 'Late fees have increased', 'The library café closes at 5 P.M.'], 0, '갱신 방법 관련 추가 안내.', '문장 삽입'],
  [['Should', 'Unless', 'Despite', 'Whether'], 0, 'If you should → Should 도치.', '문법'],
  [['continuing to serve', 'continue serving', 'continued serving', 'continues to serve'], 0, 'look forward to -ing.', '문법'] ] },
{ lv: 2, type: 'Notice', title: 'Attention: Tenants of Lakeside Tower', text: `<p>Please be advised that the main elevator will be out of service from Monday, August 12, through Wednesday, August 14, {1} new safety equipment is installed.</p>
<p>During this time, tenants may use the service elevator located at the back of the building. {2}. We understand that this may cause some delays, especially during busy morning hours.</p>
<p>We apologize for the {3} and thank you for your patience. For any questions, please contact the building manager's {4}.</p>`, qs: [
  [['while', 'during', 'for', 'because of'], 0, '절 → while.', '문법'],
  [['It can be accessed through the door next to the mailroom', 'The building was built in 1970', 'Rent is due on the first', 'The gym will close early'], 0, '서비스 엘리베이터 위치 안내.', '문장 삽입'],
  [['inconvenience', 'inconvenient', 'inconveniently', 'convenient'], 0, 'the + 명사.', '문법'],
  [['office', 'officer', 'official', 'officially'], 0, 'manager\'s office.', '어휘'] ] },
{ lv: 2, type: 'Advertisement', title: 'Join Our Team at Café Luna!', text: `<p>Café Luna, a popular coffee shop in downtown Riverside, is looking for friendly and {1} baristas to join our team.</p>
<p>No experience is necessary, as full training will be provided. {2}. We offer flexible schedules, free drinks during shifts, and opportunities for {3}.</p>
<p>Interested candidates should apply in person at our Main Street location {4} e-mail their résumé to jobs@cafeluna.com.</p>`, qs: [
  [['energetic', 'energy', 'energize', 'energetically'], 0, 'friendly and + 형용사.', '문법'],
  [['However, candidates must be available to work on weekends', 'Our coffee is imported from Brazil', 'The café was renovated in 2019', 'We have 30 tables'], 0, '경험 불필요 + 단, 주말 근무 가능해야.', '문장 삽입'],
  [['advancement', 'advance', 'advanced', 'advancing'], 0, 'for + 명사.', '문법'],
  [['or', 'and', 'but', 'nor'], 0, '방문 또는 이메일.', '문법'] ] },
{ lv: 3, type: 'Article', title: 'Tech Company Opens Training Center', text: `<p>Novatech Solutions opened a new training center in Brookdale on Thursday. The facility will offer free coding classes to local residents who are {1} in starting careers in technology.</p>
<p>"There is a growing demand for skilled programmers, and we want to help people in our community take advantage of {2} opportunities," said CEO Angela Ross. {3}.</p>
<p>Classes will be held in the evenings and on weekends so that working adults can attend. Graduates of the program will also be {4} to apply for positions at Novatech.</p>`, qs: [
  [['interested', 'interesting', 'interest', 'interestingly'], 0, 'be interested in.', '문법'],
  [['these', 'this', 'that', 'it'], 0, '복수 명사 → these.', '문법'],
  [['The first course, which begins next month, has already filled up', 'Novatech was founded in Seattle', 'Ms. Ross studied engineering', 'The building has four floors'], 0, '인기 근거.', '문장 삽입'],
  [['encouraged', 'encouraging', 'encourage', 'encouragement'], 0, 'be encouraged to.', '문법'] ] },
],
p7: [
{ lv: 1, ps: [{ type: 'Sign', title: 'Parking Notice', html: `<p><b>Visitor Parking Only</b></p><p>Maximum 2 hours, 8 A.M.–6 P.M., Monday to Friday. Vehicles parked longer than 2 hours will be towed at the owner's expense. Employee parking is available in Lot B.</p>` }], qs: [
  ['Who is this parking area for?', ['Visitors', 'Employees', 'Delivery trucks', 'Residents'], 0, 'Visitor Parking Only.', 'detail'],
  ['Where should employees park?', ['In Lot B', 'On the street', 'In the garage', 'Anywhere'], 0, 'Lot B.', 'detail'],
  ['What will happen to a visitor\'s car parked for three hours?', ['It may be towed.', 'It will be fined $10.', 'It will be moved to Lot B.', 'Nothing will happen.'], 0, '2시간 초과 시 견인.', 'infer'] ] },
{ lv: 1, ps: [{ type: 'Text Message Chain', title: '', html: `<p class="chat-line"><b>Mark Hill [8:45 A.M.]</b> My train is stuck outside the station. I'll be late for the 9:30 interview.</p>
<p class="chat-line"><b>Nina Shah [8:46 A.M.]</b> Do you want me to start it without you?</p>
<p class="chat-line"><b>Mark Hill [8:47 A.M.]</b> Would you? I'll join as soon as I can.</p>
<p class="chat-line"><b>Nina Shah [8:48 A.M.]</b> No problem. I have the candidate's résumé.</p>` }], qs: [
  ['What is Mr. Hill\'s problem?', ['He will be late.', 'He lost a résumé.', 'He is sick.', 'He forgot the time.'], 0, '열차 지연.', 'detail'],
  ['At 8:47 A.M., what does Mr. Hill mean when he writes, "Would you?"', ['He accepts Ms. Shah\'s offer.', 'He is asking for a résumé.', 'He wants to reschedule.', 'He is surprised.'], 0, '제안 수락.', 'intent'] ] },
{ lv: 2, ps: [{ type: 'Advertisement', title: 'Summer Sale at HomeStyle', html: `<p>Get ready for summer with big savings on outdoor furniture! Patio sets, umbrellas, and grills are up to 40% off. Plus, receive a free cushion set with any purchase over $300. Sale ends July 31. Free delivery within 20 miles.</p>` }], qs: [
  ['What is being sold?', ['Outdoor furniture', 'Kitchen appliances', 'Clothing', 'Office supplies'], 0, 'outdoor furniture.', 'detail'],
  ['What will customers who spend over $300 receive?', ['A free cushion set', 'Free delivery', 'A grill', 'A gift card'], 0, 'free cushion set.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'E-mail', title: 'Subject: Thank You', html: `<p>Dear Dr. Weber,</p><p>Thank you for speaking at our annual nursing conference last week. Your presentation on patient communication was the highest-rated session of the event. Many attendees asked if you would be willing to share your slides. If so, we would be happy to post them on our website. We hope you will consider joining us again next year.</p><p>Warm regards,<br>Linda Park, Conference Organizer</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To thank a speaker', 'To invite a speaker', 'To request a payment', 'To cancel a session'], 0, '감사.', 'purpose'],
  ['What does Ms. Park ask Dr. Weber about?', ['Sharing her slides', 'Writing an article', 'Lowering her fee', 'Changing the date'], 0, 'share your slides.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Memo', title: 'To: All Employees / From: IT Department', html: `<p>Our e-mail system will be upgraded this Saturday from 10 P.M. to 4 A.M. — [1] — During this time, you will not be able to send or receive e-mails. — [2] — After the upgrade, you will be asked to create a new password when you log in for the first time. — [3] — Passwords must be at least 12 characters long and include a number. — [4] —</p>` }], qs: [
  ['What will happen on Saturday night?', ['An e-mail system upgrade', 'A power outage', 'A security inspection', 'An office move'], 0, 'e-mail system upgraded.', 'purpose'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Any messages sent to you during the upgrade will be delivered once it is complete."', ['[1]', '[2]', '[3]', '[4]'], 1, '송수신 불가 직후 → [2].', 'insert'],
  ['What will employees need to do after the upgrade?', ['Create a new password', 'Reinstall software', 'Call IT', 'Restart computers'], 0, 'new password.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Article', title: 'Popular Restaurant Expands Hours', html: `<p>Mama Rosa's, the Italian restaurant known for its homemade pasta, will begin serving breakfast on weekends starting next month. The restaurant, which currently opens at 11 A.M., will now open at 8 A.M. on Saturdays and Sundays. The breakfast menu will feature Italian-style pastries and egg dishes. Owner Rosa Bianchi said the decision came after many customers asked for weekend breakfast options.</p>` }], qs: [
  ['What will Mama Rosa\'s begin doing?', ['Serving weekend breakfast', 'Delivering food', 'Opening a new location', 'Offering cooking classes'], 0, 'breakfast on weekends.', 'detail'],
  ['What time does the restaurant currently open?', ['8 A.M.', '10 A.M.', '11 A.M.', 'Noon'], 2, '11 A.M.', 'detail'],
  ['Why was the change made?', ['Customers requested it.', 'A new chef was hired.', 'Sales were falling.', 'Rent increased.'], 0, 'many customers asked.', 'detail'] ] },
{ lv: 2, ps: [{ type: 'Web Page', title: 'Sunnyvale Community Pool', html: `<p><b>Summer Hours (June 1–August 31)</b><br>Monday–Friday: 6 A.M.–8 P.M.<br>Saturday–Sunday: 8 A.M.–6 P.M.</p><p><b>Fees</b><br>Adults: $5 · Children (under 12): $2 · Seniors (65+): $3</p><p>Swimming lessons for children are offered Tuesdays and Thursdays at 4 P.M. Registration is required.</p>` }], qs: [
  ['When does the pool close on weekdays?', ['6 P.M.', '7 P.M.', '8 P.M.', '9 P.M.'], 2, '8 P.M.', 'detail'],
  ['How much would a family of two adults and one 10-year-old pay?', ['$10', '$12', '$13', '$15'], 1, '5+5+2 = 12.', 'infer'],
  ['What is required for swimming lessons?', ['Registration', 'A medical certificate', 'A swimsuit purchase', 'A membership card'], 0, 'Registration is required.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Letter', title: 'Dear Mr. Kowalski,', html: `<p>Thank you for your letter regarding the noise from the construction site next to your home. We understand that the early morning work has been disruptive.</p><p>Effective immediately, we have instructed our crews not to begin using heavy machinery before 8 A.M. on weekdays. No work will take place on weekends. We expect the project to be completed by the end of September.</p><p>We appreciate your patience.</p><p>Sincerely,<br>Henry Clark, Project Manager, Atlas Builders</p>` }], qs: [
  ['Why did Mr. Clark write the letter?', ['To respond to a complaint', 'To announce a new project', 'To request payment', 'To offer a job'], 0, '소음 민원 답변.', 'purpose'],
  ['What change has been made?', ['Heavy machinery will start later.', 'Work will stop entirely.', 'Weekend work will be added.', 'The site will move.'], 0, '8시 전 중장비 금지.', 'detail'],
  ['The word "disruptive" in paragraph 1, line 2, is closest in meaning to', ['disturbing', 'damaging', 'dangerous', 'dirty'], 0, '방해가 되는 → disturbing.', 'vocab'] ] },
{ lv: 2, ps: [{ type: 'Online Chat Discussion', title: '', html: `<p class="chat-line"><b>Diana Wells [2:15 P.M.]</b> The printer on the 3rd floor is out of order again.</p>
<p class="chat-line"><b>Kevin Lee [2:16 P.M.]</b> I reported it to IT this morning. They said a technician will come tomorrow.</p>
<p class="chat-line"><b>Diana Wells [2:17 P.M.]</b> I need to print 50 copies of the training manual by 4.</p>
<p class="chat-line"><b>Sara Kim [2:18 P.M.]</b> The one on the 5th floor is working fine. I just used it.</p>
<p class="chat-line"><b>Diana Wells [2:19 P.M.]</b> You're a lifesaver. Heading up now.</p>` }], qs: [
  ['What problem is being discussed?', ['A broken printer', 'A late report', 'A missing manual', 'A canceled training'], 0, 'printer out of order.', 'detail'],
  ['When will a technician come?', ['This afternoon', 'Tomorrow', 'Next week', 'At 4 P.M.'], 1, 'tomorrow.', 'detail'],
  ['At 2:19 P.M., what does Ms. Wells mean when she writes, "You\'re a lifesaver"?', ['She is grateful for the information.', 'She thinks Ms. Kim is a doctor.', 'She needs more help.', 'She will cancel the training.'], 0, '도움에 감사.', 'intent'],
  ['What will Ms. Wells most likely do next?', ['Go to the 5th floor', 'Call IT', 'Cancel the training', 'Buy a new printer'], 0, 'Heading up now.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Grocery Chain Launches Home Delivery', html: `<p>FreshWay Markets announced on Monday that it will begin offering same-day home delivery in all 45 of its stores. — [1] — Customers can place orders through the FreshWay app or website before 2 P.M. to receive their groceries the same evening. — [2] —</p><p>Delivery will be free for orders over $50; smaller orders will be charged a $5 fee. — [3] — The company has hired 300 new drivers to support the service. — [4] — FreshWay's competitors have offered similar services for several years.</p>` }], qs: [
  ['What is the article mainly about?', ['A new delivery service', 'A store opening', 'A price reduction', 'A new app design'], 0, '당일 배송.', 'purpose'],
  ['What is the deadline for same-day delivery?', ['Noon', '2 P.M.', '5 P.M.', '8 P.M.'], 1, 'before 2 P.M.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Members of the FreshWay loyalty program will receive free delivery on all orders."', ['[1]', '[2]', '[3]', '[4]'], 2, '배송비 안내 직후 → [3].', 'insert'],
  ['What is suggested about FreshWay?', ['It is late to offer delivery.', 'It is the largest grocery chain.', 'It plans to close stores.', 'It sells only organic food.'], 0, '경쟁사는 수년 전부터.', 'infer'] ] },
{ lv: 3, ps: [
  { type: 'Brochure', title: 'Maple Ridge Resort — Packages', html: `<table><tr><th>Package</th><th>Nights</th><th>Includes</th><th>Price</th></tr><tr><td>Weekend Escape</td><td>2</td><td>Breakfast</td><td>$320</td></tr><tr><td>Spa Retreat</td><td>2</td><td>Breakfast + 1 spa treatment</td><td>$450</td></tr><tr><td>Adventure Week</td><td>5</td><td>All meals + guided hikes</td><td>$980</td></tr><tr><td>Family Fun</td><td>3</td><td>Breakfast + kids' club</td><td>$600</td></tr></table>` },
  { type: 'E-mail', title: 'To: Maple Ridge Resort / From: Jessica Moore', html: `<p>Hello,</p><p>My husband and I are planning a two-night stay for our anniversary in October. We'd love to relax and would like to include a massage. We don't have children. Could you tell me which dates are available?</p><p>Jessica Moore</p>` }], qs: [
  ['Which package would best suit Ms. Moore?', ['Weekend Escape', 'Spa Retreat', 'Adventure Week', 'Family Fun'], 1, '2박 + 마사지 → Spa Retreat. 연계.', 'link'],
  ['How much will Ms. Moore most likely pay?', ['$320', '$450', '$600', '$980'], 1, 'Spa Retreat $450.', 'link'],
  ['Why is Ms. Moore planning a trip?', ['To celebrate an anniversary', 'To attend a conference', 'To visit family', 'To go hiking'], 0, 'anniversary.', 'detail'],
  ['What does Ms. Moore ask about?', ['Available dates', 'Prices', 'Parking', 'Restaurants'], 0, 'which dates are available.', 'detail'],
  ['Which package includes all meals?', ['Weekend Escape', 'Spa Retreat', 'Adventure Week', 'Family Fun'], 2, 'Adventure Week.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Notice', title: 'Employee Commuter Benefit', html: `<p>Effective January 1, employees who commute by public transportation are eligible for a monthly allowance of $80. Employees who bike to work will receive $40 per month, and secure bike storage is available in the basement. To apply, submit the commuter benefit form to HR by the 15th of the month to receive the benefit the following month.</p>` },
  { type: 'E-mail', title: 'To: HR / From: Ryan Cho', html: `<p>Hello,</p><p>I used to drive to work, but since moving closer to the office last month, I've been riding my bicycle every day. I submitted the commuter benefit form on February 20. When should I expect to receive the allowance? Also, where exactly is the bike storage room?</p><p>Ryan Cho</p>` }], qs: [
  ['How much will Mr. Cho receive each month?', ['$0', '$40', '$80', '$120'], 1, '자전거 → $40. 연계.', 'link'],
  ['When will Mr. Cho most likely begin receiving the benefit?', ['February', 'March', 'April', 'May'], 2, '2/20 제출 → 15일 마감 지남 → 3월 신청분 → 4월 지급. 연계.', 'link'],
  ['Why did Mr. Cho change how he commutes?', ['He moved closer to the office.', 'His car broke down.', 'Parking became expensive.', 'His doctor recommended it.'], 0, 'moving closer.', 'detail'],
  ['Where is the bike storage?', ['In the basement', 'On the roof', 'In the lobby', 'Outside the building'], 0, 'basement.', 'link'],
  ['What is the purpose of the notice?', ['To announce a new employee benefit', 'To close the parking lot', 'To hire new staff', 'To change office hours'], 0, '통근 혜택.', 'purpose'] ] },
{ lv: 3, ps: [
  { type: 'Advertisement', title: 'Brightside Language School', html: `<p>Learn a new language this fall! Group classes: $250 for 10 weeks. Private lessons: $45 per hour.</p><p>Languages: Spanish, French, German, Korean, Mandarin.</p><p>Take our free online placement test to find your level. Classes begin September 9.</p>` },
  { type: 'E-mail', title: 'To: Brightside Language School / From: Daniel Ford', html: `<p>Hello,</p><p>I'm going to Seoul on business next March and want to learn some Korean before then. I travel a lot for work, so I can't commit to a fixed weekly schedule. I took your placement test and was placed in the beginner level. What would you recommend?</p><p>Daniel Ford</p>` },
  { type: 'E-mail', title: 'To: Daniel Ford / From: Brightside Language School', html: `<p>Dear Mr. Ford,</p><p>Given your schedule, private lessons would be the best option, as you can book them whenever you are available. Many of our business clients take two lessons a week. Our Korean instructor, Ms. Yoon, also offers lessons online, so you can continue while traveling.</p>` }], qs: [
  ['Why does Mr. Ford want to learn Korean?', ['For a business trip', 'For a vacation', 'To move abroad', 'For a university course'], 0, 'Seoul on business.', 'detail'],
  ['Why is a group class unsuitable for Mr. Ford?', ['He cannot attend regularly.', 'It is too expensive.', 'It is too advanced.', 'It starts too late.'], 0, '고정 일정 불가. 연계.', 'link'],
  ['How much would Mr. Ford pay for two lessons?', ['$45', '$90', '$125', '$250'], 1, '$45 × 2 = 90. 연계.', 'link'],
  ['What is indicated about Ms. Yoon?', ['She teaches online.', 'She is from Seoul.', 'She teaches group classes only.', 'She is new to the school.'], 0, 'offers lessons online.', 'detail'],
  ['What did Mr. Ford already do?', ['Took a placement test', 'Paid for lessons', 'Visited the school', 'Booked a flight'], 0, 'took your placement test.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Schedule', title: 'Cityline Tours — Departures', html: `<table><tr><th>Tour</th><th>Departs</th><th>Duration</th><th>Price</th></tr><tr><td>Historic Downtown</td><td>9:00 A.M.</td><td>3 hours</td><td>$35</td></tr><tr><td>Harbor Cruise</td><td>11:00 A.M.</td><td>2 hours</td><td>$45</td></tr><tr><td>Food Market Walk</td><td>1:00 P.M.</td><td>2.5 hours</td><td>$50</td></tr><tr><td>Night Lights</td><td>8:00 P.M.</td><td>2 hours</td><td>$40</td></tr></table>` },
  { type: 'E-mail', title: 'To: Cityline Tours / From: Erica Hall', html: `<p>Hello,</p><p>I'll be in town for a conference and only have free time in the morning, as my sessions start at 1:30 P.M. I'm especially interested in architecture and history. Is it possible to book two tickets? My colleague will join me.</p><p>Erica Hall</p>` },
  { type: 'E-mail', title: 'To: Erica Hall / From: Cityline Tours', html: `<p>Dear Ms. Hall,</p><p>Thank you for your interest. We have reserved two tickets for you. The tour ends near the convention center, so you'll have plenty of time to get to your sessions. Please pay at the departure point on the day of the tour.</p>` }], qs: [
  ['Which tour has been reserved for Ms. Hall?', ['Historic Downtown', 'Harbor Cruise', 'Food Market Walk', 'Night Lights'], 0, '오전 + 역사·건축 → Historic Downtown. 연계.', 'link'],
  ['How much will Ms. Hall pay in total?', ['$35', '$70', '$90', '$100'], 1, '$35 × 2. 연계.', 'link'],
  ['When will the tour end?', ['11:00 A.M.', 'Noon', '1:00 P.M.', '1:30 P.M.'], 1, '9시 + 3시간 = 정오. 연계.', 'link'],
  ['Why is Ms. Hall in town?', ['To attend a conference', 'To visit family', 'To go on vacation', 'To give a tour'], 0, 'conference.', 'detail'],
  ['How should Ms. Hall pay?', ['At the departure point', 'Online', 'By bank transfer', 'At her hotel'], 0, 'pay at the departure point.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Form', title: 'Order Form — Crestline Office Supply', html: `<table><tr><th>Item</th><th>Qty</th><th>Unit Price</th></tr><tr><td>Copy paper (box)</td><td>10</td><td>$28</td></tr><tr><td>Ink cartridges</td><td>6</td><td>$25</td></tr><tr><td>Desk organizers</td><td>4</td><td>$15</td></tr></table><p>Orders over $500 qualify for free next-day delivery. Customer: Harlow Dental Clinic</p>` },
  { type: 'E-mail', title: 'To: Crestline Office Supply / From: Amy Stone, Harlow Dental Clinic', html: `<p>Hello,</p><p>I placed the order above this morning, but I was told delivery would take three days. Our clinic is running out of paper, so we need it sooner. Could you check this? Also, please add two more desk organizers to the order.</p><p>Amy Stone</p>` },
  { type: 'E-mail', title: 'To: Amy Stone / From: Crestline Office Supply', html: `<p>Dear Ms. Stone,</p><p>We apologize for the confusion. With the additional items, your order now qualifies for our free next-day delivery. Your supplies will arrive tomorrow morning.</p>` }], qs: [
  ['What was the total of the original order?', ['$450', '$490', '$520', '$560'], 1, '10×28 + 6×25 + 4×15 = 280+150+60 = 490.', 'detail'],
  ['Why does Ms. Stone need the order sooner?', ['The clinic is running low on paper.', 'The clinic is moving.', 'An inspection is coming.', 'The prices will rise.'], 0, 'running out of paper.', 'detail'],
  ['What does Ms. Stone add to the order?', ['Copy paper', 'Ink cartridges', 'Desk organizers', 'Pens'], 2, 'two more desk organizers.', 'detail'],
  ['What is suggested about the original order?', ['It did not qualify for free next-day delivery.', 'It was canceled.', 'It was sent to the wrong address.', 'It was paid in cash.'], 0, '원래 $490(<$500) → 정리함 2개(+$30) 추가로 $520이 되어 무료 익일 배송. 연계.', 'link'],
  ['When will the supplies arrive?', ['Today', 'Tomorrow morning', 'In three days', 'Next week'], 1, 'tomorrow morning.', 'detail'] ] },
],
});
window.MOCKS = MOCKS;
