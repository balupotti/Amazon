describe("Verify that 'Logged in as username' is visibl",() =>{
    it("Second_page",()=> {
    cy.visit('https://www.ebay.com/')
        cy.get('[title="Search"]').type("Mobile")
        cy.get('[class="gh-search-button__label"]').click()
        cy.contains('Samsung').click()
    })
})