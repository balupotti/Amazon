describe("Verify that 'Logged in as username' is visibl",() =>{
    it("Second_page",()=> {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        cy.get('[value="radio2"]').click()
       cy.get('#autocomplete').type("in")
       cy.get('li[class="ui-menu-item"] div').each(($Name)=>{
        if($Name.text()=== "India")
            cy.wrap($Name).click()
       })
       cy.get('#dropdown-class-example').select("option1").should('have.value','option1')
       cy.get('#checkBoxOption1').click().should('be.checked')
       cy.get('[id="openwindow"]').click()
       cy.get('#opentab').click()
       cy.get('#name').type("Today")
       
       cy.on('window:alert',(at) => {
        expect(at).to === ("Hello , share this practice page and share your knowledge")
        return true
       })
       cy.get('#alertbtn').click()
        
    })
})