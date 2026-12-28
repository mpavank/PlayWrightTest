import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 30000,//30sec

  testDir: './tests',
 //retries:2,

  fullyParallel:false,

  workers: 3,

  //reporter:'html',
  //reporter:'list',
  //reporter:'dot',
  //reporter:'line',

 reporter:[['allure-playwright',{outputFolder:'allure-results'}]],
  use: {
   // trace:'on',
    //trace:'retain-on-failure'
    screenshot:'on-first-failure'
   // video:'retain-on-failure'
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
   /* {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    */
  ],
});