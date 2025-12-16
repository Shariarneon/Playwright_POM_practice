import {test } from "@playwright/test";
import LoginActions from "../pageObject/login/loginActions";
import RegistrationActions from "../pageObject/registration/regActions";
const email = "neon@yopmail.com";
const password = "password1234";
test.describe("Evershop site login test journeys",()=>{
   let login, registration;
    test.beforeEach(({page}) =>{
    login = new LoginActions(page);
    registration = new RegistrationActions(page);;
   });

   test("Successfully login with valid information", async ({page}) => {
      await page.goto("https://demo.evershop.io/");
      await registration.clickOnAccountIcon();
      await registration.enterEmail(email);
      await registration.enterPassword(password);
      await login.clickOnSigninButton();
});
 
  

});