describe('My Test Suite', () => {

  beforeEach(() => {
    // This runs before EACH test
    cy.visit('https://www.saucedemo.com/v1/');        // Visit login page
  
  });

  it('1st tone',{ tags: '@smoke' }, () => {
    cy.log('Welcome');
  });

  
  it('2st tone',{ tags: ['@smoke' ,'@regression'] }, () => {
    cy.log('Good');
  });
  
  it('3st tone',{ sanity: '@sanity' }, () => {
    cy.log('Last Day');
  });


});