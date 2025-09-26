const { Before,After } = require("@cucumber/cucumber");
const {playwright} = require('@playwright/test')
const { chromium } = require('playwright'); 
const {POManager} = require('../PageObjects/POManager')
const { testInfo } = require('@playwright/test');
//const {assertAll} = require('../../softExpectHelper')




Before({ timeout: 10 * 1000 },async function(){
        this.errors=[];
        const browser = await chromium.launch({headless:false});
        const context = await browser.newContext();
        this.page = await context.newPage();
        this.poManager = new POManager(this.page )
        
})

After({ timeout: 10 * 1000 },async function(){
    
    console.log('test ended');
})