/* 유형별 연습 추가 문제 — Part 3 (5) 고급: 시각 자료 12세트 + 의도 파악 14세트 (3인 대화 포함) */
var TYPEQ = window.TYPEQ || [];
{
const Q = (q, a, b, c, d, exp, t) => [q, [a, b, c, d], 0, exp, t];
const T = (head, rows) => `<table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const G = 'Look at the graphic. ';
const MEAN = (who, line) => `What does the ${who} mean when ${/woman/.test(who) ? 'she' : 'he'} says, "${line}"?`;
TYPEQ.push({ id: 'tq3e', p3: [
// ---------- 시각 자료 (고급) ----------
{ lv: 3, g: T(['Vendor', 'Unit cost', 'Minimum order', 'Lead time'], [['Orion Plastics', '$1.20', '5,000', '3 weeks'], ['Kessler Molding', '$1.05', '10,000', '5 weeks'], ['Pacific Polymers', '$1.35', '2,000', '2 weeks'], ['Vantage Mfg.', '$0.98', '20,000', '6 weeks']]), s: `W: We need about six thousand bottle caps for the trial run of the new shampoo line.
M: Vantage is the cheapest per unit, but we'd be stuck with fourteen thousand extra caps.
W: And the trial starts in a month, so anything over four weeks is out.
M: Then it's between the two that can deliver in time. I'd rather not pay the premium for the faster one, though.
W: Agreed. I'll send them the specifications today.`, q: [
  Q('What industry do the speakers most likely work in?', 'Personal care products', 'Food service', 'Construction', 'Pharmaceutical research', '샴푸 라인 → 생활용품 제조.', 'who'),
  Q(G + 'Which vendor will the speakers most likely use?', 'Orion Plastics', 'Kessler Molding', 'Pacific Polymers', 'Vantage Mfg.', '4주 이내: Orion·Pacific → 저렴한 Orion.', 'graphic'),
  Q('Why does the man reject the cheapest vendor?', 'Its minimum order is too large.', 'Its quality is poor.', 'It is located overseas.', 'It has no stock.', 'extra 14,000 caps.', 'reason') ] },
{ lv: 3, g: T(['Session', 'Attendance', 'Satisfaction'], [['Negotiation Skills', '48', '4.6 / 5'], ['Remote Team Mgmt.', '62', '3.9 / 5'], ['Budget Planning', '35', '4.8 / 5'], ['Client Retention', '55', '4.2 / 5']]), s: `M: Here's the summary from last month's training sessions.
W: Interesting. The best-rated session had the smallest turnout.
M: I think it was scheduled on a Friday afternoon, when a lot of people leave early.
W: Let's offer it again next quarter, on a Tuesday morning. And let's ask the instructor of the most-attended session to revise her material — those scores were the lowest.
M: I'll pass that along to her.`, q: [
  Q('Who most likely are the speakers?', 'Training coordinators', 'Sales representatives', 'Financial analysts', 'Software developers', '교육 세션 분석·재편성.', 'who'),
  Q(G + 'Which session will be offered again next quarter?', 'Budget Planning', 'Negotiation Skills', 'Remote Team Mgmt.', 'Client Retention', '최고 평점 + 최소 참석 = Budget Planning.', 'graphic'),
  Q('Why does the man think attendance was low for the session?', 'It was held at an inconvenient time.', 'It was not advertised.', 'The room was too small.', 'The instructor was new.', 'Friday afternoon.', 'reason') ] },
{ lv: 3, g: T(['Phase', 'Task', 'Owner', 'Status'], [['1', 'Site survey', 'Okafor', 'Complete'], ['2', 'Permit application', 'Lindqvist', 'Delayed'], ['3', 'Foundation work', 'Ruiz', 'Not started'], ['4', 'Framing', 'Chen', 'Not started']]), s: `W: The city says our permit application is missing an environmental assessment.
M: That explains the hold-up. Who's handling that phase?
W: Erik is, but he's on leave until the fifteenth.
M2: I've done environmental assessments before. I could take it over.
M: Thanks, Raj. That would keep the foundation crew from sitting idle.`, q: [
  Q('Where do the speakers most likely work?', 'At a construction firm', 'At a city government office', 'At an environmental charity', 'At a law firm', '부지조사·기초공사·골조 → 건설사.', 'who'),
  Q(G + 'Whose task will Raj take over?', 'Lindqvist\'s', 'Okafor\'s', 'Ruiz\'s', 'Chen\'s', '허가 신청 단계 = Lindqvist(Erik).', 'graphic'),
  Q('What does the man say Raj\'s help will prevent?', 'A work crew having nothing to do', 'A fine from the city', 'A budget increase', 'A permit being canceled', 'foundation crew sitting idle.', 'detail') ] },
{ lv: 3, g: T(['Region', 'Q1', 'Q2', 'Change'], [['North', '$420K', '$465K', '+11%'], ['South', '$380K', '$342K', '−10%'], ['East', '$510K', '$520K', '+2%'], ['West', '$300K', '$345K', '+15%']]), s: `M: The quarterly figures are mostly encouraging.
W: Except for one region. That drop lines up with when our biggest distributor there switched to a competitor.
M: Right. I've asked Megan to visit their buyers next week and find out what it would take to win them back.
W: Good. And let's have the team in the fastest-growing region share what they're doing differently.`, q: [
  Q('Who most likely is Megan?', 'A sales representative', 'A distributor', 'A competitor\'s buyer', 'An accountant', '구매자 방문 → 영업 담당.', 'who'),
  Q(G + 'Which region\'s team will be asked to share its methods?', 'West', 'North', 'South', 'East', '최대 성장 +15% = West.', 'graphic'),
  Q('According to the woman, what caused the decline in one region?', 'A distributor switched to a competitor.', 'Prices were raised.', 'A store was closed.', 'A product was recalled.', 'distributor switched.', 'reason') ] },
{ lv: 3, g: T(['Room', 'Seats', 'Video conferencing', 'Available'], [['Atlas', '8', 'Yes', '9–11'], ['Borealis', '14', 'No', 'All day'], ['Cascade', '16', 'Yes', '1–5'], ['Delta', '20', 'Yes', '9–12']]), s: `W: I'm booking a room for the strategy session with the Singapore office.
M: How many people on our side?
W: Twelve, and Singapore joins by video. Because of the time difference, it has to be in the morning.
M: Then the only option is the largest room. I'll let facilities know we need extra microphones.`, q: [
  Q('Where most likely do the speakers work?', 'At a company with international offices', 'At a conference center', 'At a hotel', 'At an electronics store', 'Singapore office.', 'who'),
  Q(G + 'Which room will the woman book?', 'Delta', 'Atlas', 'Borealis', 'Cascade', '12명 + 화상 + 오전 → Delta.', 'graphic'),
  Q('What will the man request from facilities?', 'Additional microphones', 'More chairs', 'Catering', 'A larger screen', 'extra microphones.', 'request') ] },
{ lv: 3, g: T(['Version', 'Change'], [['2.1', 'Login redesign'], ['2.2', 'Offline mode'], ['2.3', 'Payment update'], ['2.4', 'Dark theme']]), s: `M: Customer complaints about failed transactions jumped right after last month's release.
W: That was the update that changed how payments are processed.
M: Should we roll it back?
W2: Rolling back would also undo the security patch we bundled with it. I'd rather issue a quick fix.
W: I agree with Grace. Can your team have something ready by Thursday?
W2: We'll make it work.`, q: [
  Q('Who most likely is Grace?', 'A software engineer', 'A customer service agent', 'A bank teller', 'A marketing director', '수정 패치 담당 팀.', 'who'),
  Q(G + 'Which version caused the problem?', '2.3', '2.1', '2.2', '2.4', '결제 변경 = 2.3.', 'graphic'),
  Q(MEAN('woman', 'We\'ll make it work'), 'Her team will meet the deadline.', 'The software already works.', 'She will work alone.', 'She disagrees with the plan.', '목요일까지 해내겠다.', 'intent') ] },
{ lv: 3, g: T(['Option', 'Monthly cost', 'Contract', 'Support'], [['CloudBasic', '$300', 'Monthly', 'E-mail'], ['CloudPro', '$550', '1 year', '24/7 phone'], ['CloudTeam', '$450', '1 year', 'Business hours'], ['CloudFlex', '$600', 'Monthly', '24/7 phone']]), s: `W: Our current hosting contract ends in March. Have you compared the alternatives?
M: Yes. Since our store runs overnight sales, round-the-clock phone support is a must.
W: And we're opening the new branch next year, so I don't want to be locked into a long contract.
M: Then there's really only one choice, even if it's the most expensive.`, q: [
  Q('What kind of business do the speakers most likely work for?', 'An online retailer', 'A phone manufacturer', 'A cloud services provider', 'A bank', 'store runs overnight sales + hosting.', 'who'),
  Q(G + 'Which option will the speakers choose?', 'CloudFlex', 'CloudBasic', 'CloudPro', 'CloudTeam', '24/7 + 월 계약 → CloudFlex.', 'graphic'),
  Q('Why does the woman want to avoid a long contract?', 'The company will open a new branch.', 'Prices may drop.', 'The current provider is unreliable.', 'The budget is being cut.', 'new branch next year.', 'reason') ] },
{ lv: 3, g: T(['Stop', 'Arrival'], [['Harbor Station', '8:05'], ['Mill Street', '8:20'], ['Grant Park', '8:32'], ['Civic Center', '8:45']]), s: `M: Before the factory tour, the visiting buyers will check out of their hotel near Harbor Station.
W: The tour starts at nine at our main gate, which is a ten-minute walk from Civic Center.
M: Hmm, if they ride all the way, they'll be cutting it close.
W: True. Let's have them get off one stop early. I'll arrange for a car to meet them there.`, q: [
  Q('Who most likely are the visitors?', 'Buyers from another company', 'New factory employees', 'Hotel staff', 'Train inspectors', 'visiting buyers.', 'who'),
  Q(G + 'Where will the car meet the visitors?', 'Grant Park', 'Harbor Station', 'Mill Street', 'Civic Center', '한 정거장 일찍 = Grant Park.', 'graphic'),
  Q(MEAN('man', 'they\'ll be cutting it close'), 'The visitors might be late.', 'The tour is too short.', 'The train is crowded.', 'The hotel is far from the station.', '아슬아슬 → 늦을 수도.', 'intent') ] },
{ lv: 3, g: T(['Grade', 'Thickness', 'Finish', 'Price/m²'], [['A', '12 mm', 'Matte', '$42'], ['B', '15 mm', 'Gloss', '$48'], ['C', '15 mm', 'Matte', '$51'], ['D', '18 mm', 'Gloss', '$57']]), s: `W: The client wants the lobby floor finished before their grand opening.
M: Did they decide on the tile?
W: They want a matte surface for safety, and the architect insists on at least fifteen millimeters for that much foot traffic.
M: That narrows it down to one. I'll put in the order this afternoon.`, q: [
  Q('Who most likely are the speakers?', 'Interior contractors', 'Architects', 'Store owners', 'Safety inspectors', '고객 의뢰 바닥 시공.', 'who'),
  Q(G + 'How much will the selected tile cost per square meter?', '$51', '$42', '$48', '$57', '무광 + 15mm 이상 = C.', 'graphic'),
  Q('Why does the client want a matte surface?', 'For safety reasons', 'To lower costs', 'To match the walls', 'For easier cleaning', 'matte surface for safety.', 'reason') ] },
{ lv: 3, g: T(['Applicant', 'Experience', 'Languages', 'Available'], [['P. Duarte', '6 yrs', 'English, Portuguese', 'Immediately'], ['S. Okoye', '3 yrs', 'English, French', 'In 2 months'], ['L. Brandt', '8 yrs', 'English, German', 'In 1 month'], ['M. Haddad', '5 yrs', 'English, French, Arabic', 'Immediately']]), s: `M: We need someone to cover our clients in West Africa, so French is essential.
W: And they have to start right away; the current coordinator leaves on Friday.
M: Then we only have one candidate who meets both requirements.
W: Good. I'll call her this afternoon to set up a second interview.`, q: [
  Q('What position are the speakers most likely filling?', 'Client coordinator', 'French teacher', 'Translator for a publisher', 'Travel guide', 'current coordinator leaves.', 'who'),
  Q(G + 'Who will the woman call?', 'M. Haddad', 'P. Duarte', 'S. Okoye', 'L. Brandt', '불어 + 즉시 = Haddad.', 'graphic'),
  Q('What will the woman arrange?', 'A second interview', 'A trip to West Africa', 'A farewell party', 'A language test', 'second interview.', 'next') ] },
{ lv: 3, g: T(['Week', 'Pages translated'], [['Week 1', '120'], ['Week 2', '95'], ['Week 3', '60'], ['Week 4', '130']]), s: `W: The translation of the user manual is on track overall.
M: There's one week where output really dropped.
W: That's when two translators were pulled onto the urgent contract for the medical client.
M: Hmm. We should hire a freelancer as backup for situations like that.
M2: I know a couple of good ones. I'll send you their details.`, q: [
  Q('What type of business do the speakers work for?', 'A translation agency', 'A medical clinic', 'A printing company', 'A software firm', '번역 진행 관리.', 'who'),
  Q(G + 'When were translators reassigned to another project?', 'Week 3', 'Week 1', 'Week 2', 'Week 4', '최저 60 = Week 3.', 'graphic'),
  Q('What does the second man offer to do?', 'Share contact information', 'Translate pages himself', 'Call the medical client', 'Extend the deadline', 'send you their details.', 'request') ] },
{ lv: 3, g: T(['Award category', 'Submission deadline'], [['Best Packaging', 'April 3'], ['Best Campaign', 'April 17'], ['Best Website', 'May 1'], ['Rising Agency', 'May 15']]), s: `M: The Clearview campaign did really well. I think we should enter it for an industry award.
W: The deadline for that category is too soon. We'd never get the video edited in time.
M: What about the redesigned site we launched for them? The deadline is two weeks later.
W: That's more realistic. Let's go with that.`, q: [
  Q('Where do the speakers most likely work?', 'At an advertising agency', 'At a video store', 'At a web hosting company', 'At an awards committee', '캠페인·웹사이트 → 광고 대행사.', 'who'),
  Q(G + 'By when must the speakers submit their entry?', 'May 1', 'April 3', 'April 17', 'May 15', '캠페인 마감 2주 후 = Best Website May 1.', 'graphic'),
  Q('Why won\'t the speakers enter the campaign?', 'A video could not be finished in time.', 'The client refused.', 'The fee is too high.', 'The campaign was not successful.', '영상 편집 시간 부족.', 'reason') ] },
