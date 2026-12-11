import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { LoginResponse } from '../../models/login-response';
import { Auth } from '../auth';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit, OnDestroy {
  private authService: Auth = inject(Auth);
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  private subscription: Subscription = new Subscription();
  loginForm: FormGroup;
  returnUrl = '/';
  errorMessage: WritableSignal<string> = signal('');

  constructor(private formBuilder: FormBuilder) {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.returnUrl = this.activatedRoute.snapshot.queryParams['returnUrl'] || '/';
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.errorMessage.set('');
    const { username, password } = this.loginForm.value;
    this.subscription.add(
      this.authService.login(username, password).subscribe({
        next: (res: LoginResponse) => {
          localStorage.setItem('token', res.key);
          this.router.navigateByUrl(this.returnUrl);
          this.loginForm.reset();
        },
        error: (err: HttpErrorResponse) => {
          if (err.status === 400 || err.status === 401) {
            this.errorMessage.set('Credenziali non valide.');
          } else {
            this.errorMessage.set('Impossibile contattare il server.');
          }
        },
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
