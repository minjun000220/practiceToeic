/* =========================================================
 * 파트별 유형 공략 — LC (Part 1~4)
 * 각 파트: {part, sec, icon, name, info, flow[], types[{k, name, freq, what, patterns[], approach[], traps[], ex}], extra}
 *  k 는 연습 문제 풀의 유형 키와 같아야 함
 * ========================================================= */
var STRATEGY = window.STRATEGY || [];

STRATEGY.push({
  part: 1, sec: 'LC', icon: '📷', name: 'Part 1 · 사진 묘사',
  info: '6문항 (1~6번) · 사진 1장을 보고 (A)~(D) 4개 문장을 들은 뒤 가장 알맞은 묘사를 고릅니다. 문장은 시험지에 인쇄되지 않아요.',
  flow: [
    '<b>음성 전 (Directions 시간 약 1분 30초)</b>: 1~6번 사진을 미리 훑으며 사진마다 <b>주어(누가/무엇이)</b>, <b>동작·상태</b>, <b>장소·위치</b>를 머릿속으로 영어로 말해 둡니다.',
    '<b>들으면서</b>: 보기마다 O / X / △ 를 시험지 사진 옆에 표시. 문장 전체가 아니라 <b>주어 → 동사 → 목적어/위치</b> 순서로 하나라도 틀리면 X.',
    '<b>답 고르기</b>: (D)까지 다 듣고 O 하나를 고릅니다. O가 없으면 △ 중 가장 무난한 것. 바로 다음 사진으로 시선을 옮기세요.',
  ],
  types: [
    { k: '인물 1명', name: '1인 사진', freq: '★★★ (6문제 중 2~3)', what: '한 사람이 무언가를 하고 있는 사진. 정답의 80% 이상이 <b>주어 + is + -ing</b>(현재진행).',
      patterns: [
        '<b>동작</b>: is typing / is reading / is pouring / is examining / is reaching for / is leaning against / is kneeling',
        '<b>착용 상태</b>: is wearing (상태) ↔ is putting on / is trying on / is taking off (동작) — 사진에서 <u>입는 중</u>이 아니면 putting on은 오답',
        '<b>시선·자세</b>: is looking at / is facing / is seated / is standing at / is bending over',
        '<b>손 동작</b>: is holding / is carrying / is handing / is pushing a cart / is adjusting',
        '사람이 아닌 <b>배경 사물</b>을 주어로 한 문장이 정답인 경우도 있어요 (A monitor is on the desk).',
      ],
      approach: ['사진의 <b>가장 눈에 띄는 동작 1개</b>를 먼저 영어 동사로 떠올리기', '손·시선·옷차림·주변 사물 순으로 체크', '모르는 단어가 나오면 그 보기만 △, 나머지 확실한 X로 소거'],
      traps: ['사진 속 사물 단어(cup, ladder)를 넣었지만 <b>동사가 틀린</b> 보기', '<b>putting on</b> vs wearing', '사진에 없는 사물 등장', '동작 진행 여부: is opening (여는 중) vs is open (열려 있음)'],
      ex: '사진: 여자가 책상에서 노트북으로 타이핑 중<br>(A) She\'s putting on her glasses. ✗ (입는 중 아님)<br>(B) She\'s typing on a keyboard. ✔<br>(C) She\'s closing a laptop. ✗<br>(D) She\'s drinking from a cup. ✗ (컵은 있지만 마시는 중 아님)' },
    { k: '인물 2명 이상', name: '2인 이상 사진', freq: '★★ (1~2)', what: '두 명 이상이 함께 있는 사진. <b>공통 동작</b>(They are ~)과 <b>한 사람만의 동작</b>(One of the men is ~)을 구별합니다.',
      patterns: [
        '<b>공통 동작</b>: They\'re having a meeting / are shaking hands / are walking side by side / are seated around a table',
        '<b>개별 동작</b>: One of the women is pointing at a chart / A man is addressing a group',
        '<b>사람 + 사물</b>: Some people are waiting in line / Customers are browsing in a store',
        '<b>마주 보기</b>: are facing each other / are talking to each other',
      ],
      approach: ['주어가 <b>They / Some people / One of ~ / A man</b> 중 무엇인지 먼저 듣기', 'They로 시작하면 <b>모두</b>가 그 동작을 하는지 확인', '한 사람만 하는 동작이면 One of ~ 문장이 정답'],
      traps: ['한 명만 하는 동작을 They로 일반화', 'All of them / Everyone 처럼 전원을 말하는 표현', '사진에 보이지 않는 감정·의도 (They are happy with the deal) — 확인 불가는 오답'],
      ex: '사진: 회의 테이블에서 남자 1명이 일어서서 화면을 가리키고 나머지는 앉아 있음<br>(A) They\'re all standing up. ✗<br>(B) One of the men is pointing at a screen. ✔<br>(C) Some people are leaving the room. ✗<br>(D) A woman is turning off the projector. ✗' },
    { k: '사물·풍경', name: '사물·풍경 사진', freq: '★★★ (2~3)', what: '사람이 없거나 사람이 아주 작게 있는 사진. 사물의 <b>위치·배열·상태</b>를 묘사합니다.',
      patterns: [
        '<b>상태 수동태</b>: has been + p.p. / is + p.p. → Some chairs <b>have been stacked</b>. / The shelves <b>are stocked</b> with goods.',
        '<b>위치</b>: is placed on / is hanging on the wall / is leaning against / is mounted / is propped against',
        '<b>배열</b>: are arranged in a row / are lined up / are displayed / are piled up',
        '<b>There is / are</b> + 명사 + 위치: There are some boats docked at a pier.',
        '<b>풍경</b>: A path leads to ~ / Trees line the street / A bridge spans the river / overlooks the water',
      ],
      approach: ['사진의 <b>주요 사물 2~3개와 위치 관계</b>(on, next to, in front of, above)를 떠올리기', '사람이 없는 사진에서 <b>is being + p.p.</b>(누가 지금 ~하는 중)는 거의 항상 오답', '숫자·복수·단수가 사진과 맞는지 확인'],
      traps: ['<b>is being painted / is being cleaned</b> (사람이 없는데 진행 중 동작)', '위치 전치사 바꾸기: on ↔ under, next to ↔ across from', '비슷한 발음: walk/work, lamp/ramp, copy/coffee'],
      ex: '사진: 빈 회의실, 의자들이 테이블 주위에 놓여 있음<br>(A) Some chairs are being moved. ✗ (사람 없음)<br>(B) Chairs have been arranged around a table. ✔<br>(C) A man is sitting at a table. ✗<br>(D) Some documents are being distributed. ✗' },
  ],
  extra: `<h4>📌 Part 1 핵심 동사 표현</h4>
<table><tr><th>상황</th><th>표현</th></tr>
<tr><td>사무실</td><td>is typing / is making a photocopy / is filing documents / is talking on the phone / is looking at a monitor</td></tr>
<tr><td>식당·카페</td><td>is pouring coffee / is wiping a table / is taking an order / is serving food / are dining outdoors</td></tr>
<tr><td>공사·작업</td><td>is climbing a ladder / is operating a machine / is repairing / is wearing a hard hat / is carrying a box</td></tr>
<tr><td>상점</td><td>is browsing / is paying for / is stocking shelves / Items are on display / is weighing</td></tr>
<tr><td>교통·야외</td><td>is boarding a bus / Vehicles are parked / is crossing the street / are docked at a pier / is riding a bicycle</td></tr></table>
<div class="tip">💡 <b>상태 vs 동작</b>: has been placed / is placed / is lying = 이미 놓여 있음(사진 OK) · is being placed = 지금 누가 놓는 중(사람 없으면 X)</div>`,
});

