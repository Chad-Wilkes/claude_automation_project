# theCaseWork UI tests

Automated UI tests for theCaseWork (https://app.thecasework.com/) using WebdriverIO v10, Mocha, JavaScript (ES modules), the Page Object Model and Chrome.

## What is tested

- Sidebar Navigation (`test/specs/navTest.js`)
- Clients / 3rd Parties search (`test/specs/clientsTest.js`)
- Cases search and views (`test/specs/casesTest.js`)
- Insights (`test/specs/insightsTest.js`)

The tests cover Jira test cases MTQA-6715 to MTQA-6742. Each test title starts with its Jira key.

## Setup

1. Install Node.js and Google Chrome.
2. Run `npm install`.
3. Create `test/pageobjects/creds.js` with a valid QA login. This file is git-ignored and must never be committed:

```js
export const TEST_USER = 'your-username'
export const TEST_PASS = 'your-password'
```

## Run the tests

- All specs: `npm run wdio`
- One spec: `npx wdio run ./wdio.conf.js --spec ./test/specs/navTest.js`

## Project layout

- `wdio.conf.js` - WebdriverIO configuration
- `test/pageobjects/` - one class per page, holding its elements and actions
- `test/specs/` - the tests, which only call page object methods and assert results

## Notes

- The tests are read-only. They do not create, edit or delete any data, and they restore the app to the state they found it in.
- MTQA-6723 and MTQA-6727 expect an empty-state message after a search with no matches. The app shows none, so those tests check that no rows and no error appear.
- The test plan names the environment "MTECH QA - Scale", and the app shows the account "MTECH QA - Growth" after login. The test plan treats these as separate things, and the tests do not depend on either name.
- The tickets say "Chrome macOS". These tests were run on Chrome on Windows.
