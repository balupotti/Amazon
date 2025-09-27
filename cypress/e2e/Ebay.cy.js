describe('Amazon - Filter Samsung Mobiles by Brand and Price', () => {
  it('Filters Samsung mobiles between ₹15,000 and ₹25,000', () => {
    cy.visit('https://www.amazon.in');

    // Search for "mobile phones"
    cy.get('#twotabsearchtextbox').type('mobile phones{enter}');

    // Wait for search results
    cy.get('#search').should('exist');

    // Click on "Samsung" filter (use span text or a link)
    cy.contains('span', 'Samsung').click({ force: true });

    // Wait for Samsung-filtered results to load
    cy.get('#search').should('exist');

    // Apply price filter
    cy.get('#low-price').type('15000', { force: true });
    cy.get('#high-price').type('25000', { force: true });
    cy.get('input[type="submit"]').click();

    // Validate product titles contain 'Samsung'
    cy.get('.s-main-slot .s-title span, .s-main-slot .a-text-normal')
      .each(($el) => {
        const text = $el.text().toLowerCase();
        if (text.length > 0) {
          expect(text).to.include('samsung');
        }
      });

    // Optional: Validate price range
    cy.get('.s-main-slot .a-price-whole').each(($el) => {
      const priceText = $el.text().replace(/[,₹\s]/g, '');
      const price = parseInt(priceText);
      if (!isNaN(price)) {
        expect(price).to.be.at.least(15000);
        expect(price).to.be.at.most(25000);
      }
    });
  });
});
