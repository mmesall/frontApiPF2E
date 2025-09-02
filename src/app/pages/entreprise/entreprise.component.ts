import { Component, OnInit } from '@angular/core';
import { EntrepriseService } from '../../services/entreprise.service';
import { Entreprise } from '../../models/entreprise';
import { Router } from '@angular/router';

@Component({
  selector: 'app-entreprise',
  templateUrl: './entreprise.component.html'
})
export class EntrepriseComponent implements OnInit {
  entreprises: Entreprise[] = [];
  loading = false;
  error?: string;
  pagination: any;

  constructor(private api: EntrepriseService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load(page: number = 1): void {
    this.loading = true;
    this.api.getAll().subscribe({
      next: res => {
        this.entreprises = res.data;
        this.pagination = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erreur de chargement';
        this.loading = false;
      }
    });
  }

  add() { this.router.navigate(['/entreprises/new']); }
  edit(id?: number) { if (id) this.router.navigate(['/entreprises', id, 'edit']); }

  remove(id?: number) {
    if (!id) return;
    if (!confirm('Supprimer cette entreprise ?')) return;
    this.api.delete(id).subscribe(() => this.load());
  }

  toggleActive(e: Entreprise) {
    if (!e.id) return;
    if (e.est_actif) {
      this.api.disable(e.id).subscribe(() => e.est_actif = false);
    } else {
      this.api.enable(e.id).subscribe(() => e.est_actif = true);
    }
  }
}
