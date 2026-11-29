# OrangeHRM AI-Assisted Playwright Project

An end-to-end QA portfolio project for the OrangeHRM demo. It covers login, password reset, logout, employee search and creation, and employee personal details in Chromium.

## Run locally

From the repository root, use Node.js and npm:

```sh
npm ci
npx playwright install chromium
npm test
npx playwright show-report playwright-report
```

The suite uses the public OrangeHRM demo. Its availability and data can change. The published run recorded 25 passes and one failure linked to a documented product defect.

## What you can reuse

- Start with the [QA summary](artifacts/final/qa-summary.md) for the scope and published results.
- Follow the [traceability report](artifacts/final/traceability-report.md) from requirements to test cases and evidence.
- Reuse the [test templates](templates/) and [Playwright page objects](automation%20script/pages/) as starting points for another UI QA project.
