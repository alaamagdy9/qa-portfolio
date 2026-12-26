// Page Object: the product list.
// The store builds button ids from the product name, e.g. "add-to-cart-sauce-labs-backpack".
const slug = (name) => name.toLowerCase().replace(/\s+/g, "-");

class InventoryPage {
  title() {
    return cy.get('[data-test="title"]');
  }

  items() {
    return cy.get('[data-test="inventory-item"]');
  }

  prices() {
    return cy.get('[data-test="inventory-item-price"]');
  }

  addToCart(productName) {
    cy.get(`[data-test="add-to-cart-${slug(productName)}"]`).click();
  }

  removeFromCart(productName) {
    cy.get(`[data-test="remove-${slug(productName)}"]`).click();
  }

  removeButton(productName) {
    return cy.get(`[data-test="remove-${slug(productName)}"]`);
  }

  sortBy(option) {
    // option: "az", "za", "lohi" or "hilo"
    cy.get('[data-test="product-sort-container"]').select(option);
  }

  cartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]');
  }

  openCart() {
    cy.get('[data-test="shopping-cart-link"]').click();
  }
}

module.exports = new InventoryPage();