STRATEGY.push({
  part: 2, sec: 'LC', icon: '💬', name: 'Part 2 · 질의응답',
  info: '25문항 (7~31번) · 질문(또는 말) 1개와 응답 3개를 듣고 가장 자연스러운 응답을 고릅니다. 시험지에는 아무것도 인쇄되지 않아요.',
  flow: [
    '<b>첫 2~3단어에 집중</b>: 의문사(Who/When/Where…) 또는 조동사(Do/Can/Have…)가 유형을 결정합니다. 첫 단어를 놓치면 그 문제는 거의 운입니다.',
    '<b>보기마다 즉시 O/X</b>: (A) 듣고 판단, (B) 듣고 판단, (C) 듣고 판단. 끝까지 기억하려 하지 말고 그때그때 지워요.',
    '<b>함정 보기부터 제거</b>: 질문 단어 반복·유사 발음·의문사에 Yes/No → 바로 X.',
    '<b>간접 응답 수용</b>: "모르겠다 / 아직 안 정해졌다 / ~에게 물어보라"는 거의 모든 질문에 정답이 될 수 있어요.',
  ],
  types: [
    { k: 'Who 의문문', name: 'Who 의문문', freq: '★★ (1~2)', what: '사람·부서·회사를 묻습니다. Who\'s / Whose 포함.',
      patterns: ['정답 1순위: <b>사람 이름</b>(Mr. Kim) · <b>직책</b>(The sales manager) · <b>부서</b>(Someone from accounting) · <b>회사</b>(A local firm)', '<b>I / Me / You</b>로 답하기: "I will." "That would be me."', '간접: "I think it\'s Paul." / "Check the schedule." / "It hasn\'t been decided yet."', '빈출 문형: Who\'s in charge of ~ / Who should I contact ~ / Who\'s going to ~ / Whose turn is it ~'],
      approach: ['Who를 들으면 <b>사람·조직 명사</b>를 기다리기', '사람이 나와도 질문의 일과 맞는지 확인 (다른 일의 담당자 X)'],
      traps: ['장소·시간으로 답하는 보기', 'Yes/No 응답', '질문 단어(report, meeting) 반복', 'Who\'s ↔ Whose 혼동'],
      ex: 'Q. Who\'s leading the training session tomorrow?<br>(A) In the main conference room. ✗<br>(B) Someone from human resources. ✔<br>(C) It was very informative. ✗' },
    { k: 'When 의문문', name: 'When 의문문 (What time 포함)', freq: '★★ (1~2)', what: '시점을 묻습니다. 미래(will)/과거(did) 시제 구분이 핵심.',
      patterns: ['정답: at 3 / by Friday / next week / <b>not until</b> ~ / <b>as soon as</b> ~ / right after lunch / sometime next month', '과거(When did ~) → yesterday, last month, two days ago, <b>when</b> I was in Tokyo', '미래(When will ~) → tomorrow, in an hour, not until next month', '간접: "The schedule hasn\'t been posted." / "Ask Ms. Lee." / "It depends on the weather."'],
      approach: ['<b>시제</b>를 꼭 확인 (did ↔ will)', 'When / Where 첫 소리 혼동 주의'],
      traps: ['시제가 맞지 않는 시점', 'How long(기간) 답: for two hours', 'Where 답(장소)'],
      ex: 'Q. When will the new printer be installed?<br>(A) On the third floor. ✗<br>(B) Not until Thursday. ✔<br>(C) Yes, it prints in color. ✗' },
    { k: 'Where 의문문', name: 'Where 의문문', freq: '★★ (1~2)', what: '장소·위치·출처를 묻습니다.',
      patterns: ['정답: 전치사 + 장소 (In the cabinet / Next to the elevator / At the front desk / On the shelf)', '<b>사람·출처형</b>: "Where can I get ~?" → "Ask the receptionist." / "From the supplier\'s website." / "Mary has one."', '간접: "I\'ll show you." / "It\'s been moved." / "Didn\'t you get the map?"'],
      approach: ['장소 전치사(in, at, on, next to, across from)를 기다리기', '사람·웹사이트 등 <b>출처형 답</b>도 열어두기'],
      traps: ['When 답(시점)', '질문 단어 반복', '유사 발음 (copy/coffee)'],
      ex: 'Q. Where should I put these boxes?<br>(A) Next to the copy machine. ✔<br>(B) About twenty of them. ✗<br>(C) Yes, they\'re heavy. ✗' },
    { k: 'Why 의문문', name: 'Why 의문문', freq: '★★ (1~2)', what: '이유를 묻습니다. <b>Why don\'t you ~?</b>는 제안이라 다른 유형!',
      patterns: ['<b>Because (of)</b> ~ (생략 많음) / <b>To + 동사</b>(목적) / <b>Due to</b> ~ / <b>For</b> ~ / 상황 설명', '"Why is the store closed?" → "It\'s being renovated."', '간접: "I have no idea." / "Didn\'t you read the memo?" / "You should ask the manager."'],
      approach: ['이유가 되는 <b>사건·상황</b>을 말하는 보기 찾기', 'Because가 없어도 원인이 되는 문장이면 정답'],
      traps: ['Because로 시작하지만 엉뚱한 이유', '그럴듯한 다음 행동("I\'ll take the stairs") — 이유가 아님'],
      ex: 'Q. Why was the meeting postponed?<br>(A) The director is sick today. ✔<br>(B) In Meeting Room B. ✗<br>(C) It\'s at two o\'clock. ✗' },
    { k: 'What 의문문', name: 'What 의문문', freq: '★★ (1~2)', what: 'What 뒤 명사·동사가 질문의 핵심 (What kind / What do you think / What\'s the problem).',
      patterns: ['<b>What kind/type of</b> → 종류 / <b>What do you think of</b> → 의견 / <b>What\'s wrong</b> → 문제 상황', '<b>What should I</b> ~ → 해야 할 일 / <b>What\'s</b> + 명사 → 그 명사의 정보', 'What 뒤 단어를 못 들으면 정답을 고를 수 없어요'],
      approach: ['What 뒤 <b>2~3단어</b>까지 반드시 듣기', '질문의 명사와 대응하는 정보를 주는 보기 선택'],
      traps: ['What 뒤를 놓쳐 아무 정보나 고르기', '질문 단어 반복'],
      ex: 'Q. What did you think of the new logo?<br>(A) It looks more modern. ✔<br>(B) The design team. ✗<br>(C) I think so, too. ✗' },
    { k: 'Which 의문문', name: 'Which 의문문', freq: '★ (1)', what: '정해진 범위에서 하나를 고르게 하는 질문.',
      patterns: ['정답 1순위: <b>The one</b> ~ ("The one on the left", "The blue one", "The one we used last time")', '"<b>Either</b> is fine." / "<b>Neither</b>." / "Whichever is cheaper."', '간접: "I haven\'t decided." / "What do you recommend?"'],
      approach: ['Which 뒤의 <b>명사</b>(hotel/room/route)를 확인', '<b>the one</b>이 들리면 유력한 정답'],
      traps: ['Which 뒤 명사와 다른 정보', '다의어 함정 (book: 책/예약)'],
      ex: 'Q. Which hotel did you book for the conference?<br>(A) The one near the convention center. ✔<br>(B) For three nights. ✗<br>(C) I read that book. ✗' },
    { k: 'How 의문문 (방법·의견)', name: 'How 의문문 (방법·수단·상태·의견)', freq: '★★ (1~2)', what: 'How do/can I ~ (방법), How did ~ go / How was ~ (상태·의견), How are you getting ~ (수단).',
      patterns: ['방법: "Just fill out the form." / "<b>By</b> e-mail." / "Use the side entrance."', '의견·상태: "It went well." / "Better than expected." / "Very informative."', '수단: "By train." / "I\'ll drive." / "Ms. Kim is giving me a ride."', '<b>How about</b> ~ 는 제안 → 제안·권유 유형'],
      approach: ['How 뒤 동사가 do/can(방법)인지 was/did ~ go(의견)인지 구분'],
      traps: ['수량·기간으로 답하는 보기', 'Yes/No 응답', '질문 단어 반복'],
      ex: 'Q. How did the product launch go?<br>(A) It went better than expected. ✔<br>(B) Lunch is at noon. ✗ (launch/lunch)<br>(C) By next Monday. ✗' },
    { k: 'How + 수량·기간·빈도', name: 'How many / much / long / often / soon / far', freq: '★★ (1~2)', what: 'How 바로 뒤 형용사·부사가 묻는 대상을 결정합니다.',
      patterns: ['<b>How many</b> → 개수 / <b>How much</b> → 가격·양 / <b>How long</b> → 기간·길이 / <b>How often</b> → 빈도(once a week)', '<b>How soon</b> → 시점(in ten minutes) / <b>How far</b> → 거리(two blocks away) / <b>How late</b> → 마감 시각', '간접: "It depends on the size." / "Let me check the price list."'],
      approach: ['How 뒤 <b>한 단어</b>를 절대 놓치지 않기', '숫자가 있어도 <b>단위</b>가 맞는지 확인'],
      traps: ['How long 질문에 빈도·시점 답', 'How many 질문에 가격 답'],
      ex: 'Q. How often do you check the equipment?<br>(A) Once a week. ✔<br>(B) For about an hour. ✗<br>(C) In the storage room. ✗' },
    { k: '일반 의문문', name: '일반 의문문 (Do / Be / Have / Can…)', freq: '★★★ (2~3)', what: '조동사·be동사로 시작하는 Yes/No 질문. <b>Yes/No 생략형</b> 정답이 많아요.',
      patterns: ['Yes/No + 부연: "Yes, I sent it this morning."', '<b>생략형</b>: "It\'s on your desk." / "I\'ll do it after lunch."', '간접: "I haven\'t checked yet." / "Let me ask Tom."', 'Is there ~ (존재) / Have you ~ (경험·완료) / Are you going to ~ (계획)'],
      approach: ['Yes 뒤의 내용이 질문과 맞는지 반드시 확인', '질문의 주어·시제를 기억'],
      traps: ['Yes로 시작하지만 뒷말이 엉뚱함', '질문 단어 반복·유사 발음', '시제 불일치'],
      ex: 'Q. Have you finished the budget report?<br>(A) I\'ll submit it this afternoon. ✔<br>(B) Yes, the budget is limited. ✗<br>(C) A financial report. ✗' },
    { k: '부정 의문문', name: '부정 의문문 (Isn\'t / Didn\'t / Haven\'t…)', freq: '★★ (1~2)', what: '부정어를 <b>빼고</b> 일반 의문문처럼 풀어요. 사실이면 Yes, 아니면 No.',
      patterns: ['Aren\'t you going to the seminar? = Are you going to the seminar?', '확인·놀람의 뉘앙스: "Didn\'t you get my e-mail?" → "No, I\'ll check again."', '<b>Actually</b> ~ / I thought ~ 로 정정하는 답'],
      approach: ['not을 빼고 의미 판단', '한국어식 "네, 안 가요" 금지 — Yes는 긍정 내용과만'],
      traps: ['Yes + 부정 내용 / No + 긍정 내용 같은 모순', '질문 단어 반복'],
      ex: 'Q. Didn\'t Ms. Park approve the travel request?<br>(A) Yes, she signed it yesterday. ✔<br>(B) A request for a refund. ✗<br>(C) The trip was long. ✗' },
    { k: '부가 의문문', name: '부가 의문문 (~, isn\'t it? / ~, right?)', freq: '★★ (1~2)', what: '평서문 뒤에 확인 꼬리가 붙은 질문. 앞 문장 내용이 맞는지에 답해요.',
      patterns: ['"The store opens at 9, doesn\'t it?" → "Yes, every day." / "<b>Actually</b>, it opens at 10 now."', '~, right? / ~, correct? / ~, don\'t you? / ~, haven\'t you?', '간접: "Let me double-check." / "That\'s what I heard."'],
      approach: ['꼬리는 무시하고 <b>앞 평서문 내용의 진위</b>로 판단'],
      traps: ['Yes/No 뒤 모순 내용', '반복 단어'],
      ex: 'Q. You\'ve met the new director, haven\'t you?<br>(A) Yes, at the orientation. ✔<br>(B) The meeting is in Room 4. ✗<br>(C) She directed a movie. ✗' },
    { k: '간접 의문문', name: '간접 의문문 (Do you know where ~?)', freq: '★ (0~1)', what: 'Do you know / Can you tell me 뒤의 <b>의문사</b>가 실제 질문. 의문사 의문문처럼 풀어요.',
      patterns: ['"Do you know <b>when</b> the bus leaves?" → "In ten minutes." (Yes 생략)', '"Can you tell me <b>where</b> the lobby is?" → "It\'s down the hall."', 'Yes로 시작해도 뒤에 정답 정보가 있으면 정답: "Yes, it\'s at 3."'],
      approach: ['know/tell me 뒤 의문사를 붙잡기'],
      traps: ['의문사와 다른 정보', 'Yes만 있고 정보 없는 보기'],
      ex: 'Q. Do you know where the extra paper is kept?<br>(A) In the supply closet. ✔<br>(B) Yes, I kept it. ✗<br>(C) About 500 sheets. ✗' },
    { k: '선택 의문문', name: '선택 의문문 (A or B?)', freq: '★★ (1~2)', what: '둘 중 하나, 둘 다, 둘 다 아님, 제3의 선택이 정답. <b>Yes/No는 무조건 오답</b>.',
      patterns: ['한쪽 선택: "The window seat, please." / "I prefer the morning."', '"<b>Either</b> is fine." / "Whichever is cheaper." / "Both, actually."', '제3안: "<b>Neither</b>. Let\'s take a taxi."', '문장 선택: Should we eat now or after the meeting? → "I\'m not hungry yet."'],
      approach: ['A와 B를 모두 기억', 'A나 B를 <b>바꿔 말한</b> 답도 정답 (the first one, the earlier one)'],
      traps: ['Yes / No로 시작하는 보기', 'A·B 단어를 쓰지만 의미가 엇나간 보기'],
      ex: 'Q. Would you like to meet on Monday or Tuesday?<br>(A) Yes, I\'d like to. ✗<br>(B) Tuesday works better for me. ✔<br>(C) We met last week. ✗' },
    { k: '요청·부탁', name: '요청 · 부탁 (Could you / Would you mind)', freq: '★★ (1~2)', what: '상대에게 무언가를 해 달라고 하는 말.',
      patterns: ['<b>수락</b>: Sure / Of course / No problem / I\'d be happy to / I\'ll do it right away', '<b>거절 + 이유</b>: "Sorry, I\'m on my way to a meeting."', '<b>Would you mind ~ing?</b> → 수락은 <b>Not at all / Of course not / No, go ahead</b>', '조건부: "Only if it\'s quick." / "After I finish this."'],
      approach: ['수락/거절 표현 + 그 뒤 내용이 요청과 맞는지'],
      traps: ['Would you mind ~? 에 Yes(=꺼린다)', '질문 단어 반복'],
      ex: 'Q. Could you help me move these chairs?<br>(A) Sure, where do you want them? ✔<br>(B) They\'re very comfortable. ✗<br>(C) I moved last year. ✗' },
    { k: '제안·권유', name: '제안 · 권유 (Why don\'t we / How about / Would you like)', freq: '★★ (1~2)', what: '함께 하자거나 무언가를 권하는 말.',
      patterns: ['<b>수락</b>: That\'s a good idea / Sounds great / I\'d love to / Sure, let\'s do that', '<b>거절</b>: "Thanks, but I already ate." / "I\'d rather not." / "Maybe next time."', 'Would you like some ~? → "Yes, please." / "No, thanks, I\'m fine."', 'Why don\'t you ~? = ~하는 게 어때? (이유를 묻는 게 아님!)'],
      approach: ['제안임을 알아채면 수락/거절 표현 찾기'],
      traps: ['Why don\'t ~를 이유 질문으로 오해하고 Because 고르기', '반복 단어'],
      ex: 'Q. Why don\'t we order lunch from the new café?<br>(A) Because it\'s new. ✗<br>(B) Good idea, I\'ll get the menu. ✔<br>(C) I ordered a laptop. ✗' },
    { k: '평서문', name: '평서문 (진술 · 감탄)', freq: '★★★ (3~4, 고난도)', what: '질문이 아닌 말(문제 상황·정보·의견·계획)에 대한 자연스러운 반응. 정답 패턴이 가장 다양해요.',
      patterns: ['<b>문제 → 해결책</b>: "The copier is jammed." → "I\'ll call maintenance."', '<b>정보 → 되묻기</b>: "The flight is delayed." → "By how much?"', '<b>의견 → 동의·반대</b>: "This report is well written." → "Jane did a great job."', '<b>계획 → 확인·조언</b>: "I\'m leaving early today." → "Don\'t forget to lock up."'],
      approach: ['화자의 <b>상황·감정</b>을 파악하고 "나라면 뭐라고 할까?" 떠올리기', '되묻는 질문형 응답(Really? / When?)이 정답인 경우가 많음'],
      traps: ['같은 단어 반복으로 그럴듯해 보이는 보기', '시제·주어가 엇나간 보기'],
      ex: 'Q. I can\'t find the sales figures for May.<br>(A) Sales increased in May. ✗<br>(B) Did you check the shared drive? ✔<br>(C) Yes, I found it. ✗' },
  ],
  extra: `<h4>📌 Part 2 오답 패턴 총정리</h4>
<table><tr><th>함정</th><th>예</th></tr>
<tr><td>같은 단어 반복</td><td>Q. ...the <b>report</b>? → A. The <b>report</b> was long. (대부분 오답)</td></tr>
<tr><td>유사 발음</td><td>lunch/launch, copy/coffee, walk/work, contact/contract, fair/fare, light/right</td></tr>
<tr><td>다의어</td><td>book(책/예약하다), order(주문/순서), park(공원/주차), left(떠났다/왼쪽), check(확인/수표)</td></tr>
<tr><td>연상 단어</td><td>Q. 항공권 → A. 공항·짐 이야기 (관련은 있지만 대답이 아님)</td></tr>
<tr><td>의문사 + Yes/No</td><td>Where ~? → Yes, ... (무조건 오답)</td></tr>
<tr><td>시제·주어 불일치</td><td>Did you ~? → I will ~ (내용이 맞으면 가능하지만 대부분 함정)</td></tr></table>
<div class="tip">💡 만능 간접 응답: I'm not sure / I haven't decided yet / Let me check / Ask ~ / It hasn't been announced / Didn't you get the e-mail? — 거의 모든 유형에서 정답이 될 수 있어요.</div>`,
});

