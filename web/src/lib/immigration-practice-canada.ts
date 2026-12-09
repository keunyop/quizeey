import type { ImmigrationPracticeQuestion } from "./immigration-practice-data";

const ieltsReading = "https://ielts.org/organisations/ielts-for-organisations/test-types/ielts-general-training-test";
const celpipReading = "https://www.celpip.ca/celpip-general/";
const pteReading = "https://www.pearsonpte.com/pte-core/test-format/reading/";
const irccLanguage = "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html";

export const canadaReadingSources = [
  { label: "IELTS · General Training Reading", url: ieltsReading },
  { label: "CELPIP · General test format", url: celpipReading },
  { label: "Pearson · PTE Core Reading", url: pteReading },
  { label: "IRCC · Express Entry language test results", url: irccLanguage },
];

function text(en: string, ko: string) {
  return { en, ko };
}

export const canadaReadingQuestions: ImmigrationPracticeQuestion[] = [
  {
    id: "ca-reading-equipment-collection",
    passage: "Tool-library notice: Collect reservations at the main desk before 5 p.m. From 5 p.m. until closing, prepaid reservations go into the numbered lockers outside. Reservations with a balance due stay at the desk until it opens again.",
    prompt: text("Where should a member collect a prepaid reservation at 5:30 p.m., while the library is still open?", "도서관이 아직 문을 연 오후 5시 30분에 선결제한 예약 물품을 어디에서 찾아야 하나요?"),
    options: [
      text("At the main desk", "안내 데스크에서"),
      text("At the numbered lockers outside", "밖에 있는 번호가 붙은 보관함에서"),
      text("At the main desk the following day", "다음 날 안내 데스크에서"),
    ],
    answerIndex: 1,
    explanations: [
      text("The 5 p.m. cutoff has passed. The desk keeps unpaid reservations at this hour.", "오후 5시가 지났습니다. 이 시간에는 미결제 예약품이 안내 데스크에 남습니다."),
      text("The item is prepaid and the branch is still open, so the locker rule applies.", "선결제했고 도서관 운영 시간 안이므로 보관함 규정이 적용됩니다."),
      text("Waiting for the desk to reopen is the instruction for items with a balance due.", "데스크가 다시 열릴 때까지 기다리는 것은 미결제 예약품에 적용하는 안내입니다."),
    ],
    sourceUrl: ieltsReading,
  },
  {
    id: "ca-reading-workplace-session",
    passage: "Workshop bulletin: First-time volunteers attend an in-person orientation before joining the repair bench. Tuesday's session is full. Thursday's session has space and covers the same material. The Wednesday video call is a refresher for returning volunteers.",
    prompt: text("Which session can a new volunteer join this week to qualify for the repair bench?", "신규 자원봉사자가 수리 작업에 참여하기 위해 이번 주에 들을 수 있는 교육은 무엇인가요?"),
    options: [
      text("Thursday's orientation", "목요일 오리엔테이션"),
      text("Tuesday's orientation", "화요일 오리엔테이션"),
      text("Wednesday's video call", "수요일 화상 통화"),
    ],
    answerIndex: 0,
    explanations: [
      text("Thursday is an orientation with space available, so it meets both conditions.", "목요일에는 자리가 있는 오리엔테이션이 열려 두 조건을 모두 충족합니다."),
      text("Tuesday covers the right material, but the session is already full.", "화요일 교육의 내용은 맞지만 이미 정원이 찼습니다."),
      text("The Wednesday call is for people who have volunteered before.", "수요일 화상 통화는 기존 자원봉사자의 복습용입니다."),
    ],
    sourceUrl: ieltsReading,
  },
  {
    id: "ca-reading-measurement-heading",
    passage: "After the library shortened its afternoon opening hours, staff expected demand for study seats to fall. Entries fell, but the seats still filled just as quickly. The library had counted arrivals, not the time people spent inside. The staff began checking how many seats were occupied at regular intervals.",
    prompt: text("Which heading best captures the main idea?", "문단의 중심 내용을 가장 잘 담은 제목은 무엇인가요?"),
    options: [
      text("Why visitors now stay longer at the library", "방문자가 이제 도서관에 더 오래 머무는 이유"),
      text("How the library found room for more study seats", "도서관이 열람석을 더 마련한 방법"),
      text("Why the library changed how it measures demand for seats", "도서관이 열람석 수요 측정 방식을 바꾼 이유"),
    ],
    answerIndex: 2,
    explanations: [
      text("The passage does not establish that individual visits became longer or give a reason for longer visits.", "지문은 개인의 방문 시간이 길어졌는지 확인하거나 그 이유를 설명하지 않습니다."),
      text("The library changed what it measured. The passage says nothing about adding seats.", "도서관은 측정 항목을 바꿨습니다. 열람석을 추가했다는 내용은 없습니다."),
      text("The gap between fewer entries and full seats explains the move from counting arrivals to checking occupancy.", "입장 건수는 줄었지만 좌석이 가득 찼다는 차이 때문에 입장 집계에서 좌석 점유 확인으로 바꿨습니다."),
    ],
    sourceUrl: ieltsReading,
  },
  {
    id: "ca-reading-funding-not-given",
    passage: "The neighbourhood newsletter says the winter gear exchange moved from the school hall to the community centre. Donors may drop items off on Friday. The exchange opens to visitors at ten on Saturday.",
    prompt: text("What does the passage say about this statement? ‘The city pays for the exchange.’", "‘시가 교환 행사의 비용을 부담한다’는 진술에 대해 지문에서 알 수 있는 것은 무엇인가요?"),
    options: [
      text("The passage supports the statement", "지문이 진술을 뒷받침한다"),
      text("The passage gives no funding information", "지문에 비용 부담 주체가 나오지 않는다"),
      text("The passage contradicts the statement", "지문이 진술과 반대된다"),
    ],
    answerIndex: 1,
    explanations: [
      text("The venue is named, but the venue does not establish who paid for the event.", "장소는 나오지만 장소만으로 행사 비용을 누가 부담했는지 알 수 없습니다."),
      text("The notice covers the location and schedule. It leaves the source of funding open.", "안내문은 장소와 일정만 다룹니다. 비용 부담 주체는 밝히지 않습니다."),
      text("The passage would need to rule out city funding to contradict the statement.", "모순이 되려면 시가 비용을 부담하지 않았다는 내용이 있어야 합니다."),
    ],
    sourceUrl: ieltsReading,
  },
  {
    id: "ca-reading-storage-workflow",
    passage: "Warehouse update: Boxes marked INSPECT go to the inspection shelf when they arrive. During the renovation, the shelf has moved to a spot beside the dispatch door. The boxes still need inspection before they enter stock. Items marked RETURN go to the separate returns cage.",
    prompt: text("What has the renovation changed for boxes marked INSPECT?", "공사로 인해 INSPECT 표시가 붙은 상자의 처리에서 달라진 점은 무엇인가요?"),
    options: [
      text("The location of the inspection shelf", "검사 선반의 위치"),
      text("Whether the boxes enter stock before inspection", "상자를 검사보다 먼저 입고하는지 여부"),
      text("The use of the returns cage", "반품 보관 구역의 용도"),
    ],
    answerIndex: 0,
    explanations: [
      text("The shelf has moved beside the dispatch door during the work. The inspection sequence stays the same.", "공사 기간에는 검사 선반을 출고 문 옆으로 옮겼습니다. 검사 순서는 그대로입니다."),
      text("The update expressly requires inspection before the boxes enter stock.", "안내문은 상자를 입고하기 전에 검사해야 한다고 명시합니다."),
      text("The returns cage is for boxes marked RETURN, a different group.", "반품 보관 구역은 별도 분류인 RETURN 표시 상자용입니다."),
    ],
    sourceUrl: ieltsReading,
  },
  {
    id: "ca-reading-correspondence-referral",
    passage: "Hi Nari, you asked whether the community centre still has your umbrella. Found umbrellas go to the maintenance office on the same day. Lost keys stay at reception for one week. When you collect an umbrella, describe the handle so staff can match it to the correct item. Sal",
    prompt: text("What should Nari do to identify her umbrella?", "나리가 자신의 우산임을 확인하려면 어떤 행동을 해야 하나요?"),
    options: [
      text("Ask reception to check its one-week log", "안내 데스크에 일주일치 기록을 확인해 달라고 한다"),
      text("Ask maintenance to send it back to reception", "시설 관리 사무실에 우산을 안내 데스크로 돌려보내 달라고 한다"),
      text("Describe its handle at the maintenance office", "시설 관리 사무실에서 우산 손잡이의 특징을 설명한다"),
    ],
    answerIndex: 2,
    explanations: [
      text("The one-week rule refers to keys at reception, not to umbrellas.", "일주일 보관 규정은 안내 데스크에서 보관하는 열쇠에 관한 내용입니다."),
      text("The email directs umbrella collection to maintenance and gives no step involving transfer to reception.", "메일은 우산을 시설 관리 사무실에서 찾도록 안내하며, 안내 데스크로 옮기는 절차는 없습니다."),
      text("The email gives both the collection point and the detail staff use to tell umbrellas apart.", "메일은 우산을 찾아갈 장소와 직원이 우산을 구별하는 데 사용하는 특징을 모두 제시합니다."),
    ],
    sourceUrl: celpipReading,
  },
  {
    id: "ca-reading-replacement-credit",
    passage: "Hi Tomas, we cancelled your pottery class. You may move the booking to another class or take a credit. A transfer keeps the original booking name. A credit can be added to a different member's account if you include their membership number in your reply. Priya",
    prompt: text("Tomas wants his younger sister to use the value. What should he request?", "토마스가 여동생에게 결제한 금액을 쓸 수 있게 하려면 무엇을 요청해야 하나요?"),
    options: [
      text("A credit, with his younger sister's membership number in the reply", "답장에 여동생 회원번호를 적어 이용 크레딧을 요청한다"),
      text("A transfer with his younger sister named as the new attendee", "여동생을 새 수강자로 지정해 다른 수업으로 옮겨 달라고 한다"),
      text("A credit, with only the original class name in the reply", "답장에 기존 수업 이름만 적어 이용 크레딧을 요청한다"),
    ],
    answerIndex: 0,
    explanations: [
      text("Another member may receive the credit when Tomas supplies their membership number.", "토마스가 다른 회원의 회원번호를 보내면 그 사람 계정에 크레딧을 적립할 수 있습니다."),
      text("A transfer changes the class and keeps Tomas's name on the booking.", "다른 수업으로 옮기더라도 예약자는 토마스로 유지됩니다."),
      text("The class name does not identify the member who should receive the credit.", "수업 이름으로는 크레딧을 받아야 할 회원을 확인할 수 없습니다."),
    ],
    sourceUrl: celpipReading,
  },
  {
    id: "ca-reading-viewpoints-overlap",
    passage: "Jae wants the market to move outdoors for more seating and asks the town to add a covered waiting area. Lina wants to keep the market indoors to protect produce in bad weather. She also asks for a covered waiting area because the queue often stretches past the entrance.",
    prompt: text("Which change do both speakers support?", "두 사람이 모두 찬성하는 변경 사항은 무엇인가요?"),
    options: [
      text("Moving the market outside", "시장을 실외로 옮기는 것"),
      text("Keeping the market indoors", "시장을 실내에 유지하는 것"),
      text("Providing shelter for people who are waiting", "지붕이 있는 대기 공간을 마련하는 것"),
    ],
    answerIndex: 2,
    explanations: [
      text("Jae supports an outdoor market. Lina wants to keep it inside.", "재는 실외 이전을 지지하지만 리나는 실내 시장을 유지하고 싶어 합니다."),
      text("Lina supports keeping it inside. Jae proposes moving it outdoors.", "리나는 실내 유지를 지지하지만 재는 실외 이전을 제안합니다."),
      text("Both explicitly request a covered waiting area, with different reasons for their requests.", "요청 이유는 서로 다르지만 두 사람 모두 지붕이 있는 대기 공간을 명시적으로 요청합니다."),
    ],
    sourceUrl: celpipReading,
  },
  {
    id: "ca-reading-equipment-comparison",
    passage: "Room information: The Cedar Room seats eight and has a projector. The Maple Room seats twelve and has a whiteboard. The Birch Room seats ten and has both a projector and a whiteboard. An email asks for a room for nine participants with a projector so everyone can see the slides.",
    prompt: text("Which room meets the two requirements in the email?", "메일에 나온 두 가지 요건을 충족하는 방은 어디인가요?"),
    options: [
      text("Cedar Room", "Cedar Room"),
      text("Birch Room", "Birch Room"),
      text("Maple Room", "Maple Room"),
    ],
    answerIndex: 1,
    explanations: [
      text("Cedar has a projector, but its eight seats cannot accommodate nine people.", "Cedar에는 프로젝터가 있지만 좌석이 8개라 9명이 앉을 수 없습니다."),
      text("Birch fits nine people and has the projector needed for the slides.", "Birch에는 9명이 앉을 수 있고 슬라이드를 보여 줄 프로젝터도 있습니다."),
      text("Maple has enough seats, but the listing gives it a whiteboard without a projector.", "Maple에는 좌석이 충분하지만 장비 목록에는 화이트보드만 있고 프로젝터는 없습니다."),
    ],
    sourceUrl: celpipReading,
  },
  {
    id: "ca-reading-sentence-order",
    passage: "A. That temporary entrance will remain in use until the paint dries. B. Staff will direct visitors to the courtyard door during the work. C. The main entrance is being repainted on Monday.",
    prompt: text("Which order introduces the work and the temporary entrance before referring back to them?", "공사와 임시 출입구를 먼저 소개하고, 그다음 다시 언급하는 순서는 무엇인가요?"),
    options: [
      text("A → C → B", "A → C → B"),
      text("C → B → A", "C → B → A"),
      text("B → A → C", "B → A → C"),
    ],
    answerIndex: 1,
    explanations: [
      text("This order starts with 'That temporary entrance' before any entrance has been identified as temporary.", "어느 출입구가 임시인지 소개하기 전에 ‘그 임시 출입구’로 시작합니다."),
      text("C introduces the repainting. B names the substitute door during the work, and A refers to it.", "C가 도색 공사를 소개합니다. B가 공사 중 사용할 출입구를 알려 주고 A가 그 출입구를 다시 가리킵니다."),
      text("B begins with 'during the work' before C introduces the work.", "B가 ‘공사 중에’라는 말로 시작하지만 공사 내용은 뒤의 C에서 처음 등장합니다."),
    ],
    sourceUrl: pteReading,
  },
  {
    id: "ca-reading-concession",
    passage: "The route normally takes only fifteen minutes. ___, the footbridge is closed this week, and walkers will need about ten additional minutes for the detour.",
    prompt: text("Which connector completes the English passage?", "영어 지문의 빈칸에 들어갈 연결 표현은 무엇인가요?"),
    options: [
      text("Therefore", "Therefore (그러므로)"),
      text("For example", "For example (예를 들어)"),
      text("However", "However (그러나)"),
    ],
    answerIndex: 2,
    explanations: [
      text("'Therefore' would suggest the normal walking time caused the bridge closure.", "‘Therefore’를 쓰면 평소 도보 소요 시간이 다리 폐쇄의 원인이었다는 뜻이 됩니다."),
      text("The closure creates an exception to the normal time. It does not illustrate the usual fifteen-minute trip.", "다리 폐쇄는 평소 소요 시간에 대한 예외입니다. 평소 15분이 걸리는 사례는 아닙니다."),
      text("'However' signals the contrast between the normal time and this week's delay.", "‘However’는 평소 소요 시간과 이번 주의 지연을 대비해 줍니다."),
    ],
    sourceUrl: pteReading,
  },
  {
    id: "ca-reading-collocation",
    passage: "To make a claim for a missing parcel, enter the order number and describe where the courier said the parcel was left. When you have checked both details, ___ the claim using the button at the bottom of the form.",
    prompt: text("Which verb fits the meaning and the English phrase in the last sentence?", "마지막 문장의 뜻과 영어 표현에 모두 어울리는 동사는 무엇인가요?"),
    options: [
      text("submit", "submit (제출하다)"),
      text("receive", "receive (받다)"),
      text("collect", "collect (수거하다)"),
    ],
    answerIndex: 0,
    explanations: [
      text("You send in the completed claim by clicking the button. 'Submit a claim' expresses that action.", "버튼을 눌러 작성한 청구서를 보냅니다. ‘Submit a claim’은 그 행동을 뜻합니다."),
      text("A company could receive a claim. The instruction addresses the person sending it.", "회사라면 청구서를 받을 수 있습니다. 안내문은 청구서를 보내는 사람에게 하는 말입니다."),
      text("'Collect' fits picking up a parcel or gathering information, whereas the steps call for sending the form.", "‘Collect’는 택배를 찾거나 정보를 모으는 상황에 어울립니다. 여기서는 양식을 보내야 합니다."),
    ],
    sourceUrl: pteReading,
  },
  {
    id: "ca-reading-pilot-purpose",
    passage: "A café introduced a reusable cup trial. The manager had first planned to count the number of cups lent out. Staff pointed out that even a popular trial could use more cups overall if customers did not bring them back. The team decided to count returns as well before deciding whether to continue.",
    prompt: text("Why did the café add a count of cup returns?", "카페가 컵의 반납 건수를 추가로 세기로 한 이유는 무엇인가요?"),
    options: [
      text("To measure how many people wanted to borrow a cup for the first time", "처음으로 컵을 빌리려는 사람이 몇 명인지 알아보기 위해"),
      text("To see whether lent cups actually come back for reuse", "빌려준 컵이 재사용을 위해 실제로 돌아오는지 알아보기 위해"),
      text("To calculate how long each customer holds a cup", "고객마다 컵을 얼마나 오래 빌리는지 계산하기 위해"),
    ],
    answerIndex: 1,
    explanations: [
      text("The team already planned to count loans, and it did not mention tracking first-time borrowers.", "대여 건수는 이미 집계할 계획이었고, 처음 빌리는 사람을 추적한다는 언급은 없습니다."),
      text("The staff concern was unrecovered cups. Counting returns gives direct evidence about that concern.", "직원들은 컵이 돌아오지 않는 상황을 우려했습니다. 반납을 세면 그 우려를 실제로 확인할 수 있습니다."),
      text("A total return count says how many cups came back. It gives no record of the duration of each loan.", "총 반납 건수는 돌아온 컵의 수를 알려 줍니다. 개별 대여 시간은 기록하지 않습니다."),
    ],
    sourceUrl: pteReading,
  },
  {
    id: "ca-reading-planned-service",
    passage: "Elevator notice: The lift will close at 2 p.m. for a scheduled inspection. Please use the east entrance for step-free access to the main floor. Staff at reception can reschedule booked upstairs appointments for anyone unable to use the stairs.",
    prompt: text("What can a visitor do about a booked upstairs appointment if they cannot use the stairs?", "계단을 이용할 수 없는 방문자가 위층에 예약한 일정은 어떻게 조정할 수 있나요?"),
    options: [
      text("Ask reception to reschedule the appointment", "안내 데스크에 예약 일정을 바꿔 달라고 한다"),
      text("Use the east entrance to reach the upstairs rooms without stairs", "동쪽 출입구로 들어가 계단 없이 위층 방으로 간다"),
      text("Treat the appointment as automatically cancelled at 2 p.m.", "오후 2시에 예약이 자동으로 취소된 것으로 본다"),
    ],
    answerIndex: 0,
    explanations: [
      text("The last sentence expressly offers rescheduling for people who cannot take the stairs.", "마지막 문장은 계단을 이용할 수 없는 사람에게 일정 변경을 제공한다고 명시합니다."),
      text("The east entrance leads to the main floor without steps. The notice does not extend that access to upper floors.", "동쪽 출입구를 이용하면 계단 없이 주 출입층에 들어갈 수 있습니다. 안내문은 위층까지 그렇게 갈 수 있다고 하지 않습니다."),
      text("Two o'clock is the lift closure time. The notice gives no automatic cancellation rule.", "오후 2시는 승강기 이용이 중단되는 시각입니다. 예약이 자동으로 취소된다는 규정은 없습니다."),
    ],
    sourceUrl: ieltsReading,
  },
  {
    id: "ca-reading-averaged-score-condition",
    passage: "Asha's study notes summarize an IRCC instruction. When a disability prevents someone from completing part of a language test, the person's test organization may supply an averaged score for the missed ability. If it does not, the notes refer the reader to IRCC's language averaging tool.",
    prompt: text("In the situation described, what resource do the notes point to when the test organization gives no averaged score?", "지문에서 시험 주관 기관이 평균 환산 점수를 제공하지 않으면 어느 자료를 이용하라고 메모에 적혀 있나요?"),
    options: [
      text("An average from a friend's test report", "친구의 성적표에 적힌 평균 점수"),
      text("The IRCC language averaging tool", "IRCC 언어 점수 평균 환산 도구"),
      text("A practice score from an online quiz", "온라인 퀴즈의 연습 점수"),
    ],
    answerIndex: 1,
    explanations: [
      text("The notes never suggest using another person's test scores.", "메모는 다른 사람의 시험 점수를 사용하라고 안내하지 않습니다."),
      text("For this situation, the notes name the IRCC tool as the next resource. The link gives the official instructions.", "이 상황에서 메모가 다음 단계의 자료로 안내하는 것은 IRCC 도구입니다. 링크에서 공식 안내를 확인할 수 있습니다."),
      text("The notes point to the named IRCC tool. A quiz practice score cannot answer this instruction.", "메모가 안내하는 자료는 명시된 IRCC 도구입니다. 퀴즈 연습 점수는 이 지시의 답이 될 수 없습니다."),
    ],
    sourceUrl: irccLanguage,
  },
];
