import { Component, input } from '@angular/core';
import { Recipe } from '../models/recipe';

@Component({
  selector: 'app-recipe-form',
  templateUrl: './recipe-form.component.html',
  styleUrl: './recipe-form.component.css',
})
export class RecipeFormComponent {
  readonly recipe = input<Recipe | null>(null);

  onSubmit(event: Event): void {

  }

  onCancel(): void {

  }

  onDelete(): void {

  }
}
