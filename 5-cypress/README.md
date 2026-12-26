# Cypress Tests: Swag Labs

Eight end-to-end tests for the core purchase flow, written with the **Page Object Model**.

```
cypress/
  pages/      LoginPage, InventoryPage, CheckoutPage   (selectors live here, nowhere else)
  e2e/        login.cy.js, cart.cy.js, checkout.cy.js  (tests read like the test cases)
  fixtures/   users.json                               (the public demo accounts)
```

| Spec | Test cases |
|---|---|
| `login.cy.js` | TC-01 valid login, TC-02 wrong password, TC-05 locked-out account |
| `cart.cy.js` | TC-08 add item, TC-09 remove item, TC-12 sort by price |
| `checkout.cy.js` | TC-13 first name required, TC-15 and TC-16 totals and order confirmation |

All selectors use the store's `data-test` attributes, so styling changes do not break the tests.

## Run it
Needs Node.js 18 or newer.
```bash
npm install
npm test          # headless run
npm run open      # interactive runner
```
