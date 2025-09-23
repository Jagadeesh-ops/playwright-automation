const{test, expect}=require('@playwright/test')

test('Keyboard Actions', async({page})=>{

await page.goto('https://gotranscript.com/text-compare')

//await page.locator('//textarea[@placeholder="Paste one version of the text here."]').fill("Welcome to automation")

await page.type('//textarea[@placeholder="Paste one version of the text here."]','Welcome to automation')

//Ctrl+A
await page.keyboard.press('Control+A')

//ctrl+c
await page.keyboard.press('Control+C')

//Tab
await page.keyboard.down('Tab')
await page.keyboard.up('Tab')

//ctrl+v
await page.keyboard.press('Control+V')


await page.locator('//button[@id="recaptcha"]').click()
/*
const message = await page.locator("//div[@class='text-left']")      //xpath -//div[@class='col']//div[3]

console.log('value:', await message.textContent())
await expect(message).toHaveText('Words 3 Corrections 0 Similarity of text is 100%')

    await page.waitForTimeout(5000)*/
})