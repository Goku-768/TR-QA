const { Locator, Page } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
    this.dropDownBtn = page.locator('#TCBList')
    this.dropDown = page.locator('#TCBList option');
    this.logoutButton = page.locator('#LogoutBtn');
    this.homeBtn =page.locator('#OverviewCell')
    this.alertsBtn = page.locator('#ExceptionsCell')
    
   
  }
  async waitForFrame(){
    await this.page.waitForSelector('iframe[name="TzarFrame"]');
    this.frame = await this.page.frame({ name: 'TzarFrame' });
    this.alertText = this.frame.locator('.spinnerMessage.spinnerNoData');
    this.runBtn = this.frame.locator('#WebControl2_RUNBUT');
    this.dateFromBtn = this.frame.locator("[class*='k-input-button k-button k-icon-button k-button-md k-button-solid k-button-solid-base']").first();
    this.changeDateBtn = this.frame.locator("[class*='k-calendar-nav-fast']")
    this.monthPickerBtn = this.frame.locator("[aria-label='January']")
    this.yearPickerBtn = this.frame.locator("[data-value='2024/0/1']")
    this.dayPickerBtn = this.frame.locator("td.k-calendar-td.k-hover > a[data-value='2024/0/1']")
    this.tableHeaders = this.frame.locator("table[id='b362949c-f48b-49e0-8367-273b14c013b8'] > thead >tr>th")
    
  }

}

module.exports = { HomePage };