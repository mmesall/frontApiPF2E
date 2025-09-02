import { Routes } from '@angular/router';
import { EntrepriseComponent } from './pages/entreprise/entreprise.component';
import { EtablissementComponent } from './pages/etablissement/etablissement.component';
import { MetierComponent } from './pages/metier/metier.component';


export const routes: Routes = [

    {path:"entreprises", component: EntrepriseComponent},
    {path:"etablissements", component: EntrepriseComponent},
    {path:"metiers", component: EntrepriseComponent},
];
