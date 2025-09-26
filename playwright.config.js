// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  retries:1,
  workers:2,

  timeout: 40000,
  expect:{
    timeout: 40000
  },
  reporter:'html',

  use: {
   
  browserName:'chromium',
  headless : false,
  },

});

