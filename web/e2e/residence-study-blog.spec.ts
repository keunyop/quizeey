import { expect, test } from '@playwright/test';
import { residenceGuides } from '../src/lib/blog';

for (const locale of ['en', 'ko'] as const) {
  const en = locale === 'en';
  const prefix = en ? '/en' : '';
  const guide = residenceGuides[locale];
  const other = residenceGuides[en ? 'ko' : 'en'];
  test(`${locale} blog readers can compare immigration paths and switch language`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(prefix + '/blog');
    await page.getByRole('link', { name: guide.title, exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', guide.description);
    await page.locator('article summary').click();
    await expect(page.locator('article details[open]')).toContainText(en ? 'Keep the original Thursday room' : '원래 안내받은 목요일 방');
    for (const slug of ['canada-express-entry-reading', 'us-green-card-process', 'us-naturalization-civics-2025', 'life-in-the-uk-practice', 'australian-citizenship-values']) {
      await expect(page.locator(`article a[href="${prefix}/immigration-practice/${slug}"]`)).toHaveAttribute('data-google-vignette', 'false');
    }
    await page.locator(`article a[hreflang="${other.locale}"]`).click();
    await expect(page).toHaveURL(other.path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(other.title);
  });
}
