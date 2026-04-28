import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RendezVousListViewComponent } from './rendez-vous-list/rendez-vous-list-view.component';

const routes: Routes = [
  {
    path: '',
    component: RendezVousListViewComponent
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class RendezVousViewRoutingModule {
}
