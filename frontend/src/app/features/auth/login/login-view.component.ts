import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login-view',
  standalone: true,
  imports: [NgIf, FormsModule],
  template: `
    <div class="login-bg">
      <div class="login-card">
        <div class="brand">GRC<span>CR</span></div>
        <h2>Connexion</h2>
        <p class="subtitle">Portail de gestion des rendez-vous</p>

        <div class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</div>

        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Identifiant</label>
            <input type="text" [(ngModel)]="username" name="username"
                   class="form-control" placeholder="Votre identifiant" required />
          </div>
          <div class="form-group">
            <label>Mot de passe</label>
            <input type="password" [(ngModel)]="password" name="password"
                   class="form-control" placeholder="Votre mot de passe" required />
          </div>
          <button type="submit" class="btn-login" [disabled]="loading">
            {{ loading ? 'Connexion…' : 'Se connecter' }}
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-bg {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg, #1a1a2e);
    }
    .login-card {
      background: var(--card, #16213e);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 12px;
      padding: 2.5rem;
      width: 100%;
      max-width: 400px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    }
    .brand {
      font-size: 2rem;
      font-weight: 800;
      color: #fff;
      text-align: center;
      margin-bottom: 0.5rem;
      span { color: #e94560; }
    }
    h2 { margin: 0 0 4px; text-align: center; color: #fff; font-size: 1.2rem; }
    .subtitle { text-align: center; color: rgba(255,255,255,0.5); font-size: 0.85rem; margin-bottom: 2rem; }
    .error-msg {
      background: rgba(233,69,96,0.15);
      border: 1px solid rgba(233,69,96,0.4);
      color: #e94560;
      padding: 10px 14px;
      border-radius: 6px;
      margin-bottom: 1rem;
      font-size: 0.88rem;
    }
    .form-group { margin-bottom: 1.2rem; }
    label { display: block; color: rgba(255,255,255,0.7); font-size: 0.85rem; margin-bottom: 6px; }
    .form-control {
      width: 100%;
      padding: 10px 14px;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 6px;
      color: #fff;
      font-size: 0.95rem;
      box-sizing: border-box;
      transition: border-color 0.2s;
      &:focus { outline: none; border-color: #e94560; }
    }
    .btn-login {
      width: 100%;
      padding: 12px;
      background: #e94560;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      margin-top: 0.5rem;
      transition: opacity 0.2s;
      &:hover:not(:disabled) { opacity: 0.88; }
      &:disabled { opacity: 0.6; cursor: not-allowed; }
    }
  `]
})
export class LoginViewComponent {
  username = '';
  password = '';
  loading = false;
  errorMsg = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    if (!this.username || !this.password) return;
    this.loading = true;
    this.errorMsg = '';

    this.authService.login(this.username, this.password).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.role === 'ADMIN') this.router.navigate(['/admin']);
        else if (res.role === 'DIRECTEUR') this.router.navigate(['/directeur']);
        else this.router.navigate(['/charge']);
      },
      error: () => {
        this.loading = false;
        this.errorMsg = 'Identifiants incorrects. Veuillez réessayer.';
      }
    });
  }
}
