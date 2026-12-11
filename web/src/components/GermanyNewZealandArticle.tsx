import type { Locale } from '@/lib/contracts';
import { franceSpainGuides, germanyNewZealandGuides, residenceGuides } from '@/lib/blog';
import { germanyNewZealandSources as sources } from '@/lib/immigration-practice-de-nz';
import styles from './blog.module.css';

export function GermanyNewZealandArticle({ locale }: { locale: Locale }) {
  const en = locale === 'en';
  const other = en ? 'ko' : 'en';
  const practice = (en ? '/en' : '') + '/immigration-practice/';
  return <>
    <p className={styles.lead}>{en
      ? 'You may be comparing a German settlement permit with a New Zealand Permanent Resident Visa, or trying to find out whether you need a citizenship test. Start by identifying the status you want. The residence requirements and citizenship tests belong to different decisions.'
      : '독일 정착 허가(Niederlassungserlaubnis)와 뉴질랜드 영주권 비자(Permanent Resident Visa, PRV)를 비교하거나 시민권 시험을 봐야 하는지 알아보고 있나요? 먼저 어떤 자격을 신청하는지 확인하세요. 영주권 요건과 시민권 시험은 별개의 절차입니다.'}</p>
    <p><a href={germanyNewZealandGuides[other].path} hrefLang={other} lang={other}>{en ? '한국어로 읽기' : 'Read in English'}</a></p>
    <section aria-labelledby="germany">
      <h2 id="germany">{en ? 'Germany: settlement permit or naturalisation?' : '독일: 정착 허가와 귀화의 차이'}</h2>
      <p>{en
        ? 'A German settlement permit is an indefinite residence title, not citizenship. The general route usually requires five years holding a residence permit and 60 months of pension contributions or comparable provision. It also looks at livelihood, German language, civic knowledge and housing. There is no single permanent-residence exam for everyone; successful integration-course completion can demonstrate legal and social knowledge under the general rule.'
        : '독일 정착 허가는 기간 제한이 없는 체류 자격으로 시민권과 다릅니다. 일반 경로는 통상 체류 허가 보유 5년과 연금 기여 60개월 또는 이에 준하는 보장을 요구합니다. 생계, 독일어, 법·사회 지식, 주거 등도 확인합니다. 모든 신청자가 치르는 단일 영주권 시험은 없으며, 일반 경로에서는 통합 과정의 성공적인 수료가 법·사회 지식의 증빙이 될 수 있습니다.'} <a href={sources.deStandard}>{en ? 'German Residence Act §9' : '독일 체류법 제9조'}</a></p>
      <p>{en
        ? 'Qualifying skilled workers and EU Blue Card holders have different clocks. Skilled workers generally need a qualifying title for three years and 36 months of pension contributions or comparable provision; qualifying education in Germany can reduce these to two years and 24 months. The EU Blue Card route generally needs 27 months of qualifying employment and matching contributions with A1 German, or 21 months with B1. These are not approvals: check the other requirements for your route with the responsible immigration office.'
        : '요건을 갖춘 전문인력과 EU 블루카드 소지자에게는 별도 기간이 적용됩니다. 일반 전문인력 경로는 해당 체류 허가 3년과 연금 기여 36개월 또는 이에 준하는 보장을 요구하며, 독일 내 해당 교육을 마쳤다면 2년과 24개월로 단축될 수 있습니다. EU 블루카드 경로는 보통 독일어 A1에서 해당 근로 및 이에 상응하는 연금 기여 27개월, B1에서는 21개월입니다. 기간만 채우면 자동으로 승인되는 것이 아니니 나머지 요건은 관할 외국인청에서 확인하세요.'} <a href={sources.deGuide}>{en ? 'Federal settlement guidance' : '독일 연방정부 정착 허가 안내'}</a></p>
      <p>{en
        ? 'Standard naturalisation generally requires five years of lawful habitual residence and B1 German. A qualifying EU Blue Card may satisfy the status requirement, so not everyone needs a settlement permit first. For the separate civic-knowledge requirement, the official Einbürgerungstest is in German: 33 questions in 60 minutes, with at least 17 correct. Use the BAMF German materials for the actual wording and your state’s questions.'
        : '일반 귀화는 통상 합법적 상시 거주 5년과 독일어 B1을 요구합니다. 해당 EU 블루카드도 체류 자격 요건을 충족할 수 있어 반드시 먼저 정착 허가를 받아야 하는 것은 아닙니다. 별도의 시민 지식 요건에 쓰이는 공식 귀화시험(Einbürgerungstest)은 독일어로 60분 동안 33문항을 풀며, 17문항 이상 맞혀야 합니다. 시험 표현과 연방주별 문항은 BAMF 독일어 자료로 익히세요.'} <a href={sources.deCitizen}>{en ? 'Nationality Act §10' : '독일 국적법 제10조'}</a> · <a href={sources.deExam}>{en ? 'Official test format' : '공식 시험 형식'}</a> · <a href={sources.deBamf}>{en ? 'BAMF questions in German' : 'BAMF 독일어 문항'}</a></p>
      <p><a data-google-vignette="false" href={practice + 'germany-residence-citizenship'}>{en ? 'Practise Germany settlement and citizenship: 20 questions' : '독일 정착 허가·귀화 20문항 풀기'}</a></p>
    </section>
    <section aria-labelledby="nz">
      <h2 id="nz">{en ? 'New Zealand: Permanent Resident Visa or citizenship by grant?' : '뉴질랜드: 영구 영주권 비자와 일반 귀화의 차이'}</h2>
      <p>{en
        ? 'A Permanent Resident Visa lets you travel in and out indefinitely with a valid passport. The standard route asks for at least two continuous years holding a Resident Visa, compliance with any conditions, good character and evidence of commitment. One way to show commitment is 184 days as a resident in each of the two 12-month periods immediately before applying, not 368 days split however you like.'
        : '뉴질랜드 영주권 비자(PRV)는 유효한 여권으로 출입국을 기간 제한 없이 할 수 있는 자격입니다. 일반 경로는 거주 비자 연속 2년 이상 보유, 해당 비자 조건 이행, 품행 요건, 뉴질랜드 정착 의지 입증을 요구합니다. 정착 의지를 실제 체류로 입증한다면 신청 직전 두 12개월 구간 각각에서 거주자로 184일 이상 체류해야 합니다. 두 구간의 합계만으로는 충족 여부를 판단할 수 없습니다.'} <a href={sources.nzPr}>{en ? 'Immigration New Zealand PRV guidance' : '뉴질랜드 이민청 PRV 안내'}</a> · <a href={sources.nzCommitment}>{en ? 'Commitment routes' : '정착 의지 입증 경로'}</a></p>
      <p>{en
        ? 'Citizenship by grant uses a separate calculation. Most applicants need five years of residence, at least 240 days as a resident in each 12-month period and at least 1,350 resident days in total. A qualifying Resident Visa allowing indefinite stay can count without conversion to a PRV. Check basic conversational English, good character and intention to continue living in New Zealand as well.'
        : '일반 귀화(citizenship by grant)는 별도로 계산합니다. 대부분 거주자 자격으로 5년간 각 12개월 구간에 최소 240일, 5년 합계 최소 1,350일을 실제 체류해야 합니다. 기간 제한 없이 거주할 수 있는 해당 거주 비자라면 PRV로 변경하기 전 기간도 인정될 수 있습니다. 기초 영어 대화 능력, 품행, 뉴질랜드에 계속 거주할 의향도 확인하세요.'} <a href={sources.nzPresence}>{en ? 'Citizenship presence calculation' : '시민권 실제 체류 일수 계산법'}</a> · <a href={sources.nzCitizen}>{en ? 'Current citizenship requirements' : '현행 시민권 요건'}</a></p>
      <p>{en
        ? 'Is there a New Zealand citizenship test today? Not this announced test. Applicants currently declare that they understand the responsibilities and privileges of citizenship. The government plans to introduce it for most new citizenship-by-grant applicants from late 2027. The announced format is 20 multiple-choice questions in English, in person, with at least 15 correct. It does not apply to PRV applications or to citizenship applications submitted before the requirement starts. Check the official page for the effective date and study materials as they are published.'
        : '뉴질랜드 시민권 시험을 지금 봐야 하나요? 이번에 발표된 시험은 아직 시행되지 않습니다. 현재 신청자는 시민권자의 책임과 권리를 이해하고 있다고 선언합니다. 정부는 2027년 말부터 대부분의 신규 일반 귀화 신청자에게 대면 영어 객관식 20문항(15문항 이상 정답) 시험을 도입할 계획입니다. PRV 신청이나 시험 요건 시행 전에 접수된 시민권 신청에는 적용되지 않습니다. 정확한 시행일과 공식 학습 자료는 정부 안내에서 확인하세요.'} <a href={sources.nzTest}>{en ? 'Department of Internal Affairs test announcement' : '뉴질랜드 내무부 시민권 시험 안내'}</a></p>
      <p><a data-google-vignette="false" href={practice + 'new-zealand-residence-citizenship'}>{en ? 'Practise New Zealand residence and citizenship: 20 questions' : '뉴질랜드 영주권·시민권 20문항 풀기'}</a></p>
    </section>
    <section aria-labelledby="check-your-reasoning">
      <h2 id="check-your-reasoning">{en ? 'A quick check: which clock are you using?' : '한 문제 풀어 보기: 어떤 기간 기준을 쓰고 있나요?'}</h2>
      <p>{en
        ? 'Imagine a New Zealand resident who spends 175 resident days in one 12-month period and 193 in the other. Is their 368-day total enough for the PRV physical-presence option?'
        : '뉴질랜드 거주자가 한 12개월 구간에 175일, 다른 구간에 193일을 체류했다고 해봅시다. 합계 368일이라면 PRV의 실제 체류 일수 경로를 충족할까요?'}</p>
      <details><summary>{en ? 'Check the answer' : '정답 확인'}</summary><p>{en
        ? 'No. The shorter period is below 184 days. This rule is for one PRV commitment option; it is not the citizenship calculation.'
        : '아니요. 짧은 구간은 184일에 못 미칩니다. 이 규정은 PRV의 정착 의지를 입증하는 방법 중 하나이며, 시민권 실제 체류 일수 계산법과는 다릅니다.'}</p></details>
    </section>
    <footer className={styles.sources}>
      <p><a href={franceSpainGuides[locale].path}>{en ? "France and Spain residence and citizenship guide" : "프랑스·스페인 영주권·시민권 가이드"}</a></p>
      <p>{en ? 'Sources checked December 11, 2026. These original English and Korean questions are unofficial study aids, not exam simulations or personal immigration advice.' : '공식 출처 확인일: 2026년 12월 11일. 영어·한국어 자체 문항은 비공식 학습용이며, 모의시험 또는 개인별 이민 자문이 아닙니다.'}</p>
      <p><a href={residenceGuides[locale].path}>{en ? 'Compare other residence and citizenship study routes' : '다른 나라 영주권·시민권 학습 경로 비교하기'}</a></p>
    </footer>
  </>;
}
