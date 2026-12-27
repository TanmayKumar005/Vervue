


import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "vervue-43f21.firebaseapp.com",
  projectId: "vervue-43f21",
  storageBucket: "vervue-43f21.firebasestorage.app",
  messagingSenderId: "1048388348241",
  appId: "1:1048388348241:web:36532448915e29feb50b70"
};


const app = initializeApp(firebaseConfig);