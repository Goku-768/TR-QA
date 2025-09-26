const assert = require('assert')
const { Given,When, Then } = require('@cucumber/cucumber')
const {POManager} = require('../../PageObjects/POManager.js')
const {test, expect, errors} = require('@playwright/test');
const {playwright} = require('@playwright/test')
const { chromium } = require('playwright'); 
const { softExpect, assertAll } = require('../../softExpectHelper.js')
//const dataSet:{ clientID: string; userName: string; password: string }= JSON.parse(JSON.stringify(require('../utils/testData.json')));
const dataSet= JSON.parse(JSON.stringify(require('../../../utils/testData.json')));



 Given('User is able to Login',{ timeout: 10 * 1000 }, async function () {
        
        const loginPage = this.poManager.getLoginPage();
        await loginPage.goTo(); 
        await loginPage.loginFunction(dataSet.clientID, dataSet.userName, dataSet.password);
         });


 When('HomePage is displayed',{ timeout: 10 * 1000 }, async function () {
        const homePage = this.poManager.getLoginPage();
        await homePage.logoutButton.waitFor({ state: 'visible' });
        await homePage.dropDownBtn.click();
       
    
         });
         
         
Then('Regime Dropdown Options must be as expected',{ timeout: 10 * 1000 }, async function () {
        
        const TCBList = await HomePage.allTextContents();
        console.log(TCBList);
        await this.homePage.dropDownBtn.click();
          
        await softExpect(()=>  expect(TCBList).toEqual([
                'EMIR Records                       ',
                'EMIR Refit Records                 ',
                'EMIR Refit UK Records              ',
                'MiFIR Records                      ',
                'MiFIR Reconciliation               ',
                'Regulation Splitting TC           '
              ]),this.errors,this.page ,'The dropdown does not have all the options',this);
          
              await this.homePage.logoutButton.click()
              assertAll(this.errors);
              
         });      

 Then('Panel Options are as Clickable and work as expected',{ timeout: 10 * 1000 }, async function () {

            await this.homePage.dropDownBtn.click();
            await this.homePage.dropDownBtn.selectOption({value:dataSet.regime})
            await this.homePage.alertsBtn.click();
            await this.homePage.waitForFrame();
            await softExpect(()=>  expect(this.homePage.alertText).toBeVisible(),this.errors,this.page ,'Alert button doesn\'t take the user to the correct page',this);
            await this.homePage.homeBtn.click();
            await softExpect(()=> expect(this.homePage.runBtn).toBeVisible(),this.errors,this.page ,'Home button doesn\'t take the user to the correct page',this);
            await this.homePage.runBtn.click();
            assertAll(this.errors);
            });


 When('Table headers are as expected',{ timeout: 10 * 1000 },async function () {
          this.homePage = this.poManager.getHomePage(); 
          await this.homePage.logoutButton.waitFor({ state: 'visible' });
          await this.homePage.dropDownBtn.selectOption({value:dataSet.regime})
          await this.homePage.waitForFrame();
          await this.homePage.dateFromBtn.click();
          await this.homePage.changeDateBtn.click();
          await this.homePage.changeDateBtn.click();
          await this.homePage.yearPickerBtn.click();
          await this.homePage.monthPickerBtn.click();
          await this.homePage.dayPickerBtn.click();
          await this.homePage.runBtn.click();
          

        const tableHeaderList = await this.homePage.tableHeaders.allTextContents();
        console.log(await this.homePage.tableHeaders.nth(1).textContent());
       
          
        expect(tableHeaderList).toEqual([
                'Source File',
                'Date Loaded',
                'Reports Received by eFlow',
                'TZTR Exceptions',
                'TR Exceptions',
                'Reports Accepted by TR',
                'Undefined Reports',
                'Undefined Errors',
                'Reports in Deselected'
                ])
         });


 Then('Numbers should match between columns', function () {
           // Write code here that turns the phrase above into concrete actions
           return 'pending';
         });           