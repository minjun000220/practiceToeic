/* 유형별 연습 추가 문제 — Part 3 (2) 기초: 의도 파악 20세트 + 일반 13세트 */
var TYPEQ = window.TYPEQ || [];
{
const Q = (q, a, b, c, d, exp, t) => [q, [a, b, c, d], 0, exp, t];
const MEAN = (who, line) => `What does the ${who} mean when ${who === 'man' ? 'he' : 'she'} says, "${line}"?`;
TYPEQ.push({ id: 'tq3b', p3: [
// ---------- 의도 파악 (기초) ----------
{ lv: 1, s: `W: Are you coming to lunch with us, Tom?
M: I'd love to, but I have a report due at two.
W: Oh, OK. Should we bring you something back?
M: That would be great. A sandwich, please.`, q: [
  Q('What are the speakers mainly discussing?', 'Lunch plans', 'A new report', 'A meeting room', 'A sales event', '점심 함께 가기.', 'topic'),
  Q(MEAN('man', 'I have a report due at two'), 'He cannot join the woman.', 'He has finished his work.', 'He wants to meet at two.', 'He needs help with a report.', '보고서 마감 → 못 감.', 'intent'),
  Q('What will the woman most likely do?', 'Bring the man a sandwich', 'Write a report', 'Cancel lunch', 'Call a restaurant', '샌드위치 부탁.', 'request') ] },
{ lv: 1, s: `M: The printer is out of paper again.
W: There's a box in the supply closet.
M: Really? I thought we used it all.
W: I ordered more yesterday. Go ahead and take some.`, q: [
  Q('What problem does the man mention?', 'The printer has no paper.', 'The printer is broken.', 'The closet is locked.', 'He lost a document.', 'out of paper.', 'problem'),
  Q(MEAN('woman', 'There\'s a box in the supply closet'), 'The man can get more paper.', 'A package has arrived.', 'The closet needs cleaning.', 'She will order supplies.', '용지가 창고에 있다.', 'intent'),
  Q('What does the woman tell the man to do?', 'Take some paper', 'Call a technician', 'Use another printer', 'Order more boxes', '"take some"', 'request') ] },
{ lv: 1, s: `W: Hi, Mark. The client meeting has been moved to tomorrow.
M: Tomorrow? I'm off tomorrow.
W: Oh, I didn't know that. I'll ask Sam to go instead.
M: Thanks. I'll send him my notes.`, q: [
  Q('What are the speakers discussing?', 'A schedule change', 'A new client', 'A day off request', 'A sales report', '회의 일정 변경.', 'topic'),
  Q(MEAN('man', 'I\'m off tomorrow'), 'He cannot attend the meeting.', 'He is leaving the company.', 'He is going home early.', 'He will be late.', '내일 휴무 → 참석 불가.', 'intent'),
  Q('What will the man most likely do next?', 'Send notes to a coworker', 'Call the client', 'Change his day off', 'Prepare a presentation', '"I\'ll send him my notes."', 'next') ] },
{ lv: 1, s: `M: Do you know where the stapler is?
W: Lisa borrowed it this morning.
M: Oh. Is she at her desk?
W: I think so. I'll go get it for you.`, q: [
  Q('What is the man looking for?', 'A stapler', 'A file', 'Lisa\'s phone', 'A pen', 'stapler.', 'topic'),
  Q(MEAN('woman', 'Lisa borrowed it this morning'), 'Lisa has the stapler.', 'Lisa is not at work.', 'The stapler is broken.', 'Lisa bought a new stapler.', '리사가 갖고 있음.', 'intent'),
  Q('What will the woman most likely do next?', 'Get the stapler from Lisa', 'Buy a new stapler', 'Call Lisa', 'Leave the office', '"I\'ll go get it"', 'next') ] },
{ lv: 1, s: `W: The new coffee machine is finally here.
M: About time! The old one broke two weeks ago.
W: I know. Everyone's been buying coffee outside.
M: Let's put a sign up so people know.`, q: [
  Q('What are the speakers discussing?', 'A new coffee machine', 'A café opening', 'A broken printer', 'An office party', '새 커피머신.', 'topic'),
  Q(MEAN('man', 'About time'), 'The machine took a long time to arrive.', 'He wants to know the time.', 'He is late for work.', 'The machine is too slow.', '진작 왔어야 → 오래 걸림.', 'intent'),
  Q('What does the man suggest?', 'Putting up a sign', 'Buying coffee outside', 'Returning the machine', 'Fixing the old machine', '"put a sign up"', 'request') ] },
{ lv: 1, s: `M: Excuse me. Is this seat taken?
W: My friend is coming in a minute.
M: Oh, sorry. I'll find another one.
W: There are some empty seats in the back.`, q: [
  Q('Where most likely are the speakers?', 'In a theater', 'In an office', 'In a store', 'In a kitchen', '좌석 얘기 → 공연장 등.', 'who'),
  Q(MEAN('woman', 'My friend is coming in a minute'), 'The seat is not available.', 'She is waiting to leave.', 'Her friend is late.', 'The man can sit there.', '친구 자리 → 앉을 수 없음.', 'intent'),
  Q('What does the woman suggest?', 'Sitting in the back', 'Waiting for her friend', 'Asking a staff member', 'Coming back later', 'empty seats in the back.', 'request') ] },
{ lv: 1, s: `W: I'm going to the post office. Do you need anything?
M: Actually, yes. Could you mail this letter?
W: Sure. Does it need a stamp?
M: It already has one. Thanks a lot.`, q: [
  Q('Where is the woman going?', 'To the post office', 'To a bank', 'To a café', 'To a store', 'post office.', 'topic'),
  Q(MEAN('man', 'It already has one'), 'The woman does not need to buy a stamp.', 'He already sent the letter.', 'He has another letter.', 'He does not need help.', '우표 이미 있음.', 'intent'),
  Q('What does the man ask the woman to do?', 'Mail a letter', 'Buy stamps', 'Pick up a package', 'Write a letter', '"Could you mail this letter?"', 'request') ] },
{ lv: 1, s: `M: The air conditioner in the meeting room isn't working.
W: Again? It was fixed last week.
M: I know. The meeting starts in an hour.
W: Let's use the room on the fifth floor instead.`, q: [
  Q('What problem does the man report?', 'An air conditioner is not working.', 'A meeting was canceled.', 'A room is too small.', 'He is late for a meeting.', 'AC 고장.', 'problem'),
  Q(MEAN('woman', 'Again?'), 'She is surprised it broke once more.', 'She wants the man to repeat himself.', 'She wants to have another meeting.', 'She will fix it again.', '또? → 다시 고장 놀람.', 'intent'),
  Q('What does the woman suggest?', 'Using another room', 'Canceling the meeting', 'Calling a repair person', 'Opening the windows', 'fifth floor room.', 'request') ] },
{ lv: 1, s: `W: Hi, I'd like to return this sweater.
M: Do you have the receipt?
W: I'm afraid I lost it.
M: Then I can only give you store credit.`, q: [
  Q('Who most likely is the man?', 'A store clerk', 'A tailor', 'A bank teller', 'A designer', '반품 응대.', 'who'),
  Q(MEAN('woman', 'I\'m afraid I lost it'), 'She does not have the receipt.', 'She lost the sweater.', 'She is scared.', 'She wants to buy another sweater.', '영수증 없음.', 'intent'),
  Q('What will the man most likely do?', 'Give the woman store credit', 'Give a full refund', 'Call the manager', 'Find the receipt', 'store credit만 가능.', 'next') ] },
{ lv: 1, s: `M: Did you see the new schedule?
W: Yes. I'm working every weekend this month.
M: That's tough. I can switch one weekend with you.
W: Really? That would help a lot.`, q: [
  Q('What are the speakers talking about?', 'A work schedule', 'A weekend trip', 'A new manager', 'A team dinner', '근무 일정.', 'topic'),
  Q(MEAN('man', 'That\'s tough'), 'He feels sorry for the woman.', 'He thinks the work is difficult.', 'He does not agree.', 'He wants to work more.', '힘들겠다 → 공감.', 'intent'),
  Q('What does the man offer to do?', 'Switch a weekend shift', 'Talk to the manager', 'Make a new schedule', 'Work every weekend', 'switch one weekend.', 'request') ] },
{ lv: 1, s: `W: Have you tried the new Italian restaurant on Main Street?
M: I went there last Friday.
W: How was it?
M: Let's just say I won't be going back.`, q: [
  Q('What are the speakers discussing?', 'A restaurant', 'A cooking class', 'A trip to Italy', 'A street festival', '새 이탈리안 식당.', 'topic'),
  Q(MEAN('man', 'Let\'s just say I won\'t be going back'), 'He did not enjoy the restaurant.', 'He is moving away.', 'He lost his way.', 'He loved the food.', '다시 안 간다 → 별로였음.', 'intent'),
  Q('When did the man go to the restaurant?', 'Last Friday', 'Yesterday', 'Last month', 'This morning', 'last Friday.', 'detail') ] },
{ lv: 1, s: `M: Hello, I'm calling about the apartment for rent.
W: Yes, it's still available. Would you like to see it?
M: Yes. Is tomorrow afternoon OK?
W: I'm free after three. I'll meet you there.`, q: [
  Q('Why is the man calling?', 'To ask about an apartment', 'To pay rent', 'To report a problem', 'To sell a house', '임대 아파트 문의.', 'topic'),
  Q(MEAN('woman', 'I\'m free after three'), 'She can show the apartment after 3.', 'She is not busy today.', 'She wants to cancel.', 'The rent is free.', '3시 이후 가능.', 'intent'),
  Q('What will the speakers do tomorrow?', 'Look at an apartment', 'Sign a contract', 'Move furniture', 'Go to a bank', '집 보기.', 'next') ] },
{ lv: 1, s: `W: Our team won the sales award this year!
M: You're kidding! That's wonderful news.
W: We'll get a bonus, too.
M: Let's celebrate at dinner tonight.`, q: [
  Q('What is the woman happy about?', 'Her team won an award.', 'She got a new job.', 'She is going on vacation.', 'She finished a project.', 'sales award.', 'topic'),
  Q(MEAN('man', 'You\'re kidding!'), 'He is surprised and pleased.', 'He thinks the woman is lying.', 'He is angry.', 'He wants to hear a joke.', '놀람 + 기쁨.', 'intent'),
  Q('What does the man suggest?', 'Having dinner together', 'Asking for a bonus', 'Calling the manager', 'Working late', 'celebrate at dinner.', 'request') ] },
{ lv: 1, s: `M: Excuse me, does this train go to Central Station?
W: No, this one goes the other way.
M: Oh no. Where do I get the right train?
W: Go to platform 4. It leaves in ten minutes.`, q: [
  Q('What is the man\'s problem?', 'He is on the wrong train.', 'He lost his ticket.', 'He missed his stop.', 'The train is late.', '반대 방향.', 'problem'),
  Q(MEAN('woman', 'this one goes the other way'), 'The train is going in the wrong direction for the man.', 'The train is not running.', 'The man should get off at the next stop.', 'The station is closed.', '반대 방향 → 잘못 탐.', 'intent'),
  Q('What will the man most likely do next?', 'Go to platform 4', 'Buy a new ticket', 'Take a taxi', 'Call his office', 'platform 4로.', 'next') ] },
{ lv: 1, s: `W: Did you finish the poster for the event?
M: Almost. I just need to add the date.
W: The event is next Friday, the 12th.
M: Got it. I'll send it to you in five minutes.`, q: [
  Q('Who most likely is the man?', 'A designer', 'A chef', 'A driver', 'A teacher', '포스터 제작 → 디자이너.', 'who'),
  Q(MEAN('man', 'Got it'), 'He understands the information.', 'He received a package.', 'He found the poster.', 'He won a prize.', '알겠다.', 'intent'),
  Q('What will the man do next?', 'Send the poster', 'Print the poster', 'Change the event date', 'Call a client', '5분 후 전송.', 'next') ] },
{ lv: 1, s: `M: I can't find my car keys anywhere.
W: Did you check your jacket pocket?
M: Yes, and my bag, too.
W: What about the kitchen table? You usually leave them there.`, q: [
  Q('What problem does the man have?', 'He cannot find his keys.', 'His car is broken.', 'He lost his jacket.', 'He is late for work.', 'car keys 분실.', 'problem'),
  Q(MEAN('man', 'Yes, and my bag, too'), 'He already looked in those places.', 'He wants a new bag.', 'He found his keys.', 'He will check later.', '이미 확인함.', 'intent'),
  Q('What does the woman suggest?', 'Checking the kitchen table', 'Calling a locksmith', 'Taking the bus', 'Buying new keys', 'kitchen table.', 'request') ] },
{ lv: 1, s: `W: The client wants the design changed again.
M: But we already changed it three times.
W: I know. It's the last change, they said.
M: OK. I'll start on it this afternoon.`, q: [
  Q('What problem are the speakers discussing?', 'A client wants more changes.', 'A design was lost.', 'A client did not pay.', 'A meeting was missed.', '또 수정 요청.', 'problem'),
  Q(MEAN('man', 'But we already changed it three times'), 'He is frustrated with the request.', 'He forgot the changes.', 'He thinks the design is finished.', 'He wants to meet the client.', '불만 표현.', 'intent'),
  Q('What will the man do this afternoon?', 'Work on the design', 'Meet the client', 'Write an e-mail', 'Take a break', 'start on it.', 'next') ] },
{ lv: 1, s: `M: Welcome to Green Garden. Do you have a reservation?
W: No, we don't. Is there a table for four?
M: It's a busy night. There's about a 30-minute wait.
W: That's fine. We'll wait at the bar.`, q: [
  Q('Who most likely is the man?', 'A restaurant host', 'A gardener', 'A hotel manager', 'A taxi driver', '식당 안내.', 'who'),
  Q(MEAN('man', 'It\'s a busy night'), 'There are no tables free right now.', 'He is tired.', 'The restaurant will close soon.', 'He likes busy nights.', '바쁨 → 대기 필요.', 'intent'),
  Q('What will the woman most likely do next?', 'Wait at the bar', 'Make a reservation for tomorrow', 'Go to another restaurant', 'Order food to go', '"We\'ll wait at the bar."', 'next') ] },
{ lv: 1, s: `W: Do you have this jacket in a large?
M: Let me check. ... I'm sorry, this is the last one, and it's a small.
W: Oh, that's too bad.
M: I can order a large for you. It takes three days.`, q: [
  Q('Where most likely are the speakers?', 'At a clothing store', 'At a hotel', 'At a post office', 'At a bank', '재킷 사이즈.', 'who'),
  Q(MEAN('woman', 'that\'s too bad'), 'She is disappointed.', 'She does not like the jacket.', 'She thinks the price is high.', 'She is angry at the man.', '실망.', 'intent'),
  Q('What does the man offer to do?', 'Order a jacket', 'Give a discount', 'Call another store', 'Fix the jacket', 'order a large.', 'request') ] },
{ lv: 1, s: `M: Are you ready for the presentation tomorrow?
W: I've practiced it five times.
M: Great. Do you need anything from me?
W: Could you set up the projector before I start?`, q: [
  Q('What are the speakers discussing?', 'A presentation', 'A sales trip', 'A new projector', 'A training class', '내일 발표.', 'topic'),
  Q(MEAN('woman', 'I\'ve practiced it five times'), 'She is well prepared.', 'She is tired of practicing.', 'She needs more time.', 'She wants to cancel.', '충분히 준비됨.', 'intent'),
  Q('What does the woman ask the man to do?', 'Set up a projector', 'Practice with her', 'Write slides', 'Book a room', 'set up the projector.', 'request') ] },
// ---------- 일반 (기초) ----------
{ lv: 1, s: `W: Hi, I ordered a printer from your store, but it hasn't arrived.
M: I'm sorry. When did you order it?
W: Two weeks ago. You said it would take five days.
M: Let me check your order. It seems there was a problem with the shipping company.`, q: [
  Q('What is the woman\'s problem?', 'Her order has not arrived.', 'Her printer is broken.', 'She was charged twice.', 'She ordered the wrong item.', '미도착.', 'problem'),
  Q('Why was the order delayed?', 'There was a shipping problem.', 'The item was sold out.', 'The address was wrong.', 'The store was closed.', 'shipping company 문제.', 'reason'),
  Q('When did the woman place her order?', 'Two weeks ago', 'Five days ago', 'Yesterday', 'Last month', 'two weeks ago.', 'detail') ] },
{ lv: 1, s: `M: The elevator is out of order again.
W: Oh no. I have to carry these boxes to the sixth floor.
M: I'll help you. Let's take the stairs.
W: Thanks. The repair person is coming this afternoon.`, q: [
  Q('What is the problem?', 'An elevator is not working.', 'Some boxes are missing.', 'The stairs are closed.', 'A delivery is late.', 'out of order.', 'problem'),
  Q('Why does the woman need help?', 'She has to carry boxes upstairs.', 'She is late for a meeting.', 'She lost her key.', 'She cannot find a room.', '6층까지 상자 운반.', 'reason'),
  Q('What will happen this afternoon?', 'The elevator will be repaired.', 'Boxes will be delivered.', 'A meeting will be held.', 'The office will close.', 'repair person coming.', 'next') ] },
{ lv: 1, s: `W: Why is the store so crowded today?
M: There's a big sale. Everything is half price.
W: Really? I should buy a new coat.
M: Hurry. The sale ends today.`, q: [
  Q('What are the speakers discussing?', 'A store sale', 'A new store', 'A coat design', 'A crowded train', '세일.', 'topic'),
  Q('Why is the store crowded?', 'There is a sale.', 'It is a holiday.', 'A new store opened.', 'There is a concert.', 'big sale.', 'reason'),
  Q('According to the man, when does the sale end?', 'Today', 'Tomorrow', 'This weekend', 'Next week', 'ends today.', 'detail') ] },
{ lv: 1, s: `M: I can't log in to my computer.
W: Did you change your password recently?
M: Yes, yesterday. Maybe I typed it wrong.
W: Call IT. They can reset it for you.`, q: [
  Q('What problem does the man have?', 'He cannot log in.', 'His computer is broken.', 'He lost his phone.', 'He missed a call.', 'log in 불가.', 'problem'),
  Q('Why might the man be having trouble?', 'He changed his password.', 'The network is down.', 'His computer is old.', 'He is in the wrong office.', '어제 비밀번호 변경.', 'reason'),
  Q('What does the woman suggest?', 'Calling IT', 'Buying a new computer', 'Going home', 'Using her computer', 'Call IT.', 'request') ] },
{ lv: 1, s: `W: Excuse me, the soup is cold.
M: I'm so sorry. I'll bring you a new bowl.
W: Thank you. Also, could I have some more water?
M: Of course. I'll be right back.`, q: [
  Q('Where most likely are the speakers?', 'At a restaurant', 'At a grocery store', 'At a hotel desk', 'At a kitchen store', '수프, 물 → 식당.', 'who'),
  Q('What is the woman\'s complaint?', 'Her food is cold.', 'Her order is late.', 'The bill is wrong.', 'The table is dirty.', 'soup is cold.', 'problem'),
  Q('Why does the man apologize?', 'The soup was not served hot.', 'He spilled water.', 'He gave the wrong bill.', 'The restaurant is full.', '차가운 수프.', 'reason') ] },
{ lv: 1, s: `M: Why are you leaving early today?
W: I have a dentist appointment at four.
M: OK. Can you send me the sales file before you go?
W: Sure. I'll do it right now.`, q: [
  Q('Why is the woman leaving early?', 'She has a dentist appointment.', 'She is sick.', 'She has a flight.', 'She is meeting a client.', 'dentist at four.', 'reason'),
  Q('What does the man ask the woman to do?', 'Send a file', 'Call a client', 'Make an appointment', 'Stay late', 'send the sales file.', 'request'),
  Q('What will the woman do next?', 'Send the file', 'Go to the dentist', 'Call the man', 'Print a report', 'right now.', 'next') ] },
{ lv: 1, s: `W: The copier on our floor is jammed.
M: Again? That's the third time this week.
W: We really need a new one.
M: I'll talk to the manager about buying one.`, q: [
  Q('What is the problem?', 'A copier is jammed.', 'A manager is absent.', 'There is no paper.', 'An order was wrong.', 'jammed.', 'problem'),
  Q('Why does the woman want a new copier?', 'The old one breaks often.', 'It is too slow.', 'It is too small.', 'It uses too much ink.', '이번 주 3번째.', 'reason'),
  Q('What will the man do?', 'Talk to the manager', 'Fix the copier', 'Order paper', 'Call a repair shop', 'talk to the manager.', 'next') ] },
{ lv: 1, s: `M: Hi, I'm here to see Dr. Park. I have a 10 o'clock appointment.
W: I'm sorry, Dr. Park is running about 20 minutes late.
M: That's OK. I'll wait.
W: Please have a seat. Would you like some water?`, q: [
  Q('Where most likely are the speakers?', 'At a doctor\'s office', 'At a bank', 'At a hotel', 'At a school', 'Dr. Park 예약.', 'who'),
  Q('Why does the man have to wait?', 'The doctor is running late.', 'He arrived early.', 'The office is closed.', 'He has the wrong time.', '20분 지연.', 'reason'),
  Q('What does the woman offer the man?', 'Some water', 'A magazine', 'A new appointment', 'A form', 'water.', 'detail') ] },
{ lv: 1, s: `W: Why did you move your desk?
M: It was too close to the window. The sun was too bright.
W: I see. It looks better here.
M: Thanks. Now I can see my screen clearly.`, q: [
  Q('What are the speakers discussing?', 'A desk that was moved', 'A new window', 'A computer screen', 'Office lights', '책상 이동.', 'topic'),
  Q('Why did the man move his desk?', 'The sunlight was too strong.', 'It was too cold.', 'It was too noisy.', 'His manager asked him.', 'sun was too bright.', 'reason'),
  Q('What does the man say he can do now?', 'See his screen clearly', 'Open the window', 'Work faster', 'Sit with his team', 'see my screen clearly.', 'detail') ] },
{ lv: 1, s: `M: Did you hear that Anna is leaving the company?
W: Yes. She got a job in another city.
M: We should have a farewell party for her.
W: Good idea. Let's have it next Friday.`, q: [
  Q('What are the speakers discussing?', 'A coworker who is leaving', 'A new job ad', 'A trip to another city', 'A company party schedule', 'Anna 퇴사.', 'topic'),
  Q('Why is Anna leaving?', 'She got a job in another city.', 'She is retiring.', 'She is going back to school.', 'She is moving abroad for family.', 'another city job.', 'reason'),
  Q('When will the party most likely be held?', 'Next Friday', 'Tonight', 'Tomorrow', 'Next month', 'next Friday.', 'detail') ] },
{ lv: 1, s: `W: Why is the road blocked?
M: They're fixing the water pipes.
W: How long will it take?
M: About two days. You'll have to take Oak Street.`, q: [
  Q('Why is the road blocked?', 'Pipes are being repaired.', 'There was an accident.', 'There is a parade.', 'It is flooded.', 'water pipes 수리.', 'reason'),
  Q('How long will the work take?', 'About two days', 'About two hours', 'About a week', 'About a month', 'two days.', 'detail'),
  Q('What does the man tell the woman?', 'To use another street', 'To wait in her car', 'To call the city', 'To walk instead', 'take Oak Street.', 'request') ] },
{ lv: 1, s: `M: Excuse me. Why is the museum closed today?
W: We're setting up a new exhibit.
M: Oh. When will it open again?
W: Tomorrow morning at nine.`, q: [
  Q('Who most likely is the woman?', 'A museum employee', 'A tour guide in a park', 'A visitor', 'A painter', '박물관 직원.', 'who'),
  Q('Why is the museum closed?', 'A new exhibit is being set up.', 'It is a holiday.', 'There was a power outage.', 'It is being cleaned.', 'new exhibit.', 'reason'),
  Q('What will the man most likely do?', 'Come back tomorrow', 'Buy a ticket online', 'Go to another museum', 'Call the manager', '내일 9시 재개장.', 'next') ] },
{ lv: 1, s: `W: Why don't we take a taxi to the airport?
M: The train is faster at this time of day.
W: You're right. Traffic is bad in the afternoon.
M: Let's check the train schedule.`, q: [
  Q('What are the speakers discussing?', 'How to get to the airport', 'Where to eat', 'When to leave work', 'Which hotel to book', '공항 가는 방법.', 'topic'),
  Q('Why does the man prefer the train?', 'It is faster.', 'It is cheaper.', 'It is more comfortable.', 'The taxi is broken.', 'train is faster.', 'reason'),
  Q('Why is the train faster in the afternoon?', 'Traffic is bad.', 'There are more trains.', 'The roads are closed.', 'Taxis are expensive.', 'Traffic is bad.', 'reason') ] },
]});
}
