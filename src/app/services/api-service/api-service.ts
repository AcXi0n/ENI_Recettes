import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Recipe } from '../../models/recipe';
import { ApiPagination } from '../../models/ApiPagination';
import { environment } from '../../environments/environment';

@Service()
export class ApiService {
  private BASE_URL: string = `${environment.apiUrl}/api`;

  private http = inject(HttpClient);

  getAllRecipes() {
    return this.http.get<ApiPagination<Recipe[]>>(`${this.BASE_URL}/recipes/`);
  }

  getRecipeByName(name: string) {
    const encodedName = encodeURIComponent(name);

    return this.http.get<Recipe>(`${this.BASE_URL}/recipes/byName/${encodedName}/`);
  }

  addRating(name: string, rating: number) {
    return this.http.post(`${this.BASE_URL}/recipes/${name}/vote/`, { rating: rating });
  }

  addRecipe(recipe: Recipe) {
    console.log(recipe);
    return this.http.post<Recipe>(`${this.BASE_URL}/recipes/new/`, recipe);
  }

  editRecipe(recipe: Recipe) {
    return this.http.put<Recipe>(`${this.BASE_URL}/recipes/${recipe.recipe_title}/update/`, recipe);
  }

  deleteRecipe(name: string) {
    return this.http.delete<void>(this.BASE_URL + 'name/' + name);
  }
}
