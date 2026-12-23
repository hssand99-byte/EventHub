import { ValidatorFn } from '@angular/forms';
export const dateFuture: ValidatorFn = c =>
  !c.value || new Date(c.value) > new Date() ? null : { dateFuture: true };
