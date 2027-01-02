import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { authoredQuestions } from '../src/lib/authored-practice';
import { koreanCookingPath } from '../src/lib/cooking-availability';
import { fixtureVersion } from '../src/lib/fixtures';
import { sessionCookie } from '../src/lib/practice-session';
import { emptyProgress } from '../src/lib/progress';
import { sampleQuestions } from '../src/server/sample-questions';

const restoredExams = [
  { path: '/craftsman-cook-western-food', name: '양식조리기능사', id: '262' },
  { path: '/craftsman-cook-japanese-food', name: '일식조리기능사', id: '263' },
  { path: '/craftsman-cook-chinese-food', name: '중식조리기능사', id: '264' },
  { path: '/craftsman-cook-blowfish', name: '복어조리기능사', id: '265' },
];

test('restored cooking exams can be found, answered and saved independently', async ({ page, context }) => {
  for (const exam of restoredExams) {
    await page.goto('/');
    await page.getByRole('searchbox').fill(exam.name);
    const result = page.locator(`.exam-list a[href="${exam.path}"]`);
    await expect(result).toContainText(exam.name);
    await result.click();
    await expect(page).toHaveURL(new RegExp(`${exam.path}$`));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(exam.name);
    const cookie = sessionCookie('ko', exam.id, 0);
    await expect.poll(async () => (await context.cookies()).find(c => c.name === cookie)?.value).toMatch(/\.20\.cook60$/);
    await page.getByRole('button', { name: '시험정보' }).click();
    await expect(page.locator('.exam-description')).toContainText('자체 제작 연습문제 60개');
    await page.getByRole('link', { name: '2026-11 연습문제 60개' }).click();
    const questions = authoredQuestions(exam.id, 'ko', 202611);
    expect(questions).toHaveLength(60);
    await expect(page.locator('.practice-outline a')).toHaveCount(20);
    const first = questions[0];
    await expect(page.locator(`.practice-outline a[href="${exam.path}?questId=${first.id}&verNbr=202611"]`)).toHaveCount(1);
    await expect(page.locator('#question-content')).toHaveText(first.text.replace(/^<p>|<\/p>$/g, ''));
    await page.locator(`input[value="${first.choices.find(choice => choice.correct)!.id}"]`).check();
    await page.getByRole('button', { name: '정답 확인', exact: true }).click();
    await expect(page.locator('.answer-feedback')).toHaveClass(/\bcorrect\b/);
    await expect(page.locator('.explanation-region .reference a')).toHaveAttribute('href', /^https:\/\//);
    await page.getByRole('button', { name: '북마크', exact: true }).click();
  }
  const keys = await page.evaluate(() => Object.keys(localStorage).filter(key => key.startsWith('quizeey:progress:')));
  expect(keys.map(key => key.split(':')[4]).sort()).toEqual(['262', '263', '264', '265']);
});

test('restored cooking paths and read APIs reject old Korean and cross-exam question IDs', async ({ request }) => {
  const korean = authoredQuestions('14', 'ko', 202611)[0];
  for (const exam of restoredExams) {
    const own = authoredQuestions(exam.id, 'ko', 202611)[0];
    const direct = await request.get(`${exam.path}?questId=${own.id}&verNbr=202611`);
    expect(direct.status()).toBe(200);
    expect(await direct.text()).toContain(`name="answer-${own.id}"`);
    expect((await request.get(`${exam.path}?testId=14`)).status()).toBe(404);
    const others = restoredExams.filter(other => other.id !== exam.id).map(other => authoredQuestions(other.id, 'ko', 202611)[0].id);
    for (const questId of [korean.id, ...others]) {
      expect((await request.get(`${exam.path}?questId=${questId}&verNbr=202611`)).status()).toBe(404);
      expect((await request.post('/question', { data: { testId: exam.id, questId, verNbr: 202611 } })).status()).toBe(404);
    }
    const question = await request.post('/question', { data: { testId: exam.id, questId: own.id, verNbr: 202611 } });
    expect(question.status()).toBe(200);
    expect(await question.json()).toMatchObject({ testId: Number(exam.id), questId: Number(own.id), verNbr: 202611 });
  }
});

test('retired cooking links reach the same named exam in one hop', async ({ request }) => {
  for (const [slug, selectors, status, destination] of [
    ['western-food', 'verNbr=202610', 308, ''],
    ['japanese-food', 'page=2&verNbr=202610&utm_source=archive&count=5', 308, '?utm_source=archive&count=5'],
    ['chinese-food', 'page=4', 307, ''],
    ['blowfish', 'verNbr=202611&page=4', 307, '?verNbr=202611'],
  ] as const) {
    const path = '/craftsman-cook-' + slug;
    const response = await request.get(path + '?' + selectors, { maxRedirects: 0 });
    expect(response.status(), path).toBe(status);
    const target = new URL(response.headers().location, response.url());
    expect(target.href).toBe(new URL(path + destination, response.url()).href);
    const result = await request.get(target.href, { maxRedirects: 0 });
    expect(result.status()).toBe(200);
    const html = await result.text();
    const exam = restoredExams.find(item => item.path === path)!;
    expect(html).toContain(exam.name);
    expect(html).toContain('id="question-content"');
  }
});

test('a missing direct question stays 404 and offers a keyboard path back to practice', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  const { path, name } = restoredExams[0];
  const response = await page.goto(path + '?questId=999999999&verNbr=202610');
  expect(response?.status()).toBe(404);
  const link = page.getByRole('link', { name: name + ' 연습하기' });
  await expect(link).toHaveAttribute('href', path);
  await expect(page.getByRole('link', { name: '시험 목록으로' })).toHaveAttribute('href', '/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
  await page.locator('input[type="radio"]').first().check();
  await page.getByRole('button', { name: '정답 확인', exact: true }).click();
  await expect(page.locator('.answer-feedback')).toBeVisible();
});

for (const { path, name, id } of restoredExams) {
  test(`${name} exposes all three pages and stable final question links`, async ({ request }) => {
    for (const suffix of ['?verNbr=202610&page=5', '?verNbr=202611&page=5', '?verNbr=202609', '?page=100', '/practice/202611']) {
      expect((await request.get(path + suffix, { maxRedirects: 0 })).status()).toBe(404);
    }
    const ordered = authoredQuestions(id, 'ko', 202611);
    for (const page of [1, 2, 3]) {
      const result = await request.get(`${path}?verNbr=202611&page=${page}`);
      expect(result.status()).toBe(200);
      const html = await result.text();
      const expectedIds = ordered.slice((page - 1) * 20, page * 20).map(question => question.id);
      expect([...new Set([...html.matchAll(/\?questId=(\d+)&amp;verNbr=202611/g)].map(match => match[1]))]).toEqual(expectedIds);
    }
    const finalQuestion = ordered[59];
    const direct = await request.get(`${path}?questId=${finalQuestion.id}&verNbr=202611`);
    expect(direct.status()).toBe(200);
    expect(await direct.text()).toContain(`name="answer-${finalQuestion.id}"`);
    const response = await request.post('/versions', { data: { testId: id } });
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual([{ verId: 8_400_000_000 + Number(id), verNm: '2026-11', verNbr: 202611 }]);
  });
}

test('the home directory links to Korean cooking and each restored cooking set', async ({ page }) => {
  await page.goto('/');
  const monthly = page.getByRole('navigation', { name: '2026-11 새 연습문제' });
  for (const { path, name } of restoredExams) {
    await expect(monthly.getByRole('link', { name: `${name} · 60문항` })).toHaveAttribute('href', `${path}?verNbr=202611`);
  }
  await page.getByRole('searchbox').fill('한식조리기능사');
  await expect(page.locator(`.exam-list a[href="${koreanCookingPath}"]`)).toBeVisible();
});

test('the 60-question option reaches and grades question 60 in the same session', async ({ page }) => {
  for (const { path, id } of restoredExams) {
    await page.goto(`${path}?verNbr=202611`);
    await page.getByLabel('풀 문제 수').selectOption('60');
    await expect(page).toHaveURL(`${path}?verNbr=202611&count=60`);
    await expect(page.locator('.question-grid button')).toHaveCount(60);
    await expect(page.locator('.practice-outline a')).toHaveCount(60);
    await page.getByRole('button', { name: '문제 60, 미응답', exact: true }).click();
    const final = authoredQuestions(id, 'ko', 202611)[59];
    await page.locator(`input[value="${final.choices.find(choice => choice.correct)!.id}"]`).check();
    await page.getByRole('button', { name: '정답 확인', exact: true }).click();
    await expect(page.locator('.answer-feedback')).toHaveClass(/\bcorrect\b/);
    await expect(page.locator('.explanation-region .reference a')).toHaveAttribute('href', /^https:\/\//);
  }
});

test('an existing 20-question all-sets session restores the same answers and bookmark after expansion', async ({ page, context, baseURL }) => {
  const exam = restoredExams[0];
  const seed = '7fc09325-e337-4580-a45c-d42502c2918d';
  const legacyOrder = sampleQuestions(authoredQuestions(exam.id, 'ko', 202611).slice(0, 20), 20, seed);
  const first = legacyOrder[0];
  const saved = emptyProgress(legacyOrder.map(question => question.id), fixtureVersion);
  saved.attempts[first.id] = { selected: [first.choices.find(choice => choice.correct)!.id], correct: true };
  saved.bookmarks = [first.id];
  const key = `quizeey:progress:v2:ko:${exam.id}:${fixtureVersion}:0:${seed}:20`;
  await context.addCookies([{ name: sessionCookie('ko', exam.id, 0), value: `${seed}.20`, url: baseURL! }]);
  await page.addInitScript(({ key, saved }) => localStorage.setItem(key, JSON.stringify(saved)), { key, saved });
  await page.goto(exam.path);
  await page.getByRole('button', { name: '이어서 풀기', exact: true }).click();
  await expect(page.locator(`#question-content`)).toHaveText(first.text.replace(/^<p>|<\/p>$/g, ''));
  await expect(page.locator('.answer-feedback')).toHaveClass(/\bcorrect\b/);
  await expect(page.getByRole('button', { name: '북마크 해제', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('starting a new cooking set upgrades an old seed and restores the new order on mobile', async ({ page, context, baseURL }) => {
  const { id, path } = restoredExams[0];
  const name = sessionCookie('ko', id, 0);
  const old = '7fc09325-e337-4580-a45c-d42502c2918d.20';
  const cookie = async () => (await context.cookies()).find(c => c.name === name)?.value;
  await context.addCookies([{ name, value: old, url: baseURL! }]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(path);
  await page.locator('.question-grid button').last().click();
  await page.getByRole('radio').first().check();
  await page.getByRole('button', { name: '정답 확인', exact: true }).click();
  await page.getByRole('button', { name: '결과 보기', exact: true }).click();
  expect(await cookie()).toBe(old);
  await page.getByRole('button', { name: '새 문제 풀기', exact: true }).click();
  await expect(page.locator('.question-grid button')).toHaveCount(20);
  await expect.poll(cookie).toMatch(/\.20\.cook60$/);
  const seed = (await cookie())!.split('.')[0];
  expect(seed).not.toBe(old.split('.')[0]);
  const order = sampleQuestions(authoredQuestions(id, 'ko', 202611), 20, seed);
  const correct = order[0].choices.find(choice => choice.correct)!;
  await page.locator(`input[value="${correct.id}"]`).check();
  await page.getByRole('button', { name: '정답 확인', exact: true }).click();
  await expect(page.locator('.answer-feedback')).toHaveClass(/\bcorrect\b/);
  const key = `quizeey:progress:v2:ko:${id}:${fixtureVersion}:0:${seed}:20`;
  expect(await page.evaluate(k => JSON.parse(localStorage.getItem(k)!).ids, key)).toEqual(order.map(q => q.id));
  await page.reload();
  await page.getByRole('button', { name: '이어서 풀기', exact: true }).click();
  await expect(page.locator('.answer-feedback')).toHaveClass(/\bcorrect\b/);
  await expect(page.locator('progress')).toHaveAttribute('aria-valuetext', '20문제 중 1문제 완료');
  await expect(page.locator(`input[value="${correct.id}"]`)).toBeChecked();
});

test('visiting restored cooking practice preserves saved Korean answers, bookmarks, score and session', async ({ page, context }) => {
  await page.goto(`${koreanCookingPath}?verNbr=202611`);
  const question = await page.locator('#question-content').innerText();
  await page.locator('.question-card input').first().check();
  await page.getByRole('button', { name: '정답 확인', exact: true }).click();
  await page.getByRole('button', { name: '북마크', exact: true }).click();
  const feedback = await page.locator('.answer-feedback').innerText();
  const score = await page.locator('.map-accuracy').innerText();
  const saved = await page.evaluate(() => Object.fromEntries(Object.entries(localStorage).filter(([key]) => key.startsWith('quizeey:progress:'))));
  expect(Object.keys(saved)).toHaveLength(1);
  expect(Object.keys(saved)[0]).toContain(':ko:14:');
  const cookies = (await context.cookies()).filter(cookie => /^quizeey_(session|last_set)_ko_14/.test(cookie.name)).map(({ name, value }) => ({ name, value }));
  expect(cookies).toHaveLength(2);
  for (const { path, name } of restoredExams) {
    await page.goto(`${path}?verNbr=202611`);
    await expect(page.getByRole('heading', { name, exact: true, level: 1 })).toBeVisible();
    await expect(page.locator('.question-card')).toBeVisible();
    expect(await page.evaluate(() => Object.fromEntries(Object.entries(localStorage).filter(([key]) => key.startsWith('quizeey:progress:'))))).toEqual(saved);
    expect((await context.cookies()).filter(cookie => /^quizeey_(session|last_set)_ko_14/.test(cookie.name)).map(({ name, value }) => ({ name, value }))).toEqual(cookies);
  }
  await page.goto(koreanCookingPath);
  await page.getByRole('button', { name: '이어서 풀기', exact: true }).click();
  await expect(page.locator('#version')).toHaveValue('202611');
  await expect(page.locator('#question-content')).toHaveText(question);
  await expect(page.locator('.answer-feedback')).toHaveText(feedback);
  await expect(page.locator('.map-accuracy')).toHaveText(score);
  await expect(page.getByRole('button', { name: '북마크 해제', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

for (const theme of ['light', 'dark']) {
  test(`restored cooking practice is accessible on mobile in ${theme} theme`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(value => localStorage.setItem('quizeey:theme', value), theme);
    for (const { path, name } of restoredExams.slice(-2)) {
      await page.goto(`${path}?verNbr=202611`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const choice = page.locator('.question-card input').first();
      await expect(choice).toBeEnabled();
      await choice.focus();
      await expect(choice).toBeFocused();
    }
  });
}


test('Western cooking velouté direct question preserves the verified answer and source', async ({ page }) => {
  await page.goto('/craftsman-cook-western-food?questId=8300262058&verNbr=202611');
  await expect(page.locator('.question-prompt')).toContainText('블론드 루로 농도를 낼 액체');
  await page.getByRole('radio', { name: /밝은색 닭고기 스톡/ }).check();
  await page.getByRole('button', { name: '정답 확인', exact: true }).click();
  await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
  await expect(page.locator('.explanation-region .reference a').first()).toHaveAttribute('href', /ciachef\.edu/);
});
