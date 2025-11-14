import {Given,When,Then} from '@cucumber/cucumber'
import {expect} from '@playwright/test'
import { getLoginPage } from '../../PageObjects/POManager'
import { softExpect,assertAll } from '../../softExpectHelper'
import { homePage2, page} from '../../PageObjects/GlobalPages'
import { HomePage2 } from '../../PageObjects/HomePage2'
import { LoginPage } from '../../PageObjects/LoginPage'
import dataset from '../../utils/testData.json'
import { StringDecoder } from 'node:string_decoder'


Then('An error record is selected in one of the two workbaskets', async function () {
    
        const USEDataList : string[]  = await homePage2.USEList.allTextContents();
        
        for(let i=0; i<USEDataList.length; i++)
        {
        if(USEDataList[i]=='-'){
            USEDataList[i] = '0';
        }}
        this.fourEyesCount = Number(USEDataList[0]);
        this.deslsectedCount  = Number(USEDataList[1]);
        this.escalatedCount = Number(USEDataList[2]);


        this.CSEVWDataTextList = await homePage2.CSVEWDataList.allTextContents();
        let foundNonBlank : boolean = false;

        for (let i=0;i<this.CSEVWDataTextList.length;i++){
        if (this.CSEVWDataTextList[i] !== '-') {
            foundNonBlank= true;
            await homePage2.CSVEWDataList.nth(i).click();
            break;
            }}
            if(foundNonBlank = false){
                const NCARWDataList : string [] = await homePage2.NCARWDataList.allTextContents();
                for (let i=0;i<NCARWDataList.length;i++){
                await homePage2.NCARWDataList.nth(i).click();
                    break;
                }    
            }

            await softExpect(() => expect(foundNonBlank).not.toBe(false),this.errors,page,"There are no error records, therefore cannnot test functionality",this)

            assertAll(this.errors);
            

});

Given('The record is escalated', async function () {

        await homePage2.waitForRecordGrid();

        this.errorDescriptions = await homePage2.errorDescriptions.allTextContents();

        /*for(let i=0;i<this.errorDescriptions.length-1;i++)
        {
            if(this.errorDescriptions[i]=='')
        }*/


        const browserContext = this.page.context();
        const [newPage] = await Promise.all([
            browserContext.waitForEvent('page'),
            homePage2.firstElement.click()
        ]);
        await newPage.waitForLoadState('domcontentloaded')
        const newHomePage2 = new HomePage2(newPage);
        await newHomePage2.waitForFrame2();
        await newHomePage2.noteBox.fill("Escalated for testing");
        await newHomePage2.escalateButton.click();
        await homePage2.waitForFrame();
        await homePage2.homeBtn.click();

   
    

});

When('The record shows up in four eyes work basket', async function () {

        await homePage2.waitForFrame();
        this.newfourEyesCount  = Number(await homePage2.USEList.nth(0).innerText());
        console.log("-------------------: "+ this.newfourEyesCount);
        if (Number.isNaN(this.fourEyesCount)) this.fourEyesCount = 0;
        await softExpect(() => expect(this.newfourEyesCount).toBeGreaterThan(this.fourEyesCount),this.errors,page,'Escalated Button did not work',this);
        console.log("newfourEyesCount:"+this.newfourEyesCount + "OldfourEyesCount" + this.fourEyesCount);
        const NewCSVEDataList: String[] = await homePage2.CSVEWDataList.allTextContents();
        await softExpect(() => expect(NewCSVEDataList).not.toBe(this.CSEVWDataTextList),this.errors,page,"Escalated Button did not work",this);
        console.log("NewCSVEDataList:"+NewCSVEDataList + "CSEVWDataTextList" + this.CSEVWDataTextList);
        assertAll(this.errors)

});


