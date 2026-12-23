import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

@Component({ selector: 'app-en-tete', imports: [RouterLink, RouterLinkActive], templateUrl: './en-tete.html', styleUrl: './en-tete.css' })
export class EnTete {
  readonly session = inject(Session);
  readonly reservations = inject(Reservations);
}
