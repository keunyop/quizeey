import { expect, test } from '@playwright/test';
import { mathSets } from '../src/lib/math-practice';
import { authoredQuestions } from '../src/lib/authored-practice';

const guide = '/en/study-guides/sat-ged-practice-study-plan';

for (const [index, set] of mathSets.entries()) test(`${set.name} quick check, topic scores, review and full set`, async ({ page }) => {
  await page.setViewportSize({ width: index ? 390 : 320, height: 800 });
  await page.goto(guide);
  const quick = page.getByRole('link', { name: `Try 5 ${set.name} questions` });
  await expect(quick).toHaveAttribute('href', set.path + '?verNbr=202612&count=5');
  await expect(page.locator('.guide-container')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  await quick.press('Enter');
  await expect(page).toHaveURL(set.path + '?verNbr=202612&count=5');
  const questions = authoredQuestions(set.id, 'en', 202612);
  for (const [i, q] of questions.slice(0, 5).entries()) {
    await expect(page.locator('.question-prompt')).toContainText(set.questions[i].prompt);
    if (i === 4) {
      await page.getByRole('button', { name: 'Skip', exact: true }).click();
      break;
    }
    const position = q.choices.findIndex(choice => choice.correct === (i !== 1));
    await page.getByRole('radio').nth(position).check();
    await page.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(page.locator('.explanation-region')).toContainText(set.questions[i].explanation.slice(0, 35));
    await page.getByRole('button', { name: 'Next', exact: true }).click();
  }
  const topics = page.getByRole('region', { name: 'Score by topic' });
  await expect(topics).toContainText('2 of 3 correct');
  await expect(topics).toContainText('1 unanswered');
  await expect(topics).toContainText('1 of 2 correct');
  await expect(topics).toContainText('original amount');
  await expect(topics).not.toContainText('Write the units');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  await expect(page.getByText('Try all 20 questions, including these 5')).toHaveAttribute('href', '?verNbr=202612&count=20');
  await page.getByRole('button', { name: /Review mistakes/ }).click();
  await expect(page.locator('.question-prompt')).toContainText(set.questions[1].prompt);
  await page.goto(set.path + '?verNbr=202612&count=20');
  await expect(page.locator('.practice-outline li')).toHaveCount(20);
  await page.goto(set.path + '?questId=' + questions[19].id + '&verNbr=202612');
  await expect(page.locator('.question-prompt')).toContainText(set.questions[19].prompt);
});

test('free samples print separately and the guide has no classroom sales offer', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto(guide);
  const worksheets = page.getByRole('region', { name: 'Printable math worksheets' });
  await expect(worksheets.getByRole('button')).toHaveCount(2);
  await expect(page.getByRole('button', { name: 'Request a classroom quote' })).toHaveCount(0);
  await expect(page.getByText(/paid classroom license/i)).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Feedback', exact: true })).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => { window.print = () => {}; });
  for (const set of mathSets) {
    await page.getByRole('button', { name: `Print ${set.name} sample` }).click();
    const printed = page.locator('.worksheet:visible');
    await expect(printed).toHaveCount(1);
    await expect(printed.locator('li')).toHaveCount(10);
    await expect(printed.locator('li').first()).toContainText(set.questions[0].prompt);
    await expect(printed.locator('li').nth(5)).toContainText(set.questions[0].explanation);
    await expect(page.locator('.site-header')).toBeHidden();
    await expect(page.locator('.worksheets button').first()).toBeHidden();
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  }
  await page.emulateMedia({ media: 'screen' });
  await expect(page.locator('.worksheet:visible')).toHaveCount(0);
  await expect(worksheets.getByRole('button', { name: 'Print SAT Math sample' })).toBeVisible();
  await expect(worksheets.getByRole('button', { name: 'Print GED Math sample' })).toBeVisible();
});
