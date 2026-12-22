import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { authoredQuestions } from '../src/lib/authored-practice';
import { lastSetCookie, sessionCookie } from '../src/lib/practice-session';
import { foodsafeTopics, quickPractice } from '../src/lib/quick-practice';

test('English home starts single questions by keyboard without replacing a saved set', async ({ page, context, baseURL }) => {
  const saved = '00000000-0000-4000-8000-000000000240.5';
  await context.addCookies([
    { name: lastSetCookie('en', '240'), value: '202610', url: baseURL! },
    { name: sessionCookie('en', '240', 202610), value: saved, url: baseURL! },
  ]);
  await page.setViewportSize({ width: 320, height: 740 });
  for (const [item, prompt] of [
    [quickPractice.foodsafe, 'raw meat generally be stored'],
    [quickPractice.ccna, /prefix|route/i],
    [quickPractice.california, 'Transfer Disclosure Statement'],
  ] as const) {
    await page.goto('/en');
    const row = page.getByRole('navigation', { name: 'Try one question' });
    const link = row.getByRole('link', { name: item.label, exact: true });
    await expect(link).toBeInViewport();
    expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await link.press('Enter');
    await expect(page).toHaveURL(item.href);
    await expect(page.locator('.question-prompt')).toContainText(prompt);
    await page.getByRole('radio').first().check();
    await page.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(page.locator('.explanation-region')).toBeVisible();
    await page.locator('.question-links > a').click();
    await expect(page).toHaveURL(item.href.split('?')[0]);
    if (item === quickPractice.foodsafe) {
      await expect(page.locator('#version')).toHaveValue('202610');
      await expect(page.locator('#question-count')).toHaveValue('5');
      expect((await context.cookies()).find(c => c.name === sessionCookie('en', '240', 202610))?.value).toBe(saved);
    }
  }
});

test('BC practice topics expose the correct set, grade each answer and share only the selected public question', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en/foodsafe-level-1?verNbr=202611');
  await expect(page).toHaveTitle(/Free FOODSAFE Level 1 Practice Test – 20 BC Questions/);
  await expect(page.getByRole('progressbar', { name: 'Practice progress' })).toHaveAttribute('max', '20');
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: {
      writeText: async (text: string) => { document.body.dataset.copied = text; },
    } });
  });
  for (const [index, item] of foodsafeTopics.entries()) {
    await page.goto('/en/foodsafe-level-1');
    await expect(page).toHaveTitle(/Free FOODSAFE Level 1 Practice Test for BC/);
    await page.getByText('Try one FOODSAFE question by topic').press('Enter');
    await page.getByRole('navigation', { name: 'FOODSAFE topics' }).getByRole('link', { name: item.label }).click();
    await expect(page).toHaveURL(item.href);
    await page.goto(item.href + '&utm_source=sample&extra=omit#private');
    await page.getByRole('button', { name: 'Exam info' }).click();
    await expect(page.locator('.exam-description')).toContainText('20 original questions');
    const question = authoredQuestions('240', 'en', 202611).find(q => item.href.includes(q.id))!;
    await expect(page.locator('.question-prompt')).toContainText(['raw meat generally be stored', 'large pot of soup', 'cleaning and sanitizing'][index]);
    await expect.poll(() => page.locator('.question-prompt').innerHTML()).toBe(question.text);
    await page.locator(`input[value="${question.choices.find(c => c.correct)!.id}"]`).check();
    await page.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(page.locator('.answer-feedback')).toHaveText('Correct.');
    await expect(page.locator('.explanation-region')).toBeVisible();
    await page.getByRole('button', { name: 'Copy question link' }).click();
    await expect(page.locator('body')).toHaveAttribute('data-copied', new URL(item.href, page.url()).href);
  }
});

test('mobile shortcuts, search aliases and manual link fallback work in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.goto('/en');
  for (const [query, path] of [
    ['TDS', '/en/california-real-estate-salesperson'],
    ['California real estate practice questions', '/en/california-real-estate-salesperson'],
    ['food safe level 1 practice test free', '/en/foodsafe-level-1'],
  ]) {
    await page.getByRole('searchbox').fill(query);
    await expect(page.locator(`.exam-list a[href="${path}"]`)).toBeVisible();
    await expect(page.locator('.catalog-hero .quick-practice')).toHaveCount(0);
    await page.getByRole('button', { name: 'Clear search' }).click();
  }
  for (const section of ['.catalog-hero', '.question-links']) {
    if (section === '.question-links') {
      await page.goto(quickPractice.foodsafe.href);
      await page.getByRole('button', { name: 'Copy question link' }).click();
      await expect(page.locator('.question-links [role=status] a')).toHaveAttribute('href', quickPractice.foodsafe.href);
    }
    for (const theme of ['light', 'dark']) {
      await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect((await new AxeBuilder({ page }).include(section).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
    }
  }
});
