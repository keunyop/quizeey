import { expect, it, vi } from 'vitest';
import source from '../../fixtures/legacy-contract.json' with { type: 'json' };
import catalog from '@/data/exam-catalog.json' with { type: 'json' };
import { authoredQuestions } from './authored-practice';
import { findRoute, legacy, legacyPageRedirect, routesForExam } from './contracts';
import { koreanCookingPath, missingCookingTarget } from './cooking-availability';
import { examCategory, matchesExam } from './exam-catalog';
import { pageStructuredData, publicSitemap, searchMetadata } from './seo';
import { lastSetCookie, sessionCookie } from './practice-session';

it('preserves the original Korean cooking route, IDs and session keys', () => {
  expect(findRoute(koreanCookingPath)).toEqual(source.routes.find(route => route.path === koreanCookingPath));
  expect(routesForExam('14', 'ko').map(route => route.path)).toEqual([koreanCookingPath]);
  expect(legacyPageRedirect('/test', new URLSearchParams('testId=14&verNbr=202611')))
    .toBe(`${koreanCookingPath}?verNbr=202611`);
  expect(sessionCookie('ko', '14', 202611)).toBe('quizeey_session_ko_14_202611');
  expect(lastSetCookie('ko', '14')).toBe('quizeey_last_set_ko_14');
  expect(authoredQuestions('14', 'ko', 202611).length).toBeGreaterThan(0);
});

it('lists and indexes each restored exam under its own identity and actual monthly set', () => {
  const origin = 'https://quizeey.com';
  const sitemap = publicSitemap(origin).map(entry => entry.url);
  for (const [path, testId, name] of [
    ['/craftsman-cook-western-food', '262', '양식조리기능사'],
    ['/craftsman-cook-japanese-food', '263', '일식조리기능사'],
    ['/craftsman-cook-chinese-food', '264', '중식조리기능사'],
    ['/craftsman-cook-blowfish', '265', '복어조리기능사'],
  ]) {
    expect(source.routes.find(route => route.path === path)?.testId).toBe('14');
    expect(legacy.routes.filter(route => route.path === path)).toHaveLength(1);
    const route = findRoute(path)!;
    expect(route).toMatchObject({ testId, title: `${name} 연습문제 - Quizeey`, template: 'authored-practice' });
    expect(examCategory(route)).toBe('service');
    expect(matchesExam(route, name)).toBe(true);
    expect(legacyPageRedirect('/test', new URLSearchParams(`testId=${testId}&verNbr=202611`))).toBe(`${path}?verNbr=202611`);
    expect(sitemap.filter(url => url.startsWith(origin + path))).toEqual([
      origin + path, `${origin}${path}?verNbr=202611`,
      `${origin}${path}?verNbr=202611&page=2`, `${origin}${path}?verNbr=202611&page=3`,
    ]);
    expect(searchMetadata(path, new URLSearchParams(), route, origin, true).robots).toEqual({ index: true, follow: true });
    expect(searchMetadata(path, new URLSearchParams('questId=1&verNbr=202611'), route, origin, true).robots).toEqual({ index: false, follow: true });
    expect(JSON.stringify(pageStructuredData(path, new URLSearchParams('verNbr=202611'), route, origin))).toContain('LearningResource');
  }
  expect(sitemap).toContain(origin + koreanCookingPath);
  expect(sitemap).toContain(`${origin}${koreanCookingPath}?verNbr=202611`);
});

