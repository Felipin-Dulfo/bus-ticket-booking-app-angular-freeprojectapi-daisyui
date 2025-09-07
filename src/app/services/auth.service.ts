import { Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, User } from '@angular/fire/auth';
import { Firestore, addDoc, collection, doc, serverTimestamp, setDoc } from '@angular/fire/firestore';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    // private collectionName = 'users';

    constructor(private auth: Auth, private firestore: Firestore) { }

    async registerUser(formValue: any): Promise<void> {
        try {
            const { email, password, ...safeDetails } = formValue;

            // Create user in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
            const user: User = userCredential.user;

            // Append verification flag
            safeDetails.emailIsVerified = user.emailVerified;

            // Save extra details in Firestore under "users/{uid}"
            await setDoc(doc(this.firestore, `users/${user.uid}`), {
                uid: user.uid,
                email: user.email,
                ...safeDetails,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp() 
            });  
            console.log("User created and saved to Firestore:", user.uid);
        } catch (err) {
            console.error("Error creating user:", err);
            throw err;
        }
    }
}
