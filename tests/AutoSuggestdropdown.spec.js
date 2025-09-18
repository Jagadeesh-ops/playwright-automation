const {test, expect}= require('@playwright/test')

/*test('Autosuggest dropdown', async({page})=>
{
await page.goto('https://www.google.com/?zx=1756924340474&no_sw_cr=1')

await page.locator("textarea[name='q']").fill('playwright')
await page.waitForSelector("//li[@role='presentation']")

await page.keyboard.press("ArrowDown")

await page.keyboard.press("ArrowDown")
await page.keyboard.press("Enter")

await page.waitForTimeout(6000)

})*/


test('Autosuggest dropdown', async({page})=>
{
await page.goto('https://www.google.com/?zx=1756924340474&no_sw_cr=1')

await page.locator("textarea[name='q']").fill('mukesh otwani')
await page.waitForSelector("//li[@role='presentation']")

const elements = await page.$$("//li[@role='presentation']")

for(let i=0; i<elements.length; i++){
      const text=await elements[i].textContent()

      if(text.includes('youtube'))
{

    await elements[i].click()
    break;
}
}

await page.waitForTimeout(6000)

})