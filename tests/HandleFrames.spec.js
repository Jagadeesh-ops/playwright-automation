const{test, expect}= require('@playwright/test')

test('Handle frames', async({page})=>{

await page.goto('https://ui.vision/demo/webtest/frames/')

//total frames
const allframe = await page.frames()
console.log('number of frames:', allframe.length)


//approach using name or url of the page

//const var = await page.frame('name')
//const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
//await frame1.fill('[name="mytext1"]', 'Hello')


//approach using frame locator
const inputbox = await page.frameLocator("frame[src='frame_1.html']").locator('[name="mytext1"]')
inputbox.fill("Hello")


await page.waitForTimeout(5000)

})