import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { EtatPlaces } from '../../pipes/etat-places';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({ selector: 'app-carte-evenement', imports: [DatePipe, RouterLink, EtatPlaces, BadgeCategorie], templateUrl: './carte-evenement.html', styleUrl: './carte-evenement.css' })
export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly favori = output<number>();
  readonly passe = computed(() => this.evenement().date < new Date());
}
