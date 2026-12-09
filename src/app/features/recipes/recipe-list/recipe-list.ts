import { Component, input, output } from '@angular/core';
import { Recipe } from '../../../models/recipe';
import { RouterLink } from '@angular/router';

const EMOJI: Record<string, string> = {
  Entrée: '🥗',
  Plat: '🍲',
  Dessert: '🍰',
  Boisson: '🍹',
};

@Component({
  imports: [RouterLink],
  selector: 'app-recipe-list',
  styleUrl: './recipe-list.css',
  templateUrl: './recipe-list.html',
})
export class RecipeList {
  readonly featured = input.required<Recipe[]>();
  readonly others = input.required<Recipe[]>();
  readonly isSearching = input.required<boolean>();
  readonly query = input.required<string>();

  readonly clearSearch = output<void>();

  emoji(recipe: Recipe): string {
    return EMOJI[recipe.category] ?? '🍽️';
  }

  totalTime(recipe: Recipe): number {
    return (recipe.prep_time ?? 0) + (recipe.cook_time ?? 0);
  }

  stars(recipe: Recipe): string {
    const full = Math.round(recipe.rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }
}
