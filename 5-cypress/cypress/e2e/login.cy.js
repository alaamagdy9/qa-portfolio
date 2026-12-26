const loginPage = require("../pages/LoginPage");
const inventoryPage = require("../pages/InventoryPage");

describe("Login", () => {
  let users;

  before(() => {
    cy.fixture("users").then((data) => (users = data));
  });

  beforeEach(() => loginPage.visit());

  it("TC-01 logs in with valid credentials", () => {
    loginPage.login(users.standard, users.password);
    cy.url().should("include", "/inventory.html");
    inventoryPage.title().should("have.text", "Products");
  });

  it("TC-02 rejects a wrong password", () => {
    loginPage.login(users.standard, "wrong_pass");
    loginPage
      .error()
      .should("have.text", "Epic sadface: Username and password do not match any user in this service");
    cy.url().should("not.include", "/inventory.html");
  });

  it("TC-05 blocks a locked-out account", () => {
    loginPage.login(users.lockedOut, users.password);
    loginPage.error().should("have.text", "Epic sadface: Sorry, this user has been locked out.");
  });
});
