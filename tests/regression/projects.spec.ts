import { test, expect } from '@playwright/test';
import { getProjectLinks, gotoHomepage, gotoWithRetry } from '../support/helpers';
import { selectors } from '../support/selectors';

test.describe('projects regression', () => {
  test('homepage exposes multiple unique project detail links', async ({ page }) => {
    await gotoHomepage(page);

    const projectLinks = getProjectLinks(page);
    await expect(projectLinks.first()).toBeVisible({ timeout: 15000 });

    const hrefs = await projectLinks.evaluateAll((elements) =>
      elements.map((el) => el.getAttribute('href') || '')
    );
    const validHrefs = hrefs.filter((href) => selectors.projectLinkPath.test(href));

    const uniqueHrefs = [...new Set(validHrefs)];
    expect(uniqueHrefs.length).toBeGreaterThan(2);
  });

  test('sample project detail pages open successfully', async ({ page }) => {
    await gotoHomepage(page);

    const projectLinks = getProjectLinks(page);
    await expect(projectLinks.first()).toBeVisible({ timeout: 15000 });

    const hrefs = await projectLinks.evaluateAll((elements) =>
      elements.map((el) => el.getAttribute('href') || '')
    );
    const validHrefs = hrefs.filter((href) => selectors.projectLinkPath.test(href));

    const uniqueHrefs = [...new Set(validHrefs)].slice(0, 3);
    expect(uniqueHrefs.length).toBeGreaterThan(0);

    for (const href of uniqueHrefs) {
      const response = await gotoWithRetry(href, page);
      expect(response).not.toBeNull();
      expect(response!.ok()).toBeTruthy();
      await expect(page).toHaveURL(selectors.projectLinkPath);
      await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 15000 });
    }
  });

  test('project detail page shows essential content blocks', async ({ page }) => {
    await gotoHomepage(page);

    const firstProjectLink = getProjectLinks(page).first();
    await expect(firstProjectLink).toBeVisible({ timeout: 15000 });

    const href = await firstProjectLink.getAttribute('href');
    expect(href).toBeTruthy();

    await gotoWithRetry(href!, page);

    await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 15000 });
    await expect(page.locator('img').first()).toBeVisible();
    await expect(page.locator('body')).toContainText(selectors.essentialProjectContent);
  });
});
