describe("Verify that 'Logged in as username' is visibl",() =>{
    it("Second_page",()=> {
      cy.visit('https://www.saucedemo.com/')
      cy.get('#user-name').type("standard_user")
      cy.get('#password').type("secret_sauce")
      cy.get('#login-button').click()
      cy.get('[class="inventory_container"] [class="inventory_item"]').each(($itam)=>{
        if($itam.text().includes('Backpack')){
            cy.wrap($itam).find('[class="btn btn_primary btn_small btn_inventory "]').click()
        }
         if($itam.text().includes('Light')){
            cy.wrap($itam).find('[class="btn btn_primary btn_small btn_inventory "]').click()
        }
         if($itam.text().includes('Jacket')){
            cy.wrap($itam).find('[class="btn btn_primary btn_small btn_inventory "]').click()
        }
         if($itam.text().includes('Onesie')){
            cy.wrap($itam).find('[class="btn btn_primary btn_small btn_inventory "]').click()
        }
      })
      cy.get('[class="shopping_cart_link"]').click()
      cy.get('#checkout').click()
      cy.get('#first-name').type("A")
      cy.get('#last-name').type("B")
      cy.get('#postal-code').type("1245")
      cy.get('[type="submit"]').click()
      let sum=0;
      cy.get('[class="cart_list"] [class="cart_item"] [class="inventory_item_price"]').each(($price)=>{
        let Showprice=$price.text()
        let splliter=Showprice.split("$")
        let Wewant=splliter[1].trim()
        sum=sum+Number(Wewant)
      }).then(()=>{
        cy.log(sum)
      })
      cy.get('#finish').then(($price)=>{
         let Showprice=$price.text()
        let splliter=Showprice.split("$")
        let Wewant=splliter[1].trim()
        expect(Number(Wewant)).to.eq(sum)
      })
    })
})