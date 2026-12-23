import { expect, it, vi } from 'vitest';
import { authoredQuestions, authoredSetSummary, findAuthoredQuestion } from '@/lib/authored-practice';
import { grade } from '@/lib/quiz';
import { satEvidence as set } from '@/lib/sat-evidence';
import { publicSitemap, searchMetadata } from '@/lib/seo';
import { findRoute } from '@/lib/contracts';
import { LearningStore } from './learning-store';
import { coreStudyStore } from './study-store';
import { sampleQuestions } from './sample-questions';
vi.mock('server-only', () => ({}));
it('keeps the five evidence questions independently scorable, addressable and separate from legacy sessions', () => {
  const q = authoredQuestions(set.id, 'en', set.version);
  const old = authoredQuestions(set.id, 'en', 202610);
  expect(q).toHaveLength(5);
  expect(old).toHaveLength(30);
  expect(authoredSetSummary(set.id, 'ko', set.version)).toBeUndefined();
  const store = new LearningStore(coreStudyStore({ schema: 1, tables: { exams: [], versions: [], questions: [], choices: [], legacy_counters: [] }, pendingExplanationCounts: {} }, 'evidence-overlay', 'supabase'));
  const seed = 'a7ec39de-9e5b-412e-96fe-6024339145a8';
  for (const n of [5,20,30,50]) {
    expect(store.sessionQuestions(set.id, 'en', 0, n, seed, true)).toEqual(sampleQuestions(old, n, seed));
    expect(store.sessionQuestions(set.id, 'en', 0, n, seed)).toEqual(sampleQuestions([...old, ...q], n, seed));
  }
  const origin = 'https://example.test', query = new URLSearchParams('verNbr=202612&count=5');
  const url = origin + set.path + '?verNbr=202612';
  expect(publicSitemap(origin).filter(item => item.url === url)).toHaveLength(1);
  const metadata = searchMetadata(set.path, query, findRoute(set.path)!, origin, true);
  expect(metadata.alternates?.canonical).toBe(url);
  expect(metadata.description).toContain(set.scope);
  const independentKeys = ['A manager’s note', 'P’s rate was higher in the north', 'At least one reproduced statement', '“Its hands appoint my every step”', 'The median measured time was lower'];
  for (const [i, question] of q.entries()) {
    expect(question.reference).toContain(set.source);
    expect(findAuthoredQuestion(question.id, 'en')).toEqual(question);
    expect(findAuthoredQuestion(question.id, 'ko')).toBeUndefined();
    expect(question.choices.filter(c => c.correct)).toHaveLength(1);
    // Production option serialization escapes quotes; compare against an unambiguous plain-text start.
    const match = question.choices.filter(c => c.text.startsWith(independentKeys[i]));
    expect(match).toHaveLength(1);
    for (const c of question.choices) expect(grade(question, [c.id])).toBe(c.id === match[0].id);
  }
});
