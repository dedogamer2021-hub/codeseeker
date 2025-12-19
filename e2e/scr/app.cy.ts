describe('Pruebas E2E App', () => {

    beforeEach(() => {
        cy.visit('/');
    });

    it('Debe cargar la aplicación', () => {
        cy.contains('Welcome');
    });

    it('Debe navegar a Home', () => {
        cy.get('ion-button').first().click();
        cy.url().should('include', '/home');
    });

    it('Debe mostrar contenido principal', () => {
        cy.get('ion-content').should('exist');
    });

});
