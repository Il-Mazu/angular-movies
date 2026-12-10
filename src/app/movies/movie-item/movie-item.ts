import { Component, EventEmitter, input, InputSignal, Output } from '@angular/core';
import { Channel } from '../../models/channel';
import { Movie } from '../../models/movie';

@Component({
  imports: [],
  selector: 'app-movie-item',
  styleUrl: './movie-item.css',
  templateUrl: './movie-item.html',
})
export class MovieItem {
  movie: InputSignal<Movie> = input.required();
  channels: InputSignal<Channel[]> = input<Channel[]>([]);
  @Output() editEvent: EventEmitter<Movie> = new EventEmitter<Movie>();
  @Output() deleteEvent: EventEmitter<void> = new EventEmitter();

  getChannelName(): string | null {
    const channelId = this.movie().streaming_channel;
    if (!channelId) {
      return null;
    }
    const found = this.channels().find((c) => c.id === channelId);
    return found ? found.name : null;
  }

  emitEditEvent(): void {
    this.editEvent.emit(this.movie());
  }

  emitDeleteEvent(): void {
    this.deleteEvent.emit();
  }
}
