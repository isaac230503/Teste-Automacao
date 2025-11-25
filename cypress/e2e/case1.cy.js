import { faker } from '@faker-js/faker';

describe('Test Case 1: Register User', () => {
  it('Deve registrar, logar e deletar um usuário', () => {
    // Gerando dados dinâmicos com Faker.js
    const nome = faker.person.firstName();
    const email = faker.internet.email();
    const senha = faker.internet.password();

    // 1 e 2. Navega para o site
    cy.visit('https://automationexercise.com');

    // 3. Verifica se a página inicial está visível
    cy.contains('Home').should('be.visible'); // Ajuste o texto se necessário

    // 4. Clica em 'Signup / Login'
    cy.get('a[href="/login"]').click();

    // 5. Verifica se 'New User Signup!' está visível
    cy.contains('New User Signup!').should('be.visible');

    // 6. Digita nome e email
    cy.get('[data-qa="signup-name"]').type(nome);
    cy.get('[data-qa="signup-email"]').type(email);

    // 7. Clica em 'Signup'
    cy.get('[data-qa="signup-button"]').click();

    // 8. Verifica 'ENTER ACCOUNT INFORMATION'
    cy.contains('Enter Account Information').should('be.visible');

    // 9. Preenche título, nome, email, senha, nascimento
    cy.get('#id_gender1').check(); // Exemplo masculino
    cy.get('[data-qa="name"]').should('have.value', nome);
    cy.get('[data-qa="email"]').should('have.value', email);
    cy.get('[data-qa="password"]').type(senha);
    cy.get('[data-qa="days"]').select('10');
    cy.get('[data-qa="months"]').select('May');
    cy.get('[data-qa="years"]').select('1998');

    // 10. Newsletter
    cy.get('#newsletter').check();

    // 11. Ofertas especiais
    cy.get('#optin').check();

    // 12. Preenche os outros dados com Faker
    cy.get('[data-qa="first_name"]').type(faker.person.firstName());
    cy.get('[data-qa="last_name"]').type(faker.person.lastName());
    cy.get('[data-qa="company"]').type(faker.company.name());
    cy.get('[data-qa="address"]').type(faker.location.streetAddress());
    cy.get('[data-qa="address2"]').type(faker.location.secondaryAddress());
    cy.get('[data-qa="country"]').select('Canada'); // ou outro país disponível
    cy.get('[data-qa="state"]').type(faker.location.state());
    cy.get('[data-qa="city"]').type(faker.location.city());
    cy.get('[data-qa="zipcode"]').type(faker.location.zipCode());
    cy.get('[data-qa="mobile_number"]').type(faker.phone.number());

    // 13. Clicar em 'Create Account'
    cy.get('[data-qa="create-account"]').click();

    // 14. 'ACCOUNT CREATED!'
    cy.contains('Account Created!').should('be.visible');

    // 15. Click 'Continue'
    cy.get('[data-qa="continue-button"]').click();

    // 16. Verifica login
    cy.contains(`Logged in as ${nome}`).should('be.visible');

    // 17. Deleta o usuário
    cy.get('a[href="/delete_account"]').click();

    // 18. Verifica 'ACCOUNT DELETED!' e clica 'Continue'
    cy.contains('Account Deleted!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
  });
});
