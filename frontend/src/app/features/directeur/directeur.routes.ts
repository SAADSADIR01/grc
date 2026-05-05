import { Routes } from '@angular/router';
import { DirecteurLayoutComponent } from './directeur-layout.component';

export const DIRECTEUR_ROUTES: Routes = [
  {
    path: '',
    component: DirecteurLayoutComponent,
    children: [
      { path: '', redirectTo: 'rdv-collaborateurs', pathMatch: 'full' },
      {
        path: 'rdv-collaborateurs',
        loadComponent: () =>
          import('./rdv-collaborateurs/rdv-collaborateurs.component').then(m => m.RdvCollaborateursComponent)
      },
      {
        path: 'cr-rattaches',
        loadComponent: () =>
          import('./cr-rattaches/cr-rattaches.component').then(m => m.CrRattachesComponent)
      }
    ]
  }
];