// ---------- 의도 파악 (고급) ----------
{ lv: 3, s: `W: Daniel, the board wants us to cut the marketing budget by fifteen percent next year.
M: Fifteen? We're launching two new product lines.
W: I raised that point, but revenue projections are down.
M: Well, if we drop the print ads and focus on digital, we could probably manage.
W: Put together a proposal, and I'll take it to them on Monday.`, q: [
  Q('Who most likely is the woman?', 'A marketing manager', 'A board member', 'A graphic designer', 'A newspaper editor', '이사회와 팀 사이 → 마케팅 관리자.', 'who'),
  Q(MEAN('man', 'We\'re launching two new product lines'), 'The cut will be difficult to accept.', 'He is excited about the launch.', 'The products have been canceled.', 'He needs a new team.', '삭감 무리하다는 반응.', 'intent'),
  Q('What does the woman ask the man to do?', 'Prepare a proposal', 'Cancel print ads immediately', 'Meet the board', 'Revise revenue projections', 'Put together a proposal.', 'request') ] },
{ lv: 3, s: `M: The inspection team found cracks in two of the warehouse loading docks.
W: Can we still use them?
M: The inspector said they're safe for now, but not for our heavier equipment.
W2: The holiday shipments start arriving next week, and those come on the big trucks.
W: Then we'll have to get them repaired this week, whatever it costs.`, q: [
  Q('Where do the speakers most likely work?', 'At a distribution warehouse', 'At a trucking school', 'At an inspection agency', 'At a construction company', 'loading docks, shipments.', 'who'),
  Q(MEAN('second woman', 'those come on the big trucks'), 'The docks must be ready for heavy loads soon.', 'The trucks are too big to park.', 'Holiday shipments will be delayed.', 'She will drive a truck.', '대형 트럭 → 시급히 수리 필요.', 'intent'),
  Q('What does the first woman decide to do?', 'Have repairs done this week', 'Postpone the shipments', 'Rent another warehouse', 'Hire a new inspector', 'repaired this week.', 'next') ] },
{ lv: 3, s: `W: Have you looked at the feedback from the pilot users of our scheduling app?
M: Yes. Most of them love the calendar sync feature.
W: But almost half said the sign-up process was confusing.
M: Half? That's a lot of people we might lose before they even start.
W: Exactly. Let's make simplifying sign-up our top priority for the next update.`, q: [
  Q('Who most likely are the speakers?', 'App developers', 'Calendar printers', 'Event planners', 'Survey respondents', '앱 파일럿 피드백 → 개발사.', 'who'),
  Q(MEAN('man', 'Half? That\'s a lot of people we might lose before they even start'), 'The sign-up problem is serious.', 'Half of the users have canceled.', 'He misunderstood the survey.', 'The feedback is mostly positive.', '가입 단계 이탈 우려.', 'intent'),
  Q('What does the woman say about the next update?', 'It will focus on simplifying sign-up.', 'It will add a calendar feature.', 'It will be delayed.', 'It will be free.', 'top priority.', 'detail') ] },
{ lv: 3, s: `M: Ms. Alvarez, I've finished reviewing the lease for the new office.
W: Anything we should be concerned about?
M: Clause twelve lets the landlord raise the rent by up to eight percent a year.
W: Our current lease caps it at three.
M: I'd push back on that before signing.`, q: [
  Q('Who most likely is the man?', 'A legal advisor', 'A landlord', 'A real estate photographer', 'An office cleaner', '임대 계약 검토.', 'who'),
  Q(MEAN('woman', 'Our current lease caps it at three'), 'The new terms are less favorable.', 'She wants to stay in the current office.', 'The rent will go down.', 'She agrees with the clause.', '현재 3% 상한 → 새 조건 불리.', 'intent'),
  Q('What does the man recommend?', 'Negotiating the clause', 'Signing immediately', 'Finding another office', 'Paying a year in advance', 'push back on that.', 'request') ] },
{ lv: 3, s: `W: How was the trade show in Frankfurt?
M: Busy. We collected over three hundred business cards.
W: That's great. Have you started following up?
M: Not yet. I've been catching up on everything that piled up while I was away.
W: Don't wait too long. People forget quickly after a show.
M: You're right. I'll set aside tomorrow for it.`, q: [
  Q('What most likely is the man\'s job?', 'Sales representative', 'Trade show organizer', 'Travel agent', 'Card designer', '박람회 명함 수집·후속 연락.', 'who'),
  Q(MEAN('woman', 'People forget quickly after a show'), 'The man should contact people soon.', 'The trade show was not memorable.', 'The man forgot something.', 'She did not attend the show.', '빨리 연락해야.', 'intent'),
  Q('What will the man do tomorrow?', 'Follow up with contacts', 'Fly to Frankfurt', 'Order business cards', 'Write a show report', 'set aside tomorrow.', 'next') ] },
{ lv: 3, s: `M: The new hires start on Monday. Is their equipment ready?
W: The laptops arrived, but IT hasn't set up their accounts.
M2: That's on me. We've been short-staffed since Kenji transferred.
M: Is there anything we can do to help?
M2: If someone can unbox the laptops and label them, I can finish the accounts by Friday.
W: I'll take care of that this afternoon.`, q: [
  Q('Who most likely is the second man?', 'An IT staff member', 'A new hire', 'A laptop supplier', 'A department manager', '계정 설정 담당.', 'who'),
  Q(MEAN('second man', 'That\'s on me'), 'He accepts responsibility for the delay.', 'He will pay for the laptops.', 'He wants to work alone.', 'He blames Kenji.', '내 책임이다.', 'intent'),
  Q('What will the woman do this afternoon?', 'Unbox and label laptops', 'Set up accounts', 'Interview new staff', 'Call Kenji', 'I\'ll take care of that.', 'next') ] },
{ lv: 3, s: `W: The quote for catering our anniversary gala came in.
M: And?
W: It's about twice what we budgeted.
M: Did they explain why?
W: They're charging extra for weekend service and for the venue's distance from their kitchen.
M: Let's see if moving the gala to a Thursday changes anything.`, q: [
  Q('What are the speakers mainly discussing?', 'The cost of catering an event', 'A new restaurant', 'A venue\'s location', 'A kitchen renovation', '케이터링 견적.', 'topic'),
  Q(MEAN('man', 'And?'), 'He wants to hear the details.', 'He is not interested.', 'He did not hear the woman.', 'He wants to add more items.', '그래서? → 내용 듣고 싶음.', 'intent'),
  Q('What does the man suggest?', 'Holding the event on a weekday', 'Finding a closer venue', 'Cooking the food themselves', 'Increasing the budget', 'Thursday로 옮기기.', 'request') ] },
{ lv: 3, s: `M: I've just heard back from Hollis Medical. They want to extend our cleaning contract to their two new clinics.
W: That's terrific. But do we have enough staff?
M: Not right now. We'd need at least six more cleaners.
W: Recruitment usually takes a month.
M: They don't open until April, so we've got some breathing room.`, q: [
  Q('What kind of business do the speakers most likely run?', 'A cleaning service', 'A medical clinic', 'A recruitment agency', 'A construction company', 'cleaning contract.', 'who'),
  Q(MEAN('man', 'we\'ve got some breathing room'), 'There is enough time to hire staff.', 'The clinics need better ventilation.', 'The staff can take a break.', 'The contract can be canceled.', '4월 개원 → 채용 여유.', 'intent'),
  Q('How many more workers are needed?', 'At least six', 'Two', 'Four', 'At least ten', 'six more cleaners.', 'detail') ] },
{ lv: 3, s: `W: Have you seen the reviews of our new hiking boots?
M: Yes. People love how light they are.
W: But several mention that the soles wear out within a few months.
M: Have you talked to the factory?
W: They say they used the material we approved.
M: Then the problem is our specification, not their work. I'll get the product team together this week.`, q: [
  Q('Who most likely are the speakers?', 'Employees of an outdoor gear company', 'Hiking guides', 'Factory workers', 'Product reviewers', '하이킹 부츠 리뷰 분석.', 'who'),
  Q(MEAN('woman', 'They say they used the material we approved'), 'The factory followed the instructions.', 'The factory refused to talk.', 'The material was not approved.', 'She disagrees with the reviews.', '공장은 지시대로 함.', 'intent'),
  Q('What will the man do this week?', 'Meet with the product team', 'Visit the factory', 'Respond to reviews', 'Lower the price', 'get the product team together.', 'next') ] },
{ lv: 3, s: `M: We've been asked to present our community garden project at the city council meeting.
W: When is it?
M: Next Tuesday evening. We get ten minutes.
W: Ten minutes? We have three years of results to show.
M: Then we'll have to pick the strongest points. Let's start with the volunteer numbers.`, q: [
  Q('Who most likely are the speakers?', 'Organizers of a community project', 'City council members', 'Professional gardeners', 'News reporters', '프로젝트 발표 준비.', 'who'),
  Q(MEAN('woman', 'Ten minutes?'), 'She thinks the time is too short.', 'She wants to arrive early.', 'She thinks the meeting is too long.', 'She did not hear the man.', '시간 부족.', 'intent'),
  Q('What will the speakers focus on first?', 'Volunteer numbers', 'Funding requests', 'Garden photos', 'A new location', 'volunteer numbers.', 'detail') ] },
{ lv: 3, s: `W: I'm calling about the conference room booking for the twentieth. We're expecting ninety guests now, not sixty.
M: Our largest room seats seventy-five.
W: Oh. Is there any way to make it work?
M: We could open the partition to the adjoining room, but that's an additional fee.
W: That's probably our only option. Could you send me the updated quote?`, q: [
  Q('Who most likely is the man?', 'A venue coordinator', 'A conference speaker', 'A building contractor', 'A caterer', '회의실 예약 담당.', 'who'),
  Q(MEAN('man', 'Our largest room seats seventy-five'), 'The room cannot hold all the guests.', 'He recommends a smaller event.', 'More rooms are available.', 'The woman booked the wrong date.', '90명 수용 불가.', 'intent'),
  Q('What does the woman ask for?', 'A revised price estimate', 'A smaller room', 'A different date', 'A refund', 'updated quote.', 'request') ] },
{ lv: 3, s: `M: Did you hear the Lisbon office missed the deadline on the Tavares account?
W: Again? That's the second time this quarter.
M: Apparently they're still training the new team.
W: Well, the client won't wait forever. Maybe we should take over that account until they're up to speed.
M: I'll raise it with Bernard this afternoon.`, q: [
  Q('Who most likely is Bernard?', 'A senior manager', 'A client', 'A new trainee', 'A Lisbon office worker', '조직 결정 사안을 보고할 상급자.', 'who'),
  Q(MEAN('woman', 'the client won\'t wait forever'), 'The situation needs to be resolved quickly.', 'The client is very patient.', 'The client has canceled the account.', 'She will meet the client.', '고객 인내 한계 → 빨리 해결.', 'intent'),
  Q('What will the man do this afternoon?', 'Discuss the issue with Bernard', 'Travel to Lisbon', 'Call the client', 'Train the new team', 'raise it with Bernard.', 'next') ] },
{ lv: 3, s: `W: The supplier just told me the fabric for the spring collection will be three weeks late.
M: Can't they ship part of it now?
W: I asked. They said the whole order is coming from the same mill.
M2: We do have last season's fabric in storage. It's a similar color.
W: Similar isn't the same, though. Our buyers will notice.`, q: [
  Q('Where do the speakers most likely work?', 'At a clothing company', 'At a fabric mill', 'At a department store', 'At a shipping company', 'spring collection.', 'who'),
  Q(MEAN('woman', 'Similar isn\'t the same, though'), 'She does not want to use the old fabric.', 'She likes the color.', 'She thinks the buyers will agree.', 'She will order more fabric.', '대체 원단 사용 반대.', 'intent'),
  Q('What problem does the woman report?', 'A material delivery will be delayed.', 'A buyer canceled an order.', 'The storage room is full.', 'A color was printed incorrectly.', 'three weeks late.', 'problem') ] },
{ lv: 3, s: `M: The survey results on the new office layout are in.
W: What did people say?
M: Most like the open seating, but they complain there's nowhere to make private calls.
W: We still have the budget for two phone booths.
M: That would solve it. I'll get quotes from the furniture supplier.`, q: [
  Q('What are the speakers mainly discussing?', 'Feedback on an office layout', 'A phone bill', 'A new furniture store', 'A hiring survey', '사무실 배치 설문.', 'topic'),
  Q(MEAN('woman', 'We still have the budget for two phone booths'), 'The company can afford a solution.', 'She wants to cut the budget.', 'Phone booths were already installed.', 'She disagrees with the survey.', '해결책 구매 가능.', 'intent'),
  Q('What will the man do?', 'Request quotes from a supplier', 'Conduct another survey', 'Move to a private office', 'Install the booths himself', 'get quotes.', 'next') ] },
]});
}
