describe('Test Case 8: Products and Product Details', () => {
  it('Verifica lista de produtos e página de detalhe do primeiro item', () => {
    // 1-2. Launch browser e navegar para URL
    cy.visit('http://automationexercise.com');

    // 3. Verificar que a home page está visível
    cy.contains('Home').should('be.visible');

    // 4. Clicar em 'Products'
    cy.get('a[href="/products"]').click();

    // 5. Verificar que o usuário foi para a página 'ALL PRODUCTS'
    cy.contains('All Products').should('be.visible');

    // 6. Verificar que a lista de produtos está visível
    // tenta usar seletor padrão da página de produtos e garante visibilidade
    cy.get('.features_items').should('be.visible');

    // 7. Clicar em 'View Product' do primeiro produto
    // Tenta localizar o primeiro botão/link 'View Product', rola para ele e clica
    // Clica no primeiro 'View Product' (forçando caso esteja em overlay) e aguarda a navegação/contents
    cy.contains('View Product').first().scrollIntoView().click({ force: true });

    // 8. Espera até o título do produto (h2) aparecer — isso indica que estamos na página de detalhe
    cy.get('h2', { timeout: 10000 }).should('be.visible');

    // 9. Verificar detalhes: nome, category, price, availability, condition, brand
    // Realiza checagens com timeouts para tolerar carregamentos
    cy.contains(/Category/i, { timeout: 10000 }).should('exist');
    cy.contains(/Price|Rs/i, { timeout: 10000 }).should('exist');
    cy.contains(/Availability/i, { timeout: 10000 }).should('exist');
    cy.contains(/Condition/i, { timeout: 10000 }).should('exist');
    cy.contains(/Brand/i, { timeout: 10000 }).should('exist');
  });
});