import { inject, Service } from '@angular/core';
import { HttpClient, } from '@angular/common/http';
import { Recipe } from '../models/recipe';

@Service()
export class RecipeService {
  private BASE_URL: string = 'http://127.0.0.1:8000/api';

  private http = inject(HttpClient);

  getAllRecipes() {
    return this.http.get<Recipe[]>(`${this.BASE_URL}/recipes/`);
  }

  getRecipeByName(name: string) {
    const encodedName = encodeURIComponent(name);

    return this.http.get<Recipe>(`${this.BASE_URL}/recipes/byName/${encodedName}/`);
  }

  addRating(name: string, rating: number) {
    return this.http.post(`${this.BASE_URL}/recipes/${name}/vote/`, { rating: rating });
  }

  voteRecipe(name: string) {
    return this.http.put<Recipe>(this.BASE_URL + 'vote/' + name, {});
  }

  addRecipe(recipe: Recipe) {
    console.log(recipe)
    return this.http.post<Recipe>(`${this.BASE_URL}/recipes/new/`, recipe);
  }

  modifyRecipe(recipe: Recipe) {
    return this.http.put<Recipe>(
      `${this.BASE_URL}/recipes/${recipe.recipe_title}/update/`,
      recipe,
    );
  }

  deleteRecipe(name: string) {
    return this.http.delete<void>(this.BASE_URL + 'name/' + name);
  }
}
