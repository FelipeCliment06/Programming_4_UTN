import { Routes } from '@angular/router';
import { MovieList } from './movies/movie-list/movie-list';
import { MovieForm } from './movies/movie-form/movie-form';
import { Login } from './auth/login/login';
import { MovieDetails } from './movies/movie-details/movie-details';
import { authGuard } from './auth/auth-guard';
import { unsavedFormGuard } from './movies/unsaved-form-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'nuestra-cartelera', pathMatch: 'full' },
    {
        path: 'nuestra-cartelera',
        component: MovieList,
        title: 'Nuestra Cartelera'
    },
    {
        path: 'nuestra-cartelera/:id',
        component: MovieDetails
    },
    {
        path: 'login',
        component: Login,
        title: 'Iniciar Sesión'
    },
    {
        path: 'agregar-peliculas', component: MovieForm,
        canActivate: [authGuard] , canDeactivate: [unsavedFormGuard]
    }
];
