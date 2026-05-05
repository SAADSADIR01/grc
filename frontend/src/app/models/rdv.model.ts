import { Agence, User } from './user.model';
import { Tiers } from './tiers.model';

export interface ObjetEntretien {
  id: number;
  libelle: string;
}

export interface RendezVous {
  id: number;
  dateEntretient: string;
  heureDebut: string;
  heureFin: string;
  duree: number;
  lieu: string;
  commentaire: string;
  statut: 'VALIDE' | 'EXPIRE' | 'ANNULE';
  motifAnnulation?: string;
  tiers?: Tiers;
  user?: User;
  agence?: Agence;
  objets?: ObjetEntretien[];
  hasCr?: boolean;
}

export interface RdvCreate {
  dateEntretient: string;
  heureDebut: string;
  heureFin: string;
  lieu: string;
  commentaire?: string;
  tiersId?: number;
  userId?: number;
  agenceId?: number;
  objetIds?: number[];
}
