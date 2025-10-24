describe('Search Test', () => {
  before(() => {
    cy.visit('http://localhost:4000');
    cy.get('input[name=email]').type('test@user.com');
    cy.get('input[name=password]').type('test123');
    cy.get('button[type=submit]').click();
  });
  it('should perform a search and show result', () => {
    cy.get('input[name=query]').type('cypress');
    cy.get('button[type=submit]').contains('Pesquisar').click();
    cy.contains('Pesquisa realizada:').should('be.visible');
    cy.contains('cypress').should('be.visible');
  });
});
