import { expect, test } from '@playwright/test';
import { californiaDisclosurePost as guide } from '../src/lib/blog';

test('English catalog and blog lead to the specific California disclosure question and explanation', async ({ page, request }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  await page.getByRole('searchbox').fill('California real estate');
  await page.locator('.exam-list a[href="/en/california-real-estate-salesperson"]').click();
  await page.getByRole('link', { name: guide.title, exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', guide.description);
  const practice = page.getByRole('link', { name: 'Try the seller disclosure practice question' });
  await expect(practice).toBeInViewport();
  await expect(practice).toHaveAttribute('data-google-vignette', 'false');
  await practice.focus();
  await practice.press('Enter');
  await expect(page).toHaveURL(guide.practicePath);
  await expect(page.locator('.question-prompt')).toContainText('principal purpose of the Transfer Disclosure Statement');
  await page.getByRole('radio', { name: /Provide required written information/ }).check();
  await page.getByRole('button', { name: 'Check answer', exact: true }).click();
  await expect(page.getByText('Correct.', { exact: true })).toBeVisible();
  await expect(page.locator('.explanation-region')).toContainText('statutory disclosure document');
  const listing = await request.get('/en/blog');
  expect(listing.ok()).toBe(true);
  expect(await listing.text()).toContain(`href="${guide.path}"`);
});
