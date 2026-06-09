describe('Customer', () => {

  beforeEach(() => {
    cy.visit('/login')
    cy.contains('Customer Login').click()
    cy.get('[ng-model="custId"]').select('Harry Potter')
    cy.contains('Login').click()
  })

  // TC-CST-001
  it('Informasi profil tampil lengkap di dashboard', () => {
    cy.contains('Welcome Harry Potter').should('be.visible')
    cy.get('[ng-model="accountNo"]').should('be.visible')
    cy.contains('Balance').should('be.visible')
    cy.contains('Currency').should('be.visible')
  })

  // TC-CST-002 — pakai Hermoine yang punya beberapa akun
  it('Switch antar nomor akun', () => {
    // Login sebagai Hermoine (spelling in app: "Hermoine", bukan "Hermione")
    cy.visit('/login')
    cy.contains('Customer Login').click()
    cy.get('[ng-model="custId"]').should('be.visible')
    cy.get('[ng-model="custId"] option').should('have.length.greaterThan', 1)
    cy.get('[ng-model="custId"]').select('Hermoine Granger')
    cy.get('button').contains('Login').click()
    cy.contains('Welcome Hermoine Granger').should('be.visible')
    cy.get('[ng-model="accountNo"]').find('option').then(options => {
      if (options.length > 1) {
        cy.get('[ng-model="accountNo"]').select(options[0].value)
        cy.get('[ng-model="accountNo"]').invoke('val').then(val1 => {
          cy.get('[ng-model="accountNo"]').select(options[1].value)
          cy.get('[ng-model="accountNo"]').invoke('val').then(val2 => {
            expect(val1).not.to.eq(val2)
          })
        })
      }
    })
  })

  // TC-CST-003
  it('Customer logout berhasil', () => {
    cy.contains('Logout').click()
    cy.url().should('include', '/customer')
    cy.contains('Your Name').should('be.visible')
    cy.contains('Welcome Harry Potter').should('not.exist')
  })

  // TC-CST-004
  it('Currency tampil sesuai akun yang dipilih', () => {
    cy.get('[ng-model="accountNo"]').find('option').first().then(opt => {
      cy.get('[ng-model="accountNo"]').select(opt.val())
      cy.get('.center').should('contain', 'Currency')
    })
  })

})