import { Routes } from '@angular/router';
import { ChargeComponent } from './charge.component';

export const CHARGE_ROUTES: Routes = [
  {
    path: '',
    component: ChargeComponent,
    children: [
      { path: '', redirectTo: 'rdv', pathMatch: 'full' },
      {
        path: 'rdv',
        loadComponent: () => import('./rdv-list/rdv-list.component').then(m => m.RdvListComponent)
      },
      {
        path: 'rdv/new',
        loadComponent: () => import('./rdv-form/rdv-form.component').then(m => m.RdvFormComponent)
      },
      {
        path: 'rdv/:id/edit',
        loadComponent: () => import('./rdv-form/rdv-form.component').then(m => m.RdvFormComponent)
      },
      {
        path: 'cr/new/:rdvId',
        loadComponent: () => import('./cr-form/cr-form.component').then(m => m.CrFormComponent)
      },
      {
        path: 'cr/:idRdv',
        loadComponent: () => import('./cr-form/cr-form.component').then(m => m.CrFormComponent)
      },
      {
        path: 'tiers',
        loadComponent: () => import('./tiers-search/tiers-search.component').then(m => m.TiersSearchComponent)
      }
    ]
  }
];
