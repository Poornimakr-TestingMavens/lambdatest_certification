import { defineConfig, devices, chromium } from '@playwright/test';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config(); 
(async () => {
  const LT_USERNAME = process.env.LT_USERNAME;
  const LT_ACCESS_KEY = process.env.LT_ACCESS_KEY;
  const LT_GRID_URL = `wss://${LT_USERNAME}:${LT_ACCESS_KEY}@cdp.lambdatest.com/playwright?capabilities=`;
  const capabilities = {
    browserName: 'Chrome',
    browserVersion: 'latest',
    'LT:Options': {
      platform: 'Windows 10',
      build: 'Playwright 102 Assignment',
      name: 'Playwright Parallel Execution',
      project: 'LambdaTest Certification',
      user: LT_USERNAME,
      accessKey: LT_ACCESS_KEY,
      console: true,
      network: true,
      video: true,
      tunnel: false,
    },
  };
  const wsEndpoint = `${LT_GRID_URL}${encodeURIComponent(JSON.stringify(capabilities))}`;
  console.log('\n Full LambdaTest WebSocket URL:\n', wsEndpoint, '\n');

  const browser = await chromium.connect(wsEndpoint);
  const page = await browser.newPage();
  await page.goto(process.env.BASE_URL!);
  console.log('Page Title:', await page.title());
  await browser.close();
})();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [
    ['html', { outputFolder: path.join('.artifacts', 'html-report'), open: 'never' }],
  ],
  use: {
    trace: 'on',
    screenshot: 'on',
    video: 'on',
  },
  globalSetup: require.resolve('./global-setup'),
  globalTeardown: require.resolve('./global-teardown'),

});
