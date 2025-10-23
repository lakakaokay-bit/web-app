import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/9.24.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.24.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5-I5H7fdJIQZU5t242_wGMyJjsVQkYJY",
  authDomain: "baza-3738c.firebaseapp.com",
  projectId: "baza-3738c",
  storageBucket: "baza-3738c.firebasestorage.app",
  messagingSenderId: "346979743225",
  appId: "1:346979743225:web:09c1f676be9ed705a5f928",
  measurementId: "G-6NZB3ZBTN4"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

// DOM элементтер
const emailEl = document.getElementById('email');
const passEl = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const errorP = document.getElementById('error');

loginBtn.addEventListener('click', async () => {
  errorP.textContent = '';
  const email = emailEl.value.trim();
  const password = passEl.value;

  if (!email || !password) {
    errorP.textContent = 'Email және парольді енгізіңіз';
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    errorP.textContent = 'Кіру сәтті ✅';
    setTimeout(() => (window.location.href = 'index.html'), 800);
  } catch (err) {
    console.error(err);
    errorP.textContent = 'Қате: ' + err.message;
  }
});
