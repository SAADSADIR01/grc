import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { RendezVousViewRoutingModule } from './rendez-vous-view-routing.module';
import { RendezVousListViewComponent } from './rendez-vous-list/rendez-vous-list-view.component';

@NgModule({
  declarations: [
    RendezVousListViewComponent
  ],
  imports: [
    CommonModule,
    RendezVousViewRoutingModule
  ]
})
export class RendezVousViewModule {
}
