import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { User } from '../../../../core/services/user';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  userService = inject(User);

  registerForm = new FormGroup({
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
    return this.registerForm.controls.email;
  }

  get passwordControl() {
    return this.registerForm.controls.password;
  }

  errorMessage = signal<string | undefined>(undefined);

  onFormSubmit() {
    if (this.registerForm.invalid) {
      return;
    }

    const rawForm = this.registerForm.getRawValue();
    this.userService.register(rawForm.email, rawForm.password).subscribe({
      next: () => {
        // Redirect to Login page
        alert('User Registered');
      },
      error: (err) => {
        console.error(err.message);
        this.errorMessage.set(err.message);
      },
    });
  }
}
