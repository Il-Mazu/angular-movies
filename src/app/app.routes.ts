import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { MovieList } from './movies/movie-list/movie-list';

export const routes: Routes = [
  { path: '', component: MovieList },
  { path: 'login', component: Login },
];
