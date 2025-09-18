const{test, expect}= require('@playwright/test')

/* test('Alerts with ok', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling the alert handeling  //dialog window handler
    page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box')

        await dialog.accept()
    })

    await page.click("//button[@id='alertBtn']")

await page.waitForTimeout(5000)

}) 

test('Confirmation dialog-alert with ok and cancel', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling the dialog window handler
    page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!')

        await dialog.accept()      // close by using ok button

        //await dialog.dismiss()   //close by using cancel
    })

    await page.click("//button[@id='confirmBtn']")

    await expect(page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')


await page.waitForTimeout(5000)

}) */




test('Prompt dialog-alert with ok and cancel', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling the prompt window handler
    page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain('Harry Potter')


        await dialog.accept('sowjanya')      // close by using ok button

        //await dialog.dismiss()   //close by using cancel
    })

    await page.click("//button[@id='promptBtn']")

    await expect(page.locator("//p[@id='demo']")).toHaveText('Hello sowjanya! How are you today?')


await page.waitForTimeout(5000)

})
