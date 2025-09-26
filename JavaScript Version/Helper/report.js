const report = require('multiple-cucumber-html-reporter');

report.generate({
  jsonDir: "test-results",
  reportPath: "test-results",
  reportName : "Playwright Automation Report",
  hideMetadata: true,
  disableLog :true,
  customData: {
    title: "Run info",
    data: [
      { label: "Project", value: "Custom project" },
      { label: "Release", value: "1.2.3" },
      { label: "Cycle", value: "B11221.34321" }
    ],
  },
});