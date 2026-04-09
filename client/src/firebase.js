import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "YOUR_KEY",
    authDomain: "bangbon-game.firebaseapp.com",
    projectId: "bangbon-game",
    storageBucket: "bangbon-game.firebasestorage.app",
    messagingSenderId: "70526751943",
    appId: "1:70526751943:web:fefad1d7ed2dbd8af39ae2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);