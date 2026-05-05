import { KeycloakService } from 'keycloak-angular';

export function initializeKeycloak(keycloak: KeycloakService) {
  return async () => {
    await keycloak.init({
      config: {
        url: 'http://localhost:8080',
        realm: 'grc-cr',
        clientId: 'grc-cr-frontend'
      },
      initOptions: {
        onLoad: 'login-required',
        checkLoginIframe: false
      }
    });

    // Synchroniser l'utilisateur avec la base Oracle après login
    if (keycloak.isLoggedIn()) {
      const token = await keycloak.getToken();
      try {
        await fetch('http://localhost:8081/api/auth/sync', {
          method: 'POST',
          headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json'
          }
        });
      } catch (e) {
        console.error('Erreur sync user:', e);
      }
    }
  };
}
