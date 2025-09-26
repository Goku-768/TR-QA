import { Page, test, expect, errors } from '@playwright/test';
import { softExpect, assertAll } from '../softExpectHelper'
import {POManager} from '../PageObjects/POManager'
const dataSet:{ clientID: string; userName: string; password: string }= JSON.parse(JSON.stringify(require('../utils/testData.json')));


test.describe.configure({mode:'parallel'})

 test('@first First',async ({browser})=>
 { 
   const errors: Error[]= [];
   const context = await browser.newContext();
   const page : Page = await context.newPage();
   await page.goto('https://tztrdev.transactzar.com/')
   console.log(await page.title());
   await softExpect(()=>  expect(page).toHaveTitle('TZ - Logon'),errors,page,'The message is incorrect',testInfo);
//await softExpect(()=> expect(1+1).toBe(5),errors,'The message is incorrect');
   await page.goto('https://www.google.com')
   assertAll(errors);

 });

 test('Dropdown Options',async ({page})=>
 {
   const poManager = new POManager(page)
   const loginPage = poManager.getLoginPage();
   const homePage = poManager.getHomePage();
   
   //const Message = page.locator('#ResultLabel').textContent()
   const errors: Error[] = [];
   await loginPage.goTo(); 
   await loginPage.loginFunction(dataSet.clientID, dataSet.userName, dataSet.password);
   await homePage.logoutButton.waitFor({ state: 'visible' });
   const TCBList = await homePage.dropDown.allTextContents();
   console.log(TCBList);

   await softExpect(()=>  expect(TCBList).toEqual([
      'EMIR Records                       ',
      'EMIR Refit Records                 ',
      'EMIR Refit UK Records              ',
      'MiFIR Records                      ',
      'MiFIR Reconciliation               ',
      'Regulation Splitting TCB           '
    ]),errors,page,'The dropdown does not have all the options',this);

    await homePage.logoutButton.click()
  
   
   assertAll(errors);
   
  

});