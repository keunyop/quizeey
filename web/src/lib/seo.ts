import { koreanCivicExams } from './korean-civic-exams';
import type { Metadata, MetadataRoute } from 'next';
import { findRoute,legacy,parseQuery,routesForExam,type LegacyRoute,type Locale } from './contracts';
import { examName } from './exam-catalog';
import { authoredSetSummary, authoredSetSummaries, isAuthoredVersion, authoredVersionLabel } from './authored-practice';
import { studyGuideSitemap } from './study-guides';
import { satEvidence } from './sat-evidence';
import { mathSet } from './math-practice';
import { blogSitemap } from './blog';
import { certificationFor } from './certifications';
import { irelandSpsvPath, irelandSpsvForm } from './ireland-spsv';
import { koreanCookingPath, unavailableCookingExam } from './cooking-availability';

export const searchMarkets = {
  ko: { languages: ['ko', 'ko-KR'], openGraph: 'ko_KR', alternateOpenGraph: [] },
  en: { languages: ['en', 'en-US', 'en-CA'], openGraph: 'en_US', alternateOpenGraph: ['en_CA'] },
} as const;

import { homeSearchCopy } from './home-copy';
export { homeSearchCopy } from './home-copy';

export function searchCopy(path: string, query: URLSearchParams, exam: LegacyRoute) {
  const locale = exam.locale as Locale;
  const canonical = canonicalPath(path, query);
  const base = canonical.split('?')[0];
  if (base === '/' || base === '/en') return homeSearchCopy[locale];
  let title = exam.title || `${examName(exam)} - Quizeey`;
  let description = exam.description || undefined;
  if (exam.testId) {
    const input = parseQuery(query, path.endsWith('/test'));
    const name = examName(exam);
    description = locale === 'ko'
      ? `${name} 기출문제와 연습문제를 Quizeey에서 풀어보세요. 한국어 CBT 문제 풀이, 정답 확인, 오답 복습으로 ${name} 시험을 준비할 수 있습니다.`
      : `Prepare for ${name} with free English practice questions on Quizeey. Check your answers, review mistakes and build your exam knowledge at your own pace.`;
    if (exam.template === 'authored-practice' && exam.description) description = exam.description;
    const authored = authoredSetSummary(exam.testId, locale, input.verNbr);
    const sqld = locale === 'ko' && exam.testId === '5' && base === '/sqlp-developer';
    // The archive's version key is an internal set number, not the exam sitting.
    const sqldArchive = sqld && input.verNbr > 0 && !isAuthoredVersion(input.verNbr);
    if (sqld) {
      title = sqldArchive ? 'SQLD 기출문제 CBT - Quizeey' : 'SQLD 기출문제 CBT | 무료 문제풀이·해설·오답 복습 - Quizeey';
      description = sqldArchive
        ? 'SQLD 기출문제 중 일부를 무료 CBT로 풀고 정답을 확인하세요. 해설이 없는 문항도 있습니다.'
        : 'SQLD 기출문제 중 일부를 회차별로 골라 무료 CBT로 풀어보세요. 해설이 있는 자체 제작 연습문제로 JOIN과 집계 문제를 익히고 오답을 다시 풀 수 있습니다.';
    }
    if (isAuthoredVersion(input.verNbr) && authored) {
      if (exam.template !== 'authored-practice') title = `${name} ${locale === 'ko' ? '연습문제' : 'Practice Questions'} - Quizeey`;
      description = input.verNbr === 202610 && exam.template === 'authored-practice' && exam.description ? exam.description : locale === 'ko'
        ? `${name} ${authored.name} 회차: 정답과 해설이 있는 연습문제 ${authored.count}개.`
        : `${name}, ${authored.name}: ${authored.count} practice questions with answers and explanations.`;
      if (authored.scope && exam.template !== 'authored-practice') description += ` ${authored.scope}`;
      const math = mathSet(exam.testId, input.verNbr);
      if (math) {
        title = `${math.name} Practice on Ratios, Rates and Percentages - Quizeey`;
        description = `${math.scope} Try ${authored.count} free questions with worked explanations and a score by topic.`;
      }
      if (locale === 'en' && exam.testId === satEvidence.id && input.verNbr === satEvidence.version) {
        title = satEvidence.title + ' - Quizeey';
        description = satEvidence.scope;
      }
      if (locale === 'ko' && koreanCivicExams[exam.testId]) {
        description = `${name}의 영어 연습문제 ${authored.count}개를 풀고 정답과 영어 해설을 확인하세요.`;
      }
    }
    if (locale === 'en' && exam.testId === '170' && base === '/en/az-900') {
      title = 'Free AZ-900 Practice Questions with Answers | Azure Fundamentals - Quizeey';
    }
    if (canonical === koreanCookingPath) {
      title = '한식조리기능사 필기 기출문제 CBT | 무료 풀이와 오답 복습 - Quizeey';
      description = '한식조리기능사 필기 기출문제를 회차별로 풀고 틀린 문제를 다시 풀어보세요. 해설이 필요하면 시험 회차에서 월별 연습문제를 선택하세요.';
    }
    if (['/craftsman-cook-western-food', '/craftsman-cook-japanese-food', '/craftsman-cook-chinese-food'].includes(canonical)) {
      title = `${name} 필기 CBT | 무료 연습문제 60개와 해설 - Quizeey`;
    }
    if (canonical === '/en/california-real-estate-salesperson') {
      title = 'Free California Real Estate Salesperson Practice Test | Quizeey';
      description = 'Practise for the California real estate salesperson exam with free questions on seller disclosures, agency and contracts. Check answers and review explanations.';
    }
    if (canonical === '/en/foodsafe-level-1') {
      title = 'Free FOODSAFE Level 1 Practice Test for BC with Answers | Quizeey';
      description = 'Try a free FOODSAFE Level 1 practice test for British Columbia. Check answers and explanations on food storage, cooling and sanitation, or start with one question.';
    }
    if (canonical === '/en/foodsafe-level-1?verNbr=202611' && authored) {
      title = `Free FOODSAFE Level 1 Practice Test – ${authored.count} BC Questions`;
      description = `Practise with ${authored.count} original questions for BC FOODSAFE Level 1. Check answers and explanations on safe storage, cooling, allergens and sanitation.`;
    }
    if (canonical === '/en/ontario-g1') {
      description = 'Practise for the Ontario G1 knowledge test with 30 free questions and explanations on road signs, rules of the road and G1 licence restrictions. Set 2026-10.';
    }
    if (canonical === '/en/ccna-200-301') {
      title = 'Free CCNA 200-301 Practice Questions with Answers | Quizeey';
      description = 'Practise IPv4 subnetting, routing and switching in English. Try five CCNA questions or open the 23-question October set with explanations and mistake review.';
    }
    const certification = certificationFor(exam.testId);
    if (locale === 'en' && certification?.status === 'retired') {
      title = `${name} — Retired Exam Archive - Quizeey`;
      description = certification.note;
    }
    const versionLabel = isAuthoredVersion(input.verNbr) ? authoredVersionLabel(input.verNbr) : String(input.verNbr);
    const spsvForm = base === irelandSpsvPath ? irelandSpsvForm(input.verNbr) : undefined;
    const qualifiers = locale === 'ko'
      ? [sqldArchive ? `세트 ${versionLabel}` : input.verNbr ? `${versionLabel} 회차` : '', input.page > 1 ? `${input.page}페이지` : '']
      : [input.verNbr ? spsvForm?.label ?? `Set ${versionLabel}` : '', input.page > 1 ? `Page ${input.page}` : ''];
    const detail = qualifiers.filter(Boolean).join(' · ');
    if (detail) {
      title = `${title.replace(/\s*[-|]\s*Quizeey\s*$/i, '')} · ${detail} - Quizeey`;
      description += ` (${detail})`;
    }
  }
  return { title, description };
}

