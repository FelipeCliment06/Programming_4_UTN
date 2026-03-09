import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MovieStore } from '../movie-store';
import { Router } from '@angular/router';
import { MovieClient } from '../movie-client';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-movie-list',
  imports: [],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MovieList {

  // private readonly movieStore = inject(MovieStore);
  private readonly client = inject(MovieClient);
  private readonly router = inject(Router);
  protected readonly movies = toSignal(this.client.getMovies());

  navigateToDetails(id: string | number) {
    this.router.navigateByUrl(`nuestra-cartelera/${id}`);
  }
}
