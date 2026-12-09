import { Component, computed, inject, signal, WritableSignal } from '@angular/core';

import { Recipe } from '../../models/recipe';
import { RecipeService } from '../../services/recipe-service/recipe-service';
import { RouterLink } from '@angular/router';
import { Footer } from '../../shared/components/footer/footer';
import { RecipeList } from '../recipes/recipe-list/recipe-list';
import { Header } from '../../shared/components/header/header';
import { ApiService } from '../../services/api-service/api-service';

const EMOJI: Record<string, string> = {
  Entrée: '🥗',
  Plat: '🍲',
  Dessert: '🍰',
  Boisson: '🍹',
};
// const EMOJI: Record<string, string> = {
//   Lunch: '🥗',
//   Dinner: '🍲',
//   Dessert: '🍰',
//   Boisson: '🍹',
// };

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  imports: [Footer, RecipeList, Header],
})
export class HomeComponent {
  private readonly recipes: WritableSignal<Recipe[]> = signal([]);
  private recipeService = inject(RecipeService);
  private apiService = inject(ApiService);

  readonly query = signal('');

  private readonly sorted = computed(() => [...this.recipes()].sort((a, b) => b.rating - a.rating));

  readonly isSearching = computed(() => this.query().trim().length > 0);

  readonly featured = computed(() => this.sorted().slice(0, 3));

  readonly others = computed(() => {
    const term = this.normalize(this.query());
    if (!term) {
      return this.sorted().slice(3);
    }
    return this.sorted().filter((recipe) =>
      this.normalize(
        [recipe.recipe_title, recipe.category, recipe.author, recipe.tags, recipe.cuisine].join(
          ' ',
        ),
      ).includes(term),
    );
  });

  ngOnInit() {
    this.loadRecipes();
  }

  private loadRecipes() {
      this.apiService.getAllRecipes().subscribe({
        next: (apiResponse) => {
          this.recipes.set(apiResponse.results);
        },
        error: (err) => {
          console.log(err);
        },
      });
  }

  onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  clear(): void {
    this.query.set('');
  }

  private normalize(text: string): string {
    return text.normalize('NFD').replace(/œ/gi, 'oe').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }
}
