import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth-service/auth-service';
import { Header } from '../../../shared/components/header/header';
import { Footer } from '../../../shared/components/footer/footer';

@Component({
  imports: [FormsModule, Header, Footer],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  authService: AuthService = inject(AuthService);

  username: string = '';
  password: string = '';
  message: WritableSignal<string> = signal('');

  login() {
    this.message.set('Redirection vers le fournisseur OAuth2...');
    this.authService.login();
  }

  logout() {
    this.message.set('Déconnexion...');
    this.authService.logout();
  }
}
