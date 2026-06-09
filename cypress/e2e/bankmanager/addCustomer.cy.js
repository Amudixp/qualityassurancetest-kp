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

    // Tangkap alert konfirmasi
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.contains('Customer added successfully')
    })
  })

  // TC-MGR-002
  // Expected (CSV): Muncul error "First Name wajib diisi"
  // Actual: Website hanya mengandalkan HTML5 required tooltip, tidak ada pesan error kustom
  it('Tambah customer dengan First Name kosong', () => {
    // Kosongkan First Name, isi field lain
    cy.get('[ng-model="lName"]').type('Doe')
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()

    // Sesuai CSV: Seharusnya muncul error kustom "First Name wajib diisi"
    cy.contains('First Name wajib diisi').should('be.visible')
  })

  // TC-MGR-003
  // Expected (CSV): Muncul error "Last Name wajib diisi"
  // Actual: Website hanya mengandalkan HTML5 required tooltip
  it('Tambah customer dengan Last Name kosong', () => {
    cy.get('[ng-model="fName"]').type('John')
    // Kosongkan Last Name
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()

    // Sesuai CSV: Seharusnya muncul error kustom "Last Name wajib diisi"
    cy.contains('Last Name wajib diisi').should('be.visible')
  })

  // TC-MGR-004
  // Expected (CSV): Muncul error "Post Code wajib diisi"
  // Actual: Website hanya mengandalkan HTML5 required tooltip
  it('Tambah customer dengan Post Code kosong', () => {
    cy.get('[ng-model="fName"]').type('John')
    cy.get('[ng-model="lName"]').type('Doe')
    // Kosongkan Post Code
    cy.get('button[type="submit"]').click()

    // Sesuai CSV: Seharusnya muncul error kustom "Post Code wajib diisi"
    cy.contains('Post Code wajib diisi').should('be.visible')
  })

  // TC-MGR-005
  // Expected (CSV): Muncul error "Customer sudah ada"
  // Actual: Alert generik "please check the details" — pesan tidak informatif
  it('Tambah customer dengan nama duplikat', () => {
    // Tambah customer pertama
    cy.get('[ng-model="fName"]').type('DuplicateTest')
    cy.get('[ng-model="lName"]').type('User')
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()

    cy.on('window:alert', () => true)
    cy.wait(500)

    // Tambah customer kedua dengan nama sama
    cy.get('[ng-model="fName"]').clear().type('DuplicateTest')
    cy.get('[ng-model="lName"]').clear().type('User')
    cy.get('[ng-model="postCd"]').clear().type('EC1A1')
    cy.get('button[type="submit"]').click()

    // Sesuai CSV: Seharusnya ada pesan "Customer sudah ada"
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.contains('Customer sudah ada')
    })
  })

  // TC-MGR-006
  // Expected (CSV): Input di-sanitasi, tidak ada script dieksekusi
  // Actual: Script tidak dieksekusi, tapi payload TERSIMPAN di database (stored XSS)
  it('Tambah customer dengan input XSS pada nama', () => {
    const xssPayload = '<script>alert(1)</script>'
    cy.get('[ng-model="fName"]').type(xssPayload)
    cy.get('[ng-model="lName"]').type('XSSTest')
    cy.get('[ng-model="postCd"]').type('EC1A1')
    cy.get('button[type="submit"]').click()

    cy.on('window:alert', () => true)
    cy.wait(500)

    // Verifikasi di halaman Customers
    cy.contains('Customers').click()
    cy.get('[ng-model="searchCustomer"]').type('XSSTest')
    cy.get('table').should('be.visible')

    // Sesuai CSV: Input seharusnya di-sanitasi (payload TIDAK tersimpan)
    // Cek bahwa nama yang tersimpan TIDAK mengandung tag <script>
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
      // Input diperlakukan sebagai string biasa
      expect(alertText).to.contains('Customer added successfully')
    })

    // Verifikasi data tersimpan sebagai string biasa
    cy.contains('Customers').click()
    cy.get('[ng-model="searchCustomer"]').type('SQLTest')
    cy.get('table').should('be.visible')
  })

})
