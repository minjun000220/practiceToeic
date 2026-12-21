/* 유형별 연습 추가 문제 — Part 6 (1) 기초 18지문 · {lv, type, title, text({1}~{4}), qs:[[보기4, 정답, 해설, 유형]]} */
var TYPEQ = window.TYPEQ || [];
TYPEQ.push({ id: 'tq6a', p6: [
{ lv: 1, type: 'Notice', title: 'Library Hours', text: `<p>The Westfield Public Library will be closed on Monday, May 27, for the national holiday. The library will {1} on Tuesday at 9 A.M.</p>
<p>{2}. Books that are due on Monday may be returned on Tuesday without a late fee. {3}, the book drop outside the main entrance will remain open.</p>
<p>Thank you for your {4}.</p>`, qs: [
  [['reopen', 'reopens', 'reopening', 'reopened'], 0, 'will + <b>동사원형</b>.', '문법'],
  [['We apologize for any inconvenience', 'The library was built in 1965', 'Our café sells sandwiches', 'Parking is available downtown'], 0, '휴관 공지 → 불편 사과가 자연스러움.', '문장 삽입'],
  [['However', 'In addition', 'Instead', 'Otherwise'], 1, '연체료 면제 + 반납함 운영 → 추가 <b>In addition</b>.', '접속부사'],
  [['understanding', 'reason', 'payment', 'excuse'], 0, '공지 마무리 <b>Thank you for your understanding</b>.', '어휘'] ] },
{ lv: 1, type: 'E-mail', title: 'To: Kevin Moore / From: Rachel Lin / Subject: Lunch meeting', text: `<p>Hi Kevin,</p><p>Are you free for lunch on Thursday? I'd like to talk about the new project. {1}. We could meet at the Italian restaurant {2} our office.</p>
<p>If Thursday doesn't work, Friday is also fine. {3}, please let me know by Wednesday so I can {4} a table.</p><p>Rachel</p>`, qs: [
  [['It shouldn\'t take more than an hour', 'I bought a new car last week', 'The project ended in March', 'My office is on the third floor'], 0, '점심 미팅 제안 → 소요 시간 안내.', '문장 삽입'],
  [['across', 'across from', 'between', 'among'], 1, '<b>across from</b> ~의 맞은편에.', '문법'],
  [['Either way', 'For example', 'As a result', 'Instead'], 0, '목요일이든 금요일이든 → <b>Either way</b>(어느 쪽이든).', '접속부사'],
  [['reserve', 'order', 'serve', 'deliver'], 0, '<b>reserve a table</b> 자리를 예약하다.', '어휘'] ] },
{ lv: 1, type: 'Advertisement', title: 'Sunny Days Bakery', text: `<p>Come visit Sunny Days Bakery, the newest bakery on Elm Street! We bake fresh bread every morning, and our cakes are made {1} local ingredients.</p>
<p>{2}. All customers will receive a free cookie with any purchase this week. {3}, members of our rewards club get 10 percent off every {4}.</p>`, qs: [
  [['with', 'by', 'for', 'at'], 0, 'made <b>with</b> ~로 만든(재료).', '문법'],
  [['To celebrate our opening, we have a special offer', 'Our bakery closes on Sundays', 'Bread is a popular food', 'We are hiring bakers'], 0, '뒤 문장(무료 쿠키) → 개업 기념 특별 혜택.', '문장 삽입'],
  [['In addition', 'However', 'Therefore', 'Otherwise'], 0, '혜택 추가 → <b>In addition</b>.', '접속부사'],
  [['purchase', 'cost', 'price', 'value'], 0, 'every <b>purchase</b> 구매할 때마다.', '어휘'] ] },
{ lv: 1, type: 'Memo', title: 'To: All Staff / Re: Office Cleaning', text: `<p>The office carpets will be cleaned this Saturday. Please {1} all items from the floor under your desk before you leave on Friday.</p>
<p>The cleaning company will arrive at 8 A.M. {2}, the office will be closed all day Saturday. {3}. The carpets should be completely {4} by Monday morning.</p>`, qs: [
  [['remove', 'removes', 'removing', 'removal'], 0, '명령문(Please + <b>동사원형</b>).', '문법'],
  [['Therefore', 'However', 'For instance', 'Nevertheless'], 0, '청소 → 그래서 휴무 <b>Therefore</b>.', '접속부사'],
  [['If you need to work this weekend, please use the conference room on the second floor', 'Our new carpets are blue', 'The company was founded in 1990', 'Lunch will be provided on Friday'], 0, '휴무 → 주말 근무자 안내.', '문장 삽입'],
  [['dry', 'wet', 'empty', 'clear'], 0, '청소 후 월요일까지 <b>dry</b>(마른).', '어휘'] ] },
{ lv: 1, type: 'Notice', title: 'Pool Maintenance', text: `<p>The swimming pool at Greenview Fitness Center will be closed from June 3 to June 7 for {1}. During this time, our technicians will repair the heating system.</p>
<p>{2}. All other facilities, such as the gym and the sauna, will be open as usual. {3}, members may use the pool at our Oakwood branch for free. We are sorry for the {4}.</p>`, qs: [
  [['maintenance', 'maintain', 'maintained', 'maintains'], 0, '전치사 for 뒤 → <b>명사</b>.', '문법'],
  [['The pool will reopen on June 8', 'Swimming is good exercise', 'Our center has 500 members', 'The sauna is very hot'], 0, '휴장 기간 다음 → 재개장일.', '문장 삽입'],
  [['Also', 'Instead', 'However', 'Thus'], 0, '혜택 추가 → <b>Also</b>.', '접속부사'],
  [['inconvenience', 'comfort', 'opportunity', 'pleasure'], 0, 'sorry for the <b>inconvenience</b>.', '어휘'] ] },
{ lv: 1, type: 'E-mail', title: 'To: All Customers / From: QuickShip / Subject: Delivery update', text: `<p>Dear Customer,</p><p>Your order #4471 has been {1} and is on its way. It should arrive within three business days.</p>
<p>You can {2} your package on our website using your order number. {3}. {4}, if you are not home when the package arrives, the driver will leave a note.</p>`, qs: [
  [['ship', 'shipped', 'shipping', 'ships'], 1, 'has been + <b>p.p.</b>(수동).', '문법'],
  [['track', 'follow', 'chase', 'search'], 0, '<b>track a package</b> 배송 조회하다.', '어휘'],
  [['Simply click the "Track My Order" button', 'We sell over 500 products', 'Our company started in 2001', 'Thank you for applying'], 0, '조회 방법 안내.', '문장 삽입'],
  [['Also', 'Therefore', 'For example', 'In contrast'], 0, '안내 추가 → <b>Also</b>.', '접속부사'] ] },
{ lv: 1, type: 'Letter', title: 'Dear Ms. Wong,', text: `<p>Thank you for your application for the position of sales assistant. We were very {1} with your experience.</p>
<p>We would like to invite you to an interview on Tuesday, March 12, at 10 A.M. {2}. The interview will {3} about thirty minutes. {4}, please bring a copy of your résumé.</p><p>Sincerely,<br>Paul Grant, HR Manager</p>`, qs: [
  [['impress', 'impressed', 'impressive', 'impressing'], 1, '사람이 감명을 <b>받음</b> → impressed.', '문법'],
  [['Please let us know if this time is convenient for you', 'Our store sells shoes', 'The position was filled last year', 'We are closed on Tuesdays'], 0, '면접 일정 제시 → 가능 여부 확인.', '문장 삽입'],
  [['last', 'take', 'spend', 'pass'], 0, '<b>last</b> + 기간: ~동안 계속되다. (take는 It takes ~ 구조)', '어휘'],
  [['In addition', 'However', 'As a result', 'Otherwise'], 0, '준비물 추가 안내 → <b>In addition</b>.', '접속부사'] ] },
{ lv: 1, type: 'Notice', title: 'Parking Lot Repairs', text: `<p>The east parking lot will be closed next week {1} repairs. Employees who usually park there should use the west lot.</p>
<p>{2}. The west lot is a five-minute walk from the main building. {3}, a free shuttle will run every ten minutes during the morning {4} hour.</p>`, qs: [
  [['because of', 'because', 'although', 'so'], 0, '뒤에 명사 repairs → 전치사 <b>because of</b>.', '문법'],
  [['We expect the repairs to take five days', 'Our building has ten floors', 'Many employees ride bicycles', 'The cafeteria serves breakfast'], 0, '보수 공지 → 기간 안내.', '문장 삽입'],
  [['However', 'For this reason', 'Instead', 'In fact'], 1, '걸어서 5분 → <b>그래서</b> 셔틀 운행 For this reason.', '접속부사'],
  [['rush', 'busy', 'hurry', 'quick'], 0, '<b>rush hour</b> 출퇴근 시간.', '어휘'] ] },
{ lv: 1, type: 'Advertisement', title: 'City Language School', text: `<p>Do you want to learn a new language? City Language School offers classes in English, Spanish, Chinese, and Japanese. Our teachers are all {1} speakers.</p>
<p>Classes are small, so every student gets {2} attention. {3}. {4}, we offer a free trial lesson for new students.</p>`, qs: [
  [['native', 'natural', 'national', 'nature'], 0, '<b>native speaker</b> 원어민.', '어휘'],
  [['person', 'personal', 'personally', 'personality'], 1, '명사 attention 앞 → <b>형용사</b>.', '문법'],
  [['Each class has no more than eight students', 'Japanese is a difficult language', 'Our school has a large parking lot', 'Teachers must have a license'], 0, '소규모 수업 근거.', '문장 삽입'],
  [['Best of all', 'However', 'As a result', 'Instead'], 0, '마지막 장점 강조 <b>Best of all</b>(무엇보다도).', '접속부사'] ] },
{ lv: 1, type: 'E-mail', title: 'To: Sales Team / From: Mark Diaz / Subject: Team dinner', text: `<p>Hi everyone,</p><p>To thank you for your hard work this year, I'm {1} a team dinner on Friday, December 15, at 7 P.M. at Golden Dragon Restaurant.</p>
<p>{2}. Please {3} by Monday if you can come. {4}, let me know if you have any food allergies.</p><p>Mark</p>`, qs: [
  [['plan', 'planning', 'planned', 'plans'], 1, 'I\'m + <b>-ing</b>(가까운 미래 계획).', '문법'],
  [['The company will pay for everything', 'Golden Dragon opened in 2010', 'I will be on vacation next week', 'Sales went down this year'], 0, '감사 저녁 → 회사 부담 안내.', '문장 삽입'],
  [['reply', 'respond to', 'answer to', 'return'], 0, '자동사 <b>reply</b>(답장하다). respond to는 목적어가 필요하고 answer는 to 없이 써요.', '어휘'],
  [['Also', 'Therefore', 'Instead', 'Otherwise'], 0, '요청 추가 → <b>Also</b>.', '접속부사'] ] },
{ lv: 1, type: 'Notice', title: 'New Recycling Bins', text: `<p>New recycling bins have been placed in the kitchen on each floor. There are separate bins {1} paper, plastic, and cans.</p>
<p>{2}. Please rinse bottles and cans before putting them in the bins. {3}, they may attract insects. Thank you for helping to {4} our environment.</p>`, qs: [
  [['for', 'to', 'at', 'by'], 0, 'bins <b>for</b> paper ~용 통.', '문법'],
  [['Each bin is labeled with a different color', 'The kitchen will be painted next week', 'Our office uses a lot of paper', 'Coffee is free on Fridays'], 0, '분리수거통 설명 이어가기.', '문장 삽입'],
  [['Otherwise', 'Therefore', 'In addition', 'For example'], 0, '헹구지 <b>않으면</b> → Otherwise.', '접속부사'],
  [['protect', 'prevent', 'provide', 'produce'], 0, '<b>protect the environment</b> 환경을 보호하다.', '어휘'] ] },
{ lv: 1, type: 'Letter', title: 'Dear Mr. Patel,', text: `<p>Thank you for staying at the Harbor Hotel last week. We hope you {1} your visit.</p>
<p>We would like to hear about your experience. {2}. It will take only five minutes to complete. {3}, everyone who completes the survey will receive a 15 percent {4} on their next stay.</p><p>Best regards,<br>Linda Moss, Guest Services</p>`, qs: [
  [['enjoy', 'enjoyed', 'will enjoy', 'enjoying'], 1, '지난주 투숙 → 과거 <b>enjoyed</b>.', '문법'],
  [['Please fill out the short survey at the link below', 'Our hotel has a pool', 'Check-out time is noon', 'The harbor is very beautiful'], 0, '경험을 듣고 싶다 → 설문 안내.', '문장 삽입'],
  [['As a thank-you', 'However', 'Otherwise', 'Instead'], 0, '설문 참여 보상 → <b>As a thank-you</b>(감사의 의미로).', '접속부사'],
  [['discount', 'price', 'charge', 'fee'], 0, '15 percent <b>discount</b>.', '어휘'] ] },
{ lv: 1, type: 'Memo', title: 'To: All Employees / Re: Fire Drill', text: `<p>A fire drill will take place this Wednesday at 10 A.M. When the alarm sounds, please leave the building {1} the nearest exit.</p>
<p>Do not use the elevators. {2}. {3}, please wait in the parking lot until a manager tells you it is safe to {4}.</p>`, qs: [
  [['through', 'among', 'across', 'over'], 0, 'exit을 <b>통해</b> → through.', '문법'],
  [['Use the stairs instead', 'The elevators were installed last year', 'Wednesday is a busy day', 'Fire is very dangerous'], 0, '엘리베이터 금지 → 계단 이용.', '문장 삽입'],
  [['After leaving the building', 'Before the drill', 'Instead', 'However'], 0, '건물을 나간 <b>후</b> 주차장 대기.', '접속부사'],
  [['return', 'leave', 'begin', 'arrive'], 0, '안전하다고 하면 <b>return</b>(돌아가다).', '어휘'] ] },
{ lv: 1, type: 'Advertisement', title: 'Fresh Mart Weekend Sale', text: `<p>This weekend only, Fresh Mart is having a big sale on fruits and vegetables. All apples and oranges are 30 percent {1}.</p>
<p>{2}. {3}, customers who spend more than $50 will receive a free shopping bag. The sale {4} on Saturday at 8 A.M. and ends on Sunday at 9 P.M.</p>`, qs: [
  [['off', 'on', 'down', 'out'], 0, '30 percent <b>off</b> 할인.', '어휘'],
  [['Our vegetables come from local farms', 'Fresh Mart has 20 employees', 'Apples grow on trees', 'The store was painted green'], 0, '세일 상품 설명.', '문장 삽입'],
  [['Plus', 'However', 'Otherwise', 'Instead'], 0, '혜택 추가 → <b>Plus</b>.', '접속부사'],
  [['starts', 'start', 'starting', 'to start'], 0, '주어 The sale(단수) + 일정 현재 → <b>starts</b>.', '문법'] ] },
{ lv: 1, type: 'E-mail', title: 'To: Julia Kim / From: Tom Hall / Subject: Report', text: `<p>Hi Julia,</p><p>I finished the sales report. I've {1} it to this e-mail. {2}.</p>
<p>I couldn't find the numbers for March. {3}, I used the numbers from February. Could you {4} them when you have time?</p><p>Thanks,<br>Tom</p>`, qs: [
  [['attached', 'attach', 'attaching', 'attachment'], 0, 'I\'ve + <b>p.p.</b> (현재완료).', '문법'],
  [['Please let me know if you have any questions', 'The weather is nice today', 'I will be on vacation for a year', 'Our sales team has ten people'], 0, '첨부 후 질문 안내.', '문장 삽입'],
  [['So', 'However', 'Also', 'For example'], 0, '못 찾아서 <b>그래서</b> → So.', '접속부사'],
  [['check', 'cheque', 'chase', 'choose'], 0, '숫자를 <b>check</b>(확인하다).', '어휘'] ] },
{ lv: 1, type: 'Notice', title: 'Elevator Out of Service', text: `<p>Elevator B is out of service today because of a {1} problem. A technician is working to fix it.</p>
<p>{2}. Please use Elevator A or the stairs. {3}, visitors who need help can ask the front desk. We will {4} you when Elevator B is working again.</p>`, qs: [
  [['technical', 'technician', 'technique', 'technically'], 0, '명사 problem 앞 → <b>형용사</b>.', '문법'],
  [['It should be working again by 5 P.M.', 'Elevators were invented long ago', 'The building has a garden', 'Our office moved last year'], 0, '수리 중 → 복구 예상 시각.', '문장 삽입'],
  [['Meanwhile', 'Therefore', 'In contrast', 'For instance'], 0, '수리하는 <b>그동안</b>(Meanwhile) 이용 안내를 이어 감.', '접속부사'],
  [['inform', 'explain', 'say', 'speak'], 0, '<b>inform</b> + 사람 목적어 (알리다).', '어휘'] ] },
{ lv: 1, type: 'Letter', title: 'Dear Valued Member,', text: `<p>Your membership at Lakeside Golf Club will {1} on April 30. To continue enjoying our facilities, please renew your membership before that date.</p>
<p>{2}. {3}, members who renew early will get one free lesson with our golf {4}.</p><p>Sincerely,<br>Lakeside Golf Club</p>`, qs: [
  [['expire', 'expires', 'expiring', 'expired'], 0, 'will + <b>동사원형</b>.', '문법'],
  [['You can renew online or at the front desk', 'Golf is a popular sport', 'The club was built near a lake', 'Our restaurant serves lunch'], 0, '갱신 방법 안내.', '문장 삽입'],
  [['In addition', 'However', 'Otherwise', 'Instead'], 0, '혜택 추가 → <b>In addition</b>.', '접속부사'],
  [['instructor', 'player', 'customer', 'member'], 0, '레슨을 해 주는 사람 → <b>instructor</b>.', '어휘'] ] },
{ lv: 1, type: 'Memo', title: 'To: All Staff / Re: New Coffee Machine', text: `<p>A new coffee machine has been installed in the break room. It makes coffee, tea, and hot chocolate. Drinks are {1} for all employees.</p>
<p>Instructions are posted next to the machine. {2}. {3}, please clean up any spills right away. If the machine {4} working, call the office manager.</p>`, qs: [
  [['free', 'freedom', 'freely', 'freed'], 0, 'be + <b>형용사</b> free(무료의).', '문법'],
  [['Please read them before using the machine for the first time', 'Coffee comes from Brazil', 'The break room has six tables', 'Hot chocolate is sweet'], 0, '설명서 → 처음 사용 전 읽기.', '문장 삽입'],
  [['Also', 'However', 'As a result', 'For example'], 0, '요청 추가 → <b>Also</b>.', '접속부사'],
  [['stops', 'ends', 'closes', 'finishes'], 0, '기계가 작동을 <b>stop working</b>(멈추다).', '어휘'] ] },
]});
