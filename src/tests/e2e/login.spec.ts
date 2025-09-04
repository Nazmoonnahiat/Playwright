import { test, expect } from '@playwright/test';

test.describe("Login Page Tests", () => {
    test("Verify user is able to login", async ({page, baseURL}) => {
        await page.goto(baseURL!);

        await expect(page.getByRole('textbox', { name: 'Enter your email address' })).toBeVisible();
        await page.getByRole('textbox', { name: 'Enter your email address' }).click();
        await page.getByRole('textbox', { name: 'Enter your email address' }).fill('share_food@yopmail.com');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill('Pss@1234');
        await page.getByRole('button', { name: 'Sign in ' }).click();
    });
});


 