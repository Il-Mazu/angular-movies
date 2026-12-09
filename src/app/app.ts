import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Logout } from './auth/logout/logout';

@Component({
  imports: [RouterOutlet, RouterLink, Logout],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  isUserLogged(): boolean {
    return !!localStorage.getItem('token');
  }
}
