import { type Page, type Locator, expect } from '@playwright/test';

export class AppointmentSummaryPage {
    private readonly page : Page

    constructor (page : Page){
        this.page = page
    }

    get appointmentConfirmationHeader(): Locator {
        return this.page.getByRole('heading', { name: 'Appointment Confirmation' });
    }
}