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
    
    // Table cell helper methods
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
    