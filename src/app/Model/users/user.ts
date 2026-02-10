export class User {
  id: number = 0
  nom: string = '';
  prenom: string = '';
  email: string = '';
  password: string = '';
  password_confirmation: string = '';
  photo: any;
  role: string = '';
  grade: string = '';
  prix_heure !: number;
  salaire!: number;
  nb_heure_par_jour!: number;
  heures_normales_par_jour!: number;
  nb_jour_conge: number = 21
  Contrat: any
}
