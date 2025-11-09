// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-storage.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCGqKse_cJVzUAeB-1tko4jUKHr0GcrjeQ",
  authDomain: "grade114-e7d54.firebaseapp.com",
  projectId: "grade114-e7d54",
  storageBucket: "grade114-e7d54.appspot.com",
  messagingSenderId: "730297081663",
  appId: "1:730297081663:web:040dc3993d28c1a24fbd8a",
  measurementId: "G-NYZ8MN4PE5"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = getFirestore(app);
