import type { Locale } from '@/lib/contracts';
import { franceSpainGuides, germanyNewZealandGuides } from '@/lib/blog';
import styles from './blog.module.css';

const sources = {
  franceResidence: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F17359',
  franceResidenceExam: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F39530',
  franceNaturalisation: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2213',
  franceNaturalisationExam: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F39426',
  spainResidence: 'https://www.inclusion.gob.es/web/migraciones/w/49.-autorizacion-de-residencia-de-larga-duracion-nacional',
  spainNationality: 'https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#a22',
  spainApplication: 'https://www.mjusticia.gob.es/es/ciudadania/tramites/solicitud-nacionalidad-espanola-residencia',
  spainCCSE: 'https://cervantes.org/es/examenes/ccse',
};

export function FranceSpainArticle({ locale }: { locale: Locale }) {
  const en = locale === 'en';
  const other = en ? 'ko' : 'en';
  const practice = (en ? '/en' : '') + '/immigration-practice/';

  return <>
    <p>{en
      ? 'Before booking a civic test, check what you are applying for. France has different civic exam versions for residence and naturalisation. Spain has a constitutional and sociocultural exam, the CCSE, for nationality by residence where required. The ordinary Spanish long-term residence route has its own requirements.'
      : '시민 지식 시험을 예약하기 전에 신청하려는 자격부터 확인하세요. 프랑스는 체류카드와 귀화에 서로 다른 유형의 시민시험을 적용합니다. 스페인에서는 거주에 의한 국적 취득에 해당 요건이 적용될 경우 헌법·사회문화 시험인 CCSE를 치릅니다. 일반 장기체류 허가에는 별도 요건이 있습니다.'}</p>
    <p><a href={franceSpainGuides[other].path} hrefLang={other} lang={other}>{en ? '한국어로 읽기' : 'Read in English'}</a></p>

    <section aria-labelledby="france">
      <h2 id="france">{en ? 'France’s long-term resident card and civic exams' : '프랑스 EU 장기거주자 카드와 시민시험'}</h2>
      <p>{en
        ? 'The standard EU long-term resident route generally looks for five years of qualifying lawful, continuous residence in France. The authorities consider health insurance and resources. On the ordinary first application where integration requirements apply, check the B1 French requirement and the resident-card civic exam.'
        : '일반적인 EU 장기거주자 카드 경로는 프랑스에서 인정되는 자격으로 5년간 합법적으로 끊김 없이 거주했는지 확인합니다. 건강보험과 소득 등 생계 자원도 심사합니다. 통합 요건이 적용되는 일반적인 최초 신청이라면 프랑스어 B1과 거주자 카드용 시민시험을 확인하세요.'} <a href={sources.franceResidence}>{en ? 'EU long-term resident card requirements' : 'EU 장기거주자 카드 공식 요건'}</a></p>
      <p>{en
        ? 'For ordinary naturalisation by decree, five years of residence is the general rule and exceptions exist. Check the B2 French requirement, the naturalisation civic exam and the interview. For both exam versions, the official format is 40 questions in French, with 32 correct answers required.'
        : '일반적인 법령에 의한 귀화의 기본 거주 요건은 5년이며 예외가 있습니다. 프랑스어 B2, 귀화용 시민시험, 면접 요건을 확인하세요. 두 시험은 프랑스어로 40문항이 출제되며 32문항 이상 맞혀야 통과합니다.'} <a href={sources.franceNaturalisation}>{en ? 'Naturalisation requirements' : '귀화 공식 요건'}</a> · <a href={sources.franceNaturalisationExam}>{en ? 'Naturalisation civic exam' : '귀화용 시민시험 안내'}</a></p>
      <p>{en
        ? 'Worked example. You passed the resident-card civic exam and are now preparing a naturalisation-by-decree application. Check the naturalisation version before booking. The version on your earlier certificate was for a different procedure.'
        : '예시를 풀어 보세요. 거주자 카드용 시민시험에 합격한 뒤 법령에 의한 귀화를 준비하고 있다면, 시험을 예약하기 전에 귀화용 유형을 확인하세요. 이전 합격증은 거주자 카드 절차에 해당합니다.'} <a href={sources.franceResidenceExam}>{en ? 'Residence civic exam versions' : '체류용 시민시험 유형 안내'}</a></p>
      <p><a data-google-vignette="false" href={practice + 'france-residence-citizenship'}>{en ? 'Practise France residence and citizenship with 20 questions' : '프랑스 장기체류·시민권 20문항 풀기'}</a></p>
    </section>

    <section aria-labelledby="spain">
      <h2 id="spain">{en ? 'Spain’s long-term residence, CCSE and DELE' : '스페인 장기체류와 시민권 시험 CCSE·DELE'}</h2>
      <p>{en
        ? 'Under the standard national long-term residence route, the usual qualifying period is five years of lawful, continuous residence. The authorisation allows you to reside and work indefinitely in Spain. The identity card for foreign nationals (TIE) has its own renewal schedule.'
        : '스페인 일반 국내 장기체류 경로의 기본 기준은 합법적이고 연속적인 거주 5년입니다. 이 허가를 받으면 스페인에서 기한 제한 없이 거주하고 일할 수 있습니다. 외국인 신분증(TIE)의 갱신 일정은 별도로 확인하세요.'} <a href={sources.spainResidence}>{en ? 'National long-term residence requirements' : '스페인 국내 장기체류 공식 요건'}</a></p>
      <p>{en
        ? 'The general period for nationality by residence is ten years of lawful, continuous residence immediately before applying. Article 22 of the Civil Code lists shorter periods for qualifying applicants. If testing applies, CCSE covers the constitution and social and cultural knowledge in Spanish. DELE A2 or higher is a separate way to show Spanish proficiency under the relevant requirements.'
        : '거주에 의한 국적 취득의 기본 거주 요건은 신청 직전 10년간의 합법적이고 연속적인 거주입니다. 스페인 민법 제22조는 특정 조건에 해당하는 신청자에게 더 짧은 기간을 적용합니다. 시험이 필요한 경우 CCSE는 스페인어로 헌법과 사회·문화 지식을 평가합니다. DELE A2 이상은 별도의 스페인어 능력 증명입니다.'} <a href={sources.spainNationality}>{en ? 'Civil Code, Article 22' : '스페인 민법 제22조'}</a> · <a href={sources.spainApplication}>{en ? 'Nationality documents and test exemptions' : '국적 신청 서류와 시험 면제 안내'}</a></p>
      <p>{en
        ? 'Worked example. You are eligible for an exemption from DELE because you are a national of a country where Spanish is an official language. Check CCSE separately. A DELE exemption on that basis does not give you a CCSE exemption.'
        : '예시를 풀어 보세요. 스페인어가 공용어인 국가의 국적을 근거로 DELE 면제를 받더라도 CCSE 요건은 별도로 확인해야 합니다. 이 사유로 DELE가 면제된다고 해서 CCSE까지 면제되는 것은 아닙니다.'} <a href={sources.spainCCSE}>{en ? 'Instituto Cervantes CCSE preparation materials' : '세르반테스 문화원 CCSE 공식 학습 자료'}</a></p>
      <p><a data-google-vignette="false" href={practice + 'spain-residence-citizenship'}>{en ? 'Practise Spain residence and citizenship with 20 questions' : '스페인 장기체류·시민권 20문항 풀기'}</a></p>
    </section>

    <footer className={styles.sources}>
      <p>{en
        ? 'Quizeey wrote these unofficial English and Korean study questions. Use the linked official sources to confirm the rules and exceptions for your application. Sources checked December 10, 2026.'
        : 'Quizeey가 제작한 비공식 영문·국문 연습문제입니다. 본인의 신청 유형에 적용되는 최신 요건과 예외는 연결된 공식 자료에서 확인하세요. 출처 확인일은 2026년 12월 10일입니다.'}</p>
      <p><a href={germanyNewZealandGuides[locale].path}>{en ? 'Germany and New Zealand residence and citizenship guide' : '독일·뉴질랜드 영주권·시민권 가이드'}</a></p>
    </footer>
  </>;
}
