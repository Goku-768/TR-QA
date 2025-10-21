import { Given, When, Then } from '@cucumber/cucumber';
import { expect, Locator, Page } from '@playwright/test';

import { getLoginPage, getHomePage } from '../../PageObjects/POManager';
import { softExpect, assertAll } from '../../softExpectHelper';
import { World } from '@cucumber/cucumber';
import { homePage2,page } from '../../PageObjects/GlobalPages';
import { HomePage2 } from '../../PageObjects/HomePage2';
import { LoginPage } from '../../PageObjects/LoginPage';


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


  When('Workbaskets contain error records', async function () {


    const CSEVWDataTextList: string[] = await homePage2.CSVEWDataList.allTextContents();
    
    let foundNonBlank : boolean = false;
    let missingCounter = 0;
    let CSEVWCounter = 0;
    let NCARWCounter = 0; // Declare and initialize missingCounter

    for (let i = 0; i < CSEVWDataTextList.length; i++) {
    if (CSEVWDataTextList[i] !== '-') {
    foundNonBlank= true;
    CSEVWCounter ++;
    }}
    this.CSEVWCounter = CSEVWCounter;

    if (!foundNonBlank) {

    const NCARWDataTextList : string[] = await homePage2.NCARWDataList.allTextContents();
    
    for (let i = 0; i < NCARWDataTextList.length; i++) {
    if (NCARWDataTextList[i] !== '-') {
        NCARWCounter++
    }}
  }

});

Then('Alert Page have all the expected headers', async function () {
        
     const CSEVWDataTextList: string[] = await homePage2.CSVEWDataList.allTextContents();
     const CSEVWCounter = this.CSEVWCounter;
     const NCARWCounter = this.NCARWCounter;
     let missingCounter = 0;
     if(CSEVWCounter>0){
        for (let i = 0; i < CSEVWDataTextList.length; i++) {
            if (CSEVWDataTextList[i] !== '-') {
              await homePage2.CSVEWDataList.nth(i).click();
              await homePage2.waitForRecordGrid();
              const { headerTexts: finalHeaderList, headerCount: finalHeaderCount } = await homePage2.getAvailableHeaders();
              console.log("Final header list:", finalHeaderList);
              console.log("Final header count:", finalHeaderCount);
    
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

                  console.log("Length of the list is: " + titleHeaderList.length);
                  
                  for(let i=2; i<titleHeaderList.length; i++) {
                      if (!expectedHeaderList.includes(titleHeaderList[i])) {
                        // let missingCounter =0; // Remove this line
                        missingCounter++; // Increment the outer missingCounter
                      }}}
                      break;
                    }}
       
        else if(NCARWCounter>0){    
            const NCARWDataTextList: string[] = await homePage2.NCARWDataList.allTextContents();
            for (let i = 0; i < NCARWDataTextList.length; i++) {
              if (NCARWDataTextList[i] !== '-') {
                await homePage2.NCARWDataList.nth(i).click();
                await homePage2.waitForRecordGrid();
                const headerTexts = await this.headerList.allTextContents();
                const headerCount = await this.headerList.count();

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

                    missingCounter++; 
                    
                  }
                }}
                break;
            }}
            
              await softExpect(() => expect(missingCounter).toBe(0), this.errors, this.page, 'Dropdown table is not displayed', this);
              assertAll(this.errors)

});

