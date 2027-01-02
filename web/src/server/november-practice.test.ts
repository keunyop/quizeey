import { createHash } from 'node:crypto';
import { expect, it, vi } from 'vitest';
vi.mock('server-only', () => ({}));
import october from '@/data/practice-2026-10.json' with { type: 'json' };
import november from '@/data/practice-2026-11.json' with { type: 'json' };
import manifest from '../../content/practice-2026-11.manifest.json' with { type: 'json' };
import { allAuthoredQuestions, authoredCatalog, authoredDefaultLocale, authoredQuestions, authoredSetSummaries, findAuthoredQuestion } from '@/lib/authored-practice';
import { findRoute, type Locale } from '@/lib/contracts';
import { examCategory, matchesExam } from '@/lib/exam-catalog';
import { publicSitemap, searchCopy, pageStructuredData, seoAlternates } from '@/lib/seo';
import { grade } from '@/lib/quiz';
import { versionDisplayName } from '@/lib/version-label';
import { loadLearningStore } from './learning-store';
import { historicalOctoberGroups } from './historical-content';
import { sampleQuestions } from './sample-questions';

const hash = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');

it('preserves the complete October catalog and payloads while isolating November identities', () => {
  expect(hash(historicalOctoberGroups(october.groups.length))).toBe(manifest.previousGroupsSha256);
  expect(hash(authoredCatalog.slice(0, manifest.previousCatalogCount))).toBe(manifest.previousCatalogSha256);
  const questions = authoredCatalog.flatMap(exam => allAuthoredQuestions(exam.id, authoredDefaultLocale(exam.id)));
  expect(questions.filter(question => question.version <= 202611)).toHaveLength(2803);
  const december = questions.filter(question => question.version === 202612);
  expect(december.filter(question => !question.topic)).toHaveLength(180);
  expect(december.filter(question => question.topic && question.testId !== '244')).toHaveLength(40);
  expect(december.filter(question => question.topic && question.testId === '244')).toHaveLength(5);
  expect(new Set(questions.map(q => q.id)).size).toBe(questions.length);
  const choiceIds = questions.flatMap(question => question.choices.map(choice => choice.id));
  const preservedChoices = questions.filter(question => question.version <= 202612).flatMap(question => question.choices);
  expect(preservedChoices).toHaveLength(2803 * 4 + 180 * 3 + 40 * 4 + 5 * 4);
  expect(new Set(choiceIds).size).toBe(choiceIds.length);
  // Later additions have separate review and coverage from the original November release.
  const laterAdditions = new Set([
    'november-ko-ccna-ipv4-troubleshooting', 'november-ko-western-cooking', 'november-ko-japanese-cooking',
    'november-ko-chinese-cooking', 'november-ko-puffer-cooking',
    'november-ko-western-cooking-expansion', 'november-ko-japanese-cooking-expansion',
    'november-ko-chinese-cooking-expansion', 'november-ko-puffer-cooking-expansion',
    'november-en-canadian-citizenship', 'november-en-life-in-the-uk', 'november-en-australian-citizenship',
  ]);
  expect(november.groups.filter(group => !laterAdditions.has(group.topic)).flatMap(group => group.questions)).toHaveLength(320);
});

it('labels original October sets consistently and keeps archived exam names intact', () => {
  expect(october.kind).toBe('original-practice');
  for (const id of ['14', '5', '252']) {
    expect(versionDisplayName('2026-10', 202610, 'ko', id)).toBe('2026-10 연습문제');
  }
  expect(versionDisplayName('2016-01-24 기출문제', 1, 'ko', '14')).toBe('2016-01-24 기출문제');
  expect(versionDisplayName('SQL 기본', 1, 'ko', '5')).toBe('SQL 기본');
});

