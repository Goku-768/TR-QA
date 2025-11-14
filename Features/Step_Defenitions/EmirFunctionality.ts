import {Given,When,Then} from '@cucumber/cucumber'
import {expect} from '@playwright/test'
import { softExpect,assertAll } from '../../softExpectHelper'
import { homePage2, page} from '../../PageObjects/GlobalPages'
import { HomePage2 } from '../../PageObjects/HomePage2'
import {Client} from 'pg'
import {dbConfig} from '../../DB_Config'
import { assert } from 'console'


Then('Error record with event date error is selected', async function () {
 const USEDataList : string[]  = await homePage2.USEList.allTextContents();
        
        for(let i=0; i<USEDataList.length; i++)
        {
        if(USEDataList[i]=='-'){
            USEDataList[i] = '0';
        }}
        this.fourEyesCount = Number(USEDataList[0]);
        this.deslsectedCount  = Number(USEDataList[1]);
        this.escalatedCount = Number(USEDataList[2]);


        this.TRRDataList = await homePage2.TRRDataList.allTextContents();
        let foundNonBlank : boolean = false;


        if (this.TRRDataList[0] !== '-') {
            foundNonBlank= true;
            await homePage2.TRRDataList.nth(0).click();
            await page.waitForTimeout(5000)
            }

        await softExpect(() => expect(foundNonBlank).toBe(true),this.errors,page,"There are no trade repository exceptions errors",this)

        
        

       const errorDescriptions: string[] = await homePage2.errorDescriptionsEMIR.allInnerTexts();


       const count = await homePage2.errorDescriptionsEMIR.count();
        console.log("Matched errorDescriptions count:", count);

        for (let i = 0; i < count; i++) {
        const text = await homePage2.errorDescriptionsEMIR.nth(i).innerText();
        console.log(`Row ${i} - Error Description: ${text}`);
        }



       let foundTradeDateError : boolean = false;

       for(let i=0;i<errorDescriptions.length;i++){
            if(errorDescriptions[i]=="Event date must be >= date in execution timestamp"){
                this.j = i;
                foundTradeDateError = true;
                break
            }
       }

       await softExpect(() => expect(foundTradeDateError).toBe(true),this.errors,page,"There are no errors with Event date as invalid",this)

       assertAll(this.errors);       
           
});


Given('The EMIR record is resubmitted', async function () {
    await homePage2.waitForRecordGrid();
    const browserContext = this.page.context();
    const [newPage] = await Promise.all([
        browserContext.waitForEvent('page'),
        homePage2.errorDescriptions.nth(this.j).click()
    ]);
    await newPage.waitForLoadState('domcontentloaded')
    const newHomePage2 = new HomePage2(newPage);
    await newPage.waitForTimeout(3000);
    console.log("Count of redfields: "+await newHomePage2.redTagFields.count())      
    const redTagFields : string[] = await newHomePage2.redTagFields.allTextContents();
    console.log("RedTagFields : "+redTagFields);
    let eventDate : string = ""
   let foundEventDate = false;
let foundExecutionTimestamp = false;

for (let i = 0; i < redTagFields.length; i++) {
    if (redTagFields[i] == "Event date") {
        foundEventDate = true;

        for (let k = 0; k < redTagFields.length; k++) {
            if (redTagFields[k] == "Execution timestamp") {
                foundExecutionTimestamp = true;
                eventDate = await newHomePage2.redTagFieldValues.nth(k).textContent() ?? "";
                let neweventDate: string = eventDate.slice(0, 10);
                await newHomePage2.eventDate.click();
                await newHomePage2.eventDate.fill("");
                await newHomePage2.eventDate.pressSequentially(neweventDate);

                break; // Just break inner loop
            }
        }

        if (!foundExecutionTimestamp) {
            await softExpect(() => expect(1).toBe(2), this.errors, newPage, "Execution timestamp is not found as invalid inside error records", this);
            assertAll(this.errors);
        }
        break; // Break outer loop after handling the first "Event date"
    }
}

if (!foundEventDate) {
    await softExpect(() => expect(1).toBe(2), this.errors, newPage, "Event date is not found as invalid inside error records", this);
    assertAll(this.errors);
}

    await newHomePage2.waitForFrame2();
    await newHomePage2.noteBox.fill("Resubmitted for testing");
    await newHomePage2.resubmitButton.click();
    await homePage2.waitForFrame();
    await homePage2.homeBtn.click();

});


Then('A PAR file must be generated', async function () {
    const client = new Client(dbConfig);

    try{

    await client.connect();

    const result = await client.query('SELECT filename, datetime_created FROM admin.path_armbatch WHERE datetime_created IS NOT NULL AND LEFT(datetime_created, 8) = TO_CHAR(CURRENT_DATE, \'YYYYMMDD\') ORDER BY datetime_created DESC')

    const resultLength = result.rows.length

    await softExpect(() =>  expect(resultLength).toBeGreaterThan(0),this.errors,page,"PAR file not generated",this) 

    }catch (e) {
        await softExpect(() => expect(1).toBe(2),this.errors,page,"Couldn't create connection",this)
        if (e instanceof Error) {
            console.log(e.stack);
        } else {
            console.log(e);
        }
    }finally{
        await client.end()
    }
    assertAll(this.errors)
});
