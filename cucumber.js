module.exports = {
  default: {
    parallel:1,
    retry:1, // Change this number to control how many scenarios run in parallel
    paths: ["Features/*.feature"],
    requireModule : ["ts-node/register"],
    require:[
      "Features/Step_Defenitions/*.ts",
      "Features/support/hooks.ts"
    ],
    
    format: [
      "progress-bar",
      "json:reports/cucumber-report.json",
      "html:reports/cucumber-report.html"
    ],
    formatOptions: {
      snippetInterface: "async-await"
    },
    worldParameters: {
      ...process.env
    }
  }
};
