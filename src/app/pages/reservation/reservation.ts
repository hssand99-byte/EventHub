import { Component, effect, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({ selector: 'app-reservation', imports: [ReactiveFormsModule, RouterLink], templateUrl: './reservation.html', styleUrl: './reservation.css' })
export class ReservationPage {
  readonly id = input.required<string>();
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);
  readonly confirme = signal(false);
  readonly form = new FormGroup({
    nom: new FormControl(this.session.utilisateur()?.nom ?? '', [Validators.required, nomComplet]),
    telephone: new FormControl('', [Validators.required, Validators.pattern(/^\d{8}$/)]),
    places: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(4), Validators.pattern(/^\d+$/)]),
    reglement: new FormControl(false, Validators.requiredTrue),
  });
  private restantes() {
    const e = this.evenements.parId(Number(this.id()));
    return e && e.date > new Date() ? e.capacite - e.placesReservees : 0;
  }
  possible() { return this.restantes() > 0 && !this.reservations.dejaInscrit(Number(this.id())); }
  constructor() {
    effect(() => {
      const places = this.form.controls.places;
      places.setValidators([Validators.required, Validators.min(1), Validators.max(4),
        Validators.pattern(/^\d+$/), placesDisponibles(this.restantes())]);
      places.updateValueAndValidity();
    });
  }
  erreur(nom: keyof typeof this.form.controls) {
    const c = this.form.controls[nom];
    return c.invalid && c.touched;
  }
  valider() {
    if (this.form.invalid || !this.possible()) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.reservations.reserver(Number(this.id()), v.places!, v.telephone!);
    this.confirme.set(true);
  }
}
