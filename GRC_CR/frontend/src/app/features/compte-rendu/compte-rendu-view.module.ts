import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { CompteRenduViewRoutingModule } from './compte-rendu-view-routing.module';
import { CompteRenduListViewComponent } from './compte-rendu-list/compte-rendu-list-view.component';

@NgModule({
  declarations: [
    CompteRenduListViewComponent
  ],
  imports: [
    CommonModule,
    CompteRenduViewRoutingModule
  ]
})
export class CompteRenduViewModule {
}
