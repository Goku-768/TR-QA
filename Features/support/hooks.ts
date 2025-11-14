import { Before, After, setWorldConstructor, setDefaultTimeout, Status } from "@cucumber/cucumber";
import { Browser, BrowserContext, chromium, firefox, Page, webkit } from "@playwright/test";
import { init } from "../../PageObjects/POManager";
import { initElements } from "../../PageObjects/GlobalPages";
import fs from "fs";
import path from "path";
import { World, IWorldOptions } from '@cucumber/cucumber';
/**
* Configuration constants
*/
const BROWSER_TYPE: string = "chrome";
const HEADLESS_MODE: boolean = false;
const MAXIMIZED_WINDOW: boolean = true;
const SLOW_MOTION_DELAY: number = 0; // slow mode in milliseconds
const DEFAULT_TIMEOUT: number = 30000; // default timeout in milliseconds
/**
* Before hook: Initializes the test environment before each scenario
*/
Before(async function (this: CustomWorld) {
await this.init();
});

/**
* After hook: Cleans up resources after each scenario
*/
After(async function (this: CustomWorld) {
  await this.close();
});


/**
* CustomWorld class: Represents the test world for each scenario
*/
class CustomWorld extends World {
browser!: Browser;
context!: BrowserContext;
page!: Page;
errors: Error[] = []; // Initialize errors array
constructor(options: IWorldOptions) {
super(options); // This binds attach, log, parameters, etc.
}


/**
* Initializes the browser based on the configured browser type
*/
async initializeBrowser(): Promise<Browser> {
const launchOptions = {
headless: HEADLESS_MODE,
slowMo: SLOW_MOTION_DELAY,
args: MAXIMIZED_WINDOW && BROWSER_TYPE.toLowerCase() === "chrome" ? ["--start-maximized"] : [],
};
const browserType: string = BROWSER_TYPE.toLowerCase();
return await (browserType === "firefox" ? firefox : browserType === "webkit" || browserType === "safari" ? webkit : chromium).launch(launchOptions);
}
/**
* Initializes the test environment
*/
async init(): Promise<void> {
this.browser = await this.initializeBrowser();
this.context = await this.browser.newContext(MAXIMIZED_WINDOW ? { viewport: null } : {});
this.page = await this.context.newPage();
if (MAXIMIZED_WINDOW) {
await this.page.setViewportSize(await this.page.evaluate(() => ({
width: window.screen.availWidth,
height: window.screen.availHeight,
})));
}
init(this.page);
// Initialize GlobalPages
initElements(this.page);
}
/**
* Closes the browser and page with logout functionality
*/
async close(): Promise<void> {
  console.log('Starting cleanup process...');
  try {
    // Step 1: Handle logout if browser and context exist
    if (this.browser && this.context) {
      await this.performLogout();
    }

    // Step 2: Close all pages
    if (this.context) {
      const pages = this.context.pages();
      console.log(`Found ${pages.length} page(s) to close`);
      
      for (const page of pages) {
        try {
          if (!page.isClosed()) {
            await page.close();
            console.log('Page closed successfully');
          }
        } catch (err) {
          console.error('Error closing individual page:', err);
        }
      }
    }

    // Step 3: Close browser context
    if (this.context) {
      await this.context.close().catch(err => console.error('Error closing context:', err));
    }

    // Step 4: Close browser
    if (this.browser) {
      await this.browser.close().catch(err => console.error('Error closing browser:', err));
    }

    console.log('Browser and all pages closed successfully');
  } catch (error) {
    console.error('Failed to close browser or pages:', error);
  }
}

/**
* Performs logout operation before closing browser
*/
private async performLogout(): Promise<void> {
  try {
    const pages = this.context.pages();
    console.log(`Attempting logout on ${pages.length} page(s)`);

    if (pages.length === 1) {
      // Single page - perform logout on main page
      await this.logoutFromPage(pages[0]);
    } else if (pages.length > 1) {
      // Multiple pages - find and logout from the main application page
      await this.logoutFromMultiplePages(pages);
    }
  } catch (error) {
    console.error('Error during logout process:', error);
  }
}

/**
* Logout from a single page
*/
private async logoutFromPage(page: Page): Promise<void> {
  try {
    if (page.isClosed()) {
      console.log('Page is already closed, skipping logout');
      return;
    }

    // Wait for page to be ready and check if logout button exists
    await page.waitForLoadState('domcontentloaded', { timeout: 5000 });
    
    const logoutButton = page.locator('#LogoutBtn');
    const isLogoutVisible = await logoutButton.isVisible().catch(() => false);
    
    if (isLogoutVisible) {
      console.log('Logout button found, clicking logout...');
      await logoutButton.click();
      
      // Handle any confirmation dialog that might appear
      await this.handleLogoutConfirmation(page);
      
      console.log('Logout completed successfully');
    } else {
      console.log('Logout button not found on this page, skipping logout');
    }
  } catch (error) {
    console.error('Error during single page logout:', error);
  }
}

/**
* Logout from multiple pages - finds the main application page
*/
private async logoutFromMultiplePages(pages: Page[]): Promise<void> {
  try {
    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];
      
      if (page.isClosed()) {
        continue;
      }

      try {
        // Check if this page has the logout button (main application page)
        await page.waitForLoadState('domcontentloaded', { timeout: 3000 });
        const logoutButton = page.locator('#LogoutBtn');
        const isLogoutVisible = await logoutButton.isVisible().catch(() => false);
        
        if (isLogoutVisible) {
          console.log(`Found main application page (${i + 1}), performing logout...`);
          await logoutButton.click();
          
          // Handle any confirmation dialog
          await this.handleLogoutConfirmation(page);
          
          console.log('Logout completed from main application page');
          return; // Exit after successful logout
        }
      } catch (error) {
        console.log(`Page ${i + 1} doesn't appear to be the main application page`);
      }
    }
    
    console.log('No main application page found for logout');
  } catch (error) {
    console.error('Error during multiple pages logout:', error);
  }
}

/**
* Handle logout confirmation by waiting and checking page title
*/
private async handleLogoutConfirmation(page: Page): Promise<void> {
  try {
    console.log('Waiting 5 seconds for logout to complete...');
    await page.waitForTimeout(5000);
    
    const pageTitle = await page.title().catch(() => '');
    console.log(`Current page title: "${pageTitle}"`);
    
    if (pageTitle.toLowerCase().includes('logon')) {
      console.log('Logout successful - redirected to logon page');
    } else {
      console.log('Logout may not have completed - page title does not contain "Logon"');
    }
  } catch (error) {
    console.error('Error checking logout confirmation:', error);
  }
}
}
// Set the custom world constructor
setWorldConstructor(CustomWorld);
// Set the default timeout for steps
setDefaultTimeout(DEFAULT_TIMEOUT);
