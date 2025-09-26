import { Given, When, Then } from '@cucumber/cucumber';
import { expect, Locator, Page } from '@playwright/test';

import { getLoginPage, getHomePage } from '../../PageObjects/POManager';
import { softExpect, assertAll } from '../../softExpectHelper';
import { World } from '@cucumber/cucumber';
import { homePage2,page } from '../../PageObjects/GlobalPages';
import { LoginPage } from '../../PageObjects/LoginPage';
//import { page } from '../../Reference/Globalpages';
import { get } from 'http';
import { title } from 'process';

const dataSet: { clientID: string; userName: string; password: string; regime: string } =
  require('../../utils/testData.json');

Given('User is able to Login', { timeout: 10 * 1000 }, async function () {
  const loginPage: LoginPage = getLoginPage();
  await loginPage.goTo();
  console.log('Filling login form...');
  await loginPage.loginFunction(dataSet.clientID, dataSet.userName, dataSet.password);
});


When('HomePage is displayed', { timeout: 10 * 1000 }, async function () {
  await homePage2.logoutButton.waitFor({ state: 'visible' });
  
});


Then('Regime Dropdown Options must be as expected', { timeout: 10 * 1000 }, async function () {

  const TCBList: Array<string> = await homePage2.dropdown.allTextContents();
  console.log(TCBList);
  await homePage2.dropDownBtn.click();

  await softExpect(() => expect(TCBList).toEqual([
    'EMIR Records                       ',
    'EMIR Refit Records                 ',
    'EMIR Refit UK Records              ',
    'MiFIR Records                      ',
    'MiFIR Reconciliation               ',
    'Regulation Splitting TCB           '
  ]), this.errors, this.page, 'The dropdown does not have all the options', this);

  await homePage2.logoutButton.click()
  assertAll(this.errors);
});


Then('Panel Options are as Clickable and work as expected', async function () {
  
  await homePage2.dropDownBtn.click();
  await homePage2.dropDownBtn.selectOption({ value: dataSet.regime })
  await homePage2.alertsBtn.click();
  await homePage2.waitForFrame();
  await softExpect(() => expect(homePage2.alertText).toBeVisible(), this.errors, this.page, 'Alert button doesn\'t take the user to the correct page', this);
  await homePage2.homeBtn.click();
  await softExpect(() => expect(homePage2.runBtn).toBeVisible(), this.errors, this.page, 'Home button doesn\'t take the user to the correct page', this);
  await homePage2.runBtn.click();
  assertAll(this.errors);
});

When('Table headers are as expected',  { timeout: 10 * 1000 }, async function () {
  await homePage2.logoutButton.waitFor({ state: 'visible' });
  console.log(("Found logout button"))
  await homePage2.dropDownBtn.click();
  console.log("Clicked on dropdown button");
  await homePage2.dropDownBtn.selectOption({ value: dataSet.regime })

  await homePage2.dateFromBtn.click();
  await homePage2.changeDateBtn.click();
  await homePage2.changeDateBtn.click();
  await homePage2.yearPickerBtn.click();
  await homePage2.monthPickerBtn.click();
  await homePage2.dayPickerBtn.click();
  await homePage2.runBtn.click();

  console.log(await homePage2.tableHeaders.nth(0).textContent());
  const tableHeaderList: Array<string> = await homePage2.tableHeaders.allTextContents();
  console.log(tableHeaderList);

  await softExpect(() => expect(tableHeaderList).toEqual([
    'Source File',
    'Date Loaded',
    'Reports Received by eFlow',
    'TZTR Exceptions',
    'TR Exceptions',
    'Reports Accepted by TR',
    'Undefined Reports',
    'Undefined Errors',
    'Reports in Deselected'
  ]), this.errors, this.page, 'Tables headers are not as expected', this);

  assertAll(this.errors);
});

Then('Numbers should match between columns', async function () {
  
  const numberOfRows = await homePage2.tableRows.count();
  let mismatchCount = 0;
  let zeroValueCount = 0;

  for (let rowIndex = 2; rowIndex < numberOfRows; rowIndex++) { // Start from 3rd row
    const row = homePage2.tableRows.nth(rowIndex);
    const cells = homePage2.getTableCells(row);
    const numberOfCells = await cells.count();

    // Get value of the 3rd cell (index 2)
    const cell3Text = await homePage2.getCell(row, 2).textContent();
    const cell3Value = Number(cell3Text?.replace(/,/g, '').trim() ?? 0);

    // Check if 3rd column contains zero
    if (cell3Value === 0) {
      zeroValueCount++;
      console.log(`Row ${rowIndex + 1}: 3rd cell contains zero value`);
    }

    // Sum the rest of the cells after the 3rd cell
    let sumRest = 0;
    for (let cellIndex = 3; cellIndex < numberOfCells; cellIndex++) {
      const cellText = await homePage2.getCell(row, cellIndex).textContent();
      sumRest += Number(cellText?.replace(/,/g, '').trim() ?? 0);
    }

    if (cell3Value === sumRest) {
      console.log(`Row ${rowIndex + 1}: 3rd cell (${cell3Value}) == sum of rest (${sumRest})`);
    } else {
      mismatchCount++;
      console.log(`Row ${rowIndex + 1}: 3rd cell (${cell3Value}) != sum of rest (${sumRest})`);
    }
  }
  // Verify no zeros in 3rd column
  await softExpect(() => expect(zeroValueCount).toBe(0), this.errors, this.page, 'Totals column doesn\'t contain 0', this);
  
  // Verify sum match
  await softExpect(() => expect(mismatchCount).toBe(0), this.errors, this.page, 'Table column values do not match', this);
  assertAll(this.errors);
});


