# CLAUDE.md

Guidance for Claude Code when working in this project.

## Project

Automated UI tests for **theCaseWork** (https://app.thecasework.com/) using **WebdriverIO v10 + Mocha**, JavaScript (ES modules), **Page Object Model**, Chrome. This is a school project ("AI Automating a Project").

Components under test (4 new ones, separate from the earlier Login, Case Types, Audit History and Account dropdown tests):

1. Sidebar Navigation
2. Clients / 3rd Parties – Search
3. Cases – Search and Views
4. Insights

Test cases live in Jira project **MTQA**, issues **MTQA-6715 to MTQA-6742** (28 cases). The test plan is the Google Doc "TCW Test Plan and Jira Test Cases - Navigation, Clients, Cases, Insights (v2)".

## Commands

- Run everything: `npm run wdio`
- Run one spec: `npx wdio run ./wdio.conf.js --spec ./test/specs/navTest.js`
- Install dependencies: `npm install`

## Project layout

- `wdio.conf.js` – config (specs glob is `./test/specs/**/*.js`, Mocha, spec reporter).
- `test/pageobjects/` – one class per page, extends `BasePage` (`base.js`), exported as `export default new ClassName()`.
- `test/specs/` – spec files named `<area>Test.js` (for example `navTest.js`, `clientsTest.js`, `casesTest.js`, `insightsTest.js`).
- New page objects: `nav.js`, `clients.js`, `cases.js`, `insights.js`.

## Code conventions (match the existing files)

- Page objects use getters for elements (`get btnSubmit () { return $('...') }`) and `async` methods for actions.
- **Spec files must not contain element actions or selectors.** No `.click()`, `.setValue()`, `.clearValue()`, `$()` or `$$()` in a spec. Every click, typing or other action on an element is an `async` method in the page object (`SideNav.clickCasesLink()`, `ClientsPage.searchFor(name)`), and every element is a getter there. Specs only call those methods and write `expect` assertions on page object getters. Page-level calls such as `browser.maximizeWindow()`, `browser.keys('Escape')`, `browser.back()` and `expect(browser).toHaveUrl(...)` are allowed in specs. When a test needs a new action, add the method to the page object first, then call it from the spec.
- Start the first `it` of every spec file with `await browser.maximizeWindow()`. Tests fail when the window is not maximized.
- Import `$` / `expect` from `@wdio/globals`. Always `await` every command. No `browser.pause()`; rely on WebdriverIO auto-waiting and `expect-webdriverio` matchers.
- Specs use `describe` / `it`. Put the Jira key at the start of each test title, for example `it('MTQA-6715 should open the Cases page from the sidebar', ...)`, so every test traces back to its ticket.
- **Every step of every Jira test case must be automated.** Keep test steps in the same order as the ticket's Test Steps and assert each item in its Expected Test Step Results.
- Four tickets (MTQA-6723, 6727, 6738, 6740) are still marked Manual in Jira until their expected results are recorded. Automate them once those are confirmed.

## Coding level and style (from the earlier project this was cloned from)

The existing code in `test/` is beginner-to-intermediate and deliberately simple. Match it by default. The student (the project owner) must be able to read, understand and explain every line of this project, for example to an instructor.

Improvements that simplify or strengthen the automation are welcome, such as a shared login step, a reusable sidebar page object, a small search helper, or a better wait. Follow these rules:

- Suggest the change and explain it in plain language first: what problem it solves, what the code does step by step, and what the simpler alternative would be. Wait for the student to agree before adding it.
- Keep each improvement small and use only features already in the project's style (classes, getters, `async` / `await`, simple functions). Do not add TypeScript, extra libraries, decorators, custom test runners or deep inheritance.
- Add a one-line comment above any new pattern the student has not seen before, saying what it is for.
- After making a change, give a short "how to explain this" summary the student could say out loud.
- If the student says they do not understand something, rewrite it more simply instead of explaining it more.

Level:

- Plain `class` page objects with getters and `async` methods. ES module `import` / `export default`. `async` / `await`, `const`, template literals and simple `for` loops are all in use.
- Small helper methods that take a parameter are fine (`headerCell(headerName)`, `savedCaseType(name)`).
- Constants for repeated values go at the top of the spec file (for example `const NAME_MAX = 75`).
- Specs run in order and share one logged-in session. The first `it` logs in and later tests depend on it. (`loginTest.js` uses `beforeEach` instead because it tests the login page itself.) Leave comments out unless something is not obvious.

Format:

- 4-space indentation, single quotes, one blank line after `class X extends BasePage {` and between members.
- Imports at the top in this order: `@wdio/globals`, then page objects, then `creds.js` (for example `import LoginPage from '../pageobjects/login.js'`).
- Page objects: end `return` and `await` statements with a semicolon, `import` lines without one, and finish with `export default new ClassName();`.
- Specs: no semicolons. When an assertion wraps to a second line, indent the continuation 4 more spaces:
  ```js
  await expect(Page.element).toHaveText(
      expect.stringContaining('Some text'))
  ```

Naming:

- Files are camelCase: page objects like `auditHistory.js`, specs like `auditTest.js` (`<area>Test.js`).
- Page classes end in `Page` (`LoginPage`, `AuditHistoryPage`).
- Element getters are named by what they are: `btnSubmit`, `inputUsername`, `linkForgotPassword`, `auditHistoryTab`.
- Action methods start with `click` or a verb: `clickAccountDropdown()`, `login(username, password)`, `addCaseDataType(name)`.
- Getters used only as assertion targets end in `Expect`: `dashboardExpect`, `invalidLoginExpect`.
- Test titles start with `should` (after the Jira key). Use a meaningful `describe` name for each new spec. Some old specs reuse `'My Login application'` by copy and paste, so do not repeat that.

Assertions (the pattern used throughout):

- Check the element exists or is displayed, then check its text: `await expect(el).toBeExisting()` followed by `await expect(el).toHaveText(expect.stringContaining('...'))`.
- Other matchers already in use: `toBeDisplayed()`, `toBeDisabled()`, `.not.toBeExisting()`.
- Use `browser.keys('Escape')` or `browser.back()` to close a dialog or return, as the old tests do.

Things in the old code not to copy: duplicate methods (for example `clickAccountSettingsLink` and `headerCell` each appear twice in `auditHistory.js`), a missing closing bracket in a selector in `accounts.js`, inconsistent indentation inside some getters, and hashed class selectors.

## Selectors

Priority order:

1. `data-testid`, for example `$('[data-testid="vert-nav-cases"]')`
2. Accessible name or visible text, for example `$('aria/information')` or `$('button=Table')`
3. Role, for example `[role="tab"]`

Never use XPath, hashed or auto-generated class names (such as `.___5d8ji20` or `.f1c21dwh`) or auto-generated ids (such as `checkbox-r16`). The earlier code also uses Fluent UI component classes such as `span.fui-Tab__content=Audit History`. Those are stable, but use them only when no `data-testid`, accessible name or role works.

Known selectors:

- Sidebar: `vert-nav-collapse-button`, `vert-nav-dashboard`, `vert-nav-cases`, `vert-nav-recent-cases`, `vert-nav-clients-parties`, `vert-nav-templates`, `vert-nav-insights`, `vert-nav-account-settings`. The collapse button's label changes between "Collapse navigation" and "Expand navigation".
- Search box (Clients and Cases): `search-input`.
- Clients: `parties-create-button`, `parties-import-button`, `parties-admin-actions-button`.
- Cases: `cases-page-filters-button`, `cases-page-create-case-button`, `cases-page-admin-actions-button` (icon only, no text). Table and Board are tabs (role `tab`) with no test id.
- Information button on Clients and Cases: aria-label `information`, no test id.
- Insights tabs: `tab-insights-tabs-caseInsights`, `tab-insights-tabs-billableInsights`, `tab-insights-tabs-financialPerformance`.
- Insights filters: `case-type-filter-menu`, `time-period-filter-menu`, `rolling-days-filter-menu`.
- Page titles are plain `<span>` elements, not headings. Find them by text.

When unsure of a selector, check it in the live app before using it.

## Test data and credentials

- Credentials are secrets. They live in `test/pageobjects/creds.js`, which is git-ignored. Tests import `TEST_USER` and `TEST_PASS` from it.
- **Never read, open, print, log, commit or copy real credentials into any file, chat message, log or commit message.** Do not open `creds.js`. If a task seems to need the real values, ask the student to enter them.
- Before every commit and push, run `git status` and confirm that `creds.js` and any file containing a password are not staged.
- Log in once per spec file (first `it` or a `before` hook) with `LoginPage.homePage()` then `LoginPage.login(TEST_USER, TEST_PASS)`.
- The QA data is shared with other testers. Use the known records "Acme Corp" (client) and "Time traveling" (case). Assert on headers, labels, search behavior and internal consistency. Do not assert on fixed row counts or on other people's records.
- Tests must be read-only: do not create, edit, import or delete cases, clients or templates. Return the app to the state you found it in (expand a collapsed sidebar, restore toggles, close panels).

## Git

- Commit small and often with a clear message, for example `Add Clients page object and search tests`.
- Push to the GitHub remote after each meaningful step (the assignment requires multiple pushes).
- Do not commit `node_modules/`, `creds.js` or `.wdio/session/` (all are in `.gitignore`).
- Do not rewrite history or force-push.

## When a test fails

Read the error and re-check the selector in the live app before changing code. Fix the page object or the test; do not loosen an assertion just to make it pass. If the app behaves differently from the Jira ticket, tell the user, because the ticket or the app may be wrong.
