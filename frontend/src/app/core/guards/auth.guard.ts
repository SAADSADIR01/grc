import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    // Should not happen if onLoad: 'login-required' is set
    return false;
  }

  const requiredRole = route.data['role'] as string | undefined;
  const roles = auth.getRoles();
  if (requiredRole && !roles.includes(requiredRole)) {
    if (roles.includes('ADMIN')) router.navigate(['/admin/pilotage']);
    else if (roles.includes('DIRECTEUR_AGENCE')) router.navigate(['/directeur/rdv-collaborateurs']);
    else if (roles.includes('CHARGE_AFFAIRE')) router.navigate(['/charge/rdv']);
    else return false;
    return false;
  }

  return true;
};