Then('If confirmed, the error should be in escalated work basket', async function () {
   
        await homePage2.USEList.nth(0).click();

        await homePage2.waitForRecordGrid();
        const browserContext = this.page.context();
        const [newPage] = await Promise.all([
            browserContext.waitForEvent('page'),
            homePage2.firstElement.click()
        ]);

        await newPage.waitForLoadState('domcontentloaded')
        const newHomePage2 = new HomePage2(newPage);

        await newPage.waitForLoadState('domcontentloaded')
        let previousnotes : String = await newHomePage2.previousNotes.nth(0).innerText();
        let previousnotes1 : String = await newHomePage2.previousNotes.nth(1).innerText();
        console.log("Previous Note: "+previousnotes);
        console.log("Previous Note2: "+previousnotes1);
        await softExpect(() => expect(previousnotes).toBe("Escalated for testing"),this.errors,newPage,"Previous notes do not appear",this);
    
        await newHomePage2.confirmButton.click()
        
        await homePage2.waitForFrame();
        await homePage2.homeBtn.click();

        await homePage2.waitForFrame();
        let newfourEyesCount2 : number = Number(await homePage2.USEList.nth(0).innerText());
        console.log("NewFOurEyesCount2: " + newfourEyesCount2);
       if (Number.isNaN(newfourEyesCount2)) newfourEyesCount2 = 0;
        await softExpect(() => expect(newfourEyesCount2).toBeLessThan(Number(this.newfourEyesCount)),this.errors,page,'Confirm Button did not work',this);
        console.log("newfourEyesCount2: "+newfourEyesCount2 + "OldFoureyes " + this.newfourEyesCount);
        const newEscalatedCount : string =  await homePage2.USEList.nth(2).innerText();
        await softExpect(() => expect(Number(newEscalatedCount)).toBeGreaterThan(Number(this.escalatedCount)),this.errors,page,'Confirm Button did not work',this);
        console.log("newEscalatedCount:"+newEscalatedCount + "OldescalatedCount" + this.escalatedCount);
        assertAll(this.errors);


});


Then('If denied, the error should be in the error work baskets', async function () {

     await homePage2.USEList.nth(0).click();

        await homePage2.waitForRecordGrid();
        const browserContext = this.page.context();
        const [newPage] = await Promise.all([
            browserContext.waitForEvent('page'),
            homePage2.firstElement.click()
        ]);

        await newPage.waitForLoadState('domcontentloaded')
        const newHomePage2 = new HomePage2(newPage);

        await newPage.waitForLoadState('domcontentloaded')
        let previousnotes : String = await newHomePage2.previousNotes.nth(0).innerText();
        let previousnotes1 : String = await newHomePage2.previousNotes.nth(1).innerText();
        console.log("Previous Note: "+previousnotes);
        console.log("Previous Note2: "+previousnotes1);
        await softExpect(() => expect(previousnotes).toBe("Escalated for testing"),this.errors,newPage,"Previous notes do not appear",this);
    
        await newHomePage2.denyButton.click()
        
        await homePage2.waitForFrame();
        await homePage2.homeBtn.click();

        await homePage2.waitForFrame();
        let newfourEyesCount2 : number = Number(await homePage2.USEList.nth(0).innerText());
        console.log("NewFOurEyesCount*: " + newfourEyesCount2);
        if (Number.isNaN(newfourEyesCount2)) newfourEyesCount2 = 0;
        await softExpect(() => expect(newfourEyesCount2).toBeLessThan(Number(this.newfourEyesCount)),this.errors,page,'Deny Button 1  did not work',this);
        console.log("newfourEyesCount*: "+newfourEyesCount2 + "OldFoureyes " + this.newfourEyesCount);
        const NewCSVEDataList2: String[] = await homePage2.CSVEWDataList.allTextContents();
        await softExpect(() => expect(NewCSVEDataList2).toEqual(this.CSEVWDataTextList),this.errors,page,'Deny Button 2 did not work',this);
        console.log("NewCSVEDataList2: "+ NewCSVEDataList2 + "OldCSEVWDataTextList: " + this.CSEVWDataTextList);
        assertAll(this.errors);

});



Given('The record is deselected', async function () {
        
        await homePage2.waitForRecordGrid();
        const browserContext = this.page.context();
        const [newPage] = await Promise.all([
            browserContext.waitForEvent('page'),
            homePage2.firstElement.click()
        ]);
        await newPage.waitForLoadState('domcontentloaded')
        const newHomePage2 = new HomePage2(newPage);
        await newHomePage2.waitForFrame2();
        await newHomePage2.noteBox.fill("Deselected for testing");
        await newHomePage2.deselectButton.click();
        await homePage2.waitForFrame();
        await homePage2.homeBtn.click();

});
         

