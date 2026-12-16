import type { Locale } from '@/lib/contracts';
import { citizenshipPracticePost, germanyNewZealandGuides, residenceGuides } from '@/lib/blog';
import styles from './blog.module.css';

const sources = {
  express: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html',
  canada: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship/test.html',
  card: 'https://www.uscis.gov/green-card/how-to-apply-for-a-green-card',
  civics: 'https://www.govinfo.gov/content/pkg/FR-2025-09-18/html/2025-18050.htm',
  uk: 'https://www.gov.uk/life-in-the-uk-test',
  australia: 'https://immi.homeaffairs.gov.au/citizenship/test-and-interview/prepare-for-test',
};

export function ResidenceStudyArticle({ locale }: { locale: Locale }) {
  const en = locale === 'en';
  const otherLocale = en ? 'ko' : 'en';
  const prefix = en ? '/en' : '';
  const practice = prefix + '/immigration-practice/';
  return <>
    <p>{en
      ? 'Start with the name of your application. An Express Entry profile asks for language results. A citizenship test invitation asks you to prepare for questions about a country. Here is how to turn the words on the page into a useful first study session.'
      : '신청서나 안내 메일에서 신청 절차의 이름을 먼저 찾아보세요. 캐나다 Express Entry 프로필에서 요구하는 어학 성적과 시민권 시험 초대장에서 묻는 시민 지식은 준비 방법이 다릅니다. 아래 사례에서 본인의 단계에 맞는 연습을 골라 보세요.'}</p>
    <p><a href={residenceGuides[otherLocale].path} hrefLang={otherLocale} lang={otherLocale}>{en ? '한국어로 읽기' : 'Read in English'}</a></p>

    <section>
      <h2>{en ? 'Canada: read the test booking carefully' : '캐나다 Express Entry를 준비한다면 어학시험 이름부터'}</h2>
      <p>{en
        ? 'Express Entry requires an approved language test. For example, someone choosing IELTS for English needs General Training. CELPIP-General and PTE Core are other accepted English tests. Check the program-specific minimum for each ability before choosing a target score.'
        : 'Express Entry에는 인정된 언어시험 성적이 필요합니다. 영어로 IELTS를 선택한다면 General Training인지 확인하세요. CELPIP-General과 PTE Core도 인정됩니다. 필요한 점수는 지원 프로그램과 언어 영역별로 확인해야 합니다.'} <a href={sources.express}>{en ? 'IRCC language requirements' : 'IRCC 언어 요건'}</a></p>
      <p>{en ? 'Try reading this fictional booking note.' : '다음은 연습용 예약 안내문입니다.'} <q lang="en">Tuesday appointments have moved to Room 4. Thursday appointments are unchanged.</q> {en ? 'You booked Thursday. Should you change rooms?' : '내 예약이 목요일이라면 4번 방으로 옮겨야 할까요?'}</p>
      <details><summary>{en ? 'Check the detail that decides it' : '판단의 단서 확인'}</summary>
        <p>{en ? 'Keep the original Thursday room. “Tuesday” limits the first instruction, and “unchanged” confirms what Thursday readers should do. When a notice lists two groups, identify yours before you act on a new time or place.' : '원래 안내받은 목요일 방으로 갑니다. 첫 문장의 Tuesday가 변경 대상을 한정하고, 두 번째 문장의 unchanged가 목요일 예약은 그대로임을 확인해 줍니다. 안내문을 읽을 때는 날짜나 장소를 외우기 전에 변경 대상부터 찾으세요.'}</p>
      </details>
      <p><a data-google-vignette="false" href={practice + 'canada-express-entry-reading'}>{en ? 'Try Express Entry English reading practice' : 'Express Entry 영어 독해 연습'}</a></p>
      <p>{en ? 'Already preparing for Canadian citizenship? Use the citizenship study guide and practise civic knowledge.' : '캐나다 시민권 시험 초대장을 받았다면 시민권 교재로 권리와 책임 등 시험 주제를 공부하세요.'} <a href={sources.canada}>{en ? 'IRCC citizenship test guidance' : 'IRCC 시민권 시험 안내'}</a> · <a data-google-vignette="false" href={prefix + '/canadian-citizenship?verNbr=202611'}>{en ? 'Canadian citizenship questions' : '캐나다 시민권 연습문제'}</a></p>
    </section>

    <section>
      <h2>{en ? 'United States: identify the application before studying civics' : '미국 그린카드 절차와 귀화시험을 구분하는 법'}</h2>
      <p>{en
        ? 'A family member sends you civics flashcards while you are researching a Green Card. Save those for naturalization. For permanent residence, first identify the eligibility category that could apply to you, then read its filing and interview instructions. A family petition and an employment petition have different requirements.'
        : '미국 영주권을 알아보는 중에 가족이 시민 상식 암기 카드를 보내 주었다고 해봅시다. 그 카드는 귀화를 준비할 때 쓰는 자료입니다. 영주권 준비의 첫 단계는 본인에게 해당할 수 있는 신청 범주를 찾고 그 범주의 신청·인터뷰 안내를 읽는 것입니다. 가족 초청과 취업 이민은 요건이 다릅니다.'} <a href={sources.card}>{en ? 'USCIS Green Card steps' : 'USCIS 그린카드 신청 단계'}</a></p>
      <p><a data-google-vignette="false" href={practice + 'us-green-card-process'}>{en ? 'Check your understanding of the Green Card process' : '그린카드 절차 이해도 확인'}</a></p>
      <p>{en
        ? 'For naturalization, look up the filing date on your Form N-400 receipt. Someone who filed on October 19, 2025 studies the 2008 civics test. Someone who filed on October 20, 2025 or later studies the 2025 version. Two people interviewed on the same day can therefore need different study materials. For the oral test, practise explaining an answer aloud after choosing it here.'
        : '귀화 신청자는 N-400 접수증의 신청일을 확인하세요. 2025년 10월 19일에 접수했다면 2008년판, 10월 20일 또는 그 이후에 접수했다면 2025년판 시민 상식 시험을 준비합니다. 인터뷰 날짜가 같은 두 사람도 접수일에 따라 교재가 달라질 수 있습니다. 실제 구술시험을 준비하려면 연습문제에서 고른 답을 소리 내어 말해 보세요.'} <a href={sources.civics}>{en ? 'USCIS implementation notice' : 'USCIS 시행 공고'}</a></p>
      <p><a data-google-vignette="false" href={practice + 'us-naturalization-civics-2025'}>{en ? 'Practise 2025 US naturalization civics' : '미국 귀화 시민 상식 2025년판 연습'}</a></p>
    </section>

    <section>
      <h2>{en ? 'United Kingdom: check whether your settlement route requires Life in the UK' : '영국 정착과 시민권 신청에서 Life in the UK가 필요한 경우'}</h2>
      <p>{en
        ? 'The Life in the UK Test can be part of settlement or British citizenship. Check the guidance for your application. If it requires the test, study the official Guide for New Residents. For example, when you read about an election, ask who is being chosen and whom they represent. Then close the guide and explain the relationship in one sentence.'
        : '영국에서는 정착 허가나 시민권 신청 과정에서 Life in the UK Test를 요구할 수 있습니다. 본인의 신청 안내를 확인하고, 대상이라면 공식 교재 Guide for New Residents를 공부하세요. 예를 들어 선거 부분을 읽을 때는 누가 누구를 대표하도록 선출되는지 적어 보세요. 교재를 덮고 그 관계를 한 문장으로 설명하면 단순 암기로 놓친 부분을 찾을 수 있습니다.'} <a href={sources.uk}>{en ? 'GOV.UK test and handbook' : '영국 정부 시험·교재 안내'}</a></p>
      <p><a data-google-vignette="false" href={practice + 'life-in-the-uk-practice'}>{en ? 'Practise Life in the UK topics' : 'Life in the UK 주제별 연습'}</a></p>
    </section>

    <section>
      <h2>{en ? 'Australia: practise citizenship values in English' : '호주 시민권 시험의 가치관 문제를 영어로 연습하기'}</h2>
      <p>{en
        ? 'The Australian citizenship test draws on Australian Citizenship: Our Common Bond and takes place in English. To study the section on values, picture two neighbours who disagree at a public meeting. Can each speak peacefully and hear the other out? Name the value that protects both neighbours. Reapply it with their viewpoints reversed.'
        : '호주 시민권 시험은 공식 교재 Australian Citizenship: Our Common Bond를 바탕으로 영어로 진행됩니다. 가치관 단원에서는 공개 회의에서 의견이 갈린 두 이웃을 떠올려 보세요. 두 사람 모두 평화롭게 말하고 상대 의견을 들을 수 있을까요? 이를 뒷받침하는 가치가 무엇인지 답한 뒤, 두 사람의 입장을 바꿔도 같은 판단을 할 수 있는지 확인하세요.'} <a href={sources.australia}>{en ? 'Home Affairs study materials' : '호주 내무부 학습 자료'}</a></p>
      <p><a data-google-vignette="false" href={practice + 'australian-citizenship-values'}>{en ? 'Try Australian citizenship values practice' : '호주 시민권 가치관 연습'}</a></p>
    </section>
    <footer className={styles.sources}>
      <p><a href={germanyNewZealandGuides[locale].path}>{en ? 'Germany and New Zealand: permanent residence and citizenship test guide' : '독일·뉴질랜드 영주권 및 시민권 시험 가이드'}</a></p>
      <p>{en ? 'Continue with worked civic examples from ' : '시민 지식 예제를 더 풀려면 '}<a href={citizenshipPracticePost.path} lang="en">{en ? 'our Canada, UK and Australia citizenship guide' : '캐나다·영국·호주 시민권 가이드(영어)'}</a>{en ? '.' : '를 읽어 보세요.'}</p>
      <p>{en ? 'Quizeey wrote these unofficial exercises for study. Use the linked authorities for application requirements and official materials. Sources checked December 9, 2026.' : 'Quizeey가 제작한 비공식 학습 자료입니다. 실제 신청 요건과 공식 교재는 각국 기관의 안내를 확인하세요. 출처 확인일은 2026년 12월 9일입니다.'}</p>
    </footer>
  </>;
}
