exports.Loginpage=
 class Loginpage{

constructor(page){
    
    this.page=page
    this.loginlink='#login2'
    this.Usernameinput='#loginusername'
    this.Passwordinput='#loginpassword'
    this.loginbutton="//button[normalize-space()='Log in']"
}

async gotoLoginpage(){
    await this.page.goto('https://www.demoblaze.com/index.html')
    }

async login(userName, password){

    await this.page.locator(this.loginlink).click()
    await this.page.locator(this.Usernameinput).fill(userName)
    await this.page.locator(this.Passwordinput).fill(password)
    await this.page.locator(this.loginbutton).click()
}
 }