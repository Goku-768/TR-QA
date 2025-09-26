import { Locator, Page, FrameLocator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  // Outside frame
  public readonly dropdown: Locator;
  public readonly dropDownBtn: Locator;
  public readonly logoutButton: Locator;
  public readonly homeBtn: Locator;
  public readonly alertsBtn: Locator;
  public readonly alertsButton: Locator;
  public readonly headerOptions: Locator;

  // Frame-related
  public frameLocator!: FrameLocator;
  public alertText!: Locator;
  public runBtn!: Locator;
  public dateFromBtn!: Locator;
  public changeDateBtn!: Locator;
  public monthPickerBtn!: Locator;
  public yearPickerBtn!: Locator;
  public dayPickerBtn!: Locator;
  public tableHeaders!: Locator;
  public tableRows!: Locator;
  public tableData!: Locator;
  public refreshButton!: Locator;
  public TREWData!: Locator;
  public URWData!: Locator;

  constructor(page: Page) {
    super(page);

    // Outside-frame locators initialized immediately
    this.dropdown = this.page.locator('#TCBList option');
    this.dropDownBtn = this.page.locator('#TCBList');
    this.logoutButton = this.page.locator('#LogoutBtn');
    this.homeBtn = this.page.locator('#OverviewCell');
    this.alertsBtn = this.page.locator('#ExceptionsCell');
    this.alertsButton = this.page.locator("table#LinkTable1 tr td[title=\'View alerts\']");
    
    this.headerOptions = this.page.locator("table#LinkTable1 tr td");
  }

  async wait5Seconds(): Promise<void> {
    await this.page.waitForTimeout(5000);
  }

  async waitForFrame(): Promise<void> {
    await this.page.waitForSelector('iframe[name="TzarFrame"]');
    this.frameLocator = this.page.frameLocator('iframe[name="TzarFrame"]');

    // Inside-frame locators initialized after frame is ready
    this.alertText = this.frameLocator.locator('.spinnerMessage.spinnerNoData');
    this.runBtn = this.frameLocator.locator('#WebControl2_RUNBUT');
    this.dateFromBtn = this.frameLocator
      .locator("[class*='k-input-button']")
      .first();
    this.changeDateBtn = this.frameLocator.locator("[class*='k-calendar-nav-fast']");
    this.monthPickerBtn = this.frameLocator.locator("[aria-label='January']");
    this.yearPickerBtn = this.frameLocator.locator("[data-value='2024/0/1']");

    this.dayPickerBtn = this.frameLocator.locator(
      "td.k-calendar-td.k-hover > a[data-value='2024/0/1']"
    );

    this.tableHeaders = this.frameLocator.locator(
      "div#WebControl3_STAGRID tr th"
    );

    this.tableRows = this.frameLocator.locator("div#WebControl3_STAGRID tbody tr");
    this.tableData = this.frameLocator.locator("div#WebControl3_STAGRID tbody tr td");
    this.refreshButton = this.frameLocator.locator("[name='RefreshBtn']");
    this.TREWData = this.frameLocator.locator("div#WebControl5_WBEXTERR tr:nth-child(1) td:nth-child(3)")
    this.URWData = this.frameLocator.locator("div#WebControl5_WBEXTERR tr:nth-child(2) td:nth-child(3)")

  }
}
