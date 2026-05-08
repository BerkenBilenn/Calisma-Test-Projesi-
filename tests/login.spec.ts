import { test, expect } from '@playwright/test';

test('user can login (template)', async ({ page }) => {
  test.fixme(
    true,
    'Update selectors and credentials for your real site before running this test.'
  );

  await page.goto('/login');
  await page.getByLabel('Email').fill(process.env.TEST_EMAIL || '');
  await page.getByLabel('Password').fill(process.env.TEST_PASSWORD || '');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/dashboard|home/i);
});
