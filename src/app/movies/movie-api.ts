import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Channel } from '../models/channel';
import { Movie } from '../models/movie';

@Service()
export class MovieApi {
  readonly API_URL = 'http://localhost:8000/api/v1';
  private http: HttpClient = inject(HttpClient);

  getChannelList(): Observable<Channel[]> {
    return this.http.get<Channel[]>(`${this.API_URL}/streaming-channels/`);
  }

  getMovieList(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.API_URL}/movies/`);
  }

  createMovie(movie: Movie): Observable<Movie> {
    return this.http.post<Movie>(`${this.API_URL}/movies/`, movie);
  }

  updateMovie(movie: Movie): Observable<Movie> {
    return this.http.put<Movie>(`${this.API_URL}/movies/${movie.id}/`, movie);
  }

  deleteMovie(movieId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/movies/${movieId}/`);
  }
}
