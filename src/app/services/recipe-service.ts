import { inject, Service } from '@angular/core';
import { HttpClient, } from '@angular/common/http';
import { Recipe } from '../models/recipe';

@Service()
export class RecipeService {
  private static readonly BASE_URL: string = 'http://127.0.0.1:8000/api';

  private http = inject(HttpClient);

  getAllRecipes() {
    return this.http.get<Recipe[]>(`${RecipeService.BASE_URL}/recipes/`);
  }

  getRecipeByName(name: string) {
    const encodedName = encodeURIComponent(name);

    return this.http.get<Recipe>(`${RecipeService.BASE_URL}/recipes/byName/${encodedName}`);
  }

  addRating(name: string, rating: number) {
    return this.http.post(`${RecipeService.BASE_URL}/recipes/${name}/vote`, { rating: rating });
  }
}
