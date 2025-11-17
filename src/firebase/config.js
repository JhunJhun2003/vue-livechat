import { initializeApp } from "firebase/app";
import { getFirestore, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
    apiKey: "AIzaSyDBzSyhAUYzPc8ItjW_jU56ijW7X--O7ac",
    authDomain: "vue-blog-system-94596.firebaseapp.com",
    projectId: "vue-blog-system-94596",
    storageBucket: "vue-blog-system-94596.firebasestorage.app",
    messagingSenderId: "558470476031",
    appId: "1:558470476031:web:6d92a8608f7c0ac5f7dcca"
};
const App = initializeApp(firebaseConfig);

let db = getFirestore(App);
let timestamp = serverTimestamp;
let auth = getAuth(App);

export { db, timestamp, auth };