import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MovieStore } from '../movie-store';
import { Movie } from '../movie';
import { MovieClient } from '../movie-client';

@Component({
  selector: 'app-movie-form',
  imports: [ReactiveFormsModule],
  templateUrl: './movie-form.html',
  styleUrl: './movie-form.css'
})
export class MovieForm {

  // private readonly movieStore = inject(MovieStore);
  private readonly formBuilder = inject(FormBuilder);
  private readonly client = inject(MovieClient);

  readonly movie = input<Movie>();
  readonly isEditing = input(false);
  readonly edited = output<Movie>();

  constructor() {
    effect(() => {
      if (this.isEditing() && this.movie()) {
        this.form.patchValue(this.movie()!);
      }
    });
  }

  protected readonly genres = [
    'Acción', 'Aventura', 'Ciencia Ficción',
    'Comedia', 'Documental', 'Drama',
    'Fantasía', 'Musical', 'Suspenso',
    'Terror', 'Romance'
  ];

  protected readonly ageRatings = [
    'G', 'PG-13', 'R', 'ATP'
  ];

  protected readonly form = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required]],
    duration: [0, [Validators.required, Validators.min(40)]],
    genre: ['', [Validators.required]],
    ageRating: ['', [Validators.required]],
    synopsis: [''],
    onBillboard: [false]
  });

  get title() {
    return this.form.controls.title;
  }

  get duration() {
    return this.form.controls.duration;
  }

  get genre() {
    return this.form.controls.genre;
  }

  get ageRating() {
    return this.form.controls.ageRating;
  }

  get dirty() {
    return this.form.dirty;
  }

  get touched() {
    return this.form.touched;
  }

  handleSubmit() {

    if (this.form.invalid) {
      alert("El formulario es inválido");
      return;
    }

    if (confirm('Desea confirmar los datos?')) {

      const movie = this.form.getRawValue();
      if (this.isEditing()) {

        this.client.updateMovie(movie, this.movie()?.id!).subscribe((m) => {
          this.edited.emit(m);
        });
      } else {

        this.client.addMovie(movie).subscribe(() => {
          alert('Película agregada con éxito');
          this.form.reset();
        });

      }
    }
  }
}
