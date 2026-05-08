import { type Page, expect } from '@playwright/test';
import { selectors } from './selectors';

export async function gotoHomepage(page: Page) {
  const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
  expect(response).not.toBeNull();
  expect(response!.ok()).toBeTruthy();
}

export async function gotoWithRetry(url: string, page: Page) {
  try {
    return await page.goto(url, { waitUntil: 'domcontentloaded' });
  } catch {
    // Firefox can intermittently throw NS_BINDING_ABORTED during rapid route changes.
    return await page.goto(url, { waitUntil: 'domcontentloaded' });
  }
}

export function getProjectLinks(page: Page) {
  return page.locator('a[href*="/projects/"]');
}

export async function expectFeaturedProjectsVisible(page: Page) {
  await expect(page.getByText(selectors.featuredProjectsText)).toBeVisible();
}
