import type { ImmigrationPracticeQuestion } from "./immigration-practice-data";

type Translation = [en: string, ko: string];
type ExplainedOption = [option: Translation, reason: Translation];

function localized([en, ko]: Translation) {
  return { en, ko };
}

function question(
  id: string,
  sourceUrl: string,
  prompt: Translation,
  answerIndex: number,
  answers: [ExplainedOption, ExplainedOption, ExplainedOption],
): ImmigrationPracticeQuestion {
  return {
    id,
    sourceUrl,
    prompt: localized(prompt),
    answerIndex,
    options: answers.map(([option]) => localized(option)),
    explanations: answers.map(([, reason]) => localized(reason)),
  };
}

const scottishPowers = "https://www.parliament.scot/about/how-parliament-works/devolved-and-reserved-powers";
const crownCourt = "https://www.judiciary.uk/courts-and-tribunals/crown-court/";
const generalElection = "https://www.parliament.uk/about/how/elections-and-voting/voting-systems/";
const billOfRights = "https://www.parliament.uk/about/living-heritage/evolutionofparliament/parliamentaryauthority/revolution/overview/billofrights/";
const hastings = "https://www.english-heritage.org.uk/visit/places/1066-battle-of-hastings-abbey-and-battlefield/history-and-stories/history/";
const armada = "https://armada.parliament.uk/history.html";
const abolition = "https://heritagecollections.parliament.uk/stories/the-transatlantic-slave-trade/";
const nhs = "https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/coll-9-health1/health-01/nhs-act-page-2/";
const blitz = "https://www.iwm.org.uk/sites/default/files/press-release/Battle_of_Britain_and_Blitz_Factsheet.pdf#page=5";
const remembrance = "https://www.ashford.gov.uk/your-community/history-and-heritage/remembrance-day/";
const stAndrew = "https://www.legislation.gov.uk/asp/2007/2/pdfs/asp_20070002_en.pdf#page=1";
const gunpowderPlot = "https://www.parliament.uk/about/faqs/house-of-commons-faqs/gunpowder-plot/";
const civilWars = "https://www.nam.ac.uk/explore/british-civil-wars";
const hansard = "https://hansard.parliament.uk/";
const testDay = "https://www.gov.uk/life-in-the-uk-test/what-happens-test";

export const ukPracticeSources = [
  { label: "Scottish Parliament · Devolved and reserved powers", url: scottishPowers },
  { label: "Courts and Tribunals Judiciary · Crown Court", url: crownCourt },
  { label: "UK Parliament · Voting systems", url: generalElection },
  { label: "UK Parliament · Bill of Rights", url: billOfRights },
  { label: "English Heritage · Battle of Hastings", url: hastings },
  { label: "UK Parliament · Spanish Armada", url: armada },
  { label: "UK Parliament · Abolition and the British slave trade", url: abolition },
  { label: "UK Parliament · The 1946 NHS Act", url: nhs },
  { label: "Imperial War Museums · The Blitz", url: blitz },
  { label: "Ashford Borough Council · Remembrance Day", url: remembrance },
  { label: "UK Legislation · St Andrew’s Day", url: stAndrew },
  { label: "UK Parliament · The Gunpowder Plot", url: gunpowderPlot },
  { label: "National Army Museum · British Civil Wars", url: civilWars },
  { label: "UK Parliament · Hansard", url: hansard },
  { label: "GOV.UK · What happens at the test", url: testDay },
];

