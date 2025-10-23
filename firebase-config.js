// Firebase configuration (өзіңнің мәндеріңмен ауыстыр)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5-I5H7fdJIQZU5t242_wGMyJjsVQkYJY",
  authDomain: "baza-3738c.firebaseapp.com",
  projectId: "baza-3738c",
  storageBucket: "baza-3738c.appspot.com",
  messagingSenderId: "346979743225",
  appId: "1:346979743225:web:xxxxx"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
