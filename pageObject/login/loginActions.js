import LoginObjects from "./loginObjects";

export default class LoginActions {
     constructor(page){
        this.page = page;
        this.locators = new LoginObjects(page);
    }

     async clickOnSigninButton(){
        await this.locators.buttonSignin.click();
    }
}
