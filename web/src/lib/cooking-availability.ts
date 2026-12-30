import catalog from '@/data/exam-catalog.json' with { type: 'json' };

// These aliases originally reused the Korean cooking exam. Require an explicit replacement.
const legacyCookingAliases: Readonly<Record<string, string>> = {
  '/craftsman-cook-western-food': '양식조리기능사',
  '/craftsman-cook-japanese-food': '일식조리기능사',
  '/craftsman-cook-chinese-food': '중식조리기능사',
  '/craftsman-cook-blowfish': '복어조리기능사',
};
const dedicatedPaths = new Set(catalog
  .filter(exam => exam.replacesLegacyRoute && exam.locale === 'ko')
  .map(exam => `/${exam.slug}`));

export const koreanCookingPath = '/craftsman-cook-korean-food';

export const cookingRecoveryExams = Object.entries(legacyCookingAliases)
  .filter(([path]) => dedicatedPaths.has(path))
  .map(([path, name]) => ({ path, name }));

// Previously published selectors from before these exams had their own banks.
const oldPages: Record<string, Record<string, number[]>> = {
  '/craftsman-cook-western-food': { '202610': [1, 2, 4], '202611': [4] },
  '/craftsman-cook-japanese-food': { '202610': [1, 2, 3], all: [4, 6, 7, 8, 9] },
  '/craftsman-cook-chinese-food': { all: [4] },
  '/craftsman-cook-blowfish': { '202610': [1, 2, 3], '202611': [4], all: [4] },
};

// Called only after checking current availability. An expanded set wins.
export function missingCookingTarget(path: string, query: URLSearchParams) {
  if (!dedicatedPaths.has(path) || query.has('questId') || query.has('testId')) return;
  const version = query.get('verNbr');
  const page = Number(query.get('page') ?? 1);
  if (!oldPages[path]?.[version ?? 'all']?.includes(page)) return;
  const params = new URLSearchParams(query);
  params.delete('page');
  // October predated the dedicated sets. Keep a selected November set.
  if (version === '202610') params.delete('verNbr');
  return path + (params.size ? '?' + params : '');
}

export function unavailableCookingExam(path: string): string | undefined {
  return Object.hasOwn(legacyCookingAliases, path) && !dedicatedPaths.has(path) ? legacyCookingAliases[path] : undefined;
}

export function cookingAvailabilityDescription(name: string) {
  return `${name} 문제는 현재 제공하지 않습니다. 이전에 이 주소에 잘못 연결되었던 한식조리기능사 문제는 한식 시험 페이지에서 이용할 수 있습니다.`;
}
