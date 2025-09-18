const{test, expect}=require('@playwright/test')

test('Drag and Drop', async({page})=>{

//await page.goto('https://www.globalsqa.com/demo-site/draganddrop/#Photo%20Manager')
await page.goto('https://testautomationcentral.com/demo/drag_and_drop.html')



//await page.goto('https://artoftesting.com/samplesiteforselenium')
/*const image = await page.locator('#myImage')
//const trash =await page.locator('#targetDiv')
await page.mouse.down()
await page.waitForTimeout(3000)
await trash.hover()
await page.mouse.up()
await image.hover()
*/



const dragme=await page.locator('#draggable')
const draghere=await page.locator('#droppable')

/*approach 1
await dragme.hover()
await page.mouse.down()

await draghere.hover()
await page.mouse.up()


const message = await page.locator('#drop-message');
const value = await message.textContent();
console.log('Value:', value);

await expect(message).toHaveText('Dropped successfully!');*/

//Approach 2
await  dragme.dragTo(draghere)

const message = await page.locator('#drop-message');
console.log('Value:', await message.textContent());
await expect(message).toHaveText('Dropped successfully!');



    await page.waitForTimeout(5000)
})