import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'triEvenements' })
export class TriEvenements implements PipeTransform {
  transform(liste: Evenement[], tri: string): Evenement[] {
    const places = (e: Evenement) => e.capacite - e.placesReservees;
    return [...liste].sort((a, b) =>
      tri === 'places' ? places(b) - places(a)
      : (a.date.getTime() - b.date.getTime()) * (tri === 'desc' ? -1 : 1));
  }
}
