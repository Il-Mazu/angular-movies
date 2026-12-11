import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MovieApi } from './movie-api';

describe('MovieApi', () => {
  let service: MovieApi;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(MovieApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch movies list', () => {
    const mockMovies = [
      { id: 1, title: 'Film di prova', director: 'Regista Test', description: 'Descrizione' },
    ];

    service.getMovieList().subscribe((movies) => {
      expect(movies.length).toBe(1);
      expect(movies[0].title).toBe('Film di prova');
    });

    const req = httpMock.expectOne('http://localhost:8000/api/v1/movies/');
    expect(req.request.method).toBe('GET');
    req.flush(mockMovies);
  });
});