it('serves eight original English civic questions per jurisdiction and retains existing Canadian sessions', async () => {
  const store = await loadLearningStore();
  const octoberCanada = authoredQuestions('252', 'en', 202610);
  const prompts = new Set(octoberCanada.map(question => question.text));
  for (const [id, slug] of [['252', 'canadian-citizenship'], ['266', 'life-in-the-uk-test'], ['267', 'australian-citizenship-test']]) {
    const route = findRoute('/en/' + slug)!;
    expect(route.testId).toBe(id);
    expect(examCategory(route)).toBe('citizenship');
    expect(store.versions(id, 'en').map(set => set.number)).toEqual(id === '252' ? [202611, 202610] : [202611]);
    const questions = store.questions(id, 'en', 202611);
    expect(questions).toHaveLength(8);
    const koRoute = findRoute('/' + slug)!;
    expect(koRoute.testId).toBe(id);
    expect(koRoute.title).toMatch(/시민권/);
    expect(examCategory(koRoute)).toBe('citizenship');
    expect(store.versions(id, 'ko')).toEqual(store.versions(id, 'en'));
    expect(store.questions(id, 'ko', 202611)).toEqual(questions.map(question => ({
      ...question, locale: 'ko', reference: question.reference!.replace('Learning reference', '참고 학습자료'),
    })));
    const query = new URLSearchParams('verNbr=202611');
    expect(searchCopy(koRoute.path, query, koRoute).description).toContain('영어 연습문제 8개');
    expect(pageStructuredData(koRoute.path, query, koRoute, 'https://example.test')['@graph'][1]).toMatchObject({
      inLanguage: 'ko-KR', mainEntity: { inLanguage: ['en'] },
    });
    const koreanSetUrl = 'https://example.test/' + slug + '?verNbr=202611';
    const englishSetUrl = 'https://example.test/en/' + slug + '?verNbr=202611';
    expect(seoAlternates(koRoute.path, query, 'https://example.test')).toMatchObject({
      canonical: koreanSetUrl, languages: { ko: koreanSetUrl, en: englishSetUrl },
    });
    expect(seoAlternates(route.path, query, 'https://example.test')).toMatchObject({
      canonical: englishSetUrl, languages: { ko: koreanSetUrl, en: englishSetUrl },
    });
    for (const question of questions) {
      expect(prompts.has(question.text)).toBe(false);
      prompts.add(question.text);
      expect(findAuthoredQuestion(question.id)).toEqual(question);
      expect(question.choices.filter(choice => choice.correct)).toHaveLength(1);
      expect(new Set(question.choices.map(choice => choice.text)).size).toBe(4);
      expect(question.reference).toContain('href="https://');
      expect(question.explanation).toBeTruthy();
    }
  }
  for (const count of [5, 20, 30, 38]) {
    const all = store.sessionQuestions('252', 'en', 0, count, 'existing-seed');
    expect(all.slice(0, 30)).toEqual(sampleQuestions(octoberCanada, Math.min(count, 30), 'existing-seed'));
    expect(new Set(all.map(question => question.id)).size).toBe(count);
  }
});

it('preserves the original 80 cooking questions and grades each 60-question set in its own exam', async () => {
  const store = await loadLearningStore();
  expect(hash(november.groups.slice(17, 21))).toBe('2bd4cf44e503d4dba0fbff094e059818f4855d0658c8d80a4f48010e9cbd5c21');
  const normalize = (text: string) => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const prompts = new Set(allAuthoredQuestions('14', 'ko').map(question => normalize(question.text)));
  const restoredCookingExamIds = ['262', '263', '264', '265'];
  for (const examId of restoredCookingExamIds) {
    expect(store.versions(examId, 'ko').map(version => version.number)).toEqual([202611]);
    expect(store.versions(examId, 'en')).toEqual([]);
    expect(store.pagination(examId, 'ko', 202611)).toEqual({ page: 1, total: 60, pages: 3 });
    const questions = store.sessionQuestions(examId, 'ko', 202611, 60, 'seed');
    expect(questions).toHaveLength(60);
    expect([1, 2, 3].flatMap(page => store.questions(examId, 'ko', 202611, undefined, page))).toEqual(questions);
    expect(store.questions(examId, 'ko', 202611, undefined, 4)).toEqual([]);
    const first20 = questions.slice(0, 20);
    for (const count of [5, 10, 20, 40, 60, 100]) {
      const resumed = store.sessionQuestions(examId, 'ko', 0, count, 'saved-seed', true);
      expect(resumed).toEqual([
        ...sampleQuestions(first20, count, 'saved-seed'),
        ...sampleQuestions(questions.slice(20), Math.max(0, count - 20), 'saved-seed'),
      ]);
      const current = store.sessionQuestions(examId, 'ko', 0, count, 'new-seed');
      expect(current).toEqual(sampleQuestions(questions, count, 'new-seed'));
      expect(new Set(current.map(question => question.id)).size).toBe(Math.min(60, count));
    }
    const reached = new Set<string>();
    for (let i = 0; i < 50; i++) {
      for (const question of store.sessionQuestions(examId, 'ko', 0, 20, String(i))) reached.add(question.id);
    }
    expect(reached).toEqual(new Set(questions.map(question => question.id)));
    expect(questions.map(question => question.id)).toEqual(Array.from({ length: 60 }, (_, index) => String(8_300_000_000 + Number(examId) * 1000 + index + 1)));
    for (const question of questions) {
      expect(question).toMatchObject({ testId: examId, version: 202611, contentLocale: 'ko', authored: true });
      const prompt = normalize(question.text);
      expect(prompts.has(prompt)).toBe(false);
      prompts.add(prompt);
      expect(question.explanation).toBeTruthy();
      expect(question.reference).toContain('href="https://');
      expect(new Set(question.choices.map(choice => choice.text)).size).toBe(4);
      const correct = question.choices.filter(choice => choice.correct);
      expect(correct).toHaveLength(1);
      expect(grade(question, [correct[0].id])).toBe(true);
      for (const incorrect of question.choices.filter(choice => !choice.correct)) {
        expect(grade(question, [incorrect.id])).toBe(false);
      }
      expect(findAuthoredQuestion(question.id)).toEqual(question);
      expect(store.questions(examId, 'ko', 0, question.id)).toEqual([question]);
      for (const other of ['14', ...restoredCookingExamIds].filter(id => id !== examId)) {
        expect(store.questions(other, 'ko', 0, question.id)).toEqual([]);
      }
    }
  }
}, 15_000);

