# SauceDemo QA Homework

Manual test design, exploratory testing and Playwright (TypeScript) UI automation for https://www.saucedemo.com/.

## Contents

| File | Purpose |
|---|---|
| `ManualTestCases.feature` | Part 1: Gherkin scenarios (1 positive, 2 negative, 1 edge) |
| `BugReport.md` | Part 2: defect report |
| `tests/purchase.spec.ts` | Part 3: end-to-end purchase scenario |
| `src/pages/` | Page objects (Login, Inventory, Cart, Checkout) |
| `src/data/` | Test data (customer details) |
| `playwright.config.ts` | Playwright config (base URL, reporters, `data-test` test id) |

## Setup

Requires Node.js 18+.

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npm test              # headless
npm run test:headed   # watch the browser
npm run report        # open the HTML report
npm run typecheck     # TypeScript check
```

Override the site with `BASE_URL=https://... npm test`.

## Design decisions

- **Credentials are read from the login page** at runtime (`LoginPage.readCredentials`), because they can change. Nothing is hardcoded.
- **Page Object Model**: selectors and page behaviour live in `src/pages`; the test reads as the business flow.
- **Highest/lowest price** is computed from the parsed numeric prices (not from text or position), so it survives catalogue changes.
- **`data-test` attributes** are used as locators via Playwright's `getByTestId`, with role-based locators for buttons.
- **Auto-waiting assertions** (`expect`, `expect.poll`) are used instead of fixed sleeps.
- Each test starts in a fresh browser context, so tests are independent.

## Notes

- The "cart is empty" check verifies both the missing cart badge and an empty `/cart.html` list.
