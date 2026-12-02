import { expect, test } from '@playwright/test';
import { authoredQuestions } from '../src/lib/authored-practice';
import { foodsafeCrossContaminationPost as guide } from '../src/lib/blog';
import { sessionCookie } from '../src/lib/practice-session';

test('mobile readers can start all 20 FOODSAFE questions and submit a first answer', async ({ page, context, baseURL, request }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const savedFive = '00000000-0000-4000-8000-000000000240.5';
  await context.addCookies([{ name: sessionCookie('en', '240', 202611), value: savedFive, url: baseURL! }]);
  await page.goto('/en/blog');
  await page.getByRole('link', { name: guide.title, exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', guide.description);

  const practice = page.getByRole('link', { name: 'Start the 20-question FOODSAFE Level 1 practice set' });
  await expect(practice).toBeInViewport();
  await expect(practice).toHaveAttribute('href', guide.practicePath);
  await expect(practice).toHaveAttribute('data-google-vignette', 'false');
  await practice.focus();
  await practice.press('Enter');
  await expect(page).toHaveURL(guide.practicePath);
  await expect(page.getByRole('heading', { name: 'FOODSAFE Level 1', exact: true })).toBeVisible();
  await expect(page.getByRole('progressbar', { name: 'Practice progress' })).toHaveAttribute('max', '20');

  const radio = page.getByRole('radio').first();
  const radioName = await radio.getAttribute('name');
  const question = authoredQuestions('240', 'en', 202611).find(item => radioName === `answer-${item.id}`);
  const correctChoice = question?.choices.find(choice => choice.correct);
  expect(correctChoice).toBeDefined();
  await page.locator(`input[value="${correctChoice!.id}"]`).check();
  await page.getByRole('button', { name: 'Check answer', exact: true }).click();
  await expect(page.getByText('Correct.', { exact: true })).toBeVisible();
  await expect.poll(() => page.locator('.explanation-region .learning-content').first().innerHTML()).toBe(question!.explanation);

  const landing = await request.get('/en/foodsafe-level-1');
  expect(landing.ok()).toBe(true);
  expect(await landing.text()).toContain(`href="${guide.path}"`);
});
