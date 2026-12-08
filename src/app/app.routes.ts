import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
    { path: 'ajout', loadComponent: () => import('./recipe-form/recipe-form.component').then(m => m.RecipeFormComponent) },
    { path: 'edit/:name', loadComponent: () => import('./recipe-form/recipe-form.component').then(m => m.RecipeFormComponent) },
    { path: 'detail/:name', loadComponent: () => import('./recipes/recipe-detail/recipe-detail').then(m => m.RecipeDetail) }
];
