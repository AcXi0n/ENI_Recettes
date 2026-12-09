import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { OAuthService } from 'angular-oauth2-oidc';
import { authConfig } from '../../auth.config';

@Service()
export class AuthService {
  private readonly oauthService = inject(OAuthService);

  readonly isAuthenticated = signal<boolean>(false);
  readonly accessToken = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async initAuth(): Promise<void> {
    this.errorMessage.set(null);
    this.oauthService.configure(authConfig);

    try {
      await this.oauthService.tryLoginCodeFlow();
      this.refreshState();
    } catch (err) {
      console.log('Erreur OAuth2 callback : ', err);
      this.errorMessage.set('Echec de la finalisation de la connexion OAuth2');
      this.refreshState();
    }
  }

  login() {
    this.errorMessage.set(null);
    this.oauthService.initCodeFlow();
  }

  logout() {
    this.oauthService.logOut(true);
    this.refreshState();
  }

  refreshState(){
   const valid = this.oauthService.hasValidAccessToken();
   this.isAuthenticated.set(valid);
   this.accessToken.set(valid ? this.oauthService.getAccessToken() : null);
  }
}
