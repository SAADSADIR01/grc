import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private keycloak: KeycloakService) {}

  logout(): void {
    this.keycloak.logout();
  }

  getRoles(): string[] {
    return this.keycloak.getUserRoles();
  }

  getRole(): string | null {
    const roles = this.getRoles();
    if (roles.includes('ADMIN')) return 'ADMIN';
    if (roles.includes('DIRECTEUR_AGENCE')) return 'DIRECTEUR_AGENCE';
    if (roles.includes('CHARGE_AFFAIRE')) return 'CHARGE_AFFAIRE';
    return roles.length > 0 ? roles[0] : null;
  }

  // Assuming userId is still needed or we might return a dummy/null. 
  // With Keycloak, you usually identify users by username or keycloak ID (subject).
  getUserId(): number | null {
    // Return null or extract from token if you mapped a custom claim in Keycloak
    const tokenParsed = this.keycloak.getKeycloakInstance().tokenParsed as any;
    return tokenParsed?.userId ? Number(tokenParsed.userId) : null;
  }
  
  getUsername(): string {
    return this.keycloak.getUsername();
  }

  isLoggedIn(): boolean {
    return this.keycloak.isLoggedIn();
  }
}
