import { ValidatorFn } from '@angular/forms';
export const placesDisponibles = (restantes: number): ValidatorFn => c =>
  c.value > restantes ? { placesDisponibles: true } : null;
