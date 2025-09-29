import { Routes } from '@angular/router';
import { EntrepriseComponent } from './pages/entreprise/entreprise.component';
import { EtablissementComponent } from './pages/etablissement/etablissement.component';
import { MetierComponent } from './pages/metier/metier.component';

import { HomeComponent } from './pages/home/home.component';


export const routes: Routes = [

//      {
//     path: 'layout', component: LayoutComponent, // le <router-outlet> est ici
//     children: [
//       { path: 'etablissements', component: EtablissementComponent },
//       { path: 'Entreprises', component: EntrepriseComponent },
//       {path:"metiers", component: MetierComponent}
//     ]
//   },
//   { path: '', redirectTo: '/layout', pathMatch: 'full' }
// ];

    {path:"entreprises", component: EntrepriseComponent},
    {path:"etablissements", component: EtablissementComponent},
    {path:"metiers", component: MetierComponent},
    {path:'', component: HomeComponent},
    // {path: '', redirectTo: '', pathMatch: 'full' } // redirection par défaut
];
