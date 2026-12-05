/* 고난도 모의고사 2회 */
var MOCKS = window.MOCKS || [];
MOCKS.push({
id: 'hard2', title: '고난도 모의고사 2회', lv: 3, desc: '복합 추론·수치 계산·고급 문법 중심 · 목표 850~990',
p2: [
['Who\'ll be handling the press inquiries while Ms. Ochoa is away?', ['She\'s only out for the afternoon.', 'The press is downstairs.', 'Several inquiries came in.'], 0, 'Who → "오후만 부재" 간접(대리 불필요 시사).', 'Who', 3],
['When will the quarterly earnings be released?', ['Not until the auditors sign off.', 'They earned a lot.', 'Release the brake first.'], 0, 'When → 조건(감사 승인 후).', 'When', 3],
['Why did the shareholders reject the proposal?', ['The details haven\'t been made public.', 'They\'ll share it tomorrow.', 'A proposal for a new plant.'], 0, 'Why → 아직 비공개(간접).', 'Why', 3],
['Where should we store the archived contracts?', ['Aren\'t those being digitized?', 'At the convenience store.', 'Last year\'s contracts.'], 0, 'Where → 되묻기(디지털화 중 아닌가).', 'Where', 3],
['How\'s the recruitment drive going?', ['We\'ve had more applicants than positions.', 'I drove there myself.', 'Recruit two more.'], 0, 'How → 진행 상황.', 'How', 2],
['Would you mind covering the front desk for an hour?', ['As long as I\'m back by three.', 'The cover was torn.', 'It\'s on the front page.'], 0, '요청 → 조건부 수락.', '제안·요청', 3],
['Haven\'t the new safety guidelines been distributed?', ['Legal is still revising the wording.', 'They\'re very safe.', 'Distribute the chairs evenly.'], 0, '부정 의문 → 법무 검토 중.', '부정·부가 의문문', 3],
['Would you rather hold the workshop on-site or at a hotel?', ['Our conference room only seats twenty.', 'Yes, I\'d rather.', 'The hotel was comfortable.'], 0, '선택 → 회의실 협소(호텔 시사).', '선택 의문문', 3],
['The quarterly forecast seems overly optimistic.', ['It assumes the new contract goes through.', 'The weather forecast is sunny.', 'I\'m optimistic too.'], 0, '평서문 → 근거 설명.', '평서문', 3],
['Which of these logos did the client prefer?', ['She wants to combine elements of both.', 'They\'re both blue.', 'The client called earlier.'], 0, 'Which → 둘 다 섞고 싶어 함.', 'Which·What', 3],
['How many units did we sell in March?', ['The figures should be on the dashboard.', 'Sell them by March.', 'A unit of measurement.'], 0, 'How many → 대시보드 확인(간접).', 'How', 2],
['The board meeting is at nine tomorrow, isn\'t it?', ['It was pushed to ten.', 'The board is wooden.', 'Nine people attended.'], 0, '부가 의문 → 10시로 변경.', '부정·부가 의문문', 2],
['Why don\'t we ask Ruth to lead the training?', ['She\'s already overloaded this month.', 'Because she trained hard.', 'The lead is heavy.'], 0, '제안 → 반대 근거.', '제안·요청', 3],
['Didn\'t the courier pick up the package?', ['He came while we were at lunch.', 'Pick up the phone.', 'A large package.'], 0, '부정 의문 → 점심 시간에 와서(놓침 시사).', '부정·부가 의문문', 3],
['What did you think of the vendor\'s demonstration?', ['It raised more questions than it answered.', 'At the vendor\'s booth.', 'He demonstrated it yesterday.'], 0, 'What → 의견(부정적).', 'Which·What', 3],
['Is the conference room available this afternoon?', ['Check the booking system.', 'It\'s available in blue.', 'This afternoon is sunny.'], 0, '여부 → 예약 시스템 확인.', '일반 의문문', 2],
['Our competitor just cut its prices by fifteen percent.', ['We should review our pricing strategy.', 'It was a clean cut.', 'Prices are listed online.'], 0, '평서문 → 대응.', '평서문', 2],
['Can you have the draft ready by Thursday?', ['Would Friday morning work instead?', 'It\'s a cold draft.', 'Thursday was busy.'], 0, '요청 → 대안 제시.', '제안·요청', 3],
['Where did Mr. Bryce put the signed agreement?', ['Ask his assistant.', 'He signed it in blue ink.', 'We agree.'], 0, 'Where → 비서에게 물어라.', 'Where', 2],
['When are the auditors arriving?', ['Their schedule keeps changing.', 'At the airport.', 'Three auditors.'], 0, 'When → 일정 유동적.', 'When', 3],
['Are you going to apply for the transfer to Singapore?', ['I\'m still weighing my options.', 'Apply sunscreen.', 'A bank transfer.'], 0, '여부 → 고민 중.', '일반 의문문', 3],
['Who approved the change to the shipping vendor?', ['Wasn\'t that in last week\'s memo?', 'Ship it overnight.', 'A vendor fair.'], 0, 'Who → 되묻기.', 'Who', 3],
['I don\'t think the venue will hold everyone.', ['We could livestream it for remote attendees.', 'Hold the door, please.', 'It\'s a historic venue.'], 0, '평서문(우려) → 대안.', '평서문', 3],
['Isn\'t this printer supposed to be serviced monthly?', ['The contract was renegotiated.', 'Yes, it prints in color.', 'The service was excellent.'], 0, '부정 의문 → 계약 재협상(주기 변경 시사).', '부정·부가 의문문', 3],
['Should we hire a contractor or train our own staff?', ['What\'s the timeline for the project?', 'Yes, hire them.', 'The staff are trained.'], 0, '선택 → 되묻기(일정에 따라).', '선택 의문문', 3],
],
p3: [
{ lv: 3, s: `M: Gloria, the prototype of the new blender failed the durability test again.
W: What happened this time?
M: The motor overheated after about forty minutes of continuous use.
W: Most customers won't run it for more than five minutes at a time.
M: True, but the safety certification requires sixty minutes. Without it, we can't sell in Europe.
W: Then let's ask the engineering team about adding a cooling fan.`, q: [
  ['What problem are the speakers discussing?', ['A product failed a test.', 'A shipment was damaged.', 'Sales are declining.', 'A factory closed.'], 0, 'durability test 실패.'],
  ['Why is the man concerned?', ['A certification is required for a market.', 'Customers have complained.', 'The motor is too expensive.', 'The test is too short.'], 0, '인증 없으면 유럽 판매 불가.'],
  ['What does the woman suggest?', ['Adding a cooling fan', 'Changing suppliers', 'Skipping the European market', 'Shortening the test'], 0, 'cooling fan.'] ] },
{ lv: 3, s: `W: Hi, Mr. Haddad. I'm calling from Lakeshore Properties about your lease renewal.
M: Yes, I got the letter. The rent's going up eight percent?
W: That's right. Market rates in the area have risen considerably.
M: I understand, but I've been a tenant for six years and always paid on time.
W: I appreciate that. If you're willing to sign a three-year lease instead of one, I can reduce the increase to five percent.`, q: [
  ['What is the purpose of the call?', ['To discuss a lease renewal', 'To schedule repairs', 'To collect late rent', 'To show a property'], 0, 'lease renewal.'],
  ['Why does the man mention his history as a tenant?', ['To ask for better terms', 'To complain about repairs', 'To announce he is moving', 'To request a refund'], 0, '조건 협상.'],
  ['What does the woman offer?', ['A smaller increase for a longer lease', 'A free month of rent', 'A larger apartment', 'A parking space'], 0, '3년 계약 시 5%.'] ] },
{ lv: 3, s: `M: Fiona, did you see the e-mail from the Osaka distributor?
W: Not yet. What did they say?
M: They want exclusive rights to sell our products in all of western Japan.
W: Exclusive? We've been talking with a retailer in Kyoto, too.
M: I know. That's why I think we should hold off until we've met with both of them.`, q: [
  ['What does the distributor want?', ['Exclusive sales rights', 'A lower price', 'Faster delivery', 'New products'], 0, 'exclusive rights.'],
  ['Why is the woman hesitant?', ['They are negotiating with another company.', 'The distributor is too small.', 'The contract is too long.', 'They do not sell in Japan.'], 0, 'Kyoto retailer와도 협상.'],
  ['What does the man suggest?', ['Waiting until after more meetings', 'Accepting immediately', 'Rejecting the offer', 'Raising prices'], 0, 'hold off until met with both.'] ] },
{ lv: 3, s: `W: Excuse me, my flight to Lisbon was canceled, and the app says I've been rebooked through Madrid tomorrow morning.
M: Let me take a look. Yes, that's the earliest option, I'm afraid.
W: I have a client meeting in Lisbon at ten tomorrow. The Madrid connection gets me in at noon.
M: There's a partner airline with a direct flight tonight at eleven, but it's in economy only.
W: Economy is fine. I just need to be there.`, q: [
  ['What problem does the woman have?', ['Her flight was canceled.', 'She lost her luggage.', 'She missed her connection.', 'Her ticket was overcharged.'], 0, 'flight canceled.'],
  ['Why is the rebooked flight unsuitable?', ['It arrives after her meeting.', 'It is too expensive.', 'It goes to the wrong city.', 'It is fully booked.'], 0, '정오 도착 > 10시 미팅.'],
  ['What does the woman imply when she says, "I just need to be there"?', ['She does not mind the seat class.', 'She will cancel her meeting.', 'She wants a refund.', 'She prefers to fly tomorrow.'], 0, '좌석 등급 상관없음.'] ] },
{ lv: 3, s: `M: Hi, Selin, Marcus. Our engagement survey results came in. Remote employees feel less connected to the company.
W: That's not surprising. Most team-building events are held in the office.
M2: We could run virtual events, but people are already tired of video calls.
W: What about sending everyone to an in-person retreat twice a year?
M: The budget might allow one. Marcus, can you get some quotes?
M2: Sure, I'll check with a couple of venues this week.`, q: [
  ['What did the survey reveal?', ['Remote staff feel disconnected.', 'Salaries are too low.', 'Office space is limited.', 'Training is inadequate.'], 0, 'less connected.'],
  ['What concern does Marcus raise about virtual events?', ['Employees are tired of video calls.', 'They are expensive.', 'The software is unreliable.', 'Managers dislike them.'], 0, 'tired of video calls.'],
  ['What does the man imply about the budget?', ['It may cover only one retreat a year.', 'It is unlimited.', 'It has been cut entirely.', 'It is set by the employees.'], 0, '1회는 가능.'] ] },
{ lv: 3, g: `<table><tr><th>Plan</th><th>Monthly Fee</th><th>Users</th><th>Storage</th></tr><tr><td>Starter</td><td>$29</td><td>5</td><td>100 GB</td></tr><tr><td>Team</td><td>$79</td><td>20</td><td>1 TB</td></tr><tr><td>Business</td><td>$149</td><td>50</td><td>5 TB</td></tr><tr><td>Enterprise</td><td>$299</td><td>Unlimited</td><td>Unlimited</td></tr></table>`, s: `W: Jun, we need to upgrade our file-sharing plan. We have twenty-four employees now.
M: And we're hiring about ten more next quarter.
W: Then we'll need room to grow, but Enterprise seems excessive.
M: Agreed. Storage isn't really an issue for us anyway — we're only using about 600 gigabytes.`, q: [
  ['Why do the speakers need to upgrade?', ['They have more employees.', 'They need more security.', 'Their contract expired.', 'Their files were lost.'], 0, '직원 증가.'],
  ['Look at the graphic. Which plan will the speakers most likely choose?', ['Starter', 'Team', 'Business', 'Enterprise'], 2, '24+10=34명 → 50명 Business. Enterprise는 과함.'],
  ['What does the man say about storage?', ['It is not a concern.', 'It must be doubled.', 'It is too expensive.', 'It is almost full.'], 0, 'isn\'t really an issue.'] ] },
{ lv: 3, s: `W: Karim, the new accounting software went live this morning, but several invoices were sent with the wrong tax rate.
M: How many?
W: About two hundred, all to customers in Quebec.
M: That's the provincial rate setting. It must not have been updated during the migration.
W: I've already fixed the setting. Should we send corrected invoices?
M: Yes, along with a short apology. Let's draft it together after lunch.`, q: [
  ['What problem does the woman report?', ['Invoices had an incorrect tax rate.', 'The software crashed.', 'Customers did not pay.', 'Invoices were sent twice.'], 0, 'wrong tax rate.'],
  ['What does the man say caused the problem?', ['A setting was not updated.', 'A staff member made a typo.', 'The customer gave wrong data.', 'The tax law changed.'], 0, 'not updated during migration.'],
  ['What will the speakers do after lunch?', ['Write an apology', 'Call each customer', 'Reinstall the software', 'Meet with auditors'], 0, 'draft it together.'] ] },
{ lv: 3, s: `M: Dana, I've been asked to give a talk at the industry conference in Berlin next month.
W: Congratulations! What's the topic?
M: Supply chain resilience. But I've never presented to an audience that size — over a thousand people.
W: You presented to the entire company last year, and that went well.
M: That was two hundred people, and I knew most of them.
W: Then why not do a practice run for our team next week?`, q: [
  ['What has the man been asked to do?', ['Speak at a conference', 'Organize a conference', 'Move to Berlin', 'Write an article'], 0, 'give a talk.'],
  ['Why is the man nervous?', ['The audience will be very large.', 'He does not know the topic.', 'He has never been to Berlin.', 'The talk is too long.'], 0, '1,000명 이상.'],
  ['What does the woman suggest?', ['Rehearsing with their team', 'Declining the invitation', 'Hiring a coach', 'Shortening the talk'], 0, 'practice run.'] ] },
{ lv: 3, s: `W: Mr. Petrov, thanks for coming in. I wanted to discuss your request for flexible hours.
M: Thank you. As I mentioned, I'd like to start at seven and leave at three, so I can pick up my children.
W: That should be fine for most days. The only issue is the Thursday client calls at four.
M: I could join those from home. I'd have my laptop.
W: All right. Let's try it for a month and see how it goes.`, q: [
  ['What has the man requested?', ['Flexible working hours', 'A promotion', 'A transfer', 'Unpaid leave'], 0, 'flexible hours.'],
  ['What concern does the woman mention?', ['A regular client call', 'Office security', 'Team morale', 'Overtime pay'], 0, 'Thursday client calls at four.'],
  ['What do the speakers agree to do?', ['Try the arrangement temporarily', 'Cancel the client calls', 'Hire an assistant', 'Change the man\'s role'], 0, 'try it for a month.'] ] },
{ lv: 3, s: `M: Hi, I'm calling about the warehouse space you advertised in Cedar Park.
W: Yes, it's twelve thousand square feet with three loading docks.
M: We'd need it from March, but only for about eight months while our main facility is renovated.
W: The owner usually requires a two-year minimum.
M: Would he consider a higher monthly rate for a shorter term?
W: Possibly. Let me ask him and get back to you this afternoon.`, q: [
  ['What is the man looking for?', ['Temporary warehouse space', 'A new office', 'A retail store', 'A storage unit'], 0, '8개월 임시 창고.'],
  ['Why does the man need the space?', ['His facility is being renovated.', 'His company is expanding.', 'His lease expired.', 'He is starting a business.'], 0, 'main facility renovated.'],
  ['What does the man propose?', ['Paying more for a shorter lease', 'Sharing the space', 'Buying the building', 'Signing a two-year lease'], 0, 'higher rate for shorter term.'] ] },
{ lv: 3, s: `W: Brandon, did you hear that Nordic Air is opening a hub at our city's airport?
M: Yes! That could be huge for our hotel. Their crews will need somewhere to stay.
W: Exactly. I've already reached out to their operations team about a long-term contract.
M: Smart. But we'll need to make sure we can handle late check-ins. Their flights arrive past midnight.
W: Good point. We may need to add staff to the overnight shift.`, q: [
  ['What news are the speakers discussing?', ['An airline opening a hub', 'A new hotel competitor', 'Airport construction', 'A flight cancellation'], 0, 'Nordic Air hub.'],
  ['Where do the speakers most likely work?', ['At a hotel', 'At an airline', 'At an airport', 'At a travel agency'], 0, 'our hotel.'],
  ['What concern does the man raise?', ['Handling late arrivals', 'Room prices', 'Parking space', 'Noise from planes'], 0, 'late check-ins.'] ] },
{ lv: 3, s: `M: Yuki, Tamsin, I'm worried about the Montreal project. We're three weeks behind and the client is getting impatient.
W: Part of the delay was the client's fault — they changed the specifications twice.
W2: That's true, but we should have flagged the impact on the schedule sooner.
M: Agreed. Tamsin, can you prepare a revised timeline that shows the effect of each change?
W2: I'll have it ready by tomorrow.
M: Good. I'll present it to the client on Friday.`, q: [
  ['What problem are the speakers discussing?', ['A project is behind schedule.', 'A client canceled a contract.', 'A budget was exceeded.', 'A team member resigned.'], 0, '3주 지연.'],
  ['According to the woman, what contributed to the problem?', ['The client changed the specifications.', 'Staff were on vacation.', 'Materials were late.', 'The software failed.'], 0, 'changed specifications twice.'],
  ['What will Tamsin prepare?', ['A revised timeline', 'A cost report', 'A new contract', 'A client survey'], 0, 'revised timeline.'] ] },
{ lv: 3, s: `W: Hi, I bought this jacket online, but I'd like to return it. The website says I can return it in store.
M: Yes, as long as it's within thirty days. Do you have the order confirmation?
W: Here it is on my phone. I bought it on the second.
M: Today's the fourth of next month, so it's thirty-three days. I'm afraid I can only offer store credit.
W: Oh, I see. Well, store credit is fine — I'll just pick something else.`, q: [
  ['What does the woman want to do?', ['Return an item', 'Exchange a size', 'Order online', 'Complain about delivery'], 0, 'return it.'],
  ['Why can\'t the woman get a refund?', ['The return period has passed.', 'She lost the receipt.', 'The item was on sale.', 'It was bought in another country.'], 0, '30일 초과.'],
  ['What will the woman most likely do next?', ['Choose another item', 'Leave the store', 'Call customer service', 'Speak to a manager'], 0, 'pick something else.'] ] },
],
p4: [
{ lv: 3, t: '회의 발언', s: `Let's start with an update on the Riverside development. As of this week, we've secured financing for phase one, which covers the residential towers. Phase two — the retail and office space — is still awaiting a decision from the city planning commission. Their hearing was postponed to next month because several residents requested additional time to review the environmental report. In the meantime, I'd like the design team to prepare a version of the retail plan with reduced building height, in case the commission raises objections.`, q: [
  ['What has been secured for phase one?', ['Financing', 'A building permit', 'Tenants', 'A contractor'], 0, 'secured financing.'],
  ['Why was the hearing postponed?', ['Residents asked for more review time.', 'The commission was short-staffed.', 'The report was incomplete.', 'The developer requested it.'], 0, 'residents requested additional time.'],
  ['What is the design team asked to do?', ['Prepare an alternative plan', 'Present at the hearing', 'Revise the environmental report', 'Start construction'], 0, 'reduced building height version.'] ] },
{ lv: 3, t: '전화 메시지', s: `Hi, Ms. Achebe, this is Paolo from Corso Imports. I'm calling about the olive oil shipment for your restaurants. Our supplier in Sicily had a poor harvest this year, so we can only deliver about sixty percent of your order at the agreed price. We could make up the rest with a blend from Greece, which is comparable in quality and actually a little cheaper. Alternatively, we can deliver the full Sicilian order in six weeks, but at a higher price. Let me know which you'd prefer.`, q: [
  ['Why is the speaker calling?', ['To report a supply shortage', 'To confirm a payment', 'To advertise a new product', 'To cancel a contract'], 0, '수확 부족 → 일부만 공급.'],
  ['What is mentioned about the Greek blend?', ['It is less expensive.', 'It is of lower quality.', 'It is unavailable until next year.', 'It requires a new contract.'], 0, 'a little cheaper.'],
  ['What would be the drawback of waiting six weeks?', ['A higher price', 'Lower quality', 'A smaller quantity', 'Delivery charges'], 0, 'at a higher price.'] ] },
{ lv: 3, t: '뉴스', s: `In technology news, Veridian Telecom says it will shut down its 3G network nationwide by the end of next year. The company says the move will free up capacity for faster 5G services. About two million customers still use phones that rely on 3G, many of them in rural areas. Veridian says it will offer those customers a free replacement phone, but consumer groups argue that some older devices, such as medical alert systems, may also be affected and should not be overlooked.`, q: [
  ['What has Veridian Telecom announced?', ['It will shut down a network.', 'It will raise prices.', 'It will merge with a rival.', 'It will launch a new phone.'], 0, 'shut down 3G.'],
  ['What will Veridian provide to affected customers?', ['A free replacement phone', 'A discount on service', 'A cash payment', 'Free installation'], 0, 'free replacement phone.'],
  ['What concern do consumer groups raise?', ['Other devices may be affected.', 'The new phones are low quality.', 'Prices will rise in rural areas.', 'The timeline is too long.'], 0, 'medical alert systems may be affected.'] ] },
{ lv: 3, t: '견학 안내', s: `Good morning, and welcome to Halvorsen Shipyard. For more than a century, this yard has built vessels ranging from fishing boats to research ships. Today, you'll see a polar research vessel in the final stages of construction. Because we're entering an active work zone, hard hats and high-visibility vests are mandatory — you'll find them in the bins to my left. Photography is welcome everywhere except the design office, where some of our clients' plans are confidential.`, q: [
  ['What will listeners see today?', ['A research vessel under construction', 'A fishing fleet', 'A naval museum', 'A cargo port'], 0, 'polar research vessel.'],
  ['What are listeners required to wear?', ['Hard hats and vests', 'Ear protection', 'Safety gloves', 'Name badges'], 0, 'hard hats and vests.'],
  ['Why is photography not allowed in the design office?', ['Client plans are confidential.', 'The lighting is poor.', 'It is under renovation.', 'It is closed to visitors.'], 0, 'confidential.'] ] },
{ lv: 3, t: '광고', s: `Tired of juggling spreadsheets to manage your team's schedules? ShiftWise uses artificial intelligence to build staff rosters in seconds, taking into account availability, labor laws, and even employee preferences. Managers using ShiftWise report spending seventy percent less time on scheduling. And because employees can swap shifts directly through the app — with manager approval — last-minute gaps are a thing of the past. Request a free demo this month and receive your first three months at half price.`, q: [
  ['What does ShiftWise help businesses do?', ['Create staff schedules', 'Recruit employees', 'Process payroll', 'Track inventory'], 0, 'staff rosters.'],
  ['According to the advertisement, what can employees do through the app?', ['Swap shifts', 'Request raises', 'Submit expenses', 'Take training'], 0, 'swap shifts.'],
  ['What is offered this month?', ['A discount on the first three months', 'A free year of service', 'Free training sessions', 'A gift for each employee'], 0, 'first three months at half price.'] ] },
{ lv: 3, t: '사내 공지', s: `Hi, everyone. Quick update on the parking situation. As you know, construction on the new east wing begins Monday and will take up about half of our lot for at least four months. We've arranged for overflow parking at the Grandview Mall, with a shuttle running every ten minutes during rush hours. I realize that adds time to your commute. That's why, during the construction period, we're allowing everyone to work from home one extra day a week.`, q: [
  ['What will begin on Monday?', ['Construction of a new wing', 'Repairs to the parking lot', 'A new shuttle service only', 'A mall opening'], 0, 'construction on the east wing.'],
  ['Where will employees be able to park?', ['At a shopping mall', 'On the street', 'At a train station', 'In a new garage'], 0, 'Grandview Mall.'],
  ['Why does the speaker say, "I realize that adds time to your commute"?', ['To introduce a measure that compensates', 'To apologize for a mistake', 'To explain a rule violation', 'To ask employees to arrive early'], 0, '재택 하루 추가로 보상.'] ] },
{ lv: 3, t: '라디오 방송', s: `Welcome back to "Money Matters." Today we're discussing the surge in demand for used electric vehicles. Prices for used EVs rose nearly twenty percent last year, while prices for used gasoline cars stayed flat. Our guest, auto analyst Rhea Castellanos, says the trend is partly due to new tax credits that now apply to second-hand purchases. But she cautions buyers to check battery health carefully, since replacing a battery can cost as much as the car itself. Rhea, welcome to the show.`, q: [
  ['What is the main topic of the broadcast?', ['Demand for used electric vehicles', 'Gasoline prices', 'New car sales', 'Battery manufacturing'], 0, 'used EVs.'],
  ['According to the speaker, what has contributed to the trend?', ['Tax credits for used purchases', 'Lower electricity prices', 'More charging stations', 'Higher gasoline taxes'], 0, 'new tax credits.'],
  ['What does Ms. Castellanos advise buyers to do?', ['Check the battery condition', 'Wait for prices to fall', 'Buy gasoline cars', 'Lease instead of buy'], 0, 'check battery health.'] ] },
{ lv: 3, t: '연설', s: `Good evening. On behalf of the Beaumont Foundation, thank you for joining us to celebrate this year's Community Innovation Grant recipients. We received over four hundred applications — nearly double last year's number — which made the selection process extraordinarily difficult. The twelve projects we're honoring tonight range from a mobile dental clinic to a program teaching coding to retirees. Each recipient will receive fifty thousand dollars, along with a year of mentorship from our advisory board.`, q: [
  ['What is being celebrated?', ['Grant recipients', 'A foundation\'s anniversary', 'A new clinic', 'Retiring board members'], 0, 'grant recipients.'],
  ['What does the speaker say about this year\'s applications?', ['There were almost twice as many as last year.', 'There were fewer than expected.', 'Most were incomplete.', 'They were all approved.'], 0, 'nearly double.'],
  ['What will recipients receive in addition to money?', ['Mentorship', 'Office space', 'Media coverage', 'Equipment'], 0, 'a year of mentorship.'] ] },
{ lv: 3, t: '워크숍 안내', s: `Welcome to Advanced Excel for Financial Modeling. Before we begin, please make sure you've downloaded the practice files from the link in your confirmation e-mail. If you didn't receive it, raise your hand and my assistant will give you a USB drive. We'll spend the morning on scenario analysis and the afternoon on building a three-statement model. Fair warning — the afternoon is fast-paced. If you fall behind, don't worry; all session recordings will be available online for thirty days.`, q: [
  ['What should listeners have done before the session?', ['Downloaded practice files', 'Read a textbook', 'Installed new software', 'Submitted a model'], 0, 'downloaded the practice files.'],
  ['What will listeners do in the afternoon?', ['Build a financial model', 'Take an exam', 'Present their work', 'Attend a lecture on taxes'], 0, 'three-statement model.'],
  ['Why does the speaker mention session recordings?', ['To reassure listeners who fall behind', 'To ask for permission to record', 'To advertise another course', 'To explain a fee'], 0, '뒤처져도 걱정 말라.'] ] },
{ lv: 3, t: '전화 메시지', s: `Good morning, Mr. Lindgren. This is Adaeze from Ostrander Bank's business services. I'm calling about your application to increase your company's credit line. The underwriting team has approved an increase, but to two hundred thousand rather than the three hundred thousand you requested. They felt the higher amount wasn't supported by your current cash flow. However, if you can provide your most recent quarterly statements, they've indicated they're willing to reconsider. Please give me a call at your convenience.`, q: [
  ['What is the purpose of the call?', ['To give an update on a credit application', 'To offer a new account', 'To report fraud', 'To schedule a meeting with an auditor'], 0, '신용한도 신청 결과.'],
  ['Why was the full amount not approved?', ['Cash flow did not support it.', 'Documents were missing.', 'The company is too new.', 'Interest rates rose.'], 0, 'not supported by cash flow.'],
  ['What could lead the bank to reconsider?', ['Recent quarterly statements', 'A personal guarantee', 'A larger deposit', 'A new business plan'], 0, 'most recent quarterly statements.'] ] },
],
p5: [
['The merger will proceed ------- regulators raise no objections.', ['provided that', 'in spite of', 'so as to', 'regardless of'], 0, 'provided that + 절: ~라면.', 'conj', 3],
['The firm\'s profits have ------- risen despite the downturn.', ['steadily', 'steady', 'steadied', 'steadiness'], 0, '부사.', 'pos', 2],
['Ms. Tran was commended for her ------- handling of the crisis.', ['adept', 'adapt', 'adopt', 'adeptly'], 0, 'adept: 능숙한(형용사).', 'vocab', 3],
['Applications ------- after the deadline will not be considered.', ['received', 'receiving', 'receive', 'to receive'], 0, '수동 과거분사.', 'participle', 2],
['------- the factory been inspected regularly, the accident might have been prevented.', ['Had', 'Has', 'Were', 'Should'], 0, 'If the factory had been → Had 도치.', 'subjunctive', 3],
['The company\'s new policy is ------- with industry standards.', ['consistent', 'constant', 'consecutive', 'considerate'], 0, 'consistent with: ~와 일치하는.', 'vocab', 3],
['The CEO declined to comment on ------- the rumors were true.', ['whether', 'that', 'what', 'which'], 0, '전치사 뒤 명사절 → whether.', 'nounclause', 3],
['The training session has been extended to ------- a wider range of topics.', ['encompass', 'encounter', 'encourage', 'enclose'], 0, 'encompass: 포함하다.', 'vocab', 3],
['Mr. Bauer is ------- the most qualified candidate we have interviewed.', ['by far', 'very', 'so', 'too'], 0, '최상급 강조 by far.', 'compare', 3],
['The documents must be kept in a secure location ------- unauthorized access.', ['to prevent', 'preventing', 'prevented', 'prevents'], 0, '목적 to부정사.', 'verbal', 2],
['Not only ------- the deadline, but the team also came in under budget.', ['did the team meet', 'the team met', 'met the team', 'the team did meet'], 0, 'Not only 문두 도치.', 'subjunctive', 3],
['The marketing budget was cut, ------- the campaign was scaled back.', ['and consequently', 'so that', 'in order that', 'whereas'], 0, '결과 → and consequently.', 'conj', 3],
['All personnel ------- to report any safety hazards immediately.', ['are required', 'require', 'requiring', 'have required'], 0, '수동 be required to.', 'voice', 2],
['The committee members, ------- were in favor of the plan, voted to approve it.', ['most of whom', 'most of them', 'most of which', 'whom most'], 0, '접속사 없이 → most of whom.', 'relative', 3],
['The company is committed to ------- its carbon footprint by 2030.', ['reducing', 'reduce', 'reduced', 'be reduced'], 0, 'committed to -ing.', 'verbal', 3],
['Shipping costs vary ------- on the destination and weight.', ['depending', 'depend', 'depended', 'dependent'], 0, 'depending on.', 'participle', 2],
['The proposal received ------- approval from the board.', ['unanimous', 'unanimously', 'unanimity', 'unanimousness'], 0, '명사 수식 형용사.', 'pos', 3],
['Employees are urged to ------- the new security protocols.', ['adhere to', 'adhere', 'adherent', 'adherence'], 0, 'adhere to: 준수하다.', 'vocab', 3],
['Seldom ------- a product generated such excitement among consumers.', ['has', 'have', 'did', 'was'], 0, 'Seldom has + 단수주어 + p.p.', 'subjunctive', 3],
['The new manager quickly gained the ------- of her team.', ['respect', 'respectful', 'respectively', 'respectable'], 0, 'the + 명사.', 'pos', 2],
['The report was ------- inaccurate that it had to be withdrawn.', ['so', 'such', 'very', 'too'], 0, 'so + 형용사 + that.', 'adverb', 2],
['------- employees who have completed the course will receive a certificate.', ['Only', 'Just as', 'Even so', 'Rather'], 0, 'Only + 명사.', 'adverb', 2],
['The supplier failed to deliver the goods ------- the agreed date.', ['by', 'until', 'since', 'for'], 0, '기한 by.', 'prep', 2],
['The project was ------- delayed due to unforeseen technical issues.', ['inevitably', 'inevitable', 'inevitability', 'inevitableness'], 0, '부사.', 'pos', 3],
['It was the quality of the design, ------- the price, that won the contract.', ['rather than', 'instead', 'other', 'apart'], 0, 'A rather than B.', 'coord', 3],
['The newly hired engineer has ------- experience in renewable energy.', ['extensive', 'extensively', 'extend', 'extension'], 0, '명사 수식 형용사.', 'pos', 2],
['The CEO, together with her advisors, ------- expected to arrive at noon.', ['is', 'are', 'were', 'have been'], 0, 'together with는 수 일치 영향 없음.', 'agree', 3],
['Customers may request a refund ------- 14 days of purchase.', ['within', 'among', 'between', 'through'], 0, 'within + 기간.', 'prep', 2],
['The new software allows users to ------- data from multiple sources.', ['consolidate', 'console', 'consult', 'consent'], 0, 'consolidate: 통합하다.', 'vocab', 3],
['The more ------- a company communicates, the more trust it builds.', ['transparently', 'transparent', 'transparency', 'transparence'], 0, '동사 communicates 수식 → 부사.', 'compare', 3],
],
p6: [
{ lv: 3, type: 'E-mail', title: 'Subject: Change to Your Service Agreement', text: `<p>Dear Ms. Fairbanks,</p>
<p>We are writing to inform you of changes to your maintenance agreement with Coldstream HVAC, which will take effect at your next renewal on July 1. Under the revised terms, routine inspections will be conducted twice a year rather than quarterly. {1}, emergency call-outs will now be included at no additional charge.</p>
<p>{2}. The annual fee will decrease from $1,200 to $950 to reflect the reduced number of scheduled visits.</p>
<p>If you would prefer to {3} your current terms, please contact us before June 1. Otherwise, the new agreement will apply {4}.</p>`, qs: [
  [['In exchange', 'In contrast', 'For instance', 'As a result'], 0, '방문 감소 대신 긴급 출동 포함 → In exchange.', '접속부사'],
  [['We believe this change will provide better value for most customers', 'Our technicians are certified', 'Coldstream was founded in 1992', 'Winters have become milder'], 0, '변경 이유·가치 언급 후 요금 안내.', '문장 삽입'],
  [['retain', 'remain', 'restrain', 'refrain'], 0, 'retain: 유지하다(타동사).', '어휘'],
  [['automatically', 'automatic', 'automation', 'automate'], 0, '동사 수식 부사.', '문법'] ] },
{ lv: 3, type: 'Notice', title: 'Revised Visitor Policy — Brennan Biotech', text: `<p>To safeguard sensitive research, Brennan Biotech has revised its visitor policy. Effective March 15, all visitors must be registered in the online system at least 24 hours {1} their arrival.</p>
<p>Upon arrival, visitors will be issued a temporary badge, which must be worn visibly at all times. {2}. Laboratory areas remain off-limits to visitors unless accompanied by an authorized staff member.</p>
<p>Employees who host visitors are {3} for ensuring that their guests comply with these rules. Questions should be directed to the security office, {4} can be reached at extension 400.</p>`, qs: [
  [['prior to', 'ahead', 'before of', 'in advance'], 0, 'prior to + 명사.', '문법'],
  [['Badges must be returned to the reception desk upon departure', 'Our labs have won awards', 'The cafeteria serves lunch', 'Parking is free on weekends'], 0, '배지 관련 후속 규정.', '문장 삽입'],
  [['accountable', 'accounted', 'accounting', 'accountant'], 0, 'be accountable for: 책임이 있다.', '어휘'],
  [['which', 'who', 'where', 'what'], 0, '사물(사무실) 계속적 용법 → which.', '문법'] ] },
{ lv: 3, type: 'Article', title: 'Craft Brewery Expands Distribution', text: `<p>Ironwood Brewing, which began as a small taproom in 2016, has signed an agreement with a national distributor that will place its beers in over 3,000 stores. The deal marks a significant {1} for the company, which previously sold only in its home state.</p>
<p>Founder Isaac Moreno said the brewery had been approached by several distributors before but had declined. "{2}," he explained. To meet the increased demand, Ironwood is {3} its production facility and expects to double its output by next summer.</p>
<p>Industry observers note that many small breweries struggle to maintain quality when they scale up {4} quickly.</p>`, qs: [
  [['milestone', 'millstone', 'landmark of', 'turnstile'], 0, 'milestone: 중요한 이정표.', '어휘'],
  [['We wanted to be sure we could grow without compromising quality', 'Our first beer was an amber ale', 'The taproom has 40 seats', 'Moreno studied chemistry'], 0, '이전 거절 이유.', '문장 삽입'],
  [['expanding', 'expanded', 'expansion', 'expands'], 0, 'is + -ing 진행.', '문법'],
  [['too', 'so', 'such', 'very much'], 0, 'too quickly: 너무 빠르게.', '문법'] ] },
{ lv: 3, type: 'Letter', title: 'Dear Mr. Castellano,', text: `<p>Thank you for submitting your manuscript, <i>The Cartographer's Daughter</i>, to Linden House Publishing. Our editorial board has reviewed it with great interest.</p>
<p>While we found the narrative compelling, we feel the middle section would benefit from {1} revision to improve pacing. {2}. Should you be willing to undertake these revisions, we would be pleased to reconsider the manuscript for publication.</p>
<p>Enclosed you will find detailed notes from our senior editor. We hope you will find them {3}, and we look forward to hearing from you {4}.</p>`, qs: [
  [['substantial', 'substance', 'substantially', 'substantiate'], 0, '명사 수식 형용사.', '문법'],
  [['In particular, several subplots could be shortened or removed', 'Our office is in Boston', 'We publish fifty books a year', 'The cover will be designed later'], 0, '수정 방향 구체화.', '문장 삽입'],
  [['helpful', 'helpfully', 'help', 'helpfulness'], 0, 'find + O + 형용사.', '문법'],
  [['at your earliest convenience', 'at your best convenience', 'in your convenient', 'with convenience'], 0, '관용 표현.', '어휘'] ] },
],
p7: [
{ lv: 3, ps: [{ type: 'Notice', title: 'Westbrook Public Library', html: `<p>Beginning September 1, the library will no longer charge late fees on overdue books. However, items that are more than 45 days overdue will be considered lost, and borrowers will be billed for the replacement cost. Borrowing privileges will be suspended until the item is returned or paid for. This change is intended to encourage former patrons who stopped visiting because of unpaid fines to return.</p>` }], qs: [
  ['What is the main purpose of the change?', ['To bring back former library users', 'To raise revenue', 'To reduce staff workload', 'To limit borrowing'], 0, '벌금 때문에 떠난 이용자 복귀 유도.', 'purpose'],
  ['What happens if a book is 50 days overdue?', ['The borrower is charged for a replacement.', 'A late fee is charged.', 'Nothing happens.', 'The library sends a reminder only.'], 0, '45일 초과 → 분실 처리, 대체 비용.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Text Message Chain', title: '', html: `<p class="chat-line"><b>Carla Diaz [4:55 P.M.]</b> The Tanaka contract needs a signature from finance by 6 or the discount expires.</p>
<p class="chat-line"><b>Ben Okoro [4:57 P.M.]</b> Martin left for the airport an hour ago.</p>
<p class="chat-line"><b>Carla Diaz [4:58 P.M.]</b> Is anyone else authorized?</p>
<p class="chat-line"><b>Ben Okoro [5:01 P.M.]</b> Ingrid is, but she's in a board meeting until 5:45.</p>
<p class="chat-line"><b>Carla Diaz [5:02 P.M.]</b> That's cutting it close, but it'll have to work.</p>` }], qs: [
  ['Why is Ms. Diaz concerned?', ['A discount may be lost.', 'A client is unhappy.', 'Martin missed his flight.', 'A board meeting was canceled.'], 0, '6시까지 서명 안 되면 할인 만료.', 'detail'],
  ['At 5:02 P.M., what does Ms. Diaz mean when she writes, "it\'ll have to work"?', ['She will get Ingrid\'s signature after the meeting.', 'She will cancel the contract.', 'She will sign it herself.', 'She will call Martin at the airport.'], 0, '빠듯하지만 잉그리드 서명으로 진행.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'E-mail', title: 'Subject: Speaker Confirmation', html: `<p>Dear Dr. Mwangi,</p><p>We are delighted that you have agreed to speak at the Global Health Forum. Your session, "Vaccine Distribution in Remote Regions," is scheduled for 2:00 P.M. on October 18 in Hall B. As discussed, the forum will cover your airfare and three nights at the Marlowe Hotel. Please send us your presentation slides by October 10 so our technical team can test them in advance. Note that Hall B seats 300 and is expected to be full.</p><p>Best,<br>Eleanor Ruiz, Program Coordinator</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To confirm speaking arrangements', 'To invite Dr. Mwangi to apply', 'To cancel a session', 'To request payment'], 0, '연사 확정 안내.', 'purpose'],
  ['What is suggested about Dr. Mwangi\'s session?', ['It is expected to be popular.', 'It will be held online.', 'It has been moved to Hall A.', 'It will last three hours.'], 0, 'expected to be full.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Shipping Delays Ease', html: `<p>After nearly two years of congestion, delays at major ports have fallen to their lowest level since 2019, according to a report released Thursday by the Maritime Trade Council. — [1] — Average wait times for container ships dropped from nine days to under two. — [2] —</p><p>The improvement is attributed to a combination of factors, including expanded port hours and a decline in consumer demand for imported goods. — [3] — However, the council warned that labor negotiations at several West Coast ports could disrupt the recovery. — [4] —</p>` }], qs: [
  ['What is the article mainly about?', ['Improvements in port delays', 'A new trade agreement', 'Rising shipping costs', 'A port strike'], 0, '항만 지연 감소.', 'purpose'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "As a result, freight rates have also fallen sharply."', ['[1]', '[2]', '[3]', '[4]'], 1, '대기 시간 감소의 결과 → [2].', 'insert'],
  ['What could threaten the recovery?', ['Labor negotiations', 'Higher demand', 'New regulations', 'Bad weather'], 0, 'labor negotiations.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Web Page', title: 'Alpine Ridge Ski Resort — Lift Tickets', html: `<table><tr><th>Ticket</th><th>Weekday</th><th>Weekend/Holiday</th></tr><tr><td>Adult (18–64)</td><td>$89</td><td>$119</td></tr><tr><td>Youth (6–17)</td><td>$59</td><td>$79</td></tr><tr><td>Senior (65+)</td><td>$49</td><td>$69</td></tr></table><p>Children under 6 ski free. Tickets purchased online at least 7 days in advance are 20% off. Multi-day passes available at the ticket office only.</p>` }], qs: [
  ['How much would an adult pay for a Saturday ticket bought online two weeks ahead?', ['$71.20', '$89', '$95.20', '$119'], 2, '$119 × 0.8 = $95.20.', 'infer'],
  ['What is indicated about multi-day passes?', ['They cannot be bought online.', 'They are 20% off.', 'They are only for adults.', 'They are not available on holidays.'], 0, 'ticket office only.', 'notTrue'],
  ['Who can ski for free?', ['Children under 6', 'Seniors', 'Students', 'Season pass holders'], 0, 'under 6 ski free.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Memo', title: 'To: All Store Managers / From: Regional Director', html: `<p>Starting next month, all stores will transition to a new inventory system that automatically reorders products when stock falls below a set level. This will replace the current weekly manual count. Store managers will still be responsible for reviewing automated orders before they are sent, particularly for seasonal items, whose demand the system may not predict accurately during its first year. Training sessions will be held online; managers must complete one before the system goes live in their store.</p>` }], qs: [
  ['What will the new system replace?', ['Weekly manual inventory counts', 'Online training', 'Store managers', 'Seasonal sales'], 0, 'weekly manual count.', 'detail'],
  ['Why should managers review seasonal orders carefully?', ['The system may misjudge their demand.', 'They are more expensive.', 'Suppliers are unreliable.', 'They cannot be returned.'], 0, 'may not predict accurately.', 'detail'],
  ['What must managers do before the system goes live?', ['Complete a training session', 'Count all inventory', 'Hire extra staff', 'Submit a report'], 0, 'complete one (training).', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Letter', title: 'Dear Members,', html: `<p>After 38 years in the Harbor District, the Seaview Yacht Club will relocate to a new facility at Point Rowan next spring. The decision follows the city's announcement that the current pier will be demolished as part of the waterfront redevelopment plan.</p><p>The new clubhouse will feature 40 additional boat slips, a restaurant, and a sailing school. To help fund construction, annual dues will rise by 12 percent beginning in January. Members who prepay three years of dues before December 31 will be exempt from the increase during that period.</p><p>Sincerely,<br>Board of Directors</p>` }], qs: [
  ['Why is the club relocating?', ['Its current pier will be torn down.', 'Membership has declined.', 'Its lease expired.', 'It needs a larger restaurant.'], 0, 'pier demolished.', 'detail'],
  ['How can members avoid the dues increase?', ['By paying three years in advance', 'By joining the sailing school', 'By volunteering', 'By moving their boats'], 0, 'prepay three years.', 'detail'],
  ['The word "exempt" in paragraph 2, line 3, is closest in meaning to', ['free', 'excluded from membership', 'removed', 'excused from attending'], 0, 'exempt from = ~이 면제된(free from).', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Online Chat Discussion', title: '', html: `<p class="chat-line"><b>Grace Liu [9:10 A.M.]</b> Our booth at the trade fair is next to the main entrance. Great location.</p>
<p class="chat-line"><b>Omar Faris [9:11 A.M.]</b> Agreed, but the organizers said there's no power outlet there.</p>
<p class="chat-line"><b>Grace Liu [9:12 A.M.]</b> That's a problem. Our demo runs on three monitors.</p>
<p class="chat-line"><b>Lena Novak [9:14 A.M.]</b> We could rent battery packs. I used them at the Milan fair.</p>
<p class="chat-line"><b>Omar Faris [9:15 A.M.]</b> Would they last all day?</p>
<p class="chat-line"><b>Lena Novak [9:16 A.M.]</b> If we bring spares and swap them at lunch.</p>
<p class="chat-line"><b>Grace Liu [9:17 A.M.]</b> Let's not give up that spot, then. Lena, can you arrange it?</p>` }], qs: [
  ['What problem do the writers discuss?', ['The booth lacks electricity.', 'The booth is too small.', 'The monitors are broken.', 'The fair was canceled.'], 0, 'no power outlet.', 'detail'],
  ['What does Ms. Novak suggest?', ['Renting battery packs', 'Moving the booth', 'Using fewer monitors', 'Asking for an extension cord'], 0, 'battery packs.', 'detail'],
  ['At 9:17 A.M., what does Ms. Liu mean when she writes, "Let\'s not give up that spot"?', ['They should keep the booth location.', 'They should arrive early.', 'They should cancel the demo.', 'They should book a larger booth.'], 0, '좋은 위치 유지.', 'intent'],
  ['What is suggested about Ms. Novak?', ['She has attended other trade fairs.', 'She organizes the fair.', 'She lives in Milan.', 'She designed the demo.'], 0, 'used them at the Milan fair.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Clothing Retailer Bets on Rentals', html: `<p>Faced with slowing sales, fashion retailer Marlowe & Pike has launched a subscription service that allows customers to rent up to four garments a month for $69. — [1] — Customers can keep items they like at a discount or return them in prepaid bags. — [2] —</p><p>The company says rentals appeal to younger shoppers concerned about waste. — [3] — Analysts are divided, however. Some note that cleaning and shipping costs have made rental programs unprofitable for several competitors. — [4] — Marlowe & Pike says it has partnered with a logistics firm to keep those costs down.</p>` }], qs: [
  ['What is the article mainly about?', ['A clothing rental service', 'A store closure', 'A new clothing line', 'A logistics company'], 0, '의류 대여 서비스.', 'purpose'],
  ['What can customers do with rented items?', ['Buy them at a discount', 'Exchange them in stores only', 'Keep them for free', 'Resell them'], 0, 'keep at a discount.', 'detail'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "One rival ended its program after just eighteen months."', ['[1]', '[2]', '[3]', '[4]'], 3, '경쟁사 수익성 문제 사례 → [4].', 'insert'],
  ['How does Marlowe & Pike plan to address a concern?', ['By working with a logistics partner', 'By raising prices', 'By limiting rentals', 'By opening more stores'], 0, 'partnered with a logistics firm.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Form', title: 'Conference Room Booking — Halcyon Tower', html: `<p><b>Booked by:</b> R. Asante (Legal) · <b>Room:</b> 14C (capacity 12) · <b>Date:</b> Nov 8 · <b>Time:</b> 1:00–4:00 P.M.</p><p><b>Equipment requested:</b> Video conferencing, whiteboard · <b>Catering:</b> Coffee for 10 at 2:30 P.M.</p><p><b>Policy:</b> Bookings over 2 hours require department head approval. Catering orders must be placed 48 hours in advance. Rooms left unused for 15 minutes after the start time will be released.</p>` }], qs: [
  ['What is required for this booking?', ['Department head approval', 'A deposit', 'IT support', 'A larger room'], 0, '3시간 > 2시간 → 승인 필요.', 'infer'],
  ['By when must the catering order have been placed?', ['Nov 6, 2:30 P.M.', 'Nov 7, 1:00 P.M.', 'Nov 8, 1:00 P.M.', 'Nov 8, 2:30 P.M.'], 0, '48시간 전 → 11/6 2:30.', 'infer'],
  ['What would happen if no one arrived until 1:20 P.M.?', ['The room could be released.', 'A fee would be charged.', 'Catering would be canceled.', 'The booking would be extended.'], 0, '15분 미사용 시 해제.', 'detail'],
  ['How many people is the coffee ordered for?', ['8', '10', '12', '14'], 1, 'Coffee for 10.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Report Excerpt', title: 'Quarterly Operations Summary — Delmar Foods', html: `<p>Third-quarter output at the Fresno plant reached 1.8 million units, a 6 percent increase over the second quarter, despite a two-week shutdown of Line 3 for equipment upgrades. The upgraded line now operates at roughly 20 percent higher speed, which should more than offset the lost production by year-end.</p><p>Absenteeism fell to 3.1 percent, the lowest in five years, following the introduction of flexible shift scheduling in July. However, raw material costs rose 9 percent, driven primarily by higher prices for packaging. Management has opened negotiations with two alternative packaging suppliers and expects to finalize a contract before the end of the fourth quarter.</p>` }], qs: [
  ['What is indicated about Line 3?', ['It was temporarily stopped for upgrades.', 'It was permanently closed.', 'It produces packaging.', 'It is the oldest line.'], 0, '2주간 업그레이드 중단.', 'detail'],
  ['What is suggested about the second quarter?', ['Output was lower than in the third quarter.', 'Line 3 was shut down.', 'Absenteeism was at its lowest.', 'Material costs fell.'], 0, '3분기가 6% 증가 → 2분기가 더 낮음.', 'infer'],
  ['What most likely contributed to lower absenteeism?', ['Flexible shift scheduling', 'Higher wages', 'New equipment', 'Fewer employees'], 0, '7월 유연 근무 도입 후.', 'infer'],
  ['What is the company doing about rising costs?', ['Negotiating with new packaging suppliers', 'Raising product prices', 'Closing a plant', 'Reducing output'], 0, '대체 포장 공급업체 협상.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Price List', title: 'Verity Translation Services', html: `<table><tr><th>Service</th><th>Rate</th></tr><tr><td>Standard translation</td><td>$0.12/word</td></tr><tr><td>Legal/medical translation</td><td>$0.18/word</td></tr><tr><td>Rush (under 48 hrs)</td><td>+25%</td></tr><tr><td>Proofreading only</td><td>$0.05/word</td></tr></table><p>Minimum charge: $50. Certified translations include an official stamp at no extra cost.</p>` },
  { type: 'E-mail', title: 'To: Verity Translation / From: Hana Kobayashi', html: `<p>Hello,</p><p>I need a 2,000-word employment contract translated from Japanese to English. It must be certified, as it will be submitted to immigration authorities. I don't need it urgently — anytime within the next two weeks is fine. Could you confirm the cost?</p><p>Hana Kobayashi</p>` }], qs: [
  ['Which rate will apply to Ms. Kobayashi\'s document?', ['Standard', 'Legal/medical', 'Proofreading', 'Minimum charge'], 1, '고용 계약서 = 법률 문서. 연계.', 'link'],
  ['How much will Ms. Kobayashi most likely pay?', ['$240', '$300', '$360', '$450'], 2, '2,000 × $0.18 = $360 (급행 아님). 연계.', 'link'],
  ['Why does the document need to be certified?', ['It will be submitted to immigration.', 'Her employer requires it.', 'It is a medical record.', 'It will be published.'], 0, 'immigration authorities.', 'detail'],
  ['What is true about certification?', ['It is included at no extra cost.', 'It costs 25% more.', 'It takes two weeks.', 'It is only for legal documents.'], 0, 'no extra cost.', 'notTrue'],
  ['How would the price change if she needed it in one day?', ['It would increase by 25%.', 'It would double.', 'It would not change.', 'It would increase by $50.'], 0, 'Rush +25%.', 'link'] ] },
{ lv: 3, ps: [
  { type: 'Article', title: 'City Launches E-Scooter Program', html: `<p>The city of Redmond Falls will introduce shared electric scooters on June 1 under a one-year pilot program. Two operators, Zipline and VoltRide, will each deploy 300 scooters. Riders must be at least 18 and will be required to park in designated zones marked by blue paint. Scooters will be prohibited on sidewalks in the downtown core. The city will evaluate the program based on ridership, safety incidents, and resident feedback.</p>` },
  { type: 'E-mail', title: 'To: City Transportation Office / From: Mario Ricci', html: `<p>Hello,</p><p>I own a café on Elm Street, in the downtown core. Since June, scooters have frequently been left on the sidewalk in front of my entrance, and two customers have nearly tripped. Most of them are green — I believe they belong to VoltRide. There is no blue zone on my block. Could one be added nearby?</p><p>Mario Ricci</p>` },
  { type: 'E-mail', title: 'To: Mario Ricci / From: City Transportation Office', html: `<p>Dear Mr. Ricci,</p><p>Thank you for your feedback. We have contacted VoltRide, which has agreed to send staff to remove improperly parked scooters from your block twice daily. We are also planning to add a parking zone at the corner of Elm and 3rd Street by the end of the month. Your comments will be included in our program evaluation.</p>` }], qs: [
  ['What rule are riders breaking in front of Mr. Ricci\'s café?', ['Parking outside a designated zone', 'Riding under age 18', 'Speeding', 'Riding at night'], 0, '파란 구역 외 주차 (+ 도심 보도). 연계.', 'link'],
  ['Why does Mr. Ricci believe the scooters belong to VoltRide?', ['Because of their color', 'Because of a logo he photographed', 'Because a rider told him', 'Because Zipline has none downtown'], 0, 'green.', 'detail'],
  ['How many VoltRide scooters were deployed?', ['150', '300', '600', '1,000'], 1, 'each 300.', 'detail'],
  ['What will VoltRide do?', ['Remove scooters from Mr. Ricci\'s block regularly', 'Pay Mr. Ricci compensation', 'Stop operating downtown', 'Paint a blue zone'], 0, 'twice daily.', 'detail'],
  ['How will Mr. Ricci\'s e-mail most likely be used?', ['As part of the program evaluation', 'In a court case', 'In an advertisement', 'To set new prices'], 0, '평가 기준 중 주민 의견. 연계.', 'link'] ] },
{ lv: 3, ps: [
  { type: 'Job Posting', title: 'Senior UX Researcher — Calyx Health (Remote)', html: `<p>Calyx Health seeks a Senior UX Researcher to lead studies for our patient-facing apps.</p><p>Requirements: 6+ years of UX research; experience in healthcare or another regulated industry; fluency in English. Spanish proficiency is a strong plus, as 30% of our users are Spanish-speaking.</p><p>Applications close March 31. Shortlisted candidates will complete a take-home exercise before interviews.</p>` },
  { type: 'E-mail', title: 'To: careers@calyx.com / From: Tomás Herrera', html: `<p>Hello,</p><p>Please find my application for the Senior UX Researcher role. I have eight years of UX research experience, the last four at a bank, where I led usability studies for our mobile app. I am a native Spanish speaker and fluent in English. I submitted my application on March 28.</p><p>Tomás Herrera</p>` },
  { type: 'E-mail', title: 'To: Tomás Herrera / From: Calyx Talent Team', html: `<p>Dear Mr. Herrera,</p><p>Thank you for applying. We're pleased to let you know that you have been shortlisted. You will receive the next step by e-mail on April 3. Please return it within five days.</p>` }], qs: [
  ['How does Mr. Herrera meet the industry requirement?', ['He worked in banking, a regulated industry.', 'He worked in healthcare.', 'He designed medical devices.', 'He has a medical degree.'], 0, '은행 = 규제 산업. 연계.', 'link'],
  ['What qualification gives Mr. Herrera an advantage?', ['His Spanish fluency', 'His degree', 'His management experience', 'His location'], 0, 'Spanish strong plus. 연계.', 'link'],
  ['What will Mr. Herrera receive on April 3?', ['A take-home exercise', 'A job offer', 'An interview schedule', 'A contract'], 0, '선발자 → 과제 먼저. 연계.', 'link'],
  ['By when must Mr. Herrera return it?', ['March 31', 'April 3', 'April 8', 'April 30'], 2, '4/3 + 5일 = 4/8.', 'infer'],
  ['What is indicated about Mr. Herrera\'s application?', ['It was submitted before the deadline.', 'It was late.', 'It was incomplete.', 'It was for a different role.'], 0, '3/28 < 3/31.', 'infer'] ] },
{ lv: 3, ps: [
  { type: 'Schedule', title: 'Kingsbridge Rail — Weekday Departures to Harwell', html: `<table><tr><th>Train</th><th>Departs Kingsbridge</th><th>Arrives Harwell</th><th>Type</th></tr><tr><td>201</td><td>6:45</td><td>8:20</td><td>Local</td></tr><tr><td>205</td><td>7:30</td><td>8:35</td><td>Express</td></tr><tr><td>209</td><td>8:15</td><td>9:50</td><td>Local</td></tr><tr><td>213</td><td>9:00</td><td>10:05</td><td>Express</td></tr></table><p>Express trains require a seat reservation (£4). Monthly passes are valid on all trains.</p>` },
  { type: 'Notice', title: 'Service Change — Week of May 12', html: `<p>Due to track maintenance near Ashby, all express trains will run as local services between May 12 and May 16, stopping at all stations. Journey times will match those of local trains. Seat reservations will not be required during this period.</p>` },
  { type: 'E-mail', title: 'To: Kingsbridge Rail / From: Wendy Park', html: `<p>Hello,</p><p>I commute to Harwell every weekday and must be at my desk by 9:00. I usually take Train 205 and paid for seat reservations for the entire month of May in advance. Will I be refunded for the week of May 12? And which train should I take that week to arrive on time?</p><p>Wendy Park</p>` }], qs: [
  ['How long does a local train take from Kingsbridge to Harwell?', ['1 hour 5 minutes', '1 hour 20 minutes', '1 hour 35 minutes', '1 hour 50 minutes'], 2, '6:45→8:20 = 1시간 35분.', 'detail'],
  ['When would Train 205 arrive during the week of May 12?', ['8:20', '8:35', '9:05', '9:50'], 2, '7:30 + 1:35 = 9:05 (완행 운행). 연계.', 'link'],
  ['Which train should Ms. Park take that week to be at work by 9:00?', ['201', '205', '209', '213'], 0, '205는 9:05 도착 → 201(8:20). 연계.', 'link'],
  ['Why does Ms. Park ask about a refund?', ['Reservations will not be needed that week.', 'Her train was canceled.', 'She was charged twice.', 'Her monthly pass expired.'], 0, '예약 불필요 기간. 연계.', 'link'],
  ['What is the reason for the service change?', ['Track maintenance', 'A strike', 'A holiday', 'New trains'], 0, 'track maintenance near Ashby.', 'detail'] ] },
],
});
window.MOCKS = MOCKS;
