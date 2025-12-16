import  { test } from "@playwright/test";
import RegistrationActions from "../pageObject/registration/regActions";
const fullName = "Shariar Neon";
const email = "neon@yopmail.com";
const password = "password1234";
test.describe("Evershop site registration test journeys",()=>{
   let registration;
    test.beforeEach(({page}) =>{
    registration = new RegistrationActions(page);
   });

   test("Successfully register with valid information", async ({page}) => {
      await page.goto("https://demo.evershop.io/");
      await page.pause();
      await registration.clickOnAccountIcon();
      await registration.clickOnCreateAcctLink();
      await registration.enterFullname(fullName);
      await registration.enterEmail(email);
      await registration.enterPassword(password);
      await registration.clickOnSignupButton();
});
 
   test("Unsuccessfull registration with invalid information", async ({page}) =>{
   await page.goto("https://demo.evershop.io/")
   await page.pause();
    await registration.clickOnAccountIcon();
      await registration.clickOnCreateAcctLink();
      await registration.enterFullname(fullName);
      await registration.enterEmail("email");
      await registration.enterPassword("");
      await registration.clickOnSignupButton();
   })

});