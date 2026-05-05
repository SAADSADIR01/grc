import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { TableAction, TableColumn, TableComponent } from '../../../shared/components/table/table.component';
import { Agence, User } from '../../../models/user.model';

interface UserPayload {
  username: string;
  password?: string;
  nom: string;
  prenom: string;
  email: string;
  agenceId: number | null;
  roles: string[];
}

@Component({
  selector: 'app-user-list-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, TableComponent, ModalComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h2>Utilisateurs</h2>
        <button class="btn btn-primary" (click)="openCreate()">Creer utilisateur</button>
      </div>

      <app-table [columns]="columns" [data]="tableData" [actions]="actions" [loading]="loading"
                 (actionClick)="onAction($event)"></app-table>

      <app-modal [show]="showModal" title="Utilisateur" (closeModal)="showModal = false">
        <div class="form-row">
          <div class="form-group"><label>Nom</label><input class="form-control" [(ngModel)]="form.nom" /></div>
          <div class="form-group"><label>Prenom</label><input class="form-control" [(ngModel)]="form.prenom" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Email</label><input class="form-control" [(ngModel)]="form.email" /></div>
          <div class="form-group"><label>Username</label><input class="form-control" [(ngModel)]="form.username" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Password</label><input type="password" class="form-control" [(ngModel)]="form.password" /></div>
          <div class="form-group">
            <label>Agence</label>
            <select class="form-control" [(ngModel)]="form.agenceId">
              <option [ngValue]="null">-- Selectionner --</option>
              <option *ngFor="let a of agences" [ngValue]="a.id">{{ a.nom }}</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Roles</label>
          <div class="checkbox-list">
            <label class="checkbox-item" *ngFor="let role of roleOptions">
              <input type="checkbox" [checked]="form.roles.includes(role)" (change)="toggleRole(role, $event)" />
              {{ role }}
            </label>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-secondary" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveUser()">Sauvegarder</button>
        </div>
      </app-modal>
    </div>
  `
})
export class UserListAdminComponent implements OnInit {
  users: User[] = [];
  agences: Agence[] = [];
  loading = false;
  showModal = false;
  selectedUserId: number | null = null;

  roleOptions = ['ADMIN', 'DIRECTEUR_AGENCE', 'CHARGE_AFFAIRE'];
  form: UserPayload = this.emptyForm();

  columns: TableColumn[] = [
    { key: 'id', label: 'ID' },
    { key: 'nom', label: 'Nom' },
    { key: 'prenom', label: 'Prenom' },
    { key: 'email', label: 'Email' },
    { key: 'agence.nom', label: 'Agence' },
    { key: 'rolesDisplay', label: 'Roles' }
  ];

  actions: TableAction[] = [
    { label: 'Modifier', icon: '✏️', class: 'btn-primary' },
    { label: 'Desactiver', icon: '🚫', class: 'btn-danger' }
  ];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<Agence[]>('admin/agences').subscribe(d => this.agences = d);
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.api.get<User[]>('admin/users').subscribe({
      next: d => { this.users = d; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  openCreate(): void {
    this.selectedUserId = null;
    this.form = this.emptyForm();
    this.showModal = true;
  }

  onAction(event: { action: string; row: Record<string, unknown> }): void {
    const row = event.row as unknown as User;
    if (event.action === 'Modifier') {
      this.selectedUserId = row.id;
      this.form = {
        username: row.username,
        password: '',
        nom: row.nom,
        prenom: row.prenom,
        email: row.email,
        agenceId: row.agence?.id ?? null,
        roles: [...(row.roles ?? [])]
      };
      this.showModal = true;
      return;
    }
    if (event.action === 'Desactiver') {
      this.api.delete<void>(`admin/users/${row.id}`).subscribe(() => this.loadUsers());
    }
  }

  toggleRole(role: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) this.form.roles = [...new Set([...this.form.roles, role])];
    else this.form.roles = this.form.roles.filter(r => r !== role);
  }

  saveUser(): void {
    const req$ = this.selectedUserId
      ? this.api.put(`admin/users/${this.selectedUserId}`, this.form)
      : this.api.post('admin/users', this.form);
    req$.subscribe(() => {
      this.showModal = false;
      this.loadUsers();
    });
  }

  get tableData(): Record<string, unknown>[] {
    return this.users.map(u => ({ ...u, rolesDisplay: (u.roles ?? []).join(', ') })) as unknown as Record<string, unknown>[];
  }

  private emptyForm(): UserPayload {
    return { username: '', password: '', nom: '', prenom: '', email: '', agenceId: null, roles: [] };
  }
}
