import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ccnaRoutingPost as guide, subnetPost } from '../src/lib/blog';

test('short and full CCNA quizzes resume their own answers after switching lengths', async ({ page }) => {
  for (const [count, answer] of [[5, '30'], [23, '32']] as const) {
    await page.goto('/en/ccna-200-301?verNbr=202610&count=' + count);
    await page.getByRole('radio', { name: new RegExp(answer + '$') }).check();
    await page.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(page.locator('.answer-feedback')).toHaveText(count === 5 ? 'Correct.' : 'Incorrect.');
  }
  for (const count of [5, 23]) {
    await page.goto('/en/ccna-200-301?verNbr=202610&count=' + count);
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    await expect(page.locator('.answer-feedback')).toHaveText(count === 5 ? 'Correct.' : 'Incorrect.');
    await expect(page.locator('.question-grid button')).toHaveCount(count);
  }
});

test('CCNA language switching keeps shared questions and falls back safely for Korean-only practice', async ({ page }) => {
  await page.goto('/ccna-200-301?verNbr=202611');
  await expect(page.locator('#version')).toHaveValue('202611');
  await page.locator('.language-link').click();
  await expect(page).toHaveURL('/en/ccna-200-301');
  await expect(page).toHaveTitle(/Free CCNA 200-301 Practice Questions/);
  await expect(page.locator('#version option[value="202611"]')).toHaveCount(0);
  await page.getByRole('link', { name: guide.title, exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
  const link = page.getByRole('link', { name: 'Try the CCNA routing question first' });
  await expect(link).toHaveAttribute('data-google-vignette', 'false');
  await link.press('Enter');
  await expect(page).toHaveURL(guide.practicePath);
  const prompt = 'Which route is selected first when destination prefixes have different lengths?';
  await expect(page.locator('.question-prompt')).toHaveText(prompt);
  await page.getByRole('radio', { name: /longest matching prefix/ }).check();
  await page.getByRole('button', { name: 'Check answer', exact: true }).click();
  await expect(page.locator('.answer-feedback')).toHaveText('Correct.');
  await expect(page.locator('.explanation-region')).toContainText('longest-prefix matching');
  await page.locator('.language-link').click();
  await expect(page).toHaveURL('/ccna-200-301?questId=8000020403&verNbr=202610');
  await expect(page.locator('.question-prompt')).toHaveText(prompt);
});

test('English blog and subnet guide lead to a mobile routing exercise and both quiz lengths', async ({ page, request }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const path of ['/en/blog', '/en', subnetPost.path]) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain(`href="${guide.path}"`);
  }
  await page.goto(guide.path);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', guide.description);
  for (const n of [1, 2, 3]) await page.getByText('Check answer ' + n, { exact: true }).press('Enter');
  await expect(page.locator('article details[open] strong')).toHaveText(['A wins.', 'B wins.', 'C wins.']);
  for (const theme of ['light', 'dark']) {
    await page.evaluate(theme => { document.documentElement.dataset.theme = theme; }, theme);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
  }
  await page.getByRole('link', { name: 'Start the free five-question quiz' }).click();
  await expect(page.locator('#question-count')).toHaveValue('5');
  await expect(page.locator('.question-grid button')).toHaveCount(5);
  await expect(page.locator('.question-prompt')).toContainText('conventional IPv4 /27 subnet');
  await page.locator('.language-link').click();
  await expect(page).toHaveURL('/ccna-200-301?verNbr=202610&count=5');
  await page.goto(guide.path);
  await page.getByRole('link', { name: 'Open all 23 questions' }).click();
  await expect(page.locator('#question-count')).toHaveValue('23');
  await expect(page.locator('.question-grid button')).toHaveCount(23);
});
