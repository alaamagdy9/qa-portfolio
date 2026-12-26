# Test Plan: Swag Labs (SauceDemo) Web Store

| | |
|---|---|
| **Application** | Swag Labs, https://www.saucedemo.com (a public demo store built for testing practice) |
| **Author** | Alaa Magdy Ahmed Youssef |
| **Version** | 1.0, December 2026 |

## 1. Objective
Verify that a customer can log in, browse products, manage a cart and complete a checkout, and that the store rejects invalid input with a clear message.

## 2. Scope

**In scope**
- Login and logout, including invalid and locked-out accounts
- Product list: content and sorting
- Cart: add, remove, item count badge
- Checkout: customer information form, order overview totals, order confirmation
- Access control: pages that require login

**Out of scope**
- Real payment processing (the store does not take payment)
- Performance and load testing
- Accessibility audit
- Browsers other than Chrome

## 3. Test approach

| Type | How |
|---|---|
| Functional testing | Manual test cases in [2-test-cases.md](2-test-cases.md), written from the store's visible behaviour |
| Negative testing | Empty fields, wrong credentials, a locked account |
| Regression | The core purchase flow is automated in Cypress ([5-cypress](5-cypress)) so it can be re-run on every change |
| Exploratory | Session with the `problem_user` account, findings in [3-bug-reports.md](3-bug-reports.md) |

## 4. Test data

| Account | Purpose |
|---|---|
| `standard_user` | Happy path |
| `locked_out_user` | Locked account message |
| `problem_user` | Exploratory session, known faulty behaviour |

The password for all accounts is shown on the store's own login page.

## 5. Environment
- Chrome (latest), macOS
- Cypress 13 for automation

## 6. Entry and exit criteria

**Entry:** the store loads and the login page is reachable.

**Exit:**
- Every test case has been executed and marked Pass or Fail
- Every failure has a bug report with steps, expected and actual result
- The Cypress suite passes against `standard_user`

## 7. Risks

| Risk | Mitigation |
|---|---|
| The demo store changes without notice | Selectors use `data-test` attributes, which are the most stable hooks the store offers |
| Shared public environment, data can reset | Tests do not depend on data left by earlier runs |
