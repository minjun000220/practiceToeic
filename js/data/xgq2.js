/* 상세 한국어 해설 — 문법 정리 확인 문제 (GRAMMAR[].qs) 2/2: 접속사·명사절·비교·가정법·부사·전치사·등위접속사·한정사 */
{
const X = XH.X;
const G = (id, list) => { const g = (typeof GRAMMAR !== 'undefined' ? GRAMMAR : []).find(x => x.id === id); if (g) XH.ov(g.qs, list, 1, 2, 3); };
G('conj', [
X('폭우<b>에도 불구하고</b> 야외 콘서트는 예정대로 열렸다.', '빈칸 뒤 <b>명사구(the heavy rain)</b> + 양보 → 전치사 <b>Despite</b>. 접속사/전치사 문제는 <b>뒤가 절인지 명사인지</b>부터!', 'Although·Even though·Because는 접속사라 뒤에 주어+동사가 필요합니다.'),
X('조종사가 아팠기 <b>때문에</b> 항공편이 지연되었다.', '빈칸 뒤 <b>절(the pilot was ill)</b> + 이유 → 접속사 <b>because</b>.', 'because of·due to·despite는 전치사(구)라 절을 이끌 수 없습니다.'),
X('질문이 <b>있으시면</b> 헬프 데스크에 연락하세요.', '조건 "만약 ~하면" + 절 → <b>If</b>.', 'Unless(~하지 않으면)는 의미 반대, Despite·During은 전치사.'),
X('적절한 허가가 <b>없으면</b> 누구도 실험실에 들어갈 수 없다.', '"허가가 없으면 못 들어간다" → <b>unless</b>(= if ~ not) + 절.', 'if는 "허가가 있으면 못 들어간다"로 모순, without·despite는 전치사라 절 불가.'),
X('발표 <b>중에는</b> 휴대전화를 꺼 주세요.', '빈칸 뒤 <b>명사(the presentation)</b> → 전치사 <b>during</b>.', 'while·when·as는 접속사라 절이 필요합니다.'),
X('최 씨는 회의실을 준비할 수 <b>있도록</b> 일찍 도착했다.', '목적 "~할 수 있도록" + <b>절(she could prepare ~)</b> → <b>so that</b>.', 'because of는 명사, in order to는 동사원형이 필요하고, such는 such ~ that 구조로 씁니다.'),
X('새 정책이 발표되<b>자마자</b> 많은 직원이 질문을 했다.', '빈칸 뒤 절 + "~하자마자" → 접속사 <b>As soon as</b>.', 'Upon은 전치사(Upon the announcement), During·Despite도 전치사라 절 불가.'),
X('주문 금액이 50달러를 넘<b>기만 하면</b> 무료 배송이 가능합니다.', '조건 "~하기만 하면" + 절 → <b>as long as</b>(= provided that).', 'in spite of는 전치사, unless는 "넘지 않으면"으로 의미 반대, so that은 목적.'),
]);
G('nounclause', [
X('CEO는 회사가 파리에 새 지점을 열 <b>것이라고</b> 발표했다.', 'announced의 목적어 + <b>완전한 절</b> + 확정 사실 → <b>that</b>.', 'what·which는 불완전한 절 필요, whether는 announce와 의미가 맞지 않습니다.'),
X('계약을 갱신<b>할지 말지</b> 아직 결정하지 않았다.', '<b>whether + to부정사</b>(~할지 말지). ※ <b>if to는 불가</b>.', 'that·what은 to부정사와 이 구조를 만들지 않고, if는 to부정사 앞에 쓸 수 없습니다.'),
X('고객이 가장 마음에 들어 한 <b>것은</b> 창의적인 디자인이었다.', '<b>선행사 없음</b> + liked의 목적어가 빠진 절 → <b>What</b>.', 'That·Whether는 완전한 절 필요, Which는 선행사 필요.'),
X('저녁 식사에 참석하실<b>지</b> 알려 주세요.', '"참석할지 아닐지" → <b>whether</b>(= if). let us know whether ~ 빈출.', 'that은 "참석한다는 것"으로 확정 사실이라 어색, what·which는 불완전한 절 필요.'),
X('매니저는 화물이 <b>언제</b> 발송되었는지 물었다.', '완전한 절(the shipment had been sent: 수동태) + 시간 → <b>when</b>.', 'what·which는 불완전한 절 필요, who는 사람이라 주어 the shipment와 맞지 않습니다.'),
X('프로젝트가 제때 완료될<b>지</b>에 대한 우려가 있다.', '<b>전치사(about) 뒤 + "~인지"</b> → <b>whether</b>. ※ 전치사 뒤에는 if·that 불가.', 'that·if는 전치사 뒤에 쓸 수 없고, what은 불완전한 절 필요.'),
X('합병이 승인되었다<b>는</b> 소식은 모두를 놀라게 했다.', '<b>동격의 that</b>: The news + that + 완전한 절(= 소식의 내용).', 'what은 선행사(news)가 있으면 불가, which는 불완전한 절 필요, whether는 의미 충돌.'),
X('방문객은 웹사이트에서 박물관이 <b>언제</b> 여는지 알아볼 수 있다.', '완전한 절(the museum opens: open은 자동사) + 시간 → <b>when</b>.', 'what은 opens 뒤에 목적어 자리가 없어 불가, how는 "어떻게 여는지"로 어색, which는 선행사 필요.'),
]);
G('compare', [
X('올해 매출 수치는 작년<b>보다 높다</b>.', '빈칸 뒤 <b>than → 비교급</b> higher.', 'high(원급)·highest(최상급)는 than과 쓸 수 없고, highly는 부사(매우).'),
X('<b>가능한 한 빨리</b> 이 설문에 응답해 주세요.', '<b>as + 원급 + as possible</b>. 동사 respond를 꾸미므로 <b>부사 quickly</b>.', 'quick(형용사)은 동사 수식 불가, quicker(비교급)·quickest(최상급)는 as ~ as와 맞지 않습니다.'),
X('그레이스필드 호텔은 도심에서 <b>가장 큰</b> 호텔이다.', '<b>the + 최상급 + in 범위</b> → largest.', 'large(원급)·larger(비교급)는 범위 최상급 자리에 맞지 않고, most large는 1음절 형용사의 틀린 최상급.'),
X('새 모델은 예전 모델보다 <b>훨씬</b> 더 에너지 효율적이다.', '비교급(more energy-efficient) 강조 → <b>much</b>(= far, even, still, a lot). very는 비교급 수식 불가!', 'very·so는 원급 수식, many는 복수 명사 앞 수량 형용사.'),
X('무어 박사는 그 분야에서 가장 존경받는 <b>연구자 중 한 명</b>이다.', '<b>one of the + 최상급 + 복수 명사</b> → researchers.', 'researcher(단수)는 one of 뒤 불가, research(연구)는 사람이 아니며, researching은 동명사.'),
X('표를 <b>일찍</b> 예매할수록 더 저렴하다.', '<b>The 비교급, the 비교급</b> → The earlier ~, the cheaper ~.', 'early(원급)·earliest(최상급)는 구문에 맞지 않고, most early는 틀린 형태.'),
X('이것은 우리가 지금까지 개발한 제품 중 가장 <b>혁신적인</b> 제품이다.', '<b>the most + 형용사 + 명사</b> → innovative(혁신적인).', 'innovate(동사), innovation(명사), innovatively(부사)는 명사 product를 꾸밀 수 없습니다.'),
X('새 프린터는 이전 모델보다 잉크를 <b>덜</b> 사용한다.', 'ink는 <b>불가산</b> + than → <b>less</b>.', 'fewer는 가산 복수용, little은 원급, least는 최상급이라 than과 쓸 수 없습니다.'),
]);
G('subjunctive', [
X('추가 질문이 <b>있으시면</b> 언제든지 제게 연락하세요.', '<b>If you should have</b> ~에서 if 생략 도치 → <b>Should you have</b>. 주절이 명령문인 것이 신호. 이메일 마무리 단골.', 'If는 뒤에 you have가 와야 하는데 조동사 자리와 맞지 않고(If you have도 가능하나 빈칸 하나로는 Should), Had·Were는 각각 과거완료·과거 가정 도치라 동사원형 have와 맞지 않습니다.'),
X('회사가 더 일찍 투자했더라면 더 많은 수익을 <b>냈을 텐데</b>.', 'If절 <b>had invested</b> → 가정법 과거완료 → 주절 <b>would have p.p.</b>', 'makes(직설법), would make(가정법 과거), had made(과거완료)는 짝이 맞지 않습니다.'),
X('교통 상황을 <b>알았더라면</b> 더 일찍 출발했을 텐데.', '주절 would have left → 가정법 과거완료. <b>If I had known</b>의 도치 → <b>Had I known</b>.', 'If는 뒤에 I known이 와서 오류, Should·Were는 과거완료 도치 형태가 아닙니다.'),
X('내가 <b>당신이라면</b> 그 일자리 제안을 받아들이겠어요.', '주절 would accept → 가정법 과거 → <b>If I were you</b>(be동사는 were).', 'am은 직설법, was being은 진행형, had been은 가정법 과거완료(주절 would have p.p.)입니다.'),
X('검토하실 수 있도록 수정된 계약서 사본을 <b>첨부합니다</b>.', '<b>보어 도치: Attached is + 주어</b>(~이 첨부되어 있다). 주어 a copy(단수) → is.', 'Attach(명령문)·Attaching·To attach는 도치 구문의 보어(과거분사)가 아닙니다.'),
X('새 디자인은 매력적일 <b>뿐 아니라</b> 매우 실용적이기도 하다.', '<b>Not only 문두 → 도치</b>: be동사 + 주어 → <b>is</b> the new design attractive.', 'it is는 도치가 안 됐고 주어 중복, does는 형용사 보어와 결합 불가, being은 정동사 아님.'),
X('오늘 자재를 받는다면 금요일까지 작업을 <b>끝낼 수 있을 텐데</b>.', 'If절 <b>received(과거)</b> → 가정법 과거 → 주절 <b>could + 동사원형</b>.', 'can finish(직설법), could have finished(가정법 과거완료), finished(과거)는 짝이 맞지 않습니다.'),
X('신제품에 대해 이렇게 긍정적인 반응을 본 적은 <b>드물다</b>.', '<b>부정어 Rarely 문두 → 조동사 + 주어 도치</b> → have we seen.', 'we have seen·we saw는 도치 미적용, seen we have는 어순 오류.'),
]);
G('adverb', [
X('화물이 <b>아직</b> 도착하지 않았다.', '<b>부정문 끝 → yet</b>(아직).', 'already는 긍정문, still은 부정문에서 not 앞에 위치(still has not arrived), soon은 "곧"이라 현재완료 부정과 맞지 않습니다.'),
X('<b>약</b> 300명이 연례 자선 행사에 참석했다.', '숫자(300) 앞 "대략" → <b>부사 Approximately</b>.', 'Approximate(형용사), Approximation(명사), Approximated(과거분사)는 숫자를 꾸밀 수 없습니다.'),
X('건물 내 흡연은 <b>엄격히</b> 금지되어 있다.', '<b>be + ___ + 과거분사(prohibited)</b> → 부사 strictly. strictly prohibited(엄격히 금지된)는 안내문 단골.', 'strict·stricter(형용사)와 strictness(명사)는 과거분사를 꾸밀 수 없습니다.'),
X('그 식당은 지하철역 근처에 <b>편리하게</b> 위치해 있다.', '<b>be + ___ + located</b> → 부사 conveniently.', 'convenient(형용사), convenience·conveniences(명사)는 be와 과거분사 사이에 올 수 없습니다.'),
X('박 씨는 <b>이미</b> 교육 과정을 마쳐서 월요일부터 일을 시작할 수 있다.', '<b>긍정 현재완료 → already</b>(이미).', 'yet은 부정·의문문, still은 "여전히"(완료와 어색), ever는 경험·의문문용.'),
X('새 매니저가 <b>곧</b> 도착할 예정이니 로비에서 기다려 주세요.', '동사 arrive를 꾸미는 부사 <b>shortly</b>(곧 = soon).', 'shortage(부족, 명사), short(짧은/부족한), shorten(줄이다, 동사)은 의미·품사 모두 맞지 않습니다.'),
X('김 씨는 국제법 전문가로 <b>높이</b> 평가받는다.', '<b>be + ___ + regarded</b> → 부사 <b>highly</b>(매우, 높이). highly regarded/recommended/qualified 빈출.', 'high는 "물리적으로 높이", higher는 비교급, height는 명사.'),
X('가격 인상에도 불구하고 그 제품에 대한 수요는 <b>여전히</b> 강하다.', '"여전히" 강하다 → <b>still</b>.', 'yet은 부정·의문문, already는 "이미 강하다"로 Despite 맥락과 어색, ever는 경험·의문문용.'),
]);
G('prep', [
X('모든 경비 보고서는 금요일<b>까지</b> 제출해야 한다.', '제출 = 한 번에 끝나는 동작 → <b>완료 기한 by</b>.', 'until은 계속(그때까지 쭉), since는 시작 시점, during은 기간 중.'),
X('그 매장은 휴일 주말 <b>동안</b> 문을 닫는다.', '<b>특정 기간 명사(the holiday weekend)</b> → during.', 'while은 접속사, for는 숫자 기간(for three days), within은 "~ 이내에".'),
X('구매 후 30일 <b>이내에</b> 환불 가능합니다.', '"~ 이내에" → <b>within</b> 30 days of purchase.', 'among은 셋 이상 사이, since는 시작 시점, until은 "~까지 계속".'),
X('기계를 사용하기 <b>전에</b> 안전 수칙을 읽어 주세요.', '"~ 전에" + 동명사(using) → 전치사 <b>prior to</b>(= before).', 'because of는 이유, instead는 부사(instead of로 써야 함), except는 "~을 제외하고".'),
X('최근 보고서<b>에 따르면</b> 매출이 15퍼센트 증가했다.', '"~에 따르면"(출처) → <b>According to</b>.', 'Instead of(~ 대신), In spite of(~에도 불구하고), Prior to(~ 전에)는 의미가 맞지 않습니다.'),
X('박물관은 주말에 오후 9시<b>까지</b> 문을 연다.', '열려 있는 상태가 <b>계속</b> → <b>until</b>. (remain open until ~)', 'by는 완료 기한, within은 "~ 이내에", for는 기간(for 9 hours).'),
X('실바 씨는 2015년<b>부터</b> 그 회사에서 일해 왔다.', '<b>현재완료 + 시작 시점(2015)</b> → since.', 'for는 기간(for ten years), during은 기간 명사, from은 from A (to B)로 현재완료와 단독으로 쓰지 않습니다.'),
X('새 정책은 전 부서<b>에 걸쳐</b> 적용될 것이다.', '"~ 전체에 걸쳐" → <b>throughout</b>. (apply to all departments도 가능하나 보기 중엔 throughout)', 'between은 둘 사이, among은 "~ 사이에(섞여)"라 적용 범위 표현에 부적절, beside는 "~ 옆에".'),
]);
G('coord', [
X('그 직책은 기술적 능력<b>과</b> 리더십 경험을 <b>모두</b> 요구한다.', '앞의 <b>both</b> → <b>and</b>(both A and B).', 'or는 either, nor는 neither, but은 not only와 짝입니다.'),
X('신용카드<b>나</b> 계좌 이체로 결제하실 수 있습니다.', '앞의 <b>either</b> → <b>or</b>.', 'and는 both, nor는 neither, but은 not only와 짝입니다.'),
X('매니저<b>도</b> 그의 비서<b>도</b> 논평할 수 <b>없었다</b>.', '앞의 <b>neither</b> → <b>nor</b>.', 'or는 either, and는 both, but은 not only와 짝입니다.'),
X('새 노트북은 이전 모델보다 가벼울 <b>뿐 아니라</b> 더 강력하다.', '앞의 <b>not only</b> → <b>but also</b>.', 'and·or·as well은 not only와 짝을 이루지 않습니다.'),
X('설문 조사를 빠르고 <b>정확하게</b> 작성해 주세요.', '<b>병렬 구조</b>: and 앞이 부사 quickly → 뒤도 <b>부사 accurately</b>. 등위접속사는 같은 품사·형태를 연결합니다.', 'accurate(형용사)·accuracy(명사)·more accurate(비교급 형용사)는 quickly와 병렬이 안 됩니다.'),
X('영업팀<b>도</b> 마케팅팀<b>도</b> 목표를 달성하지 <b>못했다</b>.', '뒤의 <b>nor</b> → <b>Neither</b>.', 'Either는 or, Both는 and, Not only는 but also와 짝입니다.'),
X('워크숍은 모든 직원에게 열려 있<b>지만</b> 등록이 필요하다.', '참석 가능 ↔ 등록 필요(제약) → <b>대조 but</b>.', 'or는 선택, nor는 부정문 연결, either는 접속사가 아니라 상관접속사의 앞 짝입니다.'),
X('인턴들은 데이터를 분석하는 법<b>뿐 아니라</b> 결과를 발표하는 법도 배울 것이다.', '뒤의 <b>but also</b> → <b>not only</b>.', 'both는 and, either는 or, neither는 nor와 짝입니다.'),
]);
G('det', [
X('<b>모든</b> 직원은 오리엔테이션에 참석해야 한다.', '<b>단수 명사(employee)</b> → Every.', 'All·Many·Several은 복수 명사(employees)와 씁니다.'),
X('고객들로부터 유용한 피드백을 <b>많이</b> 받았다.', 'feedback은 <b>불가산</b> → <b>much</b>.', 'many·a few·several은 가산 복수용입니다.'),
X('참가자들 <b>각자가</b> 수료증을 받았다.', '<b>Each of the + 복수 명사</b>. ※ Every of는 불가.', 'Every는 of와 결합 불가, Another는 of 구조로 쓰지 않으며, Much는 불가산용.'),
X('그 매장은 <b>다양한</b> 주방 가전제품을 판매한다.', '복수 명사 appliances 앞 → <b>various</b>(다양한).', 'every는 단수 명사, much·a little은 불가산 명사용입니다.'),
X('사무실은 다음 달에 새 <b>가구</b>를 구입할 것이다.', '<b>furniture는 불가산</b> → 복수형(-s)·부정관사(a) 불가.', 'furnitures·a furniture는 틀린 형태, furnishing은 "비품(주로 복수 furnishings)"으로 이 자리의 정답 아님.'),
X('공기 필터는 6<b>개월마다</b> 교체해야 한다.', '<b>every + 숫자 + 복수 명사</b>(~마다) → every six months.', 'month(단수)는 숫자 six와 맞지 않고, monthly(형용사/부사), month\'s(소유격)는 자리 오류.'),
X('오늘 밤 공연 표는 <b>몇 장</b>밖에 남지 않았으니 지금 예매하세요.', 'tickets(가산 복수) + "몇 장 남음" → <b>a few</b>. Only a few = 몇 장만.', 'a little·much·little은 불가산용입니다.'),
X('나가시는 길에 브로슈어를 <b>한 부 더</b> 가져가세요.', '<b>단수 가산명사(brochure)</b> 앞 → <b>another</b>(또 하나의, 다른 하나의).', 'other는 단수 가산명사 앞에 관사 없이 쓸 수 없고, others·the others는 대명사라 뒤에 명사를 둘 수 없습니다.'),
]);
}
