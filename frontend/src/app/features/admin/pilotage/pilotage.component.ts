import { Component, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';
import { ApiService } from '../../../core/services/api.service';
import { RendezVous } from '../../../models/rdv.model';
import { CompteRendu } from '../../../models/cr.model';

@Component({
  selector: 'app-pilotage',
  standalone: true,
  imports: [],
  templateUrl: './pilotage.component.html',
  styleUrls: ['./pilotage.component.scss']
})
export class PilotageComponent implements OnInit {
  rdvList: RendezVous[] = [];
  crList: CompteRendu[] = [];

  get totalRdv()  { return this.rdvList.length; }
  get rdvValide() { return this.rdvList.filter(r => r.statut === 'VALIDE').length; }
  get rdvExpire() { return this.rdvList.filter(r => r.statut === 'EXPIRE').length; }
  get rdvAnnule() { return this.rdvList.filter(r => r.statut === 'ANNULE').length; }
  get crValide()  { return this.crList.filter(c => c.statut === 'VALIDE').length; }
  get crEnCours() { return this.crList.filter(c => c.statut === 'EN_COURS').length; }

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<RendezVous[]>('admin/rdv').subscribe(d => this.rdvList = d);
    this.api.get<CompteRendu[]>('admin/cr').subscribe(d => this.crList = d);
  }

  exportExcel(): void {
    const rdvSheet = XLSX.utils.json_to_sheet(this.rdvList.map(r => ({
      Date: r.dateEntretient, Tiers: r.tiers?.nom ?? '',
      Chargé: r.user?.username ?? '', Agence: r.agence?.nom ?? '',
      Lieu: r.lieu, Statut: r.statut
    })));
    const crSheet = XLSX.utils.json_to_sheet(this.crList.map(c => ({
      'Date RDV': c.rendezVous?.dateEntretient ?? '',
      Tiers: c.rendezVous?.tiers?.nom ?? '',
      Chargé: c.rendezVous?.user?.username ?? '',
      'Statut CR': c.statut,
      'Date création': c.dateCreation,
      'Date validation': c.dateValidation ?? ''
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, rdvSheet, 'Rendez-vous');
    XLSX.utils.book_append_sheet(wb, crSheet, 'Comptes-rendus');
    XLSX.writeFile(wb, `GRC_CR_${new Date().toISOString().slice(0,10)}.xlsx`);
  }
}
