import { ValidatorFn } from '@angular/forms';
export const nomComplet: ValidatorFn = c =>
  String(c.value ?? '').trim().split(/\s+/).length >= 2 ? null : { nomComplet: true };
