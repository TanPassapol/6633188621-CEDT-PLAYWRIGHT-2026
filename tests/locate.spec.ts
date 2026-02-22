import { test, expect } from '@playwright/test';

test.describe('Locate Elements', async() => {
    test("Get Unique Element", async({ page }) => {
        await page.goto('https://katalon-demo-cura.herokuapp.com/');
        // Locate Elements
        await page.getByRole('link', { name: 'Make Appointment', exact: true }).click()
    });

    test("Locate Element Using Index", async({ page }) => {
        //
    });
})