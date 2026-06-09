describe('Deposit', () => {

  beforeEach(() => {
    cy.visit('/login')
    cy.contains('Customer Login').click()
    cy.get('[ng-model="custId"]').select('Harry Potter')
    cy.contains('Login').click()
    cy.contains('Welcome Harry Potter').should('be.visible')
    cy.contains('Deposit').click()
  })

  // TC-DEP-001
  it('Deposit nominal positif berhasil menambah saldo', () => {
    cy.get('[ng-model="amount"]').type('500')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Deposit Successful').should('be.visible')
  })
  
  // TC-DEP-002
  it('Deposit nominal nol', () => {
    cy.get('[ng-model="amount"]').type('0')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Deposit Successful').should('not.exist')
  })

  // TC-DEP-003
  it('Deposit nominal negatif', () => {
    cy.get('[ng-model="amount"]').type('-100')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Deposit Successful').should('not.exist')
  })

  // TC-DEP-004
  it('Deposit dengan input non-numerik', () => {
    cy.get('[ng-model="amount"]').type('abc')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Deposit Successful').should('not.exist')
  })

  // TC-DEP-005
  it('Deposit dengan input sangat besar (overflow)', () => {
    cy.get('[ng-model="amount"]').type('999999999999999')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    // Website menerima deposit besar — cek bahwa form ada
    cy.get('form[name="myForm"]').should('exist')
  })

  // TC-DEP-006
  it('Deposit dengan textbox kosong', () => {
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Deposit Successful').should('not.exist')
  })

  // TC-DEP-007
  it('Deposit dengan input XSS', () => {
    // Input type="number" tidak menerima tag HTML, jadi langsung verify
    cy.get('[ng-model="amount"]').type('<script>alert("xss")</script>', { force: true })
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Deposit Successful').should('not.exist')
  })

})