import { Component, inject, signal } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from '@angular/fire/auth';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-sign-up',
  standalone: false,
  // imports: [],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {
  authForm!: FormGroup;

  // init the google auth provider
  googleAuthProvider = new GoogleAuthProvider();

  // auth instance
  auth = inject(Auth);

  isSubmissionInProgress = signal(false);
  errorMessage = signal('');

  private router = inject(Router);
  private authService = inject(AuthService);

  constructor() {
    this.initForm();
  }

  initForm() {
    this.authForm = new FormGroup({
      first_name: new FormControl('', Validators.required),
      middle_name: new FormControl('', Validators.required),
      last_name: new FormControl('', Validators.required),
      name_ext: new FormControl(''),
      gender: new FormControl('', Validators.required),
      birthdate: new FormControl('', Validators.required),
      cellphone_number: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      address: new FormControl(null, Validators.required),
      username: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    })
  }

  onLocationChange(address: any) {
    this.authForm.patchValue({ address });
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

    this.authService.registerUser(this.authForm.value)
      .then(() => {
        this.redirectToDashboardPage();
      })
      .catch((error: any) => {
        this.isSubmissionInProgress.set(false);
        console.error('error:', error);

        switch (error.code) {
          case 'auth/email-already-in-use':
            this.errorMessage.set("This email is already in use. Please use a different email or sign in.");
            break;

          case 'auth/invalid-email':
            this.errorMessage.set("The email address is invalid.");
            break;

          case 'auth/operation-not-allowed':
            this.errorMessage.set("Email/password sign-up is currently disabled. Please contact support.");
            break;

          case 'auth/weak-password':
            this.errorMessage.set("The password is too weak. Please choose a stronger password.");
            break;

          default:
            this.errorMessage.set("An unexpected error occurred. Please try again.");
        }
      });

    // // if the form is valid, sign-in the user
    // createUserWithEmailAndPassword(this.auth, this.authForm.value.email, this.authForm.value.password)
    //   .then((response) => {
    //     this.redirectToDashboardPage();
    //   })
    //   .catch((error: any) => {
    //     this.isSubmissionInProgress.set(false);
    //     console.error('error:', error);

    //     switch (error.code) {
    //       case 'auth/email-already-in-use':
    //         this.errorMessage.set("This email is already in use. Please use a different email or sign in.");
    //         break;

    //       case 'auth/invalid-email':
    //         this.errorMessage.set("The email address is invalid.");
    //         break;

    //       case 'auth/operation-not-allowed':
    //         this.errorMessage.set("Email/password sign-up is currently disabled. Please contact support.");
    //         break;

    //       case 'auth/weak-password':
    //         this.errorMessage.set("The password is too weak. Please choose a stronger password.");
    //         break;

    //       default:
    //         this.errorMessage.set("An unexpected error occurred. Please try again.");
    //     }

    //   })
  }

  redirectToDashboardPage() {
    this.router.navigate(['/dashboard']);
  }
}
