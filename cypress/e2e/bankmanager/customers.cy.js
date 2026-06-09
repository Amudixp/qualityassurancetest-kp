describe('Bank Manager - Customers', () => {

  beforeEach(() => {
    cy.visit('/login')
    cy.contains('Bank Manager Login').click()
    cy.contains('Customers').click()
  })

  // TC-CUS-001
  it('Daftar customer tampil lengkap dengan info yang benar', () => {
    cy.get('table').should('be.visible')
    cy.get('table thead').within(() => {
      cy.contains('First Name').should('be.visible')
      cy.contains('Last Name').should('be.visible')
      cy.contains('Post Code').should('be.visible')
      cy.contains('Account Number').should('be.visible')
    })
    cy.get('table tbody tr').should('have.length.greaterThan', 0)
  })

  // TC-CUS-002
  it('Search customer berhasil menemukan hasil yang sesuai', () => {
    cy.get('[ng-model="searchCustomer"]').type('Harry')
    cy.get('table tbody tr').each(($row) => {
      cy.wrap($row).should('contain.text', 'Harry')
    })
    cy.get('table tbody tr').should('have.length.greaterThan', 0)
  })

  // TC-CUS-003
  it('Search customer dengan kata yang tidak ada', () => {
    cy.get('[ng-model="searchCustomer"]').type('zzzzzzz')
    cy.get('table tbody tr').should('have.length', 0)
  })

  // TC-CUS-004
  it('Delete customer tanpa konfirmasi popup', () => {
    cy.contains('Add Customer').click()
    const uniqueId = Date.now()
    const firstName = `DeleteMe${uniqueId}`
    cy.get('[ng-model="fName"]').type(firstName)
    cy.get('[ng-model="lName"]').type('TestUser')
    cy.get('[ng-model="postCd"]').type('12345')
    cy.get('button[type="submit"]').click()
    cy.on('window:alert', () => true)
    cy.wait(500)
    cy.contains('Customers').click()
    cy.wait(500)
    cy.get('[ng-model="searchCustomer"]').type(firstName)
    cy.get('table tbody tr').should('have.length', 1)
    cy.wait(500)

    cy.get('table tbody tr').first().within(() => {
      cy.get('button').click()
    })
    cy.get('table tbody tr').should('have.length', 0)
  })

  // TC-CUS-005
  it('Delete customer yang memiliki akun aktif', () => {
    cy.get('[ng-model="searchCustomer"]').type('Harry')
    cy.get('table tbody tr').should('have.length', 1)
    cy.wait(500)
    cy.get('table tbody tr').first().within(() => {
      cy.get('button').click()
    })

    cy.get('[ng-model="searchCustomer"]').clear().type('Harry')
    cy.get('table tbody tr').should('have.length', 1)
  })

  // TC-CUS-006
  it('Search dengan input XSS', () => {
    cy.get('[ng-model="searchCustomer"]').type('<img src=x onerror=alert(1)>')
    cy.get('table').should('be.visible')
    cy.get('table tbody tr').should('have.length', 0)
  })

  // TC-CUS-007
  it('Search dengan input kosong menampilkan semua customer', () => {
    cy.get('table tbody tr').then(($rows) => {
      const totalCustomers = $rows.length
      cy.get('[ng-model="searchCustomer"]').type('Harry')
      cy.get('table tbody tr').should('have.length.lessThan', totalCustomers)
      cy.get('[ng-model="searchCustomer"]').clear()
      cy.get('table tbody tr').should('have.length', totalCustomers)
    })
  })

})
