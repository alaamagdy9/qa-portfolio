const loginPage = require("../pages/LoginPage");
const inventoryPage = require("../pages/InventoryPage");
const checkoutPage = require("../pages/CheckoutPage");

describe("Checkout", () => {
  beforeEach(() => {
    cy.fixture("users").then((users) => {
      loginPage.visit();
      loginPage.login(users.standard, users.password);
    });
    inventoryPage.addToCart("Sauce Labs Backpack");
    inventoryPage.addToCart("Sauce Labs Bike Light");
    inventoryPage.openCart();
    checkoutPage.start();
  });

  it("TC-13 requires a first name", () => {
    checkoutPage.fillInformation({ lastName: "Magdy", postalCode: "21500" });
    checkoutPage.error().should("have.text", "Error: First Name is required");
  });

  it("TC-16 completes an order with correct totals", () => {
    checkoutPage.fillInformation({ firstName: "Alaa", lastName: "Magdy", postalCode: "21500" });
    // TC-15: 29.99 + 9.99
    checkoutPage.itemTotal().should("contain", "$39.98");
    checkoutPage.finish();
    checkoutPage.confirmationHeader().should("have.text", "Thank you for your order!");
    inventoryPage.cartBadge().should("not.exist");
  });
});
