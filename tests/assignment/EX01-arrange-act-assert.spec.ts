import { test, expect } from '@playwright/test';

test.describe('Arrange Act Assert', async() => {
    test.beforeEach("Go to Login Page", async({ page }) => {
        await page.goto('https://katalon-demo-cura.herokuapp.com/');
        await page.locator('#menu-toggle').click();
        await page.getByRole('link', { name: 'Login' }).click();
    });
    
    test("Verify login pass with valid user", async({ page }) => {
        await page.getByLabel('Username').fill('John Doe');
        await page.getByLabel('Password').click();
        await page.getByLabel('Password').fill('ThisIsNotAPassword');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();

        const url = page.url();
        await expect(url).toBe('https://katalon-demo-cura.herokuapp.com/#appointment');
    });
    
    test("Verify login fail with invalid password", async({ page }) => {
        await page.getByLabel('Username').fill('John Doe');
        await page.getByLabel('Password').click();
        await page.getByLabel('Password').fill('Password');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByText('Login failed! Please ensure the username and password are valid.')).toBeVisible();
    });

    test("Verify login fail with invalid username", async({ page }) => {
        await page.getByLabel('Username').fill('Invalid User');
        await page.getByLabel('Password').click();
        await page.getByLabel('Password').fill('ThisIsNotAPassword');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByText('Login failed! Please ensure the username and password are valid.')).toBeVisible();
    });
})