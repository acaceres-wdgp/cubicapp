import { expect, test } from '@playwright/test';

test('home page loads', async ({ page }) => {
    const response = await page.goto('/');

    expect(response?.ok()).toBeTruthy();
});

test('login page shows the email field', async ({ page }) => {
    await page.goto('/login');

    await expect(page.locator('input[name="email"]')).toBeVisible();
});
