import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { Movie } from '../../models/movie';
import { MovieApi } from '../movie-api';
import { MovieItem } from '../movie-item/movie-item';

@Component({
  imports: [MovieItem],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit, OnDestroy {
  movieList: WritableSignal<Movie[]> = signal([]);
  private subscription: Subscription = new Subscription();
  private api: MovieApi = inject(MovieApi);

  ngOnInit(): void {
    this.onGetMovieList();
  }

  onGetMovieList(): void {
    this.subscription.add(
      this.api.getMovieList().subscribe({
        next: (movies: Movie[]) => {
          this.movieList.set(movies);
        },
        error: (err: HttpErrorResponse) => {
          console.error('Errore nel caricamento dei film:', err);
        },
      }),
    );
  }

  onDeleteMovie(movieId: number): void {
    this.subscription.add(
      this.api.deleteMovie(movieId).subscribe({
        complete: () => {
          this.onGetMovieList();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Errore eliminazione film:', err);
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
