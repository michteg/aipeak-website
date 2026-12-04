import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { templatePages } from './pages';

for (const path of templatePages) {
  test(`${path} has no WCAG 2.2 AA violations`, async ({ page }) => {
    // Audit the page at rest: entrance and scroll-reveal animations would let axe
    // measure text mid-fade as low contrast.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}
