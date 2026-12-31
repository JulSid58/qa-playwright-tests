# Playwright API and UI tests (legacy)

> **Start with the current [QA Automation Portfolio](https://github.com/JulSid58/qa-automation-portfolio).** This repository is an earlier iteration, kept for reference.

- [Current API and UI automation examples](https://github.com/JulSid58/qa-automation-portfolio/tree/main/playwright)
- [Standalone e-commerce UI tests](https://github.com/JulSid58/qa-automation-portfolio/tree/main/weekly-projects/playwright-ecommerce-ui)
- [Current portfolio CI runs](https://github.com/JulSid58/qa-automation-portfolio/actions)

## Legacy setup

Use only a dedicated, authorized test or staging environment. The routine API and UI checks use environment variables for service URLs and credentials.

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

The default configuration excludes the old high-volume registration scripts and incomplete Appium experiment. They are retained for historical reference, not part of the portfolio's runnable or verified examples. Do not execute those scripts, run against production, or use real customer accounts. Do not commit the local .env file.

For active development, test coverage, and reproducible examples, use the main portfolio linked above.
