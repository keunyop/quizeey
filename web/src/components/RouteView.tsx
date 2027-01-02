import { immigrationPracticeSets } from '@/lib/immigration-practice-data';
import { satEvidence } from '@/lib/sat-evidence';
import { GedMeanChecks, gedMeanAnchor } from './GedMeanChecks';
import { SatTransitionChecks, satTransitionAnchor } from './SatTransitionChecks';
import { SatSynthesisChecks, satSynthesisAnchor } from './SatSynthesisChecks';
import { mathSet, mathSets, mathVersion } from '@/lib/math-practice';
import { franceSpainGuides, germanyNewZealandGuides, irelandSpsvGuidePost, residenceGuides } from '@/lib/blog';
import type { Metadata } from "next";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { headers, cookies } from 'next/headers';
import { randomUUID } from 'node:crypto';
import { ExamSearch } from "./ExamSearch";
import { RelatedStudyGuide, StudyGuideCards } from './StudyGuides';
import { BlogDiscovery, SubnetDiscovery, CloudDiscovery, PrintingDiscovery, RoadSignsDiscovery, CcnaDiscovery, KoreanCookingDiscovery } from './Blog';
import { ExamLink } from "./ExamLink";
import { foodsafeTopics, quickPractice } from '@/lib/quick-practice';
import { CopyQuestionLink } from './CopyQuestionLink';
import { californiaDisclosurePost, bcTrafficLightsPost, foodsafeCoolingPost, foodsafeCrossContaminationPost, ccnaRoutingPost, westernSaucesPost } from '@/lib/blog';
import { ExamHeading } from "./ExamHeading";
import { CertificationNotice, CertificationPracticeLinks } from './CertificationContext';
import { isRetiredExam } from '@/lib/certifications';
import { SubmissionDialog } from "./SubmissionDialog";
import { examPopularity } from "@/server/exam-popularity";
import { Practice } from "./Practice";
import { PracticeSettings } from './PracticeSettings';
import { cookingExam, CookingTopics } from './CookingTopics';
import { SqldSets } from './SqldSets';
import { readSessionSettings, sessionCookie, lastSetCookie, readLastSet } from '@/lib/practice-session';
import { ExamComments } from "./ExamComments";
import { ThemeToggle } from "./ThemeToggle";
import { forumConfigured } from "@/server/forum-database";
import { findRoute, legacy, parseQuery, routesForExam, type Locale } from "@/lib/contracts";
import { messages } from "@/lib/i18n";
import { loadLearningStore } from '@/server/learning-store';
import { learningHtml,staticPage } from "@/lib/content";
import { environment } from "@/lib/environment";
import { examName } from "@/lib/exam-catalog";
import { isAuthoredVersion, authoredSetSummaries, authoredSetSummary } from "@/lib/authored-practice";
import { Icon } from "./Icon";
import { irelandSpsvExamId, irelandSpsvForms, irelandSpsvFormPath, irelandSpsvQuestionCount } from '@/lib/ireland-spsv';
import { canonicalPath,searchMetadata,pageStructuredData,serializeStructuredData } from '@/lib/seo';
import { Monetization,AdSlot } from './Monetization';
import { cookingAvailabilityDescription, koreanCookingPath, missingCookingTarget, unavailableCookingExam } from '@/lib/cooking-availability';

const immigrationGuidesByExam: Partial<Record<string, typeof residenceGuides>> = {
  '273': germanyNewZealandGuides,
  '274': germanyNewZealandGuides,
  '275': franceSpainGuides,
  '276': franceSpainGuides,
};

export type Query = Record<string, string | string[] | undefined>;
export function queryParams(query: Query) {
  const result = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) value.forEach((v) => result.append(key, v));
    else if (value !== undefined) result.set(key, value);
  }
  return result;
}
function resolve(path: string, query: Query) {
  const route = findRoute(path);
  if (!route) notFound();
  const input = parseQuery(queryParams(query), path.endsWith("/test"));
  const exam = path.endsWith("/test") && input.testId ? routesForExam(input.testId, route.locale as Locale)[0] : route;
  if (!exam) notFound();
  if (input.testId && exam.testId && input.testId !== exam.testId) notFound();
  return { route, exam, input };
}
export function routeMetadata(path: string, query: Query): Metadata {
  const { exam } = resolve(path, query);
  const env=environment(process.env);
  return searchMetadata(path,queryParams(query),exam,env.origin,env.stage==='production'&&!env.protectedReview);
}

