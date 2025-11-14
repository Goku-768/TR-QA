import { BasePage } from "./BasePage";
import { Locator,FrameLocator } from 'playwright';

export class HomePage2 extends BasePage {

  public readonly dropdown: Locator 
    = this.page.locator('#TCBList option');

  public readonly dropDownBtn: Locator 
    = this.page.locator('#TCBList');

  public readonly logoutButton: Locator 
    = this.page.locator('#LogoutBtn');

  public readonly homeBtn: Locator
    =  this.page.locator('#OverviewCell');

  public readonly alertsBtn: Locator 
    =  this.page.locator('#ExceptionsCell');

  public readonly alertsButton: Locator
    = this.page.locator("table#LinkTable1 tr td[title=\'View alerts\']");
    
  public readonly headerOptions: Locator 
    =  this.page.locator('#ExceptionsCell');

   public readonly TzarFrame: FrameLocator 
    =this.page.frameLocator('iframe[name="TzarFrame"]');

    public readonly alertText: Locator 
    =  this.TzarFrame.locator('.spinnerMessage.spinnerNoData');

     public readonly runBtn: Locator 
    =  this.TzarFrame.locator('#WebControl2_RUNBUT');

     public readonly dateFromBtn: Locator 
    =  this.TzarFrame.locator("[class*='k-input-button']").first();

     public readonly changeDateBtn: Locator 
    =  this.TzarFrame.locator("[class*='k-calendar-nav-fast']");

    public readonly changeDate2Btn: Locator
    = this.TzarFrame.locator("[class='k-calendar-nav-fast k-button k-button-md k-rounded-md k-button-flat k-button-flat-base k-flex']");

    public readonly monthPickerBtn: Locator 
    = this.TzarFrame.locator("[aria-label='January']");

    public readonly yearPickerBtn: Locator 
    = this.TzarFrame.locator("[data-value='2024/0/1']");

    public readonly dayPickerBtn: Locator  
    = this.TzarFrame.locator(
      "td.k-calendar-td.k-hover > a[data-value='2024/0/1']"
    );

    public readonly tableHeaders: Locator 
    = this.TzarFrame.locator("div#WebControl3_STAGRID tr th");

    public readonly tableRows: Locator 
    = this.TzarFrame.locator("div#WebControl3_STAGRID tbody tr");

    public readonly tableData: Locator 
    = this.TzarFrame.locator("div#WebControl3_STAGRID tbody tr td");

    public readonly refreshButton: Locator 
    = this.TzarFrame.locator("[name='RefreshBtn']");

    public readonly TREWData: Locator 
    = this.TzarFrame.locator("div#WebControl5_WBEXTERR tr:nth-child(1) td:nth-child(3)");

    public readonly URWData: Locator 
    = this.TzarFrame.locator("div#WebControl5_WBEXTERR tr:nth-child(2) td:nth-child(3)");

    public readonly CSVEWDataList: Locator 
    = this.TzarFrame.locator(("div#WebControl4_WBVALERR tbody tr td:nth-child(3)"));

     public readonly TRRDataList: Locator 
    = this.TzarFrame.locator(("div#WebControl5_WBEXTERR tbody tr td:nth-child(3)"));
    
    
    public readonly NCARWDataList : Locator 
    = this.TzarFrame.locator("div#WebControl5_WBEXTERR tbody tr td:nth-child(3)");
    
    
    public readonly headerList : Locator
    = this.TzarFrame.locator("[webcontrolid='RecordGrid'] tr th")
    
    // Alternative header locator with a broader selector
    public readonly allTableHeaders : Locator
    = this.TzarFrame.locator("table th")
    
    // Record grid container
    public readonly recordGrid : Locator
    = this.TzarFrame.locator("[webcontrolid='RecordGrid']")
    
    // Tables within expanded rows
    public readonly expandedDetailTable : Locator
    = this.TzarFrame.locator('div.k-detail-cell table')

    public readonly firstElement : Locator
    = this.TzarFrame.locator("[webcontrolid='RecordGrid'] tbody tr:nth-child(1) td:nth-child(3)");

    public readonly transactionMessage : Locator
    = this.page.locator("div#WebControl0_GRID tbody tr:nth-child(1) td");

    public readonly editableFieldsLabel : Locator
    = this.page.locator("#editfields span.editlabel");

    public readonly redTagFields : Locator
    = this.page.locator("[webcontrolid='FLDGRD'] tr[style='background: rgb(190, 114, 123); color: rgb(255, 255, 255);'] td:nth-child(2)")

    public readonly redTagFieldValues : Locator
    = this.page.locator("[webcontrolid='FLDGRD'] tr[style='background: rgb(190, 114, 123); color: rgb(255, 255, 255);'] td:nth-child(3)")
    
    public readonly noteBoxFrame : FrameLocator
    = this.page.frameLocator('iframe[title="Editable area. Press F10 for toolbar."]')

    public readonly noteBox : Locator
    = this.noteBoxFrame.locator("body[contenteditable='true']")

    public readonly boldButton : Locator
    = this.page.locator("button[title='Bold']")

    public readonly italicButton : Locator
    = this.page.locator("button[title='Italic']")

