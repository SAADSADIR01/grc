import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { Tiers } from '../../../models/tiers.model';

@Component({
  selector: 'app-tiers-search',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  template: `
    <div class="page">
      <div class="page-header"><h2>Recherche Tiers</h2></div>

      <div class="search-bar">
        <input type="text" [(ngModel)]="nomOuRaisonSociale" class="form-control"
               placeholder="Nom / raison sociale" (keyup.enter)="search()" />
        <input type="text" [(ngModel)]="idTiers" class="form-control"
               placeholder="ID tiers" (keyup.enter)="search()" />
        <button class="btn btn-primary" (click)="search()" [disabled]="(nomOuRaisonSociale + idTiers).trim().length < 2">
          🔍 Rechercher
        </button>
      </div>

      <div class="empty" *ngIf="searched && results.length === 0">Aucun tiers trouvé.</div>

      <div class="table-wrap" *ngIf="results.length > 0">
        <table class="tiers-table">
          <thead><tr><th>ID</th><th>Reference</th><th>Nom</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let t of results">
              <td>{{ t.id }}</td>
              <td>{{ t.reference }}</td>
              <td>{{ t.nom }}</td>
              <td><button class="btn btn-sm btn-primary" (click)="selectAndCreate(t)">Creer RDV</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .search-bar { display: grid; grid-template-columns: 1fr 220px auto; gap: 12px; margin-bottom: 24px; }
    .tiers-table { width: 100%; border-collapse: collapse; }
    .tiers-table th, .tiers-table td { border-bottom: 1px solid rgba(255,255,255,0.1); padding: 10px; text-align: left; }
    .btn-sm { padding: 4px 10px; font-size: 0.8rem; }
    .empty { color: rgba(255,255,255,0.4); text-align: center; padding: 32px; }
  `]
})
export class TiersSearchComponent {
  nomOuRaisonSociale = '';
  idTiers = '';
  results: Tiers[] = [];
  searched = false;

  constructor(private api: ApiService, private router: Router) {}

  search(): void {
    const query = this.idTiers.trim() || this.nomOuRaisonSociale.trim();
    if (query.length < 2) return;
    this.api.get<Tiers[]>('charge/tiers/search', { q: query }).subscribe(d => {
      this.results = d;
      this.searched = true;
    });
  }

  selectAndCreate(tiers: Tiers): void {
    this.router.navigate(['/charge/rdv/new'], { queryParams: { tiersId: tiers.id } });
  }
}