const LC34_TYPES = (part) => [
  { k: 'topic', name: '주제 · 목적', freq: '★★★ (세트당 첫 문제)', what: part === 3 ? '대화의 주제, 전화한 목적, 문제점을 묻습니다. "What are the speakers mainly discussing?" "Why is the woman calling?" "What problem does the man mention?"' : '담화의 주제·목적을 묻습니다. "What is the purpose of the announcement?" "What is being advertised?" "What is the message mainly about?"',
    patterns: ['<b>첫 1~2문장</b>에 답이 있는 경우가 대부분', part === 3 ? '"I\'m calling about ~ / I wanted to talk about ~ / There\'s a problem with ~"' : '"I\'m calling to ~ / This is a reminder that ~ / Attention, shoppers ~ / Today we\'re going to talk about ~"', '정답은 지문 표현의 <b>일반화·바꿔 말하기</b> (laptop won\'t turn on → A device is malfunctioning)'],
    approach: ['음성 시작 직후 집중 — 첫 문장을 놓치면 주제 문제가 어려워져요', '세부 단어 하나가 아니라 <b>전체를 포괄</b>하는 보기 선택'],
    traps: ['대화 중간에 잠깐 나온 세부 내용', '첫 문장 단어를 그대로 쓴 지엽적 보기'] },
  { k: 'problem', name: '문제점 · 걱정거리', freq: '★★★', what: '"What problem does the man mention?" "What is the woman concerned about?" "What is the issue with ~?"',
    patterns: ['신호어 뒤에 정답: <b>Unfortunately / I\'m afraid / The problem is / I\'m worried that / But / Actually</b>', '문제 유형: 지연(delayed, behind schedule) · 고장(not working, broken) · 부족(out of stock, short-staffed) · 실수(wrong, mistake) · 비용(over budget, too expensive)', '정답은 바꿔 말하기: "the printer keeps jamming" → <b>A machine is malfunctioning</b>'],
    approach: ['부정 신호어가 들리면 바로 뒤 문장 집중', '<b>누구의</b> 걱정인지 확인 (질문의 man/woman)'],
    traps: ['상대방이 말한 다른 문제', '이미 해결된 문제'] },
  { k: 'reason', name: '이유 (Why)', freq: '★★', what: '"Why is the woman unable to ~?" "Why does the man apologize?" "Why was the event moved?"',
    patterns: ['<b>because / since / due to / so / that\'s why</b> 주변', '이유가 직접 나오지 않고 상황으로 드러나는 경우: "My car broke down." → 늦은 이유', '사과 이유: "Sorry, but ~ / I apologize for ~"'],
    approach: ['질문의 <b>동사</b>(apologize, unable, moved)가 들리는 순간 그 앞뒤 문장'],
    traps: ['다른 사람·다른 일에 대한 이유', '들린 단어를 그대로 쓴 보기'] },
  { k: 'who', name: '화자·청자 · 장소 · 직업', freq: '★★★', what: part === 3 ? '"Who most likely is the man?" "Where does the conversation take place?" "Where do the speakers work?"' : '"Who is the speaker?" "Who most likely are the listeners?" "Where is the announcement being made?"',
    patterns: ['직접 언급보다 <b>관련 단어</b>로 추론: prescription, appointment → 병원 / boarding, gate → 공항 / check-in, room key → 호텔', '"Welcome to ~" "Thank you for calling ~" "As your tour guide ~" → 장소·직업이 바로 드러남', '"our clients / your order / my patients" 같은 소유격이 결정적 단서'],
    approach: ['처음 2~3문장의 <b>직업·장소 단서 단어</b>를 모으기', 'most likely = 추론 → 단서 2개 이상이 가리키는 보기'],
    traps: ['대화에 등장하는 <b>제3자</b>의 직업', '언급된 다른 장소 (다음에 갈 곳)'] },
  { k: 'detail', name: '세부 사항', freq: '★★★ (가장 많음)', what: '시간·장소·이유·수량·문제·걱정거리 등 구체 정보를 묻습니다. "What does the woman say about ~?" "Why ~?" "When will ~?"',
    patterns: ['질문 순서 = 정답 단서 순서 (보통 두 번째 문제가 중간부)', '<b>질문 속 고유명사·키워드</b>가 나오는 문장 바로 앞뒤에 정답', '정답은 <b>패러프레이즈</b>: cheaper → less expensive, a week → seven days, broken → not working', 'concern / worry → "I\'m worried that ~ / The only problem is ~"'],
    approach: ['음성 전 질문을 읽고 <b>키워드에 밑줄</b> (누가? 무엇을?)', '질문의 주어(man/woman)를 확인 — 그 사람이 말할 때 답이 나와요'],
    traps: ['다른 화자가 말한 정보', '들린 단어 그대로인 보기 (오답일 확률 높음)', '시간·숫자 바꿔치기'] },
  { k: 'request', name: '제안 · 요청 · 권유', freq: '★★★', what: '"What does the woman suggest?" "What does the man ask the woman to do?" "What does the speaker offer to do?" "What are listeners encouraged to do?"',
    patterns: ['<b>제안</b>: Why don\'t you ~ / You should ~ / How about ~ / I suggest ~ / It might be a good idea to ~', '<b>요청</b>: Could you ~ / Can you ~ / Please ~ / I\'d like you to ~ / Would you mind ~', '<b>제공</b>: Let me ~ / I can ~ / I\'ll ~ for you / Would you like me to ~', 'Part 4: "Please make sure to ~ / Be sure to ~ / Listeners are encouraged to ~"'],
    approach: ['질문의 <b>주체</b>(누가 누구에게)를 정확히 확인', '대화 <b>후반부</b>의 요청·제안 표현을 노리기'],
    traps: ['상대방이 제안한 내용 (화자 바꿔치기)', '제안했다가 거절된 내용'] },
  { k: 'next', name: '다음에 할 일 · 앞으로 일어날 일', freq: '★★★ (세트당 마지막 문제)', what: '"What will the man most likely do next?" "What will happen next week?" "What does the woman say she will do?"',
    patterns: ['<b>마지막 1~2문장</b>에 정답: I\'ll ~ / Let me ~ / I\'m going to ~ / I\'d better ~', 'Part 4: "After the break, we\'ll ~ / Next, I\'ll introduce ~ / Stay tuned for ~"', '미래 시점 표현: tomorrow, next week, after lunch, by the end of the day'],
    approach: ['마지막 문장까지 집중 — 음성이 끝나기 직전에 답이 나와요', '<b>will / going to / let me</b>가 들어간 문장 찾기'],
    traps: ['이미 한 일 (과거)', '상대방이 할 일', '고려했지만 하지 않기로 한 일'] },
  { k: 'intent', name: '화자 의도 파악', freq: '★★ (파트당 2~3)', what: '"What does the woman mean when she says, \'___\'?" "Why does the speaker say, \'___\'?" — 인용 문장의 <b>문맥상 의미</b>를 묻는 고난도 유형.',
    patterns: ['인용문은 대부분 <b>짧고 일상적인 말</b>: "That\'s not a bad idea." "I have a meeting at two." "You\'ve got to be kidding."', '같은 문장이라도 문맥에 따라 의미가 달라요: "I\'ve been there before" = 길 안내를 할 수 있다 / 추천하지 않는다 등', '정답은 인용문 <b>바로 앞 말에 대한 반응</b>인 경우가 대부분 (수락·거절·놀람·안심·정정)'],
    approach: ['음성 전에 인용 문장을 읽고 <b>그 문장이 나올 위치</b>를 기다리기', '인용문의 <b>앞 문장</b>을 반드시 듣고, 그 말에 대한 반응으로 해석'],
    traps: ['인용문의 <b>문자 그대로</b> 의미를 쓴 보기', '인용문 단어를 반복한 보기'] },
  { k: 'graphic', name: '시각 자료 연계', freq: '★★ (파트당 2~3)', what: '"Look at the graphic. Which ~?" — 표·일정표·지도·평면도·그래프·쿠폰을 보며 대화와 연결합니다.',
    patterns: ['보기에 있는 정보 말고 <b>시각 자료의 다른 열</b>(가격·시간·층·이름)이 음성에 나와요: 보기 = 방 번호 → 음성은 "the cheapest one" "the one next to the stairs"', '<b>지도·평면도</b>: next to, across from, between, at the end of 같은 위치 표현', '<b>그래프</b>: the highest / lowest / increased the most / dropped', '<b>일정표</b>: canceled, moved, switched → 바뀐 항목 찾기'],
    approach: ['음성 전에 시각 자료에서 <b>보기와 대응하는 다른 정보</b>를 미리 확인 (보기가 이름이면 시간·가격 열을 보기)', '들은 정보로 표를 찾아 → 같은 행의 보기 값을 선택'],
    traps: ['보기 단어가 음성에 그대로 나오면 오히려 함정일 수 있음', '바뀌기 전 정보 (원래 계획)'] },
];

