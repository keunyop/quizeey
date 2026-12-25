import { expect, test } from '@playwright/test';
import { authoredSetSummary } from '../src/lib/authored-practice';
import { findRoute } from '../src/lib/contracts';
import { studyGuidePath, studyGuides } from '../src/lib/study-guides';

test('English home, guides and practice sets form a usable path without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:3100' });
  const page = await context.newPage();
  await page.goto('/en');
  for (const guide of studyGuides) {
    const link = page.locator('.study-guide-discovery').getByRole('link', { name: guide.title, exact: true });
    await expect(link).toHaveAttribute('href', studyGuidePath(guide.slug));
  }
  await page.getByRole('link', { name: 'All English study guides', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Free Exam Practice and Study Guides in English');
  for (const guide of studyGuides) {
    await page.goto(studyGuidePath(guide.slug));
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', guide.description);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.getByRole('heading', { name: 'Official learning resources', exact: true })).toBeVisible();
    for (const resource of guide.resources) await expect(page.getByRole('link', { name: resource.title, exact: true })).toHaveAttribute('href', resource.url);
    const item = guide.exams[0];
    const exam = findRoute(item.path)!;
    const set = authoredSetSummary(exam.testId!, 'en')!;
    const practiceLink = page.locator('.guide-practice-links li').first().getByRole('link', { name: `${set.count} questions with answers and explanations`, exact: true });
    await expect(practiceLink).toHaveAttribute('href', `${item.path}?verNbr=${set.version}`);
    await practiceLink.click();
    await expect(page.locator('.question-prompt')).toBeVisible();
    const related = page.getByRole('complementary', { name: 'Study guide' });
    await expect(related.getByRole('link', { name: guide.title, exact: true })).toHaveAttribute('href', studyGuidePath(guide.slug));
    if (item.path === '/en/sat-math') {
      await related.getByRole('link', { name: 'Try 3 SAT conditional probability questions' }).click();
      await expect(page).toHaveURL(studyGuidePath(guide.slug) + '#sat-conditional-probability');
      const drill = page.getByRole('region', { name: 'SAT Math: conditional probability from two-way tables' });
      await drill.getByText('Show answer for question 1', { exact: true }).press('Enter');
      await expect(drill.getByText('3/4.', { exact: true })).toBeVisible();
    }
  }
  await context.close();
});

test('a mobile learner can open and grade the allergy-order example from the food safety guide', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en/study-guides/servsafe-foodsafe-practice');
  const sample = page.getByRole('link', { name: 'Try a question about an allergy order made with the wrong ingredient' });
  await sample.focus();
  await sample.press('Enter');
  await expect(page).toHaveURL('/en/servsafe-food-handler?questId=8000023421&verNbr=202610');
  await expect(page.locator('.question-prompt')).toContainText('A salad for a guest with a wheat allergy');
  await page.getByRole('radio', { name: /Prepare a new salad with verified ingredients and clean equipment/ }).check();
  await page.getByRole('button', { name: 'Check answer', exact: true }).click();
  await expect(page.getByText('Correct.', { exact: true })).toBeVisible();
  await expect(page.locator('.explanation-region .learning-content').first()).toContainText(/allergen/i);
});

test('unknown study guide returns 404', async ({ request }) => {
  expect((await request.get('/en/study-guides/not-a-guide')).status()).toBe(404);
});
