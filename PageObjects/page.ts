import { BasePage } from "./BasePage";
import { Locator } from 'playwright';

export class LeftMainPage extends BasePage {

  public readonly cydeoImageAtLeftWindow: Locator 
    = this.page.locator("(//img[@src = 'assets/images/logo.svg'])[2]");

  public readonly secureCheckout: Locator 
    = this.page.locator("//p[@class='checkout-title']");

  public readonly footerElements: Locator 
    = this.page.locator("//a[contains(@href, 'https://cydeo.com/')]");

  public readonly footerLogo: Locator
    = this.page.locator("(//img[contains(@src, 'assets/images/logo.svg')])[3]")

  public readonly programName: Locator 
    = this.page.locator("//p[@class='course-name']/a");

  public readonly NeedHelpContactInfo: Locator
    = this.page.locator("(//p[contains(text(), 'Need help?')])[1]")
    

}