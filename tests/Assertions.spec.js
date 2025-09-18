const {test, expect}= require('@playwright/test')

test('AssertionsTest', async({page})=>{
    
    //open app URL
   await page.goto('https://demo.nopcommerce.com/register')

   //expect(page).toHaveURL()    page has URL
  await expect(page).toHaveURL('https://demo.nopcommerce.com/register')


   //expect(page).toHaveTitle()  page has title
   await expect(page).toHaveTitle('nopCommerce demo store. Register')

   //exepct(Locator).toBevisible()   Element is visible
   const LogoElement = await page.locator("img[alt='nopCommerce demo store']")
   await expect(LogoElement).toBeVisible()


   //expect(locator).toBeEnabled() control is enabled
  const searchStoreBox = await page.locator('#small-searchterms')
  await expect(searchStoreBox).toBeEnabled()

  //expect(Locator).toBeChecked()    Radio/checkbox is checked
     const  MaleRadioButton = await page.locator('#gender-male')
     await MaleRadioButton.click()   //select the radio button
     await expect(MaleRadioButton).toBeChecked()


     //checkbox
     const Newslettercheckbox = await page.locator('#Newsletter')
     await expect(Newslettercheckbox).toBeChecked()

   //expect(locator).toHaveAttribute()    element has attribute
   const regButton = await page.locator('#register-button')
     await expect(regButton).toHaveAttribute('type', 'submit')



      //expect(locator).toHaveText()    element Matches text
      await expect(await page.locator('.page-title h1')).toHaveText('Register')  //full text

    //expect(locator).toContainText()    element contains text
     await expect(await page.locator('.page-title h1')).toContainText('Reg')  //partial text



    //expect(locator).toHaveValue(value)    Input has a value
     const emailinput = await page.locator('#Email')
     emailinput.fill('jagadeeshsn9@gmail.com')
     await expect(emailinput).toHaveValue('jagadeeshsn9@gmail.com')


     //expect(locator).toHavecount()   list of elements has given length
       /*const links = page.locator('li a[href]');
      const count = await links.count();
      console.log('Number of links inside list items:', count);  


      const computerSublist = page.locator('li:has-text("Computer") ul li a[href]');
const count = await computerSublist.count();
console.log('Sublist item count under Computer:', count);*/

const count = await page.locator('li:has-text("Computer") ul li a[href]').count();
console.log('Sublist count:', count);

})