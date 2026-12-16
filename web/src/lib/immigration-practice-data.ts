import { franceResidenceItems, franceSources } from "./immigration-practice-fr";
import { spainResidenceItems, spainSources } from "./immigration-practice-es";
import { germanyNewZealandPracticeSets } from "./immigration-practice-de-nz";
import { canadaReadingQuestions, canadaReadingSources } from "./immigration-practice-canada";
import { greenCardQuestions, greenCardSources, usCivicsQuestions, usCivicsSources } from "./immigration-practice-us";
import { ukPracticeQuestions, ukPracticeSources, australianValuesQuestions, australianValuesSources } from "./immigration-practice-uk-au";

export type ImmigrationLocale = "en" | "ko";
type LocalizedText = Record<ImmigrationLocale, string>;

export interface ImmigrationPracticeQuestion {
  id: string;
  passage?: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  answerIndex: number;
  explanations: LocalizedText[];
  sourceUrl: string;
}

export interface ImmigrationPracticeSet {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  checkedOn: string;
  sources: { label: string; url: string }[];
  questions: ImmigrationPracticeQuestion[];
}

function text(en: string, ko: string): LocalizedText {
  return { en, ko };
}

const irccLanguage = "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html";
const petition = "https://travel.state.gov/content/travel/en/us-visas/immigrate/the-immigrant-visa-process/step-1-submit-a-petition.html";
const interviewPrep = "https://travel.state.gov/content/travel/en/us-visas/immigrate/the-immigrant-visa-process/step-10-prepare-for-the-interview.html";
const interview = "https://travel.state.gov/content/travel/en/us-visas/immigrate/the-immigrant-visa-process/step-10-prepare-for-the-interview/step-11-applicant-interview.html";
const afterInterview = "https://travel.state.gov/content/travel/en/us-visas/immigrate/the-immigrant-visa-process/step-10-prepare-for-the-interview/step-12-after-the-interview.html";
const ukTest = "https://www.gov.uk/life-in-the-uk-test";
const parliament = "https://www.parliament.uk/about/how/role/relations-with-other-institutions/parliament-government/";
const members = "https://www.parliament.uk/about/mps-and-lords/members/";
const commonBond = "https://immi.homeaffairs.gov.au/citizenship/test-and-interview/our-common-bond";
const values = "https://www.homeaffairs.gov.au/about-us/our-portfolios/social-cohesion/australian-values";
const citizenship = "https://immi.homeaffairs.gov.au/citizenship/what-does-it-mean";

const civicsPolicy = "https://www.uscis.gov/sites/default/files/document/policy-manual-updates/20251020-CivicsTest.pdf";
const civicsBank = "https://www.uscis.gov/sites/default/files/document/questions-and-answers/2025-Civics-Test-128-Questions-and-Answers.pdf";
const oldCivicsBank = "https://www.uscis.gov/sites/default/files/document/questions-and-answers/OoC_100_Questions_2008_Civics_Test_Large_V1_0.pdf";
const foundingDocs = "https://www.archives.gov/founding-docs";
const constitution = "https://www.archives.gov/founding-docs/constitution/what-does-it-say";

const additions: Record<string, Pick<ImmigrationPracticeSet, "questions" | "sources">> = {
  "canada-express-entry-reading": { questions: canadaReadingQuestions, sources: canadaReadingSources },
  "us-green-card-process": { questions: greenCardQuestions, sources: greenCardSources },
  "us-naturalization-civics-2025": { questions: usCivicsQuestions, sources: usCivicsSources },
  "life-in-the-uk-practice": { questions: ukPracticeQuestions, sources: ukPracticeSources },
  "australian-citizenship-values": { questions: australianValuesQuestions, sources: australianValuesSources },
};