export async function RouteView({ path, query }: { path: string; query: Query }) {
  const { route, exam, input } = resolve(path, query);
  const unavailable = unavailableCookingExam(path);
  const cookingQuery = new URLSearchParams();
  if (unavailable) {
    if (input.questId) cookingQuery.set('questId', input.questId);
    if (query.verNbr !== undefined) cookingQuery.set('verNbr', String(input.verNbr));
    if (input.page > 1) cookingQuery.set('page', String(input.page));
    if (input.count) cookingQuery.set('count', String(input.count));
  }
  // Stop before loading questions or mounting any practice/session persistence.
  // Old question, set, page and testId queries must show the same accurate notice.
  if (unavailable) return <>
    <a className="skip-link" href="#main">본문 바로가기</a>
    <header className="site-header">
      <a className="brand" href="/" translate="no"><img src="/img/letter-q.svg" width="30" height="30" alt="" />Quizeey</a>
      <nav aria-label="메인 메뉴"><ThemeToggle locale="ko" /><a href="/">시험 목록</a></nav>
    </header>
    <main id="main" className="container">
      <a className="back-link" href="/"><Icon name="back" />시험 목록</a>
      <article className="static-copy">
        <h1>{unavailable} 문제 제공 안내</h1>
        <p>{cookingAvailabilityDescription(unavailable)}</p>
        <p>한식 문제는 {unavailable} 시험 대비용 문제로 제공하지 않습니다.</p>
        <p>이전에 이 주소에서 푼 한식 문제의 답안과 북마크는 삭제하지 않았습니다. 기록은 같은 브라우저의 한식조리기능사 학습에 남아 있으며, 이전 회차·문제 수·페이지 또는 개별 문제 조건에서 확인할 수 있습니다.</p>
        <a className="button-link" href={koreanCookingPath}>한식조리기능사 문제풀기로 이동<Icon name="arrow" /></a>
        {cookingQuery.size > 0 && <p><a href={`${koreanCookingPath}?${cookingQuery}`}>이전 주소의 회차·문제 조건으로 한식 문제 열기</a></p>}
      </article>
    </main>
    <footer className="site-footer"><nav aria-label="사이트 정보"><a href="/about">소개</a><a href="/privacy">개인정보처리방침</a></nav></footer>
  </>;
  const locale = route.locale as Locale;
  const m = messages[locale];
  const home = locale === "en" ? "/en" : "/";
  const isHome = ["/", "/kr", "/en", "/app"].includes(path);
  const examRoutes = legacy.routes.filter((r) => r.testId && r.locale === locale && !r.path.startsWith("/kr/"));
  const cookieStore = exam.testId ? await cookies() : undefined;
  const spsv = exam.testId === irelandSpsvExamId && locale === 'en';
  const gedMeanEntry = path === '/en/ged-math' && !input.questId && query.verNbr === undefined && !input.count && input.page === 1;
  const satReadingEntry = path === satEvidence.path && !input.questId && query.verNbr === undefined && !input.count && input.page === 1;
  const defaultVersion = spsv && !input.questId ? irelandSpsvForms[0].version : 0;
  const defaultCount = spsv ? irelandSpsvQuestionCount : 20;
  const implicitSet = !!exam.testId && query.verNbr === undefined && !input.questId && input.page === 1;
  if (implicitSet) input.verNbr = readLastSet(cookieStore?.get(lastSetCookie(locale, exam.testId!))?.value) || defaultVersion;
  let cookieName = exam.testId ? sessionCookie(locale, exam.testId, input.verNbr) : '';
  let savedSettings = cookieName ? readSessionSettings(cookieName, cookieStore?.get(cookieName)?.value) : undefined;
  let count = input.count ?? savedSettings?.count ?? defaultCount;
  // The two linked CCNA drills share a fixed order. Their progress keys
  // already include the count, so keep the seed when switching lengths.
  if (exam.testId === '204' && input.verNbr === 202610 && savedSettings && savedSettings.seed !== 'legacy') {
    savedSettings = { ...savedSettings, count };
  }
  let session = exam.testId && !input.questId && input.page === 1
    ? (savedSettings?.count === count ? savedSettings : { seed: randomUUID(), count, expandedPool: true }) : undefined;
  const [initialStore, popularity, initialPreviousStore] = await Promise.all([
    loadLearningStore({examId:exam.testId??undefined,questionId:input.questId,version:input.verNbr,page:input.page,session:session?.seed === 'legacy' ? undefined : session}),
    isHome ? examPopularity(examRoutes) : Promise.resolve({}),
    session && !input.verNbr && !savedSettings && count === 20 ? loadLearningStore({examId:exam.testId!,page:1}) : Promise.resolve(undefined),
  ]);
  let store = initialStore;
  let previousStore = initialPreviousStore;
  // A stale or edited preference must not turn a valid exam URL into a 404.
  if (implicitSet && input.verNbr && !store.versions(exam.testId!, locale).some(version => version.number === input.verNbr)) {
    input.verNbr = defaultVersion;
    cookieName = sessionCookie(locale, exam.testId!, input.verNbr);
    savedSettings = readSessionSettings(cookieName, cookieStore?.get(cookieName)?.value);
    count = input.count ?? savedSettings?.count ?? defaultCount;
    session = savedSettings?.count === count ? savedSettings : { seed: randomUUID(), count, expandedPool: true };
    store = await loadLearningStore({examId:exam.testId!,version:input.verNbr,session:session.seed === 'legacy' ? undefined : session});
    previousStore = undefined;
  }
  const previewSamples=environment(process.env).stage==='preview'&&store.source==='fixture';
  // Direct IDs are resolved before the bounded practice batch is selected.
  const batch = exam.testId ? session && session.seed !== 'legacy' ? store.sessionQuestions(exam.testId,locale,input.verNbr,count,session.seed, !session.expandedPool) : store.questions(exam.testId,locale,input.verNbr,input.questId,input.page) : [];
  const pagination=exam.testId&&!input.questId?store.pagination(exam.testId,locale,input.verNbr,input.page):undefined;
  const versions = exam.testId ? store.versions(exam.testId, locale) : [];
  const missingVersion = exam.testId && input.verNbr && !versions.some(version => version.number === input.verNbr);
  if (missingVersion || (pagination && input.page > pagination.pages)) {
    const target = missingCookingTarget(path, queryParams(query));
    if (target && versions.some(version => version.number === 202611)) {
      if (missingVersion && input.verNbr === 202610) permanentRedirect(target);
      // Page counts can grow, so don't cache an overflow redirect permanently.
      redirect(target);
    }
    notFound();
  }
  const nextPage = pagination && input.verNbr && count === 20 && input.page < pagination.pages
    ? `${path}?${new URLSearchParams({ ...(path.endsWith('/test') ? { testId: exam.testId! } : {}), verNbr: String(input.verNbr), page: String(input.page + 1) })}` : undefined;
  if(input.questId&&!batch.length)notFound();
  const sanitizeQuestion = (q: (typeof batch)[number]) => ({ ...q, text: learningHtml(q.text), explanation:q.explanation===null?null:learningHtml(q.explanation),
    reference:q.reference?learningHtml(q.reference):q.reference,
    choices: q.choices.map((c) => ({ ...c, text: learningHtml(c.text) })) });
  const publicBatch = batch.map(sanitizeQuestion);
  const previousBatch = previousStore?.questions(exam.testId!,locale).map(sanitizeQuestion);
  const examPath = exam.testId ? routesForExam(exam.testId, locale).find(route => !route.path.endsWith('/test'))?.path ?? path : path;
  const immigration = examPath.includes('/immigration-practice/')
    ? immigrationPracticeSets.find(set => examPath.endsWith('/' + set.slug))
    : undefined;
  const immigrationGuide = (immigrationGuidesByExam[exam.testId ?? ''] ?? residenceGuides)[locale];
  let examDescription = exam.headings.slice(1);
  const math = mathSet(exam.testId ?? '', input.verNbr || (input.questId ? publicBatch[0]?.version : 0));
  if (math) examDescription = [`${math.scope} This set includes ${math.questions.length} original questions with worked explanations.`];
  if (!input.verNbr && !input.questId && mathSet(exam.testId ?? '', mathVersion)) {
    examDescription = ['The October set covers mixed math skills. The December set focuses on ratios, rates and percentages. Choose a set to work through it in order.'];
  }
  if (exam.testId === satEvidence.id && locale === 'en' && (input.verNbr || publicBatch[0]?.version) === satEvidence.version && (input.verNbr || input.questId)) examDescription = [satEvidence.scope];
  if (exam.testId === '239' && locale === 'en') {
    const version = input.verNbr || (input.questId ? publicBatch[0]?.version : undefined);
    const set = version ? authoredSetSummary(exam.testId, locale, version) : undefined;
    const topics = 'Practise CLF-C02 cloud concepts, security and compliance, AWS services, and billing and pricing.';
    examDescription = set
      ? [`The ${set.name} set contains ${set.count} original English practice questions with explanations. ${topics}`]
      : [topics + ' Open a monthly set to see how many questions it contains.'];
  }
  const foodsafe = examPath === '/en/foodsafe-level-1';
  const cooking = locale === 'ko' ? cookingExam(examPath, exam.testId) : undefined;
  const showSetLinks = implicitSet && !input.count && publicBatch.length > 0;
  const showCookingTopics = !!cooking && showSetLinks;
  const showSqldSets = showSetLinks && locale === 'ko' && exam.testId === '5' && examPath === '/sqlp-developer';
  const topicJump = showCookingTopics ? { href: '#cooking-topics', label: '주제별 문제' }
    : showSqldSets ? { href: '#sqld-sets', label: '기출·연습' } : undefined;
  if (foodsafe) {
    const version = input.verNbr || (input.questId ? publicBatch[0]?.version : undefined);
    const set = version && authoredSetSummary('240', 'en', version);
    const scope = 'Independent FOODSAFE Level 1 practice for British Columbia. Review food handling, temperature control and sanitation with explanations.';
    examDescription = [set ? `The ${set.name} set contains ${set.count} original questions. ${scope}` : scope];
  }
  const quickQuestion = input.questId && locale === 'en' && [...Object.values(quickPractice), ...foodsafeTopics]
    .find(item => item.href === `${examPath}?questId=${input.questId}&verNbr=${input.verNbr}`);
  let alternateLanguagePath = immigration
    ? (locale === 'en' ? examPath.slice(3) : '/en' + examPath) + (input.questId ? `?questId=${input.questId}&verNbr=202612` : input.verNbr ? `?verNbr=${input.verNbr}` : '')
    : locale === 'en' ? '/?lang=ko' : '/en?lang=en';
  if (exam.testId === '204') {
    const target = locale === 'ko' ? 'en' : 'ko';
    const params = new URLSearchParams({ lang: target });
    // The October bank is shared. November and legacy questions may only
    // exist in one language, so open the other locale's own exam in that case.
    if (input.verNbr === 202610 || (input.questId && publicBatch[0]?.version === 202610)) {
      if (input.questId) params.set('questId', input.questId);
      params.set('verNbr', '202610');
      if (!input.questId && input.page > 1) params.set('page', String(input.page));
      if (!input.questId && input.count) params.set('count', String(input.count));
    }
    alternateLanguagePath = (target === 'en' ? '/en' : '') + '/ccna-200-301?' + params;
  }
  const ontarioSet = path === '/en/ontario-g1' && exam.testId && implicitSet && input.count === undefined && publicBatch.length
    ? authoredSetSummary(exam.testId, locale)
    : undefined;
  const copy=staticPage(path);
  const env=environment(process.env);
  const commentsEnabled = forumConfigured();
  const integrations=env.adsEnabled&&env.analyticsEnabled&&(isHome||publicBatch.length>0)&&(await headers()).get('host')===new URL(env.origin).host;
  const pageContent = <>
        {copy ? <article className="static-copy" lang={copy.lang} dangerouslySetInnerHTML={{__html:copy.html}}/> : !exam.testId && exam.headings.length > 1 && <details className="exam-intro"><summary>{locale === "ko" ? "시험 소개" : "About this exam"}</summary>{exam.headings.slice(1).map((copy, i) => <p key={i}>{copy}</p>)}</details>}
        {exam.testId && <>
          {immigration && <section className="exam-intro" aria-label={locale === 'ko' ? '연습 안내' : 'About this practice'}>
            <p>{immigration.description[locale]}</p>
            <details><summary>{locale === 'ko' ? '공식 학습 자료' : 'Official study resources'}</summary>
              <ul>{immigration.sources.map(source => <li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul>
              <p>{locale === 'ko' ? '자료 확인일' : 'Sources checked'} · {immigration.checkedOn}</p>
            </details>
            <p><a href={immigrationGuide.path}>{immigrationGuide.title}</a></p>
          </section>}
          {locale === 'en' && <CertificationNotice examId={exam.testId} />}
          {ontarioSet && (input.verNbr !== ontarioSet.version || publicBatch.length < ontarioSet.count) && <a className="button-link" data-google-vignette="false" href={`${examPath}?verNbr=${ontarioSet.version}&count=${ontarioSet.count}`}>
            Practise all {ontarioSet.count} Ontario G1 questions<Icon name="arrow" />
          </a>}
          {spsv && !input.questId && <section className="exam-intro" aria-label="Ireland SPSV practice sets">
            <p>Two independent practice sets for the national Industry Knowledge module. The separate county Area Knowledge test is not included. Each practice question has one best answer; some official questions ask for two.</p>
            <ul>{irelandSpsvForms.filter(form => versions.some(version => version.number === form.version)).map(form => <li key={form.version}>
              <a href={irelandSpsvFormPath(form.version)} data-google-vignette="false">{form.label}: {irelandSpsvQuestionCount} questions</a>
            </li>)}</ul>
            <p><a href={irelandSpsvGuidePost.path}>{irelandSpsvGuidePost.title}</a></p>
          </section>}
          {foodsafe && !input.questId && input.page === 1 && <details className="catalog-guides">
            <summary>Try one FOODSAFE question by topic<Icon name="arrow" /></summary>
            <nav className="quick-practice" aria-label="FOODSAFE topics">
              {foodsafeTopics.map(item => <ExamLink key={item.href} href={item.href}>{item.label}</ExamLink>)}
            </nav>
          </details>}
          {locale === 'en' && exam.testId === satEvidence.id && !input.questId && input.verNbr !== satEvidence.version && <p><a href={satEvidence.path + '?verNbr=202612&count=5'} data-google-vignette="false">Try 5 SAT evidence and inference questions</a></p>}
          {gedMeanEntry && <p><a href={'#' + gedMeanAnchor} data-google-vignette="false">Try 3 GED average questions</a></p>}
          {satReadingEntry && <p><a href={'#' + satTransitionAnchor} data-google-vignette="false">Try 3 SAT transition questions</a> · <a href={'#' + satSynthesisAnchor} data-google-vignette="false">Try 3 SAT rhetorical synthesis questions</a></p>}
          {versions.length > 0 && <PracticeSettings locale={locale} versions={versions} version={input.verNbr} testId={exam.testId} includeTestId={path.endsWith('/test')} count={count} />}
          {publicBatch.length ? <Practice key={`${path}:${input.verNbr}:${input.page}:${input.questId ?? "all"}:${session?.seed ?? ''}:${count}`} cooking={cooking && { path: cooking.path, name: cooking.name }} topicJump={topicJump} questions={publicBatch} previousQuestions={previousBatch} locale={locale} testId={exam.testId} contentVersion={store.version} directId={input.questId} pageNumber={input.page} nextPage={nextPage} commentsEnabled={commentsEnabled} session={session ? { ...session, cookieName, version: input.verNbr, total: pagination?.total ?? publicBatch.length } : undefined} /> : <div className="empty-state" role="status"><div className="empty-icon"><Icon name="book" /></div><h2>{locale === "ko" ? "문제를 준비하고 있어요" : "Questions are not available yet"}</h2><p>{m.unavailable}</p><a className="button-link" href={home}>{m.home}<Icon name="arrow" /></a></div>}
          {cooking && showCookingTopics && <CookingTopics exam={cooking} />}
          {showSqldSets && <SqldSets versions={versions} />}
          {quickQuestion && <div className="question-links">
            <ExamLink href={examPath}>Continue with {examName(exam)} practice</ExamLink>
            <CopyQuestionLink key={quickQuestion.href} path={quickQuestion.href} />
          </div>}
          {isAuthoredVersion(input.verNbr) && !input.questId && publicBatch.length > 0 && <details className="practice-outline">
            <summary>{locale === "ko" ? `이 페이지의 연습문제 ${publicBatch.length}개` : `${publicBatch.length} questions on this page`}</summary>
            <ol start={(input.page - 1) * 20 + 1}>{publicBatch.map(question => <li key={question.id}>
              <a lang={question.contentLocale ?? locale} data-google-vignette="false" href={`${examPath}?questId=${question.id}&verNbr=${question.version}`} dangerouslySetInnerHTML={{ __html: question.text }} />
            </li>)}</ol>
          </details>}
          {!spsv && !showSqldSets && <nav className="legacy-links" aria-label={locale === 'ko' ? '월별 연습문제' : 'Monthly practice sets'}>
            <ul>{authoredSetSummaries(exam.testId!, locale).map(set => <li key={set.version}>
              <a href={`${examPath}?verNbr=${set.version}`}>{locale === 'ko' ? `${set.name} 연습문제 ${set.count}개` : `${set.name}: ${set.count} practice questions`}</a>
            </li>)}</ul>
          </nav>}
          {gedMeanEntry && <GedMeanChecks />}
          {satReadingEntry && <><SatTransitionChecks /><SatSynthesisChecks /></>}
          {locale === 'en' && <RelatedStudyGuide examPath={examPath} />}
          {locale === 'en' && examPath === '/en/comptia-n10-009' && <SubnetDiscovery />}
          {locale === 'en' && examPath === '/en/ccna-200-301' &&
            <p><a href={ccnaRoutingPost.path}>{ccnaRoutingPost.title}</a></p>}
          {locale === 'en' && examPath === '/en/az-900' && <CloudDiscovery />}
          {locale === 'en' && examPath === '/en/ontario-g1' && <RoadSignsDiscovery />}
          {locale === 'en' && examPath === '/en/bc-class-7-knowledge' &&
            <p><a href={bcTrafficLightsPost.path}>{bcTrafficLightsPost.title}</a></p>}
          {locale === 'en' && examPath === '/en/california-real-estate-salesperson' &&
            <p><a href={californiaDisclosurePost.path}>{californiaDisclosurePost.title}</a></p>}
          {foodsafe && <p><a href={foodsafeCoolingPost.path}>{foodsafeCoolingPost.title}</a></p>}
          {locale === 'en' && examPath === '/en/foodsafe-level-1' &&
            <p><a href={foodsafeCrossContaminationPost.path}>{foodsafeCrossContaminationPost.title}</a></p>}
          {locale === 'ko' && examPath === '/sqlp-developer' && <BlogDiscovery />}
          {locale === 'ko' && examPath === '/craftsman-3D-printer-operation' && <PrintingDiscovery />}
          {locale === 'ko' && path === '/craftsman-cook-korean-food' && <KoreanCookingDiscovery />}
          {locale === 'ko' && examPath === '/craftsman-cook-western-food' && !showCookingTopics &&
            <p><a href={westernSaucesPost.path} data-google-vignette="false">{westernSaucesPost.title}</a></p>}
          {locale === 'ko' && examPath === '/ccna-200-301' && <CcnaDiscovery />}
          {locale === 'en' && <CertificationPracticeLinks examId={exam.testId} directId={input.questId} />}
          {publicBatch.length>0&&<AdSlot kind="display" locale={locale}/>}
        </>}
        {exam.links.length > 0 && <nav className="legacy-links" aria-label={locale === "ko" ? "관련 링크" : "Related links"}><ul>{exam.links.filter((l) => l.label).map((l, i) => <li key={i}><a href={l.href}>{l.label}</a></li>)}</ul></nav>}
  </>;
  return <Monetization enabled={integrations} measurementId={env.ga4MeasurementId} cmpScriptUrl={env.cmpScriptUrl} locale={locale} pagePath={canonicalPath(path,queryParams(query))}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(pageStructuredData(path,queryParams(query),exam,env.origin))}} />
    <a className="skip-link" href="#main">{m.main}</a>
    <header className="site-header"><a className="brand" href={home} translate="no"><img src="/img/letter-q.svg" width="30" height="30" alt="" />Quizeey</a>
      <nav aria-label={locale === "ko" ? "메인 메뉴" : "Main navigation"}>
        <a href={locale === "en" ? "/en/blog" : "/blog"}>{locale === "en" ? "Blog" : "블로그"}</a>
        <ThemeToggle locale={locale} />
        <a className="language-link" href={alternateLanguagePath} lang={locale === "en" ? "ko" : "en"}><Icon name="globe" />{locale === "en" ? "한국어" : "English"}</a>
      </nav>
    </header>
    <main id="main" className={`container ${isHome ? "home-container" : exam.testId ? `study-container google-anno-skip${commentsEnabled ? " study-with-comments" : ""}` : ""}`}>
      {previewSamples && <aside className="preview-notice" aria-label={locale==='ko'?'미리보기 안내':'Preview notice'}>
        <strong>{locale==='ko'?'미리보기 · 샘플 문항':'Preview · Sample questions'}</strong>
        <p>{locale==='ko'?'샘플 문항과 연습문항으로 학습할 수 있습니다. 실제 기출문항은 이 미리보기에 연결하지 않았습니다.':'Study with samples and practice sets. The full exam archive is not connected to this preview.'}</p>
        <a href="/sqlp-developer">한국어 샘플 연습</a>{' · '}<a href="/en/aws-certified-developer-associate">Try English samples</a>
      </aside>}
      {isHome ? <><ExamSearch routes={examRoutes} locale={locale} popularity={popularity} />
        {locale === 'en' && <nav className="legacy-links" aria-label="Five-question math checks">
          <h2>Ratios, rates and percentages</h2>
          <ul>{mathSets.map(set => <li key={set.id}>
            <ExamLink href={`${set.path}?verNbr=${mathVersion}&count=5`}>{set.name} · 5 questions</ExamLink>
          </li>)}</ul>
        </nav>}
        <nav className="legacy-links" aria-label={locale === 'ko' ? '2026-11 새 연습문제' : 'New November 2026 practice'}>
          <h2>{locale === 'ko' ? '2026-11 새 연습문제' : 'New November 2026 practice'}</h2>
          <ul>{examRoutes.filter(r => authoredSetSummaries(r.testId!, locale).some(set => set.version === 202611)).map(r => <li key={r.path}>
            <ExamLink href={`${r.path}?verNbr=202611`} koreanHome={locale === 'ko' && r.testId ? { id: r.testId, surface: 'monthly' } : undefined}>{examName(r)} · {authoredSetSummaries(r.testId!, locale).find(set => set.version === 202611)!.count}{locale === 'ko' ? '문항' : ' questions'}</ExamLink>
          </li>)}</ul>
        </nav>
        {locale === 'en' && <><StudyGuideCards /><RoadSignsDiscovery /><CloudDiscovery /><SubnetDiscovery /></>}
        {locale === 'ko' && <><PrintingDiscovery /><BlogDiscovery /></>}
        <details className="exam-directory"><summary>{locale==='ko'?'전체 자격증 시험 목록':'All practice exams'}</summary>
          <nav aria-label={locale==='ko'?'전체 시험 바로가기':'All exam links'}><ul>{examRoutes.filter(r => locale !== 'en' || !isRetiredExam(r.testId)).map(r=><li key={r.path}><ExamLink href={r.path} koreanHome={locale === 'ko' && r.testId ? { id: r.testId, surface: 'directory' } : undefined}>{examName(r)}</ExamLink></li>)}</ul></nav>
        </details>
        {locale === 'en' && <details className="exam-directory retired-directory"><summary>Retired exam archives</summary><p>Original URLs and questions remain available. Open an archive for retirement information and related study paths.</p><nav aria-label="Retired exam links"><ul>{examRoutes.filter(r => isRetiredExam(r.testId)).map(r => <li key={r.path}><ExamLink href={r.path}>{examName(r)} — Retired</ExamLink></li>)}</ul></nav></details>}
        </> : exam.testId && commentsEnabled ?
        <ExamComments key={`${exam.testId}:${locale}`} examId={exam.testId} locale={locale} title={examName(exam)} description={examDescription}>{pageContent}</ExamComments> : <>
        {!exam.testId && <a className="back-link" href={home}><Icon name="back" />{m.home}</a>}
        {exam.testId ? <ExamHeading title={examName(exam)} locale={locale} description={examDescription} /> : <div className="page-heading"><h1>{exam.headings[0] || exam.title || "Quizeey"}</h1></div>}
        {pageContent}
      </>}
    </main>
    <footer className="site-footer"><div><a className="brand footer-brand" href={home} translate="no"><img src="/img/letter-q.svg" width="22" height="22" alt="" />Quizeey</a><span className="footer-note">{locale === "ko" ? "한 문제씩, 더 가까이." : "One question closer."}</span></div><nav aria-label={locale === "ko" ? "사이트 정보" : "Site information"}><a href={locale === 'ko' ? '/blog' : '/en/blog'}>{locale === 'ko' ? '블로그' : 'Blog'}</a><a href={locale === "en" ? "/en/about" : "/about"}>{locale === "ko" ? "소개" : "About"}</a><a href={locale === "en" ? "/en/privacy" : "/privacy"}>{locale === "ko" ? "개인정보처리방침" : "Privacy"}</a><SubmissionDialog locale={locale}/></nav></footer>
  </Monetization>;
}
