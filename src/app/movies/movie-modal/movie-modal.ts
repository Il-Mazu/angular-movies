import { Component, input, InputSignal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Channel } from '../../models/channel';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-movie-modal',
  styleUrl: './movie-modal.css',
  templateUrl: './movie-modal.html',
})
export class MovieModal {
  channelList: InputSignal<Channel[]> = input.required();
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
    console.log(this.addMovieForm.value);
  }
}
