const loginPage = require("../pages/LoginPage");
const inventoryPage = require("../pages/InventoryPage");

describe("Products and cart", () => {
  beforeEach(() => {
    cy.fixture("users").then((users) => {
      loginPage.visit();
      loginPage.login(users.standard, users.password);
    });
  });

  it("TC-08 adds an item and updates the cart badge", () => {
    inventoryPage.addToCart("Sauce Labs Backpack");
    inventoryPage.cartBadge().should("have.text", "1");
    inventoryPage.removeButton("Sauce Labs Backpack").should("be.visible");
  });

  it("TC-09 removes an item and clears the badge", () => {
    inventoryPage.addToCart("Sauce Labs Backpack");
    inventoryPage.removeFromCart("Sauce Labs Backpack");
    inventoryPage.cartBadge().should("not.exist");
  });

  it("TC-12 sorts products by price, low to high", () => {
    inventoryPage.sortBy("lohi");
    inventoryPage.prices().then(($prices) => {
      const values = [...$prices].map((el) => parseFloat(el.innerText.replace("$", "")));
      const sorted = [...values].sort((a, b) => a - b);
      expect(values).to.deep.equal(sorted);
      expect(values[0]).to.equal(7.99);
    });
  });
});
