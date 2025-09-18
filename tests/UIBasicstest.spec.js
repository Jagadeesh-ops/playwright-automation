const {test, expect} = require('@playwright/test');


test('Browser context Playwright test',async ({browser,})=>
{
//Chrome - plugins/ cookies


   const context = await browser.newContext(); 
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title());

   const userName = page.locator('#username');
   const signIn = page.locator("#signInBtn");


   //css  fill
  //await page.locator('#username').fill("rahulshetty");
  await userName.type("rahulshetty");
  await page.locator("[type='password']").fill("learning");
  await signIn.click();

  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText('Incorrect');
  //type - fill
  await userName.fill("");
  await userName.fill("rahulshettyacademy");
    await signIn.click();



});


test('page Playwright test',async ({page})=>
{

  await page.goto("https://google.com");
  //get title - assertion
console.log(await page.title());
await expect(page).toHaveTitle("Google");
// 


});