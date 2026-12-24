import { expect, test } from '@playwright/test';
test('GED guide slope checks: direct entry, independent answers and existing practice', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/en/ged-math');
  const entry = page.getByRole('link', { name: 'Try 3 GED slope questions' });
  const guide = '/en/study-guides/sat-ged-practice-study-plan';
  await expect(entry).toHaveAttribute('href', guide + '#ged-slope-checks');
  await entry.press('Enter');
  await expect(page).toHaveURL(guide + '#ged-slope-checks');
  const drill = page.getByRole('region', { name: 'U.S. GED Math: slope and rate of change' });
  const items = drill.getByRole('group');
  await expect(items).toHaveCount(3);
  const keys = ['−6', '28', 'Studio A by $1'];
  for (const [i, key] of keys.entries()) {
    const group = items.nth(i);
    const submit = group.getByRole('button', { name: 'Check answer' });
    await expect(submit).toBeDisabled();
    await group.getByRole('radio').first().check();
    await submit.press('Enter');
    await expect(group.getByText('Not quite.', {exact:false})).toBeVisible();
    await group.getByRole('radio', { name:key, exact:true }).check();
    await expect(group.getByText('Not quite.', {exact:false})).toHaveCount(0);
    await submit.press('Enter');
    await expect(group.getByText('Correct. ' + key, {exact:true})).toBeVisible();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole('link', { name:'Try 5 GED Math questions' })).toHaveAttribute('href','/en/ged-math?verNbr=202612&count=5');
  await page.reload();
  await expect(drill.getByRole('radio', {checked:true})).toHaveCount(0);
  await expect(drill.getByRole('button', {name:'Check answer', disabled:true})).toHaveCount(3);
});
