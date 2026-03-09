import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
    // Private Page Locator
    private readonly page : Page
    private readonly usernameText : Locator
    private readonly passwordText : Locator
    private readonly loginButton : Locator
    private readonly alertMessage : Locator

    
    constructor (page : Page){
        this.page = page
        this.usernameText = page.locator('#txt-username')
        this.passwordText = page.locator('#txt-password')
        this.loginButton = page.locator('#btn-login')
        this.alertMessage = page.locator('.lead.text-danger')
    }

    // Public Method
    public async inputLoginForm(
        username : string,
        password: string
    ) : Promise<void> {
        await this.usernameText.fill(username);
        await this.passwordText.fill(password);
        await this.loginButton.click();
    }

    get alertText(): Locator {
        return this.alertMessage
    }
}