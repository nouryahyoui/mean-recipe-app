import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecetteService } from '../../services/recette.service';
import { CategorieService } from '../../services/categorie.service';

@Component({
  selector: 'app-form-recette',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './form-recette.component.html',
  styleUrl: './form-recette.component.css'
})
export class FormRecetteComponent implements OnInit {
  isModification = false;
  recetteId = '';
  categories: any[] = [];
  ingredientTemp = '';
  erreur = '';

  recette = {
    nom: '',
    description: '',
    categorie: '',
    difficulte: 'Facile',
    tempsPreparation: 0,
    ingredients: [] as string[],
    imageUrl: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recetteService: RecetteService,
    private categorieService: CategorieService
  ) {}

  ngOnInit() {
    this.categorieService.getAll().subscribe(data => {
      this.categories = data;
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isModification = true;
      this.recetteId = id;
      this.recetteService.getById(id).subscribe(data => {
        this.recette = {
          nom: data.nom,
          description: data.description,
          categorie: data.categorie._id,
          difficulte: data.difficulte,
          tempsPreparation: data.tempsPreparation,
          ingredients: data.ingredients,
          imageUrl: data.imageUrl
        };
      });
    }
  }

  ajouterIngredient() {
    if (this.ingredientTemp.trim()) {
      this.recette.ingredients.push(this.ingredientTemp.trim());
      this.ingredientTemp = '';
    }
  }

  supprimerIngredient(index: number) {
    this.recette.ingredients.splice(index, 1);
  }

  soumettre() {
    if (!this.recette.nom || !this.recette.categorie || !this.recette.description) {
      this.erreur = 'Veuillez remplir tous les champs obligatoires !';
      return;
    }

    if (this.isModification) {
      this.recetteService.update(this.recetteId, this.recette).subscribe(() => {
        this.router.navigate(['/recettes']);
      });
    } else {
      this.recetteService.create(this.recette).subscribe(() => {
        this.router.navigate(['/recettes']);
      });
    }
  }
}