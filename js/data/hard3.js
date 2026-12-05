/* 고난도 모의고사 3회 */
var MOCKS = window.MOCKS || [];
MOCKS.push({
id: 'hard3', title: '고난도 모의고사 3회', lv: 3, desc: '최고난도 · 함정 응답·삼중 지문 연계 집중 · 목표 900+',
p2: [
['Who\'s been assigned to audit the Lisbon office?', ['That hasn\'t been finalized.', 'An audit of last year\'s accounts.', 'It\'s near the waterfront.'], 0, 'Who → 미정(간접).', 'Who', 3],
['When does the moratorium on hiring end?', ['It\'s been extended indefinitely.', 'At the end of the hall.', 'We hired two people.'], 0, 'When → 무기한 연장.', 'When', 3],
['Why is the east entrance closed?', ['Didn\'t you see the memo about the repairs?', 'It closes at six.', 'East of the river.'], 0, 'Why → 되묻기(수리 메모).', 'Why', 3],
['Where will the new distribution center be built?', ['They\'re still comparing three sites.', 'It distributes nationwide.', 'In about two years.'], 0, 'Where → 아직 후보 비교 중.', 'Where', 2],
['How did the negotiations with the union go?', ['Both sides made some concessions.', 'In the main conference room.', 'They went by train.'], 0, 'How → 결과.', 'How', 3],
['Could you look over this proposal before I submit it?', ['Is it the one for the Baxter account?', 'I overlooked the view.', 'I submitted it yesterday.'], 0, '요청 → 되묻기.', '제안·요청', 3],
['Shouldn\'t the shipment have arrived by now?', ['Customs flagged it for inspection.', 'Yes, ship it now.', 'It arrived in pieces yesterday morning.'], 0, '부정 의문 → 세관 검사.', '부정·부가 의문문', 3],
['Are you presenting the findings, or is Gwen?', ['We\'re splitting it.', 'Yes, I found them.', 'It was a nice present.'], 0, '선택 → 둘이 나눔.', '선택 의문문', 3],
['The client hasn\'t returned any of my calls.', ['She\'s been at a trade show all week.', 'I\'ll return it to the store.', 'She called earlier about the shipment.'], 0, '평서문 → 이유.', '평서문', 3],
['Which of the two contractors submitted the lower bid?', ['The difference was negligible.', 'They both submitted on time.', 'A higher bid.'], 0, 'Which → 차이 미미(간접).', 'Which·What', 3],
['How often is the security system tested?', ['More often than it used to be.', 'It\'s very secure.', 'In the server room.'], 0, 'How often → 비교 표현(간접).', 'How', 3],
['You\'ll be at the shareholders\' meeting, won\'t you?', ['I wouldn\'t miss it.', 'Shares rose by five percent.', 'Yes, we met last year.'], 0, '부가 의문 → 꼭 간다.', '부정·부가 의문문', 2],
['Why don\'t we consolidate the two warehouses?', ['The lease on one runs another three years.', 'Because they\'re consolidated.', 'Warehouse workers.'], 0, '제안 → 장애 요인 제시.', '제안·요청', 3],
['Wasn\'t the product launch supposed to be in May?', ['Marketing wanted more lead time.', 'It was launched by rocket.', 'May I help you?'], 0, '부정 의문 → 연기 이유.', '부정·부가 의문문', 3],
['What\'s causing the delay in production?', ['A part from our supplier is back-ordered.', 'It\'s produced in Ohio.', 'A short delay.'], 0, 'What → 원인.', 'Which·What', 2],
['Has the legal team signed off on the press release?', ['They have a few minor edits.', 'They\'re releasing it to the press.', 'I signed the card.'], 0, '여부 → 사소한 수정(아직 아님).', '일반 의문문', 3],
['These figures don\'t match what accounting sent us.', ['They may have used last month\'s data.', 'They\'re a perfect match.', 'Accounting is on the third floor.'], 0, '평서문 → 원인 추정.', '평서문', 3],
['Would you be willing to mentor one of the new hires?', ['I\'d need to check my workload first.', 'They were hired in March.', 'A mentoring program.'], 0, '요청 → 보류(확인 후).', '제안·요청', 3],
['Where can I get reimbursed for travel expenses?', ['Submit the form through the portal.', 'Travel is expensive these days.', 'In Singapore.'], 0, 'Where → 방법(포털).', 'Where', 2],
['When should I expect the revised contract?', ['Once the client approves the changes.', 'It was a revised edition.', 'At the law office.'], 0, 'When → 조건.', 'When', 2],
['Do you know if the CFO is attending the summit?', ['Her assistant would know.', 'At the top of the summit.', 'Yes, she knows.'], 0, '간접 의문 → 비서가 알 것.', '일반 의문문', 3],
['Who\'s responsible for the vendor contracts now?', ['Since the restructuring, it\'s been procurement.', 'They\'re responsible vendors.', 'The contract is signed.'], 0, 'Who → 부서.', 'Who', 2],
['We should probably postpone the offsite meeting.', ['The deposit isn\'t refundable, though.', 'The meeting was offsite.', 'I\'ll post it today.'], 0, '평서문(제안) → 반대 근거.', '평서문', 3],
['Didn\'t Mr. Okoye retire last year?', ['He\'s consulting part-time now.', 'He tired quickly.', 'Yes, last year\'s tires.'], 0, '부정 의문 → 파트타임 자문 중.', '부정·부가 의문문', 3],
['Should we order the standard model or the upgraded one?', ['The upgrade only adds features we won\'t use.', 'Yes, order it.', 'It\'s a model employee.'], 0, '선택 → 업그레이드 불필요(표준 시사).', '선택 의문문', 3],
],
p3: [
{ lv: 3, s: `W: Hector, I've just been told our largest client is putting the Avalon project on hold indefinitely.
M: On hold? We've already assigned six engineers to it.
W: I know. They cited budget cuts at their end.
M: Well, the Norland team has been asking for more people. We could reassign some of them there temporarily.
W: That makes sense. Let's talk to Norland's lead this afternoon.`, q: [
  ['What has the client done?', ['Paused a project', 'Canceled a contract permanently', 'Increased the budget', 'Hired new engineers'], 0, 'on hold indefinitely.'],
  ['What reason did the client give?', ['Budget reductions', 'Quality concerns', 'A merger', 'Regulatory issues'], 0, 'budget cuts.'],
  ['What does the man suggest?', ['Moving staff to another team', 'Laying off engineers', 'Finding a new client', 'Renegotiating the contract'], 0, 'reassign to Norland.'] ] },
{ lv: 3, s: `M: Ms. Ferreira, I've reviewed the bids for the office renovation. Hartwell came in lowest, but their timeline is fourteen weeks.
W: Our lease on the temporary space ends in twelve.
M: Exactly. Brightline's bid is about eight percent higher, but they guarantee ten weeks.
W: An extra two months of temporary rent would cost more than that difference.
M: So, Brightline, then?
W: Yes. Draft the contract, and I'll sign it Monday.`, q: [
  ['What problem is there with Hartwell\'s bid?', ['The timeline is too long.', 'The price is too high.', 'The quality is poor.', 'It was submitted late.'], 0, '14주 > 12주 임시 임대.'],
  ['Why does the woman choose Brightline?', ['It is cheaper overall.', 'It has better references.', 'It is local.', 'It offers a warranty.'], 0, '임시 임대료 추가보다 저렴 → 총비용 측면.'],
  ['What will the man do?', ['Prepare a contract', 'Extend the lease', 'Request new bids', 'Call Hartwell'], 0, 'draft the contract.'] ] },
{ lv: 3, s: `W: Hi, Olaf. The keynote speaker for our conference just canceled. Apparently, she has a family emergency.
M: That's unfortunate. The conference is in nine days.
W: I've contacted two alternates, but neither is available.
M: What about Dr. Ansah? She gave a fantastic talk at the Geneva summit.
W: She'd be perfect, but her fee is twice our budget.
M: Let me talk to the finance director. Given the circumstances, he might be flexible.`, q: [
  ['What problem are the speakers discussing?', ['A speaker canceled.', 'A venue is unavailable.', 'Registrations are low.', 'A flight was delayed.'], 0, 'keynote canceled.'],
  ['What concern does the woman have about Dr. Ansah?', ['Her fee is too high.', 'She is unavailable.', 'Her topic is unrelated.', 'She lives far away.'], 0, 'twice our budget.'],
  ['What does the man imply when he says, "Given the circumstances, he might be flexible"?', ['The budget could be increased.', 'The conference may be postponed.', 'Dr. Ansah may lower her fee.', 'The director will attend.'], 0, '예산 증액 가능성.'] ] },
{ lv: 3, s: `M: Excuse me, I'm supposed to pick up a rental van, but the reservation shows a compact car.
W: Let me check. Oh, I see the mistake. Unfortunately, all our vans are out today.
M: I'm moving furniture this afternoon. A compact car won't work.
W: Our branch on Kessler Avenue has a van available. I can have it transferred here within an hour at no charge.
M: An hour's fine. I'll grab lunch nearby.`, q: [
  ['What problem does the man have?', ['His reservation is for the wrong vehicle.', 'His license has expired.', 'He was overcharged.', 'He arrived late.'], 0, 'van 대신 compact car.'],
  ['What does the woman offer to do?', ['Bring a van from another branch', 'Give a discount', 'Upgrade to a truck', 'Refund the deposit'], 0, 'transferred from Kessler Avenue.'],
  ['What will the man most likely do next?', ['Have lunch', 'Go to Kessler Avenue', 'Cancel his move', 'Rent a compact car'], 0, 'grab lunch nearby.'] ] },
{ lv: 3, s: `W: Thanks for joining, Rafael, Joon. The board approved our expansion into Brazil.
M: Fantastic. When do we start?
M2: Before anything, we need a local partner. Regulations require foreign retailers to work with a Brazilian distributor.
W: Right. Joon, you worked in São Paulo for years. Do you have any contacts?
M2: A few. I'll reach out this week and set up some introductions.
M: I'll start preparing market research to share with whoever we meet.`, q: [
  ['What did the board approve?', ['An international expansion', 'A merger', 'A new product', 'A budget cut'], 0, 'expansion into Brazil.'],
  ['According to Joon, what is required?', ['A local distribution partner', 'A government license', 'A Brazilian manager', 'A new warehouse'], 0, 'work with a Brazilian distributor.'],
  ['Why does the woman ask Joon for help?', ['He has experience in the region.', 'He speaks Portuguese.', 'He manages logistics.', 'He knows the board.'], 0, '상파울루 근무 경험.'] ] },
{ lv: 3, s: `M: Imani, the customer service numbers came in. Average wait times on the phone line doubled last month.
W: That lines up with when we cut the evening shift.
M: Should we bring it back?
W: Not necessarily. Most calls in the evening are about order tracking. If we add tracking to the chatbot, that alone might solve it.
M: That's a much cheaper fix. I'll ask the developers how long it would take.`, q: [
  ['What problem are the speakers discussing?', ['Longer phone wait times', 'A decline in orders', 'A software failure', 'Staff complaints'], 0, 'wait times doubled.'],
  ['What does the woman say most evening calls are about?', ['Order tracking', 'Refunds', 'Product defects', 'Billing'], 0, 'order tracking.'],
  ['What will the man do?', ['Consult the developers', 'Hire evening staff', 'Survey customers', 'Extend business hours'], 0, 'ask the developers.'] ] },
{ lv: 3, g: `<table><tr><th>Option</th><th>Upfront Cost</th><th>Annual Savings</th></tr><tr><td>A — LED retrofit</td><td>$40,000</td><td>$10,000</td></tr><tr><td>B — Solar panels</td><td>$180,000</td><td>$30,000</td></tr><tr><td>C — Smart thermostats</td><td>$15,000</td><td>$3,000</td></tr><tr><td>D — Window insulation</td><td>$60,000</td><td>$8,000</td></tr></table>`, s: `W: Sven, the board wants an energy project that pays for itself in four years or less.
M: Then solar is out, even though it saves the most.
W: And the thermostats and insulation don't save enough to recover their costs in time.
M: So there's really just one option that meets the requirement.
W: Agreed. I'll put together the proposal tonight.`, q: [
  ['What has the board requested?', ['A project that pays back quickly', 'The cheapest option', 'The largest savings', 'A solar installation'], 0, '4년 내 회수.'],
  ['Look at the graphic. Which option will the woman propose?', ['Option A', 'Option B', 'Option C', 'Option D'], 0, 'A: 40,000/10,000 = 4년 ✓. B 6년, C 5년, D 7.5년.'],
  ['What will the woman do tonight?', ['Prepare a proposal', 'Meet the board', 'Contact a contractor', 'Visit a site'], 0, 'put together the proposal.'] ] },
{ lv: 3, s: `M: Hello, I'm calling because I was charged twice for my hotel stay last weekend.
W: I'm sorry about that. Can I have your reservation number?
M: It's R-7-5-9-2.
W: I see two charges of three hundred twelve dollars. One was the deposit, which should have been released at checkout.
M: So I'll get it back?
W: Yes, I've released it now. Depending on your bank, it can take up to five business days to appear.`, q: [
  ['Why is the man calling?', ['He was charged twice.', 'He lost an item.', 'He wants to book a room.', 'He was given the wrong room.'], 0, 'charged twice.'],
  ['What does the woman explain about the second charge?', ['It was a deposit that was not released.', 'It was a late checkout fee.', 'It was a minibar charge.', 'It was a mistake by the bank.'], 0, 'deposit should have been released.'],
  ['What does the woman say may take up to five days?', ['The refund appearing in his account', 'A manager\'s approval', 'A written apology', 'A new reservation'], 0, 'up to five business days.'] ] },
{ lv: 3, s: `W: Lucas, I saw your request to attend the analytics conference in Toronto.
M: Yes, I think it'd really help with the forecasting project.
W: I agree, but the training budget for this quarter is almost gone.
M: The early-bird registration ends Friday, and the price goes up by forty percent after that.
W: Then let me see if I can use next quarter's budget. Hold off on registering until tomorrow.`, q: [
  ['What does the man want to do?', ['Attend a conference', 'Take a vacation', 'Transfer to Toronto', 'Lead a project'], 0, 'attend the conference.'],
  ['What concern does the woman mention?', ['Limited funds this quarter', 'Project deadlines', 'Travel restrictions', 'Staff shortages'], 0, 'budget almost gone.'],
  ['Why does the man mention Friday?', ['A discount ends then.', 'The conference starts then.', 'His project is due.', 'He is on leave.'], 0, 'early-bird ends Friday.'] ] },
{ lv: 3, s: `M: Ms. Diallo, thank you for meeting with me. I'd like to discuss the possibility of a promotion to team lead.
W: Of course. Your performance has been excellent, Tobias.
M: Thank you. I've also completed the leadership certification the company sponsors.
W: That's great. The only issue is that team lead positions require two years in your current role. You're at about twenty months.
M: I understand. Could I take on some lead responsibilities in the meantime?
W: I think that's a reasonable idea. Let's discuss it at your review next month.`, q: [
  ['What does the man want?', ['A promotion', 'A raise', 'A transfer', 'Flexible hours'], 0, 'promotion to team lead.'],
  ['Why is the man not yet eligible?', ['He lacks time in his current role.', 'He has not completed training.', 'His performance is weak.', 'No positions are open.'], 0, '24개월 필요, 현재 20개월.'],
  ['What does the man propose?', ['Taking on some lead duties now', 'Moving to another team', 'Getting a certification', 'Waiting a year'], 0, 'lead responsibilities in the meantime.'] ] },
{ lv: 3, s: `W: Darius, sales of our premium headphones dropped sharply after the competitor's launch.
M: Their product is about the same quality, but sixty dollars cheaper.
W: Lowering our price would hurt our brand image, though.
M: What if we bundle a free one-year music subscription? We have that partnership with Tunely.
W: That adds value without changing the price. I like it.`, q: [
  ['What happened to sales of the premium headphones?', ['They fell.', 'They rose.', 'They stayed flat.', 'They were suspended.'], 0, 'dropped sharply.'],
  ['Why does the woman oppose cutting the price?', ['It could harm the brand.', 'It is not profitable.', 'The board would object.', 'Retailers would complain.'], 0, 'hurt our brand image.'],
  ['What does the man suggest?', ['Including a free subscription', 'Launching a new model', 'Advertising on TV', 'Ending the partnership'], 0, 'bundle a free subscription.'] ] },
{ lv: 3, s: `M: Pilar, Nils, the regional office is asking each branch to cut paper use by half this year.
W: Half? Most of our client contracts still need wet signatures.
M2: Actually, the legal department approved electronic signatures last month. Didn't you get the memo?
W: Oh, I must have missed it. That changes everything.
M: Great. Nils, could you set up a short training on the e-signature software for the team?
M2: I'll schedule it for next Tuesday.`, q: [
  ['What has the regional office requested?', ['A reduction in paper use', 'Fewer client meetings', 'New contracts', 'Lower costs for travel'], 0, 'cut paper use by half.'],
  ['What did the woman not know about?', ['Electronic signatures were approved.', 'A new client was signed.', 'The regional office moved.', 'Paper prices increased.'], 0, 'missed the memo.'],
  ['What will Nils do?', ['Organize a training session', 'Write a memo', 'Call the legal department', 'Order new printers'], 0, 'training on e-signature.'] ] },
{ lv: 3, s: `W: Mr. Aziz, I've finished reviewing the shipment of components from Kovac Industries. About twelve percent are defective.
M: Twelve percent? Our contract allows a maximum of two.
W: I've documented everything with photos and test results.
M: Good. Send the report to their quality manager and request a replacement shipment at their expense.
W: Should I also put the remaining payment on hold?
M: Yes, until the replacements arrive and pass inspection.`, q: [
  ['What problem does the woman report?', ['Many parts are defective.', 'A shipment is late.', 'A supplier raised prices.', 'Documents are missing.'], 0, '12% defective.'],
  ['What does the contract allow?', ['A defect rate of up to 2 percent', 'Free returns', 'Late payment', 'Partial shipments'], 0, 'maximum of two.'],
  ['What does the man agree to?', ['Withholding payment for now', 'Canceling the contract', 'Accepting the shipment', 'Visiting the supplier'], 0, '결제 보류.'] ] },
],
p4: [
{ lv: 3, t: '회의 발언', s: `Before we close, a word about next year's budget cycle. Finance has moved the submission deadline up by three weeks, to October 1, so that the board can review proposals before the holidays. I know that's tight, particularly for teams still finalizing third-quarter results. To help, finance will hold drop-in sessions every Tuesday in September. And remember, any request for new headcount must now include a twelve-month cost projection — proposals without one will be sent back.`, q: [
  ['Why was the deadline changed?', ['So the board can review before the holidays', 'Because of new regulations', 'Because the fiscal year changed', 'Because of staff shortages'], 0, 'before the holidays.'],
  ['What will finance offer in September?', ['Drop-in help sessions', 'Additional funding', 'An extension', 'Online training'], 0, 'drop-in sessions.'],
  ['What must headcount requests include?', ['A cost projection', 'Candidate résumés', 'A manager\'s signature', 'A job description'], 0, 'twelve-month cost projection.'] ] },
{ lv: 3, t: '전화 메시지', s: `Hi, Ms. Kaur. This is Benedikt from Arden Architects. I've received the soil survey for your site, and there's a complication. The ground near the north boundary is softer than expected, so the foundation there will need deeper pilings. That could add between thirty and forty thousand dollars. One alternative would be shifting the building footprint about eight meters south, which avoids most of the soft ground. You'd lose some of the garden, though. I'd like to walk you through both options. Could we meet this week?`, q: [
  ['What did the soil survey reveal?', ['Soft ground in one area', 'Contaminated soil', 'An underground pipe', 'A boundary dispute'], 0, 'softer than expected.'],
  ['What would deeper pilings require?', ['Additional cost', 'A new permit', 'A smaller building', 'More time only'], 0, '$30–40k 추가.'],
  ['What is the drawback of the alternative?', ['A smaller garden', 'Higher cost', 'A longer schedule', 'Less sunlight'], 0, 'lose some of the garden.'] ] },
{ lv: 3, t: '뉴스', s: `In financial news, the central bank held interest rates steady today, defying analysts who had predicted a quarter-point cut. In a statement, the bank said that while inflation had eased, wage growth remained stronger than expected, raising concerns that price pressures could return. Stock markets fell modestly on the news, while the currency strengthened against the dollar. The bank's next policy meeting is scheduled for early March.`, q: [
  ['What did the central bank do?', ['Kept interest rates unchanged', 'Cut interest rates', 'Raised interest rates', 'Changed its leadership'], 0, 'held rates steady.'],
  ['What concern did the bank express?', ['Strong wage growth', 'Rising unemployment', 'A weak currency', 'Falling exports'], 0, 'wage growth stronger than expected.'],
  ['How did the currency react?', ['It strengthened.', 'It weakened.', 'It did not change.', 'Trading was suspended.'], 0, 'strengthened.'] ] },
{ lv: 3, t: '견학 안내', s: `Welcome to the Pellerin Glassworks. Everything you'll see today is still made by hand, using techniques that date back to the eighteenth century. The furnace room is over forty degrees, so if you start to feel unwell, please step out into the courtyard — there's no shame in it. Our master glassblower, Henri, will demonstrate how a vase is shaped. Please keep behind the yellow line; molten glass can spatter unexpectedly. At the end, you're welcome to try blowing a small ornament yourself, for an additional fee.`, q: [
  ['What is special about the glassworks?', ['Products are made by hand.', 'It is the largest in Europe.', 'It recently opened.', 'It uses robots.'], 0, 'made by hand.'],
  ['Why does the speaker mention the courtyard?', ['Visitors can cool down there.', 'Lunch will be served there.', 'The tour ends there.', 'Henri works there.'], 0, '더우면 나가서 쉬라.'],
  ['What can listeners do at the end of the tour?', ['Make an ornament for a fee', 'Buy discounted vases', 'Meet the owner', 'Watch a film'], 0, 'try blowing an ornament, additional fee.'] ] },
{ lv: 3, t: '광고', s: `Expanding overseas? Global Payroll Partners handles payroll, tax filings, and benefits for employees in more than ninety countries — without you having to set up a local entity. Our compliance specialists track changes in labor law so you don't have to. Clients typically cut international HR costs by a third. And unlike our competitors, we charge a flat monthly fee per employee, with no setup costs or hidden charges. Visit gpp.com to schedule a consultation.`, q: [
  ['What service does the company provide?', ['International payroll management', 'Overseas office rentals', 'Language training', 'Recruitment'], 0, 'payroll, tax, benefits abroad.'],
  ['What benefit is mentioned?', ['Clients need not establish a local entity', 'Free legal advice', 'Faster hiring', 'Lower taxes'], 0, 'without setting up a local entity.'],
  ['How does the company differ from competitors?', ['It charges a flat fee with no setup costs.', 'It operates in more countries.', 'It offers a free trial.', 'It has local offices everywhere.'], 0, 'unlike competitors, flat fee.'] ] },
{ lv: 3, t: '사내 공지', s: `Hi, everyone. I want to share some good news and some not-so-good news. The good news: we've won the Brennan contract, which is the largest in our history. The challenge: Brennan needs the first deliverables in six weeks, not the twelve we'd planned for. We'll be bringing in contractors to help, and overtime will be paid at double the usual rate. I know this is a lot to ask. But if we deliver, it'll open doors we've been knocking on for years.`, q: [
  ['What is the good news?', ['A major contract was won.', 'Salaries will increase.', 'A new office will open.', 'A project was completed.'], 0, 'won the Brennan contract.'],
  ['What is the challenge?', ['A shortened deadline', 'A reduced budget', 'A staff shortage', 'A difficult client'], 0, '12주 → 6주.'],
  ['What does the speaker mean when she says, "it\'ll open doors we\'ve been knocking on for years"?', ['It could lead to long-sought opportunities.', 'The office will be renovated.', 'Employees will get more vacation.', 'New staff will be hired permanently.'], 0, '오랫동안 바라던 기회.'] ] },
{ lv: 3, t: '라디오 방송', s: `This is "Tech Weekly." Our top story: Lumora, the smart-glasses maker, is recalling about eighty thousand units after reports that the battery can overheat during charging. No injuries have been reported, but the company is urging owners to stop using the chargers that came with the glasses. Replacement chargers will be shipped free of charge within three weeks. Lumora's shares fell nine percent in early trading. After the break, we'll look at whether the recall could affect the company's planned expansion into Asia.`, q: [
  ['Why is Lumora recalling its product?', ['The battery may overheat.', 'The lenses are defective.', 'The software crashes.', 'It violates privacy laws.'], 0, 'battery overheat.'],
  ['What are owners advised to do?', ['Stop using the original chargers', 'Return the glasses to a store', 'Update the software', 'Keep the glasses unplugged for a week'], 0, 'stop using the chargers.'],
  ['What will be discussed after the break?', ['Possible effects on expansion plans', 'Rival products', 'Charging tips', 'Lumora\'s new CEO'], 0, 'expansion into Asia.'] ] },
{ lv: 3, t: '연설', s: `Thank you, everyone. Fifteen years ago, when I founded Terraverde, our goal was simple: prove that sustainable building materials could compete on price. Many investors told me it couldn't be done. Today, our recycled-composite panels are used in over two thousand buildings across eleven countries, and they cost less than the conventional alternatives. As I step down as CEO next month, I'm confident the company is in excellent hands with Ms. Adeyemi, who has led our operations for the past eight years.`, q: [
  ['What was Terraverde\'s original goal?', ['To show sustainable materials could be price-competitive', 'To build in eleven countries', 'To develop new software', 'To recycle plastic bottles'], 0, 'compete on price.'],
  ['What does the speaker say about investors?', ['Many doubted the idea.', 'They funded the company fully.', 'They requested a merger.', 'They are retiring.'], 0, 'told me it couldn\'t be done.'],
  ['Who most likely is Ms. Adeyemi?', ['The next CEO', 'An investor', 'A customer', 'A journalist'], 0, 'in excellent hands with Ms. Adeyemi.'] ] },
{ lv: 3, t: '워크숍 안내', s: `Good morning, and welcome to Crisis Communications for Executives. This workshop is built around a simulation. In about twenty minutes, you'll receive breaking news about a fictional product failure, and your team will have ninety minutes to prepare a public statement and a press conference. Our facilitators will be playing journalists — and I'll warn you now, they won't go easy on you. Phones should be off during the simulation, except for the one per team that will receive updates.`, q: [
  ['What is the workshop about?', ['Managing communications during a crisis', 'Product design', 'Negotiation', 'Social media marketing'], 0, 'Crisis Communications.'],
  ['What role will the facilitators play?', ['Journalists', 'Customers', 'Investors', 'Lawyers'], 0, 'playing journalists.'],
  ['Why does the speaker say, "they won\'t go easy on you"?', ['To warn that the questions will be challenging', 'To explain a scoring system', 'To apologize for the schedule', 'To introduce the facilitators by name'], 0, '질문이 혹독할 것.'] ] },
{ lv: 3, t: '전화 메시지', s: `Hello, Mr. Brandt, this is Sofia from Meridian Travel. I'm calling about your team's trip to the Singapore conference. The hotel you requested is fully booked for those dates. I've found two alternatives. The Harbourfront is a five-minute walk from the venue and within your budget, but it doesn't have a business center. The Raffles Gate does, but it's about twenty minutes away by taxi and slightly over budget. Since you mentioned your team needs to print materials each evening, I think you'll want to weigh that carefully. Please call me back by Thursday.`, q: [
  ['Why is the speaker calling?', ['A requested hotel is unavailable.', 'A flight was canceled.', 'The conference moved.', 'A payment failed.'], 0, 'fully booked.'],
  ['What is an advantage of the Harbourfront?', ['It is close to the venue.', 'It has a business center.', 'It includes breakfast.', 'It has a pool.'], 0, '5분 거리.'],
  ['Why does the speaker mention printing materials?', ['It may favor the hotel with a business center.', 'The conference requires printed badges.', 'The team will present a poster.', 'Printing is included in the budget.'], 0, '비즈니스 센터 필요성 고려.'] ] },
],
p5: [
['The board has yet to ------- a successor to the outgoing chairman.', ['designate', 'designation', 'designated', 'designating'], 0, 'has yet to + 동사원형.', 'pos', 3],
['------- extensive testing, the software was released with several bugs.', ['Notwithstanding', 'Nonetheless', 'Even though', 'However'], 0, '명사구 → Notwithstanding.', 'prep', 3],
['The auditors found the company\'s records to be meticulously -------.', ['maintained', 'maintaining', 'maintenance', 'maintain'], 0, 'find + O + 과거분사(보어).', 'participle', 3],
['The CEO\'s remarks were deliberately ------- to avoid alarming investors.', ['vague', 'vogue', 'vain', 'valid'], 0, 'vague: 모호한.', 'vocab', 3],
['Were the board ------- the proposal, construction would begin immediately.', ['to approve', 'approved', 'approving', 'approve'], 0, 'Were S to + 동사원형 (가정법 미래 도치).', 'subjunctive', 3],
['The new policy applies to all employees, ------- of seniority.', ['irrespective', 'irrelevant', 'irresponsible', 'irregular'], 0, 'irrespective of: ~와 관계없이.', 'vocab', 3],
['The merger is expected to ------- substantial cost savings.', ['yield', 'yell', 'yearn', 'yoke'], 0, 'yield: 산출하다.', 'vocab', 3],
['Only by streamlining operations ------- remain competitive.', ['can the company', 'the company can', 'can company', 'the company could'], 0, 'Only by ~ 도치.', 'subjunctive', 3],
['The quarterly results were ------- below analysts\' expectations.', ['marginally', 'marginal', 'margin', 'marginalize'], 0, '부사 + below.', 'adverb', 3],
['The firm specializes in ------- complex mergers between multinational companies.', ['facilitating', 'facilitate', 'facilitation', 'facilitator'], 0, '전치사 + 동명사 + 목적어.', 'verbal', 2],
['The contract will be void ------- either party fails to meet its obligations.', ['should', 'unless', 'whether', 'lest'], 0, 'If either party should fail → should 도치.', 'subjunctive', 3],
['Neither of the proposals ------- the committee\'s criteria.', ['meets', 'meet', 'meeting', 'have met'], 0, 'Neither of + 복수명사 → 단수 동사(격식).', 'agree', 3],
['The company\'s growth has been ------- by a shortage of skilled workers.', ['hampered', 'hammered', 'hampering', 'hamper'], 0, '수동 be hampered(방해받다).', 'vocab', 3],
['Ms. Laine was promoted ------- her exceptional leadership during the crisis.', ['in recognition of', 'in addition to', 'on behalf of', 'in charge of'], 0, '~을 인정하여.', 'prep', 3],
['The report, ------- conclusions were disputed, was later revised.', ['whose', 'which', 'that', 'what'], 0, '소유격 관계대명사.', 'relative', 2],
['It is ------- that all staff complete the cybersecurity training by Friday.', ['mandatory', 'mandate', 'mandatorily', 'mandated by'], 0, 'It is + 형용사 + that.', 'pos', 3],
['The company has been ------- criticized for its environmental record.', ['widely', 'wide', 'width', 'widen'], 0, '부사.', 'pos', 2],
['------- the project is completed, the team will be reassigned.', ['Once', 'Upon', 'Following', 'Prior'], 0, '절 → Once.', 'conj', 2],
['The data suggests that consumer confidence is ------- to recover by year-end.', ['unlikely', 'impossible', 'improbably', 'unable'], 0, 'be unlikely to.', 'vocab', 3],
['The negotiations, ------- had lasted for months, finally concluded.', ['which', 'that', 'what', 'they'], 0, '계속적 which.', 'relative', 2],
['Little ------- that the merger would face such strong opposition.', ['did the executives expect', 'the executives expected', 'expected the executives', 'the executives did expect'], 0, 'Little 문두 도치.', 'subjunctive', 3],
['The new equipment is ------- more reliable than its predecessor.', ['markedly', 'marked', 'marking', 'markers'], 0, '비교급 수식 부사.', 'compare', 3],
['The company will ------- its obligations under the agreement.', ['fulfill', 'fill', 'full', 'fulfilling'], 0, 'fulfill obligations.', 'vocab', 2],
['Investors are concerned about the ------- of the company\'s debt.', ['magnitude', 'magnificent', 'magnify', 'magnet'], 0, 'magnitude: 규모.', 'vocab', 3],
['The more the company ------- in research, the more patents it files.', ['invests', 'investing', 'invest', 'investment'], 0, 'The 비교급 + S + V.', 'compare', 3],
['All proposals must be submitted ------- triplicate.', ['in', 'on', 'by', 'at'], 0, 'in triplicate: 3부로.', 'prep', 3],
['The CEO stressed the importance of ------- open lines of communication.', ['maintaining', 'maintain', 'maintained', 'maintenance'], 0, 'of + 동명사.', 'verbal', 2],
['The success of the campaign was ------- to the creative team\'s efforts.', ['attributable', 'attribute', 'attributed by', 'attributing'], 0, 'be attributable to.', 'vocab', 3],
['Rarely ------- an employee received such unanimous praise.', ['has', 'have', 'did', 'does'], 0, 'Rarely has + 단수 주어 + p.p.', 'subjunctive', 3],
['------- by the results, the board approved further funding.', ['Encouraged', 'Encouraging', 'Encourage', 'To encourage'], 0, '수동 분사구문(고무되어).', 'participle', 3],
],
p6: [
{ lv: 3, type: 'E-mail', title: 'Subject: Update on Your Claim #44817', text: `<p>Dear Mr. Eriksen,</p>
<p>We have completed our review of the claim you submitted following the water damage to your business premises on March 3. Our assessor has confirmed that the damage was caused by a burst pipe, which is covered under your policy. {1}, the damage to stock stored in the basement is excluded, as your policy does not extend to below-ground storage.</p>
<p>{2}. A payment of $18,400, representing repairs to the building and fixtures, will be transferred to your account within seven business days.</p>
<p>If you wish to {3} this decision, you may submit additional documentation within 30 days. We regret any inconvenience and remain committed to {4} you.</p>`, qs: [
  [['However', 'Moreover', 'Accordingly', 'Similarly'], 0, '보장 ↔ 제외 → However.', '접속부사'],
  [['The remainder of your claim has been approved', 'Burst pipes are common in winter', 'Our assessors are certified', 'Your policy renews in June'], 0, '일부 제외 + 나머지 승인 → 지급 안내.', '문장 삽입'],
  [['appeal', 'appease', 'appear', 'applaud'], 0, 'appeal a decision: 이의를 제기하다.', '어휘'],
  [['serving', 'serve', 'served', 'service'], 0, 'committed to -ing.', '문법'] ] },
{ lv: 3, type: 'Memo', title: 'To: All Research Staff / Re: Data Retention', text: `<p>In accordance with the new data protection regulations, all research data containing personal information must be anonymized or deleted within 24 months of the study's {1}.</p>
<p>Principal investigators are responsible for maintaining a record of when each dataset was collected and when it is due for review. {2}. Failure to comply could expose the institute to substantial fines.</p>
<p>The compliance office will conduct random audits {3} the year. Staff who are unsure whether their datasets are affected should consult the guidance document, {4} is available on the intranet.</p>`, qs: [
  [['conclusion', 'conclude', 'conclusive', 'concluding'], 0, '소유격 + 명사.', '문법'],
  [['A template for this record has been uploaded to the shared drive', 'The institute was founded in 1962', 'Our labs are open 24 hours', 'Coffee is available in the lounge'], 0, '기록 유지 + 템플릿 제공.', '문장 삽입'],
  [['throughout', 'among', 'beyond', 'within of'], 0, 'throughout the year.', '문법'],
  [['which', 'who', 'what', 'where'], 0, '계속적 which.', '문법'] ] },
{ lv: 3, type: 'Article', title: 'Regional Hospital Adopts AI Scheduling', text: `<p>St. Bridget's Regional Hospital has become the first in the province to use artificial intelligence to schedule surgeries. The system analyzes historical data to predict how long each procedure is likely to take, allowing operating rooms to be used more {1}.</p>
<p>In its first six months, the hospital reduced surgical wait times by 18 percent. {2}. Staff surveys also show that nurses spend less time {3} schedules manually.</p>
<p>Not everyone is convinced, however. Some surgeons worry that the system may underestimate complex cases, {4} could lead to delays later in the day.</p>`, qs: [
  [['efficiently', 'efficient', 'efficiency', 'efficiencies'], 0, '동사 used 수식 부사.', '문법'],
  [['Overtime costs for surgical staff also fell by nearly a quarter', 'The hospital has 400 beds', 'St. Bridget was a famous nurse', 'Parking fees increased'], 0, '추가 성과.', '문장 삽입'],
  [['adjusting', 'adjust', 'adjusted', 'adjustment'], 0, 'spend time -ing.', '문법'],
  [['which', 'what', 'that', 'it'], 0, '앞 절을 받는 계속적 which.', '문법'] ] },
{ lv: 3, type: 'Letter', title: 'Dear Ms. Varga,', text: `<p>I am writing to formally {1} my resignation from my position as Senior Analyst, effective four weeks from today. This was not an easy decision, as I have greatly valued my time at Corwin Partners.</p>
<p>Over the past six years, I have had the opportunity to work on some of the firm's most challenging projects. {2}. I am particularly grateful for your mentorship, which has shaped my career in ways I could not have anticipated.</p>
<p>During the transition, I will do everything I can to ensure a smooth handover, {3} training my replacement. Please let me know how I can be most {4}.</p>`, qs: [
  [['tender', 'tend', 'tenderly', 'tendency'], 0, 'tender one\'s resignation: 사표를 제출하다.', '어휘'],
  [['The experience I have gained here will be invaluable as I take the next step', 'Corwin was founded in 1985', 'My office faces the river', 'I prefer working in the morning'], 0, '경험 언급 → 감사.', '문장 삽입'],
  [['including', 'included', 'include', 'inclusive'], 0, 'including + 동명사.', '문법'],
  [['helpful', 'helpfully', 'helping', 'helped'], 0, 'be + 형용사.', '문법'] ] },
],
p7: [
{ lv: 3, ps: [{ type: 'Notice', title: 'Kendal Business Park — Notice to Tenants', html: `<p>The park's main access road will be resurfaced from June 3 to June 14. During this period, vehicles must enter via the service road off Carver Lane. Delivery trucks over 7.5 tonnes will not be permitted on the service road due to its weight limit; tenants expecting heavy deliveries should schedule them before June 3 or after June 14. Pedestrian access will not be affected.</p>` }], qs: [
  ['What is the purpose of the notice?', ['To announce road work', 'To introduce a new tenant', 'To change parking fees', 'To announce a park closure'], 0, '도로 재포장.', 'purpose'],
  ['What is suggested about a 10-tonne delivery on June 10?', ['It would not be allowed to enter.', 'It must use the main road.', 'It requires a permit.', 'It must arrive at night.'], 0, '7.5톤 초과 금지 기간.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Text Message Chain', title: '', html: `<p class="chat-line"><b>Ji-woo Han [7:40 A.M.]</b> The train's suspended. I'm going to miss the 8:30 with the auditors.</p>
<p class="chat-line"><b>Ravi Menon [7:42 A.M.]</b> Can you dial in?</p>
<p class="chat-line"><b>Ji-woo Han [7:43 A.M.]</b> My laptop's at the office.</p>
<p class="chat-line"><b>Ravi Menon [7:44 A.M.]</b> Phone works. I'll share my screen and walk them through the files.</p>
<p class="chat-line"><b>Ji-woo Han [7:45 A.M.]</b> You're sure you're OK with that?</p>
<p class="chat-line"><b>Ravi Menon [7:46 A.M.]</b> I prepared half of those files myself.</p>` }], qs: [
  ['Why will Ms. Han miss the meeting in person?', ['Her train service is suspended.', 'She is sick.', 'She overslept.', 'She is traveling abroad.'], 0, 'train suspended.', 'detail'],
  ['At 7:46 A.M., why does Mr. Menon write, "I prepared half of those files myself"?', ['To reassure Ms. Han he can handle it', 'To complain about his workload', 'To ask for credit', 'To suggest postponing'], 0, '충분히 할 수 있다는 안심.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'E-mail', title: 'Subject: Proposal Feedback', html: `<p>Dear Mr. Lindahl,</p><p>Thank you for your firm's proposal to redesign our corporate website. The committee was impressed by your portfolio, particularly the work for Ostberg Bank. However, the proposed timeline of five months is longer than we can accommodate, given our product launch in September. If you are able to submit a revised plan that would deliver a working version of the site by August 15, with remaining features added afterward, we would be glad to consider it. Please respond by May 30.</p><p>Regards,<br>Karin Holm, Digital Committee</p>` }], qs: [
  ['What is the main concern about the proposal?', ['The timeline is too long.', 'The cost is too high.', 'The design is outdated.', 'The firm lacks experience.'], 0, '5개월 너무 김.', 'detail'],
  ['What is Mr. Lindahl\'s firm invited to do?', ['Submit a phased plan', 'Lower its price', 'Present in person', 'Withdraw its proposal'], 0, '8/15 1차 + 이후 추가 → 단계별 계획.', 'infer'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Library Turns to Solar', html: `<p>The Brookhaven Central Library has completed the installation of 420 solar panels on its roof, making it the city's first public building to generate all of its own electricity during daylight hours. — [1] — The $310,000 project was funded largely through a state grant, with the remainder coming from private donations. — [2] —</p><p>Officials estimate the panels will save the library about $38,000 annually. — [3] — Excess power generated on weekends, when the library has shorter hours, will be sold back to the grid. — [4] — The city plans to evaluate the results before considering similar installations at other facilities.</p>` }], qs: [
  ['What is true about the solar project?', ['It was mostly funded by a grant.', 'It cost $38,000.', 'It powers the library at night.', 'It is the second in the city.'], 0, 'funded largely through a state grant.', 'notTrue'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "At that rate, the system will pay for itself in roughly eight years."', ['[1]', '[2]', '[3]', '[4]'], 2, '연 $38,000 절감 언급 직후 → [3]. (310,000/38,000 ≈ 8)', 'insert'],
  ['What will happen to extra electricity?', ['It will be sold to the grid.', 'It will be stored in batteries.', 'It will power nearby schools.', 'It will be wasted.'], 0, 'sold back to the grid.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Web Page', title: 'Harbourline Ferries — Vehicle Fares (One Way)', html: `<table><tr><th>Vehicle</th><th>Off-Peak</th><th>Peak (Fri–Sun)</th></tr><tr><td>Car (up to 5 m)</td><td>$62</td><td>$78</td></tr><tr><td>Car with trailer</td><td>$95</td><td>$120</td></tr><tr><td>Motorcycle</td><td>$28</td><td>$35</td></tr></table><p>Fares include the driver. Each additional passenger: $14. Return tickets purchased together receive 10% off the total.</p>` }], qs: [
  ['How much would a car with a driver and one passenger pay for a one-way trip on Tuesday?', ['$62', '$76', '$78', '$92'], 1, '$62 + $14 = $76.', 'infer'],
  ['What is included in the vehicle fare?', ['The driver', 'All passengers', 'A meal', 'A return trip'], 0, 'Fares include the driver.', 'detail'],
  ['When are peak fares charged?', ['Friday to Sunday', 'Weekdays', 'Holidays only', 'Mornings'], 0, 'Fri–Sun.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Memo', title: 'To: All Managers / From: HR Director', html: `<p>Following feedback from last year's engagement survey, we are revising the performance review process. Annual reviews will be replaced by brief quarterly check-ins, which are intended to provide more timely feedback. Ratings will no longer be assigned numerically; instead, managers will provide written comments in three areas: results, collaboration, and development.</p><p>Compensation decisions will continue to be made once a year, drawing on all four quarterly check-ins. Training on the new process will be mandatory for all managers and will be held in early January.</p>` }], qs: [
  ['Why is the review process being changed?', ['In response to survey feedback', 'Because of new laws', 'Because managers requested it', 'To reduce costs'], 0, 'engagement survey feedback.', 'detail'],
  ['What will replace numerical ratings?', ['Written comments', 'Peer reviews', 'Self-evaluations', 'Letter grades'], 0, 'written comments.', 'detail'],
  ['What is indicated about compensation decisions?', ['They will still be made annually.', 'They will be made quarterly.', 'They will be based on one check-in.', 'They will no longer be made by managers.'], 0, 'once a year.', 'notTrue'] ] },
{ lv: 3, ps: [{ type: 'Letter', title: 'Dear Dr. Mensah,', html: `<p>On behalf of the Linwood Medical Association, it is my pleasure to inform you that you have been selected to receive this year's Distinguished Service Award, in recognition of your pioneering work in rural telemedicine.</p><p>The award will be presented at our annual gala on November 22. We would be honored if you would say a few words upon accepting the award; remarks of five to seven minutes would be ideal. Two complimentary tickets are enclosed, and we would be happy to arrange accommodation should you require it.</p><p>With warm regards,<br>Dr. Paula Strand, President</p>` }], qs: [
  ['Why was Dr. Mensah selected for the award?', ['For work in rural telemedicine', 'For years of teaching', 'For a research publication', 'For fundraising'], 0, 'pioneering work in rural telemedicine.', 'detail'],
  ['What is Dr. Mensah asked to do?', ['Give a short speech', 'Host the gala', 'Write an article', 'Join the board'], 0, 'say a few words.', 'detail'],
  ['The word "pioneering" in paragraph 1, line 2, is closest in meaning to', ['innovative', 'adventurous', 'early-rising', 'traditional'], 0, '선구적인 → innovative.', 'vocab'] ] },
{ lv: 3, ps: [{ type: 'Online Chat Discussion', title: '', html: `<p class="chat-line"><b>Mateo Silva [11:00 A.M.]</b> The Hamburg client wants the proposal in German as well as English.</p>
<p class="chat-line"><b>Anke Vogel [11:02 A.M.]</b> I can translate it, but it's 40 pages. I'd need until Thursday.</p>
<p class="chat-line"><b>Mateo Silva [11:03 A.M.]</b> They want it Wednesday morning.</p>
<p class="chat-line"><b>Chloé Bernard [11:05 A.M.]</b> What if Anke does the executive summary and pricing first? Those are what they'll read in the meeting.</p>
<p class="chat-line"><b>Anke Vogel [11:06 A.M.]</b> That's about ten pages. Doable by Tuesday night.</p>
<p class="chat-line"><b>Mateo Silva [11:08 A.M.]</b> Then we'll send the rest on Thursday. I'll explain it to them.</p>` }], qs: [
  ['What has the client requested?', ['A German version of the proposal', 'A lower price', 'An earlier meeting', 'A shorter proposal'], 0, 'in German as well.', 'detail'],
  ['What does Ms. Bernard suggest?', ['Translating the key sections first', 'Hiring a translator', 'Postponing the meeting', 'Sending only English'], 0, 'executive summary and pricing first.', 'detail'],
  ['When will the full German proposal most likely be sent?', ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], 2, 'send the rest on Thursday.', 'infer'],
  ['At 11:08 A.M., what does Mr. Silva mean when he writes, "I\'ll explain it to them"?', ['He will tell the client about the partial delivery.', 'He will present the proposal.', 'He will translate it himself.', 'He will lower the price.'], 0, '부분 전달 사정을 설명.', 'intent'] ] },
{ lv: 3, ps: [{ type: 'Article', title: 'Furniture Maker Embraces Repair', html: `<p>Nordhaven Furniture, known for its minimalist oak tables, has launched a program offering free repairs for the lifetime of its products. — [1] — Customers can ship damaged pieces to the company's workshop or book a technician visit for larger items. — [2] —</p><p>The company says the program reflects its commitment to sustainability, but analysts point out that it may also strengthen customer loyalty. — [3] — Nordhaven's prices are roughly 40 percent higher than those of mass-market competitors. — [4] — The company says it has hired twelve additional craftspeople to handle repairs.</p>` }], qs: [
  ['What has Nordhaven launched?', ['A lifetime repair program', 'A new table design', 'A rental service', 'An online store'], 0, 'free repairs for lifetime.', 'purpose'],
  ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The guarantee may help justify those prices to cautious buyers."', ['[1]', '[2]', '[3]', '[4]'], 3, '"those prices" = 40% 더 비쌈 → [4].', 'insert'],
  ['What do analysts suggest about the program?', ['It may increase customer loyalty.', 'It will be unprofitable.', 'It is a temporary promotion.', 'It is required by law.'], 0, 'strengthen customer loyalty.', 'detail'],
  ['How has the company prepared for the program?', ['By hiring craftspeople', 'By opening stores', 'By lowering prices', 'By changing suppliers'], 0, 'hired twelve craftspeople.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Form', title: 'Expense Report — Tessaro Consulting', html: `<p><b>Employee:</b> L. Ndiaye · <b>Trip:</b> Client visit, Rotterdam (Apr 8–10)</p><table><tr><th>Item</th><th>Amount</th></tr><tr><td>Train tickets</td><td>€140</td></tr><tr><td>Hotel (2 nights)</td><td>€310</td></tr><tr><td>Meals</td><td>€135</td></tr><tr><td>Taxi</td><td>€48</td></tr></table><p><b>Policy:</b> Hotel reimbursement capped at €140/night. Meals capped at €50/day. Receipts required for all items over €25.</p>` }], qs: [
  ['How much of the hotel cost will be reimbursed?', ['€140', '€280', '€310', '€450'], 1, '€140 × 2박 = €280.', 'infer'],
  ['What is the maximum meal reimbursement for the trip?', ['€50', '€100', '€135', '€150'], 3, '3일(8~10) × €50 = €150. 신청 €135는 한도 내.', 'infer'],
  ['Which item requires a receipt?', ['All of the listed items', 'Only the hotel', 'Only the train tickets', 'None of them'], 0, '모두 €25 초과.', 'infer'],
  ['What was the purpose of the trip?', ['A client visit', 'A conference', 'Training', 'A job interview'], 0, 'Client visit.', 'detail'] ] },
{ lv: 3, ps: [{ type: 'Press Release', title: 'Orinda Pharmaceuticals Announces Leadership Transition', html: `<p>FOR IMMEDIATE RELEASE — Orinda Pharmaceuticals today announced that Chief Executive Officer Dr. Lionel Barre will retire at the end of the fiscal year after eleven years at the helm. During his tenure, the company's annual revenue tripled, and it brought six new medications to market.</p><p>The board has appointed Chief Operating Officer Sunita Rao as his successor. Ms. Rao, who joined Orinda in 2015, oversaw the construction of the company's manufacturing plant in Cork and led its expansion into Latin America. To ensure continuity, Dr. Barre will remain on the board as a non-executive director for two years. Ms. Rao will assume her new role on July 1, and a search for a new COO is already under way.</p>` }], qs: [
  ['What is the press release mainly about?', ['A change in company leadership', 'A new medication', 'A plant opening', 'A merger'], 0, 'CEO 교체.', 'purpose'],
  ['What is NOT mentioned as an accomplishment during Dr. Barre\'s tenure?', ['Acquiring a rival company', 'Tripling revenue', 'Launching six medications', 'Leading for eleven years'], 0, '인수 언급 없음.', 'notTrue'],
  ['What will Dr. Barre do after retiring?', ['Serve on the board', 'Lead the plant in Cork', 'Search for a new COO', 'Teach at a university'], 0, 'non-executive director for two years.', 'detail'],
  ['What can be inferred about the COO position?', ['It will become vacant.', 'It will be eliminated.', 'Dr. Barre will fill it.', 'It is based in Latin America.'], 0, '라오가 CEO로 → COO 공석, 후임 물색 중.', 'infer'] ] },
{ lv: 3, ps: [
  { type: 'Advertisement', title: 'Saltmarsh Retreat Center — Corporate Packages', html: `<table><tr><th>Package</th><th>Capacity</th><th>Includes</th><th>Price per person</th></tr><tr><td>Day Meeting</td><td>up to 30</td><td>Meeting room, lunch</td><td>$85</td></tr><tr><td>Overnight Retreat</td><td>up to 30</td><td>1 night, all meals, meeting room</td><td>$260</td></tr><tr><td>Leadership Summit</td><td>up to 60</td><td>2 nights, all meals, facilitator</td><td>$540</td></tr></table><p>Groups booking more than 90 days in advance receive 10% off.</p>` },
  { type: 'E-mail', title: 'To: Saltmarsh Retreat Center / From: Deirdre Walsh', html: `<p>Hello,</p><p>I'm organizing a strategy retreat for 45 senior managers in early October. We'd like two nights so there's time for both workshops and team activities, and we'd appreciate having a professional facilitator, since none of our staff have experience leading such sessions. Today is May 20. Please let me know availability.</p><p>Deirdre Walsh</p>` }], qs: [
  ['Which package best suits Ms. Walsh\'s needs?', ['Day Meeting', 'Overnight Retreat', 'Leadership Summit', 'None of them'], 2, '45명 + 2박 + 진행자 → Leadership Summit. 연계.', 'link'],
  ['Why is the Overnight Retreat unsuitable?', ['It cannot accommodate the group size.', 'It is too expensive.', 'It has no meals.', 'It is fully booked.'], 0, '최대 30명 < 45명. 연계.', 'link'],
  ['What price per person will Ms. Walsh most likely pay?', ['$486', '$540', '$594', '$260'], 0, '5/20 → 10월 초 = 90일 초과 → $540 × 0.9 = $486. 연계.', 'link'],
  ['Why does Ms. Walsh want a facilitator?', ['Her staff lack experience leading sessions.', 'The CEO requested one.', 'It is free.', 'The group is very large.'], 0, 'none have experience.', 'detail'],
  ['Who will attend the retreat?', ['Senior managers', 'New employees', 'Clients', 'Board members'], 0, '45 senior managers.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Notice', title: 'Fairmont Tower — Elevator Modernization', html: `<p>Elevators A and B will be modernized in two phases. Phase 1 (Elevator A): March 4–March 29. Phase 2 (Elevator B): April 1–April 26. One passenger elevator will remain in service at all times. The freight elevator will remain available to tenants by reservation through the building office, with priority given to deliveries and moves.</p>` },
  { type: 'E-mail', title: 'To: Fairmont Tower Office / From: Isaac Brennan, Suite 1802', html: `<p>Hello,</p><p>Our company is moving into Suite 1802 on April 10 and will be bringing in about 60 boxes and several large desks. Will the freight elevator be available that day? Also, one of our new employees uses a wheelchair; I want to make sure she'll be able to reach our floor during the modernization.</p><p>Isaac Brennan</p>` },
  { type: 'E-mail', title: 'To: Isaac Brennan / From: Fairmont Tower Office', html: `<p>Dear Mr. Brennan,</p><p>Welcome to Fairmont Tower. We have reserved the freight elevator for you from 8 A.M. to noon on April 10. Please note that movers must use the loading dock entrance on Hale Street. Regarding your colleague, please be assured that the working passenger elevator is fully accessible.</p>` }], qs: [
  ['Which passenger elevator will be in service on April 10?', ['Elevator A', 'Elevator B', 'Neither', 'Both'], 0, '4/10은 2단계(B 공사) → A 운행. 연계.', 'link'],
  ['Why did Mr. Brennan write to the building office?', ['To ask about elevator access for a move', 'To report a broken elevator', 'To complain about noise', 'To request a larger suite'], 0, '이사 + 접근성 문의.', 'purpose'],
  ['Why will Mr. Brennan likely be given priority for the freight elevator?', ['He is making a move.', 'He is a long-time tenant.', 'He paid a fee.', 'He has a disability.'], 0, '이사·배송 우선. 연계.', 'link'],
  ['Where must the movers enter?', ['Through the loading dock on Hale Street', 'Through the main lobby', 'Through the parking garage', 'Through the side door on 18th Street'], 0, 'loading dock entrance on Hale Street.', 'detail'],
  ['What does the building office confirm about Mr. Brennan\'s colleague?', ['She will be able to use the working elevator.', 'She must use the freight elevator.', 'She should wait until May.', 'She will be given a ground-floor desk.'], 0, 'fully accessible.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Job Posting', title: 'Logistics Analyst — Pemberton Freight', html: `<p>Location: Rotterdam (hybrid; 3 days in office)</p><p>Requirements: degree in supply chain, economics, or a related field; 3+ years of analytics experience; advanced SQL. Dutch is an advantage but not required.</p><p>Benefits: 28 days annual leave, relocation support of up to €5,000 for international hires, and annual training budget of €1,500.</p>` },
  { type: 'E-mail', title: 'To: Pemberton HR / From: Amara Osei', html: `<p>Dear Hiring Manager,</p><p>I am applying for the Logistics Analyst position. I hold an economics degree and have worked for four years as a data analyst at a shipping firm in Accra, where I use SQL daily. I do not speak Dutch but would be eager to learn. I would be relocating from Ghana.</p><p>Amara Osei</p>` },
  { type: 'E-mail', title: 'To: Amara Osei / From: Pemberton HR', html: `<p>Dear Ms. Osei,</p><p>We are pleased to offer you the position of Logistics Analyst, starting September 1. As discussed, you may use your annual training budget toward Dutch language classes. Our relocation team will contact you next week to begin arrangements.</p>` }], qs: [
  ['Which requirement is NOT directly addressed in Ms. Osei\'s e-mail?', ['Advanced SQL level', 'A relevant degree', 'Analytics experience', 'Willingness to relocate'], 0, 'SQL 사용은 언급, "advanced" 수준은 명시 안 함.', 'link'],
  ['How much relocation support will Ms. Osei most likely be eligible for?', ['Up to €1,500', 'Up to €5,000', 'Up to €6,500', 'None'], 1, '해외 채용 → 최대 €5,000. 연계.', 'link'],
  ['How will Ms. Osei most likely pay for Dutch classes?', ['With her training budget', 'With relocation support', 'Personally', 'Through a government program'], 0, 'training budget 사용. 연계.', 'link'],
  ['How many days per week will Ms. Osei work in the office?', ['Two', 'Three', 'Four', 'Five'], 1, 'hybrid 3 days.', 'detail'],
  ['What will happen next week?', ['The relocation team will contact her.', 'She will start work.', 'She will take a Dutch test.', 'She will sign a lease.'], 0, 'relocation team will contact you.', 'detail'] ] },
{ lv: 3, ps: [
  { type: 'Brochure', title: 'Castlegate Museum — Special Exhibition: "Threads of the Silk Road"', html: `<p>Feb 1 – May 31 · Gallery 4</p><p>Timed tickets: $22 (adults), $15 (students), members free. Guided tours at 11 A.M. and 3 P.M. daily (included with ticket). The exhibition closes at 5 P.M. except Thursdays, when it remains open until 9 P.M.</p>` },
  { type: 'E-mail', title: 'To: Castlegate Museum / From: Rohan Iyer', html: `<p>Hello,</p><p>I'd like to bring a group of 18 graduate students from my textiles course to the Silk Road exhibition. Our classes end at 4 P.M. on weekdays, so we'd need to come later in the day, and I'd like the students to join a guided tour. I am a museum member. Could you advise on the best option?</p><p>Prof. Rohan Iyer</p>` },
  { type: 'E-mail', title: 'To: Prof. Rohan Iyer / From: Castlegate Museum Education Office', html: `<p>Dear Prof. Iyer,</p><p>Thank you for your interest. Given your schedule, I'd suggest a Thursday evening visit. Although our regular tours run only at the times listed, for groups of 15 or more we can arrange a private tour at 6 P.M. on Thursdays at no extra cost. Please confirm your preferred date.</p>` }], qs: [
  ['Why does the museum suggest a Thursday visit?', ['The exhibition stays open later.', 'Tickets are cheaper.', 'There are fewer visitors.', 'A lecture is scheduled.'], 0, '목요일 9시까지 + 수업 4시 종료. 연계.', 'link'],
  ['Why can\'t the group join a regular guided tour?', ['The tour times conflict with their classes.', 'The tours are fully booked.', 'Tours are for members only.', 'Tours are not included with tickets.'], 0, '11시·3시 투어 vs 4시 수업 종료. 연계.', 'link'],
  ['What makes the group eligible for a private tour?', ['Its size', 'Prof. Iyer\'s membership', 'Their academic field', 'Booking in advance'], 0, '15명 이상. 연계.', 'link'],
  ['How much will the students pay in total for tickets?', ['$0', '$270', '$285', '$396'], 1, '학생 $15 × 18 = $270 (회원 본인은 무료). 연계.', 'link'],
  ['Until when is the exhibition open?', ['February 1', 'March 31', 'May 31', 'June 30'], 2, 'May 31.', 'detail'] ] },
],
});
window.MOCKS = MOCKS;
