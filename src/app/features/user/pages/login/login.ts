import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { User } from '../../../../core/services/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  userService = inject(User);
  router = inject(Router);

  loginForm = new FormGroup({
    email: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),

    password: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(20),
      ],
    }),
  });

  get emailControl() {
    return this.loginForm.controls.email;
  }

  get passwordControl() {
    return this.loginForm.controls.password;
  }

  errorMessage = signal<string | undefined>(undefined);

  onFormSubmit() {
    if (this.loginForm.invalid) {
      return;
    }

    const rawForm = this.loginForm.getRawValue();
    this.userService.login(rawForm.email, rawForm.password).subscribe({
      next: (user) => {
        // Store the current loggedInUser (Signal)
        this.userService.currentUser.set(user);

        // Redirect to Home Page
        this.router.navigateByUrl('/');
      },
      error: (err) => {
        console.error(err.message);
        this.errorMessage.set(err.message);
      },
    });
  }
}
