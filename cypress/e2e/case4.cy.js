import { faker } from '@faker-js/faker';

describe('Test Case 4: Login with correct credentials and logout', () => {
  it('Registra um usuário, realiza login com credenciais corretas e faz logout', () => {
    // Gerar dados
    const nome = faker.person.firstName();
    const email = faker.internet.email();
    const senha = faker.internet.password();

    // Primeiro: registrar usuário (garante que exista uma conta válida)
    cy.visit('https://automationexercise.com');
    cy.get('a[href="/login"]').click();
    cy.contains('New User Signup!').should('be.visible');
    cy.get('[data-qa="signup-name"]').type(nome);
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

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

    cy.get('[data-qa="create-account"]').click();
    cy.contains('Account Created!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
    cy.contains(`Logged in as ${nome}`).should('be.visible');

    // Fazer logout para garantir o fluxo de login subsequente
    cy.get('a[href="/logout"]').click();
    cy.contains('Login to your account').should('be.visible');

    // Agora seguir os passos 1-10 solicitados, usando as credenciais corretas
    // 1-2. Launch browser e navegar para URL
    cy.visit('http://automationexercise.com');

    // 3. Verificar que a home page está visível
    cy.contains('Home').should('be.visible');

    // 4. Clicar em 'Signup / Login'
    cy.get('a[href="/login"]').click();

    // 5. Verificar 'Login to your account' visível
    cy.contains('Login to your account').should('be.visible');

    // 6. Inserir email e senha corretos
    cy.get('[data-qa="login-email"]').type(email);
    cy.get('[data-qa="login-password"]').type(senha);

    // 7. Clicar em login
    cy.get('[data-qa="login-button"]').click();

    // 8. Verificar 'Logged in as username' visível
    cy.contains(`Logged in as ${nome}`).should('be.visible');

    // 9. Clicar em 'Logout'
    cy.get('a[href="/logout"]').click();

    // 10. Verificar que o usuário é redirecionado para a página de login
    cy.contains('Login to your account').should('be.visible');
  });
});