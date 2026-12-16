import { expect, it, vi } from 'vitest';
vi.mock('server-only', () => ({}));
import { authoredCatalog, authoredQuestionId, authoredQuestions, authoredSetSummaries, authoredVersionId, findAuthoredQuestion } from '@/lib/authored-practice';
import setA from '@/data/ireland-spsv-set-a.json' with { type: 'json' };
import setB from '@/data/ireland-spsv-set-b.json' with { type: 'json' };
import type { IrelandSpsvItem } from '@/lib/ireland-spsv-content';
import { findRoute } from '@/lib/contracts';
import { irelandSpsvExamId, irelandSpsvForms, irelandSpsvFormPath, irelandSpsvPath, irelandSpsvQuestionCount } from '@/lib/ireland-spsv';
import { examCategory, matchesExam } from '@/lib/exam-catalog';
import { grade } from '@/lib/quiz';
import { publicSitemap, searchMetadata } from '@/lib/seo';
import { blogMetadata, irelandSpsvGuidePost } from '@/lib/blog';

it('provides distinct English-only 54-question forms without changing legacy identities', () => {
  const catalog = authoredCatalog.filter(entry => entry.id === irelandSpsvExamId);
  expect(catalog).toHaveLength(1);
  expect(catalog[0].questionCount).toBe(108);
  const route = findRoute(irelandSpsvPath)!;
  expect(route).toMatchObject({ locale: 'en', testId: irelandSpsvExamId });
  expect(examCategory(route)).toBe('driving');
  expect(matchesExam(route, 'SPSV Irish taxi licence')).toBe(true);
  expect(findRoute(irelandSpsvPath.slice(3))).toBeUndefined();
  const ids = new Set<string>();
  const choiceIds = new Set<string>();
  const prompts = new Set<string>();
  const sourceIds = new Set<string>();
  expect(authoredSetSummaries(irelandSpsvExamId, 'en').map(set => set.name)).toEqual(['Set A', 'Set B']);
  expect(authoredSetSummaries(irelandSpsvExamId, 'ko')).toEqual([]);
  expect(new Set(irelandSpsvForms.map(form => authoredVersionId(irelandSpsvExamId, form.version))).size).toBe(2);
  const forms: readonly IrelandSpsvItem[][] = [setA, setB];
  for (const [i, form] of irelandSpsvForms.entries()) {
    const records = forms[i];
    const questions = authoredQuestions(irelandSpsvExamId, 'en', form.version);
    expect(records).toHaveLength(irelandSpsvQuestionCount);
    expect(questions).toHaveLength(irelandSpsvQuestionCount);
    expect(authoredQuestions(irelandSpsvExamId, 'ko', form.version)).toEqual([]);
    expect(authoredQuestions('185', 'en', form.version)).toEqual([]);
    for (const [index, question] of questions.entries()) {
      const item = records[index];
      expect(item.id.trim()).not.toBe('');
      expect(item.topic.trim()).not.toBe('');
      expect(item.prompt.trim()).not.toBe('');
      expect(item.sourceSection.trim()).not.toBe('');
      expect([0, 1, 2, 3]).toContain(item.answer);
      expect(item.explanation.trim()).not.toBe('');
      expect(item.explanations).toHaveLength(4);
      expect(item.explanations.every(reason => reason.trim())).toBe(true);
      expect(new Set(item.choices.map(choice => choice.trim())).size).toBe(4);
      expect(item.choices.every(choice => choice.trim())).toBe(true);
      expect(item.choices).toHaveLength(4);
      expect(question).toMatchObject({ questionNumber: index + 1, versionName: form.label, authored: true, contentLocale: 'en' });
      expect(question.id).toBe(authoredQuestionId(irelandSpsvExamId, index, form.version));
      expect(findAuthoredQuestion(question.id)).toEqual(question);
      expect(findAuthoredQuestion(question.id, 'ko')).toBeUndefined();
      expect(question.reference).toMatch(/href="https:\/\/(www\.)?(nationaltransport|transportforireland)\.ie\//);
      expect(question.explanation?.match(/<strong>/g)).toHaveLength(4);
      const correct = question.choices.filter(choice => choice.correct);
      expect(correct).toHaveLength(1);
      expect(grade(question, correct.map(choice => choice.id))).toBe(true);
      expect(grade(question, [question.choices.find(choice => !choice.correct)!.id])).toBe(false);
      for (const choice of question.choices) choiceIds.add(choice.id);
      prompts.add(item.prompt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''));
      ids.add(question.id);
      sourceIds.add(item.id);
    }
  }
  expect(ids.size).toBe(108);
  expect(choiceIds.size).toBe(432);
  expect(prompts.size).toBe(108);
  expect(sourceIds.size).toBe(108);
  expect(authoredQuestions('185', 'en', 202610)).toHaveLength(23);
});

it('indexes the Irish English overview and each distinct form without session counts in the canonical URL', () => {
  const origin = 'https://example.test';
  const route = findRoute(irelandSpsvPath)!;
  const urls = new Set(publicSitemap(origin).map(entry => entry.url));
  expect(urls.has(origin + irelandSpsvPath)).toBe(true);
  const articleCanonical = origin + irelandSpsvGuidePost.path;
  expect(urls.has(articleCanonical)).toBe(true);
  expect(blogMetadata(origin, true, irelandSpsvGuidePost)).toMatchObject({
    alternates: { canonical: articleCanonical, languages: { 'en-IE': articleCanonical } },
    openGraph: { locale: 'en_IE' },
  });
  for (const form of irelandSpsvForms) {
    const query = new URL(irelandSpsvFormPath(form.version), origin).searchParams;
    const canonical = `${origin}${irelandSpsvPath}?verNbr=${form.version}`;
    expect(urls.has(canonical)).toBe(true);
    expect(searchMetadata(irelandSpsvPath, query, route, origin, true)).toMatchObject({
      title: { absolute: expect.stringContaining(form.label) },
      alternates: { canonical, languages: { 'en-IE': canonical } },
      openGraph: { locale: 'en_IE' },
      robots: { index: true, follow: true },
    });
  }
});
