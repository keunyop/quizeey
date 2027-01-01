import { expect, test } from '@playwright/test';

for (const [width, height, path, hint] of [
  [1366, 768, '/craftsman-cook-western-food?verNbr=202611', '정답 확인'],
  [1280, 640, '/en/ireland-spsv-industry-knowledge', 'Check answer'],
  [320, 568, '/craftsman-cook-korean-food?verNbr=202611', '정답 확인'],
] as const) {
  test(`first choice stays editable and check action is in reach at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const action = page.locator('.practice-primary');
    await expect(action).toHaveAccessibleName(hint);
    await expect(action).toBeDisabled();
    await expect(page.locator('legend')).toContainText(hint);
    const first = page.locator('.choice').first();
    await first.click();
    await expect(action).toBeEnabled();
    await expect(action).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.answer-feedback')).toHaveCount(0);
    if (width === 1366) {
      expect(await page.evaluate(() => scrollY)).toBe(0);
      expect(await page.evaluate(() => document.querySelector('.choice:last-child')!.getBoundingClientRect().bottom
        <= document.querySelector('.practice-controls')!.getBoundingClientRect().top)).toBe(true);
    }
    await page.keyboard.press('4');
    await expect(page.locator('.choice input').nth(3)).toBeChecked();
    await expect(page.locator('.choice input:checked')).toHaveCount(1);
    expect(await page.evaluate(() => {
      const selected = document.querySelector('.choice:has(input:checked)')!.getBoundingClientRect();
      return selected.top >= 0 && selected.bottom <= document.querySelector('.practice-controls')!.getBoundingClientRect().top
        && document.documentElement.scrollWidth <= innerWidth;
    })).toBe(true);
    await expect(action).toBeInViewport({ ratio: 1 });
    await action.click();
    await expect(page.locator('.answer-feedback')).toBeInViewport();
    await expect(page.locator('.question-card fieldset')).toHaveJSProperty('disabled', true);
    await expect(page.locator('.choice input:enabled')).toHaveCount(0);
    await expect(page.locator('legend')).not.toContainText(hint);
    await action.click();
    await expect(page.locator('.question-counter')).toContainText('2 /');
    await expect(action).toBeDisabled();
    await expect(page.locator('legend')).not.toContainText(hint);
  });
}

test('multiple choices and skip still require a separate deliberate submission', async ({ page }) => {
  await page.goto('/sqlp-developer?verNbr=1');
  await page.locator('.skip-button').click();
  await expect(page.locator('legend')).toContainText('복수 선택 후');
  await page.keyboard.press('1');
  await page.keyboard.press('1');
  await expect(page.locator('.practice-primary')).toBeDisabled();
  await page.keyboard.press('1');
  await page.keyboard.press('2');
  await expect(page.locator('.choice input:checked')).toHaveCount(2);
  await expect(page.locator('.answer-feedback')).toHaveCount(0);
  await page.keyboard.press('Enter');
  await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
});
