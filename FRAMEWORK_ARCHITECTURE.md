# TR-QA-TEST Automation Framework Architecture

## Table of Contents
1. [Overview](#overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Core Components](#core-components)
5. [Configuration](#configuration)
6. [Testing Patterns](#testing-patterns)
7. [Execution Flow](#execution-flow)
8. [Reporting](#reporting)
9. [Best Practices](#best-practices)
10. [Getting Started](#getting-started)

## Overview

The TR-QA-TEST framework is a robust automation testing solution built using **Playwright** and **Cucumber.js** with **TypeScript**. It follows the **Behavior-Driven Development (BDD)** approach and implements the **Page Object Model (POM)** design pattern for testing a trading/reporting web application.

### Key Features
- ✅ **BDD Testing** with Cucumber.js and Gherkin syntax
- ✅ **Cross-browser Support** (Chrome, Firefox, Safari)
- ✅ **Parallel Test Execution** with configurable workers
- ✅ **Page Object Model** for maintainable code
- ✅ **Soft Assertions** for comprehensive test coverage
- ✅ **Advanced Reporting** with screenshots and HTML reports
- ✅ **Frame/iFrame Handling** for complex web applications
- ✅ **TypeScript Support** for type safety and IDE features

## Technology Stack

| Component | Technology | Version |
|-----------|------------|---------|
| **Test Runner** | Cucumber.js | ^11.3.0 |
| **Browser Automation** | Playwright | ^1.56.1 |
| **Programming Language** | TypeScript | ^5.9.3 |
| **Runtime** | Node.js | - |
| **Compiler** | ts-node | ^10.9.2 |
| **Reporting** | multiple-cucumber-html-reporter | ^3.9.2 |
| **Soft Assertions** | soft-assert | ^0.2.7 |

## Project Structure

```
TR-QA-TEST/
├── 📋 Configuration Files
│   ├── cucumber.js              # Cucumber test runner configuration
│   ├── playwright.config.js     # Playwright browser settings
│   ├── tsconfig.json           # TypeScript compilation settings
│   ├── package.json            # Dependencies and scripts
│   └── JenkinsFile             # CI/CD pipeline configuration
│
├── 📝 Test Specifications (BDD)
│   └── Features/
│       ├── *.feature           # Gherkin test scenarios
│       │   ├── EMIR.feature
│       │   ├── General.feature
│       │   ├── MIFIR.feature
│       │   └── MIFIR_Resubmission.feature
│       ├── Step_Definitions/    # Step implementations
│       │   ├── HTOSteps.ts
│       │   └── MifirFunctionality.ts
│       └── support/            # Test hooks and setup
│           └── hooks.ts
│
├── 🏛️ Page Object Model
│   └── PageObjects/
│       ├── BasePage.ts         # Base page with common functionality
│       ├── LoginPage.ts        # Login page actions and elements
│       ├── HomePage.ts         # Home page actions and elements
│       ├── HomePage2.ts        # Extended home page functionality
│       ├── GlobalPages.ts      # Global page elements
│       ├── page.ts            # Page utilities
│       └── POManager.ts        # Page object factory/manager
│
├── 🛠️ Utilities & Helpers
│   ├── Helper/
│   │   └── report.ts          # Custom report generation
│   ├── utils/
│   │   └── testData.json      # Test data configuration
│   └── softExpectHelper.ts    # Soft assertion implementation
│
├── 📊 Reports & Output
│   ├── reports/               # Generated test reports
│   │   ├── cucumber-report.html
│   │   ├── cucumber-report.json
│   │   └── html/             # Detailed HTML reports
│   └── output.json           # Test execution output
│
└── 🔄 Legacy/Alternative Versions
    └── JavaScript Version/    # JavaScript implementation (legacy)
```

## Core Components

### 1. BDD Layer (Cucumber Integration)

#### Feature Files
Test scenarios written in **Gherkin syntax** for business-readable specifications:

```gherkin
@General
Feature: General TR Test Cases

Background: Prerequisites
    Given User is able to Login

Scenario: DropDown Options
    When HomePage is displayed
    Then Regime Dropdown Options must be as expected
```

#### Step Definitions
TypeScript implementations of Gherkin steps in `Features/Step_Definitions/`:

```typescript
Given('User is able to Login', { timeout: 10 * 1000 }, async function () {
  const loginPage: LoginPage = getLoginPage();
  await loginPage.goTo();
  await loginPage.loginFunction(dataSet.clientID, dataSet.userName, dataSet.password);
});
```

### 2. Page Object Model (POM)

#### Page Object Manager
Centralized factory for managing page objects:

```typescript
export class POManager {
  public loginPage: LoginPage;
  public homePage: HomePage;
  
  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
    this.homePage = new HomePage(page);
  }
}
```

#### Page Classes
Each page extends `BasePage` and encapsulates:
- **Element Locators**: Playwright locators for UI elements
- **Action Methods**: Business logic and user interactions
- **Frame Handling**: Specialized iframe interactions

### 3. Custom World (Browser Management)

The `CustomWorld` class extends Cucumber's World to provide:

```typescript
class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  errors: Error[] = [];

  async init(): Promise<void> {
    this.browser = await this.initializeBrowser();
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    init(this.page); // Initialize page objects
  }
}
```

### 4. Custom Soft Assertion Framework vs Playwright's Built-in

The framework implements a **custom soft assertion system** instead of using Playwright's built-in `expect.soft()` for several important reasons:

#### **Why Custom Soft Assertions?**

**🎯 Cucumber Integration Compatibility**
- Playwright's `expect.soft()` is designed for Playwright Test Runner, not Cucumber
- Custom implementation integrates seamlessly with Cucumber's World context
- Enables proper error collection across Cucumber scenarios

**📸 Enhanced Screenshot Capture**
```typescript
async function softExpect(
  assertionFunc: () => Promise<void>,
  errors: Error[],
  page: Page,
  message: string,
  worldContext: IWorld
): Promise<void> {
  try {
    await assertionFunc();
  } catch (e) {
    // Automatic screenshot capture on failure
    const screenshotBuffer = await page.screenshot();
    // Attach to Cucumber report via World context
    await worldContext.attach(screenshotBuffer, 'image/png');
    error.customMessage = message;
    errors.push(error);
  }
}
```

**🔧 Custom Error Handling & Reporting**
- **Clean Error Messages**: Removes stack traces for cleaner reporting
- **Custom Messages**: Business-friendly error descriptions
- **Cucumber Report Integration**: Screenshots automatically attached to scenarios
- **Batch Assertion Reporting**: All failures collected and reported together

**⚖️ Playwright's expect.soft() Limitations in Cucumber Context**
```typescript
// Playwright's approach (doesn't work well with Cucumber)
await expect.soft(locator).toHaveText('Expected');
expect(test.info().errors).toHaveLength(0); // test.info() not available in Cucumber

// Custom approach (Cucumber-compatible)
await softExpect(() => expect(locator).toHaveText('Expected'), 
  this.errors, this.page, 'Business-friendly message', this);
assertAll(this.errors); // Works with Cucumber World
```

#### **Benefits of Custom Implementation**

| Feature | Custom Implementation | Playwright expect.soft() |
|---------|----------------------|---------------------------|
| **Cucumber Integration** | ✅ Full support | ❌ Limited compatibility |
| **Screenshot Automation** | ✅ Auto-capture & attach | ❌ Manual implementation needed |
| **Custom Error Messages** | ✅ Business-friendly | ✅ Basic support |
| **Batch Reporting** | ✅ Collect all failures | ✅ Available |
| **World Context Access** | ✅ Full access | ❌ Not available |
| **Report Integration** | ✅ Seamless Cucumber reports | ❌ Requires additional setup |

## Configuration

### Cucumber Configuration (`cucumber.js`)

```javascript
module.exports = {
  default: {
    parallel: 2,  // Parallel execution workers
    paths: ["Features/*.feature"],
    requireModule: ["ts-node/register"],
    require: [
      "Features/Step_Definitions/*.ts",
      "Features/support/hooks.ts"
    ],
    format: [
      "progress-bar",
      "json:reports/cucumber-report.json",
      "html:reports/cucumber-report.html"
    ]
  }
};
```

### Playwright Configuration (`playwright.config.js`)

```javascript
export default defineConfig({
  testDir: './tests',
  retries: 1,
  workers: 2,
  timeout: 40000,
  expect: { timeout: 40000 },
  reporter: 'html',
  use: {
    browserName: 'chromium',
    headless: false,
  }
});
```

### Package Scripts

```json
{
  "scripts": {
    "hto": "npx cucumber-js --config cucumber.js --tags \"@avc\"",
    "test": "npm run hto && npm run post-test",
    "test:single": "npx cucumber-js --config cucumber.js --tags \"@First\" --parallel 1",
    "parallel-two": "npx cucumber-js --config cucumber.js --tags \"@First or @Second\" --parallel 2",
    "post-test": "npx ts-node ./Helper/report.ts",
    "dry-run": "npx cucumber-js --dry-run"
  }
}
```

## Testing Patterns

### 1. Frame-based Application Testing

The application heavily uses iframes, handled through specialized methods:

```typescript
async waitForFrame(): Promise<void> {
  await this.page.waitForSelector('iframe[name="TzarFrame"]');
  this.frameLocator = this.page.frameLocator('iframe[name="TzarFrame"]');
  
  // Initialize frame-specific locators
  this.runBtn = this.frameLocator.locator('#WebControl2_RUNBUT');
  this.tableHeaders = this.frameLocator.locator("div#WebControl3_STAGRID tr th");
}
```

### 2. Data-Driven Testing

Test data is externalized and managed centrally:

```json
{
  "userName": "mmm",
  "clientID": "TIWEALTHINT",
  "password": "q1qqq",
  "regime": "MIFIR   "
}
```

### 3. Tag-based Test Execution

Tests are organized using Cucumber tags for selective execution:

```gherkin
@General
Feature: General TR Test Cases

@First
Scenario: DropDown Options
```

### 4. Dynamic Element Handling

Framework handles dynamic tables and data validation:

```typescript
Then('Numbers should match between columns', async function () {
  const numberOfRows = await homePage2.tableRows.count();
  for (let rowIndex = 2; rowIndex < numberOfRows; rowIndex++) {
    const row = homePage2.tableRows.nth(rowIndex);
    // Dynamic validation logic
  }
});
```

## Execution Flow

### 1. Test Initialization
```
📋 Cucumber reads feature files and configuration
📱 CustomWorld initializes browser and page objects
🔗 Page Object Manager creates page instances
📊 Test data is loaded from JSON files
```

### 2. Test Execution
```
🎯 Cucumber executes scenarios based on tags
👤 Step definitions interact with page objects
🔍 Soft assertions collect failures without stopping
📸 Screenshots captured on assertion failures
```

### 3. Cleanup and Reporting
```
🔄 Browser and pages are closed automatically
📈 JSON and HTML reports are generated
📊 Custom report enhancement via Helper/report.ts
📁 Screenshots attached to failure reports
```

## Reporting

### Multi-layer Reporting Strategy

1. **Cucumber JSON Reports**: Raw execution data in `reports/cucumber-report.json`
2. **HTML Reports**: User-friendly interface in `reports/cucumber-report.html`
3. **Enhanced HTML Reports**: Custom styling and data in `reports/html/`
4. **Screenshot Attachments**: Automatic failure documentation

### Report Configuration

```typescript
// Helper/report.ts
report.generate({
  jsonDir: 'reports',
  reportPath: 'reports/html',
  reportName: 'Playwright Automation Report',
  hideMetadata: true,
  disableLog: true,
  filePattern: 'cucumber-report.json',
  customData: {
    title: 'Run info',
    data: [
      { label: 'Project', value: 'Custom project' },
      { label: 'Release', value: '1.2.3' },
      { label: 'Cycle', value: 'B11221.34321' }
    ]
  }
});
```

## Best Practices

### 1. Code Organization
- ✅ Follow Page Object Model consistently
- ✅ Keep step definitions focused and reusable
- ✅ Separate test data from test logic
- ✅ Use meaningful naming conventions

### 2. Element Handling
- ✅ Use stable locators (IDs, data attributes)
- ✅ Implement explicit waits for dynamic content
- ✅ Handle frame switching properly
- ✅ Use soft assertions for comprehensive validation

### 3. Test Design
- ✅ Write clear, business-readable scenarios
- ✅ Use Background for common setup steps
- ✅ Implement proper error handling
- ✅ Keep scenarios independent and atomic

### 4. Maintenance
- ✅ Regular update of dependencies
- ✅ Consistent code formatting with TypeScript
- ✅ Comprehensive error logging
- ✅ Regular review of test data and locators

## Getting Started

### Prerequisites
- Node.js (v14+)
- NPM or Yarn
- Git

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd TR-QA-TEST
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Update test data**:
   Edit `utils/testData.json` with appropriate credentials

### Running Tests

1. **Run all tests**:
   ```bash
   npm run test
   ```

2. **Run specific tag**:
   ```bash
   npm run test:single
   ```

3. **Run in parallel**:
   ```bash
   npm run parallel-two
   ```

4. **Dry run (validation)**:
   ```bash
   npm run dry-run
   ```

### Viewing Reports

After test execution, reports are available in:
- `reports/cucumber-report.html` - Basic HTML report
- `reports/html/index.html` - Enhanced HTML report with custom styling

---

## Framework Benefits

### ✅ Maintainability
- **Page Object Pattern**: Centralized element management reduces maintenance overhead
- **BDD Approach**: Business-readable scenarios improve collaboration
- **TypeScript**: Strong typing catches errors early and improves IDE support

### ✅ Scalability
- **Parallel Execution**: Configurable worker threads reduce execution time
- **Modular Design**: Easy addition of new pages, features, and test scenarios
- **Tag-based Execution**: Flexible test suite organization and selective running

### ✅ Reliability
- **Soft Assertions**: Complete test coverage per scenario without early termination
- **Frame Handling**: Robust iframe interaction for complex applications
- **Comprehensive Reporting**: Detailed failure analysis with screenshots and logs

### ✅ Developer Experience
- **IDE Support**: Full TypeScript intellisense and debugging capabilities
- **Clear Structure**: Logical organization makes onboarding easier
- **Flexible Configuration**: Easy environment and browser switching

---

*This document serves as a comprehensive guide to understanding and working with the TR-QA-TEST automation framework. For specific implementation details, refer to the source code and inline comments.*