it.each([
  ['western', '양식조리기능사', '스톡'],
  ['japanese', '일식조리기능사', '초밥'],
  ['chinese', '중식조리기능사', '딤섬'],
])('describes the actual %s written practice on the canonical exam page only', (slug, name, topic) => {
  const path = `/craftsman-cook-${slug}-food`;
  const origin = 'https://quizeey.com';
  const route = findRoute(path)!;
  const questions = authoredQuestions(route.testId!, 'ko', 202611);
  expect(questions).toHaveLength(60);
  expect(questions.some(question => question.text.includes(topic))).toBe(true);
  expect(questions.every(question => question.explanation)).toBe(true);
  const query = new URLSearchParams('utm_source=test');
  const meta = searchMetadata(path, query, route, origin, true);
  const title = `${name} 필기 CBT | 무료 연습문제 ${questions.length}개와 해설 - Quizeey`;
  expect(meta.title).toEqual({ absolute: title });
  expect(meta.description).toContain('자체 제작 연습문제 60개');
  expect(meta.description).toContain(topic);
  expect(meta.description).not.toMatch(/기출|PDF/);
  expect(meta.openGraph).toMatchObject({ title, description: meta.description, url: origin + path });
  expect(pageStructuredData(path, query, route, origin)['@graph'][1]).toMatchObject({ name: title, description: meta.description });
  expect(matchesExam(route, '필기')).toBe(false);
  const page = searchMetadata(path, new URLSearchParams('verNbr=202611&page=2'), route, origin, true);
  expect(page.title).toEqual({ absolute: `${name} 연습문제 · 2026-11 회차 · 2페이지 - Quizeey` });
});

it('limits recovery to the old cooking pages and preserves valid set and tracking choices', () => {
  for (const [slug, october, november, unversioned] of [
    ['western-food', [1, 2, 4], [4], []],
    ['japanese-food', [1, 2, 3], [], [4, 6, 7, 8, 9]],
    ['chinese-food', [], [], [4]],
    ['blowfish', [1, 2, 3], [4], [4]],
  ] as const) {
    const path = '/craftsman-cook-' + slug;
    for (const [version, pages] of [['202610', october], ['202611', november], ['', unversioned]] as const) {
      for (let page = 1; page <= 10; page++) {
        const params = new URLSearchParams('utm_source=archive&count=5');
        if (version) params.set('verNbr', version);
        if (page !== 1) params.set('page', String(page));
        const expected = path + '?utm_source=archive&count=5' + (version === '202611' ? '&verNbr=202611' : '');
        expect(missingCookingTarget(path, params)).toBe(pages.some(n => n === page) ? expected : undefined);
      }
    }
    for (const selector of ['questId=123', 'testId=14', 'testId=262']) {
      expect(missingCookingTarget(path, new URLSearchParams('verNbr=202610&' + selector))).toBeUndefined();
    }
  }
  expect(missingCookingTarget(koreanCookingPath, new URLSearchParams('verNbr=202610'))).toBeUndefined();
});

it('keeps a former Korean alias out of discovery when its replacement catalog entry is absent', async () => {
  vi.resetModules();
  vi.doMock('@/data/exam-catalog.json', () => ({ default: catalog.filter(exam => exam.id !== '265') }));
  try {
    const path = '/craftsman-cook-blowfish';
    const origin = 'https://quizeey.com';
    const contracts = await import('./contracts');
    const seo = await import('./seo');
    const route = contracts.findRoute(path)!;
    expect(route).toMatchObject({ testId: null, title: '복어조리기능사 문제 제공 안내 - Quizeey', links: [] });
    expect(contracts.legacy.routes.some(candidate => candidate.links.some(link => link.href.split('?')[0] === path))).toBe(false);
    expect(seo.publicSitemap(origin).some(entry => entry.url.startsWith(origin + path))).toBe(false);
    const query = new URLSearchParams('questId=1&testId=14&verNbr=202611');
    expect(seo.canonicalPath(path, query)).toBe(path);
    expect(seo.searchMetadata(path, query, route, origin, true).robots).toEqual({ index: false, follow: true });
    expect(contracts.routesForExam('14', 'ko').map(candidate => candidate.path)).toEqual([koreanCookingPath]);
  } finally {
    vi.doUnmock('@/data/exam-catalog.json');
    vi.resetModules();
  }
});
