import { inject, Service } from '@angular/core';
import { HttpClient, } from '@angular/common/http';
import { Recipe } from '../../models/recipe';
import { ApiService } from '../api-service/api-service';
import { ApiPagination } from '../../models/ApiPagination';

@Service()
export class RecipeService {

  private apiService = inject(ApiService);

  getAllRecipes(){
    this.apiService.getAllRecipes().subscribe({
      next: (apiResponse) => {
       return apiResponse.results;
      },
      error: (err) => {
        console.log(err);
        return [];
      }
    });
  }

  getRecipeByName(name: string): Recipe | undefined {
    let recipe = undefined;
    this.apiService.getRecipeByName(name).subscribe({
      next: apiResponse => {
        recipe = apiResponse
      },
      error: err => {
        console.log(err)
      }
    })
    return recipe;
  }

  addRating(name: string, rating: number) {
    this.apiService.addRating(name, rating).subscribe({
      next: apiResponse => {
        console.log(apiResponse);
      },
      error: err => {
        console.log(err);
      }
    });
  }

  addRecipe(recipe: Recipe) {
    this.apiService.addRecipe(recipe).subscribe({
      next: (result) => {
        console.log('Success');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  modifyRecipe(recipe: Recipe) {
    this.apiService.editRecipe(recipe).subscribe({
      next: (result) => {
        console.log('Success');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  deleteRecipe(name: string) {
    this.apiService.deleteRecipe(name).subscribe({
      next: (result) => {
        console.log('Success');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
