import { type Page, type Locator } from '@playwright/test';

export class IndexPage {
    // Private Page Locator
    private readonly page : Page
    private readonly makeAppointmentLink: Locator
    
    constructor (page : Page){
        this.page = page
        this.makeAppointmentLink = page.getByRole('link',{
            name: 'Make Appointment'
        })
    }

    // Public Method
    async clickMakeAppointment(): Promise<void>{
        await this.makeAppointmentLink.click();
    }
}