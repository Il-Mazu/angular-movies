import { Component, EventEmitter, input, InputSignal, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Channel } from '../../models/channel';
import { Movie } from '../../models/movie';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-movie-modal',
  styleUrl: './movie-modal.css',
  templateUrl: './movie-modal.html',
})
export class MovieModal {
  channelList: InputSignal<Channel[]> = input.required();
  @Output() addMovieEvent: EventEmitter<Movie> = new EventEmitter();
  addMovieForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.addMovieForm = this.formBuilder.group({
      title: [''],
      subtitle: [''],
      director: [''],
      description: [''],
      streaming_channel: [''],
    });
  }

  onSubmit(): void {
    const formValue = this.addMovieForm.value;
    const channelId = formValue.streaming_channel ? Number(formValue.streaming_channel) : null;
    this.addMovieEvent.emit({
      ...formValue,
      streaming_channel: channelId,
    });
    this.addMovieForm.reset({
      title: '',
      subtitle: '',
      director: '',
      description: '',
      streaming_channel: '',
    });
  }
}