export const ukPracticeQuestions: ImmigrationPracticeQuestion[] = [
  question("uk-scotland-education", scottishPowers,
    ["A briefing for new residents lists issues on which the Scottish Parliament can make law. Which issue belongs on that list?", "새로 이주한 주민을 위한 안내문에 스코틀랜드 의회가 법을 만들 수 있는 분야를 적으려 합니다. 어떤 분야가 해당하나요?"], 1, [
      [["Defence of the UK", "영국 국방"], ["Defence is reserved to the UK Parliament.", "국방은 영국 의회에 유보된 권한입니다."]],
      [["School education in Scotland", "스코틀랜드의 학교 교육"], ["Education is devolved. The Scottish Parliament can legislate for Scotland in this area.", "교육은 이양된 분야입니다. 스코틀랜드 의회는 이 분야에서 스코틀랜드에 적용되는 법을 만들 수 있습니다."]],
      [["Immigration to the UK", "영국으로의 이민"], ["Immigration is reserved even when an applicant plans to live in Scotland.", "신청자가 스코틀랜드에 살 계획이더라도 이민은 영국 의회에 유보된 분야입니다."]],
    ]),
  question("uk-jury-verdict", crownCourt,
    ["In a criminal trial with a jury in the Crown Court of England and Wales, who decides whether the defendant is guilty after hearing the evidence?", "잉글랜드·웨일스의 형사법원(Crown Court)에서 배심원이 참여하는 재판이 열렸습니다. 증거를 들은 뒤 피고인의 유무죄를 판단하는 사람은 누구인가요?"], 2, [
      [["The judge", "판사"], ["The judge directs the jury on the law and handles sentencing after a conviction.", "판사는 배심원에게 법을 설명하고 유죄 판결이 나면 형을 정합니다."]],
      [["The prosecutor", "검사"], ["The prosecution presents its case for the jury to assess.", "검사는 공소사실을 입증할 자료를 제시하고, 배심원이 이를 검토합니다."]],
      [["The jury", "배심원단"], ["Jurors weigh the evidence and return the verdict.", "배심원단은 증거를 검토해 유무죄 평결을 내립니다."]],
    ]),
  question("uk-vote-plurality", generalElection,
    ["In a mock UK general election, three candidates in one constituency receive 41%, 35% and 24% of the votes. Who wins under first past the post?", "영국 총선 모의 개표에서 한 선거구의 후보 세 명이 각각 41%, 35%, 24%를 득표했습니다. 단순 최다 득표제에서는 누가 당선되나요?"], 0, [
      [["The candidate on 41%", "41%를 득표한 후보"], ["The candidate with the most votes in the constituency wins. A share above 50% is unnecessary.", "선거구에서 가장 많은 표를 얻은 후보가 당선됩니다. 과반 득표는 필요하지 않습니다."]],
      [["No one until a runoff is held", "결선투표 전에는 당선자 없음"], ["This voting system gives the seat to the leading candidate after the count, without a runoff.", "이 제도는 개표 결과 최다 득표 후보에게 의석을 주며 결선투표를 하지 않습니다."]],
      [["A candidate chosen by the national vote", "전국 득표로 정해진 후보"], ["Each constituency counts its local votes to decide who takes that seat.", "각 선거구는 해당 지역의 표를 집계해 그 의석을 맡을 후보를 정합니다."]],
    ]),
  question("uk-bill-of-rights-1689", billOfRights,
    ["A museum label describes rules limiting the Crown and protecting proceedings in Parliament. Which document belongs with the label dated 1689?", "박물관 설명문이 왕권을 제한하고 의회의 활동을 보호한 규칙을 소개합니다. 1689년이라는 날짜에 맞는 문서는 무엇인가요?"], 1, [
      [["The Union legislation of 1707", "1707년 연합 법률"], ["The union legislation came later and united England and Scotland in a single kingdom.", "연합 법률은 그보다 뒤에 제정됐으며 잉글랜드와 스코틀랜드를 하나의 왕국으로 합쳤습니다."]],
      [["The Bill of Rights", "권리장전"], ["The 1689 Bill of Rights set out constitutional limits on royal power and protected parliamentary freedoms.", "1689년 권리장전은 왕권의 헌법적 한계를 정하고 의회의 자유를 보호했습니다."]],
      [["Magna Carta", "마그나 카르타"], ["Magna Carta dates back to 1215, several centuries before this document.", "마그나 카르타는 1215년의 문서로, 여기서 찾는 문서보다 몇 세기 앞섭니다."]],
    ]),
  question("uk-hastings-conquest", hastings,
    ["An exhibition labels a site as the place where Harold II lost in 1066. Which event should the next panel describe?", "전시에서 1066년 해럴드 2세가 패배한 전투지를 소개합니다. 다음 패널에 이어질 사건은 무엇인가요?"], 0, [
      [["William of Normandy’s conquest of England", "노르망디의 윌리엄이 잉글랜드를 정복함"], ["William defeated Harold at Hastings and was crowned later that year.", "윌리엄은 헤이스팅스에서 해럴드를 물리쳤고 같은 해 왕위에 올랐습니다."]],
      [["The defeat of the Spanish Armada", "스페인 무적함대의 패배"], ["The Armada campaign took place in 1588.", "스페인 무적함대 원정은 1588년에 있었습니다."]],
      [["The Glorious Revolution", "명예혁명"], ["The Glorious Revolution belongs to the late 1600s.", "명예혁명은 1600년대 후반의 사건입니다."]],
    ]),
  question("uk-armada-tapestries", armada,
    ["A guide to the history of Parliament’s Armada tapestries mentions a fleet sent against England in 1588. Where did that fleet come from?", "의회의 무적함대 태피스트리 역사를 소개하는 안내문이 1588년에 잉글랜드를 공격하러 온 함대를 언급합니다. 어느 나라의 함대였나요?"], 2, [
      [["France", "프랑스"], ["France was not the power that launched the Armada expedition described here.", "여기서 말하는 무적함대 원정을 시작한 나라는 프랑스가 아닙니다."]],
      [["The Dutch Republic", "네덜란드 공화국"], ["Dutch resistance was part of the European conflict, but the invading fleet belonged to another power.", "네덜란드의 저항은 당시 유럽 분쟁의 일부였지만 침공 함대는 다른 나라의 것이었습니다."]],
      [["Spain", "스페인"], ["Philip II of Spain sent the fleet against England during Elizabeth I’s reign.", "스페인의 펠리페 2세가 엘리자베스 1세 재위 중 잉글랜드를 공격하도록 함대를 보냈습니다."]],
    ]),
  question("uk-abolition-sequence", abolition,
    ["A display covers two laws passed in 1807 and 1833. Which summary puts what they did in the right order?", "전시에서 1807년과 1833년에 통과된 두 법을 소개합니다. 두 법의 역할을 순서대로 맞게 설명한 것은 무엇인가요?"], 1, [
      [["The 1807 law abolished slavery, then the 1833 law ended the trade", "1807년 법이 노예제를 폐지하고 1833년 법이 노예무역을 끝냈다"], ["This swaps the two steps. The trade was banned before Parliament legislated against slavery itself.", "순서가 뒤바뀌었습니다. 의회가 노예제 자체를 폐지하는 법을 만들기 전에 노예무역부터 금지했습니다."]],
      [["The 1807 law abolished the British slave trade, then the 1833 law abolished slavery in most British colonies", "1807년 법이 영국의 노예무역을 폐지하고 1833년 법이 영국 식민지 대부분에서 노예제를 폐지했다"], ["The laws addressed different things. The later Act targeted slavery itself, although many people remained bound by an apprenticeship system for a period.", "두 법의 대상은 달랐습니다. 뒤의 법은 노예제 자체를 없애려 했지만 많은 사람이 이후 한동안 도제 제도에 묶여 있었습니다."]],
      [["The two laws both ended slavery immediately throughout the British Empire", "두 법 모두 대영제국 전역에서 즉시 노예제를 끝냈다"], ["The first law targeted trading, and implementation of the later Act had exceptions and a transition.", "첫 법의 대상은 노예무역이었고, 뒤의 법이 시행될 때는 예외와 전환 기간이 있었습니다."]],
    ]),
  question("uk-nhs-launch", nhs,
    ["Imagine a newspaper describing a major new health service launched in 1948. What was the service?", "1948년 출범한 새로운 보건의료 서비스를 보도한 신문을 떠올려 보세요. 이 서비스는 무엇인가요?"], 2, [
      [["The National Insurance number system", "국민보험 번호 제도"], ["National Insurance is associated with contributions and benefit records. It is not the name of the health service.", "국민보험은 보험료 납부 및 급여 기록과 관련되며 보건의료 서비스의 이름이 아닙니다."]],
      [["The Crown Prosecution Service", "왕립검찰청"], ["The CPS handles criminal prosecution in England and Wales. It does not provide health care.", "왕립검찰청은 잉글랜드와 웨일스에서 형사 기소를 담당하는 기관입니다."]],
      [["The National Health Service", "국민보건서비스(NHS)"], ["The NHS began in 1948 with the aim of making health care available irrespective of wealth.", "NHS는 재산에 관계없이 의료서비스를 이용할 수 있게 하려는 취지로 1948년에 출범했습니다."]],
    ]),
  question("uk-blitz-coventry", blitz,
    ["A city archive groups photographs of heavy bombing damage in Coventry in late 1940. Which wider event connects the photographs?", "도시 기록관이 1940년 말 코번트리에서 큰 폭격 피해가 난 사진들을 모았습니다. 이 사진들은 어떤 사건에 해당하나요?"], 0, [
      [["The Blitz", "대공습(블리츠)"], ["Coventry was one of the cities attacked in Germany’s bombing campaign against Britain during the Second World War.", "코번트리는 제2차 세계대전 중 독일의 영국 폭격 작전에서 공격받은 도시 중 하나였습니다."]],
      [["The Battle of the Somme", "솜 전투"], ["The Somme offensive took place in France during the First World War.", "솜 전투는 제1차 세계대전 중 프랑스에서 벌어졌습니다."]],
      [["The evacuation from Dunkirk", "됭케르크 철수"], ["Dunkirk was an evacuation from France earlier in 1940. The photos show attacks on a city in Britain.", "됭케르크 철수는 1940년 앞서 프랑스에서 벌어진 철수 작전입니다. 사진 속 공격은 영국 도시에서 일어났습니다."]],
    ]),
  question("uk-armistice-silence", remembrance,
    ["An announcement asks people to observe two minutes of silence at 11 a.m. on 11 November. Which occasion is it marking?", "11월 11일 오전 11시에 2분간 묵념하자는 안내가 나옵니다. 어떤 날을 기리기 위한 것인가요?"], 2, [
      [["The spring bank holiday", "봄 공휴일"], ["The spring bank holiday is a separate event on the calendar and is not tied to the 11 November silence.", "봄 공휴일은 별도의 휴일이며 11월 11일 묵념과 관계없습니다."]],
      [["Bonfire Night", "모닥불의 밤(본파이어 나이트)"], ["Bonfire Night falls on 5 November and recalls the Gunpowder Plot.", "모닥불의 밤은 11월 5일이며 화약 음모 사건을 되새기는 날입니다."]],
      [["Armistice Day", "휴전기념일"], ["The time marks the First World War armistice. The silence is a way to remember those who died in war.", "이 시간은 제1차 세계대전의 휴전을 기념하며, 묵념은 전쟁에서 희생된 이들을 추모하는 방식입니다."]],
    ]),
  question("uk-st-andrews-day", stAndrew,
    ["A Scottish calendar notes a bank holiday linked to 30 November. Which holiday should it name?", "스코틀랜드 달력에 11월 30일과 관련된 공휴일이 표시되어 있습니다. 어떤 이름을 붙여야 하나요?"], 0, [
      [["St Andrew’s Day", "성 앤드루의 날"], ["Scottish legislation fixes the holiday to 30 November or the following Monday if the date falls on a weekend.", "스코틀랜드 법에 따르면 11월 30일이 공휴일이며, 그날이 주말이면 다음 월요일이 공휴일입니다."]],
      [["St David’s Day", "성 데이비드의 날"], ["St David is associated with Wales. His day is 1 March.", "성 데이비드는 웨일스와 관련된 수호성인으로, 기념일은 3월 1일입니다."]],
      [["St Patrick’s Day", "성 패트릭의 날"], ["St Patrick’s Day is 17 March and is a bank holiday in Northern Ireland.", "성 패트릭의 날은 3월 17일이며 북아일랜드의 공휴일입니다."]],
    ]),
  question("uk-bonfire-night-origin", gunpowderPlot,
    ["A town’s 5 November event explains why a figure called a ‘Guy’ appears in some traditions. Which historical episode does the event refer to?", "한 마을의 11월 5일 행사에서 전통에 따라 ‘가이’라는 인형이 등장하는 이유를 설명합니다. 어떤 역사적 사건과 관련된 행사인가요?"], 1, [
      [["The Norman Conquest", "노르만 정복"], ["That conquest dates to 1066. It is not the seventeenth-century episode remembered on 5 November.", "노르만 정복은 1066년의 일입니다. 11월 5일에 되새기는 사건은 17세기에 벌어졌습니다."]],
      [["The failed Gunpowder Plot", "실패한 화약 음모 사건"], ["Guy Fawkes was involved in the 1605 plot. The tradition marks the failure of the plot.", "가이 포크스는 1605년의 화약 음모에 가담했습니다. 이 전통은 그 음모가 실패한 일을 기념합니다."]],
      [["The coronation of Elizabeth I", "엘리자베스 1세의 대관식"], ["Elizabeth I was crowned many decades before the 1605 plot.", "엘리자베스 1세의 대관식은 1605년 사건보다 수십 년 앞선 일입니다."]],
    ]),
  question("uk-civil-war-sides", civilWars,
    ["An exhibition on the 1640s contrasts Royalists with Parliamentarians. What dispute helps explain why they fought?", "1640년대 전시에서 왕당파와 의회파를 대비해 소개합니다. 두 세력이 싸운 배경을 설명하는 갈등은 무엇인가요?"], 2, [
      [["Whether to establish the NHS after the Second World War", "제2차 세계대전 뒤 NHS를 세울지에 관한 갈등"], ["This is about twentieth-century health policy, centuries after the Civil Wars.", "이는 20세기 보건 정책으로, 내전보다 수백 년 뒤의 일입니다."]],
      [["Whether to admit Ireland to the European Union", "아일랜드의 유럽연합 가입을 허용할지에 관한 갈등"], ["The European Union belongs to a much later period.", "유럽연합은 훨씬 후대에 생겼습니다."]],
      [["Who had authority to govern and what powers Parliament should have", "통치 권한이 누구에게 있고 의회가 어떤 권한을 가져야 하는지에 관한 갈등"], ["Relations between the Crown and Parliament broke down over how the kingdoms should be governed. Religious and social tensions also mattered.", "여러 왕국을 어떻게 통치할지를 두고 왕권과 의회의 관계가 무너졌습니다. 종교적·사회적 갈등도 영향을 주었습니다."]],
    ]),
  question("uk-hansard-record", hansard,
    ["A learner wants to check what a member actually said during a Commons debate. Which official publication is the most direct source?", "한 학습자가 하원 토론에서 의원이 실제로 한 발언을 확인하려 합니다. 어떤 공식 간행물이 가장 직접적인 자료인가요?"], 0, [
      [["Hansard", "의회 공식 회의록(Hansard)"], ["Hansard records parliamentary debates and lets readers look up members’ contributions.", "Hansard에는 의회 토론이 기록되며 의원들의 발언을 찾아볼 수 있습니다."]],
      [["A copy of the resulting Act", "그 토론에서 나온 법률의 사본"], ["An Act gives the law’s text. It does not record what members said in debate.", "법률은 법 조문을 담으며 의원들이 토론에서 한 발언을 기록하지 않습니다."]],
      [["An electoral register", "선거인 명부"], ["An electoral register records registered voters. It is unrelated to speeches in Parliament.", "선거인 명부는 등록 유권자를 기록하며 의회 발언과는 관계없습니다."]],
    ]),
  question("uk-practice-threshold", testDay,
    ["In a 24-question practice using the Life in the UK Test pass threshold, a learner answers 17 correctly. How many more correct answers would reach the threshold?", "Life in the UK Test와 같은 합격 기준을 적용한 24문항 연습에서 17문제를 맞혔습니다. 합격 기준에 도달하려면 몇 문제를 더 맞혀야 하나요?"], 1, [
      [["None", "0문제"], ["Seventeen out of 24 is about 71%, which is below the threshold.", "24문항 중 17문항은 약 71%로 합격 기준에 못 미칩니다."]],
      [["One", "1문제"], ["The pass threshold is 75%. Three-quarters of 24 is 18, one more than 17.", "합격 기준은 75%입니다. 24의 4분의 3은 18이므로 17보다 1문항이 더 필요합니다."]],
      [["Three", "3문제"], ["Twenty correct would pass, but the learner reaches 75% before that.", "20문항을 맞히면 합격하지만 75%에는 그보다 먼저 도달합니다."]],
    ]),
];


