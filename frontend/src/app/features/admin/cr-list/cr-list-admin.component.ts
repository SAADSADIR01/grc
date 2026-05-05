import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { CompteRendu } from '../../../models/cr.model';
import { TableComponent, TableColumn } from '../../../shared/components/table/table.component';

@Component({
  selector: 'app-cr-list-admin',
  standalone: true,
  imports: [TableComponent],
  templateUrl: './cr-list-admin.component.html'
})
export class CrListAdminComponent implements OnInit {
  crList: CompteRendu[] = [];
  loading = false;

  columns: TableColumn[] = [
    { key: 'rendezVous.dateEntretient', label: 'Date RDV',   type: 'date' },
    { key: 'rendezVous.tiers.nom',      label: 'Tiers' },
    { key: 'rendezVous.user.username',  label: 'Chargé' },
    { key: 'statut',                    label: 'Statut CR',  type: 'badge' },
    { key: 'dateCreation',              label: 'Créé le',    type: 'date' }
  ];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.api.get<CompteRendu[]>('admin/cr').subscribe({
      next: d => { this.crList = d; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  get tableData(): Record<string, unknown>[] {
    return this.crList as unknown as Record<string, unknown>[];
  }
}
