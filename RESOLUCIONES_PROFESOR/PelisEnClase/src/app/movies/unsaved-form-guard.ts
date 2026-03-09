import { CanDeactivateFn } from '@angular/router';
import { MovieForm } from './movie-form/movie-form';

export const unsavedFormGuard: CanDeactivateFn<MovieForm> = (form) => {
  
  if (form.dirty || form.touched) {
    return confirm('Desea salir sin guardar?');
  }
  
  return true;
};
