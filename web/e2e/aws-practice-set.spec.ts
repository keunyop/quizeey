import { expect, test } from '@playwright/test';

test('AWS practice keeps the selected month, set size and session size consistent', async ({ page }) => {
  const path = '/en/aws-certified-cloud-practitioner';
  for (const set of [
    { version: '202611', month: '2026-11', total: 20, count: 20 },
    { version: '202611', month: '2026-11', total: 20, count: 10 },
    { version: '202610', month: '2026-10', total: 50, count: 50 },
  ]) {
    const response = await page.goto(`${path}?verNbr=${set.version}&count=${set.count}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByLabel('Exam set')).toHaveValue(set.version);
    await expect(page.getByRole('progressbar')).toHaveAttribute('max', String(set.count));
    const metaDescription = set.version === '202610'
      ? /50 English practice questions.*2026-10 set/
      : /2026-11: 20 practice questions/;
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', metaDescription);
    await page.getByRole('button', { name: 'Exam info', exact: true }).click();
    await expect(page.locator('.exam-info-description')).toContainText(`The ${set.month} set contains ${set.total} original English practice questions`);
  }
});
