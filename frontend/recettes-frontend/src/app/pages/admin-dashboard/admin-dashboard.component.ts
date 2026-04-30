import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecetteService } from '../../services/recette.service';
import { CategorieService } from '../../services/categorie.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  recettes: any[] = [];
  categories: any[] = [];
  onglet = 'recettes';

  nouvelleCategorie = { nom: '', description: '' };
  categorieErreur = '';
  categorieSucces = '';

  nouvelleRecette: any = {
    nom: '', description: '', categorie: '',
    difficulte: 'Facile', tempsPreparation: 0,
    ingredients: [] as string[], imageUrl: ''
  };
  ingredientTemp = '';
  recetteErreur = '';
  recetteSucces = '';

  constructor(
    private recetteService: RecetteService,
    private categorieService: CategorieService,
    private router: Router
  ) {}

  ngOnInit() {
    if (localStorage.getItem('isAdmin') !== 'true') {
      this.router.navigate(['/admin']);
      return;
    }
    this.chargerRecettes();
    this.chargerCategories();
  }

  chargerRecettes() {
    this.recetteService.getAll().subscribe(data => this.recettes = data);
  }

  chargerCategories() {
    this.categorieService.getAll().subscribe(data => this.categories = data);
  }

  ajouterIngredient() {
    if (this.ingredientTemp.trim()) {
      this.nouvelleRecette.ingredients.push(this.ingredientTemp.trim());
      this.ingredientTemp = '';
    }
  }

  supprimerIngredient(i: number) {
    this.nouvelleRecette.ingredients.splice(i, 1);
  }

  creerCategorie() {
    if (!this.nouvelleCategorie.nom) {
      this.categorieErreur = 'Le nom est obligatoire !';
      return;
    }
    this.categorieService.getAll().subscribe(() => {
      this.categorieErreur = '';
    });
    this.categorieSucces = '';
    this.categorieErreur = '';
    fetch('http://localhost:5000/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this.nouvelleCategorie)
    }).then(() => {
      this.categorieSucces = 'Catégorie ajoutée avec succès !';
      this.nouvelleCategorie = { nom: '', description: '' };
      this.chargerCategories();
    });
  }

  supprimerCategorie(id: string) {
    if (confirm('Supprimer cette catégorie ?')) {
      fetch(`http://localhost:5000/api/categories/${id}`, { method: 'DELETE' })
        .then(() => this.chargerCategories());
    }
  }

  creerRecette() {
    if (!this.nouvelleRecette.nom || !this.nouvelleRecette.categorie) {
      this.recetteErreur = 'Nom et catégorie obligatoires !';
      return;
    }
    this.recetteService.create(this.nouvelleRecette).subscribe(() => {
      this.recetteSucces = 'Recette ajoutée avec succès !';
      this.nouvelleRecette = {
        nom: '', description: '', categorie: '',
        difficulte: 'Facile', tempsPreparation: 0,
        ingredients: [], imageUrl: ''
      };
      this.chargerRecettes();
    });
  }

  supprimerRecette(id: string) {
    if (confirm('Supprimer cette recette ?')) {
      this.recetteService.delete(id).subscribe(() => this.chargerRecettes());
    }
  }

  logout() {
    localStorage.removeItem('isAdmin');
    this.router.navigate(['/recettes']);
  }
}