const valuesTranscript = "https://immi.homeaffairs.gov.au/citizenship/test-and-interview/listen-to-podcast/transcript-episode-5";
const beliefsTranscript = "https://immi.homeaffairs.gov.au/citizenship/test-and-interview/listen-to-podcast/transcript-episode-3";
const governmentTranscript = "https://immi.homeaffairs.gov.au/citizenship/test-and-interview/listen-to-podcast/transcript-episode-4";

export const australianValuesSources = [
  { label: "Home Affairs · Our Common Bond: Australian values", url: valuesTranscript },
  { label: "Home Affairs · Our Common Bond: Democratic beliefs, rights and liberties", url: beliefsTranscript },
  { label: "Home Affairs · Our Common Bond: Government and the law", url: governmentTranscript },
];

export const australianValuesQuestions: ImmigrationPracticeQuestion[] = [
  question("au-lawful-protest", valuesTranscript,
    ["Residents disagree with a government decision about a park. Which action makes legitimate use of peaceful protest?", "주민들이 공원에 대한 정부의 결정에 반대합니다. 평화적 시위의 권리를 적법하게 행사한 행동은 무엇인가요?"], 2, [
      [["Threaten anyone who enters the park", "공원에 들어가는 사람을 위협한다"], ["Intimidating other people conflicts with their safety and dignity.", "다른 사람에게 겁을 주는 행동은 그들의 안전과 존엄을 해칩니다."]],
      [["Damage the park’s facilities to force the government to listen", "정부가 의견을 듣게 하려고 공원 시설을 훼손한다"], ["Opposition to a decision can be expressed without damaging property.", "시설을 훼손하지 않고도 결정에 반대하는 의견을 표현할 수 있습니다."]],
      [["Hold a peaceful demonstration that follows applicable law", "관련 법을 지켜 평화적인 시위를 연다"], ["Peaceful protest within the law is a way to challenge a government decision.", "법을 준수하는 평화적 시위는 정부 결정에 이의를 제기하는 방법입니다."]],
    ]),
  question("au-law-over-club-rules", valuesTranscript,
    ["A community association’s internal rule directly conflicts with an Australian law that applies to its conduct. Which rule must the association follow?", "지역 단체의 내부 규칙이 그 단체 활동에 적용되는 호주 법과 직접 충돌합니다. 단체가 따라야 하는 것은 무엇인가요?"], 0, [
      [["The Australian law", "호주 법"], ["Australian law takes priority over conflicting rules made by private groups.", "호주 법은 그와 충돌하는 민간 단체의 규칙보다 우선합니다."]],
      [["The rule in the association’s handbook", "단체 안내서의 내부 규칙"], ["An internal handbook can govern some activities within the law. It cannot override the law.", "내부 안내서는 법이 허용하는 범위에서 활동을 규율할 수 있지만 법보다 우선할 수는 없습니다."]],
      [["Whichever rule a majority of members votes for", "단체 구성원이 다수결로 고른 규칙"], ["A members’ vote does not give the association power to set aside applicable law.", "구성원이 투표로 정하더라도 단체에 적용되는 법을 배제할 권한이 생기지는 않습니다."]],
    ]),
  question("au-marriage-free-consent", valuesTranscript,
    ["Two adults are introduced to each other by their families. One adult is then threatened with harm unless they marry. Which principle applies?", "양쪽 가족이 성인 두 사람을 서로 소개했습니다. 이후 한 사람은 결혼하지 않으면 해를 입히겠다는 위협을 받습니다. 어떤 원칙이 적용되나요?"], 1, [
      [["A family’s approval makes the person’s own choice unnecessary", "가족이 동의하면 당사자가 직접 결정할 필요가 없다"], ["Family approval does not replace a person’s voluntary consent.", "가족의 동의가 당사자의 자발적인 동의를 대신할 수는 없습니다."]],
      [["Each person must be able to decide freely whether to marry", "당사자는 각각 결혼할지 자유롭게 결정할 수 있어야 한다"], ["Forced marriage is against Australian law. People are entitled to make this personal decision without intimidation.", "강제 결혼은 호주 법에 어긋납니다. 누구나 위협 없이 스스로 결혼 여부를 결정할 권리가 있습니다."]],
      [["A private family setting makes the threat acceptable", "사적인 가족 관계 안에서 한 위협이면 허용된다"], ["Pressure backed by a threat takes away free choice in private settings as well.", "사적인 관계에서도 위협을 통한 압박은 자유로운 선택을 빼앗습니다."]],
    ]),
  question("au-no-partner-violence", valuesTranscript,
    ["After an argument, someone says it is acceptable to hit a spouse because they are married. What position is consistent with Australian values?", "말다툼 뒤 누군가 결혼한 사이이므로 배우자를 때려도 된다고 말합니다. 호주의 가치에 맞는 판단은 무엇인가요?"], 2, [
      [["Marriage gives both spouses permission to use force", "결혼하면 배우자 모두 상대에게 폭력을 써도 된다"], ["Marriage does not create such permission. Both people retain their right to safety.", "결혼으로 그런 권한이 생기지 않습니다. 두 사람 모두 안전할 권리를 지닙니다."]],
      [["The violence becomes acceptable if the couple keep it private", "두 사람이 외부에 알리지 않으면 폭력이 허용된다"], ["What happens in private can still be a criminal offence.", "사적인 곳에서 일어난 일도 범죄가 될 수 있습니다."]],
      [["Physical violence against a spouse is unacceptable and a criminal offence", "배우자에 대한 신체적 폭력은 용납되지 않으며 범죄에 해당한다"], ["Individual dignity and safety apply within relationships. Physical violence against a partner is a criminal offence.", "관계 안에서도 개인의 존엄과 안전을 지켜야 합니다. 배우자나 연인에 대한 신체적 폭력은 범죄입니다."]],
    ]),
  question("au-lawful-police-request", valuesTranscript,
    ["A police officer makes a lawful request while carrying out their duties. How does the rule of law apply to the person receiving the request?", "경찰관이 직무를 수행하며 적법한 요구를 합니다. 법치 원칙에 따르면 요구를 받은 사람은 어떻게 해야 하나요?"], 0, [
      [["Comply with the lawful request", "적법한 요구에 따른다"], ["Complying with a lawful request supports the rule of law. The lawfulness of the request is important.", "적법한 요구에 따르는 것은 법치 원칙을 실천하는 일입니다. 요구가 적법하다는 점이 중요합니다."]],
      [["Comply only if personally acquainted with the officer", "경찰관과 개인적으로 아는 사이일 때만 따른다"], ["Knowing the officer personally has no bearing on a lawful request.", "경찰관을 개인적으로 아는지는 적법한 요구를 따르는 것과 관계없습니다."]],
      [["Treat the lawful request as optional whenever it is inconvenient", "불편할 때는 적법한 요구도 선택 사항으로 본다"], ["Personal inconvenience does not by itself remove a duty to comply with a lawful request.", "개인적으로 불편하다는 이유만으로 적법한 요구에 따를 의무가 사라지지 않습니다."]],
    ]),
  question("au-english-community", valuesTranscript,
    ["A settlement class explains why people in Australia are encouraged to learn English. Which explanation best reflects Australian values?", "이주 정착 수업에서 호주에서 영어 학습을 권장하는 이유를 설명합니다. 호주의 가치를 가장 잘 반영한 설명은 무엇인가요?"], 1, [
      [["Learning English requires people to stop using their home languages", "영어를 배우려면 가정에서 쓰던 언어를 더 이상 사용하면 안 된다"], ["A shared national language does not require abandoning other languages.", "공통의 국가 언어가 있다고 해서 다른 언어를 버려야 하는 것은 아닙니다."]],
      [["English helps people study, work and take part in community life", "영어는 학업과 일, 지역사회 참여에 도움이 된다"], ["English is recognised as the national language and helps people connect with institutions and one another.", "영어는 국가 언어로 여겨지며, 사람들이 각종 기관을 이용하고 서로 교류하는 데 도움이 됩니다."]],
      [["English is useful only during the citizenship test", "영어는 시민권 시험을 치를 때만 유용하다"], ["Its role extends to education, employment and everyday participation.", "영어는 교육, 취업, 일상적인 사회 참여에도 도움이 됩니다."]],
    ]),
  question("au-racist-post", valuesTranscript,
    ["A group chat circulates a post attacking neighbours because of their race. Which response best reflects Australian values?", "단체 채팅방에 이웃의 인종을 이유로 그들을 공격하는 글이 퍼집니다. 호주의 가치를 가장 잘 보여 주는 대응은 무엇인가요?"], 2, [
      [["Share the post because the chat is not public", "공개 채팅방이 아니므로 그 글을 공유한다"], ["Sharing the attack spreads racial abuse. A private audience does not make it respectful.", "그 글을 공유하면 인종을 이유로 한 모욕을 퍼뜨리게 됩니다. 비공개라고 해서 존중하는 행동이 되지는 않습니다."]],
      [["Reply with an attack on another racial group", "다른 인종 집단을 공격하는 답글을 쓴다"], ["Targeting a different group repeats the same harm.", "다른 집단을 공격해도 같은 피해를 반복하는 셈입니다."]],
      [["Avoid spreading it and make clear that racial abuse has no place in the group", "그 글을 퍼뜨리지 않고 단체에서 인종을 이유로 한 모욕을 용납하지 않는다고 알린다"], ["Mutual respect includes rejecting racial abuse online without amplifying the material.", "상호 존중은 온라인에서도 인종을 이유로 한 모욕을 거부하고 관련 내용을 더 퍼뜨리지 않는 태도를 포함합니다."]],
    ]),
  question("au-child-safety-report", valuesTranscript,
    ["A person witnesses a child being abused. What does the Home Affairs citizenship resource identify as an appropriate response?", "어떤 사람이 아동이 학대를 당하는 모습을 목격했습니다. 호주 내무부 시민권 학습 자료가 안내하는 적절한 대응은 무엇인가요?"], 1, [
      [["Share the child’s identifying details on a public forum", "아동의 신원을 알 수 있는 정보를 공개 게시판에 올린다"], ["Public disclosure exposes the child. It is not a substitute for reporting to a responsible authority.", "신원 공개는 아동을 노출합니다. 책임 있는 기관에 알리는 일을 대신할 수 없습니다."]],
      [["Report the abuse to the police so they can investigate", "경찰이 조사할 수 있도록 학대 사실을 신고한다"], ["The resource gives reporting to the police as an example of helping protect others in the community.", "학습 자료는 지역사회 구성원을 보호하는 행동의 예로 경찰 신고를 제시합니다."]],
      [["Keep silent because the child is not a relative", "가족이 아니므로 모른 척한다"], ["Helping protect a child is not limited to their relatives.", "아동을 보호하기 위한 행동은 가족에게만 해당하지 않습니다."]],
    ]),
  question("au-equal-marriage", valuesTranscript,
    ["An adult claims Australian law categorically bars two people from marrying because both are women. Which answer reflects the citizenship resource?", "한 성인이 두 사람이 모두 여성이라는 이유만으로 호주 법이 두 사람의 결혼을 금지한다고 말합니다. 시민권 학습 자료의 설명에 맞는 답은 무엇인가요?"], 0, [
      [["Two women can marry if they meet the applicable legal requirements", "해당 법적 요건을 충족하면 여성 두 사람도 결혼할 수 있다"], ["Australian law permits marriage between two people of the same sex. Ordinary legal requirements still apply.", "호주 법은 동성 두 사람의 결혼을 허용합니다. 일반적인 법적 요건은 그대로 적용됩니다."]],
      [["Two women can marry only with the approval of a religious leader", "종교 지도자가 승인해야만 여성 두 사람이 결혼할 수 있다"], ["The law does not impose a special religious approval requirement on same-sex couples.", "법은 동성 커플에게 별도의 종교 지도자 승인 요건을 두지 않습니다."]],
      [["Same-sex couples are barred from marrying under Australian law", "호주 법은 동성 커플의 결혼을 금지한다"], ["A couple’s same sex does not itself bar a marriage under Australian law.", "두 사람이 동성이라는 사실 자체가 호주 법에 따른 결혼을 막지는 않습니다."]],
    ]),
  question("au-disagreement-dignity", valuesTranscript,
    ["Two neighbours disagree about noise at a shared space. Which conversation best shows mutual respect and tolerance?", "두 이웃이 공용 공간의 소음 문제를 두고 의견이 다릅니다. 상호 존중과 관용을 가장 잘 보여 주는 대화는 무엇인가요?"], 2, [
      [["Dismiss the neighbour’s concern before hearing it", "이웃의 말을 듣기 전에 그 우려를 일축한다"], ["Mutual respect calls for hearing another view before dismissing it.", "상호 존중을 실천하려면 다른 의견을 일축하기 전에 먼저 들어야 합니다."]],
      [["Demand that the neighbour agree before being allowed to speak", "말하기 전에 먼저 자기 의견에 동의하라고 요구한다"], ["Tolerance means listening even where agreement is absent.", "관용은 의견이 일치하지 않을 때도 상대의 말을 듣는 태도입니다."]],
      [["Hear the concern and discuss a solution without belittling either person", "이웃의 우려를 듣고 어느 쪽도 비하하지 않으며 해결책을 논의한다"], ["Listening and treating both people with dignity makes room for disagreement and resolution.", "서로의 말을 듣고 두 사람의 존엄을 존중하면 의견 차이를 인정하면서도 해결책을 논의할 수 있습니다."]],
    ]),
  question("au-community-volunteering", valuesTranscript,
    ["A new resident has time to help at a weekend repair workshop in their neighbourhood. How can this choice reflect Australian citizenship values?", "새로 이사 온 주민이 동네의 주말 수리 교실을 도울 시간이 있습니다. 이 활동은 어떤 방식으로 호주 시민권의 가치를 보여 줄 수 있나요?"], 1, [
      [["Volunteering gives the resident a separate legal status", "자원봉사를 하면 별도의 법적 지위를 얻는다"], ["The contribution is about community participation. It does not change a volunteer’s legal status.", "이 활동은 지역사회 참여의 한 방식이며 자원봉사자의 법적 지위를 바꾸지 않습니다."]],
      [["Volunteering lets people share skills and contribute to their community", "자원봉사를 통해 기술을 나누고 지역사회에 기여할 수 있다"], ["Community service can help people share what they know, learn new skills and build connections.", "지역 봉사에 참여하면 아는 것을 나누고 새 기술을 배우며 이웃과 관계를 맺을 수 있습니다."]],
      [["Only paid employment is a meaningful contribution to the community", "급여를 받는 일만 지역사회에 의미 있는 기여가 된다"], ["Unpaid community service is also a recognised contribution.", "급여를 받지 않는 지역 봉사도 지역사회에 대한 기여입니다."]],
    ]),
  question("au-secret-ballot", governmentTranscript,
    ["At a federal election, a coworker asks a voter to prove which candidate they supported. What principle allows the voter to keep that information private?", "호주 연방 선거에서 직장 동료가 어느 후보를 지지했는지 증명해 달라고 요구합니다. 유권자가 이 정보를 공개하지 않아도 되는 원칙은 무엇인가요?"], 0, [
      [["Voting is by secret ballot", "비밀투표"], ["A secret ballot protects each voter’s choice. They can choose whether to reveal it.", "비밀투표는 유권자의 선택을 보호합니다. 누구에게 알릴지는 유권자가 정할 수 있습니다."]],
      [["Compulsory voting includes publicly declaring a candidate preference", "의무투표에는 지지 후보를 공개할 의무도 포함된다"], ["The duty to vote does not require telling others how the ballot was marked.", "투표할 의무가 있다고 해서 투표용지에 어떻게 표시했는지 다른 사람에게 알려야 하는 것은 아닙니다."]],
      [["Employers may check which candidate each employee supported", "고용주는 직원마다 어느 후보를 지지했는지 확인할 수 있다"], ["An employer has no special entitlement to a person’s private voting choice.", "고용주에게 직원의 비공개 투표 내용을 알 특별한 권한은 없습니다."]],
    ]),
  question("au-tax-public-services", beliefsTranscript,
    ["A newcomer asks why taxes are collected. What is an example of something taxes help pay for in Australia?", "새로 이주한 사람이 왜 세금을 걷는지 묻습니다. 호주에서 세금으로 비용의 일부를 충당하는 사례는 무엇인가요?"], 2, [
      [["Private gifts exchanged between neighbours", "이웃끼리 주고받는 사적인 선물"], ["Neighbours’ gifts are personal choices, not examples of publicly funded services.", "이웃 간 선물은 개인의 선택이며 세금으로 운영하는 공공서비스의 예가 아닙니다."]],
      [["Only the taxpayer’s personal purchases", "세금을 낸 사람의 개인 물품 구입"], ["Taxes pool funds to support public services, rather than tracking an individual’s shopping.", "세금은 개인의 쇼핑 비용을 충당하는 대신 공공서비스에 쓸 재원을 함께 모읍니다."]],
      [["Public services such as schools and hospitals", "학교와 병원 같은 공공서비스"], ["The Home Affairs citizenship resource gives health and education as examples of what taxes pay for.", "호주 내무부 시민권 학습 자료는 세금으로 비용을 충당하는 분야의 예로 보건과 교육을 듭니다."]],
    ]),
  question("au-pledge-democratic-beliefs", beliefsTranscript,
    ["A learner is preparing for the citizenship ceremony. Which undertaking belongs to the Australian citizenship pledge?", "한 학습자가 호주 시민권 수여식을 준비합니다. 호주 시민권 선서에 포함되는 약속은 무엇인가요?"], 1, [
      [["Agree with every current government policy", "현 정부의 모든 정책에 동의한다"], ["Commitment to democratic beliefs allows lawful disagreement with government policies.", "민주적 신념을 존중하면서도 정부 정책에는 법이 허용하는 방식으로 반대할 수 있습니다."]],
      [["Share democratic beliefs and respect rights and liberties", "민주적 신념을 공유하고 권리와 자유를 존중한다"], ["The pledge includes these commitments as part of becoming a citizen.", "시민이 되는 과정에서 하는 선서에는 이러한 약속이 포함됩니다."]],
      [["Join a political party chosen by a government representative", "정부 대표가 정해 준 정당에 가입한다"], ["The pledge contains no obligation to join a political party.", "선서에는 정당 가입 의무가 없습니다."]],
    ]),
  question("au-dual-citizenship", valuesTranscript,
    ["A person becomes an Australian citizen and keeps their existing citizenship, as the other country’s law permits. What is this situation called?", "어떤 사람이 호주 시민권을 취득했고, 다른 나라의 법이 허용하는 대로 기존 시민권도 유지했습니다. 이런 상태를 무엇이라고 하나요?"], 0, [
      [["Dual citizenship", "이중 시민권(복수국적)"], ["The person has citizenship of two countries. This is dual citizenship, a form of multiple citizenship.", "이 사람은 두 나라의 시민권을 갖고 있습니다. 이는 복수국적의 한 형태인 이중 시민권입니다."]],
      [["Permanent residence only", "영주권만 보유한 상태"], ["The person has become an Australian citizen, which is a different status from permanent residence.", "이 사람은 호주 시민권을 이미 취득했습니다. 시민권은 영주권과 다른 지위입니다."]],
      [["A temporary visa", "임시 비자"], ["A temporary visa grants permission to stay under stated conditions. The example describes holding citizenship of two countries.", "임시 비자는 정해진 조건에 따른 체류를 허가합니다. 이 사례는 두 나라의 시민권을 보유한 경우입니다."]],
    ]),
];
