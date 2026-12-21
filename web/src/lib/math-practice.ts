import questions from '@/data/math-2026-12.json' with { type: 'json' };

export const mathVersion = 202612;
export const mathGuide = 'sat-ged-practice-study-plan';
export const mathSets = [
  {
    id: '243', name: 'SAT Math', path: '/en/sat-math', questions: questions['243'],
    source: 'https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/problem-solving',
    scope: 'Practice ratios, unit rates and percent change with SAT Math word problems.',
  },
  {
    id: '245', name: 'GED Math', path: '/en/ged-math', questions: questions['245'],
    source: 'https://www.ged.com/content/dam/websites/ged/resources/assessment-guide-for-educators-all-subjects.pdf#page=64',
    scope: 'Practice unit prices, proportions and percentages for U.S. GED Mathematical Reasoning.',
  },
];

export function mathSet(id: string, version: number) {
  return version === mathVersion ? mathSets.find(set => set.id === id) : undefined;
}
