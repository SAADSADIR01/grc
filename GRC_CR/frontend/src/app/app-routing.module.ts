import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardViewComponent } from './features/dashboard/dashboard-view.component';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  {
    path: 'dashboard',
    component: DashboardViewComponent
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth-view.module').then((module) => module.AuthViewModule)
  },
  {
    path: 'rendez-vous',
    loadChildren: () => import('./features/rendez-vous/rendez-vous-view.module').then((module) => module.RendezVousViewModule)
  },
  {
    path: 'compte-rendu',
    loadChildren: () => import('./features/compte-rendu/compte-rendu-view.module').then((module) => module.CompteRenduViewModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class AppRoutingModule {
}