Then('Response File is not ingested', async function () {
           


});

When('HomePage Section Buttons are as expected', { timeout: 30 * 1000 }, async function () {
  
  console.log(await homePage2.headerOptions.nth(0).getAttribute('title'));
  const headerOptions = await homePage2.headerOptions.evaluateAll(
  els => els.map(el => el.getAttribute('title'))
  );

  const expectedHeaderOptions = [
    'TZ Dashboard',
    'View alerts',
    'Generate and export reports',
    'View and Edit Configuration Data'
  ];

  // You can add your assertion here, for example:
  await softExpect(() => expect(headerOptions).toEqual(expectedHeaderOptions), this.errors, this.page, 'Header options do not match expected', this);
  assertAll(this.errors);
});


Then('Each section is displayed when clicked', async function () {
  
  
  // Ensure frame is loaded
  
  
  // Click alerts button and check for refresh button
  await homePage2.alertsButton.click();
  //expect(homePage.refreshButton).toBeVisible();
  await softExpect(() => expect(homePage2.refreshButton).toBeVisible(), this.errors, this.page, 'Alerts button did not switch the page to alerts page', this);
  assertAll(this.errors);
});

When('Table headers for Mifir are as expected', async function () {

  await homePage2.logoutButton.waitFor({ state: 'visible' });
  await homePage2.dropDownBtn.selectOption({ value: dataSet.regime })
  await homePage2.dateFromBtn.click();
  await homePage2.changeDateBtn.click();
  await homePage2.changeDateBtn.click();
  await homePage2.yearPickerBtn.click();
  await homePage2.monthPickerBtn.click();
  await homePage2.dayPickerBtn.click();
  await homePage2.runBtn.click();

  console.log(await homePage2.tableHeaders.nth(0).textContent());
  const tableHeaderList: Array<string> = await homePage2.tableHeaders.allTextContents();
  console.log(tableHeaderList);

  await softExpect(() => expect(tableHeaderList).toEqual([
  '',
  'Source File',
  'Date Loaded',
  'Reports Received by eFlow',
  'TZTR Exceptions',
  'ARM Exceptions',
  'Reports Sent to NCA',
  'NCA Pending',
  'NCA Exceptions',
  'Reports Accepted by NCA',
  'Undefined Reports',
  'Undefined Errors',
  'Reports in Deselected'
]), this.errors, this.page, 'Tables headers are not as expected', this);

  assertAll(this.errors);
 });

Then('Color codes match the numbers populated in the table', async function () {
const numberOfRows = await homePage2.tableRows.count();

let group1MismatchCounter = 0; // For 4,5,7,8
let group2MismatchCounter = 0; // For 6,9

for (let rowIndex = 0; rowIndex < numberOfRows; rowIndex++) { // Start from 3rd row
  const row = homePage2.tableRows.nth(rowIndex);
  const cells = homePage2.getTableCells(row);
  const numberOfCells = await cells.count();

  // Fetch reference value for group 2 comparisons (cell index 3)
  const referenceValue = Number(await homePage2.getCell(row, 3).textContent());

  // Group 1: Cell indexes 4,5,7,8
  for (const cellIndex of [4, 5, 7, 8]) {
    if (cellIndex < numberOfCells) {
      const cell = homePage2.getCell(row, cellIndex);
      const cellValue = Number(await cell.textContent());
      console.log(cellValue);
      const bgColor = await cell.evaluate(el => getComputedStyle(el).backgroundColor);
      console.log(bgColor);      if (cellValue === 0) {
        if (bgColor !== 'rgb(204, 238, 221)') { // green
          group1MismatchCounter++;
          console.log(`Row ${rowIndex}, Cell ${cellIndex}: Expected green but got ${bgColor}`);
        }
      } else {
        if (bgColor !== 'rgb(255, 221, 221)') { // red
          group1MismatchCounter++;
          console.log(`Row ${rowIndex}, Cell ${cellIndex}: Expected red but got ${bgColor}`);
        }
      }
    }
  }

  // Group 2: Cell indexes 6,9
  for (const cellIndex of [6, 9]) {
    if (cellIndex < numberOfCells) {
      const cellValue = await homePage2.getCellValueAsNumber(row, cellIndex);
      console.log(cellValue);
      const bgColor = await homePage2.getCellBackgroundColor(row, cellIndex);
      console.log(bgColor);
      if (cellValue === referenceValue) {
        if (bgColor !== 'rgb(204, 238, 221)') { // green
          group2MismatchCounter++;
          console.log(`Row ${rowIndex}, Cell ${cellIndex}: Expected green but got ${bgColor}`);
        }
      } else {
        if (bgColor !== 'rgb(255, 221, 170)') { // yellow
          group2MismatchCounter++;
          console.log(`Row ${rowIndex}, Cell ${cellIndex}: Expected yellow but got ${bgColor}`);
        }
      }
    }
  }
}

await softExpect(() => expect(group1MismatchCounter).toBe(0), this.errors, this.page, 'Group 1 color codes do not match the numbers populated in the table', this);
await softExpect(() => expect(group2MismatchCounter).toBe(0), this.errors, this.page, 'Group 2 color codes do not match the numbers populated in the table', this);
assertAll(this.errors);
});


