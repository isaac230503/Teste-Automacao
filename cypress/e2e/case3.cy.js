describe('Test Case 3: Login with incorrect credentials', () => {
  it('Verifica erro ao logar com email/senha incorretos', () => {
    // 1. Launch browser + 2. Navigate to url
    cy.visit('http://automationexercise.com');

    // 3. Verify that home page is visible successfully
    cy.contains('Home').should('be.visible');

    // 4. Click on 'Signup / Login' button
    cy.get('a[href="/login"]').click();

    // 5. Verify 'Login to your account' is visible
    cy.contains('Login to your account').should('be.visible');

    // 6. Enter incorrect email address and password
    cy.get('[data-qa="login-email"]').type('wrong@example.com');
    cy.get('[data-qa="login-password"]').type('incorrect123');

    // 7. Click 'login' button
    cy.get('[data-qa="login-button"]').click();

    // 8. Verify error 'Your email or password is incorrect!' is visible
    cy.contains('Your email or password is incorrect!').should('be.visible');
  });
});