STRATEGY.push({
  part: 3, sec: 'LC', icon: '👥', name: 'Part 3 · 대화',
  info: '39문항 (32~70번) · 2~3인 대화 13세트 × 3문항. 문제와 보기는 시험지에 인쇄되어 있어요. 일부 세트는 화자 의도·시각 자료 문제 포함.',
  flow: [
    '<b>선독(先讀)</b>: 음성이 나오기 전에 다음 세트의 <b>질문 3개</b>를 읽습니다. 보기까지 읽을 시간이 없으면 질문 키워드만이라도!',
    '<b>들으면서 바로 마킹</b>: 문제 순서 = 대화 순서. 1번 답 → 2번 답 → 3번 답이 차례로 나와요. 답이 들리면 즉시 표시.',
    '<b>질문 읽어주는 시간(약 8초 × 3)</b> 동안 다음 세트 질문을 미리 읽기 — 이게 Part 3·4의 핵심 리듬이에요.',
    '<b>놓친 문제는 과감히 찍고</b> 다음 세트로. 한 문제를 붙잡으면 다음 세트 3문제를 다 놓칩니다.',
  ],
  types: LC34_TYPES(3),
  extra: `<h4>📌 대화 전개 흐름 (대부분 이 순서)</h4>
<ol><li>인사·문제 제기 / 용건 — <b>주제·목적·장소·직업</b> 문제</li><li>세부 설명·문제점·이유 — <b>세부 사항</b> 문제</li><li>해결책·제안 — <b>제안·요청</b> 문제</li><li>다음 행동 — <b>다음 할 일</b> 문제</li></ol>
<h4>📌 3인 대화</h4><p>"M1 / M2 / W" 처럼 같은 성별이 2명이면 <b>이름 호명</b>(Thanks, Ken)을 놓치지 마세요. 질문에 이름이 나오면 그 이름이 불리는 부분에 집중.</p>
<h4>📌 빈출 장소 단서</h4>
<table><tr><td>식당</td><td>reservation, table for two, menu, chef, server</td></tr><tr><td>병원</td><td>appointment, patient, prescription, clinic, check-up</td></tr>
<tr><td>부동산</td><td>lease, tenant, rent, property, apartment, landlord</td></tr><tr><td>공항·여행</td><td>boarding pass, gate, luggage, itinerary, delayed</td></tr>
<tr><td>매장</td><td>receipt, refund, exchange, in stock, discount, cashier</td></tr><tr><td>사무실</td><td>deadline, client, report, supervisor, conference call</td></tr></table>`,
});

