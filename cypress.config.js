const { defineConfig } = require("cypress");

module.exports = defineConfig({
  pageLOad:5000,
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    beseurl:'https://www.amazon.in/ref=nav_logo'
  },
});
