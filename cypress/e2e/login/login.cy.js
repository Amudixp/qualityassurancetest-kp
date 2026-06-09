describe('Login', () => {

  beforeEach(() => {
    cy.visit('/login')
  })

  // TC-LGN-001
  it('Customer login berhasil dengan memilih nama dari dropdown', () => {
    cy.contains('Customer Login').click()
    cy.get('[ng-model="custId"]').select('Harry Potter')
    cy.contains('Login').click()
    cy.contains('Welcome Harry Potter').should('be.visible')
  })

  // TC-LGN-002
  it('Bank Manager login langsung tanpa kredensial', () => {
    cy.contains('Bank Manager Login').click()
    cy.url().should('include', 'manager')
  })

  // TC-LGN-003
  it('Halaman login tidak crash saat tidak ada aksi', () => {
    cy.wait(3000)
    cy.contains('Customer Login').should('be.visible')
    cy.contains('Bank Manager Login').should('be.visible')
  })

  // TC-LGN-004
  it('Tombol back browser dari halaman customer kembali ke login', () => {
    cy.contains('Customer Login').click()
    cy.get('[ng-model="custId"]').select('Harry Potter')
    cy.contains('Login').click()
    cy.contains('Welcome Harry Potter').should('be.visible')
    cy.go('back')
    cy.url().should('include', 'customer')
  })

})