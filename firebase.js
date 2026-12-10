// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAwYHX92H9-lcd2xKAUcrArKr61caEijHU",
  authDomain: "futurelearnx-b6b9e.firebaseapp.com",
  projectId: "futurelearnx-b6b9e",
  storageBucket: "futurelearnx-b6b9e.appspot.com",
  messagingSenderId: "1005750545680",
  appId: "1:1005750545680:web:38057c49677c99f4714995"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
