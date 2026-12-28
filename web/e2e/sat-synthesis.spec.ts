import { expect, test } from '@playwright/test';

const guide = '/en/study-guides/sat-ged-practice-study-plan';
const subject = '/en/sat-reading-writing';
const anchor = '#sat-rhetorical-synthesis';
const exactQuestion = subject + '?questId=8000024423&verNbr=202610';
const heading = 'SAT rhetorical synthesis: turn notes into a sentence';

test('SAT guide reaches three keyboard-readable synthesis tasks and a matching scored question, without JavaScript', async ({browser}) => {
  const context = await browser.newContext({baseURL:'http://127.0.0.1:3100', javaScriptEnabled:false, viewport:{width:320, height:760}});
  try {
    const page = await context.newPage();
    await page.goto(guide);
    const entry = page.getByRole('link',{name:'Practice SAT rhetorical synthesis with 3 sets of notes'});
    await expect(entry).toHaveAttribute('href', subject + anchor);
    await entry.press('Enter');
    await expect(page).toHaveURL(subject + anchor);
    const drill = page.getByRole('region',{name:heading,exact:true});
    await expect(drill.getByText(/not scored or saved/)).toBeVisible();
    for (const [index, key] of ['B','D','A'].entries()) {
      const n = index + 1;
      await expect(drill.getByRole('list',{name:'Notes for question '+n}).getByRole('listitem')).toHaveCount(3);
      await expect(drill.getByRole('list',{name:'Choices for question '+n}).getByRole('listitem')).toHaveCount(4);
      const answer = drill.getByText('Answer: '+key+'.',{exact:true});
      const toggle = drill.getByText('Explain synthesis question '+n,{exact:true});
      await expect(answer).toBeHidden();
      await toggle.press('Enter'); await expect(answer).toBeVisible();
      await toggle.press('Space'); await expect(answer).toBeHidden();
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    const follow = drill.getByRole('link',{name:'answer a scored question about using notes'});
    await expect(follow).toHaveAttribute('href',exactQuestion);
    await follow.press('Enter');
    await expect(page).toHaveURL(exactQuestion);
    await expect(page.locator('.question-prompt')).toContainText('depicts a heron');
    await expect(page.getByRole('region',{name:heading,exact:true})).toHaveCount(0);
  } finally { await context.close(); }
});
test('SAT synthesis sends a learner to the original scorable materials question', async ({page}) => {
  await page.goto(subject);
  await page.getByRole('link',{name:'Try 3 SAT rhetorical synthesis questions'}).click();
  await page.getByRole('link',{name:'answer a scored question about using notes'}).click();
  await expect(page).toHaveURL(exactQuestion);
  await page.getByRole('radio',{name:'The heron sculpture gives discarded metal a new purpose as art.',exact:true}).check();
  await page.getByRole('button',{name:'Check answer',exact:true}).click();
  await expect(page.locator('.explanation-region')).toContainText('emphasize material reuse');
  await expect(page.locator('.answer-key')).toBeVisible();
});
