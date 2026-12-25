import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { foodsafeCoolingPost as guide } from '../src/lib/blog';

const setPath = '/en/foodsafe-level-1?verNbr=202611';

test('English FOODSAFE learners can check both logs and reach the set without scripts', async ({ browser, baseURL, request }) => {
  const landing = await request.get(setPath);
  expect(await landing.text()).toContain(`href="${guide.path}"`);
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/en/blog');
  await page.getByRole('link', { name: guide.title }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', guide.description);
  const table = page.getByRole('table', { name: 'Soup temperatures during the lunch shift' });
  await expect(table.getByRole('columnheader')).toHaveCount(3);
  await expect(table.getByRole('rowheader')).toHaveCount(3);
  await expect(table.getByRole('row').nth(2).getByRole('cell')).toHaveText(['24°C', '20°C']);
  for (const [summary, answer] of [
    ['Compare batches A and B', 'Batch B met both deadlines.'],
    ['Check the missing reading', 'There is too little evidence to decide.'],
  ]) {
    await expect(page.getByText(answer, { exact: true })).toBeHidden();
    await page.getByText(summary, { exact: true }).press('Enter');
    await expect(page.getByText(answer, { exact: true })).toBeVisible();
  }
  await page.getByRole('link', { name: /Open the free November/ }).press('Enter');
  await expect(page).toHaveURL(setPath);
  await expect(page.getByRole('progressbar')).toHaveAttribute('max', '20');
  await context.close();
});

test('mobile cooling practice grades both English questions and preserves a shorter session', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto(setPath + '&count=5');
  await page.getByRole('radio').first().check();
  await page.getByRole('button', { name: 'Check answer', exact: true }).click();
  const feedback = page.locator('.answer-feedback');
  await expect(feedback).toBeVisible();
  const firstResult = await feedback.innerText();
  await page.goto(guide.path);
  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
  }
  for (const item of [
    { link: /free question on cooling soup/, id: '8300240007', choice: /smaller, shallow containers/, reason: 'heat transfer' },
    { link: /question about cooling records/, id: '8300240006', choice: /follows the required limits/, reason: 'verification and corrective action' },
  ]) {
    const question = page.getByRole('link', { name: item.link });
    await expect(question).toHaveAttribute('data-google-vignette', 'false');
    await question.click();
    await expect(page).toHaveURL('/en/foodsafe-level-1?questId=' + item.id + '&verNbr=202611');
    await page.getByRole('radio', { name: item.choice }).check();
    await page.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(feedback).toHaveText('Correct.');
    await expect(page.locator('.explanation-region')).toContainText(item.reason);
    await page.goto(guide.path);
  }
  await page.getByRole('link', { name: /Open the free November/ }).click();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page.locator('.question-grid button')).toHaveCount(5);
  await expect(feedback).toHaveText(firstResult);
});
