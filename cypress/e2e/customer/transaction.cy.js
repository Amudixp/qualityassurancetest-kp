describe('Transaction History', () => {

  beforeEach(() => {
    cy.visit('/login')
    cy.contains('Customer Login').click()
    cy.get('[ng-model="custId"]').select('Harry Potter')
    cy.contains('Login').click()
    cy.contains('Deposit').click()
    cy.get('[ng-model="amount"]').type('500')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Deposit Successful').should('be.visible')
    cy.wait(500)
  })

  function clearDateFilters() {
    cy.get('#start').should('exist')
    cy.window().then((win) => {
      const scope = win.angular.element(win.document.getElementById('start')).scope()
      scope.$apply(() => {
        scope.startDate = new Date(2000, 0, 1)
        scope.end = new Date(2100, 11, 31)
      })
    })
    cy.wait(500)
  }

  // TC-TRX-001
  it('Riwayat transaksi tampil setelah deposit', () => {
    cy.contains('Transactions').click()
    cy.wait(500)
    cy.get('table').should('be.visible')
    cy.contains('Date-Time').should('be.visible')
    cy.contains('Amount').should('be.visible')
    cy.contains('Transaction Type').should('be.visible')
  })

  // TC-TRX-002
  it('Tombol Back kembali ke halaman utama customer', () => {
    cy.contains('Transactions').click()
    cy.contains('Back').click()
    cy.url().should('include', '/account')
    cy.contains('Deposit').should('be.visible')
    cy.contains('Withdrawl').should('be.visible')
    cy.contains('Transactions').should('be.visible')
  })

  // TC-TRX-003
  it('Tombol Reset menghapus seluruh riwayat transaksi', () => {
    cy.contains('Transactions').click()
    cy.wait(500)
    clearDateFilters()
    cy.get('table tbody tr').should('have.length.greaterThan', 0)
    cy.contains('Reset').click()
    cy.wait(300)
    cy.get('table tbody tr').should('have.length', 0)
  })

  // TC-TRX-004
  it('Filter tanggal menampilkan komponen date picker', () => {
    cy.contains('Transactions').click()
    cy.get('input[type="datetime-local"]').should('have.length', 2)
  })

  // TC-TRX-005
  it('Transaksi deposit dan withdrawal tercatat dengan tipe benar', () => {
    cy.contains('Withdrawl').click()
    cy.wait(500)
    cy.get('[ng-model="amount"]').should('be.visible')
    cy.get('[ng-model="amount"]').clear().type('100')
    cy.get('[ng-model="amount"]').should('have.value', '100')
    cy.get('form[name="myForm"] button[type="submit"]').click()
    cy.contains('Transaction successful').should('be.visible')
    cy.wait(500)

    // Cek Transactions
    cy.contains('Transactions').click()
    cy.wait(500)
    clearDateFilters()
    cy.get('table').should('be.visible')
    cy.contains('Credit').should('exist')
    cy.contains('Debit').should('exist')
  })

})
