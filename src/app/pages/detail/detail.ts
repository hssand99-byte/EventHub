import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Recommandes } from '../../composants/recommandes/recommandes';
import { EtatPlaces } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({ selector: 'app-detail', imports: [DatePipe, RouterLink, EtatPlaces, Recommandes], templateUrl: './detail.html', styleUrl: './detail.css' })
export class Detail {
  readonly id = input.required<string>();
  private readonly evenements = inject(Evenements);
  readonly reservations = inject(Reservations);
  readonly maintenant = new Date();
  readonly evenement = computed(() => this.evenements.parId(Number(this.id())));
}
