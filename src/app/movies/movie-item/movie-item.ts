import { Component, EventEmitter, input, InputSignal, Output } from '@angular/core';
import { Movie } from '../../models/movie';

@Component({
  imports: [],
  selector: 'app-movie-item',
  styleUrl: './movie-item.css',
  templateUrl: './movie-item.html',
})
export class MovieItem {
  movie: InputSignal<Movie> = input.required();
  @Output() deleteEvent: EventEmitter<void> = new EventEmitter();

  emitDeleteEvent(): void {
    this.deleteEvent.emit();
  }
}
