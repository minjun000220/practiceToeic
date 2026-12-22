/* 고난도 모의고사 1회 */
var MOCKS = window.MOCKS || [];
MOCKS.push({
id: 'hard1', title: '고난도 모의고사 1회', lv: 3, desc: '간접 응답·추론·고급 어휘 중심 · 목표 850~990',
p2: [
['Who\'s going to take over the Lambert account?', ['The decision\'s been left to the regional director.', 'He took the account number down.', 'Over by the filing cabinets.'], 0, 'Who → "지역 이사가 결정" 간접 응답.', 'Who', 3],
['When are the revised blueprints due?', ['The architect asked for an extension.', 'They\'re printed in blue ink.', 'Due to the heavy rain.'], 0, 'When → 연장 요청(간접). due 반복 함정.', 'When', 3],
['Why hasn\'t the merger been announced?', ['The legal review isn\'t complete.', 'It was announced on the radio.', 'Two companies.'], 0, 'Why → 법률 검토 미완.', 'Why', 2],
['Where are we holding the investor briefing?', ['Has the date even been set?', 'Briefly, please.', 'Several investors.'], 0, 'Where → 되묻기(날짜도 미정).', 'Where', 3],
['How did the focus group respond to the packaging?', ['Most found it hard to open.', 'In a small group.', 'Respond by Friday.'], 0, 'How(반응) → 내용.', 'How', 2],
['Would you be able to proofread the annual report?', ['Only if the deadline can be pushed back.', 'It\'s waterproof.', 'Annually, yes.'], 0, '요청 → 조건부 수락.', '제안·요청', 3],
['Shouldn\'t we notify the clients about the price change?', ['Marketing is drafting a letter now.', 'It\'s a big change.', 'Yes, the price is right.'], 0, '부정 의문 → 이미 진행 중.', '부정·부가 의문문', 3],
['Do you want to renew the lease or look for a new space?', ['Rents nearby have gone up considerably.', 'Yes, I\'d like that.', 'It\'s a spacious office.'], 0, '선택 → 주변 임대료 상승(=재계약 시사).', '선택 의문문', 3],
['The vendor shipped the wrong components again.', ['Maybe it\'s time we found another supplier.', 'The shipment was on time.', 'They\'re high-quality parts.'], 0, '평서문(문제) → 대안 제시.', '평서문', 2],
['Which candidate impressed you the most?', ['They were all pretty similar, honestly.', 'Very impressive.', 'In the second interview room.'], 0, 'Which → "모두 비슷" 간접.', 'Which·What', 3],
['How long will the system upgrade take?', ['IT said we\'d be back online by noon.', 'It\'s a long system.', 'Upgrade to business class.'], 0, 'How long → 정오 복구(간접).', 'How', 2],
['You\'ve already submitted the grant proposal, right?', ['I\'m waiting for Dr. Haines to sign it.', 'Grant me a minute.', 'It was a generous grant.'], 0, '부가 의문 → 서명 대기.', '부정·부가 의문문', 3],
['Why don\'t we outsource the payroll processing?', ['We tried that two years ago.', 'Because it was processed.', 'The pay is good.'], 0, '제안 → 과거 시도(부정적 뉘앙스).', '제안·요청', 3],
['Isn\'t the keynote speaker arriving tonight?', ['Her flight was rerouted through Denver.', 'The key is on the desk.', 'Yes, she spoke well.'], 0, '부정 의문 → 경로 변경(늦어짐 시사).', '부정·부가 의문문', 3],
['What\'s the status of the Henderson project?', ['We\'re slightly behind schedule.', 'It\'s a status symbol.', 'Mr. Henderson called.'], 0, 'What → 진척 상황.', 'Which·What', 2],
['Has anyone reviewed the safety audit findings?', ['They were only released an hour ago.', 'It was a safe trip.', 'I found my keys.'], 0, '여부 → 방금 공개(간접 아니오).', '일반 의문문', 3],
['I can\'t seem to access the shared drive.', ['The server\'s being rebooted.', 'Drive carefully.', 'It\'s an excellent share price.'], 0, '평서문 → 원인 설명.', '평서문', 2],
['Could you forward me the minutes from Tuesday\'s meeting?', ['Didn\'t Paula send them to everyone?', 'It took only a few minutes.', 'Go forward two blocks.'], 0, '요청 → 되묻기.', '제안·요청', 3],
['Where can I find the updated price list?', ['It hasn\'t been finalized yet.', 'Prices are going up.', 'On the list of names.'], 0, 'Where → 아직 미확정.', 'Where', 2],
['When is the new branch scheduled to open?', ['That depends on the permit.', 'In the downtown area.', 'The branch manager.'], 0, 'When → 허가에 따라 다름.', 'When', 2],
['Are we still on for the client dinner tomorrow?', ['Unless something comes up.', 'It\'s on the table.', 'The dinner was delicious.'], 0, '여부 → 별일 없으면.', '일반 의문문', 3],
['Who signed off on these overtime hours?', ['Shouldn\'t that be on the form?', 'Sign here, please.', 'About ten extra hours.'], 0, 'Who → 되묻기(양식에 있어야 하지 않나).', 'Who', 3],
['Let\'s postpone the launch until the bugs are fixed.', ['The press release has already gone out.', 'There\'s a bug in the kitchen.', 'The launch was a success.'], 0, '제안 → 반대 근거(보도자료 이미 배포).', '평서문', 3],
['Wasn\'t the conference room booked for the whole afternoon?', ['Only until three.', 'Yes, it\'s a good book.', 'For the whole team.'], 0, '부정 의문 → 3시까지만.', '부정·부가 의문문', 2],
['Should I print the handouts in color or black and white?', ['Whichever is cheaper.', 'Yes, print them.', 'They look colorful.'], 0, '선택 → 더 저렴한 쪽.', '선택 의문문', 2],
],
p3: [
{ lv: 3, s: `W: Dmitri, I've been going over the third-quarter figures. Our overhead costs are up eighteen percent.
M: Most of that is the new warehouse lease. We knew it would be expensive at first.
W: Sure, but the board meeting is next week, and they'll want to see a plan to bring costs down.
M: Well, we could sublet the unused section of the warehouse. A logistics firm asked about it last month.`, q: [
  ['What problem does the woman mention?', ['Overhead costs have increased.', 'Sales have declined.', 'A lease has expired.', 'A shipment is late.'], 0, 'overhead costs up 18%.'],
  ['What does the woman say the board will want?', ['A cost-reduction plan', 'A new warehouse', 'A sales forecast', 'A list of suppliers'], 0, 'plan to bring costs down.'],
  ['What does the man suggest?', ['Renting out part of a building', 'Moving to a smaller office', 'Cutting staff', 'Delaying the board meeting'], 0, 'sublet the unused section.'] ] },
{ lv: 3, s: `M: Thanks for meeting with me, Ms. Abara. I understand you're interested in our consulting services.
W: Yes. Our company is expanding into Southeast Asia, but we don't have much experience with the regulations there.
M: That's exactly our specialty. We've helped over forty firms enter that market.
W: Impressive. What would the timeline look like?
M: Typically, the initial assessment takes about six weeks. After that, it depends on the country.`, q: [
  ['What does the woman\'s company plan to do?', ['Enter a new market', 'Merge with a competitor', 'Hire consultants permanently', 'Relocate its headquarters'], 0, 'expanding into Southeast Asia.'],
  ['What does the man emphasize about his firm?', ['Its relevant experience', 'Its low prices', 'Its large staff', 'Its new offices'], 0, '40개 기업 지원.'],
  ['According to the man, what will take six weeks?', ['An initial assessment', 'A legal registration', 'A training program', 'A market launch'], 0, 'initial assessment.'] ] },
{ lv: 3, s: `W: Hi, Raymond. The printer just called. They can't deliver the catalogs until Thursday.
M: Thursday? The trade show starts Wednesday morning.
W: I know. They said a paper shortage delayed everything.
M: Well, we did save the digital version on a tablet. That'll have to do for the first day.`, q: [
  ['What problem are the speakers discussing?', ['A delayed delivery', 'A canceled trade show', 'A printing error', 'A lost tablet'], 0, '카탈로그 배송 지연.'],
  ['What caused the problem?', ['A shortage of materials', 'A broken machine', 'A mistake in the order', 'Bad weather'], 0, 'paper shortage.'],
  ['What does the man imply when he says, "That\'ll have to do for the first day"?', ['A temporary solution is acceptable.', 'The trade show will be shortened.', 'The tablet is broken.', 'They should cancel their booth.'], 0, '임시방편으로 충분하다는 의미.'] ] },
{ lv: 3, s: `M: Excuse me, I'm with Halvorsen Engineering. We have a group booking for twelve rooms starting tonight.
W: Let me check. Yes, I have it here, but it's under Halvorsen Construction.
M: That's our parent company. Will that be a problem?
W: Not at all. However, only ten rooms are ready right now. Housekeeping should have the other two done within an hour.
M: That's fine. Most of the team is still at the site anyway.`, q: [
  ['What is the man doing?', ['Checking in for a group', 'Booking a conference room', 'Complaining about a bill', 'Applying for a job'], 0, 'group booking.'],
  ['What does the woman say about the booking?', ['It is under a different name.', 'It was canceled.', 'It is for next week.', 'It was double-booked.'], 0, 'under Halvorsen Construction.'],
  ['Why is the man not concerned about the delay?', ['Many team members have not arrived yet.', 'He will stay elsewhere.', 'He received a discount.', 'He is leaving early.'], 0, 'still at the site.'] ] },
{ lv: 3, s: `W: Ken, Priya, do either of you know why the website traffic dropped so sharply last week?
M: It might be the search engine update. A lot of companies lost rankings.
W2: Actually, I think it's our product pages. They load really slowly since we added the new videos.
W: Hmm, that would explain why mobile visitors left so quickly.
M: I can run a speed test today and compress the videos if needed.`, q: [
  ['What problem are the speakers discussing?', ['A drop in website traffic', 'A rise in returns', 'A software bug', 'A negative review'], 0, 'traffic dropped.'],
  ['According to Priya, what is the cause of the problem?', ['Slow-loading pages', 'A search engine update', 'A pricing error', 'A broken link'], 0, '느린 페이지 로딩.'],
  ['What does the man offer to do?', ['Test the website speed', 'Remove the product pages', 'Contact the search engine', 'Hire a designer'], 0, 'run a speed test.'] ] },
{ lv: 3, s: `M: Elaine, the city council approved the new zoning rules yesterday. Our plans for the retail complex may need to change.
W: How so?
M: Buildings in that district are now limited to four stories. Our design has six.
W: Then we'll lose a third of the rental space. That affects the whole financial model.
M: Right. I've asked the architects to explore adding an underground level instead.`, q: [
  ['What did the city council do?', ['Approved new zoning rules', 'Rejected a building permit', 'Raised property taxes', 'Sold public land'], 0, 'zoning rules.'],
  ['Why is the woman concerned?', ['Rental space will be reduced.', 'Construction costs will rise.', 'The architects quit.', 'The site is too small.'], 0, 'lose a third of the rental space.'],
  ['What has the man asked the architects to do?', ['Consider an underground level', 'Add two more floors', 'Move the project', 'Reduce the budget'], 0, 'underground level.'] ] },
{ lv: 3, s: `W: Hello, I'm calling about the conference registration. I signed up for the full three days, but my manager now needs me back at the office on Friday.
M: I see. Would you like to switch to the two-day pass?
W: Yes, if possible. Can I get a refund for the difference?
M: Since the conference is less than two weeks away, I can only offer a credit toward next year's event.
W: Hmm. I suppose that's better than nothing.`, q: [
  ['Why is the woman calling?', ['To change a registration', 'To register a colleague', 'To book a hotel', 'To request an invoice'], 0, '등록 변경.'],
  ['Why can\'t the man offer a refund?', ['The event is less than two weeks away.', 'The woman paid in cash.', 'Refunds are never allowed.', 'The woman registered late.'], 0, '2주 이내.'],
  ['What does the woman mean when she says, "I suppose that\'s better than nothing"?', ['She reluctantly accepts the offer.', 'She wants to cancel completely.', 'She will speak to a manager.', 'She is very satisfied.'], 0, '마지못해 수락.'] ] },
{ lv: 3, g: `<table><tr><th>Supplier</th><th>Unit Cost</th><th>Lead Time</th></tr><tr><td>Norvik</td><td>$4.10</td><td>3 weeks</td></tr><tr><td>Castell</td><td>$3.80</td><td>6 weeks</td></tr><tr><td>Bramley</td><td>$4.50</td><td>1 week</td></tr><tr><td>Ozuna</td><td>$3.95</td><td>4 weeks</td></tr></table>`, s: `M: Lydia, we need to pick a supplier for the new valves. Production starts in five weeks.
W: Castell is the cheapest, but we can't wait that long.
M: Right. And Bramley is fast, but way too expensive for an order this size.
W: Then let's go with the cheapest one that can still deliver in time.
M: Agreed. I'll place the order this afternoon.`, q: [
  ['What are the speakers trying to do?', ['Choose a supplier', 'Hire staff', 'Set a launch date', 'Cut production'], 0, 'pick a supplier.'],
  ['Look at the graphic. Which supplier will the speakers most likely choose?', ['Norvik', 'Castell', 'Bramley', 'Ozuna'], 3, '5주 내 배송 가능(Norvik 3, Bramley 1, Ozuna 4) 중 최저가 → Ozuna $3.95.'],
  ['What will the man do this afternoon?', ['Place an order', 'Visit a factory', 'Call Castell', 'Revise a budget'], 0, 'place the order.'] ] },
{ lv: 3, s: `W: Victor, I just finished interviewing the last candidate for the analyst role.
M: How did it go?
W: She has strong technical skills, but she's never worked in finance.
M: Neither had Jordan when we hired him, and he's one of our best.
W: That's true. Let's invite her back to meet the team.`, q: [
  ['What position are the speakers hiring for?', ['An analyst', 'A sales representative', 'A receptionist', 'An engineer'], 0, 'analyst role.'],
  ['What concern does the woman have about the candidate?', ['She lacks industry experience.', 'She asked for a high salary.', 'She is unavailable until next year.', 'Her technical skills are weak.'], 0, '금융 경험 없음.'],
  ['Why does the man mention Jordan?', ['To show that the concern may not matter', 'To suggest Jordan should interview her', 'To compare their salaries', 'To announce Jordan\'s promotion'], 0, '경험 없이도 성공한 사례 → 걱정 불필요.'] ] },
{ lv: 3, s: `M: Hi, I'm calling from Greenleaf Apartments' management office. We received your complaint about the noise from the unit above you.
W: Yes, it's been going on every night past midnight.
M: I've spoken to the tenant, and they've agreed to keep it down. They said they didn't realize the floors were so thin.
W: I hope that fixes it. If not, what are my options?
M: We could look at moving you to a top-floor unit when one becomes available.`, q: [
  ['Why is the man calling?', ['To follow up on a complaint', 'To collect rent', 'To schedule repairs', 'To announce a rent increase'], 0, '소음 민원 후속.'],
  ['What did the other tenant say?', ['They were unaware of the problem.', 'They will move out.', 'They want compensation.', 'They are not responsible.'], 0, 'didn\'t realize the floors were so thin.'],
  ['What option does the man mention?', ['Relocating to another unit', 'Reducing the rent', 'Installing soundproofing', 'Ending the lease early'], 0, 'top-floor unit.'] ] },
{ lv: 3, s: `W: Mr. Osei, the shipment of medical supplies to the clinic in Accra was held at customs.
M: Again? What's the issue this time?
W: The import permit expired last Friday. Nobody noticed.
M: That's a costly oversight. How quickly can we get it renewed?
W: The agency says three business days if we apply in person. I've already booked an appointment for tomorrow.`, q: [
  ['What problem does the woman report?', ['A shipment is held at customs.', 'Supplies were damaged.', 'A clinic closed.', 'A payment failed.'], 0, 'held at customs.'],
  ['What caused the problem?', ['An expired permit', 'Incorrect labeling', 'Missing payment', 'A strike'], 0, 'permit expired.'],
  ['What has the woman already done?', ['Scheduled an appointment', 'Contacted the clinic', 'Paid a fine', 'Sent a new shipment'], 0, 'booked an appointment.'] ] },
{ lv: 3, s: `M: Nadia, Leo, the client wants the ad campaign to launch two weeks earlier than planned.
W: Two weeks? We haven't even finished filming.
M2: We could use the footage from the pilot shoot for the first ads. It's decent quality.
W: That might work for social media, but not for television.
M: Then let's launch online first and roll out the TV spots on the original date.
M2: I'll start editing the pilot footage today.`, q: [
  ['What does the client want?', ['An earlier launch', 'A bigger budget', 'A new actor', 'More TV ads'], 0, '2주 앞당김.'],
  ['What concern does the woman raise?', ['Some footage is unsuitable for TV.', 'The client is unhappy.', 'The budget is too low.', 'The editor is unavailable.'], 0, 'TV엔 부적합.'],
  ['What will Leo do today?', ['Edit existing footage', 'Call the client', 'Schedule filming', 'Buy TV airtime'], 0, 'editing the pilot footage.'] ] },
{ lv: 3, s: `W: Arthur, did you see the memo about the new travel policy?
M: I did. Economy class for all flights under six hours, even for executives.
W: That'll be unpopular. Some of the senior staff fly to London every month.
M: That's over six hours, though, so it won't affect them.
W: Oh, good point. It's mostly the domestic trips, then.`, q: [
  ['What are the speakers discussing?', ['A new travel policy', 'A trip to London', 'An executive promotion', 'A booking error'], 0, 'travel policy.'],
  ['What does the policy require?', ['Economy class on shorter flights', 'Approval for all trips', 'Fewer business trips', 'Booking through one agency'], 0, '6시간 미만 이코노미.'],
  ['What does the man point out?', ['Flights to London are not affected.', 'The policy will be reversed.', 'Executives are exempt.', 'Domestic travel will stop.'], 0, '런던은 6시간 초과.'] ] },
],
p4: [
{ lv: 3, t: '회의 발언', s: `I'd like to begin today's meeting with an update on the customer loyalty program. Since its launch in January, enrollment has exceeded our projections by about thirty percent. However, redemption rates — that is, how often members actually use their points — are lower than expected. Our research suggests that many members find the points system confusing. So, over the next month, the design team will simplify the rewards structure. I'll ask each of you to send me feedback from your stores by the fifteenth.`, q: [
  ['What has exceeded expectations?', ['Program enrollment', 'Point redemption', 'Store sales', 'Customer complaints'], 0, 'enrollment exceeded projections.'],
  ['According to the speaker, what is the problem?', ['Members find the system confusing.', 'Rewards are too expensive.', 'Stores are understaffed.', 'The app crashes often.'], 0, 'points system confusing.'],
  ['What are listeners asked to do?', ['Send feedback from their stores', 'Design new rewards', 'Enroll more members', 'Attend a training'], 0, 'send me feedback.'] ] },
{ lv: 3, t: '전화 메시지', s: `Hi, Mr. Lindqvist. This is Farah Hosseini from Meridian Legal. I've reviewed the partnership agreement you sent over. Overall, it's solid, but clause fourteen concerns me. As written, it would allow your partner to sell their share without consulting you. I've drafted alternative language, which I'll e-mail shortly. I'd strongly recommend not signing anything until we've had a chance to talk. I'm in court most of tomorrow, but I'm free after four.`, q: [
  ['Who most likely is the speaker?', ['A lawyer', 'A business partner', 'A real estate agent', 'An accountant'], 0, 'Meridian Legal, 계약서 검토.'],
  ['What concern does the speaker have about clause fourteen?', ['It lets a partner sell shares without consultation.', 'It sets the price too low.', 'It is poorly translated.', 'It conflicts with tax law.'], 0, 'sell share without consulting.'],
  ['Why does the speaker say, "I\'m in court most of tomorrow"?', ['To explain when she is available', 'To refuse the case', 'To request a postponement of the court date', 'To apologize for a mistake'], 0, '4시 이후 가능함을 알리기 위해.'] ] },
{ lv: 3, t: '뉴스', s: `In business news, Calloway Industries has announced plans to acquire Pemberton Robotics for an estimated two point four billion dollars. The deal, which still requires regulatory approval, would make Calloway the largest manufacturer of industrial robots in North America. Analysts say the move reflects growing demand for automation in warehouses. Pemberton's shares rose eleven percent following the announcement, while Calloway's fell slightly as investors questioned the high price.`, q: [
  ['What is the news report about?', ['A planned acquisition', 'A factory closure', 'A new robot model', 'A change in leadership'], 0, 'acquire Pemberton Robotics.'],
  ['What is still needed to complete the deal?', ['Regulatory approval', 'Shareholder votes', 'Additional funding', 'A new contract'], 0, 'requires regulatory approval.'],
  ['Why did Calloway\'s share price fall?', ['Investors were concerned about the cost.', 'Profits declined.', 'A product was recalled.', 'Its CEO resigned.'], 0, 'questioned the high price.'] ] },
{ lv: 3, t: '견학 안내', s: `Welcome to the Thornfield Water Treatment Plant. This facility processes about ninety million liters of water a day for the entire eastern region. As we move through, you'll see each stage, from filtration to chemical treatment. A reminder that the floors in the filtration hall can be slippery, so please hold the handrails. Also, the chemical storage area is restricted, so we'll be observing it from the viewing gallery. Any questions before we head in? Good — then follow me.`, q: [
  ['Where is the tour taking place?', ['At a water treatment plant', 'At a chemical factory', 'At a power station', 'At a laboratory'], 0, 'Water Treatment Plant.'],
  ['What are listeners warned about?', ['Slippery floors', 'Loud noises', 'Strong smells', 'High temperatures'], 0, 'slippery.'],
  ['How will listeners see the chemical storage area?', ['From a viewing gallery', 'On a video screen', 'With protective suits', 'They will not see it at all'], 0, 'viewing gallery.'] ] },
{ lv: 3, t: '광고', s: `Running a small business means wearing many hats — but accounting doesn't have to be one of them. LedgerLine is cloud-based software that automatically tracks expenses, sends invoices, and even prepares your quarterly tax filings. Unlike other programs, LedgerLine connects directly with over two hundred banks, so there's no manual data entry. Start your free sixty-day trial today — no credit card required. After that, plans start at just nineteen dollars a month.`, q: [
  ['Who is the advertisement intended for?', ['Small business owners', 'Professional accountants', 'Bank employees', 'Students'], 0, 'running a small business.'],
  ['What feature distinguishes LedgerLine from other programs?', ['It connects directly with banks.', 'It is free forever.', 'It includes personal training.', 'It works offline.'], 0, 'Unlike other programs, connects with 200 banks.'],
  ['What is mentioned about the trial?', ['It does not require a credit card.', 'It lasts thirty days.', 'It is limited to new banks.', 'It includes tax filing only.'], 0, 'no credit card required.'] ] },
{ lv: 3, t: '사내 공지', s: `Good afternoon. I want to address the rumors about restructuring. Yes, the company is merging the sales and marketing departments, effective next quarter. No, this does not mean layoffs. Every current employee will keep their position, though some reporting lines will change. You'll receive a detailed organization chart by the end of the week. Honestly, I think this will make us faster and more coordinated. If you have concerns, my door is always open.`, q: [
  ['What is the speaker mainly discussing?', ['A departmental merger', 'A new product', 'A hiring freeze', 'Office relocation'], 0, 'merging sales and marketing.'],
  ['What does the speaker say about jobs?', ['No positions will be eliminated.', 'Some staff will be transferred abroad.', 'New positions will be created.', 'Salaries will be reduced.'], 0, 'does not mean layoffs.'],
  ['What does the speaker mean by "my door is always open"?', ['Employees can come to her with concerns.', 'Her office is being renovated.', 'She works late every night.', 'The meeting is optional.'], 0, '언제든 상담 가능.'] ] },
{ lv: 3, t: '라디오 방송', s: `This is Business Hour on WNTR. Today's guest is Hiroshi Tanabe, whose start-up, Kinetic Grid, has developed a way to generate electricity from the vibrations of passing trains. Kinetic Grid's panels are already installed along a twelve-kilometer stretch of track outside Osaka, where they power signals and station lighting. Mr. Tanabe will tell us how the idea began — and why he turned down an offer from one of Japan's largest energy companies. But first, a word from our sponsors.`, q: [
  ['What has Kinetic Grid developed?', ['A way to produce electricity from vibrations', 'A high-speed train', 'A new type of lighting', 'A railway safety system'], 0, 'electricity from vibrations.'],
  ['What is mentioned about the panels near Osaka?', ['They power signals and lighting.', 'They were removed.', 'They are being tested in a lab.', 'They cost twelve million dollars.'], 0, 'power signals and station lighting.'],
  ['What will listeners hear next?', ['Advertisements', 'An interview', 'A news update', 'A weather report'], 0, 'a word from our sponsors.'] ] },
{ lv: 3, t: '연설', s: `It's a privilege to accept this award on behalf of the entire Ridgeway Hospital nursing staff. When we introduced the bedside handover system three years ago, many people doubted it would work. Changing shifts at the patient's bedside, rather than at the nurses' station, seemed time-consuming. But medication errors on our wards have since dropped by forty percent, and patient satisfaction scores are the highest in the region. This recognition truly belongs to the nurses who made it happen.`, q: [
  ['Who is the speaker most likely representing?', ['Hospital nurses', 'Patients', 'Pharmacists', 'Hospital investors'], 0, 'nursing staff.'],
  ['What was initially a concern about the new system?', ['It would take too much time.', 'It would be expensive.', 'Patients would dislike it.', 'It required new equipment.'], 0, 'seemed time-consuming.'],
  ['What result does the speaker mention?', ['Fewer medication errors', 'Shorter hospital stays', 'More staff hired', 'Lower costs'], 0, 'errors dropped 40%.'] ] },
{ lv: 3, t: '워크숍 안내', s: `Welcome to Negotiation Strategies for Procurement Professionals. Over the next two days, we'll work through real contract scenarios drawn from the manufacturing sector. You'll be paired with a partner for each role-play, and partners will rotate after every session — so you'll get to work with almost everyone. Please note that today's session runs until five thirty, half an hour longer than printed in your program. Tomorrow's schedule is unchanged.`, q: [
  ['Who are the listeners?', ['Procurement professionals', 'Factory workers', 'Sales trainees', 'Lawyers'], 0, 'for Procurement Professionals.'],
  ['What does the speaker say about partners?', ['They will change after each session.', 'Listeners can choose their own.', 'They are from the same company.', 'They will stay the same both days.'], 0, 'rotate after every session.'],
  ['What change does the speaker mention?', ['Today\'s session will end later than printed.', 'Tomorrow\'s session is canceled.', 'The venue has changed.', 'Lunch will be shorter.'], 0, '30분 연장.'] ] },
{ lv: 3, t: '전화 메시지', s: `Hello, this is Gareth Pryce from Pryce & Sons Builders, returning your call about the kitchen remodel. I looked at the photos you sent, and the work you described is definitely doable. One thing, though: the wall between the kitchen and dining room is load-bearing. Removing it would require a structural engineer's report and a permit from the city, which could add four to six weeks. If timing is critical, we might consider widening the doorway instead. Give me a call when you get a chance.`, q: [
  ['What project is the speaker discussing?', ['A kitchen remodel', 'A roof repair', 'A new garage', 'A bathroom renovation'], 0, 'kitchen remodel.'],
  ['What would be required to remove the wall?', ['An engineer\'s report and a permit', 'Additional workers', 'A larger budget only', 'The neighbors\' approval'], 0, 'structural engineer\'s report + permit.'],
  ['What does the speaker suggest if timing is important?', ['Widening a doorway', 'Hiring a different builder', 'Starting immediately', 'Removing a different wall'], 0, 'widening the doorway.'] ] },
],
p5: [
['The committee will convene ------- the quarterly figures have been audited.', ['once', 'despite', 'whereas', 'notwithstanding'], 0, 'once + 절: ~하는 즉시.', 'conj', 3],
['Ms. Vance\'s proposal was rejected, ------- its innovative approach.', ['notwithstanding', 'nevertheless', 'although', 'even if'], 0, 'notwithstanding + 명사(뒤에 와도 됨): ~에도 불구하고.', 'prep', 3],
['The new regulations are intended to ------- unfair pricing practices.', ['curb', 'cure', 'curve', 'curl'], 0, 'curb: 억제하다.', 'vocab', 3],
['Had the shipment been inspected more -------, the defect would have been detected.', ['thorough', 'thoroughly', 'thoroughness', 'thoroughgoing'], 1, '도치 가정법 + 부사.', 'pos', 3],
['Applicants are expected to be ------- in at least two languages.', ['proficient', 'efficient', 'sufficient', 'deficient'], 0, 'proficient in: ~에 능숙한.', 'vocab', 3],
['The CFO insisted that the audit ------- before the board meeting.', ['be completed', 'is completed', 'was completed', 'completes'], 0, 'insist (주장·요구) that + (should) be p.p.', 'subjunctive', 3],
['Revenue from overseas markets now accounts ------- nearly half of total sales.', ['for', 'to', 'with', 'by'], 0, 'account for: 차지하다.', 'prep', 2],
['------- the merger is finalized, both companies will operate independently.', ['Until', 'By', 'During', 'Upon'], 0, '절 → Until.', 'conj', 3],
['The marketing team\'s presentation was ------- persuasive than the one delivered last quarter.', ['considerably more', 'considerable more', 'more considerable', 'considerably most'], 0, '비교급 강조 부사 considerably.', 'compare', 3],
['Only employees with ------- clearance may enter the research wing.', ['authorized', 'authorizing', 'authority', 'authoritatively'], 0, 'clearance 수식 → authorized(인가된).', 'pos', 3],
['The CEO attributed the company\'s turnaround ------- its renewed focus on customer service.', ['to', 'for', 'with', 'on'], 0, 'attribute A to B.', 'prep', 3],
['Neither the supplier ------- the distributor accepted responsibility for the delay.', ['nor', 'or', 'and', 'but'], 0, 'neither A nor B.', 'coord', 2],
['The consultant\'s recommendations, ------- implemented, could save the firm millions.', ['if', 'unless', 'whether', 'so'], 0, 'if (they are) implemented 생략 구문.', 'conj', 3],
['The contract is ------- upon the approval of the board of directors.', ['contingent', 'consistent', 'confident', 'continuous'], 0, 'contingent upon: ~에 달려 있는.', 'vocab', 3],
['So ------- was the demand for the new model that the factory added a third shift.', ['overwhelming', 'overwhelmingly', 'overwhelmed', 'overwhelm'], 0, 'So + 형용사 + be + 주어 도치.', 'subjunctive', 3],
['The firm has ------- its reputation as a leader in sustainable design.', ['solidified', 'solidarity', 'solidly', 'solidity'], 0, 'has + p.p.', 'pos', 2],
['Ms. Okafor, ------- expertise in tax law is widely recognized, will lead the seminar.', ['whose', 'who', 'whom', 'which'], 0, '소유격 관계대명사.', 'relative', 2],
['Customers who wish to ------- their subscriptions must do so in writing.', ['terminate', 'terminal', 'termination', 'terminating'], 0, 'wish to + 동사원형.', 'pos', 2],
['The report highlights the need for ------- investment in infrastructure.', ['sustained', 'sustaining', 'sustains', 'sustain'], 0, '지속적인 → sustained.', 'participle', 3],
['------- to the public in 1987, the museum now attracts over a million visitors a year.', ['Opened', 'Opening', 'Having opening', 'To open'], 0, '수동 분사구문.', 'participle', 3],
['The new procedures will be ------- introduced over a six-month period.', ['gradually', 'gradual', 'graduation', 'graduate'], 0, 'be + 부사 + p.p.', 'adverb', 2],
['It is imperative that every invoice ------- by the department head.', ['be signed', 'is signed', 'signs', 'will be signed'], 0, 'imperative that + 동사원형.', 'subjunctive', 3],
['The negotiations reached a(n) ------- after both sides refused to compromise.', ['impasse', 'impulse', 'impact', 'implement'], 0, 'impasse: 교착 상태.', 'vocab', 3],
['Rarely ------- such a significant increase in quarterly profits.', ['has the company reported', 'the company has reported', 'did the company reports', 'the company reported'], 0, 'Rarely 문두 도치.', 'subjunctive', 3],
['The warranty does not cover damage ------- from improper use.', ['resulting', 'resulted', 'results', 'to result'], 0, '능동 현재분사 resulting from.', 'participle', 3],
['The board will review ------- proposals are submitted before the deadline.', ['whatever', 'whoever', 'which', 'what if'], 0, '복합관계형용사 whatever + 명사.', 'nounclause', 3],
['Profits have risen ------- since the company streamlined its operations.', ['appreciably', 'appreciable', 'appreciate', 'appreciation'], 0, '동사 수식 부사.', 'pos', 3],
['Each of the branch managers ------- expected to submit a revised budget.', ['is', 'are', 'were', 'have been'], 0, 'Each of → 단수.', 'agree', 2],
['The company plans to ------- its older vehicles in favor of electric models.', ['phase out', 'phase in', 'carry out', 'turn in'], 0, 'phase out: 단계적으로 폐지하다.', 'vocab', 3],
['The more ------- the instructions, the fewer errors the staff will make.', ['explicit', 'explicitly', 'explicitness', 'explicate'], 0, 'The 비교급 + 형용사(보어).', 'compare', 3],
],
p6: [
{ lv: 3, type: 'E-mail', title: 'Subject: Discontinuation of the Model K-200', text: `<p>Dear Valued Partner,</p>
<p>After careful consideration, Vestra Electronics has decided to discontinue the Model K-200 printer, {1} December 31. This decision reflects declining demand as customers increasingly move to wireless models.</p>
<p>We will continue to supply replacement parts and ink cartridges for the K-200 for at least five years. {2}. Retailers holding unsold stock may return it for full credit {3} the end of the first quarter.</p>
<p>We recognize that this change may require adjustments to your inventory planning, and we are grateful for your {4} support.</p>`, qs: [
  [['effective', 'effectively', 'effect', 'effectiveness'], 0, 'effective + 날짜: ~부로.', '어휘'],
  [['Technical support will also remain available during this period', 'The K-200 was released in 2015', 'Our headquarters is in Seoul', 'Wireless printers are more expensive'], 0, '부품 공급 지속 + 기술 지원도 지속.', '문장 삽입'],
  [['until', 'among', 'within', 'since'], 0, '~까지 계속 반품 가능 → until.', '문법'],
  [['continued', 'continuous', 'continuing', 'continuation'], 0, 'continued support: 지속적인 지원(관용).', '어휘'] ] },
{ lv: 3, type: 'Memo', title: 'To: All Department Heads / Re: Revised Procurement Policy', text: `<p>Effective immediately, all purchases exceeding $5,000 must be approved by the finance director {1} a purchase order is issued. This measure is being introduced to strengthen budgetary control.</p>
<p>{2}. Department heads who anticipate large expenditures in the coming quarter are encouraged to submit requests early, as reviews may take up to ten business days.</p>
<p>Purchases made without the required approval will not be {3}. Please share this information with relevant members of your team and direct any {4} to the finance office.</p>`, qs: [
  [['before', 'after', 'while', 'unless'], 0, '발행 전에 승인.', '문법'],
  [['Purchases below this amount will continue to follow the existing process', 'The finance director joined us in May', 'Budgets were cut last year', 'Our auditors are from an outside firm'], 0, '기준 미만 처리 안내.', '문장 삽입'],
  [['reimbursed', 'reimbursing', 'reimburse', 'reimbursement'], 0, 'be + p.p.', '문법'],
  [['inquiries', 'inquire', 'inquiring', 'inquired'], 0, 'any + 명사.', '문법'] ] },
{ lv: 3, type: 'Article', title: 'Port Authority Approves Expansion', text: `<p>The Halden Port Authority has approved a $780 million expansion plan that will double the port's container capacity by 2030. The project includes dredging the main channel and constructing two new berths {1} of accommodating the world's largest cargo ships.</p>
<p>Supporters argue the expansion is essential if Halden is to remain competitive. {2}, environmental groups have raised concerns about the impact of dredging on local marine life.</p>
<p>{3}. Officials have pledged to {4} the project's environmental effects through an independent monitoring panel.</p>`, qs: [
  [['capable', 'able', 'possible', 'competent'], 0, 'capable of -ing.', '어휘'],
  [['However', 'Therefore', 'Likewise', 'Consequently'], 0, '찬성 ↔ 우려 → However.', '접속부사'],
  [['Construction is scheduled to begin next spring', 'Halden was founded in the 1600s', 'The port employs many tourists', 'Ships are getting smaller'], 0, '일정 안내 → 이어서 모니터링 약속.', '문장 삽입'],
  [['monitor', 'monitored', 'monitoring', 'monitors'], 0, 'pledge to + 동사원형.', '문법'] ] },
{ lv: 3, type: 'Letter', title: 'Dear Dr. Ishikawa,', text: `<p>On behalf of the organizing committee, I am delighted to invite you to deliver the keynote address at the International Symposium on Renewable Materials, to be held in Lisbon from May 20 to 22.</p>
<p>Your research on biodegradable polymers has been {1} influential in our field, and we believe our attendees would benefit greatly from your insights. {2}.</p>
<p>The committee will cover your travel and accommodation expenses, and an honorarium will be provided. We would be grateful if you could let us know {3} you are able to accept by March 1. Should you have any questions, please do not hesitate to contact me {4}.</p>`, qs: [
  [['particularly', 'particular', 'particularity', 'particulars'], 0, '형용사 수식 부사.', '문법'],
  [['The address would be scheduled for the morning of May 20 and last approximately 45 minutes', 'Lisbon is a beautiful city', 'Our committee meets monthly', 'Polymers are widely used in packaging'], 0, '기조연설 세부 사항.', '문장 삽입'],
  [['whether', 'that', 'what', 'which'], 0, '~인지 → whether.', '문법'],
  [['directly', 'direct', 'direction', 'director'], 0, '동사 수식 부사.', '문법'] ] },
],
p7: [
{ lv: 3, ps: [{ type: 'Notice', title: 'Notice of Fare Adjustment', html: `<p>Effective March 1, single-ride fares on all Metro Transit buses and trains will increase from $2.50 to $2.75. Monthly passes will remain at $95, and discounted fares for seniors and students will not change. The adjustment is necessary to offset rising fuel and maintenance costs. Riders are encouraged to switch to the reloadable TransitCard, which offers a 10% discount on single rides.</p>` }], qs: [
  ['What is the purpose of the notice?', ['To announce a fare increase', 'To introduce a new route', 'To advertise a discount for seniors', 'To report a service disruption'], 0, '요금 인상.', 'purpose'],
  ['How much will a single ride cost with a TransitCard after March 1?', ['About $2.25', 'About $2.48', '$2.50', '$2.75'], 1, '$2.75 × 0.9 ≈ $2.48.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Text Message Chain', title: '', html: `<p class="chat-line"><b>Irene Holt [10:02 A.M.]</b> The investors want to move the call up to 11. Can you make it?</p>
<p class="chat-line"><b>Sunil Rao [10:03 A.M.]</b> I'm meeting the auditors until 11:30.</p>
<p class="chat-line"><b>Irene Holt [10:04 A.M.]</b> They mainly want the cash-flow projections. Those are yours.</p>
<p class="chat-line"><b>Sunil Rao [10:06 A.M.]</b> I'll send you the latest file now. You know it as well as I do.</p>` }], qs: [
  ['Why is Mr. Rao unable to join the call?', ['He has another meeting.', 'He is traveling.', 'He is preparing a report.', 'He is ill.'], 0, '감사인 미팅.', 'detail'],
  ['At 10:06 A.M., what does Mr. Rao imply when he writes, "You know it as well as I do"?', ['Ms. Holt can present the projections herself.', 'Ms. Holt made an error.', 'The file is outdated.', 'He wants to cancel the call.'], 0, '당신도 충분히 설명 가능.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'E-mail', title: 'Subject: Your Application — Ref. 2291-B', html: `<p>Dear Ms. Delacroix,</p><p>Thank you for your application for the position of Senior Logistics Coordinator. While your experience in freight management is impressive, the role requires a valid commercial driver's license, which your application did not indicate. If you hold such a license, please send a copy by Friday, and we will be happy to move your application forward. Otherwise, we will keep your résumé on file for future openings that may better match your qualifications.</p><p>Regards,<br>Talent Acquisition, Ostrava Freight</p>` }], qs: [
  ['Why was the e-mail sent?', ['To request missing information', 'To offer a position', 'To schedule an interview', 'To confirm a start date'], 0, '면허 정보 요청.', 'purpose'],
  ['What is suggested about Ms. Delacroix\'s application?', ['It may not proceed without a license.', 'It was submitted late.', 'It was rejected outright.', 'It lacked references.'], 0, '면허 없으면 진행 불가.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Regional Airline Reports Record Year', html: `<p>Skyline Regional posted record profits last year, driven by strong demand on its routes to smaller cities that larger carriers have abandoned. — [1] — The airline carried 4.2 million passengers, up 22 percent from the previous year. — [2] —</p><p>CEO Maribel Ortiz credited the airline's decision to replace its aging turboprops with fuel-efficient jets. — [3] — The new aircraft have reduced fuel costs by nearly a third. — [4] — Ortiz added that the airline plans to add eight routes next year, though she declined to name them.</p>` }], qs: [
  ['What contributed to Skyline Regional\'s success?', ['Serving routes that other airlines left', 'Lowering ticket prices', 'Merging with a larger carrier', 'Adding international flights'], 0, '대형사 철수 소도시 노선.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "They also allow the airline to fly longer distances without refueling."', ['[1]', '[2]', '[3]', '[4]'], 3, '"They" = new aircraft, 연비 장점 뒤 추가 장점 → [4].', 'insert'],
  ['What is indicated about the new routes?', ['Their destinations have not been disclosed.', 'They will begin this month.', 'They are all international.', 'They were canceled.'], 0, 'declined to name them.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Web Page', title: 'Corvane Coworking — Membership Terms', html: `<p><b>Hot Desk</b> ($180/month): Access to any open desk, 8 A.M.–8 P.M. weekdays.</p><p><b>Dedicated Desk</b> ($320/month): Your own desk with lockable storage, 24/7 access.</p><p><b>Private Office</b> (from $850/month): Enclosed office for teams of 2–6, 24/7 access, includes 10 hours of meeting room use.</p><p>All members may book meeting rooms at $25/hour. Memberships renew automatically each month unless canceled in writing at least 14 days before the renewal date.</p>` }], qs: [
  ['Which membership would suit someone who needs to work on weekends?', ['Hot Desk only', 'Dedicated Desk or Private Office', 'Hot Desk or Dedicated Desk', 'None of them'], 1, '24/7 access → Dedicated Desk, Private Office.', 'infer'],
  ['What is true about cancellation?', ['It must be done in writing in advance.', 'It requires a fee.', 'It can be done at any time by phone.', 'It is not allowed during the first year.'], 0, 'in writing 14 days before.', 'notTrue'],
  ['How much would a Hot Desk member pay for 3 hours in a meeting room?', ['$25', '$50', '$75', 'Nothing'], 2, '$25 × 3.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Memo', title: 'To: Production Staff / From: Plant Manager', html: `<p>Following last month's inspection, the regional safety board has issued three recommendations that we are required to implement by June 30. First, all forklift operators must complete a refresher certification course. Second, the emergency exits on the east side of the plant must be clearly marked with illuminated signs. Third, protective eyewear must be worn at all times on the assembly floor — not only when operating machinery, as was previously the case.</p><p>The certification course will be offered on three dates in May. Sign-up sheets are posted in the break room.</p>` }], qs: [
  ['Why was the memo written?', ['To explain required safety changes', 'To announce a plant closure', 'To introduce a new manager', 'To schedule an inspection'], 0, '안전 권고 시행.', 'purpose'],
  ['What change is being made regarding eyewear?', ['It must now be worn at all times on the assembly floor.', 'It will be provided free of charge.', 'It is no longer required.', 'It must be replaced monthly.'], 0, 'at all times.', 'detail'],
  ['What can be inferred about the forklift operators?', ['They have been certified before.', 'They are newly hired.', 'They work only on the east side.', 'They failed the inspection.'], 0, 'refresher = 재교육 → 이전 자격 보유.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Letter', title: 'Dear Mr. Abernathy,', html: `<p>I am writing regarding your recent stay at the Cliffside Inn. We were sorry to learn that the renovation work on the adjacent wing disturbed your rest, and that our staff did not inform you of it at check-in. This was an oversight on our part.</p><p>As a gesture of apology, we have refunded the cost of one night to your credit card and would like to offer you a complimentary two-night stay, valid for twelve months. The renovation is expected to be completed by the end of next month.</p><p>Sincerely,<br>Renata Vogel, Guest Relations Manager</p>` }], qs: [
  ['What was Mr. Abernathy\'s main complaint?', ['Noise from construction', 'A billing error', 'A dirty room', 'Rude staff'], 0, '공사 소음.', 'detail'],
  ['What does Ms. Vogel admit?', ['Guests were not told about the renovation.', 'The room was overbooked.', 'The refund was late.', 'The hotel was understaffed.'], 0, 'did not inform you.', 'detail'],
  ['The word "gesture" in paragraph 2, line 1, is closest in meaning to', ['expression', 'movement', 'signal', 'reaction'], 0, 'a gesture of apology = 사과의 표시.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Online Chat Discussion', title: '', html: `<p class="chat-line"><b>Tomas Ruiz [3:30 P.M.]</b> The client signed off on the final design. We can send it to production.</p>
<p class="chat-line"><b>Hye-jin Park [3:31 P.M.]</b> Finally! But production is booked solid until the 18th.</p>
<p class="chat-line"><b>Tomas Ruiz [3:32 P.M.]</b> The client needs the units by the 25th.</p>
<p class="chat-line"><b>Anders Lund [3:34 P.M.]</b> Production usually takes ten days. That would put us at the 28th.</p>
<p class="chat-line"><b>Hye-jin Park [3:35 P.M.]</b> What if we split the order between our plant and Corvex? They've helped us before.</p>
<p class="chat-line"><b>Anders Lund [3:36 P.M.]</b> That could work, but quality control will be a headache.</p>
<p class="chat-line"><b>Tomas Ruiz [3:37 P.M.]</b> Let's get a quote from Corvex and decide tomorrow.</p>` }], qs: [
  ['What problem are the writers discussing?', ['Meeting a delivery deadline', 'A rejected design', 'A rise in material costs', 'A shortage of staff'], 0, '25일 납기.', 'detail'],
  ['When would the units be ready if production started on the 18th?', ['The 18th', 'The 25th', 'The 28th', 'The 30th'], 2, '18 + 10 = 28.', 'detail'],
  ['At 3:36 P.M., what does Mr. Lund mean when he writes, "quality control will be a headache"?', ['Ensuring consistent quality will be difficult.', 'He feels unwell.', 'Corvex has poor equipment.', 'The client will complain about price.'], 0, '품질 관리가 어려울 것.', 'intent'],
  ['What will Mr. Ruiz most likely do next?', ['Request a price from Corvex', 'Cancel the order', 'Call the client', 'Approve overtime'], 0, 'get a quote from Corvex.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Vertical Farms Take Root in the City', html: `<p>An abandoned textile factory on Mercer Street has been converted into one of the country's largest vertical farms. — [1] — Leafwise Growers cultivates lettuce, herbs, and microgreens on stacked shelves under LED lighting, using about 95 percent less water than conventional farming. — [2] —</p><p>Because the farm is located within the city, produce reaches grocery stores within hours of harvest. — [3] — However, critics note that the energy needed to power the lights remains high, and that vertical farms are not yet suited to staple crops like wheat or rice. — [4] — Leafwise says it is experimenting with solar panels to cut its electricity costs.</p>` }], qs: [
  ['What is the article mainly about?', ['An urban vertical farm', 'A textile company', 'A water shortage', 'A new grocery chain'], 0, 'vertical farm.', 'purpose'],
  ['What advantage of the farm is mentioned?', ['Fresh produce reaches stores quickly', 'It grows wheat and rice', 'It uses no electricity', 'It employs former factory workers'], 0, 'within hours of harvest.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "This also reduces the need for long-distance trucking."', ['[1]', '[2]', '[3]', '[4]'], 2, '도심 위치 → 운송 감소 → [3].', 'insert'],
  ['What is a criticism of vertical farms?', ['They consume a lot of energy.', 'They use too much water.', 'Their produce is expensive.', 'They are unsafe.'], 0, 'energy remains high.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Form', title: 'Equipment Rental Agreement — Summit Tools', html: `<p><b>Customer:</b> Bayview Renovations · <b>Item:</b> Industrial floor sander (Model FS-9)</p><p><b>Rental period:</b> Oct 3, 8 A.M. – Oct 6, 8 A.M. · <b>Rate:</b> $65/day · <b>Deposit:</b> $200 (refundable)</p><p><b>Terms:</b> Equipment returned after 8 A.M. on the due date will be charged an additional full day. Sanding pads are not included and must be purchased separately ($6 each). The deposit will be refunded within 5 business days if the equipment is returned clean and undamaged.</p>` }], qs: [
  ['What is the base rental charge for the period shown?', ['$65', '$130', '$195', '$260'], 2, '3일 × $65.', 'detail'],
  ['What would happen if the sander were returned at 10 A.M. on October 6?', ['An extra day would be charged.', 'The deposit would be kept.', 'Nothing; there is a grace period.', 'The rental would be canceled.'], 0, '8시 이후 반납 → 하루 추가.', 'infer'],
  ['What is NOT included in the rental fee?', ['Sanding pads', 'The floor sander', 'Three days of use', 'Access starting at 8 A.M.'], 0, 'pads purchased separately.', 'notTrue'],
  ['What condition must be met for the deposit to be refunded?', ['The equipment must be clean and undamaged.', 'Payment must be made in cash.', 'The renter must buy pads.', 'The equipment must be returned early.'], 0, 'clean and undamaged.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Advertisement', title: 'Kestrel Analytics — Data Science Bootcamp', html: `<p>Intensive 12-week program covering Python, statistics, and machine learning.</p><table><tr><th>Format</th><th>Schedule</th><th>Tuition</th></tr><tr><td>Full-time (in person)</td><td>Mon–Fri, 9–5</td><td>$9,800</td></tr><tr><td>Part-time (online)</td><td>Tue/Thu evenings + Sat</td><td>$7,200</td></tr></table><p>Employer-sponsored students receive a 15% discount. Graduates gain access to our hiring network of 300+ partner companies.</p>` },
  { type: 'E-mail', title: 'To: admissions@kestrel.io / From: Owen Mbeki', html: `<p>Hello,</p><p>I'm a financial analyst who wants to move into data science. My employer has agreed to cover my tuition, but I can't leave my job, so I need a program I can do around my working hours. I also live two hours from your campus. Could you confirm the total cost and whether I'd still be eligible for the hiring network?</p><p>Owen Mbeki</p>` }], qs: [
  ['Which format is Mr. Mbeki most likely to choose?', ['Full-time (in person)', 'Part-time (online)', 'Either format', 'Neither format'], 1, '직장 유지 + 원거리 → 파트타임 온라인. 연계.', 'link'],
  ['How much will Mr. Mbeki\'s tuition most likely be?', ['$6,120', '$7,200', '$8,330', '$9,800'], 0, '$7,200 × 0.85 = $6,120 (고용주 후원). 연계.', 'link'],
  ['What is Mr. Mbeki\'s current occupation?', ['Financial analyst', 'Data scientist', 'Software developer', 'Teacher'], 0, 'financial analyst.', 'detail'],
  ['What is suggested about the hiring network?', ['It is available to graduates.', 'It costs extra.', 'It is only for full-time students.', 'It includes 30 companies.'], 0, 'Graduates gain access.', 'infer'],
  ['How long is the program?', ['6 weeks', '8 weeks', '12 weeks', '24 weeks'], 2, '12-week.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Invoice', title: 'Brightwater Catering — Invoice #B-4471', html: `<p>Client: Halloran Law Group · Event: Partners' Retreat (Sept 14)</p><table><tr><th>Item</th><th>Qty</th><th>Price</th></tr><tr><td>Lunch buffet</td><td>40</td><td>$1,200</td></tr><tr><td>Afternoon coffee service</td><td>40</td><td>$240</td></tr><tr><td>Dinner (plated)</td><td>40</td><td>$2,400</td></tr><tr><td>Service staff (6 hrs)</td><td>4</td><td>$720</td></tr></table><p><b>Total: $4,560</b> · Payment due within 30 days.</p>` },
  { type: 'E-mail', title: 'To: Brightwater Catering / From: Colleen Murray, Halloran Law Group', html: `<p>Hello,</p><p>Thank you for a wonderful event. Before I process payment, I noticed two issues. First, only 34 guests attended dinner, as several partners left early; our contract states that we pay for actual attendance at plated meals, provided we notify you by 3 P.M. that day, which I did. Second, the staff left after five hours, not six. Could you send a revised invoice?</p><p>Colleen Murray</p>` }], qs: [
  ['What is the purpose of Ms. Murray\'s e-mail?', ['To request a corrected invoice', 'To book another event', 'To complain about the food', 'To confirm payment'], 0, '수정 청구서 요청.', 'purpose'],
  ['How much does one plated dinner cost?', ['$30', '$40', '$60', '$80'], 2, '$2,400 / 40 = $60.', 'detail'],
  ['By how much should the dinner charge be reduced?', ['$180', '$240', '$360', '$600'], 2, '6명 × $60 = $360. 연계.', 'link'],
  ['What is the hourly cost of one staff member?', ['$20', '$30', '$40', '$45'], 1, '$720 / (4명 × 6시간) = $30.', 'detail'],
  ['What is the total amount Halloran should pay?', ['$4,080', '$4,200', '$4,320', '$4,440'], 0, '4,560 − 360 − (4×1h×$30=120) = 4,080. 연계.', 'link'] ] },
{ lv: 3, ps: [
  { type: 'Article', title: 'Ferndale to Pilot Four-Day Workweek', html: `<p>The town of Ferndale will begin a six-month trial of a four-day workweek for municipal employees in April. Offices will be closed on Fridays, but employees will work ten-hour days Monday through Thursday so that total hours remain unchanged. Emergency services, including police and fire departments, are excluded from the trial. Town manager Gail Fontaine said the goal is to improve staff retention, which has been a persistent challenge.</p>` },
  { type: 'E-mail', title: 'To: Town Hall Staff / From: Gail Fontaine', html: `<p>Dear colleagues,</p><p>As you know, the four-day trial begins April 7. Beginning that week, public counter hours will be 7:30 A.M. to 5:30 P.M., Monday through Thursday. Please update your voicemail and e-mail signatures accordingly. We'll conduct a staff survey at the three-month mark, and the results will help determine whether the schedule is extended beyond the trial period.</p><p>Gail</p>` },
  { type: 'Customer Review', title: 'Posted on Ferndale Community Board', html: `<p>I went to Town Hall on a Friday morning in May to renew my business license and found the doors locked. I had no idea about the new schedule. That said, when I returned the following Monday at 7:45 A.M., the counter was already open and I was done in ten minutes — faster than ever before. — D. Ostrowski</p>` }], qs: [
  ['What is the main goal of the trial?', ['To keep employees from leaving', 'To reduce energy costs', 'To extend service hours', 'To cut salaries'], 0, 'improve staff retention.', 'detail'],
  ['What is indicated about weekly working hours?', ['They remain the same.', 'They are reduced by eight hours.', 'They are increased.', 'They vary by department.'], 0, 'total hours remain unchanged.', 'notTrue'],
  ['Why was Mr. Ostrowski unable to renew his license on his first visit?', ['Town Hall is closed on Fridays.', 'He lacked documents.', 'The counter had a long line.', 'The system was down.'], 0, '금요일 휴무. 연계.', 'link'],
  ['What is suggested about Mr. Ostrowski\'s second visit?', ['It took place during the new counter hours.', 'It was on a weekend.', 'He had to wait an hour.', 'He went to a different office.'], 0, '7:45 → 7:30 개장 이후. 연계.', 'link'],
  ['When will the staff survey most likely take place?', ['April', 'May', 'July', 'October'], 2, '4월 시작 + 3개월 = 7월. 연계.', 'link'] ] },
{ lv: 3, ps: [
  { type: 'Job Posting', title: 'Regional Sales Manager — Aldin Medical Devices', html: `<p>Location: Minneapolis (covering MN, WI, IA)</p><p>Requirements: 5+ years in medical device sales; proven record of exceeding targets; willingness to travel up to 60% of the time. Bachelor's degree in a life science preferred.</p><p>Compensation: Base salary plus commission; company car provided.</p>` },
  { type: 'E-mail', title: 'To: recruiting@aldin.com / From: Priya Natarajan', html: `<p>Dear Hiring Team,</p><p>I'm excited to apply for the Regional Sales Manager role. For the past seven years, I've sold surgical instruments for Halvex, where I exceeded my annual targets six times. I hold a degree in business administration. I currently cover Illinois and Indiana and am comfortable with frequent travel. I'd be relocating from Chicago.</p><p>Best regards,<br>Priya Natarajan</p>` },
  { type: 'E-mail', title: 'To: Priya Natarajan / From: Aldin Recruiting', html: `<p>Dear Ms. Natarajan,</p><p>Thank you for your application. We'd like to schedule a video interview with our VP of Sales next week. Please note that, in addition to the company car, we offer a relocation allowance of up to $10,000 for candidates moving from out of state.</p>` }], qs: [
  ['Which preferred qualification does Ms. Natarajan lack?', ['A life science degree', 'Sales experience', 'Willingness to travel', 'A record of exceeding targets'], 0, '경영학 학위 → 생명과학 우대 미충족. 연계.', 'link'],
  ['How many years did Ms. Natarajan NOT exceed her target at Halvex?', ['None', 'One', 'Two', 'Six'], 1, '7년 중 6번 초과 → 1년.', 'infer'],
  ['Which states would Ms. Natarajan cover if hired?', ['Illinois and Indiana', 'Minnesota, Wisconsin, and Iowa', 'Illinois and Minnesota', 'Only Minnesota'], 1, '채용 공고 담당 지역. 연계.', 'link'],
  ['Why does Ms. Natarajan qualify for the relocation allowance?', ['She is moving from another state.', 'She has seven years of experience.', 'She is a manager.', 'She has a degree.'], 0, '시카고(일리노이) → 미네소타. 연계.', 'link'],
  ['What will happen next week?', ['A video interview', 'An office visit', 'A sales training', 'A contract signing'], 0, 'video interview.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Schedule', title: 'Northgate Library — Author Talks (Spring Series)', html: `<table><tr><th>Date</th><th>Author</th><th>Book</th></tr><tr><td>Mar 6</td><td>Lena Brandt</td><td>The Salt Road</td></tr><tr><td>Mar 20</td><td>Kofi Mensah</td><td>Quiet Engines</td></tr><tr><td>Apr 3</td><td>Rosa Itzel</td><td>Glass Harbor</td></tr><tr><td>Apr 17</td><td>Martin Feld</td><td>A Field of Clocks</td></tr></table><p>All talks begin at 7 P.M. Seating is limited; registration opens two weeks before each event.</p>` },
  { type: 'E-mail', title: 'To: Northgate Library Events / From: Kofi Mensah', html: `<p>Hello,</p><p>Unfortunately, my publisher has scheduled me for a book festival in Toronto on the date of my talk. Would it be possible to swap with the author scheduled immediately after me? I've already checked with her, and she is happy to switch.</p><p>Kofi Mensah</p>` },
  { type: 'Text Message', title: 'From: Northgate Library to registered patrons', html: `<p>Schedule update: Kofi Mensah and Rosa Itzel have switched dates. Registered attendees may keep their spot or request a refund of the $5 reservation fee. Registration for the new March 20 talk is now open.</p>` }], qs: [
  ['Why did Mr. Mensah write the e-mail?', ['To request a date change', 'To cancel permanently', 'To suggest a new book', 'To ask about the fee'], 0, '날짜 교환 요청.', 'purpose'],
  ['When will Mr. Mensah give his talk?', ['March 6', 'March 20', 'April 3', 'April 17'], 2, '다음 순서(Itzel, 4/3)와 교환. 연계.', 'link'],
  ['Which book will be discussed on March 20?', ['The Salt Road', 'Quiet Engines', 'Glass Harbor', 'A Field of Clocks'], 2, 'Itzel이 3/20으로 → Glass Harbor. 연계.', 'link'],
  ['When would registration normally open for an April 17 talk?', ['March 20', 'April 3', 'April 10', 'April 17'], 1, '2주 전 → 4/3.', 'infer'] ] },
],
});
window.MOCKS = MOCKS;
