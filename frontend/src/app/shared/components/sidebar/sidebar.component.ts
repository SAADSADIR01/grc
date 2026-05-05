import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

interface MenuItem { label: string; icon: string; route: string; }

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  collapsed = false;
  role: string | null = null;
  roles: string[] = [];
  menuItems: MenuItem[] = [];

  private menus: Record<string, MenuItem[]> = {
    ADMIN: [
      { label: 'Rendez-vous',  icon: '📅', route: '/admin/rdv' },
      { label: 'Comptes-rendus', icon: '📋', route: '/admin/cr' },
      { label: 'Utilisateurs', icon: '👤', route: '/admin/users' },
      { label: 'Pilotage',     icon: '📊', route: '/admin/pilotage' },
      { label: 'Paramètres',   icon: '⚙️', route: '/admin/parametres' }
    ],
    DIRECTEUR_AGENCE: [
      { label: 'RDV collaborateurs', icon: '👥', route: '/directeur/rdv-collaborateurs' },
      { label: 'CR rattachés',       icon: '📋', route: '/directeur/cr-rattaches' }
    ],
    CHARGE_AFFAIRE: [
      { label: 'Mes RDV',        icon: '📅', route: '/charge/rdv' },
      { label: 'Recherche tiers', icon: '🔍', route: '/charge/tiers' }
    ]
  };

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.roles = this.authService.getRoles();
    this.role = this.authService.getRole();
    const uniqueItems = new Map<string, MenuItem>();
    this.roles.forEach(roleName => {
      (this.menus[roleName] ?? []).forEach(item => uniqueItems.set(item.route, item));
    });
    this.menuItems = Array.from(uniqueItems.values());
  }

  toggle(): void { this.collapsed = !this.collapsed; }
  logout(): void { this.authService.logout(); }
  isActive(route: string): boolean { return this.router.url.startsWith(route); }
  navigate(route: string): void { this.router.navigate([route]); }
}

