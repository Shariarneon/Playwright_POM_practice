export default class LoginObjects {
     constructor(page){
        this.page = page;
        this.buttonSignin = this.page.locator("//button/span[text()='SIGN IN']");
     }
}