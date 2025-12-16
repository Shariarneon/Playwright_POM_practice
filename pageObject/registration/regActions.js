import  RegistrationObjects  from "./regObjects";

export default class RegistrationActions{
    constructor(page){
        this.page = page;
        this.locators = new RegistrationObjects(page);
    }

    async clickOnAccountIcon(){
        await this.locators.accountIcon.click();
    }

    async clickOnCreateAcctLink(){
        await this.locators.regstrationLink.click();
    }

    async enterFullname(fullname){
        await this.locators.fullnameInput.fill(fullname);
    }

    async enterEmail(email){
        await this.locators.emailInput.fill(email);
    }

    async enterPassword(password){
        await this.locators.passwordInput.fill(password);
    }

    async clickOnSignupButton(){
        await this.locators.buttonSignup.click();
    }
}