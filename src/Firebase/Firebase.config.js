// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6MedXfF_9um5ga--a-wEsmh0X0NvZe3A",
  authDomain: "fir-fighter-conceptual-1.firebaseapp.com",
  projectId: "fir-fighter-conceptual-1",
  storageBucket: "fir-fighter-conceptual-1.firebasestorage.app",
  messagingSenderId: "217175118181",
  appId: "1:217175118181:web:7135c594a81b1635f7d18c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);