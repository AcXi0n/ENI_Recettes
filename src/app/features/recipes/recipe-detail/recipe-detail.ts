import { Component, effect, inject, input, signal, WritableSignal } from '@angular/core';
import { RecipeService } from '../../../services/recipe-service/recipe-service';
import { Recipe } from '../../../models/recipe';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Header } from '../../../shared/components/header/header';
import { Footer } from '../../../shared/components/footer/footer';
import { ApiService } from '../../../services/api-service/api-service';

@Component({
  imports: [RouterLink, Header, Footer],
  selector: 'app-recipe-detail',
  styleUrl: './recipe-detail.css',
  templateUrl: './recipe-detail.html',
})
export class RecipeDetail {
  private route = inject(ActivatedRoute);

  name: string | null = null;

  recipe = signal<Recipe | undefined>(undefined);

  private recipeService = inject(RecipeService);
  private apiService = inject(ApiService);

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.name = params.get('name');
      if (this.name) {
        this.loadRecipe();
      }
    });
  }

  private loadRecipe() {
      this.apiService.getRecipeByName(this.name!).subscribe({
        next: (apiResponse) => {
          this.recipe.set(apiResponse);
        },
        error: (err) => {
          console.log(err);
        },
      });
  }

  totalTime(): number {
    return (this.recipe()!.prep_time ?? 0) + (this.recipe()!.cook_time ?? 0);
  }

  ingredientsList(): string[] {
    return this.recipe()!
      .ingredients.split('|')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }

  instructionsList(): string[] {
    return this.recipe()!
      .instructions.split('|')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }

  tagsList(): string[] {
    return this.recipe()!
      .tags.split('|')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }

  stars(): string {
    return (
      '★'.repeat(Math.round(this.recipe()!.rating)) +
      '☆'.repeat(5 - Math.round(this.recipe()!.rating))
    );
  }

  addRating(rating: number) {
    if (0 <= rating && rating <= 5) {
      this.recipeService.addRating(this.recipe()!.recipe_title, rating);
    }
  }
}
