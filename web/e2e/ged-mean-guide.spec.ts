import { expect, test } from '@playwright/test';

test('GED means: guide, keyboard self-checks and separate scored set without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({baseURL:'http://127.0.0.1:3100', javaScriptEnabled:false, viewport:{width:320, height:760}});
  try {
    const page = await context.newPage();
    const path = '/en/ged-math';
    await page.goto('/en/study-guides/sat-ged-practice-study-plan');
    const link = page.getByRole('link', {name:'Practice GED means and weighted averages'});
    await expect(link).toHaveAttribute('href',path+'#ged-mean-practice');
    await link.press('Enter'); await expect(page).toHaveURL(path+'#ged-mean-practice');
    const drill = page.getByRole('region', {name:'U.S. GED Math: mean and weighted average'});
    await expect(page.getByRole('link',{name:'Try 3 GED average questions'})).toHaveAttribute('href','#ged-mean-practice');
    await expect(drill.getByRole('heading', {level:3})).toHaveCount(3);
    for (const [i, label] of ['20 seedlings.','2.4 items per order.','29 minutes.'].entries()) {
      const reveal = drill.getByText('Show solution '+(i+1),{exact:true});
      const answer = drill.getByText(label,{exact:true});
      await expect(answer).toBeHidden();
      await reveal.press('Enter'); await expect(answer).toBeVisible();
      await reveal.press('Space'); await expect(answer).toBeHidden();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const scored = drill.getByRole('link',{name:'try the scored GED Math set'});
    await expect(scored).toHaveAttribute('href',path+'?verNbr=202612&count=5');
    await scored.press('Enter'); await expect(page.locator('.practice-outline li')).toHaveCount(5);
    await expect(drill).toHaveCount(0);
  } finally { await context.close(); }
});
