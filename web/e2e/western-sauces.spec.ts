import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { westernSaucesPost as article } from '../src/lib/blog';

const exam = '/craftsman-cook-western-food';

test('readers can solve both sauce cases and find the Western set without scripts', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 740 } });
  try {
    const page = await context.newPage();
    await page.goto('/blog');
    await page.getByRole('link', { name: article.title }).press('Enter');
    await expect(page).toHaveURL(article.path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(article.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', article.description);
    for (const [toggle, answer] of [
      ['그라탱 풀이 보기', '베샤멜입니다.'],
      ['생선 요리 풀이 보기', '“바탕으로 우유를 썼나요, 밝은색 스톡을 썼나요?”'],
    ]) {
      const result = page.getByText(answer, { exact: true });
      await expect(result).toBeHidden();
      await page.getByText(toggle, { exact: true }).press('Enter');
      await expect(result).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('link', { name: '양식조리기능사 필기 연습하기' }).press('Enter');
    await expect(page).toHaveURL(exam + '?verNbr=202611');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('양식조리기능사');
    await expect(page.locator('.practice-outline a')).toHaveCount(20);
  } finally {
    await context.close();
  }
});

test('mobile readers can grade each sauce question and return to their saved Western practice', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(exam + '?verNbr=202611&count=5');
  await page.getByRole('radio', { name: /살균 처리된 액상 달걀/ }).check();
  const submit = page.getByRole('button', { name: '정답 확인', exact: true });
  await submit.click();
  await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
  const guideLink = page.getByRole('link', { name: article.title });
  await guideLink.click();
  await expect(page).toHaveURL(article.path);
  await expect(page.getByRole('link', { name: /루 만드는 법/ })).toBeInViewport();
  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
  }
  for (const item of [
    { link: /루 만드는 법/, id: '8300262018', choice: /버터 등의 지방과 밀가루/, reason: '지방과 밀가루' },
    { link: /우유로 만든 기본 소스/, id: '8300262019', choice: /베샤멜 소스/, reason: '화이트 루' },
    { link: /벨루테의 바탕 재료/, id: '8300262058', choice: /밝은색 닭고기 스톡/, reason: '블론드 루' },
    { link: /모네를 만드는 재료/, id: '8300262059', choice: /그뤼에르나 파르메산/, reason: '치즈' },
  ]) {
    const link = page.getByRole('link', { name: item.link });
    await expect(link).toHaveAttribute('data-google-vignette', 'false');
    await link.press('Enter');
    await expect(page).toHaveURL(exam + '?questId=' + item.id + '&verNbr=202611');
    await page.getByRole('radio', { name: item.choice }).check();
    await submit.click();
    await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
    await expect(page.locator('.explanation-region')).toContainText(item.reason);
    await guideLink.click();
  }
  await page.getByRole('link', { name: '양식조리기능사 필기 연습하기' }).click();
  await page.getByRole('button', { name: '이어서 풀기', exact: true }).click();
  await expect(page.locator('.practice-outline a')).toHaveCount(5);
  await expect(page.getByRole('progressbar', { name: '학습 진행률' })).toHaveAttribute('aria-valuetext', '5문제 중 1문제 완료');
  await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
});