Then('Dropdown Button is displayed', async function () {

const numberOfRows = await homePage2.tableRows.count();
for (let rowIndex = 0; rowIndex < numberOfRows; rowIndex++) {
const dataCell = homePage2.tableRows.nth(rowIndex);
const dropdownButton = homePage2.getDropdownButton(dataCell);
await softExpect(() => expect(dropdownButton).toBeEnabled(), this.errors, this.page, 'Dropdown button is not displayed', this);
}
assertAll(this.errors);
});

Then('Dropdown view after click should be as expected', async function () {

  
  const numberOfRows = await homePage2.tableRows.count();
  let tableDisplayedCounter = 0;
  for (let rowIndex = 0; rowIndex < numberOfRows; rowIndex++) {
  const dataCell = homePage2.tableRows.nth(rowIndex);
  const dropdownButton = homePage2.getDropdownButton(dataCell);
  console.log(dropdownButton);
  await dropdownButton.click();

}
  await softExpect(() => expect(tableDisplayedCounter).toBe(0), this.errors, this.page, 'Dropdown table is not displayed', this);
     

})

Then('Workbaskets contain error records and Alert Page have all the expected headers', { timeout: 30 * 1000 }, async function () {

   
     const CSEVWDataTextList: string[] = await homePage2.CSVEWDataList.allTextContents();
    
    let foundNonBlank : boolean = false;
    let missingCounter = 0; // Declare and initialize missingCounter

   for (let i = 0; i < CSEVWDataTextList.length; i++) {
    if (CSEVWDataTextList[i] !== '-') {
    await homePage2.CSVEWDataList.nth(i).click();
    foundNonBlank= true;
    
    // Wait for the RecordGrid to appear
    await homePage2.waitForRecordGrid();
    
    // Get available headers
    const { headerTexts: finalHeaderList, headerCount: finalHeaderCount } = await homePage2.getAvailableHeaders();
    console.log("Final header list:", finalHeaderList);
    console.log("Final header count:", finalHeaderCount);
    
    // Get data-title attributes from headers
    const titleHeaderList = await homePage2.getHeaderAttributes("data-title");
    console.log("Header data-title attributes:", titleHeaderList);

    const expectedHeaderList: string[] = ['Transaction Reference Number',
  'Underlying Index Name',
  'Buyer ID',
  'Seller ID',
  'Error Description',
  'Trade Date Time',
  'Reported Date Time',
  'Date Time Entered',
  'Filename']

  console.log("LEngth of the list is: " + titleHeaderList.length);



for(let i=2; i<titleHeaderList.length; i++) {
  if (!expectedHeaderList.includes(titleHeaderList[i])) {
    // let missingCounter =0; // Remove this line
    missingCounter++; // Increment the outer missingCounter
  }
}
   
    break;
  }
}

// Only proceed if we haven't found a non-blank value yet
if (!foundNonBlank) {

const NCARWDataTextList : string[] = await homePage2.NCARWDataList.allTextContents();
console.log(NCARWDataTextList);

  for (let i = 0; i < NCARWDataTextList.length; i++) {
    if (NCARWDataTextList[i] !== '-') {
      await homePage2.NCARWDataList.nth(i).click();
      await homePage2.waitForRecordGrid();

    
    // Get available headers
    const headerTexts = await this.headerList.allTextContents();
    const headerCount = await this.headerList.count();
    
    // Get data-title attributes from headers
      const titleHeaderList = await homePage2.getHeaderAttributes("data-title");
      console.log("Header data-title attributes:", titleHeaderList);
       const expectedHeaderList: string[] = ['Transaction Reference Number',
  'Underlying Index Name',
  'Buyer ID',
  'Seller ID',
  'Error Description',
  'Trade Date Time',
  'Reported Date Time',
  'Date Time Entered',
  'Filename']



for(let i=2; i<titleHeaderList.length; i++) {
  if (!expectedHeaderList.includes(titleHeaderList[i])) {
    // let missingCounter =0; // Remove this line
    missingCounter++; // Increment the outer missingCounter
    
  }
}
   
    break;

      
    }
  }
}
 await softExpect(() => expect(missingCounter).toBe(0), this.errors, this.page, 'Dropdown table is not displayed', this);
 assertAll(this.errors)

});




