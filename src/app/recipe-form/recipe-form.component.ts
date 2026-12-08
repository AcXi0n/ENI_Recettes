import { Component, computed, input } from '@angular/core';
import { Recipe } from '../models/recipe';
import { Footer } from '../shared/components/footer/footer';
import { Header } from '../shared/components/header/header';

@Component({
  selector: 'app-recipe-form',
  templateUrl: './recipe-form.component.html',
  styleUrl: './recipe-form.component.css',
  imports: [Footer, Header],
})
export class RecipeFormComponent {
  readonly recipe = input<Recipe | null>(null);

  headerKicker = computed(() => (this.recipe() ? 'Modification' : 'Nouvelle recette'));

  headerTitle = computed(() => {
    const current = this.recipe();

    return current ? `Modifier « ${current.recipe_title} »` : 'Partagez votre recette';
  });

  onSubmit(event: Event): void {}

  onCancel(): void {}

  onDelete(): void {}
}
