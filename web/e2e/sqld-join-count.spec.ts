import { expect, test } from '@playwright/test';
import { blogPost, sqldLeftJoinPost } from '../src/lib/blog';
import { authoredQuestions } from '../src/lib/authored-practice';

test('SQLD count guide links to three independent join exercises without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 760 }, baseURL: 'http://127.0.0.1:3100' });
  try {
    const page = await context.newPage();
    await page.goto(blogPost.path);
    await page.getByRole('link', { name: 'LEFT JOIN 집계 3문제', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(sqldLeftJoinPost.path + '#sqld-join-count$'));
    const section = page.getByRole('region', { name: 'LEFT JOIN 뒤 행과 값 세기: 3문제' });
    await expect(section.locator('h3')).toHaveCount(3);
    await expect(section.locator('details[open]')).toHaveCount(0);
    for (const [i, key] of ['③ 나·다.', '② 3, 3, 2.', '④ 8, 2.'].entries()) {
      const detail = section.locator('details').nth(i);
      const summary = detail.locator('summary');
      await expect(section.locator('ol').nth(i).locator('li')).toHaveCount(4);
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(detail.locator('strong')).toHaveText(key);
      await expect(detail.locator('strong')).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('link', { name: 'SQLD 11월 연습문제 풀기 →', exact: true }).click();
    await expect(page.locator('.question-prompt').first()).toContainText('LEFT JOIN');
    await expect(page).toHaveURL(/sqlp-developer\?verNbr=202611$/);
  } finally { await context.close(); }
});

test('SQLD join guide keeps its existing 20-question scored practice working', async ({ page }) => {
  await page.goto(sqldLeftJoinPost.path);
  const jump = page.getByRole('link', { name: 'LEFT JOIN 집계 3문제로 바로가기' });
  await expect(jump).toHaveAttribute('href', '#sqld-join-count');
  await jump.click();
  await page.getByRole('link', { name: 'SQLD 11월 연습문제 풀기 →', exact: true }).click();
  const qs = authoredQuestions('5', 'ko', 202611);
  expect(qs).toHaveLength(20);
  await expect(page.locator('.question-prompt')).toContainText('LEFT JOIN');
  await page.locator(`input[value="${qs[0].choices.find(c => c.correct)!.id}"]`).check();
  await page.getByRole('button', { name: '정답 확인', exact: true }).click();
  await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
  await expect(page.locator('.explanation-region')).toBeVisible();
});
