import { Component, computed, signal } from '@angular/core';

import { Recipe } from '../models/recipe';

const EMOJI: Record<string, string> = {
  Entrée: '🥗',
  Plat: '🍲',
  Dessert: '🍰',
  Boisson: '🍹',
};

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

  private readonly recipes: Recipe[] = [
    {
      id: 1, recipe_title: 'Crêpes', url: '', record_health: 'good', vote_count: 25, rating: 4.8,
      description: 'La pâte légère de la Chandeleur, à garnir de sucre, de confiture ou de chocolat.',
      cuisine: 'Française', course: 'Goûter', diet: 'Végétarien', prep_time: 10, cook_time: 20,
      ingredients: '250 g de farine|4 œufs|50 cl de lait|1 pincée de sel',
      instructions: 'Mélanger, laisser reposer, cuire à la poêle.',
      author: 'Paul Martin', tags: 'crêpes, goûter', category: 'Dessert',
    },
    {
      id: 2, recipe_title: 'Ratatouille', url: '', record_health: 'good', vote_count: 10, rating: 4.5,
      description: 'Un mijoté provençal de légumes du soleil, encore meilleur réchauffé.',
      cuisine: 'Française', course: 'Dîner', diet: 'Végétarien', prep_time: 20, cook_time: 45,
      ingredients: 'Aubergine|Courgette|Poivron|Tomate|Oignon',
      instructions: 'Couper les légumes, les faire revenir puis mijoter.',
      author: 'Marie Dupont', tags: 'légumes, provence', category: 'Plat',
    },
    {
      id: 3, recipe_title: 'Tarte Tatin', url: '', record_health: 'good', vote_count: 18, rating: 4.7,
      description: 'Pommes caramélisées sous une pâte dorée, servie tiède avec de la crème.',
      cuisine: 'Française', course: 'Dessert', diet: 'Végétarien', prep_time: 30, cook_time: 40,
      ingredients: 'Pommes|Beurre|Sucre|Pâte brisée',
      instructions: 'Caraméliser les pommes, couvrir de pâte, cuire, retourner.',
      author: 'Camille Leroy', tags: 'pommes, caramel', category: 'Dessert',
    },
    {
      id: 4, recipe_title: 'Salade César', url: '', record_health: 'good', vote_count: 7, rating: 3.9,
      description: 'Laitue croquante, poulet grillé, parmesan et croûtons dorés.',
      cuisine: 'Américaine', course: 'Déjeuner', diet: '', prep_time: 15, cook_time: 10,
      ingredients: 'Laitue romaine|Poulet|Parmesan|Croûtons|Sauce César',
      instructions: 'Griller le poulet puis assembler.',
      author: 'Marie Dupont', tags: 'salade, poulet', category: 'Entrée',
    },
    {
      id: 5, recipe_title: 'Boeuf bourguignon', url: '', record_health: 'good', vote_count: 14, rating: 4.6,
      description: 'Un plat mijoté au vin rouge, tendre et parfumé, parfait pour les repas du dimanche.',
      cuisine: 'Française', course: 'Dîner', diet: '', prep_time: 30, cook_time: 180,
      ingredients: 'Boeuf|Vin rouge|Carottes|Lardons|Champignons',
      instructions: 'Saisir la viande, mouiller au vin, mijoter 3 heures.',
      author: 'Paul Martin', tags: 'mijoté, viande', category: 'Plat',
    },
    {
      id: 6, recipe_title: 'Soupe à l’oignon', url: '', record_health: 'good', vote_count: 9, rating: 4.1,
      description: 'Gratinée au fromage, réconfortante par temps froid.',
      cuisine: 'Française', course: 'Dîner', diet: 'Végétarien', prep_time: 15, cook_time: 50,
      ingredients: 'Oignons|Bouillon|Pain|Gruyère',
      instructions: 'Faire fondre les oignons, mouiller, gratiner.',
      author: 'Camille Leroy', tags: 'soupe, hiver', category: 'Entrée',
    },
    {
      id: 7, recipe_title: 'Mousse au chocolat', url: '', record_health: 'good', vote_count: 21, rating: 4.4,
      description: 'Aérienne et intense, avec seulement trois ingrédients.',
      cuisine: 'Française', course: 'Dessert', diet: 'Végétarien', prep_time: 20, cook_time: null,
      ingredients: 'Chocolat noir|Œufs|Sucre',
      instructions: 'Fondre le chocolat, incorporer les blancs montés, réfrigérer.',
      author: 'Paul Martin', tags: 'chocolat', category: 'Dessert',
    },
    {
      id: 8, recipe_title: 'Pizza Margherita', url: '', record_health: 'good', vote_count: 30, rating: 4.3,
      description: 'Tomate, mozzarella et basilic sur une pâte fine et croustillante.',
      cuisine: 'Italienne', course: 'Dîner', diet: 'Végétarien', prep_time: 25, cook_time: 12,
      ingredients: 'Farine|Levure|Tomates|Mozzarella|Basilic',
      instructions: 'Étaler la pâte, garnir, cuire à four très chaud.',
      author: 'Giulia Rossi', tags: 'pizza, italien', category: 'Plat',
    },
    {
      id: 9, recipe_title: 'Limonade maison', url: '', record_health: 'good', vote_count: 5, rating: 3.6,
      description: 'Citrons pressés, sucre et eau pétillante : la fraîcheur de l’été.',
      cuisine: 'Française', course: 'Boisson', diet: 'Végan', prep_time: 10, cook_time: null,
      ingredients: 'Citrons|Sucre|Eau pétillante',
      instructions: 'Presser, sucrer, allonger et servir glacé.',
      author: 'Giulia Rossi', tags: 'boisson, été', category: 'Boisson',
    },
    {
      id: 10, recipe_title: 'Gratin dauphinois', url: '', record_health: 'good', vote_count: 12, rating: 4.2,
      description: 'Pommes de terre fondantes dans la crème, dorées au four.',
      cuisine: 'Française', course: 'Dîner', diet: 'Végétarien', prep_time: 20, cook_time: 70,
      ingredients: 'Pommes de terre|Crème|Ail|Muscade',
      instructions: 'Disposer en couches, napper de crème, cuire lentement.',
      author: 'Marie Dupont', tags: 'gratin, pommes de terre', category: 'Plat',
    },
  ];

  readonly query = signal('');

  private readonly sorted = [...this.recipes].sort((a, b) => b.rating - a.rating);

  readonly isSearching = computed(() => this.query().trim().length > 0);

  readonly featured = this.sorted.slice(0, 3);

  readonly others = computed(() => {
    const term = this.normalize(this.query());
    if (!term) {
      return this.sorted.slice(3);
    }
    return this.sorted.filter((recipe) =>
      this.normalize(
        [recipe.recipe_title, recipe.category, recipe.author, recipe.tags, recipe.cuisine].join(' '),
      ).includes(term),
    );
  });

  onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  clear(): void {
    this.query.set('');
  }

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

  private normalize(text: string): string {
    return text.normalize('NFD').replace(/œ/gi, 'oe').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }
}
