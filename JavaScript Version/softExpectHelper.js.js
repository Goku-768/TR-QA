const path = require('path');

/**
 * @param {Function} assertionFunc - The assertion to evaluate
 * @param {Error[]} errors - Array to collect failed assertions
 * @param {import('@playwright/test').Page} page - Playwright page instance
 * @param {string} message - Custom error message
 * @param {import('@cucumber/cucumber').IWorld} worldContext - Cucumber World context
 */
async function softExpect(assertionFunc, errors, page, message, worldContext) {
  try {
    await assertionFunc();
  } catch (e) {
    const error = e;
    
    // Capture screenshot on failure
    const screenshotBuffer = await page.screenshot();

    // Attach screenshot to Cucumber report
    if (worldContext && typeof worldContext.attach === 'function') {
      await worldContext.attach(screenshotBuffer, 'image/png');
    }

    // Add custom message
    error.customMessage = message;
    errors.push(error);
  }
}

/**
 * Throws combined error if any soft assertions failed
 * @param {Error[]} errors
 */
function assertAll(errors) {
  if (errors.length > 0) {
    const message = `Soft assertion failed:\n` +
      errors.map((e, i) => `${i + 1}. ${e.customMessage}`).join('\n');

    const error = new Error(message);
    error.stack = ''; // Clean stack trace
    throw error;
  }
}

module.exports = { softExpect, assertAll };
