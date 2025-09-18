import{test, expect} from '@playwright/test'


test('page screenshot', async({page})=>{
await page.goto('https://www.demoblaze.com/index.html')
await page.screenshot({path:'tests/screenshots/'+Date.now()+'HomePage.png'})
})



test('Full page screenshot', async({page})=>{

await page.goto('https://www.demoblaze.com/index.html')
await page.screenshot({path:'tests/screenshots/'+Date.now()+'FullPage.png',fullPage:true})
})



test.only('Element screenshot', async({page})=>{

await page.goto('https://www.demoblaze.com/index.html')    
await page.locator("//body/div[@id='contcont']/div[@class='row']/div[@class='col-lg-9']/div[@id='tbodyid']/div[1]").screenshot({path:'tests/screenshots/'+Date.now()+'Samsunggalaxy.png',fullPage:true})

})




