import {initializeApp} from "firebase/app"
import {getFirestore} from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyD7NH92KudFxan7dtXZekPG0DjrmVp85yI",
  authDomain: "proyecto-final-veliz.firebaseapp.com",
  projectId: "proyecto-final-veliz",
  storageBucket: "proyecto-final-veliz.firebasestorage.app",
  messagingSenderId: "722034189807",
  appId: "1:722034189807:web:6c0eedd65be2b7f97e021a"
};

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)