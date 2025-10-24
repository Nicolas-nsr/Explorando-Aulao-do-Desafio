describe('Login Test', () => {
  it('should login successfully with valid credentials', () => {
    cy.visit('http://localhost:4000');
    cy.get('input[name=email]').type('test@user.com');
    cy.get('input[name=password]').type('test123');
    cy.get('button[type=submit]').click();
    cy.contains('Bem-vindo, test@user.com').should('be.visible');
  });
});
