/* 상세 한국어 해설 — 문법 정리 확인 문제 (GRAMMAR[].qs) 1/2: 품사·수 일치·시제·태·준동사·분사·대명사·관계사 */
{
const X = XH.X;
const G = (id, list) => { const g = (typeof GRAMMAR !== 'undefined' ? GRAMMAR : []).find(x => x.id === id); if (g) XH.ov(g.qs, list, 1, 2, 3); };
G('pos', [
X('새 소프트웨어 덕분에 직원들은 보고서를 더 <b>효율적으로</b> 작성할 수 있다.', '<b>allow + 목적어 + to complete + 목적어(their reports)</b>로 구조가 완성된 뒤, 동사 complete를 꾸미는 <b>부사</b> 자리. more efficiently = 더 효율적으로(부사의 비교급).', 'efficient(형용사)는 동사를 꾸밀 수 없고, efficiency·efficiencies(명사)는 완전한 문장 뒤에 붙을 자리가 없습니다.'),
X('타나카 씨는 서울 학회에 참석하라는 상사의 <b>승인</b>을 받았다.', '타동사 received의 <b>목적어 → 명사</b> approval(승인). approval to do(~하라는 승인).', 'approve(동사), approving(동명사로 볼 수 있으나 "승인하는 것을 받다"는 의미 오류), approved(과거분사)는 목적어 자리에 부적절합니다.'),
X('고객들은 새로 디자인된 웹사이트가 이전 버전보다 훨씬 더 <b>유용하다고</b> 느꼈다.', '<b>find + 목적어(the redesigned website) + 형용사(목적격 보어)</b> 5형식. much more가 비교급 형용사를 이끕니다 → useful.', 'use(명사/동사)·usefulness(명사)는 "웹사이트 = 유용성"으로 어색하고, usefully(부사)는 목적격 보어가 될 수 없습니다.'),
X('마케팅팀은 금요일에 봄 캠페인 <b>제안서</b>를 발표할 것이다.', '<b>소유격 its 뒤 → 명사</b> proposal(제안, 제안서). present의 목적어이기도 합니다.', 'propose(동사), proposed(과거분사), proposing(동명사)은 소유격 뒤 명사 자리에 맞지 않습니다.'),
X('모든 지원서는 면접 일정이 잡히기 전에 <b>철저히</b> 검토되어야 한다.', '<b>be + ___ + 과거분사(reviewed)</b> → 부사 thoroughly. 수동태 사이 = 부사 자리.', 'thorough(형용사)·more thorough(비교급)는 과거분사를 꾸밀 수 없고, thoroughness(명사)는 자리가 없습니다.'),
X('벨턴 사는 <b>믿을 만한</b> 사무용 가구 공급업체로 알려져 있다.', '<b>관사 a + ___ + 명사(supplier)</b> → 형용사 reliable(믿을 만한).', 'rely(동사), reliably(부사), reliability(명사)는 명사 앞 수식 형용사 자리에 올 수 없습니다.'),
X('그 호텔은 일주일 넘게 머무는 투숙객에게 <b>경쟁력 있는</b> 요금을 제공한다.', '명사 rates를 꾸미는 <b>형용사</b> competitive(경쟁력 있는, 저렴한). competitive prices/rates/salary 빈출.', 'competitively(부사)는 명사 수식 불가, competition(명사, 경쟁)·compete(동사)는 자리에 맞지 않습니다.'),
X('CEO의 <b>부재</b>로 이사회가 연기되었다.', '<b>관사 the + ___ + 전치사 of</b> → 명사 absence(부재). due to(전치사)의 목적어.', 'absent(형용사), absently(부사, 멍하니), absented(동사 과거형)는 관사 뒤 명사 자리에 맞지 않습니다.'),
]);
G('agree', [
X('승인된 납품업체 <b>목록은</b> 분기마다 갱신된다.', '주어 = <b>The list(단수)</b>, of approved vendors는 수식어. 동사 앞 vendors(복수)에 속지 말고 머리 명사를 찾으세요 → is (updated).', 'are·were·have been은 vendors에 맞춘 복수형 함정입니다.'),
X('<b>모든</b> 직원은 5월 1일까지 안전 교육을 이수해야 <b>한다</b>.', '<b>Every + 단수 명사 → 단수 동사</b> is. be required to do(~하도록 요구되다).', 'are·were는 복수형, being은 정동사가 아닙니다. "모든"이라는 의미에 끌려 복수 동사를 고르지 마세요.'),
X('매니저는 각 팀원이 금요일까지 진행 보고서를 <b>제출하라고</b> 요청했다.', '<b>request + that + 주어 + (should) 동사원형</b> → submit. 주어가 단수(each team member)여도, 주절이 과거여도 원형.', 'submits(수 일치 함정), submitted(시제 일치 함정), submitting(정동사 아님)은 모두 오답.'),
X('<b>많은</b> 고객이 배송 지연에 대해 불만을 제기했다.', '<b>a number of + 복수 명사 = 많은</b> → 복수 동사 have (complained). ※ the number of(~의 수)는 단수.', 'has·was는 단수형, is + complained는 수동태라 의미 오류.'),
X('첨부된 양식을 <b>작성하여</b> 프런트 데스크에 제출해 주세요.', '<b>Please + 동사원형(명령문)</b> → complete. 뒤의 and return과 병렬(둘 다 원형).', 'completes는 3인칭 단수, completing·to complete는 명령문의 동사가 될 수 없습니다.'),
X('해외 시장으로 <b>확장하는 것이</b> 올해 회사의 핵심 목표<b>이다</b>.', '<b>동명사구 주어(Expanding into overseas markets)는 단수</b> → is. markets(복수)는 함정.', 'are·remain은 복수형, have been도 복수형입니다(remains였다면 가능).'),
X('모든 방문객이 입구에서 신분증을 <b>제시하는 것이</b> 필수적이다.', '<b>It is essential that + 주어 + (should) 동사원형</b> → show. essential, important, necessary, vital, imperative가 단서.', 'shows는 일반 수 일치 함정, showed는 시제 함정, will show는 당위 의미 아님.'),
X('회계 부서에서 일하는 직원들은 지난달 보너스를 <b>받았다</b>.', '주어 = The employees(복수), who work ~ department는 관계절 수식어. 시간 last month → 과거 <b>received</b>(과거형은 수 구분 없음).', 'receive·receives는 현재형이라 last month와 맞지 않고, receiving은 정동사가 아닙니다.'),
]);
G('tense', [
X('새 스마트폰 판매량은 3월에 출시된 <b>이후로</b> 꾸준히 <b>증가해 왔다</b>.', '<b>since + 과거 시점/과거절(it was launched)</b> → 주절은 <b>현재완료</b> have increased(주어 Sales 복수).', 'increase(현재), increased(과거), will increase(미래)는 "출시 이후 지금까지"를 표현하지 못합니다.'),
X('화물이 <b>도착하면</b> 김 씨가 물품을 검사할 것이다.', '<b>시간 부사절(When)에서는 미래 대신 현재</b> → arrives. 주절은 미래(will inspect).', 'will arrive는 부사절 미래(대표 오답), arrived는 과거, has arrive는 형태 오류입니다.'),
X('그 회사는 2주 <b>전에</b> 연례 보고서를 <b>발간했다</b>.', '<b>~ ago → 단순 과거</b> published. ago는 현재완료와 쓸 수 없습니다.', 'publishes(현재)·will publish(미래)는 시점 오류, has published는 ago와 함께 불가.'),
X('이사가 도착했을 무렵 회의는 이미 <b>끝나 있었다</b>.', '<b>By the time + 과거(arrived)</b> → 그 이전에 완료 = <b>과거완료</b> had already ended.', 'already ended(과거)는 선후 관계를 드러내지 못하고, has already ended는 현재 기준, will end는 미래.'),
X('파텔 씨는 다음 달 도쿄 지점을 <b>방문할 것이다</b>.', '<b>next month → 미래</b> will visit.', 'visited·has visited는 과거·완료, visits usually는 습관이라 다음 달이라는 특정 미래와 맞지 않습니다.'),
X('지난 10년간 핸리 모터스는 30개 이상의 신모델을 <b>출시해 왔다</b>.', '<b>Over the past ten years</b>(지난 10년간 → 지금까지) → <b>현재완료</b> has introduced.', 'introduces(현재), introduced(단순 과거), will be introducing(미래진행)은 기간 표현과 맞지 않습니다.'),
X('정비 직원들은 매주 월요일 아침 엘리베이터를 <b>점검한다</b>.', '<b>every Monday morning → 반복·습관 = 단순 현재</b>. staff는 집합적으로 복수 취급 가능 → inspect.', 'inspected는 과거, is inspecting은 지금 진행 중, will have inspected는 미래완료라 반복 습관과 맞지 않습니다.'),
X('올해 말까지 그 회사는 5개국에 사무소를 <b>열게 될 것이다</b>.', '<b>By + 미래 시점(the end of this year)</b> → 그때까지 완료 = <b>미래완료</b> will have opened.', 'opens·opened는 시점 불일치, had opened는 과거완료(과거 기준)라 미래 시점과 맞지 않습니다.'),
]);
G('voice', [
X('분기 보고서는 목요일까지 재무부에 <b>제출되어야</b> 한다.', '보고서는 "제출<b>되는</b>" 대상 + 뒤에 목적어 없이 to ~(전치사구) → 조동사 수동 <b>must be submitted</b>.', 'submit(능동)은 "보고서가 제출한다", submitting·have submitting은 조동사 뒤 형태 오류.'),
X('이 씨는 어젯밤 만찬에서 올해의 직원상을 <b>받았다</b>.', '<b>4형식 give의 수동</b>: (They gave Ms. Lee the award →) Ms. Lee <b>was given</b> the award. 수동태 뒤에 명사가 남는 구조.', 'gave는 "이 씨가 상을 주었다"로 의미 반대, giving은 정동사 아님, has give는 형태 오류.'),
X('새 지점은 업무 지구 한가운데에 <b>위치해 있다</b>.', '<b>be located in</b>(~에 위치하다)은 수동형으로 쓰는 표현.', 'locates·has located는 능동이라 목적어가 필요, is locating은 "(무언가의) 위치를 찾고 있다"는 의미.'),
X('새 시스템 설치 중에 몇 가지 문제가 <b>발생했다</b>.', '<b>occur(발생하다)는 자동사 → 수동태 불가</b> → occurred. 자동사: occur, happen, arise, take place, emerge, remain.', 'were occurred·have been occurred는 자동사를 수동태로 만든 오류, occurring은 정동사 아님.'),
X('위원회는 긴 논의 끝에 그 제안을 <b>승인했다</b>.', '빈칸 뒤 <b>목적어 the proposal</b> → 능동 approved.', 'was approved·has been approved는 수동이라 목적어를 가질 수 없고, approving은 정동사 아님.'),
X('모든 실험실은 최신 장비를 <b>갖추고</b> 있다.', '<b>be equipped with</b> ~(~을 갖추고 있다).', 'equipping(능동)은 목적어 필요, equip(원형)은 be 뒤 불가, equipment는 명사.'),
X('가르시아 씨는 지난주 연구팀장으로 <b>임명되었다</b>.', '<b>5형식 name A B(A를 B로 임명하다)의 수동</b> → A <b>be named</b> B. 수동태 뒤에 직책 명사(head)가 남습니다.', 'naming(능동)·name(원형)·to name은 was 뒤에 올 수 없습니다.'),
X('직원들은 항상 신분증을 착용<b>하도록 요구된다</b>.', '<b>be required to do</b>(~하도록 요구되다).', 'require(원형), requiring(능동, 목적어 필요), requirement(명사)는 are 뒤 수동 자리에 맞지 않습니다.'),
]);
G('verbal', [
X('그 회사는 내년에 베트남에 새 공장을 <b>열 계획이다</b>.', '<b>plan + to부정사</b> → to open. 미래 지향 동사(plan, want, hope, decide, agree, refuse, promise)는 to부정사.', 'open·opened는 동사 중복, opening은 plan의 목적어로 쓰지 않습니다.'),
X('이 프로젝트에서 함께 <b>일하기를</b> 고대합니다.', '<b>look forward to</b>의 to는 <b>전치사</b> → 동명사 working.', 'work는 to부정사로 착각한 함정, be working·worked는 형태 오류.'),
X('매니저는 회의를 다음 주로 <b>미루자고</b> 제안했다.', '<b>suggest + 동명사</b> → postponing. suggest to do는 틀린 표현!', 'to postpone은 대표 함정, postpone·postponed는 동사 중복.'),
X('새 시스템 덕분에 직원들은 온라인으로 근무 일정을 <b>확인할 수 있다</b>.', '<b>enable + 목적어 + to부정사</b>(~가 …할 수 있게 하다) → to check.', 'check(원형)는 enable 뒤 불가(사역동사가 아님), checking·checked도 구조 오류.'),
X('할인을 <b>받으려면</b> 고객은 회원 카드를 제시해야 한다.', '콤마 뒤에 완전한 문장 → 앞은 수식어. "~하기 위해"(목적) → <b>To qualify</b>. qualify for(~할 자격을 얻다).', 'Qualify(명령문)는 동사 중복, Qualified(과거분사)는 "자격을 갖춘 상태로"로 의미 어색, Qualification(명사)은 for와 맞지 않습니다.'),
X('킹스턴 은행은 훌륭한 고객 서비스를 <b>제공하는 데</b> 전념한다.', '<b>be committed to</b>의 to는 전치사 → providing.', 'provide는 to부정사 착각 함정, provided·be provided는 형태·의미 오류.'),
X('회의실에 개인 소지품을 <b>두지</b> 마세요.', '<b>avoid + 동명사</b> → leaving.', 'leave·left는 동사 중복, to leave는 avoid와 결합 불가.'),
X('오언스 씨는 생산 비용을 10퍼센트 <b>줄이려고</b> 노력했다.', '<b>명사 effort + to부정사</b>(~하려는 노력, 형용사적 용법). make an effort to do.', 'reduce·reduced는 동사 중복, reducing은 effort를 꾸미는 형태로 쓰지 않습니다.'),
]);
G('participle', [
X('계약서에 서명하기 전에 <b>첨부된</b> 서류를 검토해 주세요.', '서류는 "첨부<b>된</b>" 것 → 과거분사 attached.', 'attaching(능동 "첨부하는"), attach(동사), attachment(명사 — the attachment document는 명사 중복)는 오답.'),
X('워크숍 참석을 <b>원하는</b> 직원은 금요일까지 등록해야 한다.', 'Employees (who are) <b>wishing</b> to attend → 직원이 원하는 주체(능동) → 현재분사.', 'wished는 수동 의미 오류, wish·wishes는 동사 중복(문장 동사 should register).'),
X('고객들은 지원팀의 빠른 응대에 <b>만족했다</b>.', '사람이 만족을 "느끼는" 쪽 → <b>satisfied</b> with.', 'satisfying은 "(남을) 만족시키는", satisfy(원형)는 were 뒤 불가, satisfaction은 명사.'),
X('<b>자격을 갖춘</b> 지원자에게만 면접 연락을 드릴 것입니다.', '<b>qualified applicants</b>(자격 요건을 갖춘 지원자) — 채용 공고 단골 표현.', 'qualify(동사), qualifying(예선의/자격을 주는), qualification(명사)은 의미·품사 모두 맞지 않습니다.'),
X('설문 조사 결과는 꽤 <b>놀라웠다</b>.', '결과(사물)가 놀라움을 "<b>주는</b>" 쪽 → <b>surprising</b>.', 'surprised는 "결과가 놀란"으로 오류, surprise(명사/동사), surprisingly(부사)는 보어 자리에 맞지 않습니다.'),
X('1985년에 <b>설립된</b> 돌턴 인더스트리스는 세계적인 선도 기업이 되었다.', '분사구문의 의미상 주어 = 회사. 회사는 "설립<b>된</b>" 대상 + 뒤 목적어 없음 → <b>Founded</b>. found(설립하다)-founded-founded.', 'Found는 find의 과거형/설립하다의 원형으로 동사 중복, Founding은 능동, To found는 목적 의미 오류.'),
X('장비를 <b>작동할</b> 때는 항상 보호 장갑을 착용하세요.', '<b>접속사 When + 분사</b>. 뒤에 <b>목적어(the equipment)</b> → 능동 현재분사 operating.', 'operated는 수동이라 목적어 불가, operate(원형)는 접속사 뒤 주어 없이 불가, operation은 명사.'),
X('<b>수정된</b> 일정표가 내일 전 직원에게 배포될 것이다.', '일정은 "수정<b>된</b>" 것 → 과거분사 <b>revised</b>.', 'revising은 "수정하는 일정", revise·revises는 동사형이라 명사 수식 불가.'),
]);
G('pronoun', [
X('데이비스 씨는 고객 불만을 <b>직접</b> 처리하는 것을 선호한다.', '완전한 문장 끝에서 "직접, 스스로"를 강조 → <b>재귀대명사 himself</b>(강조 용법, 생략 가능).', 'he·him·his는 완전한 문장 뒤에 붙을 자리가 없습니다.'),
X('그 회사는 <b>자사</b> 본사를 싱가포르로 이전했다.', '명사 headquarters 앞 → <b>소유격 its</b>.', 'it\'s는 it is(대표 함정), it은 소유격이 아님, itself는 명사를 꾸밀 수 없습니다.'),
X('투어에 참여하고 싶은 <b>분들은</b> 로비에서 신청하세요.', '<b>Those who ~</b> = ~하는 사람들.', 'They who·These who는 쓰지 않고, Them은 주어 자리 불가.'),
X('리베라 씨는 비서에게 정오까지 파일을 <b>자기에게</b> 보내라고 했다.', '전치사 to 뒤 → 목적격 her. send의 의미상 주어는 assistant라 Ms. Rivera를 가리킬 때 재귀대명사가 아닌 her.', 'she는 주격, hers는 "그녀의 것", herself는 비서 자신을 가리키게 됩니다.'),
X('우리 제품 가격은 경쟁사 <b>제품의 가격</b>보다 낮다.', '앞의 <b>The price(단수)</b>를 반복하는 대신 → <b>that</b> of.', 'it은 of 수식을 받아 앞 명사를 대신하지 않고, those는 복수, one은 가산 단수명사 대용이지만 the price of ~ 비교에 쓰지 않습니다.'),
X('직원들은 교육에 <b>자기</b> 노트북을 가져오도록 권장된다.', '<b>소유격 + own</b> → their own.', 'they·them은 own 앞 불가, theirs는 소유대명사라 own과 결합 불가.'),
X('보고서는 어제가 마감이었지만 이토 씨는 오늘 아침에 <b>그것을</b> 완성했다.', 'completed의 목적어, the report(단수, 사물) → <b>it</b>.', 'its는 소유격, itself는 주어(Mr. Ito)와 다른 대상이라 불가, them은 복수.'),
X('두 후보자 중 한 명은 경력이 더 많고, <b>다른 한 명은</b> 기술 역량이 더 뛰어나다.', '<b>둘 중 one ~, the other ~</b>.', 'another는 "또 하나"(정해지지 않음), other는 단독 사용 불가, others는 복수.'),
]);
G('relative', [
X('최소 3년의 경력이 <b>있는</b> 지원자를 우대합니다.', '선행사 Applicants(사람) + 뒤에 바로 동사(have) → <b>주격 who</b>.', 'which는 사물, whose는 뒤에 명사 필요, what은 선행사 포함이라 선행사가 있으면 불가.'),
X('우리는 <b>제품이</b> 국제 기준을 충족하는 공급업체를 찾고 있다.', '빈칸 뒤 <b>무관사 명사(products) + 완전한 절</b> → 소유격 <b>whose</b>(공급업체의 제품).', 'who·which는 뒤에 이미 주어가 있어 자리가 없고, whom은 목적격.'),
X('세미나가 열릴 회의실에는 200석이 있다.', '선행사 The conference room(장소) + 뒤 절이 <b>완전</b>(수동태) → <b>관계부사 where</b>.', 'which는 불완전한 절이 와야 하고, what은 선행사 불가, who는 사람.'),
X('고객들이 가장 원하는 <b>것은</b> 빠른 배송이다.', '<b>선행사 없음</b> + want의 목적어가 빠진 불완전한 절 → <b>What</b>.', 'That(명사절)은 완전한 절 필요, Which는 선행사 필요, Who는 사람.'),
X('첸 씨가 작성한 그 보고서는 긍정적인 평가를 받았다.', '<b>콤마 뒤(계속적 용법)</b> + 사물 + 주어 빠짐 → <b>which</b>. that은 계속적 용법 불가!', 'that은 콤마 뒤 불가, what은 선행사 불가, who는 사람.'),
X('최고의 디자인을 <b>제출하는 사람은 누구든</b> 상을 받을 것이다.', '주어 자리 명사절 + submits의 주어가 빠짐 → <b>Whoever</b>(= Anyone who).', 'Whatever는 사물, Anyone은 뒤에 who가 필요(Anyone who submits), Who는 의문사로 "누가 제출하는지"가 되어 어색.'),
X('어제 제가 이야기를 나눈 매니저가 다시 전화드릴 겁니다.', '선행사 The manager(사람) + spoke with의 <b>목적어가 빠짐</b> → 목적격 whom.', 'which는 사물, whose는 뒤에 명사 필요, what은 선행사 불가.'),
X('<b>아무리</b> 바쁘더라도 고객 이메일에는 24시간 이내에 답장해 주세요.', '<b>However + 형용사/부사 + 주어 + 동사</b> = 아무리 ~해도(양보). 빈칸 뒤 형용사 busy가 단서.', 'Whatever는 명사 역할(무엇이든), Whenever는 "언제든", Although는 뒤에 바로 주어+동사가 와야 해서 busy you are 어순과 맞지 않습니다.'),
]);
}
