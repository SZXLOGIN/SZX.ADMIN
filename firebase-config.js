// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAxiq_2ts799-z8cBDzH9_yTZkqLV9KkL0",
  authDomain: "sachin-8343b.firebaseapp.com",
  databaseURL: "https://sachin-8343b-default-rtdb.firebaseio.com",
  projectId: "sachin-8343b",
  storageBucket: "sachin-8343b.firebasestorage.app",
  messagingSenderId: "144334309175",
  appId: "1:144334309175:web:7d0eaf425b38ef4ebb3cb2",
  measurementId: "G-CH0HSH5LLT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };