const{test, expect}=require('@playwright/test')

test('Bootstrap Dropdown', async({page})=>{

    await page.goto("https://testautomationcentral.com/demo/multi_select_dropdown.html")
     
    await page.locator("//button[@id='dropdown-toggle']").click()

     //1
     //const options = await page.locator("ul>li label input")
     //await expect(options).toHaveCount(6)

     
     //2
     //const options = await page.$$('ul>li label input')
     //await expect(options.length).toBe(6)


     //3 multiple option from the dropdown
     //const options = await page.$$('ul>li label input')
     /* const options = await page.$$('ul>li label')
      for(let option of options)
      {
        const value = await option.textContent()
        //console.log('value is:', value)
         if(value.includes('Apple') || value.includes('Fig'))
         {
            await page.waitForTimeout(3000)
            await option.click()
         }
      }   */

      //deselect

       const options = await page.$$('ul>li label')
      for(let option of options)
      {
        const value = await option.textContent()
        //console.log('value is:', value)
         if(value.includes('Banana') || value.includes('Fig'))
         {
            await page.waitForTimeout(3000)
            await option.click()
         }
      }

      

await page.waitForTimeout(5000)

})