const originalSets: ImmigrationPracticeSet[] = [
  {
    slug: "canada-express-entry-reading",
    title: text("Canada Express Entry English reading practice", "캐나다 Express Entry 영어 독해 연습"),
    description: text(
      "Read short English notices and work out what a candidate needs to do next. These original reading exercises help you prepare for an approved language test. They do not produce a language score for a permanent residence application.",
      "짧은 영어 안내문을 읽고 응시자가 다음에 해야 할 일을 찾아보세요. Express Entry 인정 언어시험 준비를 위한 자체 독해 연습입니다. 연습 점수를 영주권 신청용 언어 성적으로 제출할 수는 없습니다.",
    ),
    checkedOn: "2026-12-09",
    sources: [{ label: "IRCC · Express Entry language test results", url: irccLanguage }],
    questions: [
      {
        id: "ca-booking",
        passage: "Mina wants to use IELTS for Express Entry. She writes two appointments in her diary: General Training on Tuesday and Academic on Friday. She can keep only one appointment.",
        prompt: text("Which appointment fits Mina’s purpose?", "미나의 목적에 맞는 예약은 무엇인가요?"),
        options: [
          text("Friday, for Academic", "금요일 Academic"),
          text("Tuesday, for General Training", "화요일 General Training"),
          text("Either appointment, because both are IELTS", "둘 다 IELTS이므로 어느 예약이든 가능"),
        ],
        answerIndex: 1,
        explanations: [
          text("Academic is a different IELTS option. IRCC specifies General Training for Express Entry.", "Academic은 IELTS의 다른 유형입니다. IRCC는 Express Entry용 IELTS 유형으로 General Training을 지정합니다."),
          text("Tuesday is the General Training appointment. The test name and the version both matter when booking.", "화요일 예약이 General Training입니다. 예약할 때 시험 이름과 유형을 모두 확인해야 합니다."),
          text("The two entries share a brand but lead to different tests. Only the Tuesday entry has the required version.", "두 예약의 시험 브랜드는 같지만 유형이 다릅니다. 필요한 유형은 화요일 예약에만 있습니다."),
        ],
        sourceUrl: irccLanguage,
      },
      {
        id: "ca-condition",
        passage: "In his practice notes, Ravi writes: Enter the scores from your language report in your profile. Have the report number ready. If the online form asks for a test PIN, enter that as well.",
        prompt: text("Which action depends on a condition in Ravi’s notes?", "라비의 메모에서 특정 조건이 있을 때 하는 일은 무엇인가요?"),
        options: [
          text("Reading the scores on the report", "성적표에서 점수 확인하기"),
          text("Keeping the report number at hand", "성적표 번호를 준비해 두기"),
          text("Typing the test PIN into the form", "양식에 시험 PIN 입력하기"),
        ],
        answerIndex: 2,
        explanations: [
          text("The scores are needed to fill in the profile. The word “if” does not refer to reading them.", "프로필을 작성하려면 점수를 알아야 합니다. ‘if’는 점수 확인에 붙은 조건이 아닙니다."),
          text("The note tells Ravi to have the number ready before he sees the form’s requests.", "메모에서는 양식이 무엇을 요구하는지 보기 전에 번호를 준비해 두라고 합니다."),
          text("“If the online form asks” introduces the condition. The PIN is entered when the form requests it.", "‘If the online form asks’가 조건을 나타냅니다. 양식에서 요청할 때 PIN을 입력합니다."),
        ],
        sourceUrl: irccLanguage,
      },
      {
        id: "ca-validity",
        passage: "On the day Eva finishes her Express Entry profile, her language results are 23 months old. On her planned application date they will be 25 months old. Her checklist says the results must be under two years old at both steps.",
        prompt: text("Which line should Eva mark for a new plan?", "에바가 계획을 다시 세워야 하는 단계는 무엇인가요?"),
        options: [
          text("The application date, because the results will be too old then", "신청 예정일에는 성적이 너무 오래되므로 신청 단계"),
          text("The profile date, because 23 months is already two years", "23개월이 이미 2년이므로 프로필 작성 단계"),
          text("Neither date, because the profile preserves the scores", "프로필에 입력하면 성적이 계속 유효하므로 둘 다 해당 없음"),
        ],
        answerIndex: 0,
        explanations: [
          text("Twenty-five months is beyond two years. The results must still be valid when she submits the permanent residence application.", "25개월은 2년을 넘습니다. 영주권 신청서를 제출할 때에도 성적이 유효해야 합니다."),
          text("Two years is 24 months. At 23 months the results still meet the age condition for the profile.", "2년은 24개월입니다. 23개월 된 성적은 프로필 단계에서 기간 조건을 충족합니다."),
          text("The word “both” requires two checks. Entering scores in a profile does not stop the clock.", "‘both’는 두 시점 모두 확인하라는 뜻입니다. 프로필에 점수를 입력해도 유효기간은 계속 흐릅니다."),
        ],
        sourceUrl: irccLanguage,
      },
      {
        id: "ca-comparison",
        passage: "A study partner makes a chart for the Federal Skilled Trades Program. For English it shows CLB 5 for speaking and listening, and CLB 4 for reading and writing. Jo has CLB 4 in all four skills.",
        prompt: text("According to the chart, which pair still needs work to reach the minimum?", "표에 따르면 최소 기준에 도달하기 위해 더 준비해야 할 두 영역은 무엇인가요?"),
        options: [
          text("Reading and writing", "읽기와 쓰기"),
          text("Speaking and listening", "말하기와 듣기"),
          text("Speaking and writing", "말하기와 쓰기"),
        ],
        answerIndex: 1,
        explanations: [
          text("The chart gives 4 for each of these skills. Jo already has 4 in both.", "표에서 두 영역의 기준은 각각 4입니다. 조는 둘 다 이미 4를 받았습니다."),
          text("Both spoken-language skills need 5 on this chart. Each is one benchmark level above Jo’s current 4.", "이 표에서 말하기와 듣기의 기준은 각각 5입니다. 조의 현재 수준 4보다 각각 한 단계 높습니다."),
          text("Writing already meets its minimum of 4. The other skill below its minimum is listening.", "쓰기는 기준인 4를 충족합니다. 말하기 외에 기준에 못 미친 영역은 듣기입니다."),
        ],
        sourceUrl: irccLanguage,
      },
      {
        id: "ca-revision",
        passage: "Lee drafts a note: Everyone using Express Entry needs the same English level. After reading the program tables, Lee notices that one table lists a level for all four abilities and another separates the abilities into pairs.",
        prompt: text("Which revision best reflects what Lee found?", "어떤 문장으로 고쳐야 리가 확인한 내용이 가장 잘 드러나나요?"),
        options: [
          text("Compare only the highest score across the four abilities.", "네 영역에서 가장 높은 점수 하나만 비교한다."),
          text("Choose whichever program table gives the lowest level.", "기준이 가장 낮은 프로그램의 표를 고른다."),
          text("Find the relevant program, then check the level for each ability.", "해당 프로그램을 찾은 다음 각 영역의 기준을 확인한다."),
        ],
        answerIndex: 2,
        explanations: [
          text("The tables list abilities separately or group them under a common minimum. A best score alone cannot show whether each ability meets it.", "표에는 영역별 기준이나 여러 영역에 공통인 최저 기준이 나옵니다. 최고 점수 하나로 각 영역의 충족 여부를 판단할 수 없습니다."),
          text("Each table belongs to a specific program. A lower minimum from a different program does not change the relevant table.", "각 표는 특정 프로그램에 해당합니다. 다른 프로그램의 낮은 기준으로 해당 표를 바꿀 수 없습니다."),
          text("The program determines which table to read. Then the labels show whether a single minimum or different minima apply to the abilities.", "먼저 프로그램에 맞는 표를 고릅니다. 영역 이름을 보면 공통 기준인지 영역마다 기준이 다른지 알 수 있습니다."),
        ],
        sourceUrl: irccLanguage,
      },
    ],
  },
  {
    slug: "us-green-card-process",
    title: text("U.S. Green Card process check", "미국 영주권 절차 이해 연습"),
    description: text("Follow an overseas family-based immigrant visa case from petition to admission. These original scenarios teach the consular process. Other Green Card routes have their own instructions, and naturalization has a separate civics test.", "해외에서 가족 초청 이민비자를 신청하는 사례를 따라 청원부터 미국 입국까지 살펴보세요. 영사 절차를 이해하기 위한 자체 연습입니다. 다른 영주권 경로에는 별도 안내가 있으며 시민권 취득을 위한 귀화시험은 따로 있습니다."),
    checkedOn: "2026-12-09",
    sources: [
      { label: "U.S. Department of State · Submit a Petition", url: petition },
      { label: "U.S. Department of State · Interview Preparation", url: interviewPrep },
      { label: "U.S. Department of State · Applicant Interview", url: interview },
      { label: "U.S. Department of State · After the Interview", url: afterInterview },
    ],
    questions: [
      {
        id: "us-petitioner",
        prompt: text("Sofia is a U.S. citizen petitioning for her spouse abroad. Whose role is described by “petitioner” in this family case?", "미국 시민 소피아가 해외에 있는 배우자를 위해 청원을 냅니다. 이 가족 초청 사례에서 ‘petitioner’는 누구인가요?"),
        options: [
          text("Her spouse abroad", "해외에 있는 배우자"),
          text("The officer deciding the petition", "청원을 심사하는 담당자"),
          text("Sofia, who files for her spouse", "배우자를 위해 청원하는 소피아"),
        ],
        answerIndex: 2,
        explanations: [
          text("The spouse seeks the immigrant visa and is the beneficiary of this petition.", "배우자는 이민비자를 받으려는 사람으로 이 청원의 수혜자입니다."),
          text("USCIS reviews the petition. Reviewing a filing is different from submitting it for a relative.", "USCIS는 청원을 심사합니다. 가족을 위해 청원을 내는 역할과 심사하는 역할은 구분됩니다."),
          text("The petitioner submits the family petition. Here that is Sofia, the U.S. citizen spouse.", "청원인은 가족 초청 청원을 제출하는 사람입니다. 이 사례에서는 미국 시민인 소피아입니다."),
        ],
        sourceUrl: petition,
      },
      {
        id: "us-medical",
        prompt: text("A consulate sends instructions for the medical exam before an immigrant visa interview. Which appointment should the applicant arrange?", "영사관이 이민비자 면접 전 신체검사 안내를 보냈습니다. 어느 곳에 예약해야 하나요?"),
        options: [
          text("A physician authorized for that interview location", "해당 면접 지역의 지정 의사"),
          text("Any family doctor who knows the applicant well", "신청인을 잘 아는 주치의라면 누구든 가능"),
          text("A clinic chosen after the visa has been issued", "비자 발급 후 선택하는 병원"),
        ],
        answerIndex: 0,
        explanations: [
          text("The consular instructions identify approved panel physicians. The applicant must complete the required exam before the interview.", "영사 안내에서 지정 의사를 확인할 수 있습니다. 면접 전에 필요한 검사를 마쳐야 합니다."),
          text("Knowing the applicant’s medical history does not by itself make a doctor an approved panel physician.", "병력을 잘 안다는 사정만으로 그 의사가 지정 의사가 되지는 않습니다."),
          text("This exam is a preparation step for the interview. Waiting for visa issuance reverses the order.", "신체검사는 면접 준비 단계입니다. 비자 발급 때까지 기다리면 순서가 뒤바뀝니다."),
        ],
        sourceUrl: interviewPrep,
      },
      {
        id: "us-documents",
        prompt: text("An applicant uploaded a scan of a required birth certificate to the National Visa Center. What should they take to the immigrant visa interview as evidence of that record?", "신청인이 국립비자센터에 필수 출생증명서 스캔본을 올렸습니다. 면접에는 이 기록을 증명하기 위해 무엇을 가져가야 하나요?"),
        options: [
          text("A screenshot of the upload status", "업로드 상태 화면 캡처"),
          text("The original birth certificate or a certified copy", "출생증명서 원본 또는 인증된 사본"),
          text("An ordinary printout of the uploaded scan alone", "업로드한 스캔본을 일반 인쇄한 것만 지참"),
        ],
        answerIndex: 1,
        explanations: [
          text("A status screen may show a file was sent, but it does not authenticate the underlying civil record.", "상태 화면은 전송 여부를 보여 줄 수 있지만 그 신분관계 서류 자체를 증명하지 못합니다."),
          text("The interview instructions call for the original or a certified copy of civil documents previously submitted to NVC.", "면접 안내에 따르면 국립비자센터에 제출했던 신분관계 서류의 원본이나 인증된 사본을 지참해야 합니다."),
          text("Printing a scan does not turn it into an original or a certified copy.", "스캔본을 일반 인쇄해도 원본이나 인증된 사본이 되지는 않습니다."),
        ],
        sourceUrl: interviewPrep,
      },
      {
        id: "us-interview",
        prompt: text("At a U.S. consulate, an officer interviews an applicant who filed Form DS-260. What decision is the officer working toward?", "미국 영사관에서 담당자가 DS-260을 제출한 신청인과 면접합니다. 어떤 판단을 내리기 위한 절차인가요?"),
        options: [
          text("Whether the applicant has passed a citizenship civics exam", "시민권 공민시험에 합격했는지"),
          text("Whether the applicant may enter at a U.S. port of entry today", "오늘 미국 입국장에서 입국을 허가할지"),
          text("Whether the applicant qualifies for the immigrant visa", "신청인이 해당 이민비자 요건을 충족하는지"),
        ],
        answerIndex: 2,
        explanations: [
          text("This appointment concerns an immigrant visa. The citizenship civics test belongs to naturalization.", "이번 예약은 이민비자 면접입니다. 시민권 공민시험은 귀화 절차에서 다룹니다."),
          text("An entry inspection takes place at the port of entry, a later and separate step.", "입국 심사는 이후 미국 입국장에서 이루어지는 별도 단계입니다."),
          text("The consular officer interviews the applicant to assess eligibility for the visa being sought.", "영사는 면접을 통해 신청인이 신청한 이민비자의 요건을 충족하는지 심사합니다."),
        ],
        sourceUrl: interview,
      },
      {
        id: "us-admission",
        prompt: text("Luis receives an immigrant visa at a consulate and travels to the United States. When does he enter as a lawful permanent resident on this route?", "루이스는 영사관에서 이민비자를 받아 미국으로 갑니다. 이 경로에서 영주권자로 미국에 입국하는 시점은 언제인가요?"),
        options: [
          text("When he first books his flight", "항공권을 예약하는 시점"),
          text("When he is admitted on the immigrant visa at the port of entry", "입국장에서 이민비자로 입국 허가를 받는 시점"),
          text("Only when the plastic card arrives by mail", "실물 카드가 우편으로 도착하는 시점"),
        ],
        answerIndex: 1,
        explanations: [
          text("A reservation is a travel arrangement. It does not confer immigration status.", "항공권 예약은 여행 준비이며 체류 자격을 부여하지 않습니다."),
          text("The visa allows Luis to seek admission. Once admitted on it, he enters as a lawful permanent resident.", "루이스는 이민비자로 입국 심사를 받을 수 있습니다. 그 비자로 입국 허가를 받으면 영주권자로 입국합니다."),
          text("For this route the relevant event is admission. Delivery of the physical card documents the status later.", "이 경로에서 기준이 되는 사건은 입국 허가입니다. 실물 카드는 이후 그 신분을 증명합니다."),
        ],
        sourceUrl: afterInterview,
      },
    ],
  },
  {
    slug: "us-naturalization-civics-2025",
    title: text("U.S. naturalization civics practice · 2025 test", "미국 시민권 귀화 공민시험 연습 · 2025년판"),
    description: text("Use the 2025 civics materials if you filed Form N-400 on or after October 20, 2025. Earlier filers use the 2008 materials linked below. Try saying your answer aloud before looking at the choices. These original questions practise concepts for the oral test.", "N-400 귀화 신청서를 2025년 10월 20일 또는 그 이후에 제출했다면 2025년판, 그 전에 제출했다면 아래의 2008년판 자료를 사용하세요. 실제 공민시험은 구술 방식입니다. 자체 제작 문항의 보기를 읽기 전에 답을 소리 내어 말해 보세요."),
    checkedOn: "2026-12-09",
    sources: [
      { label: "USCIS · Policy update and filing date (PDF)", url: civicsPolicy },
      { label: "USCIS · 2025 civics question bank (PDF)", url: civicsBank },
      { label: "USCIS · 2008 civics materials for earlier filers (PDF)", url: oldCivicsBank },
      { label: "National Archives · America’s Founding Documents", url: foundingDocs },
      { label: "National Archives · The Constitution", url: constitution },
    ],
    questions: [
      {
        id: "usc-declaration",
        prompt: text("A museum visitor wants to read why the American colonies broke with Great Britain. Which founding document should the guide open?", "한 박물관 관람객이 미국 식민지들이 영국과 결별한 이유를 읽어 보고 싶어 합니다. 안내원이 펼쳐야 할 문서는 무엇인가요?"),
        options: [
          text("The Declaration of Independence", "독립선언서"),
          text("The U.S. Constitution", "미국 헌법"),
          text("The Bill of Rights", "권리장전"),
        ],
        answerIndex: 0,
        explanations: [
          text("The declaration sets out the case for separation from Britain. Its purpose helps distinguish it from the later Constitution.", "독립선언서는 영국으로부터 독립하는 이유를 밝힙니다. 이 목적을 알면 이후에 작성된 헌법과 구분할 수 있습니다."),
          text("The Constitution sets out how the federal government works. The case for independence appears in the declaration.", "헌법은 연방정부의 조직과 운영 방식을 정합니다. 독립의 이유는 독립선언서에서 확인할 수 있습니다."),
          text("The Bill of Rights contains the first ten constitutional amendments. It serves a different purpose from announcing independence.", "권리장전은 헌법의 첫 열 개 수정조항을 가리킵니다. 독립 선언과는 목적이 다릅니다."),
        ],
        sourceUrl: foundingDocs,
      },
      {
        id: "usc-courts",
        prompt: text("A federal case reaches the Supreme Court. Which branch of government is hearing the case?", "연방 사건이 연방대법원에 올라갔습니다. 이 사건을 심리하는 곳은 정부의 어느 부문인가요?"),
        options: [
          text("The legislative branch", "입법부"),
          text("The executive branch", "행정부"),
          text("The judicial branch", "사법부"),
        ],
        answerIndex: 2,
        explanations: [
          text("Congress makes federal laws. Hearing a court case is a judicial function.", "연방의회는 연방법을 제정합니다. 법정에서 사건을 심리하는 일은 사법부의 기능입니다."),
          text("The president heads the executive branch. The Supreme Court belongs to a separate branch.", "대통령은 행정부를 이끕니다. 연방대법원은 별도의 부문에 속합니다."),
          text("The Supreme Court sits at the top of the federal court system, which is the judicial branch.", "연방대법원은 사법부에 속하는 연방법원 체계의 최고 법원입니다."),
        ],
        sourceUrl: constitution,
      },
      {
        id: "usc-representation",
        prompt: text("One state has a much larger population than another. In which part of Congress are the two states guaranteed the same number of seats?", "한 주의 인구가 다른 주보다 훨씬 많습니다. 인구에 관계없이 두 주에 같은 수의 의석을 보장하는 곳은 연방의회에서 어디인가요?"),
        options: [
          text("The House of Representatives", "하원"),
          text("The Senate", "상원"),
          text("Both the House and the Senate", "하원과 상원 모두"),
        ],
        answerIndex: 1,
        explanations: [
          text("House representation reflects population. States are not guaranteed equal numbers of House seats.", "하원 의석은 인구를 반영합니다. 각 주에 같은 수의 하원 의석이 보장되지는 않습니다."),
          text("Each state elects two senators. Equal Senate representation gives small and large states the same number there.", "각 주는 상원의원 두 명을 선출합니다. 상원에서는 인구가 적은 주와 많은 주가 같은 수의 의석을 갖습니다."),
          text("Equal representation by state applies in the Senate. The two chambers use different rules.", "주별로 같은 수를 배정하는 곳은 상원입니다. 상원과 하원의 배분 원칙은 서로 다릅니다."),
        ],
        sourceUrl: civicsBank,
      },
      {
        id: "usc-amendments",
        prompt: text("A study card groups the first ten amendments to the Constitution under one heading. Which heading belongs there?", "학습 카드에 헌법의 첫 열 개 수정조항을 한데 묶었습니다. 어떤 제목이 알맞나요?"),
        options: [
          text("Bill of Rights", "권리장전"),
          text("Declaration of Independence", "독립선언서"),
          text("Preamble to the Constitution", "헌법 전문"),
        ],
        answerIndex: 0,
        explanations: [
          text("This name belongs to the first ten amendments. They protect rights in relation to government.", "권리장전은 첫 열 개 수정조항을 부르는 이름입니다. 이 조항들은 정부와의 관계에서 권리를 보호합니다."),
          text("The declaration explains the break with Britain. It predates the Constitution and its amendments.", "독립선언서는 영국과의 결별을 설명합니다. 헌법과 수정조항보다 먼저 작성됐습니다."),
          text("The preamble introduces the Constitution. It is separate from the amendments added to it.", "전문은 헌법의 서두입니다. 나중에 추가된 수정조항과 구분됩니다."),
        ],
        sourceUrl: foundingDocs,
      },
      {
        id: "usc-powers",
        prompt: text("A class diagram puts Congress, the presidency and the federal courts in separate boxes with arrows between them. What idea do the arrows help explain?", "수업 자료에 연방의회와 대통령, 연방법원을 별도의 상자에 넣고 서로 화살표로 연결했습니다. 이 화살표로 설명할 수 있는 원리는 무엇인가요?"),
        options: [
          text("Each branch represents a different group of states.", "각 부문이 서로 다른 주를 나누어 대표한다."),
          text("Every branch has exactly the same powers.", "세 부문의 권한이 완전히 같다."),
          text("Separate branches can check one another’s power.", "서로 분리된 부문이 다른 부문의 권력을 견제한다."),
        ],
        answerIndex: 2,
        explanations: [
          text("The boxes show different functions of the same federal government. They do not divide the states among branches.", "상자들은 같은 연방정부 안에서 서로 다른 기능을 보여 줍니다. 여러 주를 부문별로 나눠 표시한 것이 아닙니다."),
          text("The Constitution gives the branches distinct roles. Identical powers would miss that distinction.", "헌법은 각 부문에 서로 다른 역할을 부여합니다. 모두 권한이 같다고 하면 이 차이를 놓칩니다."),
          text("Power is divided so no single branch can dominate. The connections illustrate checks and balances.", "한 부문이 모든 권력을 독점하지 않도록 권한을 나눕니다. 화살표는 상호 견제와 균형을 보여 줍니다."),
        ],
        sourceUrl: constitution,
      },
    ],
  },
  {
    slug: "life-in-the-uk-practice",
    title: text("Life in the UK practice: Parliament and settlement", "영국 Life in the UK 연습 · 의회와 정착 요건"),
    description: text("Practise how Parliament represents residents, then check when an earlier test pass can be used. Some settlement or citizenship routes require the Life in the UK Test. Use the official Guide for New Residents for the full syllabus.", "영국 의회가 주민을 대표하는 방식과 기존 시험 합격을 활용하는 사례를 풀어보세요. 일부 영주 정착 또는 시민권 신청 경로에 Life in the UK Test가 필요합니다. 전체 시험 범위는 공식 Guide for New Residents에서 확인하세요."),
    checkedOn: "2026-12-09",
    sources: [
      { label: "GOV.UK · Life in the UK Test", url: ukTest },
      { label: "UK Parliament · Parliament and the Government", url: parliament },
      { label: "UK Parliament · Members of Parliament", url: members },
    ],
    questions: [
      {
        id: "uk-constituency",
        prompt: text("A resident wants her local MP to raise an issue. She supported a different party at the election. Who does her MP represent?", "한 주민이 지역 하원의원에게 현안을 제기하고 싶지만 선거에서는 다른 정당을 지지했습니다. 그 의원은 누구를 대표하나요?"),
        options: [
          text("Only residents who voted for the MP", "그 의원에게 투표한 주민만"),
          text("Everyone in the constituency", "그 선거구 주민 전체"),
          text("Only members of the MP’s party", "그 의원이 속한 정당의 당원만"),
        ],
        answerIndex: 1,
        explanations: [
          text("A secret ballot is not a test for representation. An MP’s constituency includes people with different votes.", "주민을 대표할 때 누구에게 투표했는지 따지지 않습니다. 선거구에는 서로 다른 후보를 지지한 주민들이 있습니다."),
          text("An MP represents the whole constituency, so she can raise her concern with the local MP.", "하원의원은 선거구 전체를 대표하므로 이 주민도 지역 의원에게 현안을 제기할 수 있습니다."),
          text("Party membership is not required to be represented by the constituency MP.", "지역 하원의원의 대표 대상이 되기 위해 그 정당의 당원일 필요는 없습니다."),
        ],
        sourceUrl: members,
      },
      {
        id: "uk-opposition",
        prompt: text("A party holds more Commons seats than any other party outside the Government. In what capacity does it question ministers?", "정부에 참여하지 않은 정당 가운데 하원 의석이 가장 많은 정당이 장관들에게 질의합니다. 이 정당의 지위는 무엇인가요?"),
        options: [
          text("The Official Opposition", "공식 야당(Official Opposition)"),
          text("The Cabinet", "내각(Cabinet)"),
          text("The civil service", "공무원 조직(civil service)"),
        ],
        answerIndex: 0,
        explanations: [
          text("The largest non-government party in the Commons forms the Official Opposition. Its frontbench team questions the Government’s ministers.", "하원에서 정부에 참여하지 않은 정당 중 의석이 가장 많은 정당이 공식 야당입니다. 이 정당의 지도부는 장관들에게 정부 정책에 대해 질의합니다."),
          text("The Cabinet consists of senior government ministers. A party outside the Government does not become the Cabinet by gaining opposition seats.", "내각은 정부의 주요 장관들로 구성됩니다. 정부 밖의 정당이 야당 의석을 많이 차지해도 내각이 되지는 않습니다."),
          text("Civil servants support the work of government departments in a non-political role. This question describes an elected political party.", "공무원은 정치적 중립을 지키며 정부 부처의 업무를 지원합니다. 사례에 등장한 것은 의석을 얻은 정당입니다."),
        ],
        sourceUrl: parliament,
      },
      {
        id: "uk-departments",
        prompt: text("One person wants help with a government-run service. Another wants a national policy debated in Parliament. Which pairing matches the tasks?", "한 사람은 정부 운영 서비스에 관해 안내가 필요하고 다른 사람은 국가 정책을 의회에서 논의하기를 원합니다. 두 사람에게 맞는 문의처를 순서대로 고르세요."),
        options: [
          text("A local MP for both, as MPs run all government services.", "모든 정부 서비스를 의원이 운영하므로 둘 다 지역 하원의원"),
          text("A minister’s department for both, because only ministers may raise concerns in Parliament.", "의회에서 현안을 제기할 수 있는 사람은 장관뿐이므로 둘 다 정부 부처"),
          text("The department responsible for the service, then a local MP.", "먼저 해당 정부 부처, 두 번째는 지역 하원의원"),
        ],
        answerIndex: 2,
        explanations: [
          text("MPs can raise issues, but the responsible department runs the service and provides information about it.", "의원은 문제를 제기할 수 있습니다. 서비스를 운영하고 안내하는 곳은 담당 정부 부처입니다."),
          text("Members of Parliament can represent local concerns and ask the Government to take action.", "의원도 지역 주민의 관심사를 대변하고 정부에 조치를 요구할 수 있습니다."),
          text("For information about a government service, start with its department. Residents can ask an MP to raise a policy issue in Parliament.", "정부 서비스 이용 안내는 담당 부처에서 확인합니다. 정책 사안을 의회에서 다뤄 달라는 요청은 지역 하원의원에게 할 수 있습니다."),
        ],
        sourceUrl: parliament,
      },
      {
        id: "uk-tax",
        prompt: text("Ministers announce a proposal for a new UK tax. What does the Government need before it can introduce the new tax?", "장관들이 영국의 새 세금 도입안을 발표했습니다. 정부가 실제로 새 세금을 도입하려면 무엇이 필요한가요?"),
        options: [
          text("Parliament’s agreement", "의회의 동의"),
          text("A press conference by the minister alone", "장관 단독 기자회견"),
          text("Approval from every local MP’s political party", "모든 지역 하원의원이 속한 각 정당의 승인"),
        ],
        answerIndex: 0,
        explanations: [
          text("Raising a new tax requires Parliament’s agreement. A government proposal is a step toward that decision.", "새 세금을 부과하려면 의회의 동의가 필요합니다. 정부의 제안은 그 결정에 이르는 한 단계입니다."),
          text("A press conference explains a proposal to the public. It does not provide parliamentary agreement.", "기자회견은 제안을 대중에게 알리는 자리입니다. 의회의 동의를 대신할 수 없습니다."),
          text("The requirement is agreement through Parliament. Separate approval by every party is not required.", "필요한 것은 의회의 동의입니다. 모든 정당에서 각각 승인을 받아야 하는 것은 아닙니다."),
        ],
        sourceUrl: parliament,
      },
      {
        id: "uk-prior-pass",
        prompt: text("Dana passed the Life in the UK Test for her settlement application. She is now preparing a citizenship application. What does GOV.UK say about taking this test again?", "데이나는 영주 정착 신청 때 Life in the UK Test에 합격했습니다. 이제 시민권을 신청하려 합니다. GOV.UK의 재응시 안내는 무엇인가요?"),
        options: [
          text("She must repeat it because the application has a different name.", "신청 이름이 달라졌으므로 다시 응시해야 한다."),
          text("She must take it again at a different centre.", "다른 시험장에서 다시 응시해야 한다."),
          text("The earlier pass means she does not have to take it again.", "기존 합격으로 이 시험에 다시 응시할 필요가 없다."),
        ],
        answerIndex: 2,
        explanations: [
          text("GOV.UK specifically gives settlement followed by citizenship as an example where the earlier pass counts.", "GOV.UK는 영주 정착 신청 후 시민권을 신청하는 경우를 기존 합격이 인정되는 사례로 듭니다."),
          text("A change of application does not create a requirement to pass at another centre.", "신청 종류가 바뀌어도 다른 시험장에서 다시 합격해야 하는 것은 아닙니다."),
          text("The previous pass meets this test requirement. She still needs to check the other conditions for her citizenship route.", "기존 합격으로 이 시험 요건은 충족합니다. 시민권 신청 경로의 다른 요건은 따로 확인해야 합니다."),
        ],
        sourceUrl: ukTest,
      },
    ],
  },
  {
    slug: "australian-citizenship-values",
    title: text("Australian citizenship practice: values in everyday life", "호주 시민권 시험 연습 · 일상 속 호주의 가치"),
    description: text("Work through original situations about equal opportunity, public decisions and individual freedoms. The Australian citizenship test is in English. Use the Korean explanations to check the reasoning, then try answering in English.", "기회균등과 공공 의사결정, 개인의 자유에 관한 자체 제작 상황 문제를 풀어보세요. 호주 시민권 시험은 영어로 진행됩니다. 한국어 해설로 판단 근거를 확인한 뒤 영어로 다시 연습해 보세요."),
    checkedOn: "2026-12-09",
    sources: [
      { label: "Home Affairs · Australian Citizenship: Our Common Bond", url: commonBond },
      { label: "Home Affairs · Australian values", url: values },
      { label: "Home Affairs · Learn about being an Australian citizen", url: citizenship },
    ],
    questions: [
      {
        id: "au-opportunity",
        prompt: text("Two people apply for one apprenticeship. Which selection method gives both a fair opportunity?", "두 사람이 한 자리뿐인 견습직에 지원했습니다. 두 지원자에게 공평한 기회를 주는 선발 방식은 무엇인가요?"),
        options: [
          text("Reserve the place for the applicant born locally.", "그 지역에서 태어난 지원자에게 자리를 배정한다."),
          text("Choose the applicant whose family has more influence.", "가족의 영향력이 큰 지원자를 선발한다."),
          text("Assess both against the same job-related skills.", "두 지원자를 같은 직무 역량 기준으로 평가한다."),
        ],
        answerIndex: 2,
        explanations: [
          text("Birthplace says nothing about ability to do this work. Preferring it over skills restricts opportunity by origin.", "출생지는 일을 해낼 능력을 보여 주지 않습니다. 능력보다 출생지를 앞세우면 출신에 따라 기회를 제한합니다."),
          text("Family influence gives an unrelated advantage. A fair opportunity lets applicants be considered on their abilities.", "가족의 영향력은 직무와 무관한 이점입니다. 공평한 기회는 지원자의 역량을 살펴 선발하는 데서 출발합니다."),
          text("A fair opportunity allows both people to show their skills. It does not require two people to receive the same job.", "같은 기준 아래 두 사람이 역량을 보여 줄 기회를 얻습니다. 공정한 기회가 두 사람 모두에게 채용을 보장한다는 뜻은 아닙니다."),
        ],
        sourceUrl: values,
      },
      {
        id: "au-association",
        prompt: text("Lena’s friends join a lawful cultural association. Lena would rather spend her time elsewhere. Which choice respects freedom of association?", "레나의 친구들이 합법적인 문화 단체에 가입했습니다. 레나는 다른 활동에 시간을 쓰고 싶습니다. 결사의 자유에 맞는 선택은 무엇인가요?"),
        options: [
          text("Lena can decide whether to join.", "레나가 가입 여부를 스스로 결정한다."),
          text("The majority of her friends can decide for her.", "친구들의 다수결로 레나의 가입을 결정한다."),
          text("Living nearby makes membership compulsory.", "단체 근처에 살면 반드시 가입해야 한다."),
        ],
        answerIndex: 0,
        explanations: [
          text("Freedom of association includes choosing to join a lawful group and choosing to stay out of it.", "결사의 자유에는 합법적인 단체에 가입할 자유와 가입하지 않을 자유가 모두 포함됩니다."),
          text("A vote among friends cannot take away someone’s individual choice about joining.", "친구들의 투표가 개인의 가입 선택권을 대신할 수는 없습니다."),
          text("Sharing a neighbourhood does not create compulsory membership in a cultural group.", "같은 지역에 산다는 이유로 문화 단체 가입 의무가 생기지는 않습니다."),
        ],
        sourceUrl: citizenship,
      },
      {
        id: "au-rule",
        prompt: text("A well-known public official says their position alone should excuse them from a law that applies to everyone. Which principle addresses that claim?", "유명 공직자가 자신의 지위만으로 누구에게나 적용되는 법을 지키지 않아도 된다고 주장합니다. 이 주장을 판단할 원칙은 무엇인가요?"),
        options: [
          text("A popular official can choose which laws apply.", "인기 있는 공직자는 적용받을 법을 고를 수 있다."),
          text("The rule of law also applies to public officials.", "법치 원칙은 공직자에게도 적용된다."),
          text("A personal promise is enough to replace the law.", "개인의 약속으로 법을 대신할 수 있다."),
        ],
        answerIndex: 1,
        explanations: [
          text("Popularity gives no individual a general exemption from the law.", "인기가 높다고 법 적용에서 일반적으로 면제되는 것은 아닙니다."),
          text("Officeholders as well as other people are subject to the law. Status alone does not place anyone above it.", "공직자도 다른 사람들과 함께 법의 적용을 받습니다. 지위만으로 누구도 법 위에 설 수 없습니다."),
          text("A promise by an official cannot set aside a law that applies to them.", "공직자 개인의 약속으로 자신에게 적용되는 법이 사라지지는 않습니다."),
        ],
        sourceUrl: values,
      },
      {
        id: "au-fair-go",
        prompt: text("After a flood, volunteers have time to deliver supplies to only a few households today. Which approach best reflects compassion for people in need?", "홍수 뒤 자원봉사자들은 오늘 몇 가구에만 물품을 전달할 수 있습니다. 어려움에 처한 사람을 배려하는 가치를 가장 잘 보여 주는 방식은 무엇인가요?"),
        options: [
          text("Start with the households that donated most to the group.", "봉사 단체에 가장 많이 기부한 가구부터 방문한다."),
          text("First serve households whose members the volunteers already know.", "자원봉사자들이 이미 알고 지내는 가구에 먼저 전달한다."),
          text("Ask which households most urgently need supplies and prioritise them.", "어느 가구에 물품이 가장 시급한지 확인해 우선 지원한다."),
        ],
        answerIndex: 2,
        explanations: [
          text("Past donations measure what someone gave. They do not show who currently needs help most.", "과거 기부액은 기부 실적을 보여 줄 뿐 지금 누구의 도움이 가장 시급한지는 알려 주지 않습니다."),
          text("Familiarity may make a delivery easier, but it leaves the needs of less familiar neighbours unexamined.", "아는 집에 전달하는 편이 수월할 수 있지만 낯선 이웃이 겪는 어려움도 살펴야 합니다."),
          text("The Home Affairs account of a fair go includes compassion for people in need. Looking at urgency puts that value into practice.", "호주 내무부는 ‘fair go’의 한 요소로 어려움에 처한 사람에 대한 배려를 듭니다. 지원의 시급성을 살펴 우선순위를 정하면 이 가치를 실천할 수 있습니다."),
        ],
        sourceUrl: values,
      },
      {
        id: "au-democracy",
        prompt: text("A group wants to change an Australian law. Which account best describes how citizens have a voice in making laws under parliamentary democracy?", "한 모임이 호주의 법을 바꾸고 싶어 합니다. 의회민주주의에서 시민이 입법에 의사를 반영하는 방식을 가장 잘 설명한 것은 무엇인가요?"),
        options: [
          text("Citizens elect representatives who consider laws in parliament.", "시민이 의회에서 법안을 심의할 대표를 선출한다."),
          text("A club vote automatically changes the law for everyone.", "모임의 투표로 모든 사람에게 적용되는 법이 자동으로 바뀐다."),
          text("An online poll result is itself an Act of Parliament.", "온라인 설문 결과가 그 자체로 의회 제정법이 된다."),
        ],
        answerIndex: 0,
        explanations: [
          text("Elections give citizens a voice through their representatives. Parliament considers and makes laws.", "선거를 통해 시민의 의사가 대표자에게 반영됩니다. 법안 심의와 입법은 의회가 담당합니다."),
          text("A group may agree on a proposal. Its internal vote does not enact national law.", "모임은 제안에 합의할 수 있지만 내부 투표로 국가의 법이 제정되지는 않습니다."),
          text("A poll can communicate opinions. It has not gone through the parliamentary lawmaking process.", "설문은 의견을 전달할 수 있지만 의회의 입법 절차를 거친 법은 아닙니다."),
        ],
        sourceUrl: values,
      },
    ],
  },
];

