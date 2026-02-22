import { test, expect, Page } from '@playwright/test';
import validUsers from '../../test-data/users/valid-users.json';
import appointment from '../../test-data/appointment.json';

test.describe('Assertion', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://katalon-demo-cura.herokuapp.com/');
        await page.getByRole('link', { name: 'Make Appointment' }).click();

        // Login before test anything
        await page.getByLabel('Username').fill(validUsers.username);
        await page.getByLabel('Password').click();
        await page.getByLabel('Password').fill(validUsers.password);
        await page.getByRole('button', { name: 'Login' }).click();
    });

    test("Verify everything in appointment page", async ({ page }) => {
        /* --- Verify that go to appointment page & make appointment page display “Make Appointment” in h2 --- */
        await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
        const appointmentUrl = page.url();
        expect(appointmentUrl).toBe('https://katalon-demo-cura.herokuapp.com/#appointment');
        await expect(page.locator("h2")).toHaveText("Make Appointment");

        /* --- Verify that can select all facility combo boxes --- */
        const facility = page.locator("#combo_facility");
        
        await facility.selectOption(appointment.Facility[1]); // 1. Select Seoul
        await expect(facility).toHaveValue(appointment.Facility[1]);
        
        await facility.selectOption(appointment.Facility[2]); // 2. Select Tokyo
        await expect(facility).toHaveValue(appointment.Facility[2]);
        
        await facility.selectOption(appointment.Facility[0]); // 3. Select Hong Kong
        await expect(facility).toHaveValue(appointment.Facility[0]);

        /* --- Verify that can select apply for hospital readmission checkbox --- */
        const checkbox = page.getByRole('checkbox', { name: 'Apply for hospital readmission' });
        await checkbox.check(); // 1. Check
        await expect(checkbox).toBeChecked();
        
        await checkbox.uncheck(); // 2. Uncheck
        await expect(checkbox).not.toBeChecked();

        /* --- Verify that can select health care program radio button --- */
        const medicareRadio = page.locator("#radio_program_medicare");
        const medicaidRadio = page.locator("#radio_program_medicaid");
        const noneRadio = page.locator("#radio_program_none");

        // 1. Medicaid
        await medicaidRadio.check();
        await expect(medicaidRadio).toBeChecked();
        await expect(medicareRadio).not.toBeChecked();
        await expect(noneRadio).not.toBeChecked();

        // 2. None
        await noneRadio.check();
        await expect(noneRadio).toBeChecked();
        await expect(medicareRadio).not.toBeChecked();
        await expect(medicaidRadio).not.toBeChecked();

        // 3. Medicare
        await medicareRadio.check();
        await expect(medicareRadio).toBeChecked();
        await expect(medicaidRadio).not.toBeChecked();
        await expect(noneRadio).not.toBeChecked();

        /* --- Verify that can input current date on Visit Date --- */
        const today = new Date();
        const date = today.getDate().toString().padStart(2, '0');
        const month = (today.getMonth() + 1).toString().padStart(2, '0');
        const year = today.getFullYear().toString();
        const formattedDate = `${date}/${month}/${year}`;

        await page.getByRole('textbox', { name: 'Visit Date (Required)' }).fill(formattedDate);
        await page.keyboard.press('Enter');
        await expect(page.getByRole('textbox', { name: 'Visit Date (Required)' })).toHaveValue(formattedDate);

        /* --- Verify that can input comment --- */
        await page.getByRole('textbox', { name: 'Comment' }).fill(appointment.Comment);
        await expect(page.getByRole('textbox', { name: 'Comment' })).toHaveValue(appointment.Comment);

        /* --- Verify that book appointment button is displayed and enabled. --- */
        await expect(page.getByRole('button', { name: 'Book Appointment' })).toBeVisible();
        await page.getByRole('button', { name: 'Book Appointment' }).click();
        const summaryUrl = page.url();
        await expect(summaryUrl).toBe('https://katalon-demo-cura.herokuapp.com/appointment.php#summary')
        await expect(page.locator("h2")).toHaveText("Appointment Confirmation");
    });
})