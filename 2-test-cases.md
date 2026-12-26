# Test Cases: Swag Labs (SauceDemo)

All cases use `standard_user` unless the case says otherwise. The password is shown on the login page.

**Status key:** Pass / Fail / Not run. "Pass (Cypress)" means the automated suite in [5-cypress](5-cypress) ran it and it passed.

## Login

| ID | Title | Steps | Expected result | Priority | Status |
|---|---|---|---|---|---|
| TC-01 | Valid login | 1. Open the login page<br>2. Enter `standard_user` and the valid password<br>3. Click Login | The Products page opens and lists the inventory | High | Pass (Cypress, 26 Dec 2026) |
| TC-02 | Wrong password | 1. Enter `standard_user` and `wrong_pass`<br>2. Click Login | Error: "Epic sadface: Username and password do not match any user in this service". User stays on the login page | High | Pass (Cypress, 26 Dec 2026) |
| TC-03 | Empty username | 1. Leave Username empty, enter any password<br>2. Click Login | Error: "Epic sadface: Username is required" | Medium | Not run |
| TC-04 | Empty password | 1. Enter `standard_user`, leave Password empty<br>2. Click Login | Error: "Epic sadface: Password is required" | Medium | Not run |
| TC-05 | Locked-out account | 1. Enter `locked_out_user` and the valid password<br>2. Click Login | Error: "Epic sadface: Sorry, this user has been locked out." | High | Pass (Cypress, 26 Dec 2026) |
| TC-06 | Inventory requires login | 1. Without logging in, open `https://www.saucedemo.com/inventory.html` | User is sent to the login page with: "Epic sadface: You can only access '/inventory.html' when you are logged in." | High | Not run |

## Products and cart

| ID | Title | Steps | Expected result | Priority | Status |
|---|---|---|---|---|---|
| TC-07 | Product list content | 1. Log in | Six products shown, each with a name, description, price and an "Add to cart" button | Medium | Not run |
| TC-08 | Add one item | 1. Log in<br>2. Click "Add to cart" on Sauce Labs Backpack | Cart badge shows 1. The button changes to "Remove" | High | Pass (Cypress, 26 Dec 2026) |
| TC-09 | Remove item from the list | 1. Do TC-08<br>2. Click "Remove" on the same item | Cart badge disappears. The button returns to "Add to cart" | High | Pass (Cypress, 26 Dec 2026) |
| TC-10 | Cart lists every added item | 1. Add Backpack and Bike Light<br>2. Open the cart | Badge shows 2. Both items appear in the cart with quantity 1 and the same prices as on the list | High | Not run |
| TC-11 | Sort by name Z to A | 1. Choose "Name (Z to A)" | Products are in reverse alphabetical order | Medium | Not run |
| TC-12 | Sort by price low to high | 1. Choose "Price (low to high)" | Prices are in ascending order, the first is $7.99 | Medium | Pass (Cypress, 26 Dec 2026) |

## Checkout

| ID | Title | Steps | Expected result | Priority | Status |
|---|---|---|---|---|---|
| TC-13 | First name required | 1. Add an item, open the cart, click Checkout<br>2. Leave First Name empty, fill the other two fields<br>3. Click Continue | Error: "Error: First Name is required". User stays on the form | High | Pass (Cypress, 26 Dec 2026) |
| TC-14 | Postal code required | 1. As TC-13, but fill First and Last Name and leave Postal Code empty<br>2. Click Continue | Error: "Error: Postal Code is required" | High | Not run |
| TC-15 | Overview totals are correct | 1. Add Backpack ($29.99) and Bike Light ($9.99)<br>2. Check out with valid details | Item total shows $39.98. Total equals item total plus the tax shown | High | Pass (Cypress, 26 Dec 2026) |
| TC-16 | Complete an order | 1. Do TC-15<br>2. Click Finish | Page shows "Thank you for your order!". The cart badge is gone | High | Pass (Cypress, 26 Dec 2026) |
| TC-17 | Logout | 1. Log in<br>2. Open the menu, click Logout<br>3. Press the browser Back button | The login page shows. Going back does not show the inventory | High | Not run |

**Automated:** TC-01, TC-02, TC-05, TC-08, TC-09, TC-12, TC-13 and TC-16 are covered by the Cypress suite in [5-cypress](5-cypress).
