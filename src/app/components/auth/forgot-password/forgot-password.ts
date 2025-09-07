import { Component, inject, signal } from '@angular/core';
import { Auth, sendPasswordResetEmail } from '@angular/fire/auth';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  // imports: [],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {
  // inject the auth service
  auth = inject(Auth);
  router = inject(Router);

  form!: FormGroup;

  errorMessage = signal('');
  isSubmissionInProgress = signal(false);
  isPasswordResetEmailSent = signal(false);


  constructor() {
    this.initForm();
  }

  initForm() {
    this.form = new FormGroup({
      email: new FormControl('', Validators.required)
    })
  }

  onSubmit() {
    if (this.form.invalid)
      return;

    this.isSubmissionInProgress.set(true);
    // resent the password by sending a reset password link:
    sendPasswordResetEmail(this.auth, this.form.value.email)
      .then(response => {                
        this.isPasswordResetEmailSent.set(true);
      })
      .catch(error => {
        this.isSubmissionInProgress.set(false);
        this.errorMessage.set("An unexpected error occurred. Please try again.");

        switch (error.code) {
          case 'auth/invalid-email':
            this.errorMessage.set("The email address is invalid.");
            break;

          case 'auth/user-not-found':
            this.errorMessage.set("No account found with this email address.");
            break;

          default:
            this.errorMessage.set("An unexpected error occurred. Please try again.");
        }

      })
      .finally(() => {
        this.isSubmissionInProgress.set(false);
      });
  }
}
