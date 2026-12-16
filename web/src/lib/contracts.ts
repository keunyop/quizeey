import { koreanCivicExams } from './korean-civic-exams';
import contract from "../../fixtures/legacy-contract.json" with { type: "json" };
import catalog from "@/data/exam-catalog.json" with { type: "json" };
import { practiceDisplayCopy } from "./practice-display-copy";
import { siteCopy } from './site-copy';
import { certificationFor } from './certifications';
import { cookingAvailabilityDescription, unavailableCookingExam } from './cooking-availability';

export type Locale = "ko" | "en";
export type LegacyRoute = Omit<(typeof contract.routes)[number],'testId'|'links'> & {testId:string|null;links:{href:string;label:string}[]};
function authoredRoute(exam: (typeof catalog)[number], locale: Locale): LegacyRoute {
  const koreanCopy = locale === 'ko' ? koreanCivicExams[exam.id] : undefined;
  const title = `${(locale === 'ko' && exam.nameKo) || koreanCopy?.name || exam.name} ${locale === "ko" ? "연습문제" : "Practice Questions"}`;
  const description = (locale === 'ko' ? exam.descriptionKo : undefined) ?? koreanCopy?.description ?? practiceDisplayCopy(exam.description) ?? "";
  return {
    path: `${locale === "en" ? "/en" : ""}/${exam.slug}`, locale, testId: exam.id,
    template: "authored-practice", templateExists: true,
    title: `${koreanCopy ? title : exam.seoTitle ?? title} - Quizeey`, description,
    headings: [title, description], links: [],
  };
}
const existingRoutes = contract.routes.map((source): LegacyRoute => {
  const route = { ...source, links: source.links.filter(link => !unavailableCookingExam(link.href.split('?')[0])) };
  const unavailable = unavailableCookingExam(route.path);
  if (unavailable) return {
    ...route, testId: null, title: `${unavailable} 문제 제공 안내 - Quizeey`,
    description: cookingAvailabilityDescription(unavailable), headings: [`${unavailable} 문제 제공 안내`], links: [],
  };
  const replacement = catalog.find(exam => exam.replacesLegacyRoute && exam.locale === 'ko' && `/${exam.slug}` === route.path);
  if (replacement && route.locale === 'ko') return authoredRoute(replacement, 'ko');
  const copy = siteCopy[route.path as keyof typeof siteCopy];
  if (copy) return { ...route, title: copy.title, description: copy.description, headings: [copy.heading] };
  if (route.path === '/en/pmi-pmp') {
    const description = 'Choose 2026-10 under Exam set for original PMP practice questions with explanations. The “All” option also includes archived questions. These are study aids, not an official PMI exam.';
    return { ...route, description, headings: [route.headings[0], description] };
  }
  const certification = certificationFor(route.testId);
  if (route.locale === 'en' && certification?.status === 'retired') return {
    ...route, title: `${certification.code} Retired Exam Archive & Next Steps - Quizeey`,
    description: certification.note, headings: [route.headings[0], certification.note],
  };
  // The source controller used the wrong exam; the verified catalog and DB agree on 141.
  return route.path === '/industrial-engineer-air-conditioning-and-refrigerating-machinery' ? { ...route, testId: '141' } : route;
});
for (const path of ['/en/about', '/en/privacy'] as const) {
  const copy = siteCopy[path];
  existingRoutes.push({ ...existingRoutes.find(route => route.path === path.slice(3))!, path, locale: 'en', title: copy.title, description: copy.description, headings: [copy.heading] });
}
const existingPaths = new Set(existingRoutes.map(route => route.path));
const authoredRoutes = catalog.flatMap(exam => {
  const locales: Locale[] = exam.locale === "all" || koreanCivicExams[exam.id] ? ["ko", "en"] : exam.locale === "en" ? ["en"] : exam.locale === "ko" ? ["ko"] : [];
  return locales.map(locale => authoredRoute(exam, locale)).filter(route => !existingPaths.has(route.path));
});
export const legacy = { ...contract, routes: [...existingRoutes, ...authoredRoutes] };
export const legacyRedirects:Readonly<Record<string,string>>={
  '/microsoft-az-500':'/az-500',
  '/@ccna-300-115':'/ccnp-300-115',
  '/%40ccna-300-115':'/ccnp-300-115',
};

export function findRoute(path: string): LegacyRoute | undefined {
  return legacy.routes.find((route) => route.path === path);
}

// IDs remain decimal strings internally, including integers beyond JS's safe range.
export function identifier(input: string | undefined): string | undefined {
  if (input === undefined) return undefined;
  if (!/^[1-9]\d{0,18}$/.test(input) || BigInt(input) > 9223372036854775807n) {
    throw new Error("Invalid legacy identifier");
  }
  return input;
}

export function parseQuery(query: URLSearchParams, requiredTest = false) {
  for (const key of ["testId", "questId", "verNbr", "page", "count"]) {
    if (query.getAll(key).length > 1) throw new Error("Ambiguous legacy query");
  }
  const testId = identifier(query.has("testId") ? query.get("testId")! : undefined);
  const questId = identifier(query.has("questId") ? query.get("questId")! : undefined);
  const rawVersion = query.get("verNbr");
  if (rawVersion !== null && (!/^(0|[1-9]\d{0,8})$/.test(rawVersion))) throw new Error("Invalid version");
  if (requiredTest && !testId) throw new Error("testId required");
  const rawPage=query.get("page");
  if(rawPage!==null&&(!/^[1-9]\d{0,4}$/.test(rawPage)||Number(rawPage)>10000))throw new Error("Invalid practice page");
  const rawCount=query.get('count');
  if(rawCount!==null&&(!/^[1-9]\d{0,2}$/.test(rawCount)||Number(rawCount)>100))throw new Error('Invalid question count');
  return { testId, questId, verNbr: rawVersion === null ? 0 : Number(rawVersion), page:rawPage===null?1:Number(rawPage), count:rawCount===null?undefined:Number(rawCount) };
}

export function routesForExam(testId: string, locale: Locale) {
  return legacy.routes.filter((route) => route.testId === testId && route.locale === locale && !route.path.startsWith("/kr/"));
}

/** Redirect only declared aliases with a verified exam and language match. */
export function legacyPageRedirect(path: string, query: URLSearchParams): string | undefined {
  const route = findRoute(path);
  if (!route) return undefined;
  const generic = path.endsWith('/test');
  const input = parseQuery(query, generic);
  if (route.testId && input.testId && input.testId !== route.testId) return undefined;
  const target = generic && input.testId
    ? routesForExam(input.testId, route.locale as Locale).find(candidate => !candidate.path.endsWith('/test'))
    : findRoute(path === '/kr' || path === '/app' ? '/' : path.startsWith('/kr/') ? path.slice(3) : path);
  if (!target || target.path === path || target.locale !== route.locale || (!generic && target.testId !== route.testId)) return undefined;
  const params = new URLSearchParams(query);
  // The named route carries the exam identity. Keep question, set, page and tracking values.
  if (generic) params.delete('testId');
  return target.path + (params.size ? '?' + params : '');
}
