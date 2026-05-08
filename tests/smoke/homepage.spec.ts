import { test, expect } from '@playwright/test';
import {
  expectFeaturedProjectsVisible,
  getProjectLinks,
  gotoHomepage,
} from '../support/helpers';
import { selectors } from '../support/selectors';

test('nexita homepage opens with featured projects section', async ({ page }) => {
  await gotoHomepage(page);
  await expect(page).toHaveURL(/nexita\.com\/(tr|en)/);
  await expect(page).toHaveTitle(/.+/);
  await expectFeaturedProjectsVisible(page);
});

test('homepage shows project call-to-actions', async ({ page }) => {
  await gotoHomepage(page);
  const projectButtons = page.getByRole('link', { name: selectors.projectCtaLink });
  await expect(projectButtons.first()).toBeVisible({ timeout: 15000 });
  expect(await projectButtons.count()).toBeGreaterThan(2);
});

test('project cards expose valid detail URLs', async ({ page }) => {
  await gotoHomepage(page);
  const projectLinks = getProjectLinks(page);
  const firstProjectLink = projectLinks.first();

  await expect(firstProjectLink).toBeVisible({ timeout: 15000 });
  expect(await projectLinks.count()).toBeGreaterThan(2);
  await expect(firstProjectLink).toHaveAttribute('href', selectors.projectLinkPath);
});

test('footer and legal section are visible', async ({ page }) => {
  await gotoHomepage(page);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

  await expect(page.getByText(selectors.legalSectionText)).toBeVisible();
  await expect(page.getByText(selectors.footerCopyrightText)).toBeVisible();
});

test('homepage has no critical page errors', async ({ page }) => {
  const criticalErrors: string[] = [];

  page.on('pageerror', (error) => {
    criticalErrors.push(error.message);
  });

  await gotoHomepage(page);
  await expectFeaturedProjectsVisible(page);
  expect(criticalErrors).toEqual([]);
});
