export default class RegistrationObjects {
     constructor(page){
        this.page = page;
        this.accountIcon = this.page.locator("//a[contains(@href,'account')]");
        this.regstrationLink = this.page.locator("//a[contains(@href,'register')]"); 
        this.fullnameInput = this.page.locator("//input[@name='full_name']");
        this.emailInput = this.page.locator("//input[@name='email']");
        this.passwordInput = this.page.locator("//input[@name='password']");
        this.buttonSignup = this.page.locator("//button/span[text()='SIGN UP']");
     }
}