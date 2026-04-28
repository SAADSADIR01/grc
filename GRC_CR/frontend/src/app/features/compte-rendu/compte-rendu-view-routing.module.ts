import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CompteRenduListViewComponent } from './compte-rendu-list/compte-rendu-list-view.component';

const routes: Routes = [
  {
    path: '',
    component: CompteRenduListViewComponent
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
export class CompteRenduViewRoutingModule {
}
