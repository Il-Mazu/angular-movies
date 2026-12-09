import { Routes } from '@angular/router';
import { authGuard } from './auth/auth-guard';
import { Login } from './auth/login/login';
import { MovieList } from './movies/movie-list/movie-list';

export const routes: Routes = [
  { path: '', component: MovieList, canActivate: [authGuard] },
  { path: 'movies', redirectTo: '', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' },
];
