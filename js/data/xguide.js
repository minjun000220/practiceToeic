/* =========================================================
 * 파트별 연습 페이지 가이드 (듣기 · Part 5 · 6 · 7)
 * PAGE_GUIDE[key] = HTML — 각 연습 페이지 하단 "공략 가이드"로 표시
 * ========================================================= */
{
const G = (window.PAGE_GUIDE = window.PAGE_GUIDE || {});
G.listening = `
<h3>🎧 LC 100문항, 이렇게 구성돼요</h3>
<table><tr><th>파트</th><th>문항</th><th>형식</th><th>핵심 능력</th></tr>
<tr><td>Part 1</td><td>6</td><td>사진 묘사</td><td>동사(동작·상태) 듣기</td></tr>
<tr><td>Part 2</td><td>25</td><td>질문 → 응답 3개</td><td>첫 단어(의문사) + 간접 응답 판단</td></tr>
<tr><td>Part 3</td><td>39 (13세트)</td><td>2~3인 대화</td><td>문제 미리 읽기 + 패러프레이즈</td></tr>
<tr><td>Part 4</td><td>30 (10세트)</td><td>1인 담화</td><td>담화 종류별 흐름 파악</td></tr></table>
<h3>📅 듣기 실력을 올리는 하루 루틴 (30분)</h3>
<ol>
<li><b>10분 — 문제 풀이</b>: 한 파트를 골라 실전처럼 한 번에 풉니다. 음성을 멈추지 마세요.</li>
<li><b>10분 — 스크립트 확인</b>: 틀린 문제의 스크립트를 열어 <b>안 들린 부분에 밑줄</b>. 모르는 단어 때문인지, 아는 단어인데 소리를 못 알아들었는지 구분하세요.</li>
<li><b>10분 — 따라 읽기(쉐도잉)</b>: 밑줄 친 문장을 음성과 동시에 3번 따라 말합니다. 연음(want to → wanna, did you → didja)이 입에 붙으면 귀에도 들립니다.</li>
</ol>
<div class="tip">💡 <b>기초 듣기</b>(단어 듣고 뜻 고르기 · 받아쓰기)는 하루 5분이라도 매일 하세요. 단어를 "눈"이 아니라 "귀"로 알아야 LC 점수가 오릅니다.</div>
<h3>⚠️ LC 전 파트 공통 함정</h3>
<ul>
<li><b>같은 단어 반복</b>: 질문에 나온 단어가 보기에 그대로 나오면 오답 확률이 높아요.</li>
<li><b>유사 발음</b>: launch/lunch, copy/coffee, walk/work, contract/contact, retire/tired</li>
<li><b>다의어</b>: book(책/예약하다), order(주문/순서), present(발표하다/선물), left(떠났다/왼쪽)</li>
<li><b>파생어</b>: hire → hiring, direct → director — 소리가 비슷해 귀에 꽂히지만 의미는 무관</li>
</ul>`;
G.lc1 = `
<h3>🧩 Part 1 풀이 3단계</h3>
<ol>
<li><b>음성 전 (사진 훑기)</b>: 사람 사진이면 "손 · 시선 · 자세" 동사 3개, 사물 사진이면 "주요 사물 2개 + 위치"를 영어로 떠올립니다.</li>
<li><b>들으면서 O/X/△</b>: 문장 전체가 아니라 <b>주어 → 동사 → 목적어/위치</b> 순으로 하나라도 틀리면 X.</li>
<li><b>답 선택 후 즉시 다음 사진</b>: 다음 문제 사진을 미리 보는 시간을 확보하세요.</li>
</ol>
<h3>📝 자주 나오는 정답 표현 (해석)</h3>
<ul>
<li><b>She\'s examining a document.</b> — 그녀가 서류를 살펴보고 있다.</li>
<li><b>He\'s reaching for a box on the shelf.</b> — 그가 선반 위 상자에 손을 뻗고 있다.</li>
<li><b>They\'re seated across from each other.</b> — 그들이 서로 마주 보고 앉아 있다.</li>
<li><b>Some boxes have been stacked against the wall.</b> — 상자 몇 개가 벽에 기대어 쌓여 있다.</li>
<li><b>Merchandise is being displayed in a window.</b> — 상품이 진열창에 진열되어 있다. (display는 사람 없이도 is being 가능)</li>
<li><b>A walkway leads to the entrance.</b> — 보도가 입구로 이어져 있다.</li>
</ul>
<h3>⚠️ 대표 함정 4가지</h3>
<ul>
<li><b>wearing(입은 상태) vs putting on(입는 동작)</b> — 사진에서 옷을 입는 중이 아니면 putting on은 오답</li>
<li><b>사람 없는 사진의 is being + p.p.</b> — "누군가 지금 ~하는 중"이므로 오답 (display 제외)</li>
<li><b>사진 속 사물 + 틀린 동사</b> — She\'s closing the laptop.(노트북은 있지만 닫는 중이 아님)</li>
<li><b>확인 불가능한 내용</b> — 감정·의도·사진 밖 상황(They\'re about to leave)</li>
</ul>`;
G.lc2 = `
<h3>🧩 Part 2 풀이 원칙</h3>
<ol>
<li><b>첫 단어에 모든 집중</b>: Who / When / Where / Why / How / What / Do / Is / Could … 첫 1~3단어가 질문 유형을 결정합니다.</li>
<li><b>의문사 의문문 → Yes/No 보기 즉시 소거</b>: 이것만으로도 매회 3~4문제가 쉬워져요.</li>
<li><b>소거법</b>: (A)(B)(C)를 들으며 확실한 오답에 X. 남은 보기가 어색해 보여도 정답일 수 있습니다(간접 응답).</li>
</ol>
<h3>📝 간접 응답 패턴 — 고득점의 핵심</h3>
<table><tr><th>유형</th><th>예문</th><th>해석</th></tr>
<tr><td>모름 · 미정</td><td>It hasn\'t been decided yet.</td><td>아직 정해지지 않았어요.</td></tr>
<tr><td>다른 사람에게 넘김</td><td>You should ask Ms. Kim.</td><td>김 씨에게 물어보세요.</td></tr>
<tr><td>되묻기</td><td>Didn\'t you get the e-mail?</td><td>이메일 못 받으셨어요?</td></tr>
<tr><td>조건 · 상황 설명</td><td>Once the client approves it.</td><td>고객이 승인하면요.</td></tr>
<tr><td>장애 요인 제시</td><td>The budget won\'t allow it.</td><td>예산이 허락하지 않을 거예요.</td></tr>
<tr><td>확인 후 답하겠다</td><td>Let me check my schedule.</td><td>제 일정을 확인해 볼게요.</td></tr></table>
<h3>⚠️ 질문 유형별 주의</h3>
<ul>
<li><b>Why don\'t we ~?</b> = 제안 → Because로 시작하는 보기는 함정</li>
<li><b>Would you mind ~?</b> = "꺼리세요?" → 수락은 <b>Not at all / No, go ahead</b></li>
<li><b>선택 의문문(A or B)</b> → Yes/No 불가, 둘 중 하나·둘 다·제3안</li>
<li><b>부정 의문문</b>(Didn\'t you ~?) → 부정어를 빼고 사실이면 Yes</li>
<li><b>평서문</b> → 정답 패턴이 가장 다양. "이 말을 들은 동료의 자연스러운 반응"을 상상하세요.</li>
</ul>`;
G.lc3 = `
<h3>🧩 Part 3 풀이 흐름 (1세트 = 대화 1개 + 3문제)</h3>
<ol>
<li><b>음성 전</b>: 3문제의 질문을 읽고 <b>누가(man/woman) · 무엇을</b> 묻는지 키워드에 표시합니다. 보기까지 다 읽을 시간이 없으면 질문만 읽으세요.</li>
<li><b>대화 중</b>: 문제 순서 = 대화 순서. 1번 답은 초반, 2번은 중반, 3번은 마지막 대사에 있습니다. 답이 들리면 바로 표시하고 다음 문제로 시선 이동.</li>
<li><b>대화 끝 → 다음 세트 질문 읽기</b>: 문제 읽어 주는 시간(약 8초 × 3) 동안 현재 세트를 마무리하고 <b>다음 세트 질문</b>을 미리 읽는 것이 고득점의 비결입니다.</li>
</ol>
<h3>📝 패러프레이즈 — 정답은 "바꿔 말한" 보기</h3>
<table><tr><th>대화에서 들린 말</th><th>정답 보기</th><th>뜻</th></tr>
<tr><td>The copier keeps jamming.</td><td>Some equipment is malfunctioning.</td><td>장비 고장</td></tr>
<tr><td>Let me call the supplier.</td><td>Contact a vendor</td><td>공급업체에 연락</td></tr>
<tr><td>We\'re out of stock.</td><td>An item is unavailable.</td><td>품절</td></tr>
<tr><td>Can you e-mail me the file?</td><td>Send a document</td><td>문서 보내기</td></tr>
<tr><td>It\'s 20 percent off this week.</td><td>A discount is available.</td><td>할인</td></tr></table>
<h3>⚠️ 고난도 문제 대비</h3>
<ul>
<li><b>3인 대화</b>: 화자가 셋이면 "the men"처럼 복수 주어 질문이 나옵니다. 목소리를 구별하며 이름을 메모하세요.</li>
<li><b>의도 파악</b>: 인용문 <b>직전 대사</b>를 기억하세요. 문자 그대로의 뜻은 대부분 오답입니다.</li>
<li><b>시각 자료</b>: 보기에 나온 정보가 아닌 <b>표의 반대쪽 열</b>(가격·시간·층수)이 대화에 나옵니다.</li>
</ul>`;
G.lc4 = `
<h3>🧩 담화 종류별 흐름 — 미리 알면 들립니다</h3>
<table><tr><th>종류</th><th>전개 순서</th><th>단골 문제</th></tr>
<tr><td>전화 메시지</td><td>자기소개 → 전화한 이유 → 요청 → 연락 방법</td><td>화자는 누구? 왜 전화? 무엇을 요청?</td></tr>
<tr><td>안내 방송</td><td>청자 호칭 → 공지 내용 → 이유 → 행동 지시</td><td>장소는? 무엇이 변경? 청자가 할 일?</td></tr>
<tr><td>회의 발언</td><td>안건 소개 → 세부 내용 → 부탁·다음 일정</td><td>회의 주제? 화자가 요청한 것?</td></tr>
<tr><td>광고</td><td>관심 끌기 질문 → 상품 → 장점 → 할인 → 연락처</td><td>무엇을 광고? 특징? 혜택 받는 방법?</td></tr>
<tr><td>뉴스 · 방송</td><td>헤드라인 → 상세 → 인용 → 다음 순서</td><td>주제? 원인? 다음에 들을 내용?</td></tr>
<tr><td>견학 · 투어</td><td>환영 → 일정 · 주의 사항 → 다음 장소</td><td>청자는? 금지 사항? 다음 행선지?</td></tr></table>
<h3>📝 신호 표현 (해석)</h3>
<ul>
<li><b>I\'m calling to ~ / about ~</b> — ~하려고 / ~건으로 전화드립니다 → 목적</li>
<li><b>Unfortunately, ~ / I\'m afraid ~</b> — 안타깝게도 → 문제점</li>
<li><b>Please be sure to ~ / Don\'t forget to ~</b> — 꼭 ~하세요 → 요청</li>
<li><b>As a token of our appreciation, ~</b> — 감사의 표시로 → 혜택</li>
<li><b>Stay tuned for ~ / After the break, ~</b> — 잠시 후 ~이 이어집니다 → 다음 순서</li>
</ul>
<div class="tip">💡 Part 4는 한 사람이 쭉 말하므로 Part 3보다 정보가 빠르게 지나갑니다. 질문 키워드를 미리 잡지 않으면 따라가기 어려워요 — <b>질문 먼저 읽기</b>를 반드시 습관화하세요.</div>`;
G.p5 = `
<h3>⏱️ 시간 관리 — Part 5는 "속도전"</h3>
<p>RC 75분 중 Part 5(30문항)에 쓸 시간은 <b>10~12분</b>, 문항당 평균 20초입니다. 여기서 시간을 아껴야 Part 7을 끝까지 풀 수 있어요.</p>
<h3>🧩 보기부터 보고 유형 판단 (3초)</h3>
<table><tr><th>보기 모양</th><th>유형</th><th>보는 곳</th></tr>
<tr><td>같은 어근 (decide / decision / decisive / decisively)</td><td>품사</td><td>빈칸 앞뒤 1단어</td></tr>
<tr><td>같은 동사의 다른 형태 (submit / submits / submitted / submitting)</td><td>동사 형태·시제·태</td><td>주어 · 시간 표현 · 목적어 유무</td></tr>
<tr><td>although / despite / however / because of</td><td>접속사 vs 전치사</td><td>빈칸 뒤 절 or 명사</td></tr>
<tr><td>who / which / whose / what</td><td>관계사·명사절</td><td>선행사 + 뒤 문장 완전성</td></tr>
<tr><td>뜻이 다른 같은 품사 단어 4개</td><td>어휘</td><td>문장 전체 의미 + 짝 표현</td></tr></table>
<h3>📝 예시로 보는 풀이 순서</h3>
<div class="ex-box">The board will make a final ------- on the merger next week.<br>(A) decide (B) decision (C) decisive (D) decisively<br><br>
<b>해석</b> 이사회는 다음 주에 합병에 관한 최종 <b>결정</b>을 내릴 것이다.<br>
① 보기 = 같은 어근 → 품사 문제 ② 빈칸 앞 a final(관사 + 형용사) → 명사 자리 ③ <b>(B) decision</b>. make a decision(결정하다) 콜로케이션까지 확인하면 완벽.</div>
<h3>📚 효과적인 복습법</h3>
<ul>
<li>틀린 문제는 <b>"왜 틀렸는지"를 한 줄로</b> 적으세요: "be와 p.p. 사이는 부사", "since는 현재완료".</li>
<li>어휘 문제는 정답 단어만이 아니라 <b>오답 보기 3개의 뜻</b>까지 확인해 단어장에 추가하세요.</li>
<li>같은 유형을 3번 연속 틀리면 <a href="#/grammar">문법 개념 학습</a>에서 해당 문법의 예문을 다시 읽으세요.</li>
</ul>`;
G.p6 = `
<h3>🧩 Part 6 = Part 5 + 문맥</h3>
<p>지문 4개 × 4문제 = 16문항, 권장 시간 <b>8~10분</b>(지문당 2분). 빈칸 문장만 보고 풀리는 문제는 바로 풀고, 문맥이 필요한 문제는 앞뒤 1~2문장을 읽습니다.</p>
<h3>📋 문제 유형별 체크 포인트</h3>
<table><tr><th>유형</th><th>체크할 곳</th><th>예시 해석</th></tr>
<tr><td>문법 (시제)</td><td>지문의 날짜, 다른 문장의 시제</td><td>"공사가 지난주 끝났다" → 지금은 현재 시제</td></tr>
<tr><td>문법 (대명사)</td><td>앞에 나온 명사의 수 · 사람/사물</td><td>"고객들(customers)" → they/their</td></tr>
<tr><td>어휘</td><td>this/the + 빈칸 → 앞 내용 요약</td><td>앞: 20% 할인 → this <b>discount</b></td></tr>
<tr><td>접속부사</td><td>앞 문장 ↔ 빈칸 문장의 논리 관계</td><td>휴무 ↔ 온라인 정상 → <b>However</b></td></tr>
<tr><td>문장 삽입</td><td>빈칸 뒤 문장의 대명사·연결어</td><td>뒤 문장 "It will ~" → It이 가리킬 명사가 있는 보기</td></tr></table>
<h3>📝 접속부사 한눈에 정리</h3>
<ul>
<li><b>대조</b>: However(하지만), Nevertheless(그럼에도), On the other hand(반면에), In contrast(대조적으로)</li>
<li><b>추가</b>: In addition / Moreover / Furthermore(게다가), Also(또한)</li>
<li><b>결과</b>: Therefore / Thus(따라서), As a result / Consequently(그 결과)</li>
<li><b>예시 · 강조</b>: For example(예를 들어), In particular(특히), In fact(사실)</li>
<li><b>대안 · 조건</b>: Instead(대신), Otherwise(그렇지 않으면), In that case(그렇다면)</li>
<li><b>시간</b>: Afterward(그 후), Meanwhile(그동안), Previously(이전에), Until then(그때까지)</li>
</ul>
<div class="tip">💡 문장 삽입 문제는 시간이 오래 걸리므로 <b>나머지 3문제를 먼저 풀고</b> 마지막에 푸세요. 지문 흐름을 이미 파악한 상태라 더 빨리 풀립니다.</div>`;
G.p7 = `
<h3>⏱️ Part 7 시간 배분 (54문항 · 약 55분)</h3>
<table><tr><th>구성</th><th>문항</th><th>권장 시간</th></tr>
<tr><td>단일 지문 (2~4문제짜리 10개)</td><td>29</td><td>약 25분 (문제당 50초)</td></tr>
<tr><td>이중 지문 (2세트)</td><td>10</td><td>약 12분 (세트당 6분)</td></tr>
<tr><td>삼중 지문 (3세트)</td><td>15</td><td>약 18분 (세트당 6분)</td></tr></table>
<h3>🧩 지문 1개를 푸는 순서</h3>
<ol>
<li><b>지문 종류·제목 확인 (5초)</b>: 이메일? 공지? 기사? 채팅? → 글의 목적과 흐름을 예상</li>
<li><b>질문 먼저 읽기</b>: 보기까지 다 읽지 말고 질문의 키워드만 표시</li>
<li><b>지문 읽기</b>: 첫 단락은 꼼꼼히(목적), 나머지는 키워드 중심으로 스캔</li>
<li><b>근거 문장 찾고 보기 대조</b>: 정답은 지문 표현을 <b>바꿔 말한</b> 보기</li>
</ol>
<h3>📝 패러프레이즈 예시 (지문 → 정답 보기)</h3>
<ul>
<li>"The store will be closed for renovations." → <b>The store is being remodeled.</b> (보수 공사 = 리모델링)</li>
<li>"Please bring a photo ID." → <b>Present identification</b> (사진 신분증 = 신분 증명)</li>
<li>"at no additional cost" → <b>free of charge</b> (추가 비용 없이 = 무료)</li>
<li>"We have relocated to Pine Street." → <b>The business has moved.</b> (이전했다 = 옮겼다)</li>
</ul>
<h3>⚠️ 오답 보기의 공통점</h3>
<ul>
<li>지문의 단어를 <b>그대로</b> 썼지만 내용이 다른 보기</li>
<li>지문 내용을 <b>과장·일반화</b>한 보기 (always, all, only, never)</li>
<li>지문에 <b>언급되지 않은</b> 그럴듯한 상식</li>
<li>다른 사람·다른 날짜의 정보를 섞은 보기 (특히 이중·삼중 지문)</li>
</ul>
<div class="tip">💡 연계 문제(이중·삼중 지문)는 "이 질문의 답에 필요한 정보 두 개가 각각 어느 지문에 있나?"부터 정하세요. 표·가격표·일정표가 있는 지문은 거의 항상 연계 문제의 한 축입니다.</div>`;
}
