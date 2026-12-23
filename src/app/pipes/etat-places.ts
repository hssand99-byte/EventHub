import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'etatPlaces' })
export class EtatPlaces implements PipeTransform {
  transform(n: number, seuil = 5): string {
    if (n <= 0) return 'Complet';
    if (n === 1) return 'Dernière place !';
    return n < seuil ? `Plus que ${n} places` : `${n} places disponibles`;
  }
}
