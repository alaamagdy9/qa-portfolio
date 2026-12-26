// Page Object: the login page. Tests talk to this class, never to raw selectors.
class LoginPage {
  visit() {
    cy.visit("/");
  }

  username() {
    return cy.get('[data-test="username"]');
  }

  password() {
    return cy.get('[data-test="password"]');
  }

  error() {
    return cy.get('[data-test="error"]');
  }

  login(username, password) {
    if (username) this.username().type(username);
    if (password) this.password().type(password, { log: false });
    cy.get('[data-test="login-button"]').click();
  }
}

module.exports = new LoginPage();
