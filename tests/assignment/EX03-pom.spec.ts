import { test, expect } from '@playwright/test'
import { IndexPage } from '../../page-object/IndexPage'
import { LoginPage } from '../../page-object/LoginPage'
import { AppointmentPage } from '../../page-object/AppointmentPage'
import { AppointmentSummaryPage } from '../../page-object/AppointmentSummaryPage'

test('Login successfully using POM', async ({ page }) => {
    const url = process.env.URL || "";
    await page.goto(url);
    const indexPage = new IndexPage(page);
    await indexPage.clickMakeAppointment();

    const loginPage = new LoginPage(page);
    await loginPage.inputLoginForm('John Doe', 'ThisIsNotAPassword');

    const appointmentPage = new AppointmentPage(page);
    await appointmentPage.selectFacility(1);
    await appointmentPage.checkApplyForHospitalReadmission();
    await appointmentPage.selectMedicareRadio();
    const date = await appointmentPage.getCurrentDate();
    await appointmentPage.fillComment("Comment");
    await appointmentPage.fillVisitDate(date);
    await appointmentPage.clickBookAppointmentButton();

    const appointmentSummaryPage = new AppointmentSummaryPage(page);
    const currentUrl = page.url();
    await expect(currentUrl).toBe('https://katalon-demo-cura.herokuapp.com/appointment.php#summary');
    await expect(appointmentSummaryPage.appointmentConfirmationHeader).toBeVisible();
})