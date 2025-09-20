// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAzj0jKirafePOEP2bsUSPSgROApkfKFdk",
  authDomain: "justfoods-f2f9d.firebaseapp.com",
  projectId: "justfoods-f2f9d",
  storageBucket: "justfoods-f2f9d.firebasestorage.app",
  messagingSenderId: "376478340567",
  appId: "1:376478340567:web:98d6f435e98fe9e04f6792"
  
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
