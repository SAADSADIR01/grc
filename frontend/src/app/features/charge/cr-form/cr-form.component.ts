import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { CompteRendu, PointOrdreDuJour } from '../../../models/cr.model';
import { RendezVous } from '../../../models/rdv.model';

@Component({
  selector: 'app-cr-form',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h2>{{ isEdit ? 'Éditer le CR' : 'Nouveau Compte-Rendu' }}</h2>
        <button class="btn btn-secondary" (click)="router.navigate(['/charge/rdv'])">← Retour</button>
      </div>

      <div class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</div>
      <div class="success-msg" *ngIf="successMsg">{{ successMsg }}</div>

      <div class="cr-card" *ngIf="rdv">
        <div class="cr-header">
          <div class="info-row">
            <span class="label">Tiers :</span>
            <span>{{ rdv.tiers?.nom }}</span>
          </div>
          <div class="info-row">
            <span class="label">Date :</span>
            <span>{{ rdv.dateEntretient }}</span>
          </div>
          <div class="info-row">
            <span class="label">Lieu :</span>
            <span>{{ rdv.lieu }}</span>
          </div>
          <div class="info-row">
            <span class="label">Chargé :</span>
            <span>{{ rdv.user?.nom }} {{ rdv.user?.prenom }}</span>
          </div>
        </div>
      </div>

      <form (ngSubmit)="save(false)">
        <!-- Points d'ordre du jour -->
        <div class="section">
          <div class="section-header">
            <h3>Points d'ordre du jour</h3>
            <button type="button" class="btn btn-sm btn-success" (click)="addPoint()">+ Ajouter</button>
          </div>
          <div class="poj-list">
            <div class="poj-item" *ngFor="let p of points; let i = index">
              <span class="poj-num">{{ i + 1 }}</span>
              <input type="text" [(ngModel)]="p.libelle" [name]="'poj_' + i"
                     class="form-control" placeholder="Libellé du point" />
              <button type="button" class="btn btn-sm btn-danger" (click)="removePoint(i)">✕</button>
            </div>
            <div class="empty-poj" *ngIf="points.length === 0">Aucun point ajouté</div>
          </div>
        </div>

        <!-- Opportunités (13 lignes) -->
        <div class="section">
          <h3>Opportunités détectées</h3>
          <div class="form-group" *ngFor="let opp of opportunites; let i = index">
            <label>{{ opp.label }}</label>
            <input type="text" [(ngModel)]="opp.valeur" [name]="'opp_' + i" class="form-control" />
          </div>
        </div>

        <!-- Résultats -->
        <div class="section">
          <h3>Résultats de l'entretien</h3>
          <div class="form-group">
            <label>Synthèse / Résultats</label>
            <textarea [(ngModel)]="resultats" name="resultats" class="form-control" rows="5"
                      placeholder="Saisir les résultats et actions décidées…"></textarea>
          </div>
        </div>

        <!-- Date prochain RDV -->
        <div class="section">
          <div class="form-group">
            <label>Date du prochain RDV</label>
            <input type="date" [(ngModel)]="dateProchaineRdv" name="dateProchain" class="form-control" />
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-secondary" (click)="router.navigate(['/charge/rdv'])">Abandonner</button>
          <button type="button" class="btn btn-secondary" (click)="save(false)" [disabled]="saving">
            💾 Sauvegarder (brouillon)
          </button>
          <button type="button" class="btn btn-success" (click)="save(true)" [disabled]="saving">
            ✅ Valider le CR
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .cr-card { background: var(--card, #16213e); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 16px; margin-bottom: 24px; }
    .cr-header { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .info-row { display: flex; gap: 8px; }
    .label { color: rgba(255,255,255,0.5); min-width: 70px; }
    .section { background: var(--card, #16213e); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 20px; margin-bottom: 20px; }
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    h3 { margin: 0 0 16px; color: rgba(255,255,255,0.8); font-size: 1rem; }
    .poj-list { display: flex; flex-direction: column; gap: 8px; }
    .poj-item { display: flex; align-items: center; gap: 8px; }
    .poj-num { min-width: 24px; color: var(--accent, #e94560); font-weight: 600; }
    .empty-poj { color: rgba(255,255,255,0.3); font-size: 0.9rem; padding: 8px 0; }
    .form-actions { display: flex; gap: 12px; justify-content: flex-end; }
    .error-msg { background: rgba(233,69,96,0.15); border: 1px solid rgba(233,69,96,0.4); color: #e94560; padding: 10px 14px; border-radius: 6px; margin-bottom: 16px; }
    .success-msg { background: rgba(39,174,96,0.15); border: 1px solid rgba(39,174,96,0.4); color: #2ecc71; padding: 10px 14px; border-radius: 6px; margin-bottom: 16px; }
    .btn-sm { padding: 4px 10px; font-size: 0.8rem; }
  `]
})
export class CrFormComponent implements OnInit {
  isEdit = false;
  crId: number | null = null;
  rdvId: number | null = null;
  rdv: RendezVous | null = null;
  saving = false;
  errorMsg = '';
  successMsg = '';
  points: PointOrdreDuJour[] = [];
  dateProchaineRdv = '';
  resultats = '';

  opportunites = [
    { label: 'Crédit immobilier', valeur: '' },
    { label: 'Crédit consommation', valeur: '' },
    { label: 'Épargne / Assurance vie', valeur: '' },
    { label: 'Assurance IARD', valeur: '' },
    { label: 'Prévoyance', valeur: '' },
    { label: 'Retraite', valeur: '' },
    { label: 'Bourse / Titres', valeur: '' },
    { label: 'Monétique', valeur: '' },
    { label: 'Package bancaire', valeur: '' },
    { label: 'Services digitaux', valeur: '' },
    { label: 'Financement professionnel', valeur: '' },
    { label: 'Gestion de patrimoine', valeur: '' },
    { label: 'Autre', valeur: '' }
  ];

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    public router: Router
  ) {}

  ngOnInit(): void {
    const rdvIdParam = this.route.snapshot.paramMap.get('rdvId');
    const idParam = this.route.snapshot.paramMap.get('idRdv');

    if (rdvIdParam) {
      this.rdvId = +rdvIdParam;
      this.loadRdv(this.rdvId);
    }
    if (idParam && !rdvIdParam) {
      this.rdvId = +idParam;
      this.loadRdv(this.rdvId);
      this.api.get<CompteRendu>(`charge/cr/rdv/${this.rdvId}`).subscribe({
        next: cr => {
          this.isEdit = true;
          this.crId = cr.id ?? null;
          this.points = cr.pointsOrdreDuJour ?? [];
          this.dateProchaineRdv = cr.dateProchaineRdv ?? '';
          const contenu = cr.contenu ? JSON.parse(cr.contenu) : {};
          this.opportunites.forEach(o => { o.valeur = contenu[o.label] ?? ''; });
          this.resultats = contenu['resultats'] ?? '';
        },
        error: () => {
          this.isEdit = false;
        }
      });
    }
  }

  loadRdv(id: number): void {
    this.api.get<RendezVous>(`charge/rdv/${id}`).subscribe(r => this.rdv = r);
  }

  loadCr(id: number): void {
    this.api.get<CompteRendu>(`charge/cr/${id}`).subscribe(cr => {
      this.rdvId = cr.rdvId;
      if (cr.rdvId) this.loadRdv(cr.rdvId);
      this.points = cr.pointsOrdreDuJour ?? [];
      this.dateProchaineRdv = cr.dateProchaineRdv ?? '';
      const contenu = cr.contenu ? JSON.parse(cr.contenu) : {};
      this.opportunites.forEach(o => { o.valeur = contenu[o.label] ?? ''; });
      this.resultats = contenu['resultats'] ?? '';
    });
  }

  addPoint(): void {
    this.points.push({ libelle: '', ordre: this.points.length + 1 });
  }

  removePoint(i: number): void {
    this.points.splice(i, 1);
    this.points.forEach((p, idx) => p.ordre = idx + 1);
  }

  save(valider: boolean): void {
    if (valider && !window.confirm('Confirmer la validation du compte-rendu ?')) return;
    this.saving = true;
    this.errorMsg = '';
    this.successMsg = '';

    const contenu: Record<string, string> = { resultats: this.resultats };
    this.opportunites.forEach(o => { if (o.valeur) contenu[o.label] = o.valeur; });

    const payload: CompteRendu = {
      rdvId: this.rdvId!,
      contenu: JSON.stringify(contenu),
      statut: valider ? 'VALIDE' : 'EN_COURS',
      dateProchaineRdv: this.dateProchaineRdv || undefined,
      pointsOrdreDuJour: this.points.filter(p => p.libelle.trim())
    };

    const req$ = this.isEdit
      ? this.api.put<CompteRendu>(`charge/cr/${this.crId}`, payload)
      : this.api.post<CompteRendu>('charge/cr', payload);

    req$.subscribe({
      next: (cr) => {
        this.saving = false;
        if (valider) {
          this.successMsg = cr.createNextRdv
            ? '✅ CR validé. Un prochain RDV a été planifié.'
            : '✅ CR validé avec succès.';
          if (cr.createNextRdv) {
            setTimeout(() => this.router.navigate(['/charge/rdv/new'],
              { queryParams: { dateProchaineRdv: this.dateProchaineRdv, tiersId: this.rdv?.tiers?.id } }), 1500);
          }
        } else {
          this.successMsg = 'Brouillon sauvegardé.';
          if (!this.isEdit) { this.isEdit = true; this.crId = cr.id ?? null; }
        }
      },
      error: (err) => {
        this.saving = false;
        this.errorMsg = err?.error?.error ?? 'Une erreur est survenue';
      }
    });
  }
}
