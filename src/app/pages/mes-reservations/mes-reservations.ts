import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({ selector: 'app-mes-reservations', imports: [DatePipe], templateUrl: './mes-reservations.html', styleUrl: './mes-reservations.css' })
export class MesReservations {
  readonly reservations = inject(Reservations);
  readonly evenements = inject(Evenements);
}
