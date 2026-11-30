import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "a_tua_api_key",
  authDomain: "o_teu_dominio.firebaseapp.com",
  projectId: "o_teu_project_id",
  storageBucket: "o_teu_storage_bucket",
  messagingSenderId: "o_teu_sender_id",
  appId: "o_teu_app_id"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);