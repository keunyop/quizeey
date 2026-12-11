import { createHash } from 'node:crypto';
import { expect, it, vi } from 'vitest';
import { authoredQuestions, findAuthoredQuestion } from '@/lib/authored-practice';
import { findRoute } from '@/lib/contracts';
import { grade } from '@/lib/quiz';
import { immigrationPracticeSets } from '@/lib/immigration-practice-data';
import { publicSitemap, seoAlternates } from '@/lib/seo';
import { loadLearningStore } from './learning-store';
import { sampleQuestions } from './sample-questions';

vi.mock('server-only', () => ({}));

const escapeLearningText = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const origin = 'https://example.test';
const examIds: Record<string, string> = {
  'canada-express-entry-reading': '268',
  'us-green-card-process': '269',
  'life-in-the-uk-practice': '270',
  'australian-citizenship-values': '271',
  'us-naturalization-civics-2025': '272',
  'germany-residence-citizenship': '273',
  'new-zealand-residence-citizenship': '274',
  'france-residence-citizenship': '275',
  'spain-residence-citizenship': '276',
};

const originalQuestionHashes: Record<string, string> = {
  'canada-express-entry-reading': '8cbb96e997ef0be31e40ea1e73741d62234c35e3517a7c9b8ea679bea809f149',
  'us-green-card-process': 'bf10a42849ee888fdf548392990b007fc4632ebc19829f94d08f704805a50e10',
  'us-naturalization-civics-2025': 'a032a6d2262044705bfec0c89e461451ef98c159b7036c72afae45242cebc474',
  'life-in-the-uk-practice': '6cc8b0f3c3965a4bb7cfd838a26ad3f62dc6524ab982c77edf28bd28f5e41834',
  'australian-citizenship-values': '5cba867e97aac6cfec2ec5bbb2c91074c2df994de0077ee45eca59ed8da0c9c2',
};

it('serves both translations of each December question under one stable identity and correct answer', async () => {
  const store = await loadLearningStore();
  const ids = new Set<string>();
  const itemIds = new Set<string>();
  expect(immigrationPracticeSets).toHaveLength(9);
  for (const set of immigrationPracticeSets) {
    const examId = examIds[set.slug];
    const english = authoredQuestions(examId, 'en', 202612);
    expect(set.questions).toHaveLength(20);
    if (originalQuestionHashes[set.slug]) {
      expect(createHash('sha256').update(JSON.stringify(set.questions.slice(0, 5))).digest('hex')).toBe(originalQuestionHashes[set.slug]);
    }
    expect(new Set(set.sources.map(source => source.url)).size).toBe(set.sources.length);
    expect(new Set(set.questions.map(item => item.prompt.en)).size).toBe(20);
    expect(new Set(set.questions.map(item => item.prompt.ko)).size).toBe(20);
    expect(new Set(set.questions.slice(5).map(item => item.answerIndex)).size).toBe(3);
    for (const locale of ['ko', 'en'] as const) {
      expect(store.versions(examId, locale).map(version => version.number)).toEqual([202612]);
      const questions = store.questions(examId, locale, 202612);
      expect(questions).toHaveLength(20);
      expect(questions.map(q => q.id)).toEqual(english.map(q => q.id));
      const seed = '1234a012-abcd-4def-8e90-a0e571ca54eb';
      const previouslyPublished = questions.slice(0, 5);
      expect(store.sessionQuestions(examId, locale, 202612, 20, seed)).toEqual(questions);
      if (originalQuestionHashes[set.slug]) expect(store.sessionQuestions(examId, locale, 0, 20, seed).slice(0, 5)).toEqual(sampleQuestions(previouslyPublished, 5, seed));
      for (const [i, question] of questions.entries()) {
        const raw = set.questions[i];
        if (locale === 'en') {
          expect(ids.has(question.id)).toBe(false);
          ids.add(question.id);
          expect(itemIds.has(raw.id)).toBe(false);
          itemIds.add(raw.id);
        }
        expect(question.contentLocale).toBe(locale);
        expect(question.text).toContain(escapeLearningText(raw.prompt[locale]));
        if (raw.passage) expect(question.text).toContain(escapeLearningText(raw.passage));
        expect(question.choices.map(choice => choice.text)).toEqual(raw.options.map(option => escapeLearningText(option[locale])));
        expect(question.choices.map(choice => choice.id)).toEqual(english[i].choices.map(choice => choice.id));
        expect(question.choices.filter(choice => choice.correct)).toHaveLength(1);
        question.choices.forEach((choice, index) => {
          expect(grade(question, [choice.id])).toBe(index === raw.answerIndex);
          expect(raw.explanations[index][locale].trim()).not.toBe('');
          expect(question.explanation).toContain(escapeLearningText(raw.explanations[index][locale]));
        });
        expect(set.sources.some(s => s.url === raw.sourceUrl)).toBe(true);
        expect(question.reference).toContain(raw.sourceUrl);
        expect(question.reference).toContain(set.checkedOn);
        expect(findAuthoredQuestion(question.id, locale)).toEqual(question);
        expect(store.questions(examId, locale, 202611, question.id)).toEqual([]);
      }
    }
  }
  expect(ids.size).toBe(180);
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
