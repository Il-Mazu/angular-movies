import { Component, effect, EventEmitter, input, InputSignal, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
  movieToEdit: InputSignal<Movie | null> = input<Movie | null>(null);
  @Output() addMovieEvent: EventEmitter<Movie> = new EventEmitter();
  @Output() updateMovieEvent: EventEmitter<Movie> = new EventEmitter<Movie>();
  movieForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.movieForm = this.formBuilder.group({
      title: ['', Validators.required],
      subtitle: [''],
      director: ['', Validators.required],
      description: ['', Validators.required],
      streaming_channel: [''],
    });

    effect(() => {
      const movie = this.movieToEdit();
      if (movie) {
        this.movieForm.patchValue({
          title: movie.title,
          subtitle: movie.subtitle ?? '',
          director: movie.director,
          description: movie.description,
          streaming_channel: movie.streaming_channel ? String(movie.streaming_channel) : '',
        });
      } else {
        this.resetForm();
      }
    });
  }

  onSubmit(): void {
    if (this.movieForm.invalid) {
      this.movieForm.markAllAsTouched();
      return;
    }

    const formValue = this.movieForm.value;
    const channelId = formValue.streaming_channel ? Number(formValue.streaming_channel) : null;
    const payload: Movie = {
      ...formValue,
      streaming_channel: channelId,
    };

    const editing = this.movieToEdit();
    if (editing) {
      this.updateMovieEvent.emit({ ...payload, id: editing.id });
    } else {
      this.addMovieEvent.emit(payload);
      this.resetForm();
    }
  }

  private resetForm(): void {
    this.movieForm.reset({
      title: '',
      subtitle: '',
      director: '',
      description: '',
      streaming_channel: '',
    });
  }
}
