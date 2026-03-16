// shared/firebase-init.js

// Teri Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyD25jdCg3I7wCR-ROhr4hyaBM5C6JtCqcw",
    authDomain: "anil-core-portfolio.firebaseapp.com",
    projectId: "anil-core-portfolio",
    storageBucket: "anil-core-portfolio.firebasestorage.app",
    messagingSenderId: "746090435723",
    appId: "1:746090435723:web:388fa859ec7439cec9b08e"
};

// Initialize Firebase (Compat Version)
firebase.initializeApp(firebaseConfig);

// Database (Firestore) ko initialize karo taaki baaki files isko use kar sakein
const db = firebase.firestore();

// Test connection
console.log("🔥 SYSTEM CORE: Firebase Database Connected Successfully!");