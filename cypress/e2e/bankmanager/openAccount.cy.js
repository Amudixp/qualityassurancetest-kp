describe('Bank Manager - Open Account', () => {

  beforeEach(() => {
    cy.visit('/login')
    cy.contains('Bank Manager Login').click()
    cy.contains('Open Account').click()
  })

  // TC-OAC-001
  it('Buka akun baru untuk customer yang ada dengan currency valid', () => {
    cy.get('[ng-model="custId"]').select('Harry Potter')
    cy.get('[ng-model="currency"]').select('Dollar')
    cy.get('button[type="submit"]').click()

    cy.on('window:alert', (alertText) => {
      expect(alertText).to.contains('Account created successfully')
    })
  })

  // TC-OAC-002
  // Expected (CSV): Muncul validasi "Silakan pilih customer"
  // Actual: Hanya HTML5 tooltip "Please select an item in the list"
  it('Buka akun tanpa memilih customer', () => {
    // Tidak pilih customer
    cy.get('[ng-model="currency"]').select('Dollar')
    cy.get('button[type="submit"]').click()

    // Sesuai CSV: Seharusnya muncul pesan validasi kustom
    cy.contains('Silakan pilih customer').should('be.visible')
  })

  // TC-OAC-003
  // Expected (CSV): Muncul validasi "Silakan pilih currency"
  // Actual: Hanya HTML5 tooltip
  it('Buka akun tanpa memilih currency', () => {
    cy.get('[ng-model="custId"]').select('Harry Potter')
    // Tidak pilih currency
    cy.get('button[type="submit"]').click()

    // Sesuai CSV: Seharusnya muncul pesan validasi kustom
    cy.contains('Silakan pilih currency').should('be.visible')
  })

  // TC-OAC-004
  it('Buka beberapa akun dengan currency berbeda untuk customer yang sama', () => {
    const currencies = ['Dollar', 'Pound', 'Rupee']

    currencies.forEach((currency) => {
      cy.contains('Open Account').click()
      cy.get('[ng-model="custId"]').select('Ron Weasly')
      cy.get('[ng-model="currency"]').select(currency)
      cy.get('button[type="submit"]').click()

      cy.on('window:alert', (alertText) => {
        expect(alertText).to.contains('Account created successfully')
      })
      cy.wait(300)
    })

    // Verifikasi: Login sebagai Ron dan cek dropdown akun
    cy.visit('/login')
    cy.contains('Customer Login').click()
    cy.get('[ng-model="custId"]').select('Ron Weasly')
    cy.contains('Login').click()
    cy.contains('Welcome Ron Weasly').should('be.visible')

    // Cek bahwa Ron punya beberapa nomor akun di dropdown
    cy.get('[ng-model="accountNo"]').find('option').then((options) => {
      // Minimal harus ada beberapa akun
      expect(options.length).to.be.greaterThan(1)
    })
  })

})
