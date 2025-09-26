import path from 'path';
import { Page, TestInfo } from '@playwright/test';
import { IWorld } from '@cucumber/cucumber';

interface CustomError extends Error {
  customMessage?: string;
}

async function softExpect(
  assertionFunc: () => Promise<void> | void,
  errors: Error[],
  page: Page,
  message: string,
  worldContext : IWorld
): Promise<void> {
  try {
    await assertionFunc();
  } catch (e) {
    const error = e as CustomError;

    // Capture screenshot on failure
    const screenshotBuffer : Buffer  = await page.screenshot();
   
    // Attach screenshot to Allure report
    if (worldContext && typeof worldContext.attach === 'function') {
      await worldContext.attach(screenshotBuffer, 'image/png');

    }

    // Attach custom message and screenshot path to the error object (extend error object safely)
    error.customMessage = message;
    errors.push(error);
  }
}

function assertAll(errors: CustomError[]): void {
  if (errors.length > 0) {
    const message = `Soft assertion failed:\n` +
      errors.map((e, i) => `${i + 1}. ${e.customMessage}`).join('\n');

    // Create an error with a clean message
    const error = new Error(message);

    // Remove the stack trace for clean reporting
    error.stack = '';

    throw error;
  }
}

export { softExpect, assertAll };