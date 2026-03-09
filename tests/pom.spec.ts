import { test, expect } from '@playwright/test'
import { IndexPage } from '../page-object/IndexPage'
import { LoginPage } from '../page-object/LoginPage'

test('Login failed with invalid username', async ({ page }) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    const indexPage = new IndexPage(page);
    await indexPage.clickMakeAppointment();

    const loginPage = new LoginPage(page);
    await loginPage.inputLoginForm('John Wick', 'ThisIsNotAPassword');

    await expect(await loginPage.alertText).toHaveText('Login failed! Please ensure the username and password are valid.');
})