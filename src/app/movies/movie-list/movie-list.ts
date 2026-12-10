import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { Channel } from '../../models/channel';
import { Movie } from '../../models/movie';
import { MovieApi } from '../movie-api';
import { MovieItem } from '../movie-item/movie-item';
import { MovieModal } from '../movie-modal/movie-modal';

@Component({
  imports: [MovieItem, MovieModal],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit, OnDestroy {
  channelList: WritableSignal<Channel[]> = signal([]);
  movieList: WritableSignal<Movie[]> = signal([]);
  selectedMovie: WritableSignal<Movie | null> = signal(null);
  private subscription: Subscription = new Subscription();
  private api: MovieApi = inject(MovieApi);

  ngOnInit(): void {
    this.onGetChannelList();
    this.onGetMovieList();
  }

  openCreateModal(): void {
    this.selectedMovie.set(null);
  }

  openEditModal(movie: Movie): void {
    this.selectedMovie.set(movie);
  }

  onGetChannelList(): void {
    this.subscription.add(
      this.api.getChannelList().subscribe({
        next: (channels: Channel[]) => {
          this.channelList.set(channels);
        },
        error: (err: HttpErrorResponse) => {
          console.error('Errore nel caricamento dei canali:', err);
        },
      }),
    );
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

  onAddMovie(movie: Movie): void {
    this.subscription.add(
      this.api.createMovie(movie).subscribe({
        complete: () => {
          this.onGetMovieList();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Errore creazione film:', err);
        },
      }),
    );
  }

  onUpdateMovie(movie: Movie): void {
    this.subscription.add(
      this.api.updateMovie(movie).subscribe({
        complete: () => {
          this.selectedMovie.set(null);
          this.onGetMovieList();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Errore modifica film:', err);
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
