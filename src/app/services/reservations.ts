import { lire } from './stockage';
import { Injectable, effect, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly evenements = inject(Evenements);
  private readonly session = inject(Session);
  private readonly _liste = signal<Reservation[]>(lire('reservations', []));
  constructor() { effect(() => localStorage.setItem('reservations', JSON.stringify(this._liste()))); }
  readonly liste = this._liste.asReadonly();
  readonly miennes = computed(() =>
    this.liste().filter(r => r.email === this.session.utilisateur()?.email));

  dejaInscrit(id: number) { return this.miennes().some(r => r.evenementId === id); }

  reserver(evenementId: number, nbPlaces: number, telephone: string) {
    const email = this.session.utilisateur()?.email;
    if (!email) return;
    this._liste.update(l => [...l,
      { id: Date.now(), evenementId, email, nbPlaces, telephone, dateReservation: new Date() }]);
    this.evenements.changerPlaces(evenementId, nbPlaces);
  }

  annuler(r: Reservation) {
    this._liste.update(l => l.filter(x => x.id !== r.id));
    this.evenements.changerPlaces(r.evenementId, -r.nbPlaces);
  }
}
