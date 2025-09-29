import { Component, OnInit } from '@angular/core';
import { EtablissementService } from '../../services/etablissement.service';

@Component({
  selector: 'app-etablissement',
  
  templateUrl: './etablissement.component.html',
  styleUrl: './etablissement.component.css'
})
export class EtablissementComponent implements OnInit {

   etablissements! : any;
  

  constructor(private etablissmentService : EtablissementService ){

  }

  ngOnInit(): void {
      this.getAllEtab();
  }

  getAllEtab(): void {
  this.etablissmentService.getAllEtablissement().subscribe({
   // pour vérifier si correct
    next: (resp: any) => {
      console.log(resp); 
      this.etablissements = resp.data; //  prends seulement le tableau
    },
    // pour vérifier si non correct
    error: err => {
      console.error(err);
    }
  });
}

}