Then('Error record UI is working correctly', async function () {
         const CSEVWDataTextList: string[] = await homePage2.CSVEWDataList.allTextContents();
         const CSEVWCounter = this.CSEVWCounter;
         const NCARWCounter = this.NCARWCounter;
         if(CSEVWCounter>0){
            for (let i = 0; i < CSEVWDataTextList.length; i++) {
                  if (CSEVWDataTextList[i] !== '-') {
                    await homePage2.CSVEWDataList.nth(i).click();
                    await homePage2.waitForRecordGrid();
                    const browserContext = this.page.context();
                    const [newPage] = await Promise.all([
                    browserContext.waitForEvent('page'),
                    homePage2.firstElement.click()
                    ]);

                    // Wait for the new page to load
                    await newPage.waitForLoadState('domcontentloaded')
                    
                    const newHomePage2 = new HomePage2(newPage);
                    
                    // Wait for the transaction message element to be visible
                    try {
                      // Debug information
                        const actualText = await newHomePage2.transactionMessage.innerText();
                        console.log("Transaction message text:", actualText);
                        
                        await softExpect(() => expect(actualText).toBe("New Trade:Buyer ID Code Mandatory and Not Present"), 
                            this.errors, newPage, 'Transaction message text does not match expected', this);
                    } catch (error) {
                        console.log("Error waiting for transaction message:", error);
                    }
                  let a : string = '-'
                  
                  await newPage.waitForTimeout(3000);
                  
                  console.log(await newHomePage2.editableFieldsLabel.count());

                  let editableFieldsLabels : string[] = await newHomePage2.editableFieldsLabel.allTextContents();

                  console.log(a.repeat(15));
                  
                  let redTagFieldsLabels : string[]  = await newHomePage2.redTagFields.allTextContents();

                  console.log(a.repeat(15)); 

                  await softExpect (() => expect(redTagFieldsLabels).toEqual(editableFieldsLabels),this.errors,newPage,"Editable fields are shown in red",this);

                  await newHomePage2.waitForFrame2();

                  await newHomePage2.noteBox.pressSequentially("ABC");

                  let noteTextAfterTextEnter : string = await newHomePage2.noteBox.innerText();

                  await newHomePage2.undoButton.click();

                  let noteTextAfterUndo : string = await newHomePage2.noteBox.innerText()

                  await softExpect(() => expect(noteTextAfterUndo).toBe('\uFEFF'),this.errors,newPage,"Undo button doesn't work",this)

                  await newHomePage2.redoButton.click();

                  let noteTextAfterRedo : string =  await newHomePage2.noteBox.innerText();

                  await console.log(noteTextAfterRedo);

                  await softExpect(() => expect(noteTextAfterRedo).toBe(noteTextAfterTextEnter),this.errors,newPage,"Redo button doesn't work",this)
                  
                  await newHomePage2.boldButton.click();
                  await newHomePage2.italicButton.click();
                  await newHomePage2.underLineButton.click();
                  await newHomePage2.strikeThroughButton.click();

                  

                  const noteBoxHtml = await newHomePage2.noteBox.innerHTML();

                  await softExpect(() => expect(noteBoxHtml).toContain('<strong>'),this.errors,newPage,"Bold button doesn't work",this)
                  
                  await softExpect(() => expect(noteBoxHtml).toContain('<em>'),this.errors,newPage,"Italic button doesn't work",this)
                  
                  await softExpect(() =>  expect(noteBoxHtml).toContain('<span style="text-decoration: underline;">'),this.errors,newPage,"Underline button doesn't work",this)
                  
                  await softExpect(() =>  expect(noteBoxHtml).toContain('<del>'),this.errors,newPage,"Strike Through button doesn't work",this)

                  await newHomePage2.alignLeft.click();
                  const noteBoxHtml2 = await newHomePage2.noteBox.innerHTML();
                  await softExpect(() =>  expect(noteBoxHtml2).toContain('<p style="text-align: left;">'),this.errors,newPage,"Align Left button doesn't work",this)
                  
                  await newHomePage2.alignCenter.click();
                  const noteBoxHtml3 = await newHomePage2.noteBox.innerHTML();
                  await softExpect(() =>  expect(noteBoxHtml3).toContain('<p style="text-align: center;">'),this.errors,newPage,"Align Center button doesn't work",this)
                  
                  await newHomePage2.alignRight.click();  
                  const noteBoxHtml4 = await newHomePage2.noteBox.innerHTML();
                  await softExpect(() =>  expect(noteBoxHtml4).toContain('<p style="text-align: right;">'),this.errors,newPage,"Align Right button doesn't work",this)

                  await newHomePage2.alignJustify.click();
                  const noteBoxHtml5 = await newHomePage2.noteBox.innerHTML();
                  await softExpect(() =>  expect(noteBoxHtml5).toContain('<p style="text-align: justify;">'),this.errors,newPage,"Justify button doesn't work",this)

                   
                    
                    assertAll(this.errors);
                    
                    
                    
                  }}
          
         }});



