// cypress/integration/samsung_price_filter_spec.js

describe('Amazon Samsung Mobiles Price Filter Test', () => {
  // Replace with correct Amazon India URL
  const amazonUrl = 'https://www.amazon.in';
  
  beforeEach(() => {
    // Visit Amazon
    cy.visit(amazonUrl);
  });

  it('Searches for Samsung mobiles and filters price between ₹15,000 and ₹25,000', () => {
    // Search for Samsung mobiles
    cy.get('input#twotabsearchtextbox')
      .type('Samsung mobile phones{enter}');
    
    // Wait for results to load
    cy.get('#search').should('exist');
    
    // Apply minimum price filter
    cy.get('input#low-price').clear().type('15000');
    
    // Apply maximum price filter
    cy.get('input#high-price').clear().type('25000');
    
    // Click on Go or Apply button for price filter
    cy.get('input[type="submit"][aria-labelledby*="a-autoid"]').contains('Go').click();
    
    // Wait for filtered results
    cy.get('#search').should('exist');

    // Assert that the visible items have prices within range
    cy.get('.s-main-slot .s-result-item')
      .each(($el) => {
        // Within each result item, find price element
        cy.wrap($el)
          .find('.a-price-whole')
          .invoke('text')
          .then((priceText) => {
            // Remove any commas and other characters
            const priceNumber = Number(priceText.replace(/[,₹\s]/g, ''));
            // Might also need to capture decimal fraction with .a-price-fraction
            expect(priceNumber).to.be.at.least(15000);
            expect(priceNumber).to.be.at.most(25000);
          });
      });
  });
});
