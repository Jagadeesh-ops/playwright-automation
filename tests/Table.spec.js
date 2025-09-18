const{test, expect}= require('@playwright/test')

test("Handeling table", async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    const table = await page.locator("#productTable")


    //1. total number of rows and columns

    const columns = await table.locator('thead tr th')
    console.log('Number of columns', await columns.count())
    expect(await columns.count()).toBe(4)
    const rows =await table.locator('tbody tr')
    console.log('Number of rows', await rows.count())
    expect(await rows.count()).toBe(5)

    //2. select checkbox forr product 4
    /*const matchedrow= rows.filter({
        has:page.locator('td'),
        hasText:'Smartwatch'
    })

  await matchedrow.locator('input').check()  
*/


//3. select multiple product by reusable function
//await selectprod(rows, page, 'Laptop')
//await selectprod(rows, page, 'Smartwatch')
//await selectprod(rows, page, 'Wireless Earbuds')


//4. print all product details using loop

/*for(let i=0; i< await rows.count(); i++)
{
    const row = rows.nth(i)
    const tds= row.locator('td')
    for( let j=0; j<await tds.count()-1; j++)
    {
        console.log(await tds.nth(j).textContent())
    }

}
*/

//5 read data from all pages in the table
const pages = await page.locator('.pagination li a')
console.log('Number of pages in the table:', await pages.count())

for(let p=0; p<await pages.count(); p++){

    if(p>0){
        await pages.nth(p).click()
            }

            for(let i=0; i< await rows.count(); i++)
{
    const row = rows.nth(i)
    const tds= row.locator('td')
    for( let j=0; j<await tds.count()-1; j++)
    {
        console.log(await tds.nth(j).textContent())
    }
}

await page.waitForTimeout(3000)
}
await page.waitForTimeout(3000)
})
async function selectprod(rows, page, name)
{
const matchedrow= rows.filter({
        has:page.locator('td'),
        hasText: name
    })
await matchedrow.locator('input').check()  

}