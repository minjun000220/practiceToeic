/* =========================================================
 * 유형 공략 보강 (1) — LC Part 1~4
 * STRAT_X[part][k] = { c: 개념 설명, ko: 예시 해석 · 단계별 풀이 }
 * ========================================================= */
{
const X = (window.STRAT_X = window.STRAT_X || {});
X[1] = {
  '인물 1명': {
    c: '1인 사진은 <b>"그 사람이 지금 무엇을 하고 있나?"</b> 한 가지만 묻는 유형입니다. 정답 문장은 대부분 <b>주어 + is + 동사-ing + 목적어</b> 구조이고, 오답은 ① 사진 속 사물 이름은 맞는데 동사가 틀리거나 ② 동작 단계가 틀리거나(putting on ↔ wearing) ③ 사진에 없는 사물을 말합니다. 그래서 <b>명사보다 동사를 듣는 훈련</b>이 핵심이에요. 사진을 보는 즉시 "손이 무엇을 하는가 → 시선은 어디인가 → 자세는 어떤가" 순으로 동사 3개를 영어로 떠올려 두세요.',
    ko: '<b>해석</b><br>(A) 그녀는 안경을 쓰는 중이다. — 이미 쓰고 있는 <b>상태</b>라면 wearing, putting on은 <b>쓰는 동작</b>이라 오답<br>(B) 그녀는 키보드로 타이핑하고 있다. ✔<br>(C) 그녀는 노트북을 닫고 있다. — 노트북은 사진에 있지만 동작이 틀림<br>(D) 그녀는 컵으로 마시고 있다. — 컵은 있지만 마시는 중이 아님<br><b>풀이 순서</b>: 사진에서 손 동작(typing) 확인 → 각 보기의 <b>동사만</b> 비교 → 사물 단어(laptop, cup)에 끌리지 않기.' },
  '인물 2명 이상': {
    c: '여러 명이 있는 사진은 <b>주어의 범위</b>가 승부처입니다. They / The people / All of them은 <b>전원이 같은 동작</b>을 할 때만, One of the ~ / A man은 <b>한 명만</b>의 동작을 묘사할 때 정답이 됩니다. 사진에서 공통 동작과 눈에 띄는 개인 동작을 각각 하나씩 정해 두면 빠르게 O/X를 판단할 수 있어요. 또한 사진으로 확인할 수 없는 감정·의도(are pleased, are discussing a contract)는 오답일 가능성이 큽니다.',
    ko: '<b>해석</b><br>(A) 그들은 모두 서 있다. — 한 명만 서 있으므로 <b>all</b>이 틀림<br>(B) 남자 중 한 명이 화면을 가리키고 있다. ✔<br>(C) 몇몇 사람이 방을 나가고 있다. — 사진에 없는 동작<br>(D) 한 여자가 프로젝터를 끄고 있다. — 사진에 없는 동작<br><b>풀이 순서</b>: 주어(They/One of/A woman) 먼저 듣기 → 그 주어가 정말 그 동작을 하는지 사진과 대조.' },
  '사물·풍경': {
    c: '사람이 없는 사진은 <b>사물이 어디에 어떤 상태로 놓여 있는가</b>를 묻습니다. 정답 동사는 <b>상태를 나타내는 형태</b> — is/are + p.p.(The shelves are stocked), has/have been + p.p.(Chairs have been stacked), 또는 There is/are ~입니다. 반대로 <b>is being + p.p.</b>는 "누군가 지금 ~하는 중"이라는 뜻이라 사람이 없는 사진에서는 거의 오답이에요(단, 진열·전시 상태를 뜻하는 is being displayed는 예외적으로 정답 가능). 위치 전치사(on, under, next to, against)도 꼭 대조하세요.',
    ko: '<b>해석</b><br>(A) 의자 몇 개가 옮겨지고 있다. — 옮기는 사람이 없음 → <b>is being p.p. 함정</b><br>(B) 의자들이 테이블 주위에 배치되어 있다. ✔ (have been arranged = 배치된 상태)<br>(C) 한 남자가 테이블에 앉아 있다. — 사람 없음<br>(D) 서류가 배포되고 있다. — 사람 없음 + 진행 동작<br><b>풀이 순서</b>: 사람 유무 확인 → is being p.p. 소거 → 남은 보기의 사물·위치 대조.' },
};
X[2] = {
  'Who 의문문': { c: 'Who 질문의 정답은 <b>사람 이름·직책·부서·회사명</b>입니다. 그런데 고난도에서는 "아직 정해지지 않았어요", "~에게 물어보세요", "제가 할게요(I will)"처럼 <b>사람을 직접 말하지 않는 간접 응답</b>이 자주 정답이 됩니다. 장소·시간으로 답하는 보기(When/Where 답변)는 즉시 소거하세요.', ko: '<b>해석</b> Q. 내일 교육은 누가 진행해요?<br>(A) 대회의실에서요. — Where에 대한 답<br>(B) 인사팀 사람이요. ✔ — 부서로 답함<br>(C) 아주 유익했어요. — 시제(과거)·내용 불일치<br><b>포인트</b>: 첫 단어 Who만 확실히 잡으면 (A)·(C)는 듣자마자 지울 수 있습니다.' },
  'When 의문문': { c: 'When은 <b>시점</b>을 묻습니다. 질문의 시제가 미래(will)인지 과거(did)인지 반드시 확인하세요 — 미래 질문에 "yesterday", 과거 질문에 "next week"는 오답입니다. Not until ~(~이 되어서야), As soon as ~, Once ~ 같은 <b>조건형 시점</b> 답변과 "아직 몰라요" 류 간접 응답도 자주 나옵니다.', ko: '<b>해석</b> Q. 새 프린터는 언제 설치되나요?<br>(A) 3층에요. — Where 답<br>(B) 목요일은 되어야 해요. ✔ — Not until = ~이 되어서야<br>(C) 네, 컬러로 인쇄돼요. — 의문사 의문문에 <b>Yes 불가</b> + printer→prints 파생어 함정' },
  'Where 의문문': { c: 'Where는 <b>장소·위치·출처</b>를 묻습니다. 전치사구(Next to ~, In the ~, On the ~)가 정답의 전형이지만, "Ask the receptionist(안내원에게 물어보세요)", "It\'s on the website(웹사이트에 있어요)"처럼 <b>정보를 얻을 곳</b>을 알려 주는 답도 정답이 됩니다.', ko: '<b>해석</b> Q. 이 상자들 어디에 둘까요?<br>(A) 복사기 옆에요. ✔<br>(B) 스무 개쯤이요. — How many 답<br>(C) 네, 무거워요. — Yes 불가 + 상자 연상 함정' },
  'Why 의문문': { c: 'Why는 <b>이유</b>를 묻습니다. 정답이 Because로 시작하지 않는 경우가 훨씬 많아요 — 이유를 그냥 문장으로 말하거나(The director is sick), To부정사(목적)로 답합니다. 주의: <b>Why don\'t you/we ~?</b>는 이유가 아니라 <b>제안</b>이므로 Because로 답하면 오답입니다.', ko: '<b>해석</b> Q. 회의는 왜 연기됐어요?<br>(A) 이사님이 오늘 아프세요. ✔ — Because 없이 이유 제시<br>(B) B 회의실에서요. — Where 답 + meeting 반복<br>(C) 2시예요. — When 답' },
  'What 의문문': { c: 'What 질문은 <b>What 뒤 단어</b>가 진짜 질문입니다. What time(시간), What kind(종류), What do you think of(의견), What\'s the problem(문제점), What did you do(행동). 의문사 하나만 듣고 끝내지 말고 <b>뒤 2~3단어</b>까지 들어야 정답을 고를 수 있어요.', ko: '<b>해석</b> Q. 새 로고 어떻게 생각해요?<br>(A) 더 현대적으로 보여요. ✔ — 의견<br>(B) 디자인팀이요. — Who 답<br>(C) 저도 그렇게 생각해요. — think 반복, 질문 내용과 무관' },
  'Which 의문문': { c: 'Which는 <b>정해진 범위에서 하나</b>를 고르게 합니다. 정답은 "The one ~(~한 것)", "The blue one", "Either is fine", "Neither"처럼 <b>대명사 one</b>을 쓰는 경우가 많아요. 질문의 명사(hotel, file, room)를 정확히 듣고 그 명사를 가리키는 답을 고르세요.', ko: '<b>해석</b> Q. 학회 때 어느 호텔을 예약했어요?<br>(A) 컨벤션 센터 근처에 있는 곳이요. ✔ — the one = the hotel<br>(B) 3박이요. — How long 답<br>(C) 그 책 읽었어요. — book(예약하다/책) <b>다의어 함정</b>' },
  'How 의문문 (방법·의견)': { c: 'How는 쓰임이 넓습니다. <b>How do I ~?</b>(방법) → By ~ing / You can ~, <b>How did ~ go? / How was ~?</b>(결과·의견) → It went well / It was ~, <b>How are you getting to ~?</b>(교통수단) → By train. 동사까지 들어야 어떤 How인지 알 수 있어요.', ko: '<b>해석</b> Q. 제품 출시는 어떻게 됐어요?<br>(A) 예상보다 잘됐어요. ✔ — 결과<br>(B) 점심은 정오예요. — launch/lunch <b>유사 발음</b><br>(C) 다음 주 월요일까지요. — When 답' },
  'How + 수량·기간·빈도': { c: 'How 바로 뒤 단어가 질문을 결정합니다: How many/much(수량·가격), How long(기간), How often(빈도), How soon(얼마나 빨리), How far(거리). 각각 정답 형태가 정해져 있어요 — often → once a week / every day, long → for two hours / about a week.', ko: '<b>해석</b> Q. 장비는 얼마나 자주 점검해요?<br>(A) 일주일에 한 번이요. ✔ — 빈도<br>(B) 한 시간쯤이요. — How long 답<br>(C) 창고에서요. — Where 답' },
  '일반 의문문': { c: 'Do/Be/Have/Can으로 시작하는 Yes/No 질문입니다. 정답이 꼭 Yes/No로 시작하지 않고, <b>Yes/No를 생략한 채 정보만</b> 말하는 경우가 많아요(I\'ll submit it this afternoon = 아직 안 끝났다). 반대로 Yes로 시작하지만 뒤 내용이 질문과 어긋나는 보기는 함정입니다.', ko: '<b>해석</b> Q. 예산 보고서 다 끝냈어요?<br>(A) 오늘 오후에 제출할게요. ✔ — No를 생략한 간접 응답<br>(B) 네, 예산이 한정돼 있어요. — Yes + budget 반복이지만 질문과 무관<br>(C) 재무 보고서요. — report 반복' },
  '부정 의문문': { c: 'Didn\'t / Isn\'t / Haven\'t로 시작하는 질문은 <b>부정어를 지우고</b> 일반 의문문으로 바꿔 생각하세요. "Didn\'t she approve?" = "Did she approve?" → 승인했으면 Yes, 안 했으면 No. 한국어식으로 "아니요, 승인했어요"라고 거꾸로 생각하면 틀립니다.', ko: '<b>해석</b> Q. 박 씨가 출장 요청을 승인하지 않았나요?<br>(A) 네, 어제 서명했어요. ✔ — 승인했으므로 Yes<br>(B) 환불 요청이요. — request 반복<br>(C) 출장이 길었어요. — travel→trip 연상' },
  '부가 의문문': { c: '평서문 + isn\'t it? / don\'t you? / right? 형태입니다. 꼬리는 무시하고 <b>앞 문장 내용이 사실인지</b>에만 답하면 돼요. "You\'ve met the director, haven\'t you?" → 만났으면 Yes, 안 만났으면 No.', ko: '<b>해석</b> Q. 새 이사님 만나 보셨죠?<br>(A) 네, 오리엔테이션에서요. ✔<br>(B) 회의는 4호실이에요. — met→meeting 파생어<br>(C) 그녀는 영화를 감독했어요. — director→directed 파생어' },
  '간접 의문문': { c: 'Do you know / Can you tell me / I wonder 뒤에 숨은 <b>의문사</b>가 진짜 질문입니다. "Do you know where ~?"는 Where 질문과 같아요. 형식상 Yes/No 질문이라 Yes로 시작하는 보기가 함정으로 나옵니다(Yes, I know만으로는 답이 안 됨).', ko: '<b>해석</b> Q. 여분 종이 어디 보관하는지 아세요?<br>(A) 비품 창고에요. ✔ — Where 답<br>(B) 네, 제가 보관했어요. — kept 반복 + Yes 함정<br>(C) 500장쯤이요. — 수량 답' },
  '선택 의문문': { c: 'A or B? 질문에는 <b>Yes/No가 절대 정답이 될 수 없습니다</b>. 정답은 A, B, 둘 다(Both), 둘 다 아님(Neither), 아무거나(Either is fine), 제3안(How about C?), 혹은 "아직 못 정했어요"입니다.', ko: '<b>해석</b> Q. 월요일에 만날까요, 화요일에 만날까요?<br>(A) 네, 그러고 싶어요. — Yes 불가<br>(B) 화요일이 더 좋아요. ✔<br>(C) 지난주에 만났잖아요. — meet→met 시제 함정' },
  '요청·부탁': { c: 'Could you / Would you mind / Can you ~? 는 <b>부탁</b>입니다. 수락(Sure, No problem, I\'d be happy to) 또는 거절 + 이유(Sorry, I\'m busy right now)가 정답 패턴이에요. <b>Would you mind ~?</b>는 "꺼리세요?"라서 수락할 때 <b>Not at all / No, go ahead</b>라고 답한다는 점이 함정입니다.', ko: '<b>해석</b> Q. 이 의자들 옮기는 것 좀 도와줄래요?<br>(A) 물론이죠, 어디에 두실 거예요? ✔ — 수락 + 되묻기<br>(B) 아주 편안해요. — chairs 연상<br>(C) 저는 작년에 이사했어요. — move(옮기다/이사하다) 다의어' },
  '제안·권유': { c: 'Why don\'t we / How about / Let\'s / Would you like ~? 는 <b>제안</b>입니다. 찬성(Good idea, Sounds great), 반대 + 이유, 대안 제시가 정답이에요. 특히 Why don\'t we에 <b>Because</b>로 답하는 보기는 "이유 질문"으로 착각하게 만드는 대표 함정입니다.', ko: '<b>해석</b> Q. 새 카페에서 점심 주문하는 거 어때요?<br>(A) 새로 생겼으니까요. — Why를 이유로 착각한 함정<br>(B) 좋아요, 메뉴 가져올게요. ✔<br>(C) 노트북을 주문했어요. — order 반복' },
  '평서문': { c: '질문이 아니라 <b>문제·정보·의견</b>을 말하는 문장입니다. 정답은 해결책 제시(Did you check ~?), 공감(That\'s too bad), 추가 질문, 이유 추정 등 가장 다양해요. 정답 패턴을 외우기보다 <b>"이 말을 들은 동료가 자연스럽게 할 말은?"</b>이라고 상황을 그려 보세요. 질문 단어를 반복하는 보기는 대부분 오답입니다.', ko: '<b>해석</b> 화자: 5월 매출 수치를 못 찾겠어요.<br>(A) 5월에 매출이 늘었어요. — sales, May 반복<br>(B) 공유 드라이브 확인해 봤어요? ✔ — 해결책 제시<br>(C) 네, 찾았어요. — 평서문에 Yes + find 반복' },
};
const LCX = {
  topic: { c3: '주제·목적 문제는 대화의 <b>첫 1~2문장</b>에 답이 있습니다. "I\'m calling about ~", "I wanted to talk to you about ~", "Did you hear that ~?" 같은 도입 표현 뒤를 집중해서 들으세요. 정답 보기는 대화 속 구체적 표현을 <b>상위 개념으로 바꿔 말한(paraphrase)</b> 경우가 많습니다(예: the printer is jammed → An equipment malfunction).',
    k3: '<b>예시</b> 남: 안녕하세요, <b>지난주 주문한 사무용 의자가 아직 안 와서</b> 전화했어요.<br>Q. 남자는 왜 전화하는가? → <b>To inquire about a delayed order</b>(지연된 주문 문의)<br><b>포인트</b>: 첫 문장 "I\'m calling because ~"가 곧 정답. "의자가 안 왔다" → "delayed order"로 바뀐 것에 주목.',
    c4: '담화의 주제·목적은 <b>인사 직후 1~2문장</b>에서 나옵니다. 안내 방송은 "Attention, passengers. ~", 전화 메시지는 "I\'m calling to ~", 광고는 "Are you looking for ~?" 뒤에 목적이 이어져요. 담화 종류를 먼저 파악하면 목적이 자연스럽게 예상됩니다.',
    k4: '<b>예시</b> "Attention, shoppers. <b>Our store will be closing in fifteen minutes.</b> Please bring your items to the registers."(손님 여러분, 저희 매장은 15분 후 문을 닫습니다. 계산대로 상품을 가져와 주세요.)<br>Q. 안내의 목적은? → <b>To announce closing time</b>' },
  problem: { c3: '문제점 문제는 <b>but, unfortunately, I\'m afraid, the problem is, I\'m worried that</b> 뒤에서 답이 나옵니다. 이런 "부정 신호어"가 들리면 그 문장을 놓치지 마세요. 보기에서는 구체적 문제가 일반적 표현으로 바뀌어 나옵니다.',
    k3: '<b>예시</b> 여: 발표 자료 다 됐어요? 남: 거의요. <b>그런데 프로젝터가 계속 꺼져요.</b><br>Q. 남자는 어떤 문제를 언급하는가? → <b>A device is not working properly</b><br><b>포인트</b>: "But" 뒤 문장이 정답 근거. projector → device로 바꿔 말함.',
    c4: '담화에서 문제점은 <b>지연·취소·변경·고장</b>이 대부분입니다. "due to ~", "because of ~" 뒤의 원인과 함께 출제되니 문제와 원인을 세트로 메모하세요.',
    k4: '<b>예시</b> "Flight 302 to Denver has been <b>delayed due to heavy fog</b>."(덴버행 302편이 짙은 안개로 지연되었습니다.)<br>Q. 무엇이 문제인가? → A flight is delayed / Q. 원인은? → Weather conditions' },
  reason: { c3: 'Why 문제는 <b>because, since, so that, in order to, due to</b> 같은 인과 표현을 신호로 삼으세요. 질문의 키워드(예: Why is the woman unable to attend)를 먼저 읽어 두고, 대화에서 그 키워드가 나오는 순간 바로 뒤를 들으면 됩니다.',
    k3: '<b>예시</b> 여: 금요일 회식 못 갈 것 같아요. <b>고객이 그날 방문하거든요.</b><br>Q. 여자는 왜 참석하지 못하는가? → <b>She has a client meeting</b>',
    c4: '담화에서는 "변경·연기·취소의 이유", "전화한 이유"가 주로 출제됩니다. 이유는 보통 변경 사실을 말한 <b>바로 다음 문장</b>에 나와요.',
    k4: '<b>예시</b> "Tonight\'s concert has been moved indoors. <b>The forecast calls for heavy rain.</b>"(오늘 밤 공연은 실내로 옮겨졌습니다. 폭우 예보가 있어서요.)<br>Q. 왜 장소가 바뀌었는가? → Bad weather is expected' },
  who: { c3: '화자의 직업·장소는 <b>직접 말해 주지 않고 단서 단어로 추론</b>하게 합니다. 대화 초반의 업무 관련 어휘(prescription → 약국, check-in → 호텔, blueprint → 건축)를 모아서 판단하세요. 한 단어만 듣고 성급히 고르면 오답 보기의 연상 함정에 걸립니다.',
    k3: '<b>예시</b> 여: <b>처방전</b> 가져오셨어요? 남: 네, 그리고 이 약 <b>보험 적용</b>되나요?<br>Q. 대화 장소는? → <b>At a pharmacy</b>(약국)<br><b>포인트</b>: prescription + insurance + 약 → 약국. 병원(hospital)은 연상 함정.',
    c4: '청자(listeners)가 누구인지는 <b>호칭</b>(Attention, passengers / Welcome, new employees / Good morning, volunteers)에서 바로 나옵니다. 화자의 정체는 "As your tour guide, ~", "I\'m calling from ~ Dental Clinic" 같은 자기소개를 잡으세요.',
    k4: '<b>예시</b> "Welcome aboard, everyone. <b>I\'m Lisa, and I\'ll be your guide</b> for today\'s harbor tour."(탑승을 환영합니다. 저는 오늘 항구 투어 가이드 리사입니다.)<br>Q. 화자는 누구인가? → A tour guide / Q. 청자는? → Tourists' },
  detail: { c3: '세부 사항은 가장 많이 나오는 유형이고, <b>문제를 미리 읽는 것</b>이 사실상 전부입니다. 질문에서 <b>누가(the man/woman)</b>, <b>무엇을(키워드)</b> 묻는지 표시해 두고, 대화에서 그 사람이 그 키워드를 말할 때를 기다리세요. 숫자·요일·장소는 비슷한 다른 숫자가 함께 나오는 함정이 많습니다.',
    k3: '<b>예시</b> 남: 세미나는 원래 3층이었는데 <b>5층 대회의실로 바뀌었어요</b>.<br>Q. 세미나는 어디서 열리는가? → <b>On the fifth floor</b> (3층은 원래 장소 — 함정)',
    c4: '담화의 세부 사항은 <b>숫자·시간·장소·방법</b>이 많습니다. 변경 전/후 정보가 함께 나오면 최종 정보가 정답이에요. 문제 순서가 담화 순서와 같으니 첫 문제 답이 나오면 바로 다음 문제로 시선을 옮기세요.',
    k4: '<b>예시</b> "The shuttle used to leave every 30 minutes, but <b>starting Monday it will run every 15 minutes</b>."(셔틀은 30분마다 출발했지만 월요일부터 15분마다 운행합니다.)<br>Q. 월요일부터 셔틀 운행 간격은? → Every 15 minutes' },
  request: { c3: '제안·요청 문제는 <b>Why don\'t you ~ / You should ~ / Could you ~ / Please ~ / I suggest ~ / How about ~</b> 뒤에 답이 있습니다. 질문 주어를 주의하세요 — "What does the woman suggest?"면 <b>여자의 말</b>에서, "What does the man ask the woman to do?"면 <b>남자의 말</b>에서 찾습니다.',
    k3: '<b>예시</b> 남: 회의실이 다 찼네요. 여: <b>그럼 휴게실을 쓰는 건 어때요?</b><br>Q. 여자는 무엇을 제안하는가? → <b>Using a different room</b>',
    c4: '담화 후반부의 <b>Please ~ / Be sure to ~ / Don\'t forget to ~ / You are encouraged to ~</b>가 요청·권고 문제의 정답 근거입니다. 전화 메시지는 마지막의 "Please call me back at ~"가 단골입니다.',
    k4: '<b>예시</b> "<b>Please remember to bring your ID badge</b>, as security will be checking at the entrance."(입구에서 보안 검사가 있으니 신분증을 꼭 가져오세요.)<br>Q. 청자들은 무엇을 하라고 요청받는가? → Bring identification' },
  next: { c3: '다음에 할 일은 대화의 <b>마지막 1~2문장</b>에 있습니다. "I\'ll ~", "Let me ~", "I\'m going to ~"(화자 자신의 행동) 또는 "Why don\'t you ~"에 대한 수락이 정답 근거예요. 세트의 마지막 문제이므로 마지막 대사를 끝까지 집중하세요.',
    k3: '<b>예시</b> 여: 견적서가 오늘 필요해요. 남: 알겠어요. <b>지금 바로 공급업체에 전화해 볼게요.</b><br>Q. 남자는 다음에 무엇을 할 것인가? → <b>Contact a supplier</b>',
    c4: '담화의 다음 일정은 <b>"Next, ~", "After the break, ~", "In a moment, ~", "Now, let\'s ~"</b> 뒤에 나옵니다. 라디오 방송이면 "Stay tuned for ~(다음 순서)"가 단골 정답 근거입니다.',
    k4: '<b>예시</b> "That\'s all for the traffic update. <b>Stay tuned for the weather forecast</b> after this short break."(교통 소식이었습니다. 잠시 후 일기 예보가 이어집니다.)<br>Q. 청자들은 다음에 무엇을 듣게 될 것인가? → A weather report' },
  intent: { c3: '화자 의도 문제는 인용문의 <b>사전적 의미가 아니라 맥락상 기능</b>(거절, 동의, 걱정, 안심, 제안)을 묻습니다. 인용문 <b>앞의 상대방 말</b>이 무엇이었는지가 핵심이에요. 문제를 미리 읽을 때 인용문을 표시해 두고, 그 문장이 들리기 직전 대사를 꼭 기억하세요. 인용문 단어를 그대로 쓴 보기는 함정인 경우가 많습니다.',
    k3: '<b>예시</b> 남: 이 보고서 오늘까지 끝낼 수 있어요? 여: "<b>I have three meetings this afternoon.</b>"(오후에 회의가 세 개 있어요.)<br>Q. 여자가 이 말을 한 의도는? → <b>She cannot finish the report today</b>(우회적 거절)<br><b>포인트</b>: 회의 일정을 알리려는 게 아니라 "못 한다"는 뜻.',
    c4: '담화의 의도 문제는 화자가 청자를 <b>격려·경고·안심·설득</b>하려는 장면에서 자주 나옵니다. 인용문 앞뒤 문장이 어떤 감정·목적을 향하는지 보세요.',
    k4: '<b>예시</b> "I know the new software looks complicated. <b>But it took me only a day to learn.</b>"(새 소프트웨어가 복잡해 보이는 거 알아요. 하지만 저는 하루 만에 익혔어요.)<br>Q. 화자가 "But it took me only a day to learn"이라고 말한 이유는? → To reassure listeners that the software is easy to learn' },
  graphic: { c3: '시각 자료 문제는 <b>보기에 나온 정보가 아닌 "반대쪽 열"</b>을 들어야 풀립니다. 보기가 방 이름이면 대화에서는 가격·시간·층수로 말해요. 음성 전에 표의 두 열을 연결해 두고, 대화에서 들리는 정보로 행을 찾은 뒤 보기 쪽 값을 고르세요. 최저/최고, 두 번째로 이른 등 <b>비교 표현</b>도 단골입니다.',
    k3: '<b>예시</b> [표] Room A — 10명 / Room B — 20명 / Room C — 40명<br>여: 참석자가 <b>25명</b>쯤 될 거예요.<br>Q. 시각 자료를 보시오. 어느 방을 예약할 것인가? → <b>Room C</b> (20명 초과 → 40명 수용 방)<br><b>포인트</b>: 대화에 "Room C"는 한 번도 나오지 않음 — 인원수로만 연결.',
    c4: '담화의 시각 자료는 일정표·층별 안내·노선도·막대그래프가 많습니다. 일정 변경("The 2 P.M. session has been moved") 문제라면 <b>변경 후</b> 정보로 표를 읽어야 해요.',
    k4: '<b>예시</b> [일정표] 9:00 개회사 / 10:00 마케팅 / 11:00 재무 / 12:00 점심<br>"<b>The marketing session will now take place right after lunch.</b>"(마케팅 세션은 점심 직후로 바뀌었습니다.)<br>Q. 시각 자료를 보시오. 마케팅 세션은 언제 시작하는가? → After 12:00 (오후 1시)' },
};
X[3] = {}; X[4] = {};
for (const [k, v] of Object.entries(LCX)) { X[3][k] = { c: v.c3, ko: v.k3 }; X[4][k] = { c: v.c4, ko: v.k4 }; }
}
