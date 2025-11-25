import { faker } from '@faker-js/faker';

describe('Test Case 15: Full purchase flow and account deletion', () => {
  it('Registra usuário, adiciona produtos, finaliza pedido e deleta conta', () => {
    // Dados dinâmicos
    const nome = faker.person.firstName();
    const sobrenome = faker.person.lastName();
    const email = faker.internet.email();
    const senha = faker.internet.password();

    // 1-2. Launch browser e navigate
    cy.visit('http://automationexercise.com');

    // 3. Verifica Home
    cy.contains('Home').should('be.visible');

    // 4. Click 'Signup / Login'
    cy.get('a[href="/login"]').click();

    // 5-7. Fill signup details and create account
    cy.contains('New User Signup!').should('be.visible');
    cy.get('[data-qa="signup-name"]').type(nome + ' ' + sobrenome);
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    // Preenche informações obrigatórias da conta
    cy.contains('Enter Account Information').should('be.visible');
    cy.get('#id_gender1').check();
    cy.get('[data-qa="password"]').type(senha);
    cy.get('[data-qa="days"]').select('10');
    cy.get('[data-qa="months"]').select('May');
    cy.get('[data-qa="years"]').select('1998');
    cy.get('#newsletter').check();
    cy.get('#optin').check();

    cy.get('[data-qa="first_name"]').type(nome);
    cy.get('[data-qa="last_name"]').type(sobrenome);
    cy.get('[data-qa="company"]').type(faker.company.name());
    cy.get('[data-qa="address"]').type(faker.location.streetAddress());
    cy.get('[data-qa="address2"]').type(faker.location.secondaryAddress());
    cy.get('[data-qa="country"]').select('Canada');
    cy.get('[data-qa="state"]').type(faker.location.state());
    cy.get('[data-qa="city"]').type(faker.location.city());
    cy.get('[data-qa="zipcode"]').type(faker.location.zipCode());
    cy.get('[data-qa="mobile_number"]').type(faker.phone.number());

    cy.get('[data-qa="create-account"]').click();

    // 6. Verify 'ACCOUNT CREATED!' and click 'Continue'
    cy.contains('Account Created!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();

    // 7. Verify 'Logged in as username'
    cy.contains(`Logged in as ${nome}`).should('be.visible');

    // 8. Add products to cart
    cy.get('a[href="/products"]').click();
    cy.contains('All Products').should('be.visible');

    // Clique em 'Add to cart' dentro do primeiro card de produto para garantir elemento único
    cy.get('.product-image-wrapper, .single-products, .product', { timeout: 10000 }).first().as('firstCard');
    cy.get('@firstCard').within(() => {
      cy.contains(/Add to cart/i).click({ force: true });
    });

    // fechar modal/continuar (espera modal e clica no botão apropriado dentro dele)
    cy.get('.modal-content, .modal', { timeout: 10000 }).first().within(() => {
      cy.contains(/Continue Shopping|Continue/i).click({ force: true });
    });

    // Tenta adicionar o segundo produto se existir — busca o segundo card e repete o mesmo fluxo
    cy.get('.product-image-wrapper, .single-products, .product').then($cards => {
      if ($cards.length > 1) {
        cy.wrap($cards[1]).within(() => {
          cy.contains(/Add to cart/i).click({ force: true });
        });
        cy.get('.modal-content, .modal', { timeout: 10000 }).first().within(() => {
          // após adicionar, clicar em 'View Cart' se disponível, senão em 'Continue'
          if (Cypress.$(".modal-content:contains('View Cart')").length) {
            cy.contains(/View Cart/i).click({ force: true });
          } else {
            cy.contains(/Continue Shopping|Continue/i).click({ force: true });
          }
        });
      }
    });

    // 9. Click 'Cart' button
    cy.get('a[href="/view_cart"]').click();

    // 10. Verify cart page
    cy.contains(/Shopping Cart|Cart/).should('be.visible');

    // 11. Click Proceed To Checkout
    cy.contains(/Proceed To Checkout|Checkout/).click();

    // 12. Verify Address Details and Review Your Order
    cy.contains(/Address Details/i).should('be.visible');
    cy.contains(/Review Your Order/i).should('be.visible');

    // 13. Enter description in comment and click 'Place Order'
    cy.get('textarea[name="message"]').first().type('Por favor, enviar em embalagem discreta.');
    cy.contains('Place Order').click();

    // 14. Enter payment details
    cy.get('input[name="name_on_card"]').type(`${nome} ${sobrenome}`);
    cy.get('input[name="card_number"]').type('4242424242424242');
    cy.get('input[name="cvc"]').type('123');
    cy.get('input[name="expiry_month"]').type('12');
    cy.get('input[name="expiry_year"]').type('2025');

    // Intercepta qualquer POST para observar a requisição de pagamento/ordem
    cy.intercept('POST', '**').as('anyPost');

    // 15. Click 'Pay and Confirm Order' (tenta clicar de forma robusta)
    cy.contains(/Pay and Confirm Order/i).click({ force: true });

    // DIAGNÓSTICO: captura screenshot e salva HTML após o clique para ajudar no debug
    cy.wait(500);
    cy.screenshot('case15-after-pay');
    // salva HTML de forma segura: verifica se documentElement existe antes de acessar outerHTML
    cy.document().then(doc => {
      const html = (doc && doc.documentElement && doc.documentElement.outerHTML)
        || (doc && doc.body && doc.body.outerHTML)
        || '';
      cy.writeFile('cypress/logs/case15_after_pay.html', html);
    });

    // Aguarda por uma requisição POST que provavelmente representa o processamento do pedido
    cy.wait('@anyPost', { timeout: 20000 }).then((interception) => {
      const resp = interception && interception.response;
      const respBody = resp && resp.body ? JSON.stringify(resp.body).toLowerCase() : '';

      // Se a resposta indicar sucesso ou contiver 'order', consideramos pedido concluído
      if (resp && (resp.statusCode >= 200 && resp.statusCode < 300) && (respBody.includes('order') || respBody.includes('success') || respBody.includes('placed'))) {
        // validação básica na UI também
        cy.contains(/Your order has been placed|order has been placed|order.*successfully/i, { timeout: 10000 }).should('be.visible');
      } else {
        // fallback: inspeciona o body da página para mensagens relacionadas a order
        cy.get('body', { timeout: 10000 }).then($body => {
          const bodyText = $body.text().toLowerCase();
          if (bodyText.includes('your order has been placed') || /order.*placed/.test(bodyText) || /order.*successfully/.test(bodyText)) {
            cy.contains(/Your order has been placed|order has been placed|order.*successfully/i, { timeout: 10000 }).should('be.visible');
          } else {
            // salva HTML para depuração e lança erro descritivo
            cy.document().then(doc => {
              const html = (doc && doc.documentElement && doc.documentElement.outerHTML) || (doc && doc.body && doc.body.outerHTML) || '';
              cy.writeFile('cypress/logs/case15_after_pay_debug.html', html);
            }).then(() => {
              throw new Error('Mensagem de sucesso do pedido não encontrada após pagamento. Verifique cypress/logs/case15_after_pay_debug.html');
            });
          }
        });
      }
    });

    // 17. Click 'Delete Account' button
    cy.get('a[href="/delete_account"]').click();

    // 18. Verify 'ACCOUNT DELETED!' and click 'Continue'
    cy.contains('Account Deleted!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
  });
});