const {test, expect, chromium}=require('@playwright/test')

//only
/*test.only('test1', async({page})=>{

console.log('this is the test1')
})


//Skip
test.skip('test2', async({page})=>{

console.log('this is the test2')
})


//skip based on the condition
test.skip('test3', async({page, browserName})=>{

console.log('this is the test3')
if(browserName==='chromium')
{
    test.skip()
}
}) 

//Fixme   for unknown issue it can be used
test('test4', async({page, browserName})=>{
test.fixme()
console.log('this is test4....')
})




//Fail  
test('test5', async({page, browserName})=>{
    test.fail() //expected
console.log('this is test5....')
expect(1).toBe(1) //actual  if both expected and actual is failed then test  passes
}) 


//Fail  based on condition
test('test6', async({page, browserName})=>{
console.log('this is test6....')
if(browserName==='firefox')
{
    test.fail()  //expected
}
})
*/

//Slow()
test('test7', async({page, browserName})=>{
   // test.slow()  //triple the timeout based on the config file timeout
   test.setTimeout(5000)  //to increase the timeout
console.log('this is test7....')
await page.goto('https://www.demoblaze.com/index.html')
})










