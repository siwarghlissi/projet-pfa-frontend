describe('AU-A01 - Connexion utilisateur réussie', () => {

  it('devrait connecter un utilisateur valide', () => {

    // 1. Aller à la page de login
    cy.visit('http://localhost:4200/login');

    // 2. Entrer identifiant
    cy.get('#identifiant').type('ens1@univ.com');

    // 3. Entrer mot de passe
    cy.get('#password').type('passens1hashed');

    // 4. Cliquer sur "Se connecter"
    cy.get('button[type="submit"]').click();

    // 5. Vérifier la redirection VRAIE de ton app
    cy.url().should('contain', '/enseignant/gestion-projets');

    // 6. Vérifier qu’on n’est plus sur la page login
    cy.contains('LOGIN').should('not.exist');
  });

});
