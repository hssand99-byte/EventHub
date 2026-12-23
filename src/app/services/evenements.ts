import { lire } from './stockage';
import { Injectable, effect, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _liste = signal<Evenement[]>(lire('evenements', EVENEMENTS));
  constructor() { effect(() => localStorage.setItem('evenements', JSON.stringify(this._liste()))); }
  readonly liste = this._liste.asReadonly();

  parId(id: number) { return this.liste().find(e => e.id === id); }

  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): number {
    const id = Math.max(0, ...this.liste().map(e => e.id)) + 1;
    this._liste.update(l => [...l, { ...donnees, id, placesReservees: 0 }]);
    return id;
  }

  changerPlaces(id: number, delta: number) {
    this._liste.update(l => l.map(e =>
      e.id === id ? { ...e, placesReservees: e.placesReservees + delta } : e));
  }
}
