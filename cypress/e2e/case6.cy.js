import { faker } from '@faker-js/faker';

describe('Test Case 6: Contact Us form submission', () => {
  it('Envia formulário de contato com upload e valida sucesso', () => {
    // 1-2. Launch browser e navegar para URL
    cy.visit('http://automationexercise.com');

    // 3. Verificar que a home page está visível
    cy.contains('Home').should('be.visible');

    // 4. Clicar em 'Contact Us'
    cy.contains('Contact').click();

    // 5. Verificar 'GET IN TOUCH' visível
    cy.contains('Get In Touch').should('be.visible');

    // 6. Inserir name, email, subject e message
    const nome = faker.person.firstName();
    const email = faker.internet.email();
    const assunto = 'Assunto de teste';
    const mensagem = 'Mensagem de teste via Cypress.';

    cy.get('input[name="name"]').type(nome);
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="subject"]').type(assunto);
    cy.get('textarea[name="message"]').type(mensagem);

    // 7. Upload file (usa fixture criada em cypress/fixtures)
    cy.get('input[name="upload_file"]').selectFile('cypress/fixtures/testfile.txt', { force: true });

    // 8. Click 'Submit' button
    cy.get('input[name="submit"]').click();

    // 9. Click OK button on alert (captura e confirma)
    cy.on('window:alert', (txt) => {
      // o site dispara um alert; aceitamos automaticamente e verificamos o texto contém 'Success' ou similar
      expect(txt).to.match(/Success|success/i);
    });

    // 10. Verify success message
    cy.contains('Success! Your details have been submitted successfully.').should('be.visible');

    // 11. Click 'Home' button and verificar que retorna à home
    cy.contains('Home').click();
    cy.contains('Home').should('be.visible');
  });
});