Then('If confirmed, the record should be in deselected work basket', async function () {
          
         await homePage2.USEList.nth(0).click();

        await homePage2.waitForRecordGrid();
        const browserContext = this.page.context();
        const [newPage] = await Promise.all([
            browserContext.waitForEvent('page'),
            homePage2.firstElement.click()
        ]);

        await newPage.waitForLoadState('domcontentloaded')
        const newHomePage2 = new HomePage2(newPage);

        await newPage.waitForLoadState('domcontentloaded')
        let previousnotes : String = await newHomePage2.previousNotes.nth(0).innerText();
        let previousnotes1 : String = await newHomePage2.previousNotes.nth(1).innerText();
        console.log("Previous Note: "+previousnotes);
        console.log("Previous Note2: "+previousnotes1);
        await softExpect(() => expect(previousnotes).toBe("Deselected for testing"),this.errors,newPage,"Previous notes do not appear",this);
    
        await newHomePage2.confirmButton.click()
        
        await homePage2.waitForFrame();
        await homePage2.homeBtn.click();

        await homePage2.waitForFrame();
        let newfourEyesCount2 : number = Number(await homePage2.USEList.nth(0).innerText());
        console.log("NewFOurEyesCount2: " + newfourEyesCount2);
        if (Number.isNaN(newfourEyesCount2)) newfourEyesCount2 = 0;
        await softExpect(() => expect(newfourEyesCount2).toBeLessThan(Number(this.newfourEyesCount)),this.errors,page,'Confirm Button did not work',this);
        console.log("newfourEyesCount2: "+newfourEyesCount2 + "OldFoureyes " + this.newfourEyesCount);
        const newDeselectedCount : string =  await homePage2.USEList.nth(1).innerText();
        await softExpect(() => expect(Number(newDeselectedCount)).toBeGreaterThan(Number(this.escalatedCount)),this.errors,page,'Confirm Button did not work',this);
        console.log("newEscalatedCount: "+newDeselectedCount + "OldescalatedCount: " + this.deslsectedCount);
        assertAll(this.errors);

         });
          
        
Then('If confirmed, the record should be in error work baskets', async function () {
       
        await homePage2.USEList.nth(0).click();

        await homePage2.waitForRecordGrid();
        const browserContext = this.page.context();
        const [newPage] = await Promise.all([
            browserContext.waitForEvent('page'),
            homePage2.firstElement.click()
        ]);

        await newPage.waitForLoadState('domcontentloaded')
        const newHomePage2 = new HomePage2(newPage);

        await newPage.waitForLoadState('domcontentloaded')
        let previousnotes : String = await newHomePage2.previousNotes.nth(0).innerText();
        let previousnotes1 : String = await newHomePage2.previousNotes.nth(1).innerText();
        console.log("Previous Note: "+previousnotes);
        console.log("Previous Note2: "+previousnotes1);
        await softExpect(() => expect(previousnotes).toBe("Deselected for testing"),this.errors,newPage,"Previous notes do not appear",this);
    
        await newHomePage2.denyButton.click()
        
        await homePage2.waitForFrame();
        await homePage2.homeBtn.click();

        await homePage2.waitForFrame();
        let newfourEyesCount2 : number = Number(await homePage2.USEList.nth(0).innerText());
        console.log("NewFOurEyesCount*: " + newfourEyesCount2);
        if (Number.isNaN(newfourEyesCount2)) newfourEyesCount2 = 0;
        await softExpect(() => expect(newfourEyesCount2).toBeLessThan(Number(this.newfourEyesCount)),this.errors,page,'Deny Button 1  did not work',this);
        console.log("newfourEyesCount*: "+newfourEyesCount2 + "OldFoureyes " + this.newfourEyesCount);
        const NewCSVEDataList2: String[] = await homePage2.CSVEWDataList.allTextContents();
        await softExpect(() => expect(NewCSVEDataList2).toEqual(this.CSEVWDataTextList),this.errors,page,'Deny Button 2 did not work',this);
        console.log("NewCSVEDataList2: "+ NewCSVEDataList2 + "OldCSEVWDataTextList: " + this.CSEVWDataTextList);
        assertAll(this.errors);

        });


Given('The record is resubmitted', async function () {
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
        console.log("RedTagFields: "+redTagFields);
        let trTradeDateTime : string = ""
        let found = false;
        for(let i=0;i<redTagFields.length;i++){
            if(redTagFields[i] == "Trading Date Time"){
                trTradeDateTime = await newHomePage2.redTagFieldValues.nth(i).textContent() ?? "";
                console.log(trTradeDateTime);
                let newtrTradeDateTime : string = trTradeDateTime.slice(2,) + "Z"
                console.log(newtrTradeDateTime);
                await newHomePage2.tradingDateTime.click();
                await newHomePage2.tradingDateTime.fill("")
                await page.waitForTimeout(5000)
                await newHomePage2.tradingDateTime.pressSequentially(newtrTradeDateTime)
                await page.waitForTimeout(5000)
                found = true;
                break;
        }}
        if (!found) {
            await softExpect(() => expect(1).toBe(2),this.errors,newPage,"TradeDateTime is not found as invalid inside error records",this)
            assertAll(this.errors)
        }
        
    

        await newHomePage2.waitForFrame2();
        await newHomePage2.noteBox.fill("Resubmitted for testing");
        await newHomePage2.resubmitButton.click();
        await homePage2.waitForFrame();
        await homePage2.homeBtn.click();
});



