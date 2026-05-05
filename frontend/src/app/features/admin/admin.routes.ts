import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'rdv', pathMatch: 'full' },
      {
        path: 'rdv',
        loadComponent: () => import('./rdv-list/rdv-list-admin.component').then(m => m.RdvListAdminComponent)
      },
      {
        path: 'cr',
        loadComponent: () => import('./cr-list/cr-list-admin.component').then(m => m.CrListAdminComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./users/user-list-admin.component').then(m => m.UserListAdminComponent)
      },
      {
        path: 'pilotage',
        loadComponent: () => import('./pilotage/pilotage.component').then(m => m.PilotageComponent)
      },
      {
        path: 'parametres',
        loadComponent: () => import('./parametres/parametres.component').then(m => m.ParametresComponent)
      }
    ]
  }
];
