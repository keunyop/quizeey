import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { koreanEggsPost as article } from '../src/lib/blog';

const exam = '/craftsman-cook-korean-food';
const continueLabel = '한식조리기능사 11월 연습 열기';

test('Korean egg cases work by keyboard without scripts on a narrow screen', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  try {
    const page = await context.newPage();
    await page.goto('/blog');
    await page.getByRole('link', { name: article.title }).press('Enter');
    await expect(page).toHaveURL(article.path);
    await expect(page.locator('h1')).toHaveText(article.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', article.description);
    for (const [summary, answer] of [
      ['달걀찜 풀이 보기', '열응고성입니다.'],
      ['두 그릇 풀이 보기', '가에는 기름방울, 나에는 공기방울이 퍼져 있습니다.'],
    ]) {
      const result = page.getByText(answer, { exact: true });
      await expect(result).toBeHidden();
      await page.getByText(summary, { exact: true }).press('Enter');
      await expect(result).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('link', { name: continueLabel }).press('Enter');
    await expect(page).toHaveURL(exam + '?verNbr=202611');
    await expect(page.locator('h1')).toHaveText('한식조리기능사');
    await expect(page.getByRole('link', { name: '2026-11 연습문제 80개', exact: true })).toBeVisible();
  } finally {
    await context.close();
  }
});

test('mobile learners grade three egg questions without overwriting their Korean cooking progress', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(exam + '?verNbr=202611&count=5');
  const submit = page.getByRole('button', { name: '정답 확인', exact: true });
  await page.getByRole('radio', { name: /75%/ }).check();
  await submit.click();
  await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
  const guide = page.getByRole('link', { name: article.title });
  await guide.click();
  await expect(page).toHaveURL(article.path);
  await expect(page.getByRole('link', { name: /먼저 달걀찜/ })).toBeInViewport();
  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
    expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  }
  for (const item of [
    { link: /먼저 달걀찜/, id: '8300014008', choice: /단백질이 과도하게 응고/, reason: '수분 분리' },
    { link: /소스에 넣는 노른자/, id: '8300014009', choice: /유화를 돕는다/, reason: '인지질' },
    { link: /흰자 거품이 잘/, id: '8300014010', choice: /안정적인 거품 형성이 방해/, reason: '공기 방울' },
  ]) {
    const link = page.getByRole('link', { name: item.link });
    await expect(link).toHaveAttribute('data-google-vignette', 'false');
    await link.press('Enter');
    await expect(page).toHaveURL(exam + '?questId=' + item.id + '&verNbr=202611');
    await expect(page.locator('h1')).toHaveText('한식조리기능사');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await page.getByRole('radio', { name: item.choice }).check();
    await submit.click();
    await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
    await expect(page.locator('.explanation-region')).toContainText(item.reason);
    await guide.click();
  }
  await page.getByRole('link', { name: continueLabel }).click();
  await page.getByRole('button', { name: '이어서 풀기', exact: true }).click();
  await expect(page.getByRole('progressbar', { name: '학습 진행률' })).toHaveAttribute('aria-valuetext', '5문제 중 1문제 완료');
  await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
});
