describe("Verify that 'Logged in as username' is visibl",() =>{
    it("Second_page",{ tags: '@smoke' },()=> {      
        cy.visit('https://www.saucedemo.com/v1/')
        cy.url('').should('include','https://www.saucedemo.com/v1/')
        cy.get('#user-name').type("standard_user")
        cy.get('#password').type("secret_sauce")
        cy.get('#login-button').click()
        cy.get('[class="product_sort_container"]').select('Price (low to high)')
        cy.get('#inventory_container .inventory_item').each(($product) => {
            if($product.text().includes('Jacket')){
                cy.wrap($product).find('[class="btn_primary btn_inventory"]').click()
            }
             if($product.text().includes('Bolt')){
                cy.wrap($product).find('[class="btn_primary btn_inventory"]').click()
            }
            if($product.text().includes('Backpack')){
                cy.wrap($product).find('[class="btn_primary btn_inventory"]').click()
            }
        })
        cy.get('[href="./cart.html"]').click()
        cy.contains('CHECKOUT').click()
        cy.get('#first-name').type("A")
        cy.get('#last-name').type("B")
        cy.get('#postal-code').type(123)
        cy.get('[type="submit"]').click()
        let sum=0
        cy.get('[class="cart_list"] [class="cart_item"] [class="inventory_item_price"]').each(($Price)=>{
            let Showprice=$Price.text()
            let splittes=Showprice.split('$')
            let weWant=splittes[1].trim()
            sum=sum+Number(weWant)
        }).then(()=> {
            cy.log(sum)
        }) 
        cy.get('[class="summary_subtotal_label"]').then(($Price) => {
          let Showprice=$Price.text()
            let splittes=Showprice.split('$')
            let weWant=splittes[1].trim()  
            expect(Number(weWant)).to.eq(sum)
        })
        })
})