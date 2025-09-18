const{test, expect}=require('playwright/test')

test("Handle dropdown", async({page})=>
{
     await page.goto('https://testautomationpractice.blogspot.com/')

     //select multiple options from multiselect dropdown
     //await page.selectOption('#colors', ['Blue', 'Red', 'Yellow', 'Green'])
       
 
      //Assertions

      //1.check number options in the dropdown
      //const options =await page.locator('#colors option')
      //await expect(options).toHaveCount(7)


      //2.check the number of options in dropdown using JS array
      //const options = await page.$$('#colors option')
      //console.log('Number of options:' , options.length)
      //await expect(options.length).toBe(7)

      
      //3.presence of the value in the dropdown
        const content= await page.locator('#colors').textContent()
        await expect(content.includes('Blue')).toBeTruthy()

        await expect(content.includes('Silver')).toBeFalsy()






     await page.waitForTimeout(5000);

})