export function canonicalPath(path:string,query:URLSearchParams){
  const input=parseQuery(query,path.endsWith('/test'));
  let canonical=['/','/kr','/app'].includes(path)?'/':path.startsWith('/kr/')?path.slice(3):path;
  if(path.endsWith('/test')&&input.testId)canonical=routesForExam(input.testId,path.startsWith('/en/')?'en':'ko').find(r=>!r.path.endsWith('/test'))?.path??canonical;
  // Home and static pages do not select questions, sets or practice pages.
  const route = findRoute(canonical);
  if (route && !route.testId) return canonical;
  const params=new URLSearchParams();
  if(input.questId)params.set('questId',input.questId);
  if(input.verNbr)params.set('verNbr',String(input.verNbr));
  if(!input.questId&&input.page>1)params.set('page',String(input.page));
  return canonical+(params.size?'?'+params:'');
}
export function seoAlternates(path:string,query:URLSearchParams,origin:string):Metadata['alternates']{
  const canonical=canonicalPath(path,query);
  const base=canonical.split('?')[0];const suffix=canonical.slice(base.length);
  if (base === irelandSpsvPath) return { canonical: origin + canonical, languages: { 'en-IE': origin + canonical } };
  const route=findRoute(base);
  const languages:Record<string,string>={};
  const add=(locale:Locale,url:string)=>{
    for(const language of searchMarkets[locale].languages)languages[language]=url;
  };
  if(base==='/'||base==='/en'){
    add('ko',origin+'/');add('en',origin+'/en');languages['x-default']=origin+'/';
  }
  else {
    if(route)add(route.locale as Locale,origin+canonical);
    const ko=base.startsWith('/en/')?base.slice(3):base;
    const a=findRoute(ko),b=findRoute('/en'+ko);
    // Shared exam identity and identical slug are required; titles are not translations.
    // These civic pages share one question bank, including set and question IDs.
    const sharedCivicBank = a?.testId && (koreanCivicExams[a.testId] || ko.startsWith('/immigration-practice/'));
    if ((!suffix || sharedCivicBank) && a && b && ((a.testId && a.testId === b.testId) || ['/about','/privacy'].includes(ko))) {
      add('ko', origin + ko + suffix);
      add('en', origin + '/en' + ko + suffix);
    }
  }
  return {canonical:origin+canonical,...(Object.keys(languages).length?{languages}:{})};
}

