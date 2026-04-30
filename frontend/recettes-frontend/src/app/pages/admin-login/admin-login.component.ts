import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {
  password = '';
  erreur = '';

  constructor(private router: Router) {}

  login() {
    if (this.password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.erreur = 'Mot de passe incorrect !';
    }
  }
}