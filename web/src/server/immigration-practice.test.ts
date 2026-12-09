import { expect, it, vi } from 'vitest';
import { authoredQuestions, findAuthoredQuestion } from '@/lib/authored-practice';
import { findRoute } from '@/lib/contracts';
import { grade } from '@/lib/quiz';
import { immigrationPracticeSets } from '@/lib/immigration-practice-data';
import { publicSitemap, seoAlternates } from '@/lib/seo';
import { loadLearningStore } from './learning-store';

vi.mock('server-only', () => ({}));

const origin = 'https://example.test';
const examIds: Record<string, string> = {
  'canada-express-entry-reading': '268',
  'us-green-card-process': '269',
  'life-in-the-uk-practice': '270',
  'australian-citizenship-values': '271',
  'us-naturalization-civics-2025': '272',
};

it('serves both translations of each December question under one stable identity and correct answer', async () => {
  const store = await loadLearningStore();
  const ids = new Set<string>();
  expect(immigrationPracticeSets).toHaveLength(5);
  for (const set of immigrationPracticeSets) {
    const examId = examIds[set.slug];
    const english = authoredQuestions(examId, 'en', 202612);
    expect(set.questions).toHaveLength(5);
    for (const locale of ['ko', 'en'] as const) {
      expect(store.versions(examId, locale).map(version => version.number)).toEqual([202612]);
      const questions = store.questions(examId, locale, 202612);
      expect(questions.map(q => q.id)).toEqual(english.map(q => q.id));
      for (const [i, question] of questions.entries()) {
        const raw = set.questions[i];
        if (locale === 'en') {
          expect(ids.has(question.id)).toBe(false);
          ids.add(question.id);
        }
        expect(question.contentLocale).toBe(locale);
        expect(question.text).toContain(raw.prompt[locale]);
        if (raw.passage) expect(question.text).toContain(raw.passage);
        expect(question.choices.map(choice => choice.text)).toEqual(raw.options.map(option => option[locale]));
        expect(question.choices.map(choice => choice.id)).toEqual(english[i].choices.map(choice => choice.id));
        expect(question.choices.filter(choice => choice.correct)).toHaveLength(1);
        question.choices.forEach((choice, index) => {
          expect(grade(question, [choice.id])).toBe(index === raw.answerIndex);
          expect(question.explanation).toContain(raw.explanations[index][locale]);
        });
        expect(set.sources.some(s => s.url === raw.sourceUrl)).toBe(true);
        expect(question.reference).toContain(raw.sourceUrl);
        expect(question.reference).toContain(set.checkedOn);
        expect(findAuthoredQuestion(question.id, locale)).toEqual(question);
        expect(store.questions(examId, locale, 202611, question.id)).toEqual([]);
      }
    }
  }
  expect(ids.size).toBe(25);
});

it('advertises the English and Korean exam and December set at matching canonical and alternate URLs', () => {
  const urls = new Set(publicSitemap(origin).map(entry => entry.url));
  for (const [slug, examId] of Object.entries(examIds)) {
    const koPath = '/immigration-practice/' + slug;
    const enPath = '/en' + koPath;
    for (const query of ['', 'verNbr=202612']) {
      const suffix = query ? '?' + query : '';
      const ko = origin + koPath + suffix;
      const en = origin + enPath + suffix;
      for (const path of [koPath, enPath]) {
        expect(findRoute(path)?.testId).toBe(examId);
        expect(urls.has(origin + path + suffix)).toBe(true);
        expect(seoAlternates(path, new URLSearchParams(query), origin)).toMatchObject({
          canonical: origin + path + suffix, languages: { ko, en },
        });
      }
    }
  }
});
