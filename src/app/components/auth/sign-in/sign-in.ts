import { Component, inject, signal } from '@angular/core';
import { Auth, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from '@angular/fire/auth';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  standalone: false,
  // imports: [],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css'
})
export class SignIn {
  authForm!: FormGroup;

  // init the google auth provider
  googleAuthProvider = new GoogleAuthProvider();

  // auth instance
  auth = inject(Auth);

  isSubmissionInProgress = signal(false);
  errorMessage = signal('');

  private router = inject(Router);

  constructor() {
    this.initForm();
  }

  initForm() {
    this.authForm = new FormGroup({
      // email: new FormControl('', [Validators.required, Validators.email]),
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
    })
  }

  onSignInWithGoogle() {
    signInWithPopup(this.auth, this.googleAuthProvider)
      .then(response => {
        this.redirectToDashboardPage();
      })
      .catch(error => {
        console.error('error:', error);
        this.errorMessage.set("An unexpected error occurred. Please try again.");
      })
  }

  onSubmit() {
    if (this.authForm.invalid)
      return;

    this.isSubmissionInProgress.set(true);

    // if the form is valid, sign-in the user
    signInWithEmailAndPassword(this.auth, this.authForm.value.email, this.authForm.value.password)
      .then((response) => {
        this.redirectToDashboardPage();
      })
      .catch((error: any) => {
        this.isSubmissionInProgress.set(false);
        console.error('error:', error);

        switch (error.code) {
          case 'auth/invalid-email':
            this.errorMessage.set("The email address is invalid.");
            break;

          case 'auth/user-disabled':
            this.errorMessage.set("This account has been disabled. Please contact support.");
            break;

          case 'auth/user-not-found':
            this.errorMessage.set("No account found with this email address.");
            break;

          case 'auth/invalid-credential':
            this.errorMessage.set("The email/password is incorrect. Please try again.");
            break;

          case 'auth/too-many-requests':
            this.errorMessage.set("Too many failed attempts. Please try again later.");
            break;

          case 'auth/id-token-expired':
            this.errorMessage.set("Your session has expired. Please sign in again.");
            break;

          case 'auth/id-token-revoked':
            this.errorMessage.set("Your session was revoked. Please sign in again.");
            break;

          default:
            this.errorMessage.set("An unexpected error occurred. Please try again.");
        }
      });
  }

  redirectToDashboardPage() {
    this.router.navigate(['/dashboard']);
  }
}
