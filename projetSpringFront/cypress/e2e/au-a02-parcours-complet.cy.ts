/// <reference types="cypress" />

describe('AU-A02 - Parcours complet connexion / navigation / déconnexion', () => {

  it('devrait permettre un parcours complet enseignant', () => {

    // 1. Aller à la page de login
    cy.visit('http://localhost:4200/login');

    // 2. Saisir identifiant et mot de passe (enseignant)
    cy.get('#identifiant').type('ens1@univ.com');
    cy.get('#password').type('passens1hashed');

    // 3. Soumettre le formulaire de connexion
    cy.get('button[type="submit"]').click();

    // 4. Vérifier la redirection vers le tableau de bord enseignant
    cy.url().should('contain', '/enseignant/gestion-projets');

    // 5. Naviguer vers une première page : Suivi des binômes
    cy.get('li[routerLink="suivi-binomes"]').click();
    cy.url().should('contain', '/enseignant/suivi-binomes');

    // 6. Naviguer vers une deuxième page : Documents associés
    cy.get('li[routerLink="documents"]').click();
    cy.url().should('contain', '/enseignant/documents');

    // 7. Se déconnecter via le bouton Logout
    cy.get('.logout button').click();

    // 8. Vérifier qu’on est bien revenu à la page de login
    cy.url().should('contain', '/login');

    // 9. Vérifier que le formulaire de login est affiché
    cy.contains('LOGIN').should('exist');

    // (Optionnel) 10. Vérifier que la session est vraiment terminée :
    // si on essaie d'accéder directement au tableau de bord enseignant,
    // on doit être redirigé vers /login
    cy.visit('http://localhost:4200/enseignant/gestion-projets');
    cy.url().should('contain', '/login');
  });

});
