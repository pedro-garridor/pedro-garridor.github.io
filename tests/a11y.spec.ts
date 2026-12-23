import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Add a detail page of each kind once you have real content
const routes = ['/', '/projects', '/experience', '/education', '/publications', '/contact'];

for (const scheme of ['light', 'dark'] as const) {
  for (const route of routes) {
    test(`a11y ${route} (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(route);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
}