// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
// Import services that we will need
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-storage.js";


// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBXyr6_3OoAdu_YFit7dmy-qMdb3U0RY08", // This key is safe to expose
    authDomain: "nghiencuukhoahoc-6e753.firebaseapp.com",
    projectId: "nghiencuukhoahoc-6e753",
    storageBucket: "nghiencuukhoahoc-6e753.appspot.com", // Corrected storage bucket URL
    messagingSenderId: "567525064151",
    appId: "1:567525064151:web:1679ef8ad7a9b191c01f92",
    measurementId: "G-BBJHNWY36H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services and export them for use in other modules
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
