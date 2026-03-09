import { Component, inject, linkedSignal, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../auth/auth-service';
import { Movie } from '../movie';
import { MovieForm } from "../movie-form/movie-form";
import { MovieClient } from '../movie-client';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-movie-details',
  imports: [MovieForm],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css'
})
export class MovieDetails {

  private readonly client = inject(MovieClient);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  private readonly id = this.route.snapshot.paramMap.get('id')!;
  protected readonly movieSource = toSignal(this.client.getMovieById(this.id));
  protected readonly movie = linkedSignal(() => this.movieSource());
  protected readonly isEditing = signal(false);

  toggleEdit() {
    this.isEditing.set(!this.isEditing());
  }

  handleEdit(movie: Movie) {
    this.movie.set(movie);
    this.toggleEdit();
  }

  handleDelete() {
    if (confirm('Desea borrar la película')) {
      this.client.deleteMovie(this.movie()?.id!).subscribe(() => {
        alert('Película borrada con éxito');
        this.router.navigateByUrl('/nuestra-cartelera');
      });
    }
  }


}
