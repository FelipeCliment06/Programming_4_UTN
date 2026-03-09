import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Movie } from './movie';

@Injectable({
  providedIn: 'root'
})
export class MovieClient {

  private readonly http =inject(HttpClient);
  private readonly baseUrl= 'http://localhost:3000/movies'; // token

  getMovies() {
    return this.http.get<Movie[]>(this.baseUrl);
  }

  getMovieById(id: string | number) {
    return this.http.get<Movie>(`${this.baseUrl}/${id}`);
  }

  addMovie(movie: Movie) {
    return this.http.post<Movie>(this.baseUrl, movie);
  }

  updateMovie(movie: Movie, id: string | number) {
    return this.http.put<Movie>(`${this.baseUrl}/${id}`, movie);
  }
  
  deleteMovie(id: string | number) {
    return this.http.delete<Movie>(`${this.baseUrl}/${id}`);
  }
}
