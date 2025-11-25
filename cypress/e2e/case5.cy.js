import { faker } from '@faker-js/faker';

describe('Test Case 5: Signup with already registered email', () => {
  it('Tenta cadastrar com email já existente e verifica erro', () => {
    // 1-2. Launch browser e navegar para URL
    cy.visit('http://automationexercise.com');

    // 3. Verificar que a home page está visível
    cy.contains('Home').should('be.visible');

    // 4. Clicar em 'Signup / Login'
    cy.get('a[href="/login"]').click();

    // 5. Verificar 'New User Signup!' visível
    cy.contains('New User Signup!').should('be.visible');

    // 6. Inserir nome e email já cadastrado
    const nome = faker.person.firstName();
    // Usamos aqui um email que provavelmente já está cadastrado no site público de teste
    const existingEmail = 'test@example.com';
    cy.get('[data-qa="signup-name"]').type(nome);
    cy.get('[data-qa="signup-email"]').type(existingEmail);

    // 7. Clicar em 'Signup'
    cy.get('[data-qa="signup-button"]').click();

    // 8. Verificar erro 'Email Address already exist!'
    cy.contains('Email Address already exist!').should('be.visible');
  });
});