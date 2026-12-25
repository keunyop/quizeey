import { expect, test } from '@playwright/test';

test('SAT Math guides mobile learners to distinct accessible tables and keyboard-operated worked answers', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/en/sat-math');
  const entry = page.getByRole('link', { name: 'Try 3 SAT conditional probability questions' });
  const guide = '/en/study-guides/sat-ged-practice-study-plan';
  await expect(entry).toHaveAttribute('href', guide + '#sat-conditional-probability');
  await entry.press('Enter');
  await expect(page).toHaveURL(guide + '#sat-conditional-probability');
  const drill = page.getByRole('region', { name: 'SAT Math: conditional probability from two-way tables' });
  const tables = drill.getByRole('table');
  await expect(tables).toHaveCount(3);
  const captions = ['Seed trays by greenhouse and result','Audience arrivals by travel mode and performance','Cart inspections by size and outcome'];
  for (const [i, answer] of ['3/4.', '5/7.', '15 carts.'].entries()) {
    await expect(tables.nth(i)).toHaveAccessibleName(captions[i]);
    await expect(tables.nth(i).getByRole('columnheader')).toHaveCount(3);
    await expect(tables.nth(i).getByRole('rowheader')).toHaveCount(2);
    const choice = drill.getByText('Show answer for question ' + (i + 1), {exact:true});
    const key = drill.getByText(answer, {exact:true});
    await expect(key).toBeHidden();
    await choice.press('Enter'); await expect(key).toBeVisible();
    await choice.press('Space'); await expect(key).toBeHidden();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole('link', {name: 'Try 5 SAT Math questions'})).toHaveAttribute('href','/en/sat-math?verNbr=202612&count=5');
  await expect(page.getByRole('region', {name: 'U.S. GED Math: slope and rate of change'})).toBeVisible();
});
