import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';

@Component({ selector: 'app-recommandes', imports: [RouterLink], templateUrl: './recommandes.html', styleUrl: './recommandes.css' })
export class Recommandes {
  readonly id = input.required<number>();
  private readonly evenements = inject(Evenements);
  readonly liste = computed(() => {
    const actuel = this.evenements.parId(this.id());
    return this.evenements.liste()
      .filter(e => e.id !== actuel?.id && e.categorie === actuel?.categorie && e.date > new Date())
      .slice(0, 3);
  });
}
