import { LoginPage } from './LoginPage';
import { HomePage } from './HomePage';
import { Page } from '@playwright/test';

let loginPage: LoginPage;
let homePage: HomePage;
let page: Page;

export const init = (bpage: Page): void => {
  page = bpage;
  loginPage = new LoginPage(page);
  homePage = new HomePage(page);
};

export const getLoginPage = (): LoginPage => loginPage;
export const getHomePage = (): HomePage => homePage;
export const getPage = (): Page => page;


export class POManager {
  public loginPage: LoginPage;
  public homePage: HomePage;
  
  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
    this.homePage = new HomePage(page);
  }
  
  getLoginPage(): LoginPage {
    return this.loginPage;
  }
  
  getHomePage(): HomePage {
    return this.homePage;
  }
}

    






