import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { AuthViewRoutingModule } from './auth-view-routing.module';
import { LoginViewComponent } from './login/login-view.component';

@NgModule({
  declarations: [
    LoginViewComponent
  ],
  imports: [
    CommonModule,
    AuthViewRoutingModule
  ]
})
export class AuthViewModule {
}
