const{test, expect, chromium}=require('@playwright/test')

test('Handling windows', async({page})=>{

    const browser=await chromium.launch()
    const context= await browser.newContext()
    
    const page1 = await context.newPage()
    const page2 =await context.newPage()

    const allpages =context.pages()
    console.log("No of pages created:", allpages.length)


    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle('OrangeHRM')
    console.log('Title of the page is:',await page1.title())
    await page1.waitForTimeout(5000)


    await page2.goto("https://www.orangehrm.com/")
    await expect(page2).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')
    console.log('Title of the page is:', await page2.title())

   /* await page2.goto("https://www.demoblaze.com/index.html")
    await expect(page2).toHaveTitle('STORE')
    console.log('Title of the page is:', await page2.title())*/
    await page2.waitForTimeout(5000)
})


test.only('Handling multiple pages/windows', async({})=>{

    const browser=await chromium.launch()
    const context= await browser.newContext()

    const page1 = await context.newPage()
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle('OrangeHRM')
    console.log('Title of the page is:',await page1.title())

  
    const pagepromise = context.waitForEvent('page')
    await page1.locator("//a[normalize-space()='OrangeHRM, Inc']").click()
    const newpage =await pagepromise

    await expect(newpage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')
    console.log('Title of the page is:', await newpage.title())


    await page1.waitForTimeout(5000)
    await newpage.waitForTimeout(5000)

    await browser.close()

})