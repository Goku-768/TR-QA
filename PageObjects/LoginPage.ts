import { Locator, Page } from "@playwright/test";


export class LoginPage {
     

    page : Page
    clientID : Locator
    userName : Locator
    password : Locator
    loginbutton : Locator
    dropDown : Locator
    logoutButton : Locator



constructor(page:Page)
{
    this.page = page;
    this.clientID =  page.locator('input#ClientText')
    this.userName = page.locator('[name=NameText]')
    this.password = page.locator('#PasswordText')
    this.loginbutton = page.locator('#LogonBtn')
    this.dropDown = page.locator('#TCBList option')
    this.logoutButton = page.locator('#LogoutBtn')

}

 async loginFunction(clientID:string,userName:string,password:string)
{
await this.clientID.fill(clientID)
await this.userName.fill(userName)
await this.password.fill(password)
await this.loginbutton.click()
}


async goTo()
{
    await this.page.goto('https://tztrdev.transactzar.com/')
}
 
}

module.exports = {LoginPage}