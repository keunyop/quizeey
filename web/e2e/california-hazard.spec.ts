import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { californiaDisclosurePost, californiaHazardPost as guide } from '../src/lib/blog';

const exam = '/en/california-real-estate-salesperson';

test('readers can compare both California flood cases and reach practice without scripts', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 740 } });
  try {
    const page = await context.newPage();
    await page.goto('/en/blog');
    await page.getByRole('link', { name: guide.title }).press('Enter');
    await expect(page).toHaveURL(guide.path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', guide.description);
    for (const [toggle, answer] of [
      ['Check the garage case', 'Both statements can be true.'],
      ['Check the map case', 'Use the FEMA entry on the NHD.'],
    ]) {
      const result = page.getByText(answer, { exact: true });
      await expect(result).toBeHidden();
      await page.getByText(toggle, { exact: true }).press('Enter');
      await expect(result).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('link', { name: 'Practice California real estate' }).press('Enter');
    await expect(page).toHaveURL(exam + '?verNbr=202610');
    await expect(page.getByRole('heading', { name: 'California Real Estate Salesperson', exact: true })).toBeVisible();
  } finally {
    await context.close();
  }
});

test('mobile TDS readers can follow the comparison and grade each matching question', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(californiaDisclosurePost.path);
  await page.getByRole('link', { name: /Compare the TDS and the Natural Hazard/ }).click();
  await expect(page).toHaveURL(guide.path);
  await expect(page.getByRole('link', { name: /free natural hazard/ })).toBeInViewport();
  await expect(page.getByRole('link', { name: /the TDS and a home inspection/ })).toHaveAttribute('href', californiaDisclosurePost.path);
  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
  }
  for (const item of [
    { link: /free natural hazard/, id: '8200236125', choice: /specified mapped hazard zones/, reason: 'designated zones' },
    { link: /understanding of the TDS/, id: '8200236121', choice: /Provide required written information/, reason: 'statutory disclosure document' },
  ]) {
    const link = page.getByRole('link', { name: item.link });
    await expect(link).toHaveAttribute('data-google-vignette', 'false');
    await link.press('Enter');
    await expect(page).toHaveURL(exam + '?questId=' + item.id + '&verNbr=202610');
    await page.getByRole('radio', { name: item.choice }).check();
    await page.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(page.locator('.answer-feedback')).toHaveText('Correct.');
    await expect(page.locator('.explanation-region')).toContainText(item.reason);
    await page.goto(guide.path);
  }
});
