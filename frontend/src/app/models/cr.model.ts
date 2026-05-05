import { RendezVous } from './rdv.model';

export interface PointOrdreDuJour {
  id?: number;
  libelle: string;
  ordre: number;
}

export interface CompteRendu {
  id?: number;
  rdvId: number;
  rendezVous?: RendezVous;
  contenu?: string;
  statut?: 'EN_COURS' | 'VALIDE';
  dateCreation?: string;
  dateValidation?: string;
  dateProchaineRdv?: string;
  pointsOrdreDuJour?: PointOrdreDuJour[];
  createNextRdv?: boolean;
}
