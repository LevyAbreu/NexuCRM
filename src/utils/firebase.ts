import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_://firebaseapp.com",
  projectId: "SEU_PROJETO",
  storageBucket: "SEU_://appspot.com",
  messagingSenderId: "ID_SENDER",
  appId: "ID_APP"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);