export function searchMetadata(path: string, query: URLSearchParams, exam: LegacyRoute, origin: string, publicProduction: boolean): Metadata {
  const { title, description } = searchCopy(path, query, exam);
  const market = path === irelandSpsvPath ? { openGraph: 'en_IE', alternateOpenGraph: [] } : searchMarkets[exam.locale as Locale];
  const input = parseQuery(query, path.endsWith('/test'));
  return {
    title: { absolute: title }, description,
    // Direct questions remain excluded until their publication policy is verified.
    robots: { index: publicProduction && !input.questId && !unavailableCookingExam(path), follow: publicProduction },
    ...(publicProduction ? { alternates: seoAlternates(path, query, origin) } : {}),
    openGraph: {
      title, description, locale: market.openGraph, alternateLocale: [...market.alternateOpenGraph],
      ...(publicProduction ? { url: origin + canonicalPath(path, query) } : {}),
      siteName: 'Quizeey', type: 'website',
    },
    twitter: { card: 'summary', title, description },
  };
}

export function pageStructuredData(path: string, query: URLSearchParams, exam: LegacyRoute, origin: string) {
  const locale = exam.locale as Locale;
  const home = locale === 'en' ? '/en' : '/';
  const url = origin + canonicalPath(path, query);
  const isHome = canonicalPath(path, query).split('?')[0] === home;
  const copy = searchCopy(path, query, exam);
  const input = parseQuery(query, path.endsWith('/test'));
  const authored = exam.testId && isAuthoredVersion(input.verNbr) && !input.questId ? authoredSetSummary(exam.testId, locale, input.verNbr) : undefined;
  const website = {
    '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: 'Quizeey',
    inLanguage: ['ko-KR', 'en-US', 'en-CA'],
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: locale === 'ko' ? '자격증 기출문제' : 'Practice exams', item: origin + home },
      { '@type': 'ListItem', position: 2, name: examName(exam), item: url },
    ],
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [website, {
      '@type': isHome ? 'CollectionPage' : 'WebPage', '@id': url + '#webpage', url,
      name: copy.title, description: copy.description,
      inLanguage: path === irelandSpsvPath ? 'en-IE' : locale === 'ko' ? 'ko-KR' : ['en-US', 'en-CA'],
      isPartOf: { '@id': website['@id'] },
      ...(authored ? { mainEntity: {
        '@type': ['CreativeWork', 'LearningResource'], name: `${examName(exam)} · ${authored.name}`,
        url, description: copy.description, inLanguage: authored.languages,
        learningResourceType: 'Practice questions', educationalUse: 'Self-study', isAccessibleForFree: true,
      } } : {}),
      ...(!isHome && exam.testId ? { breadcrumb: { '@id': breadcrumb['@id'] } } : {}),
    }, ...(!isHome && exam.testId ? [breadcrumb] : [])],
  };
}

export function serializeStructuredData(data: ReturnType<typeof pageStructuredData>) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
export function publicSitemap(origin:string):MetadataRoute.Sitemap{
  const routes = legacy.routes.filter(r=>!unavailableCookingExam(r.path)&&!['/kr','/app'].includes(r.path)&&!r.path.startsWith('/kr/')&&!r.path.endsWith('/test'));
  return [...routes.flatMap(route => {
    const queries = [new URLSearchParams()];
    const sets = route.testId ? authoredSetSummaries(route.testId, route.locale as Locale) : [];
    for (const set of sets) {
      for (let page = 1; page <= Math.ceil(set.count / 20); page++) {
        queries.push(new URLSearchParams({ verNbr: String(set.version), ...(page > 1 ? { page: String(page) } : {}) }));
      }
    }
    return queries.map(query => ({
      url: origin + canonicalPath(route.path, query),
      alternates: { languages: seoAlternates(route.path, query, origin)?.languages as Record<string,string> | undefined },
    }));
  }), ...studyGuideSitemap(origin), ...blogSitemap(origin)];
}
