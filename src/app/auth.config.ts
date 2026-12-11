import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from './environments/environment';

export const authConfig: AuthConfig = {
  loginUrl: `${environment.apiUrl}/o/authorize/`,
  tokenEndpoint: `${environment.apiUrl}/o/token/`,
  redirectUri: 'http://localhost:4200/callback',
  clientId: 'pxjcU3HFK7iCPe9v4qmEXwHof8QYSN6SHE2HhYUA',
  responseType: 'code',
  scope: 'read write',
  requireHttps: environment.production,
  oidc: false,
};
