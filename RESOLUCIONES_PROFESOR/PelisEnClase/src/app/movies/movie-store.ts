import { inject, Injectable, signal } from '@angular/core';
import { Movie } from './movie';
import { MovieClient } from './movie-client';
import { of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MovieStore {
  
  private readonly client = inject(MovieClient);
  private readonly movies = signal<Movie[]>([]);

  getMovies() {
    this.client.getMovies().subscribe({
      next: (movies) => {
        this.movies.set(movies);
      },
      error: console.error
    });
    return this.movies.asReadonly();
  }

  getMovieById(id: string | number) {
    const movie = this.movies().find(m => m.id === id);
    if (movie) {
      return of(movie);
    }

    return this.client.getMovieById(id).pipe(
      tap(m => this.movies.update(movies => [...movies, m]))
    );
  }

  addMovie(movie: Movie) {
    this.client.addMovie(movie).subscribe({
      next: (m) => {
        this.movies.update((movies) => [...movies, m]);
      },
      error: console.error
    });
  }

  private findAndUpdateMovie(movie: Movie) {
    this.movies.update((movies) => {
      const i = movies.findIndex(m => m.id === movie.id);
      if (i >= 0) {
        movies[i] = { ...movie };
      } else {
        return [...movies, movie];
      }
      return [...movies];
    }); 
  }

  updateMovie(movie: Movie, id: string | number) {
    return this.client.updateMovie(movie, id).pipe(
      tap((m) => this.findAndUpdateMovie(m))
    );
  }

  deleteMovie(id: string | number) {
    this.client.deleteMovie(id).subscribe({
      next: () => {
        this.movies.update(movies => movies.filter(m => m.id !== id));
      }
    });
  }
}
