import { Routes } from '@angular/router';
import { ListeRecettesComponent } from './pages/liste-recettes/liste-recettes.component';
import { DetailRecetteComponent } from './pages/detail-recette/detail-recette.component';
import { FormRecetteComponent } from './pages/form-recette/form-recette.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'recettes', pathMatch: 'full' },
  { path: 'recettes', component: ListeRecettesComponent },
  { path: 'recettes/modifier/:id', component: FormRecetteComponent },
  { path: 'recettes/:id', component: DetailRecetteComponent },
  { path: 'admin', component: AdminLoginComponent },
  { path: 'admin/dashboard', component: AdminDashboardComponent }
];