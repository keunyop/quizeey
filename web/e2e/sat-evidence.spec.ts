import { expect, test } from '@playwright/test';
import { satEvidence as set } from '../src/lib/sat-evidence';
test('SAT reading: open the five-question evidence drill and submit all answers on mobile', async ({ page }) => {
  await page.setViewportSize({width: 320, height: 760});
  await page.goto(set.path + '?verNbr=202610');
  const start = page.getByRole('link', {name:'Try 5 SAT evidence and inference questions'});
  await expect(start).toHaveAttribute('href', set.path + '?verNbr=202612&count=5');
  await start.click();
  await expect(page.locator('.practice-outline li')).toHaveCount(5);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0); // Canonicals are production-only; checked separately in the unit test.
  const direct = await page.locator('.practice-outline li a').nth(4).getAttribute('href');
  const key = new URL(direct!, 'http://127.0.0.1:3100').searchParams.get('questId');
  const answer = await page.request.post('/question', {data:{testId:set.id, questId:key, verNbr:202612}});
  expect(answer.status()).toBe(200);
  expect((await answer.json()).questTxt).toContain('fictional archive');
  for (const item of set.questions) {
    await expect(page.locator('.question-prompt')).toContainText(item.prompt);
    const choice = page.getByRole('radio').filter({visible:true});
    await expect(choice).toHaveCount(4);
    await page.getByRole('radio', {name:item.choices[0],exact:true}).check();
    await page.getByRole('button', {name:'Check answer',exact:true}).click();
    await expect(page.locator('.explanation-region')).toContainText(item.explanation.slice(0,40));
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    await page.getByRole('button', {name:/^(Next|View results|See results|Finish)$/i}).click();
  }
  await expect(page.locator('.result-score')).toHaveText(/5\s*\/\s*5/);
});
test('SAT reading: old random-session cookies preserve the October pool and new sessions persist the expansion', async ({page, context}) => {
  const cookie = 'quizeey_session_en_244_0';
  const origin = 'http://127.0.0.1:3100';
  const all = set.path + '?verNbr=0&count=50';
  await context.addCookies([{ name:cookie, value:'a7ec39de-9e5b-412e-96fe-6024339145a8.50', url:origin }]);
  await page.goto(all);
  await expect(page.getByRole('radio').first()).toBeEnabled();
  expect((await context.cookies(origin)).find(v=>v.name===cookie)?.value).toBe('a7ec39de-9e5b-412e-96fe-6024339145a8.50');
  const before = await page.locator('.question-prompt').innerText();
  await page.getByRole('radio').first().check();
  await page.getByRole('button', {name:'Check answer',exact:true}).click();
  await page.reload();
  const resume = page.getByRole('dialog', {name: 'Continue your practice?'});
  await expect(resume).toBeVisible();
  await resume.getByRole('button', {name:'Continue',exact:true}).click();
  await expect(page.locator('.question-prompt')).toHaveText(before);
  await expect(page.locator('.answer-key')).toBeVisible();
  await context.clearCookies();
  await page.goto(set.path + '?verNbr=0&count=5');
  await expect.poll(async () => (await context.cookies(origin)).find(v=>v.name===cookie)?.value).toMatch(/\.5\.dec$/);
});
