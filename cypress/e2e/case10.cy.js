describe('Test Case 10: Subscription in footer', () => {
  it('Subscribes using email in footer and verifica sucesso', () => {
    // 1-2. Launch browser e navegar para URL
    cy.visit('http://automationexercise.com');

    // 3. Verificar que a home page está visível
    cy.contains('Home').should('be.visible');

    // 4. Scroll down to footer
    cy.get('footer').scrollIntoView();

    // 5. Verify text 'SUBSCRIPTION'
    cy.contains(/SUBSCRIPTION|Subscription/i).should('be.visible');

    // 6. Enter email address in input and click arrow button
    const email = `test${Date.now()}@example.com`;
    // Tenta localizar o input de email dentro do footer e enviar
    cy.get('footer').within(() => {
      cy.get('input[type="email"]').first().as('subInput').type(email);
      // tenta seletores comuns dentro do footer: id '#subscribe', botão type=submit, ou o primeiro botão
      cy.root().then($footer => {
        if ($footer.find('#subscribe').length) {
          cy.wrap($footer).find('#subscribe').click({ force: true });
        } else if ($footer.find('button[type="submit"]').length) {
          cy.wrap($footer).find('button[type="submit"]').first().click({ force: true });
        } else if ($footer.find('button').length) {
          cy.wrap($footer).find('button').first().click({ force: true });
        } else {
          // fallback: press Enter in the input
          cy.get('@subInput').type('{enter}');
        }
      });
    });

    // 7. Verify success message
    cy.contains('You have been successfully subscribed!').should('be.visible');
  });
});