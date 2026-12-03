import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class Auth {
  readonly AUTH_URL = 'http://localhost:8000/api/v1/dj-rest-auth';
  private http: HttpClient = inject(HttpClient);

  login(username: string, password: string): Observable<object> {
    return this.http.post<object>(`${this.AUTH_URL}/login/`, {
      username,
      password,
    });
  }
}
