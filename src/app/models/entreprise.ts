export interface Entreprise {
    id?: number;
    nom_entreprise: string;
    formeJuridique: string;
    adresse: string;
    contact: string;
    filiere_id: number;
    commune_id: number;
    autorisation?: string;
    est_actif?: boolean;
    inscription_est_valide?: boolean;
    email_entreprise?: string;
    nomResponsable?: string;
    prenomsResponsable?: string;
    ninea?: string;
    effectif?: number;
 

}