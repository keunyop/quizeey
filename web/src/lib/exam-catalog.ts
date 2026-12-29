import { koreanCivicExams } from './korean-civic-exams';
import type { LegacyRoute, Locale } from "./contracts";
import catalog from "@/data/exam-catalog.json" with { type: "json" };
import { certificationCategories } from './certifications';

export const categories = ["all", "cloud", "security", "networking", "data", "it-support", "business", "it", "electrical", "safety", "engineering", "service", "academic", "driving", "citizenship", "other"] as const;
export type Category = typeof categories[number];
export const categoryNames: Record<Locale, Record<Category, string>> = {
  ko: { all: "전체", cloud: "클라우드", security: "보안", networking: "네트워크", data: "데이터", 'it-support': "IT 지원", business: "프로젝트·서비스 관리", it: "IT·데이터", electrical: "전기·전자", safety: "안전·환경", engineering: "건설·기계", service: "생활·서비스", academic: "진학·학력", driving: "운전", citizenship: "영주권·시민권", other: "기타" },
  en: { all: "All", cloud: "Cloud", security: "Cybersecurity", networking: "Networking", data: "Data & databases", 'it-support': "IT support", business: "Project & service management", it: "IT & data", electrical: "Electrical", safety: "Safety & environment", engineering: "Engineering", service: "Life & services", academic: "School & equivalency", driving: "Driving", citizenship: "Immigration & citizenship", other: "Other" },
};
export function examName(route: LegacyRoute) {
  return (route.headings[0] || route.title || "Quizeey").replace(/\s*(기출문제|연습문제|Practice Questions)\s*$/i, "").trim();
}
export type ExamSort = "popular" | "name";
// Decimal strings preserve the database's bigint counts across JSON and SSR.
export type ExamPopularity = Record<string, string>;
export function sortExams(routes: LegacyRoute[], locale: Locale, sort: ExamSort, popularity: ExamPopularity) {
  const collator = new Intl.Collator(locale, { sensitivity: "base", numeric: true });
  return [...routes].sort((a, b) => {
    if (sort === "popular") {
      const left = BigInt(popularity[a.testId ?? ""] ?? "0");
      const right = BigInt(popularity[b.testId ?? ""] ?? "0");
      if (left !== right) return left > right ? -1 : 1;
    }
    return collator.compare(examName(a), examName(b)) || collator.compare(a.path, b.path);
  });
}
export function examCategory(route: LegacyRoute): Exclude<Category, "all"> {
  const certificationCategory = route.locale === 'en' && route.testId ? certificationCategories[route.testId] : undefined;
  if (certificationCategory) return certificationCategory;
  const name = route.path + " " + examName(route);
  if (/\/(sat-|ged-)/i.test(route.path)) return "academic";
  if (/\/(california-dmv-permit|ontario-g1|bc-class-7-knowledge|ireland-spsv-industry-knowledge)$/.test(route.path)) return "driving";
  if (route.path.includes("/immigration-practice/")) return "citizenship";
  if (/\/(canadian-citizenship|life-in-the-uk-test|australian-citizenship-test)$/.test(route.path)) return "citizenship";
  if (/nclex|llqp/i.test(name)) return "service";
  if (/sql|aws|azure|microsoft|ms-\d|az-\d|정보처리|정보보안|정보기기|정보관리|컴퓨터|컴활|컴퓨터활용|워드프로세서|사무자동화|웹디자인|게임|멀티미디어|네트워크|리눅스|전자계산|빅데이터|데이터|network|linux|comptia/i.test(name)) return "it";
  if (/안전|환경|위험물|가스|소방|산업위생|소음|폐기물|safety|environment|pollution|hazard|fire-protection|gas/.test(name)) return "safety";
  if (/전기|전자|무선|전파|방송통신|정보통신|통신선로|electri|electronic|radio|telecommunication/.test(name)) return "electrical";
  if (/건축|건설|토목|측량|기계|용접|자동차|금속|재료|공조|냉동|에너지|승강기|지게차|굴삭기|철도|교통|도시|조경|콘크리트|설비|화공|화학|품질경영|machin|architect|weld|motor|surveying|fork-lift|construction|refrigera|energy|landscape|elevator|metal|transportation/.test(name)) return "engineering";
  if (/미용|조리|제빵|제과|식품|조주|직업상담|사회조사|간호|임상|영양|위생사|피부|네일|메이크업|서비스|유통|텔레마케팅|부동산|보험|hair|cook|food|bread|baker|bartender|nail|esthetician|make-up|counsel|nurs|psycholog|survey-analyst|telemarketing|distribution|real-estate|insurance/.test(name)) return "service";
  return "other";
}
function normalize(value: string) { return value.toLocaleLowerCase().replace(/[\s–—·()_-]/g, ""); }
function initials(value: string) {
  const cho = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
  return Array.from(value).map((c) => { const code = c.charCodeAt(0) - 44032; return code >= 0 && code < 11172 ? cho[Math.floor(code / 588)] : c; }).join("");
}
const searchAliases = new Map(catalog.map(exam => [exam.id, exam.searchTerms?.join(" ") ?? ""]));
const topicTerms: Record<string, string> = {
  '/en/california-real-estate-salesperson': 'TDS transfer disclosure statement seller disclosure form DRE free practice test',
  '/en/foodsafe-level-1': 'BC British Columbia food handler cross contamination food safety practice test',
};
const studyTerms = new Set(["필기", "cbt", "기출", "기출문제", "연습문제", "문제은행", "문제풀이", "문제", "사이트", "무료"]);

export function matchesExam(route: LegacyRoute, search: string) {
  const term = normalize(search);
  const koreanAliases = route.locale === 'ko' && route.testId ? koreanCivicExams[route.testId]?.searchTerms : undefined;
  const aliases = searchAliases.get(route.testId ?? "");
  const sqld = route.testId === "5" ? "SQLD SQL개발자" : "";
  // The legacy SQLD slug starts with SQLP, a different exam.
  const path = route.path === "/sqlp-developer" && !term.includes("sqlpdeveloper") ? "developer" : route.path;
  const name = normalize([koreanAliases, route.title, examName(route), path, topicTerms[route.path], aliases, sqld].join(" "));
  const words = search.split(/[\s–—·()_-]+/).map(normalize).filter(Boolean);
  if (words.every(word => name.includes(word))) return true;
  const initialName = normalize(initials(examName(route)));
  if (initialName.includes(term)) return true;
  if (route.locale !== "ko") return false;

  // Retry only when the learner gave an exam name or alias alongside study terms.
  const subject = words.filter(word => !studyTerms.has(word)).join("").replace(/필기$/, "");
  if (subject.length < 2 || subject === term) return false;
  return initialName.includes(subject) || [examName(route), koreanAliases, aliases, sqld]
    .some(alias => alias && normalize(alias).includes(subject));
}
export function readFavorites(raw: string | null): string[] {
  if (!raw || raw.length > 10000) return [];
  try {
    const value = JSON.parse(raw);
    return value?.schema === 1 && Array.isArray(value.paths) && value.paths.length <= 250 && value.paths.every((path: unknown) => typeof path === "string" && /^\/(?:en\/)?(?:immigration-practice\/)?[a-z0-9-]+$/.test(path)) ? [...new Set<string>(value.paths)] : [];
  } catch { return []; }
}
