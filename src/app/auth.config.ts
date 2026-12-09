import { AuthConfig } from 'angular-oauth2-oidc';

export const authConfig: AuthConfig = {
  loginUrl: 'http://localhost:8000/o/authorize/',
  tokenEndpoint: 'http://localhost:8000/o/token/',
  redirectUri: 'http://localhost:4200/callback',
  clientId: 'pxjcU3HFK7iCPe9v4qmEXwHof8QYSN6SHE2HhYUA',
  responseType: 'code',
  scope: 'read write',
  requireHttps: false,
  oidc: false,
};
