import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
    { path: 'callback', redirectTo: '', pathMatch: 'full' },
    { path: 'ajout', loadComponent: () => import('./features/recipes/recipe-form/recipe-form.component').then(m => m.RecipeFormComponent) },
    { path: 'edit/:name', loadComponent: () => import('./features/recipes/recipe-form/recipe-form.component').then(m => m.RecipeFormComponent) },
    { path: 'detail/:name', loadComponent: () => import('./features/recipes/recipe-detail/recipe-detail').then(m => m.RecipeDetail) },
    { path: 'login', loadComponent: () => import('./features/auth/login/login').then(m => m.Login) },
];