Then('If confirmed, the record should not be found in any of the workbaskets', async function () {
    
        await homePage2.USEList.nth(0).click();

        await homePage2.waitForRecordGrid();
        const browserContext = this.page.context();
        const [newPage] = await Promise.all([
            browserContext.waitForEvent('page'),
            homePage2.firstElement.click()
        ]);
        const newHomePage2 = new HomePage2(newPage);
        console.log("Before dom load");
        await newPage.waitForLoadState('domcontentloaded')
        console.log("After dom load");
        let previousnotes : String = await newHomePage2.previousNotes.nth(0).innerText();
        //let previousnotes1 : String = await newHomePage2.previousNotes.nth(1).innerText();
        console.log("After notes load");
        console.log("Previous Note: "+previousnotes);
       // console.log("Previous Note2: "+previousnotes1);
        await softExpect(() => expect(previousnotes).toBe("Resubmitted for testing"),this.errors,newPage,"Previous notes do not appear",this);

        console.log("After notes");
    
       // await newHomePage2.confirmButton.click()
        
        await homePage2.waitForFrame();
        await homePage2.homeBtn.click();

        await homePage2.waitForFrame();
        let newfourEyesCount2 : number = Number(await homePage2.USEList.nth(0).innerText());
        console.log("NewFOurEyesCount*: " + newfourEyesCount2);
        if (Number.isNaN(newfourEyesCount2)) newfourEyesCount2 = 0;
        //await softExpect(() => expect(newfourEyesCount2).toBeLessThan(Number(this.newfourEyesCount)),this.errors,page,'Confirm Button 1  did not work',this);
        console.log("newfourEyesCount*: "+newfourEyesCount2 + "OldFoureyes " + this.newfourEyesCount);
        const NewCSVEDataList2: String[] = await homePage2.CSVEWDataList.allTextContents();
        //await softExpect(() => expect(NewCSVEDataList2).not.toBe(this.CSEVWDataTextList),this.errors,page,'Confirm Button 2 did not work',this);
        console.log("NewCSVEDataList2: "+ NewCSVEDataList2 + "OldCSEVWDataTextList: " + this.CSEVWDataTextList);

        const now = new Date();
        const isoString = now.toISOString(); // e.g., "2025-10-28T15:29:14.123Z"
        console.log(isoString.slice(0,10).trim().replace('-', ''));

        assertAll(this.errors);


});


Then('Error record with timeStamp error is selected', async function () {
        const USEDataList : string[]  = await homePage2.USEList.allTextContents();
        
        for(let i=0; i<USEDataList.length; i++)
        {
        if(USEDataList[i]=='-'){
            USEDataList[i] = '0';
        }}
        this.fourEyesCount = Number(USEDataList[0]);
        this.deslsectedCount  = Number(USEDataList[1]);
        this.escalatedCount = Number(USEDataList[2]);


        this.CSEVWDataTextList = await homePage2.CSVEWDataList.allTextContents();
        let foundNonBlank : boolean = false;


        if (this.CSEVWDataTextList[7] !== '-') {
            foundNonBlank= true;
            await homePage2.CSVEWDataList.nth(7).click();
            await page.waitForTimeout(5000)
            }

        await softExpect(() => expect(foundNonBlank).toBe(true),this.errors,page,"There are no missing mandatory field errors",this)

        
        

       const errorDescriptions: string[] = await homePage2.errorDescriptions.allInnerTexts();


       const count = await homePage2.errorDescriptions.count();
        console.log("Matched errorDescriptions count:", count);

        for (let i = 0; i < count; i++) {
        const text = await homePage2.errorDescriptions.nth(i).innerText();
        console.log(`Row ${i} - Error Description: ${text}`);
        }



       let foundTradeDateError : boolean = false;

       for(let i=0;i<errorDescriptions.length;i++){
            if(errorDescriptions[i]=="Trading Date Time is Invalid"){
                this.j = i;
                foundTradeDateError = true;
                break
            }
       }

       await softExpect(() => expect(foundTradeDateError).toBe(true),this.errors,page,"There are no errors with Trade date/time as invalid",this)

       assertAll(this.errors);       
        
});
