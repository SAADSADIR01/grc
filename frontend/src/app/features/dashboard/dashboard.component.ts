import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `<div style="padding: 2rem; text-align: center; color: white;">Redirection en cours...</div>`
})
export class DashboardComponent implements OnInit {
  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const roles = this.auth.getRoles();
    if (roles.includes('ADMIN')) {
      this.router.navigate(['/admin']);
    } else if (roles.includes('DIRECTEUR_AGENCE')) {
      this.router.navigate(['/directeur']);
    } else if (roles.includes('CHARGE_AFFAIRE')) {
      this.router.navigate(['/charge']);
    } else {
      console.warn('Role non reconnu, redirection impossible.', roles);
    }
  }
}
