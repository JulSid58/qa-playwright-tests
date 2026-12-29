# Playwright API and UI tests (legacy)

The actively maintained version of these examples is in my [QA Automation Portfolio](https://github.com/JulSid58/qa-automation-portfolio/tree/main/playwright). Start there for the current test coverage and setup.

This repository retains the earlier project for reference. Its routine API and UI checks use environment variables rather than hardcoded credentials and URLs.

## Setup

Use only a dedicated, authorized test or staging environment.

```bash
npm ci
cp .env.example .env
# Fill in your own authorized test environment and credentials
set -a
source .env
set +a
npx playwright install
npx playwright test
```

The default test run excludes the old high-volume registration scripts and incomplete Appium experiment. Those files are retained for reference, not part of the runnable suite. Never use production endpoints or real customer accounts. Do not commit the local .env file.