it('serves, grades and resolves all 320 November questions without cross-set or cross-exam leakage', async () => {
  const store = await loadLearningStore();
  for (const exam of manifest.exams) {
    const locale = exam.locale as Locale;
    const questions = authoredQuestions(exam.examId, locale, 202611);
    expect(questions).toHaveLength(exam.count);
    expect(store.versions(exam.examId, locale)[0]).toMatchObject({ number: 202611, name: '2026-11' });
    expect(store.pagination(exam.examId, locale, 202611)).toMatchObject({ total: exam.count, pages: exam.count / 20 });
    expect(Array.from({ length: exam.count / 20 }, (_, page) => store.questions(exam.examId, locale, 202611, undefined, page + 1)).flat()).toEqual(questions);
    expect(store.questions(exam.examId, locale, 202611, undefined, exam.count / 20 + 1)).toEqual([]);
    expect(store.sessionQuestions(exam.examId, locale, 202611, 100, 'seed')).toEqual(questions);
    expect(store.random(exam.examId, locale, 202611)?.version).toBe(202611);
    for (const q of questions) {
      expect(q.contentLocale).toBe(locale);
      expect(q.explanation!.length).toBeGreaterThan(35);
      expect(q.reference).toContain('href="https://');
      expect(q.choices.filter(c => c.correct)).toHaveLength(1);
      expect(grade(q, [q.choices.find(c => c.correct)!.id])).toBe(true);
      expect(grade(q, [q.choices.find(c => !c.correct)!.id])).toBe(false);
      expect(findAuthoredQuestion(q.id, locale)).toEqual(q);
      expect(store.questions(exam.examId, locale, 202611, q.id)).toEqual([q]);
      expect(store.questions(exam.examId, locale, 202610, q.id)).toEqual([]);
      expect(store.questions('999', locale, 202611, q.id)).toEqual([]);
    }
  }
  expect(authoredQuestions('260', 'en', 202611)).toEqual([]);
  expect(authoredQuestions('261', 'ko', 202611)).toEqual([]);
  expect(authoredSetSummaries('260', 'ko').map(set => set.version)).toEqual([202611]);
  expect(findAuthoredQuestion('8300260021')).toBeUndefined();
});

it('discovers both new exams and every November set with accurate metadata and dates', () => {
  const urls = new Set(publicSitemap('https://example.test').map(entry => entry.url));
  for (const exam of manifest.exams) {
    const catalog = authoredCatalog.find(entry => entry.id === exam.examId)!;
    const path = `${exam.locale === 'en' ? '/en' : ''}/${catalog.slug}`;
    const route = findRoute(path)!;
    expect(route.testId).toBe(exam.examId);
    expect(urls.has(`https://example.test${path}?verNbr=202611`)).toBe(true);
    const query = new URLSearchParams('verNbr=202611');
    const copy = searchCopy(path, query, route);
    expect(copy.title).toContain('2026-11');
    expect(copy.description).toContain(String(exam.count));
    expect(copy.description).not.toContain('2026-10');
    expect(JSON.stringify(pageStructuredData(path, query, route, 'https://example.test'))).toContain('LearningResource');
  }
  expect(matchesExam(findRoute('/adsp')!, '데이터분석 준전문가')).toBe(true);
  expect(matchesExam(findRoute('/en/aws-ai-practitioner-aif-c01')!, 'AIF-C01')).toBe(true);
  expect(examCategory(findRoute('/adsp')!)).toBe('it');
  expect(examCategory(findRoute('/en/aws-ai-practitioner-aif-c01')!)).toBe('cloud');
  expect(urls.has('https://example.test/adsp?verNbr=202610')).toBe(false);
  expect(versionDisplayName('2026-11', 202611, 'ko')).toBe('2026-11 연습문제');
});
