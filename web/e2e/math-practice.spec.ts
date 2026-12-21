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

test('worksheet print isolation and classroom request validation, retry and confirmation', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto(guide);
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
  const calls: { payload: unknown; key: string }[] = [];
  await page.route('**/api/feedback', route => {
    const req = route.request();
    calls.push({ payload: req.postDataJSON(), key: req.headers()['idempotency-key'] });
    return route.fulfill({ status: calls.length === 1 ? 503 : 202, json: {} });
  });
  const quote = page.getByRole('button', { name: 'Request a classroom quote' });
  await quote.press('Enter');
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Worksheet').selectOption('GED Math');
  await dialog.getByLabel('Number of learners').fill('35');
  const domain = dialog.getByLabel('Public school or tutoring center domain');
  await domain.fill('private@example.org');
  const send = dialog.getByRole('button', { name: 'Send' });
  await send.click();
  expect(await domain.evaluate((element: HTMLInputElement) => element.validity.patternMismatch)).toBe(true);
  expect(calls).toHaveLength(0);
  await domain.fill('school.example.org');
  await send.click();
  await expect(dialog.getByText(/Unable to send/)).toBeVisible();
  await expect(domain).toHaveValue('school.example.org');
  await send.click();
  await expect(dialog.getByText(/message has been received/)).toBeVisible();
  expect(calls).toHaveLength(2);
  expect(calls[0]).toEqual(calls[1]);
  expect(calls[0].payload).toMatchObject({ kind: 'feedback', locale: 'en', path: guide,
    body: expect.stringContaining('[Classroom license] GED Math · 35 learners\nSchool website: school.example.org') });
  await page.keyboard.press('Escape');
  await expect(quote).toBeFocused();
});
