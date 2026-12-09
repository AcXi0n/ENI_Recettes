import { Component, computed, inject, input } from '@angular/core';
import { Recipe } from '../../../models/recipe';
import { Footer } from '../../../shared/components/footer/footer';
import { Header } from '../../../shared/components/header/header';
import { Router } from '@angular/router';
import { RecipeService } from '../../../services/recipe-service';

@Component({
  selector: 'app-recipe-form',
  templateUrl: './recipe-form.component.html',
  styleUrl: './recipe-form.component.css',
  imports: [Footer, Header],
})
export class RecipeFormComponent {
  readonly recipe = input<Recipe | null>(null);

  private recipeService = inject(RecipeService);
  private router = inject(Router);

  headerKicker = computed(() => (this.recipe() ? 'Modification' : 'Nouvelle recette'));

  headerTitle = computed(() => {
    const current = this.recipe();

    return current ? `Modifier « ${current.recipe_title} »` : 'Partagez votre recette';
  });

  onSubmit(event: Event): void {
    this.recipeService.addRecipe(this.recipe()!).subscribe({
      next: (result) => {
        console.log('Success');
      },
      error: (err) => {
        console.log(err);
      },
    });
    this.router.navigate(['/']);
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }

  onDelete(): void {
    this.recipeService.deleteRecipe(this.recipe()!.recipe_title).subscribe({
      next: (result) => {
        console.log('Success');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
