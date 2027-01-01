import { expect, test } from '@playwright/test';
import { sqldHavingPost, sqldLeftJoinPost, sqldNotInPost, sqldUnionPost } from '../src/lib/blog';

const path = '/sqlp-developer';

test('SQLD archive and original sets are separate, usable server-rendered links', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(path);
  const sets = page.locator('#sqld-sets');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /SQLD 기출문제 중 일부.*자체 제작 연습문제/);
  const archive = sets.getByRole('navigation', { name: 'SQLD 기출문제 회차별 풀이' });
  await expect(archive).toContainText('해설이 없는 문항');
  await expect(archive.getByRole('link')).toHaveText(['SQL 기본', 'SQL 조건']);
  await expect(archive.getByRole('link').first()).toHaveAttribute('href', path + '?verNbr=1');
  const monthly = sets.getByRole('navigation', { name: '월별 연습문제' });
  await expect(monthly).toContainText('직접 만든');
  await expect(monthly.getByRole('link')).toHaveText(['2026-11 연습문제 20개', '2026-10 연습문제 43개']);
  for (const post of [sqldHavingPost, sqldLeftJoinPost, sqldUnionPost, sqldNotInPost]) {
    await expect(sets.locator(`a[href="${post.path}"]`)).toBeVisible();
  }
  await archive.getByRole('link', { name: 'SQL 조건' }).click();
  await expect(page).toHaveURL(path + '?verNbr=2');
  await expect(page).toHaveTitle('SQLD 기출문제 CBT · 세트 2 - Quizeey');
  await expect(page.locator('.question-version')).toContainText('SQL 조건');
  await expect(sets).toHaveCount(0);
  await page.close();
});

test('SQLD mobile keyboard jump, monthly grading and saved answer on return', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(path);
  const jump = page.getByRole('link', { name: '기출·연습', exact: true });
  await expect(jump).toBeInViewport();
  await jump.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#sqld-sets')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator('#sqld-sets').getByRole('link', { name: '2026-11 연습문제 20개' }).click();
  await expect(page).toHaveURL(path + '?verNbr=202611');
  await expect(jump).toHaveCount(0);
  await expect(page.locator('.question-version')).toContainText('2026-11 연습문제');
  await page.locator('.choice').first().click();
  await page.getByRole('button', { name: '정답 확인', exact: true }).click();
  await expect(page.locator('.answer-feedback')).toBeVisible();
  await page.goto(path);
  await page.getByRole('button', { name: '이어서 풀기', exact: true }).click();
  await expect(page.locator('#version')).toHaveValue('202611');
  await expect(page.locator('.answer-feedback')).toBeVisible();
  await expect(jump).toBeVisible();
  for (const url of [path + '?count=5', path + '?questId=900000002', '/sqlp-professional']) {
    await page.goto(url);
    await expect(page.locator('#sqld-sets, a[href="#sqld-sets"]')).toHaveCount(0);
  }
});
