import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'admin',
    canActivate: [authGuard],
    data: { role: 'ADMIN' },
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  {
    path: 'directeur',
    canActivate: [authGuard],
    data: { role: 'DIRECTEUR_AGENCE' },
    loadChildren: () => import('./features/directeur/directeur.routes').then(m => m.DIRECTEUR_ROUTES)
  },
  {
    path: 'charge',
    canActivate: [authGuard],
    data: { role: 'CHARGE_AFFAIRE' },
    loadChildren: () => import('./features/charge/charge.routes').then(m => m.CHARGE_ROUTES)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  { path: '**', redirectTo: 'dashboard' }
];
