const {test,expect}=require('@playwright/test');
//const LoginPage=require('C:/Users/pavan/OneDrive/Documents/PlayWrightTest/pages/loginpage.js');
const testData=require('C:/Users/pavan/OneDrive/Documents/PlayWrightTest/utilites/testdata.js');



test('login test using pom',async({page})=>{

    const     loginpage =new  LoginPage(page);

    await loginpage.goto();
    await page.waitForTimeout(5000);
    await loginpage.login(testData.username,testData.password);
    await page.waitForTimeout(5000);
    await expect(page).toHaveTitle('Swag Labs');


})