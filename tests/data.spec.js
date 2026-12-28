import{test,expect} from'@playwright/test'

test('Test1',async({page})=>{
await page.goto('https://omayo.blogspot.com/')
await expect(page).toHaveTitle('omayo (QAFox.com)');
await page.waitForTimeout(5000);
})
test('Test2',async({page})=>{
await page.goto('https://www.google.com/')
await expect(page).toHaveTitle('Google');
await page.waitForTimeout(5000);
})
test('Test3',async({page})=>{
await page.goto('https://www.facebook.com/')
await expect(page).toHaveTitle('Facebook – log in or sign up');
await page.waitForTimeout(5000);
})
test('Test4',async({page})=>{
await page.goto('https://practicetestautomation.com/practice-test-login/')
await expect(page).toHaveTitle('Test Login | Practice Test Automation');
await page.waitForTimeout(5000);
})
test('Test5',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
await expect(page).toHaveTitle('Automation Testing Practice');
await page.waitForTimeout(5000);
})
