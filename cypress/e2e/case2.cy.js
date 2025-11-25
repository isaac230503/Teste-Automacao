import { faker } from '@faker-js/faker';

describe('Test Case 2: Login User with correct email and password', () => {
  it('Deve logar com usuário recém-criado e deletar a conta', () => {
    // Gera dados dinâmicos
    const nome = faker.person.firstName();
    const email = faker.internet.email();
    const senha = faker.internet.password();

    // --- PRIMEIRA PARTE: cria o usuário (mesmo fluxo do case 1) ---
    cy.visit('https://automationexercise.com');
    cy.get('a[href="/login"]').click();
    cy.contains('New User Signup!').should('be.visible');
    cy.get('[data-qa="signup-name"]').type(nome);
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    // Preenche informações da conta
    cy.contains('Enter Account Information').should('be.visible');
    cy.get('#id_gender1').check();
    cy.get('[data-qa="name"]').should('have.value', nome);
    cy.get('[data-qa="email"]').should('have.value', email);
    cy.get('[data-qa="password"]').type(senha);
    cy.get('[data-qa="days"]').select('10');
    cy.get('[data-qa="months"]').select('May');
    cy.get('[data-qa="years"]').select('1998');
    cy.get('#newsletter').check();
    cy.get('#optin').check();

    cy.get('[data-qa="first_name"]').type(faker.person.firstName());
    cy.get('[data-qa="last_name"]').type(faker.person.lastName());
    cy.get('[data-qa="company"]').type(faker.company.name());
    cy.get('[data-qa="address"]').type(faker.location.streetAddress());
    cy.get('[data-qa="address2"]').type(faker.location.secondaryAddress());
    cy.get('[data-qa="country"]').select('Canada');
    cy.get('[data-qa="state"]').type(faker.location.state());
    cy.get('[data-qa="city"]').type(faker.location.city());
    cy.get('[data-qa="zipcode"]').type(faker.location.zipCode());
    cy.get('[data-qa="mobile_number"]').type(faker.phone.number());

    // Finaliza cadastro
    cy.get('[data-qa="create-account"]').click();
    cy.contains('Account Created!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();

    // Verifica que está logado
    cy.contains(`Logged in as ${nome}`).should('be.visible');

    // Deleta o usuário
    cy.get('a[href="/delete_account"]').click();
    cy.contains('Account Deleted!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
  });
});
