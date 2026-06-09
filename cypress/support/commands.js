// ***********************************************
// Custom Commands untuk Banking Automation
// ***********************************************

// Login sebagai Customer
Cypress.Commands.add('loginAsCustomer', (customerName) => {
  cy.visit('/login')
  cy.contains('Customer Login').click()
  cy.get('[ng-model="custId"]').select(customerName)
  cy.contains('Login').click()
  cy.contains(`Welcome ${customerName}`).should('be.visible')
})

// Login sebagai Bank Manager
Cypress.Commands.add('loginAsManager', () => {
  cy.visit('/login')
  cy.contains('Bank Manager Login').click()
  cy.url().should('include', 'manager')
})

// Tambah customer baru melalui Bank Manager
Cypress.Commands.add('addCustomer', (firstName, lastName, postCode) => {
  cy.contains('Add Customer').click()
  cy.get('[ng-model="fName"]').clear().type(firstName)
  cy.get('[ng-model="lName"]').clear().type(lastName)
  cy.get('[ng-model="postCd"]').clear().type(postCode)
  cy.get('button[type="submit"]').click()
})

// Buka akun baru melalui Bank Manager
Cypress.Commands.add('openAccount', (customerName, currency) => {
  cy.contains('Open Account').click()
  cy.get('[ng-model="custId"]').select(customerName)
  cy.get('[ng-model="currency"]').select(currency)
  cy.get('button[type="submit"]').click()
})

// Deposit sebagai Customer (sudah login)
Cypress.Commands.add('makeDeposit', (amount) => {
  cy.contains('Deposit').click()
  cy.get('[ng-model="amount"]').clear().type(String(amount))
  cy.get('form[name="myForm"] button[type="submit"]').click()
})

// Withdrawal sebagai Customer (sudah login)
Cypress.Commands.add('makeWithdrawal', (amount) => {
  cy.contains('Withdrawl').click()
  cy.get('[ng-model="amount"]').clear().type(String(amount))
  cy.get('form[name="myForm"] button[type="submit"]').click()
})

// Mengambil screenshot kondisi awal sebelum aksi (precondition terpenuhi)
Cypress.Commands.add('takePrecondition', (customName) => {
  const testName = customName || Cypress.currentTest.title;
  const sanitized = testName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  cy.screenshot(`${sanitized}_1_precondition`);
})

// Mengambil screenshot hasil akhir setelah aksi (evidence)
Cypress.Commands.add('takeEvidence', (customName) => {
  const testName = customName || Cypress.currentTest.title;
  const sanitized = testName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  cy.screenshot(`${sanitized}_2_evidence`);
})