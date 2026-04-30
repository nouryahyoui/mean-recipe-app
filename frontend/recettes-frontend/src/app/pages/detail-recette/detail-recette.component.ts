import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RecetteService } from '../../services/recette.service';

@Component({
  selector: 'app-detail-recette',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detail-recette.component.html',
  styleUrl: './detail-recette.component.css'
})
export class DetailRecetteComponent implements OnInit {
  recette: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recetteService: RecetteService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.recetteService.getById(id).subscribe(data => {
        this.recette = data;
      });
    }
  }

  isAdmin(): boolean {
    return localStorage.getItem('isAdmin') === 'true';
  }

  supprimer() {
    if (confirm('Voulez-vous vraiment supprimer cette recette ?')) {
      this.recetteService.delete(this.recette._id).subscribe(() => {
        this.router.navigate(['/recettes']);
      });
    }
  }

  getBadgeClass(difficulte: string): string {
    if (difficulte === 'Facile') return 'badge badge-facile';
    if (difficulte === 'Moyen') return 'badge badge-moyen';
    return 'badge badge-difficile';
  }

  getImage(recette: any): string {
    return recette.imageUrl && recette.imageUrl !== ''
      ? recette.imageUrl
      : 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=800&h=400&fit=crop';
  }
}