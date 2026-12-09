import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { provideOAuthClient } from 'angular-oauth2-oidc';
import { authBearerInterceptor } from './interceptors/auth-bearer/auth-bearer-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authBearerInterceptor])),
    provideOAuthClient(),
  ],
};
