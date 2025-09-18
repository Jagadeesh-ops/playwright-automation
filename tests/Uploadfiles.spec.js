//Reference : https://playwright.dev/docs/input#upload-files


const{test, expect}=require('@playwright/test')

test('Multiple file', async({page})=>{


await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')

await page.locator('#filesToUpload').setInputFiles([
  'tests/Uploadfiles/Doc1.pdf',
  'tests/Uploadfiles/Doc2.pdf'
]);
    await page.waitForTimeout(5000)

    expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('Doc1.pdf')
    expect(await page.locator('#fileList li:nth-child(2)')).toHaveText('Doc2.pdf')

    await page.waitForTimeout(5000)

  
    // Removing uploaded files
await page.locator('#filesToUpload').setInputFiles([]);


    expect (await page.locator('//li[normalize-space()="No Files Selected"]')).toHaveText('No Files Selected')

    await page.waitForTimeout(3000)
})






test.only('Single file', async({page})=>{
    
await page.goto('https://practice.expandtesting.com/upload')

await page.locator('.form-control').setInputFiles(['tests/Uploadfiles/Doc1.pdf'])

await page.click('#fileSubmit')

  const uploadedFileName = await page.locator('#uploaded-files').textContent();
  console.log('Uploaded file name:', uploadedFileName);

expect(await page.locator('//h1[normalize-space()="File Uploaded!"]')).toHaveText('File Uploaded!')


    await page.waitForTimeout(5000)

})