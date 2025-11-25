describe('Test Case 9: Search Products', () => {
  it('Busca produto e valida resultados de pesquisa', () => {
    // 1-2. Launch browser e navegar para URL
    cy.visit('http://automationexercise.com');

    // 3. Verificar que a home page está visível
    cy.contains('Home').should('be.visible');

    // 4. Clicar em 'Products'
    cy.get('a[href="/products"]').click();

    // 5. Verificar que a página 'ALL PRODUCTS' foi carregada
    cy.contains(/All Products/i).should('be.visible');

    // 6. Inserir nome do produto no campo de busca e clicar em Search
    const termoBusca = 'Dress';
    cy.get('input[id="search_product"], input[name="search"], input[placeholder*="Search"]').first().as('searchInput');
    cy.get('@searchInput').clear().type(termoBusca);
    // Tenta clicar no botão com id 'submit_search' se existir; caso contrário, envia Enter no input
    cy.get('body').then(($body) => {
      if ($body.find('#submit_search').length) {
        cy.get('#submit_search').click();
      } else if ($body.find('button[type="submit"]').length) {
        cy.get('button[type="submit"]').first().click();
      } else {
        cy.get('@searchInput').type('{enter}');
      }
    });

    // 7. Verificar 'SEARCHED PRODUCTS' visível
    cy.contains(/Searched Products|SEARCHED PRODUCTS/i).should('be.visible');

    // 8. Verificar que os produtos relacionados à busca estão visíveis
    // Confirma que existe uma lista de produtos e que seu texto contém o termo buscado
    cy.get('.features_items, .product-list, #product_list').first().should('exist').then($list => {
      const txt = $list.text().toLowerCase();
      expect(txt).to.include(termoBusca.toLowerCase());
    });
  });
});