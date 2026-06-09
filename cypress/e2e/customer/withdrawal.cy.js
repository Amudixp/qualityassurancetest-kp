describe('Withdrawal', () => {

  beforeEach(() => {
    cy.visit('/login')
    cy.contains('Customer Login').click()
    cy.get('[ng-model="custId"]').select('Harry Potter')
    cy.contains('Login').click()
    // Deposit dulu agar ada saldo
    cy.contains('Deposit').click()
    cy.get('[ng-model="amount"]').type('1000')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Deposit Successful').should('be.visible')
    // Pindah ke tab Withdrawl dan tunggu form siap
    cy.contains('Withdrawl').click()
    cy.get('[ng-model="amount"]').should('be.visible')
    cy.wait(300)
  })

  // TC-WDR-001
  it('Withdrawal nominal valid tidak melebihi saldo', () => {
    cy.get('[ng-model="amount"]').clear().type('200')
    cy.get('[ng-model="amount"]').should('have.value', '200')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Transaction successful').should('be.visible')
  })

  // TC-WDR-002
  it('Withdrawal melebihi saldo', () => {
    cy.get('[ng-model="amount"]').clear().type('999999')
    cy.get('[ng-model="amount"]').should('have.value', '999999')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Transaction Failed').should('be.visible')
  })

  // TC-WDR-003
  it('Withdrawal nominal nol', () => {
    cy.get('[ng-model="amount"]').clear().type('0')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Transaction successful').should('not.exist')
  })

  // TC-WDR-004
  it('Withdrawal nominal negatif', () => {
    cy.get('[ng-model="amount"]').clear().type('-50')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Transaction successful').should('not.exist')
  })

  // TC-WDR-005
  it('Withdrawal dengan input non-numerik', () => {
    cy.get('[ng-model="amount"]').clear().type('xyz')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Transaction successful').should('not.exist')
  })

  // TC-WDR-006
  it('Withdrawal dengan textbox kosong', () => {
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Transaction successful').should('not.exist')
  })

  // TC-WDR-007
  it('Withdrawal tepat senilai saldo (boundary value)', () => {
    // Dapatkan balance saat ini dan withdraw sebanyak itu
    cy.get('.center').invoke('text').then((text) => {
      // Format: "Account Number : XXXX , Balance : YYYY , Currency : ZZZ"
      const balanceMatch = text.match(/Balance\s*:\s*(\d+)/)
      if (balanceMatch) {
        const currentBalance = balanceMatch[1]
        cy.get('[ng-model="amount"]').clear().type(currentBalance)
        cy.get('[ng-model="amount"]').should('have.value', currentBalance)
        cy.get('form[name="myForm"] button[type="submit"]').click()
        cy.contains('Transaction successful').should('be.visible')
      }
    })
  })

})