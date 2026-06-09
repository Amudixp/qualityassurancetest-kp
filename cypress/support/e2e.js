// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Override Mocha's global 'it' to automatically take precondition & evidence screenshots
const originalIt = it;
globalThis.it = function (title, fn) {
  if (typeof fn === 'function') {
    return originalIt(title, function () {
      // 1. Ambil screenshot precondition (kondisi awal) di awal test body
      cy.takePrecondition();

      // 2. Jalankan test body asli
      const result = fn.apply(this, arguments);

      // 3. Ambil screenshot evidence (kondisi akhir) di akhir command queue
      cy.then(() => {
        cy.takeEvidence();
      });

      return result;
    });
  }
  return originalIt(title, fn);
};

// Pastikan it.only dan it.skip tetap bekerja dengan membungkusnya jika perlu
globalThis.it.only = originalIt.only;
globalThis.it.skip = originalIt.skip;
globalThis.it.specify = originalIt.specify;