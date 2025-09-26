//const { test, expect } = require('@playwright/test');
import { Page, test, expect, errors } from '@playwright/test';
//const { softExpect, assertAll } = require('../softExpectHelper');
import { softExpect, assertAll } from '../softExpectHelper'
//const {POManager} = require('../PageObjects/POManager');
import {POManager} from '../PageObjects/POManager'
import { Context } from 'vm';

const dataSet:{ clientID: string; userName: string; password: string }= JSON.parse(JSON.stringify(require('../utils/testData.json')));



 test('First',async ({browser},testInfo)=>
 {
   const errors:Error[]= [];
   const context = await browser.newContext();
   const page: Page = await context.newPage();
   await page.goto('https://tztrdev.transactzar.com/')
   console.log(await page.title());
   await softExpect(()=>  expect(page).toHaveTitle('TZ - Logon'),errors,page,'The message is incorrect',testInfo);
//await softExpect(()=> expect(1+1).toBe(5),errors,'The message is incorrect');
   await page.goto('https://www.google.com')
   assertAll(errors);

 });