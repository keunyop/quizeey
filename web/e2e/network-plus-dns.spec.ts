import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { networkPlusDnsPost as guide, subnetPost } from '../src/lib/blog';

test('the article respects an existing five-question Network+ session and its answers', async ({ page }) => {
  await page.goto('/en/comptia-n10-009?verNbr=202610&count=5');
  await page.getByRole('radio', { name: /192\.0\.2\.64\/26/ }).check();
  await page.getByRole('button', { name: 'Check answer', exact: true }).click();
  await expect(page.locator('.answer-feedback')).toHaveText('Correct.');
  await page.goto(guide.path);
  await page.getByRole('link', { name: 'Open the free Network+ practice set' }).click();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page.locator('.question-grid button')).toHaveCount(5);
  await expect(page.locator('.answer-feedback')).toHaveText('Correct.');
});

test('Network+ guide is discoverable and opens all three worked answers without scripts', async ({ browser, request }) => {
  for (const path of ['/en', '/en/blog', subnetPost.path, '/en/comptia-n10-009']) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    expect(await response.text(), path).toContain(`href="${guide.path}"`);
  }
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:3100' });
  const page = await context.newPage();
  await page.goto('/en/blog');
  await page.getByRole('link', { name: guide.title, exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', guide.description);
  for (const n of [1, 2, 3]) await page.getByText('Check answer ' + n, { exact: true }).press('Enter');
  await expect(page.locator('article details[open] strong')).toHaveText([
    'Check the name lookup first.',
    'Check whether the laptop can obtain a lease.',
    'Check the DNS server list supplied by DHCP.',
  ]);
  await page.getByRole('link', { name: 'Open the free Network+ practice set' }).click();
  await expect(page).toHaveURL('/en/comptia-n10-009?verNbr=202610');
  await expect(page.locator('.question-grid button')).toHaveCount(12);
  await expect(page.locator('.question-prompt')).toContainText('192.0.2.70/26');
  await context.close();
});

test('mobile DNS and DHCP examples lead to the matching graded English questions', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto(guide.path);
  for (const theme of ['light', 'dark']) {
    await page.evaluate(theme => { document.documentElement.dataset.theme = theme; }, theme);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
  }
  for (const item of [
    { link: /Try a Network\+ question/, path: guide.practicePath, prompt: 'can ping a known server IP', choice: /DNS name resolution/, explanation: 'configured resolver' },
    { link: /Practice the link-local/, path: '/en/comptia-n10-009?questId=8000025503&verNbr=202610', prompt: '169.254.20.8', choice: /could not obtain an IPv4 configuration from DHCP/, explanation: 'DHCP reachability' },
  ]) {
    await page.goto(guide.path);
    const question = page.getByRole('link', { name: item.link });
    await expect(question).toHaveAttribute('data-google-vignette', 'false');
    await question.click();
    await expect(page).toHaveURL(item.path);
    await expect(page.locator('.question-prompt')).toContainText(item.prompt);
    await page.getByRole('radio', { name: item.choice }).check();
    await page.getByRole('button', { name: 'Check answer', exact: true }).click();
    await expect(page.locator('.answer-feedback')).toHaveText('Correct.');
    await expect(page.locator('.explanation-region')).toContainText(item.explanation);
  }
});
