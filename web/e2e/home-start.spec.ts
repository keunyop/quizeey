import { expect, test } from '@playwright/test';

const entries = [
  ['/craftsman-cook-korean-food', '한식조리기능사'],
  ['/craftsman-cook-western-food', '양식조리기능사'],
  ['/sqlp-developer', 'SQLD'],
  ['/barista-2', '바리스타'],
];

test('Korean home shortcuts are ordinary links to playable exams without JavaScript', async ({ browser }) => {
  test.setTimeout(90_000);
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } });
  try {
    for (const [path, title] of entries) {
      await page.goto('/');
      const link = page.locator(`.home-start a[href="${path}"]`);
      await expect(link).toContainText(title);
      await expect(link).toBeInViewport({ ratio: 1 });
      const rect = await link.boundingBox();
      expect(Math.min(rect!.width, rect!.height)).toBeGreaterThanOrEqual(44);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await link.click();
      await expect(page).toHaveURL(path);
      await expect(page.locator('h1')).toContainText(title);
      await expect(page.locator('.question-prompt')).toBeVisible();
    }
  } finally { await page.close(); }
});

test('one Korean match can start above the filters; typing, IME and favorite do not select an exam', async ({ page }) => {
  const clicks: string[] = [];
  await page.route('**/api/exams/click', route => {
    clicks.push(route.request().postDataJSON().path);
    return route.fulfill({ status: 204 });
  });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  const search = page.getByRole('searchbox');
  const match = page.locator('.home-match a');
  await search.fill('조리기능사');
  await expect(match).toHaveCount(0);
  await expect(page.locator('.home-start')).toHaveCount(0);
  await search.fill('양식조리기능사 필기 기출문제');
  await expect(match).toHaveAttribute('href', '/craftsman-cook-western-food');
  await search.dispatchEvent('keydown', { key: 'Enter', isComposing: true });
  await expect(search).toBeFocused();
  await page.locator('.favorite-button').click();
  await search.fill('SQLD 기출문제');
  await expect(match).toHaveAttribute('href', '/sqlp-developer');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.setViewportSize({ width: 320, height: 300 });
  await expect(match).toBeInViewport({ ratio: 1 });
  expect(clicks).toEqual([]);
  await match.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/sqlp-developer');
  await expect.poll(() => clicks).toEqual(['/sqlp-developer']);
  await page.setViewportSize({ width: 320, height: 568 });
  await page.locator('.choice').first().click();
  await page.locator('.practice-primary').click();
  await expect(page.locator('.answer-feedback')).toBeVisible();
});

test('an excluded exam can be found without losing the query or resetting sort', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/');
  await page.locator('#exam-sort').selectOption('name');
  await page.locator('#exam-category').selectOption('electrical');
  const search = page.getByRole('searchbox');
  await search.fill('SQLD');
  await expect(page.locator('.exam-card')).toHaveCount(0);
  await expect(page.locator('.home-match')).toHaveCount(0);
  await page.locator('.expand-search').click();
  await expect(search).toHaveValue('SQLD');
  await expect(page.locator('.exam-card a')).toBeFocused();
  await expect(page.locator('#exam-sort')).toHaveValue('name');
  await expect(page.locator('#exam-category')).toHaveValue('all');
  await page.locator('.catalog-tabs button').last().click();
  await search.press('Enter');
  await expect(page.locator('.empty-state h3')).toBeFocused();
  await page.locator('.empty-state button').click();
  await expect(search).toHaveValue('SQLD');
  await expect(page.locator('.exam-card a')).toHaveAttribute('href', '/sqlp-developer');
  await expect(page).toHaveURL('/');
  await page.goto('/en');
  await expect(page.locator('.home-start, .home-match, .expand-search')).toHaveCount(0);
  await expect(page.locator('.quick-practice')).toBeVisible();
});
