describe('template spec', () => {

beforeEach(() => {
  cy.visit("https://practicetestautomation.com/practice-test-login/")
})


  it('validate nagetive login-1',() =>{
 //   cy.visit("https://practicetestautomation.com/practice-test-login/")
  cy.get('[id="username"]').type('student')
  cy.get('[id="password"]').type('Password123')
  cy.get('[id="submit"]').click()
  cy.url().should('include','practicetestautomation.com/logged-in-successfully/')
  cy.get('p strong').should('have.text','Congratulations student. You successfully logged in!')
  cy.get('[href="https://practicetestautomation.com/practice-test-login/"]').should('be.visible')
  })
  it('Negative username test',()=> {
  //  cy.visit("https://practicetestautomation.com/practice-test-login/")
    cy.get('[id="username"]').type('incorrectUser')
    cy.get('[id="password"]').type('Password123')
     cy.get('[id="submit"]').click()
     cy.get('[id="error"]').should('be.visible')
     cy.get('[id="error"]').should('have.text','Your username is invalid!')
  })
  it('Negative password test',() => {
//    cy.visit("https://practicetestautomation.com/practice-test-login/")
    cy.get('[id="username"]').type('student')
    cy.get('[id="password"]').type('Password')
   cy.get('[id="submit"]').click()
   cy.get('[id="error"]').should('be.visible')
   cy.get('[id="error"]').should('have.text','Your password is invalid!')
  })
  it('Filipcart',()=> {
 //   cy.visit("https://testautomationpractice.blogspot.com/")
    cy.get('[id="name"]').type("Yadav")
    cy.get('[id="email"]').type("Yadav@gmail.com")
    cy.get('[id="phone"]').type("123456789")
    cy.get('[id="textarea"]').type("Chennai")
    cy.get('[id="male"]').click()
    cy.get('[id="sunday"]').click()
    cy.get('[class="form-control"] [value="india"]').click()

  })
}) 