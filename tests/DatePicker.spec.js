const{test, expect}= require('@playwright/test')

test('Date picker', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

//await page.fill('#datepicker','09/09/2025')


//datepicker
const year= '2020'
const month= 'March'
const date= '17'

await page.click('#datepicker')
while(true){

 const currentyear= await page.locator('.ui-datepicker-year').textContent()
const currentmonth= await page.locator('.ui-datepicker-month').textContent()    

if(currentyear==year && currentmonth==month)
{
    break
}

//await page.locator('[title="Next"]').click()

await page.locator('[title="Prev"]').click()
}

const dates =await page.locator(".ui-state-default")


//date selection using loop
/*for(const dt of dates)
    {
        if(await dt.textContent()== date)
        {
            await dt.click()
            break;
        }
}*/


// date selection using loop
/*const count = await dates.count(); // get number of matched elements

for (let i = 0; i < count; i++) {
    const dt = dates.nth(i); // get the element at index i
    const text = await dt.textContent();

    if (text.trim() === date) { // compare with desired date
        await dt.click();
        break;
    }
}*/


//date selection without loop
await page.click("#ui-datepicker-div")
await page.click(`//a[@class='ui-state-default'][text()='${date}']`)

await page.waitForTimeout(5000)
})