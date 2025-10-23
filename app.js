// ✅ Firebase модульдерін қосу
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import {
  getFirestore, collection, addDoc, deleteDoc, doc, query, where, onSnapshot, serverTimestamp, getDoc
} from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";
import {
  getAuth, onAuthStateChanged, signOut
} from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";

// ✅ Firebase конфигурациясы
const firebaseConfig = {
  apiKey: "AIzaSyA5-I5H7fdJIQZU5t242_wGMyJjsVQkYJY",
  authDomain: "baza-3738c.firebaseapp.com",
  projectId: "baza-3738c",
  storageBucket: "baza-3738c.appspot.com",
  messagingSenderId: "346979743225",
  appId: "1:346979743225:web:09c1f676be9ed705a5f928"
};

// ✅ Инициализация
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// =====================================================
// 🔐 Авторизация тексеру
// =====================================================
let currentUser = null;

onAuthStateChanged(auth, async (user) => {
  if (user) {
    currentUser = user;

    // Егер профиль беті болса → профиль функциясын шақырамыз
    if (window.location.pathname.includes("profile.html")) {
      showProfileData(user);
    }

    // Егер басты бет (index) болса → фильмдерді жүктейміз
    if (window.location.pathname.includes("index.html")) {
      loadMovies();
    }

  } else {
    // Кіру қажет беттерге кірмеген қолданушыны бағыттаймыз
    if (!window.location.href.includes("login.html") && !window.location.href.includes("register.html")) {
      window.location.href = "login.html";
    }
  }
});

// =====================================================
// 🎬 1. ФИЛЬМДЕР (index.html)
// =====================================================
const saveMovie = document.getElementById("saveMovie");
const movieTitle = document.getElementById("movieTitle");
const movieImage = document.getElementById("movieImage");
const movieLink = document.getElementById("movieLink");
const gallery = document.getElementById("gallery");
const deleteSelected = document.getElementById("deleteSelected");

let selectedMovies = new Set();

// 💾 Фильм қосу
if (saveMovie) {
  saveMovie.addEventListener("click", async () => {
    const title = movieTitle.value.trim();
    const image = movieImage.value.trim();
    const link = movieLink.value.trim();

    if (!title) return alert("Фильм атауын енгізіңіз!");

    try {
      await addDoc(collection(db, "movies"), {
        uid: currentUser.uid,
        title,
        image,
        link,
        createdAt: serverTimestamp()
      });

      movieTitle.value = movieImage.value = movieLink.value = "";
    } catch (err) {
      alert("Қате: " + err.message);
    }
  });
}

// 📦 Фильмдерді шығару
function loadMovies() {
  const q = query(collection(db, "movies"), where("uid", "==", currentUser.uid));

  onSnapshot(q, (snapshot) => {
    if (!gallery) return;
    gallery.innerHTML = "";
    selectedMovies.clear();

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const div = document.createElement("div");
      div.className = "card";

      div.innerHTML = `
        <input type="checkbox" class="select-box" data-id="${docSnap.id}">
        <img src="${data.image || 'https://via.placeholder.com/300x180?text=No+Image'}" alt="">
        <h4>${data.title}</h4>
        <a href="${data.link}" target="_blank" class="view-btn">▶ Көру</a>
      `;

      gallery.appendChild(div);
    });

    // Checkbox таңдау
    document.querySelectorAll(".select-box").forEach((box) => {
      box.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        if (e.target.checked) selectedMovies.add(id);
        else selectedMovies.delete(id);
      });
    });
  });
}

// 🗑️ Таңдалған фильмдерді өшіру
if (deleteSelected) {
  deleteSelected.addEventListener("click", async () => {
    if (selectedMovies.size === 0) {
      return alert("Өшіру үшін кемінде бір фильм таңдаңыз.");
    }

    const confirmDel = confirm("Таңдалған фильмдерді өшіргіңіз келе ме?");
    if (!confirmDel) return;

    for (const id of selectedMovies) {
      await deleteDoc(doc(db, "movies", id));
    }

    selectedMovies.clear();
    alert("Таңдалған фильмдер өшірілді ✅");
  });
}

// =====================================================
// 👤 2. ПРОФИЛЬ (profile.html)
// =====================================================
async function showProfileData(user) {
  const emailSpan = document.getElementById("userEmail");
  const dateSpan = document.getElementById("userDate");
  const logoutBtn = document.getElementById("logoutBtn");

  // Email шығару
  if (emailSpan) emailSpan.textContent = user.email;

  // Firestore ішінен тіркелу уақыты (егер сақталған болса)
  try {
    const userDoc = await getDoc(doc(db, "users", user.uid));
    if (userDoc.exists() && userDoc.data().createdAt) {
      const date = userDoc.data().createdAt.toDate();
      if (dateSpan) dateSpan.textContent = date.toLocaleString("kk-KZ");
    } else {
      if (dateSpan) dateSpan.textContent = "–";
    }
  } catch (err) {
    console.error("Профиль дерегін оқу қатесі:", err);
    if (dateSpan) dateSpan.textContent = "–";
  }

  // 🚪 Шығу батырмасы
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await signOut(auth);
      alert("Сіз жүйеден шықтыңыз 👋");
      window.location.href = "login.html";
    });
  }
}

// =====================================================
// 🧭 ХЭДЕР — навигация батырмалары
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  const homeBtns = document.querySelectorAll("[data-nav='home']");
  const profileBtns = document.querySelectorAll("[data-nav='profile']");

  homeBtns.forEach((b) => b.addEventListener("click", () => (window.location.href = "index.html")));
  profileBtns.forEach((b) => b.addEventListener("click", () => (window.location.href = "profile.html")));
});
