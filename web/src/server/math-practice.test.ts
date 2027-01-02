import { expect, it, vi } from 'vitest';
import october from '@/data/practice-2026-10.json' with { type: 'json' };
import november from '@/data/practice-2026-11.json' with { type: 'json' };
import { authoredCatalog, authoredQuestions, authoredSetSummary, findAuthoredQuestion } from '@/lib/authored-practice';
import { mathSets, mathVersion } from '@/lib/math-practice';
import { findRoute } from '@/lib/contracts';
import { grade } from '@/lib/quiz';
import { readSessionSettings, sessionCookie } from '@/lib/practice-session';
import { publicSitemap, searchMetadata } from '@/lib/seo';
import { LearningStore } from './learning-store';
import { coreStudyStore } from './study-store';
import { sampleQuestions } from './sample-questions';

vi.mock('server-only', () => ({}));

const store = new LearningStore(coreStudyStore({ schema: 1, tables: {
  exams: [], versions: [], questions: [], choices: [], legacy_counters: [],
}, pendingExplanationCounts: {} }, 'math-overlay', 'supabase'));

it('keeps both math sets unique, explained, gradable and separate from archived content', () => {
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z]/g, '');
  const prompts = new Set([...october.groups, ...november.groups].flatMap(group => group.questions.map(q => normalize(q.prompt))));
  const ids = new Set<string>();
  for (const entry of authoredCatalog) {
    for (const version of [202610, 202611, 202612]) {
      if (version === mathVersion && mathSets.some(set => set.id === entry.id)) continue;
      for (const q of authoredQuestions(entry.id, entry.locale === 'en' ? 'en' : 'ko', version)) {
        ids.add(q.id);
        q.choices.forEach(choice => ids.add(choice.id));
      }
    }
  }
  for (const set of mathSets) {
    const questions = authoredQuestions(set.id, 'en', mathVersion);
    expect(questions).toHaveLength(20);
    expect(authoredSetSummary(set.id, 'ko', mathVersion)).toBeUndefined();
    expect(authoredQuestions(set.id, 'ko', mathVersion)).toEqual([]);
    expect(questions.slice(0, 5).map(q => q.topic)).toEqual(['Ratios and rates', 'Percentages', 'Ratios and rates', 'Percentages', 'Ratios and rates']);
    for (const [index, q] of questions.entries()) {
      const source = set.questions[index];
      expect(prompts.has(normalize(source.prompt))).toBe(false);
      prompts.add(normalize(source.prompt));
      expect(source.difficulty).toMatch(/^(easy|medium|hard)$/);
      expect(new Set(q.choices.map(option => option.text)).size).toBe(4);
      expect(q.choices.filter(option => option.correct)).toHaveLength(1);
      expect(q.explanation!.length).toBeGreaterThan(60);
      expect(q.reference).toContain(set.source);
      expect(findAuthoredQuestion(q.id)).toEqual(q);
      expect(findAuthoredQuestion(q.id, 'ko')).toBeUndefined();
      for (const id of [q.id, ...q.choices.map(choice => choice.id)]) {
        expect(ids.has(id)).toBe(false);
        ids.add(id);
      }
      for (const choice of q.choices) expect(grade(q, [choice.id])).toBe(choice.text === source.choices[0]);
    }
  }
});

for (const set of mathSets) it(`publishes ${set.name} by topic and preserves the October session`, () => {
  const origin = 'https://example.test';
  const query = new URLSearchParams('verNbr=202612');
  const url = origin + set.path + '?' + query;
  const route = findRoute(set.path)!;
  expect(route.testId).toBe(set.id);
  expect(publicSitemap(origin).map(item => item.url).filter(item => item === url)).toEqual([url]);
  const metadata = searchMetadata(set.path, query, route, origin, true);
  expect(metadata.alternates?.canonical).toBe(url);
  expect(metadata.description).toContain(set.scope);
  expect(metadata.robots).toEqual({ index: true, follow: true });
  const seed = 'a7ec39de-9e5b-412e-96fe-6024339145a8';
  const cookie = sessionCookie('en', set.id, 0);
  expect(readSessionSettings(cookie, seed + '.20')).toEqual({ seed, count: 20 });
  expect(readSessionSettings(cookie, seed + '.20.dec')).toEqual({ seed, count: 20, expandedPool: true });
  expect(readSessionSettings(cookie, seed + '.20.cook60')).toEqual({ seed, count: 20 });
  expect(store.sessionQuestions(set.id, 'en', 0, 20, seed, true)).toEqual(sampleQuestions(authoredQuestions(set.id, 'en'), 20, seed));
  expect(store.sessionQuestions(set.id, 'en', 0, 20, seed).some(q => q.version === mathVersion)).toBe(true);
  expect(store.sessionQuestions(set.id, 'en', 0, 50, seed)).toHaveLength(50);
  expect(store.sessionQuestions(set.id, 'en', mathVersion, 5, seed)).toEqual(authoredQuestions(set.id, 'en', mathVersion).slice(0, 5));
});
