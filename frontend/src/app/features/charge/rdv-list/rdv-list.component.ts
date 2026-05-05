import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { RendezVous } from '../../../models/rdv.model';
import { TableComponent, TableColumn, TableAction } from '../../../shared/components/table/table.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';

@Component({
  selector: 'app-rdv-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TableComponent, ModalComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h2>Mes Rendez-vous</h2>
        <button class="btn btn-primary" (click)="router.navigate(['/charge/rdv/new'])">+ Nouveau RDV</button>
      </div>

      <div class="filters">
        <div class="form-group">
          <label>Date début</label>
          <input type="date" [(ngModel)]="dateDebut" class="form-control" />
        </div>
        <div class="form-group">
          <label>Date fin</label>
          <input type="date" [(ngModel)]="dateFin" class="form-control" />
        </div>
        <button class="btn btn-secondary" (click)="loadRdv()">Filtrer</button>
      </div>
      <div class="error-msg" *ngIf="filterError">{{ filterError }}</div>

      <app-table [columns]="columns" [data]="tableData" [actions]="actions"
                 [loading]="loading" (actionClick)="onAction($event)">
      </app-table>

      <app-modal title="Annuler le RDV" [show]="showCancelModal" (closeModal)="showCancelModal = false">
        <div class="form-group">
          <label>Motif d'annulation *</label>
          <textarea [(ngModel)]="motifAnnulation" class="form-control" rows="3"
                    placeholder="Saisissez le motif d'annulation"></textarea>
        </div>
        <div class="modal-actions">
          <button class="btn btn-secondary" (click)="showCancelModal = false">Retour</button>
          <button class="btn btn-danger" (click)="confirmCancel()" [disabled]="!motifAnnulation.trim()">
            Confirmer l'annulation
          </button>
        </div>
      </app-modal>
    </div>
  `
})
export class RdvListComponent implements OnInit {
  rdvList: RendezVous[] = [];
  loading = false;
  dateDebut = '';
  dateFin = '';
  showCancelModal = false;
  selectedRdvId: number | null = null;
  motifAnnulation = '';
  filterError = '';

  columns: TableColumn[] = [
    { key: 'dateEntretient', label: 'Date',   type: 'date' },
    { key: 'tiers.nom',      label: 'Tiers' },
    { key: 'lieu',           label: 'Lieu' },
    { key: 'duree',          label: 'Durée (min)' },
    { key: 'statut',         label: 'Statut',  type: 'badge' },
    { key: 'hasCr',          label: 'CR' }
  ];

  actions: TableAction[] = [
    { label: 'Consulter',  icon: '👁️', class: 'btn-info' },
    { label: 'Modifier',   icon: '✏️',  class: 'btn-primary',
      condition: r => (r as unknown as RendezVous).statut !== 'ANNULE' },
    { label: 'Annuler',    icon: '🚫',  class: 'btn-danger',
      condition: r => (r as unknown as RendezVous).statut === 'VALIDE' },
    { label: 'Créer CR',   icon: '📝',  class: 'btn-success',
      condition: r => !(r as unknown as RendezVous).hasCr },
    { label: 'Éditer CR',  icon: '📋',  class: 'btn-warning',
      condition: r => !!(r as unknown as RendezVous).hasCr }
  ];

  constructor(
    private api: ApiService,
    private authService: AuthService,
    public router: Router
  ) {}

  ngOnInit(): void {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    this.dateDebut = firstDay.toISOString().slice(0, 10);
    this.dateFin = lastDay.toISOString().slice(0, 10);
    this.loadRdv();
  }

  loadRdv(): void {
    if (!this.dateDebut || !this.dateFin) {
      this.filterError = 'Les dates de debut et de fin sont obligatoires.';
      this.rdvList = [];
      return;
    }
    this.filterError = '';
    const userId = this.authService.getUserId();
    if (!userId) return;
    this.loading = true;
    this.api.get<RendezVous[]>(`charge/rdv/user/${userId}`).subscribe({
      next: d => {
        this.rdvList = d.filter(r => r.dateEntretient >= this.dateDebut && r.dateEntretient <= this.dateFin);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  onAction(e: { action: string; row: Record<string, unknown> }): void {
    const rdv = e.row as unknown as RendezVous;
    switch (e.action) {
      case 'Modifier':  this.router.navigate(['/charge/rdv', rdv.id, 'edit']); break;
      case 'Annuler':   this.selectedRdvId = rdv.id; this.motifAnnulation = ''; this.showCancelModal = true; break;
      case 'Créer CR':  this.router.navigate(['/charge/cr/new', rdv.id]); break;
      case 'Éditer CR': this.router.navigate(['/charge/cr', rdv.id]); break;
    }
  }

  confirmCancel(): void {
    if (!this.selectedRdvId || !this.motifAnnulation.trim()) return;
    this.api.put(`charge/rdv/${this.selectedRdvId}/annuler`, { motif: this.motifAnnulation })
      .subscribe(() => { this.showCancelModal = false; this.loadRdv(); });
  }

  get tableData(): Record<string, unknown>[] {
    return this.rdvList as unknown as Record<string, unknown>[];
  }
}
