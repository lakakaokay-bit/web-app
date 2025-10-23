import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/9.24.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.24.0/firebase-auth.js";
import { getFirestore, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.24.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5-I5H7fdJIQZU5t242_wGMyJjsVQkYJY",
  authDomain: "baza-3738c.firebaseapp.com",
  projectId: "baza-3738c",
  storageBucket: "baza-3738c.firebasestorage.app",
  messagingSenderId: "346979743225",
  appId: "1:346979743225:web:09c1f676be9ed705a5f928",
  measurementId: "G-6NZB3ZBTN4"
};

// Егер Firebase бұрын инициализацияланған болса — солын қолданамыз
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// DOM элементтер
const regEmail = document.getElementById('regEmail');
const regPassword = document.getElementById('regPassword');
const registerBtn = document.getElementById('registerBtn');
const regMsg = document.getElementById('regMsg');

registerBtn.addEventListener('click', async () => {
  regMsg.textContent = '';
  const email = regEmail.value.trim();
  const password = regPassword.value;

  if (!email || !password) {
    regMsg.textContent = 'Email мен парольді толтырыңыз';
    return;
  }

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCred.user;

    // Firestore ішіне user құжатын қосамыз
    await setDoc(doc(db, 'users', user.uid), {
      email: user.email,
      createdAt: serverTimestamp()
    });

    regMsg.textContent = 'Тіркелу сәтті ✅';
    setTimeout(() => (window.location.href = 'login.html'), 1000);
  } catch (err) {
    console.error(err);
    regMsg.textContent = 'Қате: ' + err.message;
  }
});
