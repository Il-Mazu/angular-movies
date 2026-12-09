import { Component, inject, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { LoginResponse } from '../../models/login-response';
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
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onLogin(): void {
    const { username, password } = this.loginForm.value;
    this.subscription.add(
      this.authService.login(username, password).subscribe({
        next: (res: LoginResponse) => {
          localStorage.setItem('token', res.key);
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
