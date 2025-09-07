import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),    
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "angular-firebase-auth-563a3", appId: "1:229525174597:web:e53610f2cb7d18a8fd662c", storageBucket: "angular-firebase-auth-563a3.firebasestorage.app", apiKey: "AIzaSyAeudxPZn1X0masIMokUEBznFl4dSqRvdI", authDomain: "angular-firebase-auth-563a3.firebaseapp.com", messagingSenderId: "229525174597" })), provideAuth(() => getAuth()), provideFirestore(() => getFirestore())
  ]
};
