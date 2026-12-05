/* =========================================================
 * 100일 어휘 — Day 1~20
 * 형식: 단어|품사|뜻|예문 (예문 속 *표시*가 해당 단어)
 * 품사: n 명사, v 동사, a 형용사, ad 부사, p 전치사, c 접속사, ph 구
 * ========================================================= */
var VOCAB_DAYS = window.VOCAB_DAYS || [];
VOCAB_DAYS.push(
{ t: '사무 · 일반 업무', w: `
submit|v|제출하다|Please *submit* your report by Friday afternoon.
deadline|n|마감 기한|The *deadline* for the project has been extended to May 3.
assign|v|배정하다, 맡기다|The manager will *assign* each task to a team member.
colleague|n|동료|Ms. Lopez asked a *colleague* to review her presentation.
supervisor|n|상사, 감독관|Report any safety issues to your *supervisor* immediately.
document|n|서류, 문서|Please sign the *document* and return it to Human Resources.
organize|v|정리하다, 준비하다|Mr. Chen will *organize* the files before the audit.
complete|v|완료하다; 작성하다|All new employees must *complete* the online training.
attach|v|첨부하다|Please *attach* a copy of your receipt to the form.
reminder|n|상기시키는 것, 알림|This is a *reminder* that the office will close early today.` },
{ t: '회의 · 일정', w: `
agenda|n|의제, 안건|The first item on the *agenda* is the budget review.
postpone|v|연기하다|We had to *postpone* the meeting because of the storm.
schedule|n|일정, 예정표|The new *schedule* will be posted on the bulletin board.
attend|v|참석하다|More than 200 people will *attend* the conference.
conference|n|회의, 학회|The annual sales *conference* will be held in Busan.
minutes|n|회의록|Ms. Park took the *minutes* during the board meeting.
reschedule|v|일정을 변경하다|Could we *reschedule* our appointment for next Tuesday?
participant|n|참가자|Each *participant* will receive a name tag at the entrance.
adjourn|v|(회의를) 휴회하다, 끝내다|The chairperson decided to *adjourn* the meeting at noon.
convene|v|소집하다, 모이다|The committee will *convene* again next month.` },
{ t: '인사 · 채용', w: `
applicant|n|지원자|Each *applicant* must submit two letters of recommendation.
candidate|n|후보자|Mr. Ahmed is the strongest *candidate* for the position.
qualified|a|자격을 갖춘|We are looking for a *qualified* accountant.
resume|n|이력서|Please send your *resume* to the hiring manager.
position|n|직책, 일자리|The *position* requires at least five years of experience.
hire|v|고용하다|The company plans to *hire* ten new engineers this year.
interview|n|면접|Your *interview* is scheduled for 10 a.m. on Monday.
recruit|v|모집하다, 채용하다|The firm is trying to *recruit* recent graduates.
experience|n|경험, 경력|Previous sales *experience* is preferred but not required.
reference|n|추천서, 추천인; 참고|Please provide the contact details of one *reference*.` },
{ t: '마케팅 · 광고', w: `
advertise|v|광고하다|We will *advertise* the new product on social media.
campaign|n|캠페인, 운동|The advertising *campaign* increased sales by 20 percent.
promote|v|홍보하다; 승진시키다|The store will *promote* its summer collection next week.
launch|v|출시하다, 시작하다|The company will *launch* its new smartphone in June.
target|v|목표로 삼다, 겨냥하다|The advertisements *target* young professionals.
survey|n|설문 조사|According to the *survey*, most customers prefer online shopping.
competitor|n|경쟁자, 경쟁사|Our main *competitor* lowered its prices last month.
brand|n|상표, 브랜드|The *brand* is popular among teenagers.
strategy|n|전략|The new marketing *strategy* focuses on mobile users.
consumer|n|소비자|*Consumer* demand for electric cars is rising.` },
{ t: '재무 · 회계', w: `
budget|n|예산|The department has a limited *budget* for travel.
expense|n|비용, 경비|Keep all receipts for travel *expense* claims.
revenue|n|수익, 매출|Annual *revenue* rose by 12 percent last year.
invoice|n|송장, 청구서|Please pay the *invoice* within 30 days.
profit|n|이익, 수익|The company made a record *profit* this quarter.
reimburse|v|(비용을) 상환하다, 환급하다|The company will *reimburse* you for your travel costs.
account|n|계좌; 거래처; 설명|You can check your *account* balance online.
estimate|n|견적, 추정치|The contractor gave us an *estimate* for the repairs.
fiscal|a|회계의, 재정의|The *fiscal* year ends on March 31.
audit|n|회계 감사|The annual *audit* will take place in December.` },
{ t: '제조 · 생산', w: `
manufacture|v|제조하다|The factory will *manufacture* 5,000 units per day.
facility|n|시설|The new production *facility* opened in Ulsan.
equipment|n|장비, 설비|All *equipment* must be checked before use.
assemble|v|조립하다; 모으다|Workers *assemble* the parts on the second floor.
inspect|v|점검하다, 검사하다|Safety officers *inspect* the machines every week.
defective|a|결함이 있는|*Defective* items can be returned for a full refund.
capacity|n|수용력, 생산 능력|The plant is operating at full *capacity*.
production|n|생산|*Production* will increase after the new line is installed.
procedure|n|절차|Please follow the safety *procedure* carefully.
maintenance|n|유지 보수|The elevator is closed for routine *maintenance*.` },
{ t: '구매 · 물류 · 배송', w: `
shipment|n|수송, 배송품|The *shipment* is expected to arrive on Thursday.
deliver|v|배달하다|We *deliver* orders within two business days.
warehouse|n|창고|All products are stored in our main *warehouse*.
inventory|n|재고, 재고 목록|We take *inventory* at the end of every month.
supplier|n|공급업체|We are looking for a new *supplier* of paper products.
vendor|n|판매업체, 노점상|Each *vendor* must register before the fair.
purchase|v|구매하다|You can *purchase* tickets at the front desk.
track|v|추적하다|You can *track* your package on our website.
delay|n|지연|We apologize for the *delay* in shipping your order.
order|n|주문|Your *order* has been shipped and will arrive soon.` },
{ t: '출장 · 여행', w: `
itinerary|n|여행 일정표|Your travel *itinerary* has been sent to your e-mail.
reservation|n|예약|I would like to make a *reservation* for two nights.
accommodation|n|숙박 시설|The company will pay for your *accommodation* in London.
depart|v|출발하다|The flight will *depart* from Gate 12 at 7 p.m.
destination|n|목적지|Please confirm your final *destination* with the agent.
fare|n|(교통) 요금|The bus *fare* has increased to two dollars.
luggage|n|수하물, 짐|Please do not leave your *luggage* unattended.
boarding|n|탑승|*Boarding* will begin 30 minutes before departure.
round-trip|a|왕복의|A *round-trip* ticket to Tokyo costs $450.
excursion|n|짧은 여행, 견학|The hotel offers a free *excursion* to the old town.` },
{ t: '고객 서비스 · 쇼핑', w: `
complaint|n|불평, 항의|We received a *complaint* about the slow service.
refund|n|환불|You can get a full *refund* within 14 days.
exchange|v|교환하다|You may *exchange* the item for a different size.
warranty|n|품질 보증(서)|The laptop comes with a two-year *warranty*.
inquiry|n|문의|Thank you for your *inquiry* about our services.
satisfy|v|만족시키다|Our goal is to *satisfy* every customer.
receipt|n|영수증; 수령|Please keep your *receipt* as proof of purchase.
apologize|v|사과하다|We *apologize* for any inconvenience this may cause.
replacement|n|교체(품), 후임자|We will send you a *replacement* free of charge.
merchandise|n|상품|All *merchandise* is 20 percent off this weekend.` },
{ t: '시설 · 부동산', w: `
lease|n|임대차 계약|The *lease* on our office expires next year.
tenant|n|세입자|Each *tenant* receives one parking space.
property|n|부동산, 재산|The *property* is located near the city center.
renovate|v|개조하다, 보수하다|The hotel plans to *renovate* its lobby this spring.
landlord|n|집주인, 임대인|Please contact the *landlord* about the broken heater.
utility|n|(전기·수도 등) 공공요금, 설비|The rent does not include *utility* bills.
spacious|a|널찍한|The apartment has a *spacious* living room.
vacant|a|비어 있는|There is one *vacant* office on the third floor.
relocate|v|이전하다|The company will *relocate* its headquarters to Seoul.
residential|a|주거의|The new park is in a quiet *residential* area.` },
{ t: '계약 · 법률', w: `
contract|n|계약(서)|Please read the *contract* carefully before signing.
agreement|n|합의, 협정|The two companies reached an *agreement* last week.
negotiate|v|협상하다|We need to *negotiate* better terms with the supplier.
terms|n|조건, 조항|The *terms* of the contract are clearly stated.
renew|v|갱신하다|You can *renew* your membership online.
expire|v|만료되다|Your subscription will *expire* at the end of this month.
clause|n|(계약서의) 조항|A new *clause* was added to the agreement.
comply|v|(규정을) 따르다, 준수하다|All staff must *comply* with the new safety rules.
legal|a|법률의, 합법적인|Please consult our *legal* department before signing.
binding|a|구속력 있는|The agreement is *binding* on both parties.` },
{ t: 'IT · 기술', w: `
install|v|설치하다|A technician will *install* the new printer tomorrow.
software|n|소프트웨어|The accounting *software* will be updated tonight.
device|n|장치, 기기|Please turn off every electronic *device* during the flight.
access|n|접근, 이용 권한|Only managers have *access* to the database.
password|n|비밀번호|Change your *password* every three months.
malfunction|n|오작동, 고장|A *malfunction* in the system caused the delay.
upgrade|v|업그레이드하다, 개선하다|We plan to *upgrade* our computers next quarter.
technician|n|기술자|A *technician* will come to repair the copier.
compatible|a|호환되는|This charger is *compatible* with most smartphones.
download|v|다운로드하다|You can *download* the user manual from our website.` },
{ t: '교육 · 연수', w: `
training|n|교육, 연수|All new hires must attend safety *training*.
workshop|n|워크숍, 연수회|The *workshop* on leadership skills starts at 9 a.m.
session|n|(특정 활동) 시간, 회의|The afternoon *session* will focus on time management.
instructor|n|강사|The *instructor* has ten years of teaching experience.
register|v|등록하다|Please *register* for the seminar by June 10.
enroll|v|등록하다, 입학하다|Employees can *enroll* in free language courses.
certificate|n|증명서, 수료증|You will receive a *certificate* after completing the course.
seminar|n|세미나|The *seminar* will be held in Conference Room B.
orientation|n|오리엔테이션|New employees must attend the *orientation* on Monday.
material|n|자료; 재료|Training *material* will be handed out at the door.` },
{ t: '건강 · 의료', w: `
appointment|n|(진료 등의) 예약, 약속; 임명|I have a dental *appointment* at 3 p.m.
clinic|n|병원, 진료소|The *clinic* is open until 8 p.m. on weekdays.
prescription|n|처방(전)|You need a *prescription* to buy this medicine.
patient|n|환자|The doctor sees about 40 *patient* visits a day.
physician|n|내과 의사|Please consult your *physician* before starting the program.
symptom|n|증상|Fever is a common *symptom* of the flu.
pharmacy|n|약국|The *pharmacy* is located on the first floor.
checkup|n|건강 검진|Employees are offered a free annual *checkup*.
insurance|n|보험|Our health *insurance* covers dental care.
recover|v|회복하다|Mr. Kim is expected to *recover* fully within a week.` },
{ t: '행사 · 외식', w: `
banquet|n|연회|The awards *banquet* will be held at the Grand Hotel.
reception|n|환영회; 접수처|A *reception* will follow the opening ceremony.
cater|v|음식을 공급하다|Bella Kitchen will *cater* the company picnic.
venue|n|(행사) 장소|The *venue* can hold up to 500 guests.
host|v|주최하다|The city will *host* the international trade fair.
celebrate|v|기념하다, 축하하다|We will *celebrate* our 50th anniversary next month.
anniversary|n|기념일|The store is offering discounts to mark its *anniversary*.
refreshments|n|다과|*Refreshments* will be served during the break.
cuisine|n|요리(법)|The restaurant is famous for its Italian *cuisine*.
dine|v|식사하다|Guests can *dine* on the rooftop terrace.` },
{ t: '경영 · 전략', w: `
merger|n|합병|The *merger* of the two banks was announced yesterday.
acquire|v|인수하다, 획득하다|The company plans to *acquire* a smaller rival.
expand|v|확장하다|We intend to *expand* our business into Asia.
executive|n|임원, 경영진|The *executive* will meet with investors next week.
board|n|이사회|The *board* approved the new budget.
objective|n|목표|Our main *objective* is to increase market share.
implement|v|시행하다, 실행하다|The company will *implement* the new policy in July.
restructure|v|구조 조정하다|The firm decided to *restructure* its sales department.
headquarters|n|본사|The *headquarters* is located in Singapore.
subsidiary|n|자회사|The *subsidiary* handles all European sales.` },
{ t: '사내 공지 · 정책', w: `
policy|n|정책, 방침|The new travel *policy* takes effect next month.
announce|v|발표하다|The CEO will *announce* the results at the meeting.
notify|v|통지하다, 알리다|Please *notify* us of any change of address.
effective|a|효과적인; (법·규정이) 시행되는|The new rules will be *effective* from January 1.
regulation|n|규정, 규제|Every factory must follow strict safety *regulation* standards.
guideline|n|지침|Please read the *guideline* before writing your report.
mandatory|a|의무적인|Attendance at the meeting is *mandatory*.
memo|n|(사내) 메모, 회람|The *memo* explains the new parking rules.
revise|v|수정하다, 개정하다|We need to *revise* the budget before Friday.
approve|v|승인하다|The director must *approve* all overtime requests.` },
{ t: '업무 소통', w: `
respond|v|응답하다|Please *respond* to this e-mail by tomorrow.
confirm|v|확인하다|Could you *confirm* your reservation by phone?
forward|v|(메일 등을) 전달하다|I will *forward* the message to the sales team.
contact|v|연락하다|Please *contact* customer service for more information.
clarify|v|명확히 하다|Could you *clarify* the payment terms?
correspond|v|서신을 주고받다; 일치하다|We *correspond* with our overseas partners by e-mail.
convey|v|전달하다|Please *convey* my thanks to your team.
acknowledge|v|인정하다; 수신을 확인하다|Please *acknowledge* receipt of this letter.
discuss|v|논의하다|Let's *discuss* the proposal at lunch.
inform|v|알리다|We regret to *inform* you that the event has been canceled.` },
{ t: '영업 · 판매', w: `
client|n|고객, 의뢰인|Our *client* requested a meeting next week.
quote|n|견적(가)|Please send us a *quote* for 100 chairs.
discount|n|할인|Members receive a 10 percent *discount*.
deal|n|거래|We closed a big *deal* with a Japanese company.
commission|n|수수료; 위원회|Sales staff earn a *commission* on every sale.
representative|n|대표자, 직원|A sales *representative* will call you shortly.
potential|a|잠재적인|We met with several *potential* investors.
retail|n|소매|She has worked in *retail* for ten years.
wholesale|a|도매의|We offer *wholesale* prices on bulk orders.
quota|n|할당량|John exceeded his sales *quota* this month.` },
{ t: '성과 · 평가', w: `
performance|n|성과, 실적; 공연|Your *performance* will be reviewed every six months.
evaluate|v|평가하다|Managers *evaluate* employees at the end of the year.
achieve|v|달성하다|We worked hard to *achieve* our sales goals.
promotion|n|승진; 판촉|Ms. Grant received a *promotion* to senior manager.
improve|v|개선하다|We are always looking for ways to *improve* our service.
outstanding|a|뛰어난; 미지불된|She was praised for her *outstanding* work.
productivity|n|생산성|The new software increased *productivity* by 15 percent.
reward|n|보상|Employees receive a *reward* for good ideas.
recognize|v|인정하다, 표창하다|The company will *recognize* top performers at the banquet.
accomplishment|n|업적, 성취|Winning the award was a great *accomplishment*.` },
);
window.VOCAB_DAYS = VOCAB_DAYS;
