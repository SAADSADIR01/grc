import {
  KeycloakService
} from "./chunk-ZW3FD4EU.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-EZB3N4GC.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  keycloak;
  constructor(keycloak) {
    this.keycloak = keycloak;
  }
  logout() {
    this.keycloak.logout();
  }
  getRoles() {
    return this.keycloak.getUserRoles();
  }
  getRole() {
    const roles = this.getRoles();
    if (roles.includes("ADMIN"))
      return "ADMIN";
    if (roles.includes("DIRECTEUR_AGENCE"))
      return "DIRECTEUR_AGENCE";
    if (roles.includes("CHARGE_AFFAIRE"))
      return "CHARGE_AFFAIRE";
    return roles.length > 0 ? roles[0] : null;
  }
  // Assuming userId is still needed or we might return a dummy/null. 
  // With Keycloak, you usually identify users by username or keycloak ID (subject).
  getUserId() {
    const tokenParsed = this.keycloak.getKeycloakInstance().tokenParsed;
    return tokenParsed?.userId ? Number(tokenParsed.userId) : null;
  }
  getUsername() {
    return this.keycloak.getUsername();
  }
  isLoggedIn() {
    return this.keycloak.isLoggedIn();
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)(\u0275\u0275inject(KeycloakService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: KeycloakService }], null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-HANQ2LMG.js.map
