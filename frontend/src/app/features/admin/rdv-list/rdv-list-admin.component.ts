import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { RendezVous } from '../../../models/rdv.model';
import { User } from '../../../models/user.model';
import { TableComponent, TableColumn, TableAction } from '../../../shared/components/table/table.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { KeycloakService } from 'keycloak-angular';

@Component({
  selector: 'app-rdv-list-admin',
  standalone: true,
  imports: [NgFor, FormsModule, TableComponent, ModalComponent],
  templateUrl: './rdv-list-admin.component.html',
  styleUrls: ['./rdv-list-admin.component.scss']
})
export class RdvListAdminComponent implements OnInit {
  rdvList: RendezVous[] = [];
  users: User[] = [];
  loading = false;
  showReassignModal = false;
  selectedRdvId: number | null = null;
  selectedUserId: number | null = null;

  columns: TableColumn[] = [
    { key: 'dateEntretient', label: 'Date', type: 'date' },
    { key: 'tiers.nom',       label: 'Tiers' },
    { key: 'user.username',   label: 'Chargé' },
    { key: 'agence.nom',      label: 'Agence' },
    { key: 'lieu',            label: 'Lieu' },
    { key: 'statut',          label: 'Statut', type: 'badge' }
  ];

  actions: TableAction[] = [
    { label: 'Réaffecter', icon: '🔄', class: 'btn-warning' }
  ];

  constructor(private api: ApiService, private keycloak: KeycloakService) {}

  async ngOnInit(): Promise<void> {
    const token = await this.keycloak.getToken();
    const payload = JSON.parse(atob(token.split('.')[1]));
    console.log('REALM ACCESS:', payload.realm_access);
    console.log('ROLES:', payload.realm_access?.roles);

    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.api.get<RendezVous[]>('admin/rdv').subscribe({
      next: d => { this.rdvList = d; this.loading = false; },
      error: () => { this.loading = false; }
    });
    this.api.get<User[]>('admin/users').subscribe(u => this.users = u);
  }

  onAction(e: { action: string; row: Record<string, unknown> }): void {
    if (e.action === 'Réaffecter') {
      this.selectedRdvId = (e.row as unknown as RendezVous).id;
      this.showReassignModal = true;
    }
  }

  reassign(): void {
    if (!this.selectedRdvId || !this.selectedUserId) return;
    this.api.put('admin/rdv/reassign', { idRdv: this.selectedRdvId, idUser: this.selectedUserId })
      .subscribe(() => { this.showReassignModal = false; this.loadData(); });
  }

  get tableData(): Record<string, unknown>[] {
    return this.rdvList as unknown as Record<string, unknown>[];
  }
}
