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
  errorMessage: WritableSignal<string> = signal('');
  successMessage: WritableSignal<string> = signal('');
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
        error: () => {
          this.errorMessage.set('Impossibile caricare i canali streaming.');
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
        error: () => {
          this.errorMessage.set('Impossibile caricare i film dal server.');
        },
      }),
    );
  }

  onAddMovie(movie: Movie): void {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.subscription.add(
      this.api.createMovie(movie).subscribe({
        complete: () => {
          this.successMessage.set('Film aggiunto con successo.');
          this.onGetMovieList();
        },
        error: () => {
          this.errorMessage.set('Errore durante il salvataggio del film.');
        },
      }),
    );
  }

  onUpdateMovie(movie: Movie): void {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.subscription.add(
      this.api.updateMovie(movie).subscribe({
        complete: () => {
          this.selectedMovie.set(null);
          this.successMessage.set('Film modificato con successo.');
          this.onGetMovieList();
        },
        error: (err: HttpErrorResponse) => {
          if (err.status === 403) {
            this.errorMessage.set('Puoi modificare solo i film creati da te.');
          } else {
            this.errorMessage.set('Errore durante la modifica del film.');
          }
        },
      }),
    );
  }

  onDeleteMovie(movieId: number): void {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.subscription.add(
      this.api.deleteMovie(movieId).subscribe({
        complete: () => {
          this.successMessage.set('Film eliminato.');
          this.onGetMovieList();
        },
        error: (err: HttpErrorResponse) => {
          if (err.status === 403) {
            this.errorMessage.set('Puoi eliminare solo i film creati da te.');
          } else {
            this.errorMessage.set("Errore durante l'eliminazione del film.");
          }
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
