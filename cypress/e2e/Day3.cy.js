describe("Amazon_page",()=>{
    it("Web_page",()=>{
        cy.visit("https://www.amazon.in/ref=nav_logo")
        cy.url().should('include',"https://www.amazon.in/ref=nav_logo")
        cy.get('#twotabsearchtextbox').type("Samsung S25 Ultra mobile")
        cy.get('#nav-search-submit-button',{ duration: 3000}).click()
        cy.scrollTo('center', { duration: 9000, easing: 'linear' });
    })
})