export const immigrationPracticeSets = [...originalSets.map(set => {
  const { questions, sources } = additions[set.slug];
  const originalUrls = new Set(set.sources.map(source => source.url));
  return {
    ...set,
    sources: [...set.sources, ...sources.filter(source => !originalUrls.has(source.url))],
    // Question and choice IDs are derived from the item's index and stay stable.
    questions: [...set.questions, ...questions],
  };
}), ...germanyNewZealandPracticeSets,
  {
    slug: 'france-residence-citizenship',
    title: text("France Long-Term Residence and Citizenship Practice", "프랑스 영주권·시민권 연습"),
    description: text("Study France’s long-term resident card, naturalisation by decree and civic exam requirements with 20 original English and Korean questions.", "프랑스 EU 장기거주자 카드, 법령에 의한 귀화와 시민시험 요건을 영어·한국어 자체 문항 20개로 연습하세요."),
    checkedOn: '2026-12-10',
    sources: franceSources,
    questions: franceResidenceItems,
  },
  {
    slug: 'spain-residence-citizenship',
    title: text("Spain Long-Term Residence and Citizenship Practice", "스페인 영주권·시민권 연습"),
    description: text("Study Spain’s long-term residence route, nationality by residence and the CCSE and DELE requirements with 20 original English and Korean questions.", "스페인 장기체류, 거주에 의한 국적 취득, CCSE·DELE 요건을 영어·한국어 자체 문항 20개로 연습하세요."),
    checkedOn: '2026-12-10',
    sources: spainSources,
    questions: spainResidenceItems,
  },
];
