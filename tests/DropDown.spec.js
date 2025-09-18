const{test, expect}=require("@playwright/test")

test('Handle DropDown', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

//multiple ways to select option from the dropdown

//await page.locator("#country").selectOption({label:'India'}); //label 
//await page.locator("#country").selectOption('India');  //visible text
//await page.locator("#country").selectOption({value:'uk'}); //by using value
//await page.locator("#country").selectOption({index: 1});   //by using index
//await page.selectOption("#country", 'India')  //by text



//Assertions

//1. check number of options in a dropdown
//const options = await page.locator('#country option');
//await expect(options).toHaveCount(10);


//2.check no of options in the dropdown
//const options = await page.$$('#country option');
 //console.log("Number of options:", options.length)
//await expect(options.length).toBe(10);

//3. check presence of value in the dropdown
//const content = await page.locator('#country').textContent();
//await expect(content.includes('India')).toBeTruthy();

//4.checking presence of value in the dopdown using looping
/*const options = await page.$$('#country option')
let status = false;

for(const option of options)
{
   // console.log(await option.textContent())
   let value = await option.textContent();
   if(value.includes('France'))
    {
   status = true;
   break;
   }
}
 expect(status).toBeTruthy()*/

//5. select option from dropdown using loop
const options = await page.$$('#country option')
for(const option of options)
{
   let value = await option.textContent();
   if(value.includes('France'))
    {
        const optionvalue =await option.getAttribute('value')
   await page.selectOption("#country", {value: optionvalue});
   break;
   }
}
await page.waitForTimeout(5000);
})