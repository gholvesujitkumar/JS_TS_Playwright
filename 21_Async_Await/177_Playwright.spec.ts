import { test, expect } from '@playwright/test';

test('User await in Playwright test', async ({ page }) => {

    await page.goto('https://playwright.dev');

    await expect(page).toHaveTitle(/Playwright/);
});
