import { expect, test } from '@playwright/test';

test('homepage, project routes, and resume load', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Yash Malhotra' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Download Resume/ })).toHaveAttribute(
    'href',
    '/resume.pdf',
  );
  for (const route of [
    '/projects/distributed-spectral-operators/',
    '/projects/prooflayer/',
    '/projects/multi-tenant-ai-workflows/',
  ]) {
    await page.goto(route);
    await expect(page.locator('main h1')).toBeVisible();
  }
});
test('mobile menu works and layout has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBeTruthy();
});
test('tablet and desktop layouts have no horizontal overflow', async ({ page }) => {
  for (const width of [768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBeTruthy();
  }
});
test('unconfigured social links are absent', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href*="github.com"], a[href*="linkedin.com"]')).toHaveCount(0);
});
