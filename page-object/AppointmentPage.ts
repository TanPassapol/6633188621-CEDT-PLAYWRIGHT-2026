import { type Page, type Locator } from '@playwright/test';
import appointment from '../test-data/appointment.json';

export class AppointmentPage {
    // Private Page Locator
    private readonly page : Page
    private readonly facility : Locator
    private readonly applyCheckbox : Locator
    private readonly medicareRadio : Locator
    private readonly medicaidRadio : Locator
    private readonly noneRadio : Locator
    private readonly visitDate : Locator
    private readonly commentBox : Locator
    private readonly bookAppointmentButton : Locator
    private readonly area : Locator

    constructor (page : Page){
        this.page = page
        this.facility = page.locator("#combo_facility");
        this.applyCheckbox = page.getByRole('checkbox', { name: 'Apply for hospital readmission' });
        this.medicareRadio = page.locator("#radio_program_medicare");
        this.medicaidRadio = page.locator("#radio_program_medicaid");
        this.noneRadio = page.locator("#radio_program_none");
        this.visitDate = page.getByRole('textbox', { name: 'Visit Date (Required)' });
        this.commentBox = page.getByRole('textbox', { name: 'Comment' });
        this.bookAppointmentButton = page.getByRole('button', { name: 'Book Appointment' });
        this.area = page.locator('#appointment');
    }

    // Public Method
    public async selectFacility(facilityNumber : number) {
        await this.facility.selectOption(appointment.Facility[facilityNumber]);
    }

    public async checkApplyForHospitalReadmission() {
        await this.applyCheckbox.check();
    }

    public async uncheckApplyForHospitalReadmission() {
        await this.applyCheckbox.uncheck();
    }

    public async selectMedicareRadio(){
        await this.medicareRadio.check();
    }

    public async selectMedicaidRadio(){
        await this.medicaidRadio.check();
    }

    public async selectNoneRadio(){
        await this.noneRadio.check();
    }

    public async getCurrentDate(){
        const today = new Date();
        const date = today.getDate().toString().padStart(2, '0');
        const month = (today.getMonth() + 1).toString().padStart(2, '0');
        const year = today.getFullYear().toString();
        const formattedDate = `${date}/${month}/${year}`;
        return formattedDate
    }

    public async fillVisitDate(date : string){
        await this.visitDate.fill(date);
        await this.page.keyboard.press('Enter');
    }

    public async fillComment(comment : string){
        await this.commentBox.fill(comment);
    }

    public async clickBookAppointmentButton(){
        await this.bookAppointmentButton.click();
    }
}