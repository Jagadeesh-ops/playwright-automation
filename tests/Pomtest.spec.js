import{test, expect} from '@playwright/test'
import { Loginpage } from '../Pages/Loginpage'
import { Homepage } from '../Pages/Homepage'
import { cartpage } from '../Pages/Cartpage'

test('test', async({page})=>{

    //Login
    const login= new Loginpage(page)
    await login.gotoLoginpage()
    await login.login('pavanol','test@123')
    await page.waitForTimeout(5000)

    //Home
    const home =new Homepage(page)
    await home.addproductToCart("Nexus 6")
    await page.waitForTimeout(5000)
    await home.gotocart()


    //Cart
    const cart=new cartpage(page)
     await page.waitForTimeout(5000)
   const status= await cart.checkproductincart('Nexus 6')
   expect(await status).toBe(true)
})