import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecetteService } from '../../services/recette.service';
import { CategorieService } from '../../services/categorie.service';

@Component({
  selector: 'app-liste-recettes',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './liste-recettes.component.html',
  styleUrl: './liste-recettes.component.css'
})
export class ListeRecettesComponent implements OnInit {
  recettes: any[] = [];
  recettesFiltrees: any[] = [];
  categories: any[] = [];
  recherche = '';
  categorieSelectionnee = '';

  constructor(
    private recetteService: RecetteService,
    private categorieService: CategorieService
  ) {}

  ngOnInit() {
    this.chargerRecettes();
    this.chargerCategories();
  }

  chargerRecettes() {
    this.recetteService.getAll().subscribe(data => {
      this.recettes = data;
      this.recettesFiltrees = data;
    });
  }

  chargerCategories() {
    this.categorieService.getAll().subscribe(data => {
      this.categories = data;
    });
  }

  filtrer() {
    this.recettesFiltrees = this.recettes.filter(r => {
      const matchNom = r.nom.toLowerCase().includes(this.recherche.toLowerCase());
      const matchCat = this.categorieSelectionnee
        ? r.categorie._id === this.categorieSelectionnee
        : true;
      return matchNom && matchCat;
    });
  }

  supprimer(id: string) {
    if (confirm('Voulez-vous vraiment supprimer cette recette ?')) {
      this.recetteService.delete(id).subscribe(() => {
        this.chargerRecettes();
      });
    }
  }

  isAdmin(): boolean {
    return localStorage.getItem('isAdmin') === 'true';
  }

  getBadgeClass(difficulte: string): string {
    if (difficulte === 'Facile') return 'badge badge-facile';
    if (difficulte === 'Moyen') return 'badge badge-moyen';
    return 'badge badge-difficile';
  }

  getImage(recette: any): string {
    return recette.imageUrl && recette.imageUrl !== ''
      ? recette.imageUrl
      : 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400&h=250&fit=crop';
  }
}