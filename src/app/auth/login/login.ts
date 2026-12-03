import { Component, inject, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Auth } from '../auth';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnDestroy {
  private authService: Auth = inject(Auth);
  private router: Router = inject(Router);
  private subscription: Subscription = new Subscription();
  loginForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.loginForm = this.formBuilder.group({
      username: [''],
      password: [''],
    });
  }

  onLogin(): void {
    const { username, password } = this.loginForm.value;
    this.subscription.add(
      this.authService.login(username, password).subscribe({
        next: (res) => {
          console.log(res);
          localStorage.setItem('token', res['key' as keyof typeof res]);
          this.router.navigateByUrl('/');
        },
        error: (err: HttpErrorResponse) => {
          console.log('Errore login:', err);
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
