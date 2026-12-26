// Page Object: cart, checkout form, overview and confirmation.
class CheckoutPage {
  start() {
    cy.get('[data-test="checkout"]').click();
  }

  fillInformation({ firstName, lastName, postalCode }) {
    if (firstName) cy.get('[data-test="firstName"]').type(firstName);
    if (lastName) cy.get('[data-test="lastName"]').type(lastName);
    if (postalCode) cy.get('[data-test="postalCode"]').type(postalCode);
    cy.get('[data-test="continue"]').click();
  }

  error() {
    return cy.get('[data-test="error"]');
  }

  itemTotal() {
    return cy.get('[data-test="subtotal-label"]');
  }

  finish() {
    cy.get('[data-test="finish"]').click();
  }

  confirmationHeader() {
    return cy.get('[data-test="complete-header"]');
  }
}

module.exports = new CheckoutPage();
