const{test, expect}=require("@playwright/test")


test("Handle checkboxes",  async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")


    //single Checkbox

    await page.locator("//input[@id='sunday' and @type='checkbox']").check();
    //await page.check("//input[@id='sunday' and @type='checkbox']")

    expect(await page.locator("//input[@id='sunday' and @type='checkbox']")).toBeChecked();
    expect(await page.locator("//input[@id='sunday' and @type='checkbox']").isChecked()).toBeTruthy();

    expect(await page.locator("//input[@id='monday' and @type='checkbox']").isChecked()).toBeFalsy();

  //Multiple checkboxes

  const checkboxesLocators=[" //input[@id='sunday' and @type='checkbox']",
                      "//input[@id='monday' and @type='checkbox']",
                      "//input[@id='saturday' and @type='checkbox']"]

   for(const locator of checkboxesLocators) //select multiple checkboxes
   {
    await page.locator(locator).check();
   }

 await page.waitForTimeout(5000);
 
   
   for(const locator of checkboxesLocators) //unselect checkboxes which are already selected
   {
    if(await page.locator(locator).isChecked())
        {   

         await page.locator(locator).uncheck();
         }
   }

    await page.waitForTimeout(5000);


})