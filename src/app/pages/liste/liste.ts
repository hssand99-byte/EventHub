import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { TriEvenements } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({ selector: 'app-liste', imports: [FormsModule, CarteEvenement, FiltreEvenements, TriEvenements], templateUrl: './liste.html', styleUrl: './liste.css' })
export class Liste {
  readonly evenements = inject(Evenements);
  readonly texte = signal('');
  readonly categorie = signal('toutes');
  readonly tri = signal('asc');
  readonly favoris = signal<number[]>([]);
  ajouterFavori(id: number) {
    this.favoris.update(f => f.includes(id) ? f : [...f, id]);
  }
}
