import { expect } from '@playwright/test';
import { Page } from 'playwright';

/**
* BasePage class represents common functionality for all page objects
*/
export class BasePage {
protected page: Page;
/**
* Constructs a BasePage instance
* @param page - The Playwright Page object
*/
constructor(page: Page) {
this.page = page;
}
/**
* Performs login operation using Basic Authentication
* and navigates to the specified URL
* @throws Will throw an error if login fails or page title doesn't match
*/

}