STRATEGY.push({
  part: 4, sec: 'LC', icon: '📢', name: 'Part 4 · 담화',
  info: '30문항 (71~100번) · 1인 담화 10세트 × 3문항. 전화 메시지·안내 방송·광고·뉴스·회의·연설·견학 안내 등. 화자 의도·시각 자료 문제 포함.',
  flow: [
    '<b>선독</b>: Part 3와 같이 질문 3개를 먼저 읽고 담화 종류를 예상합니다 (질문에 listeners/caller/tour가 보이면 종류가 보여요).',
    '<b>담화 종류별 흐름</b>을 알면 어디서 답이 나올지 예측 가능 (아래 표 참고).',
    '한 사람이 길게 말하므로 <b>문장 앞부분 키워드</b>를 들으며 3문제 순서대로 마킹.',
    'Part 4는 마지막 파트라 지치기 쉬워요. 리듬(질문 읽는 시간에 다음 세트 선독)을 끝까지 유지!',
  ],
  types: LC34_TYPES(4),
  extra: `<h4>📌 담화 종류별 흐름</h4>
<table><tr><th>종류</th><th>흐름 (답이 나오는 순서)</th></tr>
<tr><td>전화 메시지</td><td>자기소개(Hi, this is ~ from ~) → 전화 목적(I'm calling about ~) → 세부·문제 → 요청(Please call me back at ~)</td></tr>
<tr><td>안내 방송</td><td>주의 환기(Attention, passengers) → 공지 내용(지연·변경·할인) → 지시사항(Please proceed to ~)</td></tr>
<tr><td>광고</td><td>질문으로 관심 끌기(Are you tired of ~?) → 상품·장점 → 할인·기간 → 연락·방문 방법</td></tr>
<tr><td>뉴스·라디오</td><td>프로그램·진행자 소개 → 뉴스 주제 → 세부·인터뷰 → 다음 순서(Stay tuned for ~)</td></tr>
<tr><td>회의·사내 공지</td><td>안건 소개 → 변경 사항·이유 → 직원 요청사항 → 다음 단계</td></tr>
<tr><td>연설·시상·소개</td><td>행사 소개 → 인물 소개·업적 → 수상·환영 → 다음 순서</td></tr>
<tr><td>견학·관광 안내</td><td>환영·가이드 소개 → 일정·순서 → 주의사항(사진 금지·안전) → 시작</td></tr></table>
<div class="tip">💡 Part 4 질문의 <b>listeners</b>는 "듣는 사람", <b>speaker</b>는 "말하는 사람". 누구에 대한 질문인지 확인하세요.</div>`,
});
