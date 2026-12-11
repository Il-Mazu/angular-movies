import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieModal } from './movie-modal';

describe('MovieModal', () => {
  let component: MovieModal;
  let fixture: ComponentFixture<MovieModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieModal],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieModal);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('channelList', [{ id: 1, name: 'Netflix' }]);
    await fixture.whenStable();
  });

  it('should create and emit new movie on submit', () => {
    expect(component).toBeTruthy();
    let title = '';
    component.addMovieEvent.subscribe((movie) => {
      title = movie.title;
    });

    component.movieForm.setValue({
      title: 'Film di prova',
      subtitle: '',
      director: 'Regista Test',
      description: 'Descrizione di prova',
      streaming_channel: '1',
    });
    component.onSubmit();

    expect(title).toBe('Film di prova');
  });
});
