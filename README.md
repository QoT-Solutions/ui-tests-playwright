# UI Tests – Playwright Framework

A reusable, layered Playwright framework for UI automation. Tests are **data-driven**, use **flows** for business logic, and **Page Object Model (POM)** for selectors and actions.

## High-level architecture

```
Tests (specs)     →  call Flows    →  call POMs    →  interact with the app
     ↓                    ↓                ↓
  Validations         No selectors    Locators + actions
  (expect only)       No assertions   (fill, click, etc.)
```

| Layer | Purpose | Example |
|-------|--------|--------|
| **Tests** | Run flows, perform assertions only. No selectors or direct page actions. | `await loginFlow({ page, credentials });` then `expect(dashboardPage.bankingLocator).toBeVisible()` |
| **Flows** | User journeys: orchestrate POM methods. No locators, no `page.*` calls. | `loginFlow`, `openProfileFlow`, `goBackFlow` |
| **POM (pages)** | Locators and actions per screen. Optional `ready()` to wait for the page. No assertions. | `LoginPage`, `DashboardPage` |
| **Config** | Centralized URLs and env-related values. | `config/urls.ts` |
| **Test data** | JSON used for data-driven tests (e.g. credentials). | `testdata/customer-portal.json` (gitignored); use `customer-portal.example.json` as template. |

## Project structure

```
ui-tests/
├── config/
│   └── urls.ts              # Base URLs (no hardcoded URLs in tests/flows)
├── flows/
│   ├── login.flow.ts        # Login user journey
│   └── dashboard.flow.ts    # Dashboard journeys (e.g. open profile, go back)
├── pages/
│   ├── login.page.ts        # Login page: locators + enterEmail, enterPassword, clickSignIn, ready()
│   └── dashboard.page.ts    # Dashboard: locators + openMenu, openProfile, goBack, ready()
├── testdata/
│   ├── customer-portal.example.json   # Template (safe to commit)
│   ├── customer-portal.json           # Real data (gitignored)
│   └── README.md                      # How to create/use test data
├── tests/
│   └── customer-portal-login.spec.ts  # Data-driven spec: loads JSON, runs flows, asserts
├── playwright.config.ts
└── README.md
```

## How to run tests

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up test data**  
   Copy the example and add your credentials (see [Test data](#test-data)):
   ```bash
   cp testdata/customer-portal.example.json testdata/customer-portal.json
   ```
   Edit `testdata/customer-portal.json` with real email, password, and `expectedDisplayName`.

3. **Run tests**
   ```bash
   npx playwright test
   ```
   Or for one spec / one browser:
   ```bash
   npx playwright test customer-portal-login --project=chromium
   ```

## Test data

- **Source:** `testdata/customer-portal.json` (not committed; in `.gitignore`).
- **Template:** `testdata/customer-portal.example.json` shows the required shape.
- **Format:** A `users` array; each item has `email`, `password`, and `expectedDisplayName`. One test run is executed per user.

See `testdata/README.md` for the exact JSON structure and security notes.

## Adding a new test

1. **URLs** – Add any new base URL in `config/urls.ts`.
2. **POM** – Add a page class in `pages/` with locators and actions (object-style params, `ready()` if needed).
3. **Flow** – Add a flow in `flows/` that calls POM methods only (no selectors, no assertions).
4. **Test data** – If needed, add or extend a JSON file (and an `.example.json` template).
5. **Spec** – In `tests/`, call flows and use `expect()` on locators exposed by POMs (e.g. `dashboardPage.bankingLocator`). Use `test.step()` for clarity.

## Conventions

- **Object-style parameters:** e.g. `enterEmail({ email }: { email: string })`.
- **Page readiness:** Use `await somePage.ready()` in flows after navigation or before using the page.
- **Assertions:** Only in specs; flows and POMs do not use `expect`.
- **Waits:** Use `locator.waitFor({ state: 'visible' })` when you need an explicit wait (e.g. in a test step or in POM `ready()`).
