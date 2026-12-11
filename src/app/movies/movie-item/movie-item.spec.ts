import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieItem } from './movie-item';

describe('MovieItem', () => {
  let component: MovieItem;
  let fixture: ComponentFixture<MovieItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieItem],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieItem);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('movie', {
      id: 1,
      title: 'Il Padrino',
      director: 'Francis Ford Coppola',
      description: 'Classico del cinema',
      streaming_channel: 1,
    });
    fixture.componentRef.setInput('channels', [{ id: 1, name: 'Netflix' }]);
    await fixture.whenStable();
  });

  it('should create and resolve channel name', () => {
    expect(component).toBeTruthy();
    expect(component.getChannelName()).toBe('Netflix');
  });
});
