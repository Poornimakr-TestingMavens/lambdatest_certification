# Playwright HyperExecute Input Form Tests

This repository contains Playwright tests for the LambdaTest Selenium Playground Input Form. Tests are configured to run on HyperExecute Cloud Grid in parallel on multiple environments.

---

## Prerequisites

- Node.js v22+
- NPM
- Playwright
- LambdaTest account with valid credentials

---

## Setup (Gitpod / Local)

### Using Gitpod (Recommended)

1. Open this repository in Gitpod: [https://gitpod.io/#<YOUR_REPO_URL>](https://gitpod.io/#<YOUR_REPO_URL>)
2. Gitpod will automatically:
   - Install dependencies (`npm ci`)
   - Install Playwright browsers (`npx playwright install`)
   - Open VS Code environment with Playwright extension

### Locally

1. Clone the repository:
```bash
git clone <YOUR_REPO_URL>
cd <repo_folder>
Install dependencies:

bash
Copy code
npm ci
Install Playwright browsers:

bash
Copy code
npx playwright install
Environment Variables
Create a .env file in the root directory with the following:

env
Copy code
BASE_URL=https://www.lambdatest.com/selenium-playground
LT_USERNAME=your_lambdatest_username
LT_ACCESS_KEY=your_lambdatest_access_key
BASE_URL – URL of LambdaTest Selenium Playground.

LT_USERNAME & LT_ACCESS_KEY – Your LambdaTest credentials.

Running Tests
Run all tests locally
bash
Copy code
npx playwright test
Run tests on HyperExecute Cloud Grid
Ensure your .env is configured.

Execute via HyperExecute YAML:

bash
Copy code
npx hyperexecute run hyperexecute.yml
Tests will run in parallel on:

Windows 10 Chrome (latest)

Linux Chrome (latest)

Artifacts
All test artifacts are saved in the .artifacts folder:

Videos: .artifacts/videos

Screenshots: .artifacts/screenshots

HTML Report: .artifacts/html-report

Logs: .artifacts/logs

Artifacts are also available for download via the HyperExecute dashboard after the run.

Test Details
Tests validate Input Form Submission.

At least 3 locators are used:

page.getByText()

locator('#id')

locator('//xpath')

Base URL is injected via environment variable.

Form data is filled using Page Object Model for maintainability.

