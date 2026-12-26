import { expect, test } from '@playwright/test';

test('SAT guide opens transition practice without JavaScript and preserves the separate scored set', async ({ browser }) => {
  const context = await browser.newContext({baseURL:'http://127.0.0.1:3100', javaScriptEnabled:false, viewport:{width:320, height:760}});
  try {
    const page = await context.newPage();
    const path = '/en/sat-reading-writing';
    await page.goto('/en/study-guides/sat-ged-practice-study-plan');
    const link = page.getByRole('link', {name:'Practice SAT transition words in 3 short passages'});
    await expect(link).toHaveAttribute('href', path + '#sat-transition-practice');
    await link.press('Enter');
    await expect(page).toHaveURL(path + '#sat-transition-practice');
    const region = page.getByRole('region', {name:'SAT Reading and Writing: transition practice'});
    await expect(region.getByRole('list')).toHaveCount(3);
    for (const [i, key] of ['however.','Consequently.','For example.'].entries()) {
      const choices = region.getByRole('list', {name:'Choices for question ' + (i+1)});
      await expect(choices.getByRole('listitem')).toHaveCount(4);
      const answer = region.getByText(key, {exact:true});
      const reveal = region.getByText('Explain transition ' + (i+1), {exact:true});
      await expect(answer).toBeHidden();
      await reveal.press('Enter'); await expect(answer).toBeVisible();
      await reveal.press('Space'); await expect(answer).toBeHidden();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const scored = region.getByRole('link', {name:'start the scored evidence and inference set'});
    await expect(scored).toHaveAttribute('href',path+'?verNbr=202612&count=5');
    await scored.press('Enter');
    await expect(page.locator('.practice-outline li')).toHaveCount(5);
    await expect(page.getByRole('region', {name:'SAT Reading and Writing: transition practice'})).toHaveCount(0);
  } finally { await context.close(); }
});
