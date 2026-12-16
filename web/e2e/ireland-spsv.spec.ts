import { expect, test } from '@playwright/test';
import { authoredQuestions } from '../src/lib/authored-practice';
import { irelandSpsvExamId, irelandSpsvForms, irelandSpsvFormPath, irelandSpsvGuideSlug, irelandSpsvPath } from '../src/lib/ireland-spsv';

const article = '/en/blog/' + irelandSpsvGuideSlug;

test('mobile Ireland SPSV discovery starts Set A and both 54-question forms grade and explain an answer', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  await page.getByRole('searchbox').fill('SPSV taxi');
  await page.locator(`.exam-list a[href="${irelandSpsvPath}"]`).click();
  await expect(page.getByLabel('Exam set')).toHaveValue(String(irelandSpsvForms[0].version));
  await expect(page.getByLabel('Number of questions')).toHaveValue('54');
  await expect(page.getByText(/separate county Area Knowledge test is not included/)).toBeVisible();
  for (const form of irelandSpsvForms) {
    await page.getByRole('link', { name: `${form.label}: 54 questions`, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`\\?verNbr=${form.version}&count=54$`));
    await expect(page.getByLabel('Exam set')).toHaveValue(String(form.version));
    await expect(page.getByLabel('Number of questions')).toHaveValue('54');
    await expect(page.locator('.practice-outline ol li')).toHaveCount(54);
    await expect(page.getByText('Correct.', { exact: true })).toHaveCount(0);
    const [q] = authoredQuestions(irelandSpsvExamId, 'en', form.version);
    await expect(page.locator('.question-prompt')).toContainText(q.text.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&'));
    await page.locator(`input[value="${q.choices.find(choice => choice.correct)!.id}"]`).check();
    await page.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(page.getByText('Correct.', { exact: true })).toBeVisible();
    await expect(page.locator('.explanation-region .learning-content strong')).toHaveCount(4);
    await expect(page.locator('.explanation-region a[href*="nationaltransport.ie/"], .explanation-region a[href*="transportforireland.ie/"]')).toBeVisible();
  }
  const response = await page.request.get(irelandSpsvPath.slice(3));
  expect(response.status()).toBe(404);
});

test('the Ireland SPSV guide has two distinct practice links, both usable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto('/en/blog');
    await page.getByRole('link').filter({ hasText: /Ireland.*SPSV|SPSV.*Industry Knowledge/i }).first().click();
    await expect(page).toHaveURL(new RegExp(article + '$'));
    await page.getByText('Check your answer', { exact: true }).click();
    await expect(page.getByText('No. Offer the printed taximeter receipt as well.', { exact: true })).toBeVisible();
    for (const form of irelandSpsvForms) {
      const href = irelandSpsvFormPath(form.version);
      const link = page.locator(`main a[href="${href}"]`).first();
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL('http://127.0.0.1:3100' + href);
      await expect(page.getByLabel('Exam set')).toHaveValue(String(form.version));
      await expect(page.getByLabel('Number of questions')).toHaveValue('54');
      await expect(page.locator('.practice-outline ol li')).toHaveCount(54);
      const [first] = authoredQuestions(irelandSpsvExamId, 'en', form.version);
      await expect(page.locator('.question-prompt')).toContainText(first.text.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&'));
      await page.goBack();
      await expect(page).toHaveURL(new RegExp(article + '$'));
    }
  } finally {
    await context.close();
  }
});
