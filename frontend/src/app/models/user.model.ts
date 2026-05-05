export interface Agence {
  id: number;
  code: string;
  nom: string;
}

export interface User {
  id: number;
  username: string;
  nom: string;
  prenom: string;
  email: string;
  enabled: boolean;
  agence?: Agence;
  roles?: string[];
}