    public readonly underLineButton : Locator
    = this.page.locator("button[title='Underline']")

    public readonly strikeThroughButton : Locator
    = this.page.locator("button[title='Strikethrough']")

    public readonly alignLeft : Locator
    = this.page.locator("button[title='Align text left']")

    public readonly alignRight : Locator
    = this.page.locator("button[title='Align text right']")

    public readonly alignCenter : Locator
    = this.page.locator("button[title='Center text']")

    public readonly alignJustify : Locator
    = this.page.locator("button[title='Justify']")

    public readonly undoButton : Locator
    = this.page.locator("button[title='Undo']")

    public readonly redoButton : Locator
    = this.page.locator("button[title='Redo']")

    public readonly formatDropdownBtn : Locator
    = this.page.locator("[title='Format'] span[role='button']")

    public readonly fontFamilyDropdownBtn : Locator
    = this.page.locator("[title='Select font family'] button[role='button']")

    public readonly fontSizeDropdownBtn : Locator
    = this.page.locator("[title='Select font size'] button[role='button']")

    public readonly fourthOption : Locator
    = this.page.locator("li[data-offset-index='4']")

    public readonly USEList : Locator
    = this.TzarFrame.locator('#wblistrec tbody tr td:nth-child(3)')

    public readonly escalateButton : Locator
    = this.page.locator("[webcontrolid='ESCBUT']")

     public readonly deselectButton : Locator
    = this.page.locator("[webcontrolid='DESELBUT']")

     public readonly resubmitButton : Locator
    = this.page.locator("[webcontrolid='RESUBBUT']")

     public readonly denyButton : Locator
     = this.page.locator("[webcontrolid='DENYBUT']")

    public readonly confirmButton : Locator
     = this.page.locator("[webcontrolid='CONFBUT']")

    public readonly previousNotes : Locator
     = this.page.locator("[webcontrolid='PREVNOTE'] tbody tr td:nth-child(3)")

    public readonly errorDescriptions : Locator 
    = this.TzarFrame.locator("[webcontrolid='RecordGrid'] tbody tr td:nth-child(7)")

    public readonly errorDescriptionsEMIR : Locator 
    = this.TzarFrame.locator("[webcontrolid='RecordGrid'] tbody tr td:nth-child(6)")

    public readonly tradingDateTime : Locator
    = this.page.locator("[datafield='trTradeDateTime']")

    public readonly eventDate : Locator 
    = this.page.locator("[datafield='trEventDate']")
    

    getTableCells(row: Locator): Locator {
      return row.locator('td');
    }
    
    getDropdownButton(row: Locator): Locator {
      return row.locator('td').first();
    }
    
    // Get specific cell in a table
    getCell(row: Locator, columnIndex: number): Locator {
      return row.locator('td').nth(columnIndex);
    }
    
    // Get cell background color
    async getCellBackgroundColor(row: Locator, columnIndex: number): Promise<string> {
      const cell = this.getCell(row, columnIndex);
      return await cell.evaluate(el => getComputedStyle(el).backgroundColor);
    }
    
    // Get cell text content as number
    async getCellValueAsNumber(row: Locator, columnIndex: number): Promise<number> {
      const cellText = await this.getCell(row, columnIndex).textContent();
      return Number(cellText?.replace(/,/g, '').trim() ?? 0);
    }
    
    // Get all cells background colors in a row
    async getAllCellBackgroundColors(row: Locator): Promise<string[]> {
      const cells = this.getTableCells(row);
      const count = await cells.count();
      const colors: string[] = [];
      
      for (let i = 0; i < count; i++) {
        colors.push(await this.getCellBackgroundColor(row, i));
      }
      
      return colors;
    }
    
  async waitForFrame(): Promise<void> {
    await this.page.waitForSelector('iframe[name="TzarFrame"]');
  }

  async waitForFrame2():Promise<void> {
    await this.page.waitForSelector('iframe[title="Editable area. Press F10 for toolbar."]')
  }
  
  // Get table headers with attribute
  async getHeaderAttributes(attributeName: string): Promise<string[]> {
    const headerCount = await this.headerList.count();
    const attributes: string[] = [];
    
    for (let i = 0; i < headerCount; i++) {
      const th = this.headerList.nth(i);
      const attributeValue = await th.getAttribute(attributeName) ?? "";
      attributes.push(attributeValue);
    }
    
    return attributes;
  }
  
  // Wait for RecordGrid to be visible and available
  async waitForRecordGrid(): Promise<void> {
    console.log("Waiting for RecordGrid to appear...");
    await this.TzarFrame.locator("[webcontrolid='RecordGrid']").waitFor({ state: 'visible', timeout: 5000 })
      .catch(() => console.log("RecordGrid not visible after timeout"));
    
    // Check if the RecordGrid exists
   
  }
  
  // Get available headers (falls back to broader selector if specific one fails)
  async getAvailableHeaders(): Promise<{ headerTexts: string[], headerCount: number }> {
    // First try the specific headerList locator
    const headerTexts = await this.headerList.allTextContents();
    const headerCount = await this.headerList.count();
    
    // If headerCount is 0, fall back to using the more general allTableHeaders locator
    
    return { headerTexts, headerCount };
  }
}
    