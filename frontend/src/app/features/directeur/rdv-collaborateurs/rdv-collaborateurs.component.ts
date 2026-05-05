import { Component, OnInit } from '@angular/core';
import { NgFor, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { RendezVous } from '../../../models/rdv.model';
import { User, Agence } from '../../../models/user.model';
import { TableComponent, TableColumn, TableAction } from '../../../shared/components/table/table.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';

@Component({
  selector: 'app-rdv-collaborateurs',
  standalone: true,
  imports: [NgFor, CommonModule, FormsModule, TableComponent, ModalComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h2>RDV Collaborateurs</h2>
        <div class="filters">
          <select [(ngModel)]="selectedAgenceId" (ngModelChange)="onAgenceChange($event)" class="form-control">
            <option [ngValue]="null">Toutes les agences</option>
            <option *ngFor="let a of agences" [value]="a.id">{{ a.nom }}</option>
          </select>
          <select [(ngModel)]="selectedUserId" (ngModelChange)="onUserChange($event)" class="form-control">
            <option [ngValue]="null">Tous les chargés</option>
            <option *ngFor="let u of users" [value]="u.id">{{ u.nom }} {{ u.prenom }}</option>
          </select>
        </div>
      </div>
      <app-table [columns]="columns" [data]="tableData" [actions]="actions"
                 [loading]="loading" (actionClick)="onAction($event)">
      </app-table>
      <app-modal title="Réaffecter le RDV" [show]="showModal" (closeModal)="showModal = false">
        <div class="form-group">
          <label>Choisir un collaborateur</label>
          <select [(ngModel)]="targetUserId" class="form-control">
            <option [ngValue]="null">-- Sélectionner --</option>
            <option *ngFor="let u of users" [value]="u.id">{{ u.nom }} {{ u.prenom }}</option>
          </select>
        </div>
        <div class="modal-actions">
          <button class="btn btn-danger" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="reassign()">Confirmer</button>
        </div>
      </app-modal>
    </div>
  `
})
export class RdvCollaborateursComponent implements OnInit {
  rdvList: RendezVous[] = [];
  users: User[] = [];
  agences: Agence[] = [];
  loading = false;
  showModal = false;
  selectedRdvId: number | null = null;
  selectedAgenceId: number | null = null;
  selectedUserId: number | null = null;
  targetUserId: number | null = null;

  columns: TableColumn[] = [
    { key: 'dateEntretient', label: 'Date',    type: 'date' },
    { key: 'tiers.nom',      label: 'Tiers' },
    { key: 'user.username',  label: 'Chargé' },
    { key: 'agence.nom',     label: 'Agence' },
    { key: 'statut',         label: 'Statut', type: 'badge' }
  ];

  actions: TableAction[] = [{ label: 'Réaffecter', icon: '🔄', class: 'btn-warning' }];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<User[]>('admin/users').subscribe(u => this.users = u);
    this.api.get<Agence[]>('admin/agences').subscribe(a => this.agences = a);
    this.loadAll();
  }

  loadAll(): void {
    this.loading = true;
    this.api.get<RendezVous[]>('admin/rdv').subscribe({
      next: d => { this.rdvList = d; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  onAgenceChange(id: number | null): void {
    if (!id) { this.loadAll(); return; }
    this.loading = true;
    this.api.get<RendezVous[]>(`directeur/rdv/agence/${id}`).subscribe({
      next: d => { this.rdvList = d; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  onUserChange(id: number | null): void {
    if (!id) { this.loadAll(); return; }
    this.loading = true;
    this.api.get<RendezVous[]>(`directeur/rdv/user/${id}`).subscribe({
      next: d => { this.rdvList = d; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  onAction(e: { action: string; row: Record<string, unknown> }): void {
    this.selectedRdvId = (e.row as unknown as RendezVous).id;
    this.showModal = true;
  }

  reassign(): void {
    if (!this.selectedRdvId || !this.targetUserId) return;
    this.api.put('directeur/rdv/reassign', { idRdv: this.selectedRdvId, idUser: this.targetUserId })
      .subscribe(() => { this.showModal = false; this.loadAll(); });
  }

  get tableData(): Record<string, unknown>[] {
    return this.rdvList as unknown as Record<string, unknown>[];
  }
}
