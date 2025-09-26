const report = require('multiple-cucumber-html-reporter');

report.generate({
  jsonDir: 'reports',  // Directory containing the cucumber JSON report
  reportPath: 'reports/html',  // Output directory for the HTML report
  reportName: 'Playwright Automation Report',
  hideMetadata: true,
  disableLog: true,
  // Specify the JSON file pattern
  filePattern: 'cucumber-report.json',
  customData: {
    title: 'Run info',
    data: [
      { label: 'Project', value: 'Custom project' },
      { label: 'Release', value: '1.2.3' },
      { label: 'Cycle', value: 'B11221.34321' }
    ],
  },
});