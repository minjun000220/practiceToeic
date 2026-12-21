/* 유형별 연습 추가 문제 — Part 7 (2) 기초: 단일 지문 19세트 (문장 삽입·NOT/True 중심) */
var TYPEQ = window.TYPEQ || [];
{
const INS = (s, a, exp) => ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "' + s + '"', ['[1]', '[2]', '[3]', '[4]'], a, exp, 'insert'];
const M = n => ` — [${n}] — `;
TYPEQ.push({ id: 'tq7b', p7: [
{ lv: 1, ps: [{ type: 'E-mail', title: 'To: All Staff / From: Lisa Grant / Subject: Parking lot repairs', html: `<p>Dear staff,</p><p>The company parking lot will be repaved next week, from Monday to Wednesday.${M(1)}During this time, please park at the City Center garage on Elm Street.${M(2)}The company will pay for your parking there. Just show your employee ID card to the attendant.${M(3)}</p><p>The lot will reopen on Thursday morning.${M(4)}Thank you for your patience.</p><p>Lisa Grant, Facilities Manager</p>` }], qs: [
  ['What is the purpose of the e-mail?', ['To announce temporary parking arrangements', 'To introduce a new manager', 'To ask staff to work from home', 'To report an accident'], 0, '주차장 공사 기간 임시 주차 안내.', 'purpose'],
  ['What is NOT mentioned about the City Center garage?', ['It is open 24 hours a day.', 'It is on Elm Street.', 'Staff will not pay to park there.', 'Staff must show an ID card.'], 0, '24시간 운영은 언급 없음.', 'notTrue'],
  INS('It is only a five-minute walk from our building.', 1, '차고 위치 안내 뒤 [2] — 거리 정보 → 요금 정보 흐름.'),
  ['The word "show" in paragraph 1, line 3, is closest in meaning to', ['present', 'perform', 'guide', 'prove'], 0, '신분증을 <b>제시하다</b>.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'Notice', title: 'Library Hours Change', html: `<p>Starting March 1, the Oakdale Public Library will open one hour earlier on weekdays, at 8 A.M.${M(1)}This change was made because many visitors asked for more morning hours.${M(2)}Weekend hours will stay the same, 10 A.M. to 5 P.M.${M(3)}</p><p>The library is also adding a new quiet study room on the second floor.${M(4)}For more information, visit our Web site.</p>` }], qs: [
  ['What is the notice mainly about?', ['Changes at a library', 'A book sale', 'A new library card', 'A job opening'], 0, '운영시간 변경 + 새 공간.', 'purpose'],
  ['What is NOT true about the library?', ['It will close earlier on weekends.', 'It will open at 8 A.M. on weekdays.', 'It is adding a study room.', 'Visitors asked for longer morning hours.'], 0, '주말 시간은 그대로.', 'notTrue'],
  INS('It can be reserved for up to three hours at a time.', 3, '새 스터디룸 소개 직후 [4].'),
  ['The word "stay" in paragraph 1, line 3, is closest in meaning to', ['remain', 'visit', 'wait', 'live'], 0, 'stay the same = 그대로 유지되다.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'Letter', title: 'Dear Mr. Evans,', html: `<p>Thank you for staying at the Bayside Inn last weekend.${M(1)}We hope you enjoyed your visit.${M(2)}</p><p>We noticed that you left a black umbrella in your room.${M(3)}We would be happy to mail it to you at no cost. Please call our front desk at 555-0192 to confirm your address.${M(4)}</p><p>Sincerely,<br>Maria Cole, Guest Services</p>` }], qs: [
  ['Why was the letter written?', ['To inform a guest about a lost item', 'To ask for a hotel review', 'To offer a discount', 'To confirm a reservation'], 0, '두고 간 우산 안내.', 'purpose'],
  ['What is NOT stated in the letter?', ['Mr. Evans must pay for shipping.', 'Mr. Evans left an umbrella.', 'Mr. Evans should call the front desk.', 'Mr. Evans stayed at the inn last weekend.'], 0, 'at no cost → 무료.', 'notTrue'],
  INS('Our housekeeping staff found it while cleaning.', 2, '우산 언급 직후 [3].'),
  ['The word "confirm" in paragraph 2, line 2, is closest in meaning to', ['verify', 'change', 'deny', 'remember'], 0, 'confirm = 확인하다.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'Advertisement', title: 'Fresh Start Cleaning Service', html: `<p>Too busy to clean your home? Let Fresh Start help!${M(1)}We offer weekly and monthly cleaning plans for apartments and houses.${M(2)}All of our cleaners are trained and insured.${M(3)}</p><p>Call 555-0148 to book your first cleaning. New customers get 30% off.${M(4)}</p>` }], qs: [
  ['What is the purpose of the advertisement?', ['To promote a cleaning service', 'To hire new cleaners', 'To sell cleaning products', 'To rent apartments'], 0, '청소 서비스 홍보.', 'purpose'],
  ['What is NOT mentioned about Fresh Start?', ['It cleans office buildings.', 'It has weekly plans.', 'Its cleaners are trained.', 'It offers a discount to new customers.'], 0, '사무실 청소 언급 없음(아파트·주택).', 'notTrue'],
  INS('We also bring all of our own supplies and equipment.', 2, '직원 소개 뒤 [3] — 서비스 특징 나열.'),
  ['The word "plans" in paragraph 1, line 2, is closest in meaning to', ['service options', 'drawings', 'goals', 'maps'], 0, 'cleaning plans = 청소 요금제/옵션.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'Memo', title: 'To: Sales Team / From: Jack Wu / Re: Training session', html: `<p>There will be a training session on our new customer database this Friday at 2 P.M. in Room 301.${M(1)}All sales team members must attend.${M(2)}The session will last about two hours.${M(3)}</p><p>Please bring your laptop.${M(4)}If you cannot attend, please let me know by Wednesday.</p>` }], qs: [
  ['What is the purpose of the memo?', ['To announce a training session', 'To introduce a new client', 'To report sales results', 'To change an office location'], 0, '교육 공지.', 'purpose'],
  ['What is NOT true about the training session?', ['It is optional.', 'It will be held on Friday.', 'It will take about two hours.', 'It is about a database.'], 0, 'must attend → 필수.', 'notTrue'],
  INS('The software has already been installed on it.', 3, 'laptop 직후 [4] — it = laptop.'),
  ['The word "last" in paragraph 1, line 3, is closest in meaning to', ['continue', 'finish', 'remain behind', 'come at the end'], 0, 'last = (시간이) 지속되다.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'Article', title: 'New Park Opens Downtown', html: `<p>Hillside City opened a new park on Main Street on Saturday.${M(1)}The park has a playground, a walking path, and a small pond.${M(2)}Mayor Linda Shaw said that the park was built on the site of an old parking lot.${M(3)}</p><p>Hundreds of residents attended the opening ceremony.${M(4)}The park is open daily from 6 A.M. to 9 P.M.</p>` }], qs: [
  ['What is NOT a feature of the new park?', ['A swimming pool', 'A playground', 'A walking path', 'A pond'], 0, '수영장 없음.', 'notTrue'],
  ['What is suggested about the site of the park?', ['It was used for cars before.', 'It was a farm.', 'It belongs to a private company.', 'It is outside the city.'], 0, 'old parking lot → 전에 주차장.', 'infer'],
  INS('Many of them brought their children to try the new playground.', 3, 'Hundreds of residents 직후 [4] — them = residents.'),
  ['The word "site" in paragraph 1, line 3, is closest in meaning to', ['location', 'view', 'Web page', 'building'], 0, 'site = 부지, 장소.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'E-mail', title: 'To: Kevin Hall / From: Dr. Amy Ross\'s Office / Subject: Appointment reminder', html: `<p>Dear Mr. Hall,</p><p>This is a reminder of your dental appointment on Tuesday, October 8, at 3:30 P.M.${M(1)}Please arrive 10 minutes early to fill out a form.${M(2)}</p><p>If you need to change your appointment, please call us at least 24 hours in advance.${M(3)}Otherwise, a $25 fee will be charged.${M(4)}</p><p>We look forward to seeing you.</p>` }], qs: [
  ['What is suggested about Mr. Hall?', ['He may be a new patient.', 'He works at a dental office.', 'He missed an appointment.', 'He is a dentist.'], 0, '양식 작성 요청 → 신규 환자일 가능성.', 'infer'],
  ['What is NOT stated in the e-mail?', ['The appointment is in the morning.', 'There is a fee for late changes.', 'Mr. Hall should arrive early.', 'The appointment is on a Tuesday.'], 0, '3:30 P.M. → 오후.', 'notTrue'],
  INS('Please also bring your insurance card.', 1, '일찍 와서 양식 작성 뒤 [2] — 준비물.'),
  ['The phrase "in advance" in paragraph 2, line 1, is closest in meaning to', ['beforehand', 'in person', 'quickly', 'later'], 0, 'in advance = 미리.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'Notice', title: 'Attention, Shoppers', html: `<p>Greenway Supermarket will be closed on Monday, July 4, for the national holiday.${M(1)}We will reopen on Tuesday at our usual time, 7 A.M.${M(2)}</p><p>To prepare for the holiday, we will stay open until midnight on Sunday, July 3.${M(3)}Fresh fruit and drinks will be on sale all weekend.${M(4)}</p>` }], qs: [
  ['What is suggested about Greenway Supermarket?', ['It usually closes before midnight.', 'It is open 24 hours.', 'It is closing permanently.', 'It is opening a new store.'], 0, '일요일만 자정까지 연장 → 평소엔 더 일찍 닫음.', 'infer'],
  ['What is NOT true about the supermarket?', ['It will be closed on Tuesday.', 'It opens at 7 A.M.', 'It will have a sale on fruit.', 'It will be closed on July 4.'], 0, '화요일 재개장.', 'notTrue'],
  INS('Many customers buy food for parties at this time.', 2, '연휴 대비 연장 영업 이유 → [3].'),
  ['The word "usual" in paragraph 1, line 2, is closest in meaning to', ['regular', 'unusual', 'early', 'special'], 0, 'usual = 평소의.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'Web Page', title: 'About Us — Sunny Days Bakery', html: `<p>Sunny Days Bakery was opened in 2010 by sisters Ruth and Ella Martin.${M(1)}It started as a small shop with only two employees.${M(2)}Today, we have three locations and more than 40 staff members.${M(3)}</p><p>All of our bread is baked fresh every morning using local flour.${M(4)}Thank you for supporting our family business!</p>` }], qs: [
  ['What is suggested about Sunny Days Bakery?', ['It has grown since it opened.', 'It plans to close a location.', 'It was opened by a large company.', 'It imports its flour.'], 0, '직원 2명 → 40명, 3지점.', 'infer'],
  ['What is NOT mentioned about the bakery?', ['It delivers to offices.', 'It was opened in 2010.', 'It uses local flour.', 'It has three locations.'], 0, '배달 언급 없음.', 'notTrue'],
  INS('Our newest one opened last month near the train station.', 2, 'three locations 직후 [3] — one = location.'),
  ['The word "supporting" in paragraph 2, line 2, is closest in meaning to', ['being a customer of', 'holding up', 'paying for', 'agreeing with'], 0, '가게를 지지하다 = 이용해 주다.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'E-mail', title: 'To: Tina Brooks / From: Mark Silva / Subject: Welcome', html: `<p>Hi Tina,</p><p>Welcome to the design team! We're very happy to have you.${M(1)}Your first day is Monday, and I will meet you at the reception desk at 9 A.M.${M(2)}</p><p>In the morning, you will get your computer and ID card.${M(3)}In the afternoon, you will meet the rest of the team.${M(4)}</p><p>See you Monday,<br>Mark</p>` }], qs: [
  ['What is suggested about Ms. Brooks?', ['She is a new employee.', 'She is Mr. Silva\'s manager.', 'She works at the reception desk.', 'She is leaving the company.'], 0, 'Welcome, first day → 신입.', 'infer'],
  ['What is NOT mentioned as part of Ms. Brooks\'s first day?', ['Attending a training class', 'Receiving a computer', 'Meeting team members', 'Getting an ID card'], 0, '교육 수업 언급 없음.', 'notTrue'],
  INS('After that, we will have lunch together.', 2, '오전 일정 → [3] 점심 → 오후 일정.'),
  ['The word "rest" in paragraph 2, line 2, is closest in meaning to', ['remaining members', 'break', 'sleep', 'support'], 0, 'the rest of = 나머지.', 'vocab'] ] },
{ lv: 1, ps: [{ type: 'Article', title: 'Local Farmers Market Moves', html: `<p>The Saturday farmers market in Brookfield is moving to a new location.${M(1)}Starting next month, it will be held in the parking lot of Brookfield High School.${M(2)}The old location in Town Square became too small for the number of sellers.${M(3)}</p><p>Market hours will remain 8 A.M. to 1 P.M.${M(4)}</p>` }], qs: [
  ['Why is the market moving?', ['It needs more space.', 'The rent increased.', 'The school asked it to.', 'Town Square is closing.'], 0, '너무 좁아짐.', 'infer'],
  ['What is NOT true about the market?', ['Its hours will change.', 'It is held on Saturdays.', 'It will move to a school.', 'It was in Town Square.'], 0, '시간 유지.', 'notTrue'],
  INS('This year, more than 60 farmers signed up to sell there.', 2, '판매자 수 언급 직후 [3].') ] },
{ lv: 1, ps: [{ type: 'Notice', title: 'Elevator Maintenance', html: `<p>Please note that the east elevator in the Carlton Building will be out of service on Thursday, from 9 A.M. to 4 P.M.${M(1)}Workers will be checking and repairing its parts.${M(2)}</p><p>During this time, please use the west elevator or the stairs.${M(3)}We are sorry for any inconvenience.${M(4)}</p>` }], qs: [
  ['What is suggested about the Carlton Building?', ['It has more than one elevator.', 'It is being sold.', 'It has no stairs.', 'It is closed on Thursday.'], 0, 'east, west elevator.', 'infer'],
  ['What is NOT stated in the notice?', ['The repairs will take two days.', 'The east elevator will not work on Thursday.', 'People can use the stairs.', 'Workers will repair parts.'], 0, '목요일 하루.', 'notTrue'],
  INS('Visitors who need help should call the front desk.', 2, '대안 안내 뒤 [3].') ] },
{ lv: 1, ps: [{ type: 'Text Message', title: 'From: Rivera Auto Repair', html: `<p>Hello, Mr. Kim. Your car is ready for pickup.${M(1)}We replaced the front tires and changed the oil.${M(2)}The total cost is $320.${M(3)}We are open until 6 P.M. today.${M(4)}</p>` }], qs: [
  ['What is suggested about Mr. Kim?', ['He left his car at the repair shop.', 'He works at Rivera Auto Repair.', 'He wants to buy a new car.', 'He already paid the bill.'], 0, '차 찾아가라 → 맡겨 둠.', 'infer'],
  ['What is NOT mentioned in the message?', ['The brakes were repaired.', 'The oil was changed.', 'The front tires were replaced.', 'The shop closes at 6 P.M.'], 0, '브레이크 없음.', 'notTrue'],
  INS('You can pay by cash or credit card.', 2, '총비용 뒤 [3].') ] },
{ lv: 1, ps: [{ type: 'E-mail', title: 'To: Paul Grey / From: Nora Kent / Subject: Report', html: `<p>Hi Paul,</p><p>I finished the first draft of the monthly sales report.${M(1)}I attached it to this e-mail.${M(2)}Could you check the numbers in section 2?${M(3)}I need to send the final version to Ms. Lee by Friday.${M(4)}</p><p>Thanks,<br>Nora</p>` }], qs: [
  ['What is suggested about Ms. Kent?', ['She wants Mr. Grey\'s help before a deadline.', 'She is Ms. Lee\'s manager.', 'She has already sent the final report.', 'She works in a different company from Mr. Grey.'], 0, '금요일까지 → 검토 부탁.', 'infer'],
  ['What is NOT true about the report?', ['It is the final version.', 'It is about sales.', 'It is attached to the e-mail.', 'It has a section 2.'], 0, 'first draft → 초안.', 'notTrue'],
  INS('I\'m not sure they are correct.', 2, '숫자 확인 요청 뒤 [3] — they = numbers.') ] },
{ lv: 1, ps: [{ type: 'Notice', title: 'Lost and Found', html: `<p>Items found in the Wilson Theater are kept at the box office for 30 days.${M(1)}To claim an item, please describe it and show photo identification.${M(2)}</p><p>After 30 days, unclaimed items will be given to charity.${M(3)}The box office is open daily from noon to 8 P.M.${M(4)}</p>` }], qs: [
  ['What is suggested about unclaimed items?', ['The theater will not keep them for long.', 'They will be sold online.', 'They will be mailed to owners.', 'They will be thrown away immediately.'], 0, '30일 후 기부.', 'infer'],
  ['What is NOT required to claim an item?', ['Paying a fee', 'Describing the item', 'Showing photo ID', 'Going to the box office'], 0, '수수료 언급 없음.', 'notTrue'],
  INS('Items that are not described correctly will not be returned.', 1, '설명·신분증 요구 뒤 [2].') ] },
{ lv: 1, ps: [{ type: 'Advertisement', title: 'Summer Art Classes for Kids', html: `<p>The Pine Hill Community Center is offering art classes for children aged 6 to 12.${M(1)}Classes meet every Tuesday and Thursday in July from 10 A.M. to noon.${M(2)}</p><p>The fee for the month is $80, and all materials are included.${M(3)}Space is limited to 15 children per class.${M(4)}</p>` }], qs: [
  ['How often do the classes meet?', ['Twice a week', 'Once a week', 'Every day', 'Once a month'], 0, '화·목.', 'detail'],
  ['What is NOT true about the classes?', ['Parents must bring materials.', 'They are for children up to age 12.', 'They cost $80 for the month.', 'They are held in July.'], 0, '재료 포함.', 'notTrue'],
  INS('So, register early to save a spot for your child.', 3, '정원 제한 뒤 [4].') ] },
{ lv: 1, ps: [{ type: 'E-mail', title: 'To: Customer / From: TechZone Online / Subject: Your order has shipped', html: `<p>Thank you for your order!${M(1)}Your wireless keyboard (Order #4471) was shipped today.${M(2)}It should arrive in three to five business days.${M(3)}</p><p>You can track your package on our Web site.${M(4)}If you have any questions, reply to this e-mail.</p>` }], qs: [
  ['When will the order most likely arrive?', ['Within five business days', 'Today', 'In two weeks', 'Next month'], 0, '3~5영업일.', 'detail'],
  ['What is NOT stated in the e-mail?', ['The keyboard has a one-year warranty.', 'The order has shipped.', 'The package can be tracked online.', 'The customer can reply with questions.'], 0, '보증 언급 없음.', 'notTrue'],
  INS('Just enter your order number on the tracking page.', 3, '추적 안내 뒤 [4].') ] },
{ lv: 1, ps: [{ type: 'Notice', title: 'Recycling Reminder', html: `<p>Residents of Lakeside Apartments are reminded that recycling is collected every Wednesday morning.${M(1)}Please place paper, plastic, and glass in the blue bins behind Building C.${M(2)}</p><p>Food waste should not be placed in the blue bins.${M(3)}Thank you for helping keep our community clean.${M(4)}</p>` }], qs: [
  ['What is NOT true according to the notice?', ['Food waste can go in the blue bins.', 'Recycling is collected on Wednesdays.', 'The bins are behind Building C.', 'Glass can be recycled.'], 0, '음식물 금지.', 'notTrue'],
  INS('Instead, use the green bins next to them.', 2, '음식물 금지 직후 [3] — Instead.') ] },
{ lv: 1, ps: [{ type: 'Memo', title: 'To: All Employees / From: HR / Re: Holiday party', html: `<p>Our end-of-year party will take place on Friday, December 20, at the Grand Hotel.${M(1)}Dinner will be served at 7 P.M.${M(2)}</p><p>Employees may bring one guest.${M(3)}Please reply to this memo by December 10 so we know how many people to expect.${M(4)}</p>` }], qs: [
  ['What is NOT mentioned about the party?', ['There will be live music.', 'It will be held at a hotel.', 'Dinner will be served.', 'Employees can bring a guest.'], 0, '라이브 음악 없음.', 'notTrue'],
  INS('A vegetarian menu will also be available.', 1, '저녁 식사 언급 직후 [2].') ] },
]});
}
