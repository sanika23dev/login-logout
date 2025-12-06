    // Firebase Import
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyD41U9O5adhq_kSi8DA18Jn5GpEufvpa5o",
  authDomain: "d0somethings.firebaseapp.com",
  projectId: "d0somethings",
  storageBucket: "d0somethings.firebasestorage.app",
  messagingSenderId: "723815301210",
  appId: "1:723815301210:web:dc4a52cb2005df1a111863"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();

// LOGIN
const loginBtn = document.getElementById("loginBtn");
const form =document.querySelector("form")
const p =document.querySelector("p")

if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
        e.preventDefault()
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        signInWithEmailAndPassword(auth, email, password)
            .then(() => {
             
                window.location.href = "logout.html"; // Go to home page
            })
            .catch((error) => {
                p.textContent =error.message;
                p.style.color ="red"
            });
    });
}
// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        signOut(auth).then(() => {
           
            window.location.href = "logout.html";
        });
    });
}

// USER AUTH CHECK
onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("User is logged in:", user.email);
    } else {
        console.log("User is logged out.");

        // Prevent unauthenticated users from opening home page
        if (window.location.pathname.includes("logout.html")) {
            window.location.href = "index.html";
        }
    }
});


// gsap

    // Box fade + slide
    gsap.from(".check", {
    x: 200,        // Right side येण्यासाठी
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
    });

    // Icon bounce
    gsap.from(".login-S", {
        scale: 0,
        duration: 1,
        ease: "bounce.out",
        delay: 0.5
    });
   gsap.from(".Btn", {
      x: 200,        // Right side येण्यासाठी
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
    });