
import {Page, Locator} from "@playwright/test";
 
export class LoginPage{

    readonly page:Page;
    readonly userNameInput:Locator;
    readonly passwordInput:Locator;
    readonly loginButton:Locator;
    readonly adminLink:Locator;
    readonly claimLink:Locator;
    readonly invalidCredText:Locator;
    readonly inputBlankUser:Locator;
    readonly inputBlankPass:Locator;

    constructor(page:Page){
        this.page = page;
        this.userNameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.adminLink = page.getByText('Admin');
        this.claimLink = page.getByText('Claim');
        this.invalidCredText = page.locator('.oxd-text.oxd-text--p.oxd-alert-content-text');
        // this.inputBlankUser = page.locator('oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message').first()
        // this.inputBlankPass = page.locator('oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message').nth(1);
        this.inputBlankUser = page.getByText('Required').first();
        this.inputBlankPass = page.getByText('Required').nth(1);
        //this.invalidCredText = page.getByRole('alert');
    }

    async gotoOrangeHRM(url:string){
         await this.page.goto(url);
    }

    async loginOrangeHRM(username:string, password:string){
        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}