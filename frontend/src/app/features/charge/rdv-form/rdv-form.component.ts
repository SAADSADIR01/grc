import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { RendezVous, ObjetEntretien } from '../../../models/rdv.model';
import { Tiers } from '../../../models/tiers.model';
import { Agence } from '../../../models/user.model';

@Component({
  selector: 'app-rdv-form',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h2>{{ isEdit ? 'Modifier le RDV' : 'Nouveau RDV' }}</h2>
        <button class="btn btn-secondary" (click)="router.navigate(['/charge/rdv'])">← Retour</button>
      </div>

      <div class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</div>

      <form class="form-card" (ngSubmit)="onSubmit()">
        <div class="form-row">
          <div class="form-group">
            <label>Tiers *</label>
            <input type="text" [(ngModel)]="tiersQuery" name="tiersQuery"
                   class="form-control" placeholder="Rechercher un tiers…" (input)="searchTiers()" />
            <ul class="dropdown" *ngIf="tiersSuggestions.length > 0">
              <li *ngFor="let t of tiersSuggestions" (click)="selectTiers(t)">
                {{ t.reference }} — {{ t.nom }}
              </li>
            </ul>
            <div class="selected-tag" *ngIf="selectedTiers">✓ {{ selectedTiers.nom }}</div>
          </div>
          <div class="form-group">
            <label>Agence *</label>
            <select [(ngModel)]="form.agenceId" name="agenceId" class="form-control" required>
              <option [ngValue]="null">-- Sélectionner --</option>
              <option *ngFor="let a of agences" [value]="a.id">{{ a.nom }}</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Date d'entretien *</label>
          <input type="date" [(ngModel)]="form.dateEntretient" name="date" class="form-control" [min]="today" required />
          </div>
          <div class="form-group">
            <label>Lieu *</label>
          <input type="text" [(ngModel)]="form.lieu" name="lieu" class="form-control" maxlength="80" required />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Heure début *</label>
            <input type="datetime-local" [(ngModel)]="form.heureDebut" name="debut" class="form-control" required />
          </div>
          <div class="form-group">
            <label>Heure fin *</label>
            <input type="datetime-local" [(ngModel)]="form.heureFin" name="fin" class="form-control" required />
          </div>
        </div>
        <div class="selected-tag" *ngIf="calculatedDuree > 0">Duree calculee: {{ calculatedDuree }} minutes</div>

        <div class="form-group">
          <label>Objets d'entretien</label>
          <div class="checkbox-list">
            <label *ngFor="let o of objets" class="checkbox-item">
              <input type="checkbox" [value]="o.id"
                     [checked]="isObjetSelected(o.id)"
                     (change)="toggleObjet(o.id, $event)" />
              {{ o.libelle }}
            </label>
          </div>
        </div>

        <div class="form-group">
          <label>Commentaire</label>
          <textarea [(ngModel)]="form.commentaire" name="commentaire"
                    class="form-control" rows="3"></textarea>
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-secondary"
                  (click)="router.navigate(['/charge/rdv'])">Abandonner</button>
          <button type="submit" class="btn btn-primary" [disabled]="saving">
            {{ saving ? 'Enregistrement…' : (isEdit ? 'Modifier' : 'Créer le RDV') }}
          </button>
        </div>
      </form>
    </div>
  `
})
export class RdvFormComponent implements OnInit {
  isEdit = false;
  rdvId: number | null = null;
  saving = false;
  errorMsg = '';
  tiersQuery = '';
  tiersSuggestions: Tiers[] = [];
  selectedTiers: Tiers | null = null;
  agences: Agence[] = [];
  objets: ObjetEntretien[] = [];
  selectedObjetIds: number[] = [];
  calculatedDuree = 0;
  today = new Date().toISOString().slice(0, 10);

  form = {
    dateEntretient: '',
    heureDebut: '',
    heureFin: '',
    lieu: '',
    commentaire: '',
    tiersId: null as number | null,
    userId: null as number | null,
    agenceId: null as number | null,
    objetIds: [] as number[]
  };

  constructor(
    private api: ApiService,
    private authService: AuthService,
    private route: ActivatedRoute,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.form.userId = this.authService.getUserId();
    this.api.get<Agence[]>('admin/agences').subscribe(d => this.agences = d);
    this.api.get<ObjetEntretien[]>('charge/objets').subscribe(d => this.objets = d);

    const tiersId = this.route.snapshot.queryParamMap.get('tiersId');
    if (tiersId) this.form.tiersId = +tiersId;
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.rdvId = +id;
      this.api.get<RendezVous>(`charge/rdv/user/${this.form.userId}`).subscribe(rdvList => {
        const rdv = (rdvList as unknown as RendezVous[]).find(r => r.id === this.rdvId);
        if (rdv) this.patchForm(rdv);
      });
    }
  }

  patchForm(rdv: RendezVous): void {
    this.form.dateEntretient = rdv.dateEntretient ?? '';
    this.form.heureDebut = rdv.heureDebut ?? '';
    this.form.heureFin = rdv.heureFin ?? '';
    this.form.lieu = rdv.lieu ?? '';
    this.form.commentaire = rdv.commentaire ?? '';
    this.form.agenceId = rdv.agence?.id ?? null;
    if (rdv.tiers) { this.selectedTiers = rdv.tiers; this.tiersQuery = rdv.tiers.nom; this.form.tiersId = rdv.tiers.id; }
    this.selectedObjetIds = rdv.objets?.map(o => o.id) ?? [];
  }

  searchTiers(): void {
    if (this.tiersQuery.length < 2) { this.tiersSuggestions = []; return; }
    this.api.get<Tiers[]>('charge/tiers/search', { q: this.tiersQuery })
      .subscribe(d => this.tiersSuggestions = d);
  }

  selectTiers(t: Tiers): void {
    this.selectedTiers = t;
    this.tiersQuery = t.nom;
    this.form.tiersId = t.id;
    this.tiersSuggestions = [];
  }

  isObjetSelected(id: number): boolean { return this.selectedObjetIds.includes(id); }

  toggleObjet(id: number, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) this.selectedObjetIds.push(id);
    else this.selectedObjetIds = this.selectedObjetIds.filter(i => i !== id);
  }

  onSubmit(): void {
    this.errorMsg = '';
    if (this.form.lieu.length > 80) {
      this.errorMsg = 'Le lieu ne doit pas depasser 80 caracteres.';
      return;
    }
    if (!this.form.heureDebut || !this.form.heureFin || this.form.heureFin <= this.form.heureDebut) {
      this.errorMsg = "L'heure de fin doit etre superieure a l'heure de debut.";
      return;
    }
    this.calculatedDuree = Math.floor(
      (new Date(this.form.heureFin).getTime() - new Date(this.form.heureDebut).getTime()) / 60000
    );
    this.saving = true;
    this.form.objetIds = this.selectedObjetIds;
    const req$ = this.isEdit
      ? this.api.put(`charge/rdv/${this.rdvId}`, this.form)
      : this.api.post('charge/rdv', this.form);

    req$.subscribe({
      next: () => { this.saving = false; this.router.navigate(['/charge/rdv']); },
      error: (err) => {
        this.saving = false;
        this.errorMsg = err?.error?.error ?? 'Une erreur est survenue';
      }
    });
  }
}
