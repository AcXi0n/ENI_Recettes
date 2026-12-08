import { inject, Service } from '@angular/core';
import { HttpClient, } from '@angular/common/http';

@Service()
export class RecipeService {
  private static readonly BASE_URL: String = 'http://127.0.0.1:8000/api/';

  private http = inject(HttpClient);

  getAllRecipes() {
    return this.http.get(`${RecipeService.BASE_URL}/recipes/`);
  }
}
