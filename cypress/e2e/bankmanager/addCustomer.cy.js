describe('Bank Manager - Add Customer', () => {

  beforeEach(() => {
    cy.visit('/login')
    cy.contains('Bank Manager Login').click()
    cy.contains('Add Customer').click()
  })

  // TC-MGR-001
  it('Tambah customer baru dengan data lengkap dan valid', () => {
    const uniqueId = Date.now()
    cy.get('[ng-model="fName"]').type(`John${uniqueId}`)
    cy.get('[ng-model="lName"]').type('Doe')
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.contains('Customer added successfully')
    })
  })

  // TC-MGR-002
  it('Tambah customer dengan First Name kosong', () => {
    cy.get('[ng-model="lName"]').type('Doe')
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()
    cy.contains('First Name wajib diisi').should('be.visible')
  })

  // TC-MGR-003
  it('Tambah customer dengan Last Name kosong', () => {
    cy.get('[ng-model="fName"]').type('John')
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()
    cy.contains('Last Name wajib diisi').should('be.visible')
  })

  // TC-MGR-004
  it('Tambah customer dengan Post Code kosong', () => {
    cy.get('[ng-model="fName"]').type('John')
    cy.get('[ng-model="lName"]').type('Doe')
    cy.get('button[type="submit"]').click()
    cy.contains('Post Code wajib diisi').should('be.visible')
  })

  // TC-MGR-005
  it('Tambah customer dengan nama duplikat', () => {
    cy.get('[ng-model="fName"]').type('DuplicateTest')
    cy.get('[ng-model="lName"]').type('User')
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()
    cy.on('window:alert', () => true)
    cy.wait(500)
    cy.get('[ng-model="fName"]').clear().type('DuplicateTest')
    cy.get('[ng-model="lName"]').clear().type('User')
    cy.get('[ng-model="postCd"]').clear().type('EC1A1')
    cy.get('button[type="submit"]').click()
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.contains('Customer sudah ada')
    })
  })

  // TC-MGR-006
  it('Tambah customer dengan input XSS pada nama', () => {
    const xssPayload = '<script>alert(1)</script>'
    cy.get('[ng-model="fName"]').type(xssPayload)
    cy.get('[ng-model="lName"]').type('XSSTest')
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()

    cy.on('window:alert', () => true)
    cy.wait(500)
    cy.contains('Customers').click()
    cy.get('[ng-model="searchCustomer"]').type('XSSTest')
    cy.get('table').should('be.visible')
    cy.get('table tbody tr').first().then(($row) => {
      const rowText = $row.text()
      expect(rowText).to.not.contain('<script>')
    })
  })

  // TC-MGR-007
  it('Tambah customer dengan input SQL Injection', () => {
    cy.get('[ng-model="fName"]').type("' OR '1'='1")
    cy.get('[ng-model="lName"]').type('SQLTest')
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()

    cy.on('window:alert', (alertText) => {
      expect(alertText).to.contains('Customer added successfully')
    })
    cy.contains('Customers').click()
    cy.get('[ng-model="searchCustomer"]').type('SQLTest')
    cy.get('table').should('be.visible')
  })

})
