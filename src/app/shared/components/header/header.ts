import { Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth-service/auth-service';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  // Barre de recherche
  showSearch = input<boolean>(true);
  query = input<string>('');
  searchChange = output<string>();

  // Lien de retour
  showBack = input<boolean>(false);
  backLabel = input<string>('Retour aux recettes');
  backUrl = input<string>('/');

  // Hero
  kicker = input<string>('Cuisine maison');
  title = input<string>('Des recettes qui donnent faim');

  authService = inject(AuthService);

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }
}
