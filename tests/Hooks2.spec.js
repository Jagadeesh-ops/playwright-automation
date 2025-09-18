const{test, expect}=require('@playwright/test')

let page;

test.beforeEach(async ({browser})=>{
    page = await browser.newPage()
    await page.goto('https://www.demoblaze.com/index.html')

//Login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.locator('//button[normalize-space()="Log in"]').click()
})

test.afterEach(async ()=>{
//Logout
await page.locator('#logout2').click()

await page.waitForTimeout(5000)    
})


test('Home page test', async({})=>{
//Homepage
const products =await page.$$('.hrefch')
expect(products.length).toBe(9)
})

test('Add product to the cart', async()=>{
//Add product to the cart
await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click()
await page.locator('//a[normalize-space()="Add to cart"]').click() 


page.on('dialog', async dialog=>{
    expect(dialog.message()).toContain('Product added.')
    await dialog.accept()
})
})