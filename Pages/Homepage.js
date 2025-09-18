exports.Homepage=class HomePage{

    constructor(page){
        this.page=page
        this.productlist="//div[@id='tbodyid']/div/div/div/h4/a"
        this.addtocartbutn="//a[normalize-space()='Add to cart']"
        this.cart="#cartur"
    }

    async addproductToCart(productname){
        const productlist=await this.page.$$(this.productlist)

        for(const product of productlist)
        {
            if(productname==await product.textContent())
            {
                await product.click()
                break
            }
        }

        await this.page.on('dialog', async dialog=>{
            if(dialog.message().includes('added')){
                    await dialog.accept()
            }
        })
        await this.page.locator(this.addtocartbutn).click()
    }


async gotocart(){
    await this.page.locator(this.cart).click()
}
}