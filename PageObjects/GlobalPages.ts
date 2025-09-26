import { Page } from 'playwright';
import { HomePage2 } from "./HomePage2";

// Import OTHER PAGES CLASSES HERE...


/**
 * Global page object declarations
 * These are exported to be accessible throughout the test suite
 */
export let homePage2: HomePage2;
export let page: Page;
// ADD OTHER PAGE CLASS REFERENCES HERE...


/**
 * Initializes all page objects with the provided Playwright Page instance
 * @param argPage - The Playwright Page object to be used for all page instances
 */
export const initElements = (argPage: Page): void => {
    // Set the global page object
    page = argPage;

    // Initialize page objects
    homePage2 = new HomePage2(page);

    // INITIALIZE OTHER PAGE INSTANCES HERE...

    
}