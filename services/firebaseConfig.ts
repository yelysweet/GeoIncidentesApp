// services/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Configuración de tu app Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC09zC3ewqAvxT7odGP1_g3gJLFxBCABBM",
  authDomain: "geoincidentesapp.firebaseapp.com",
  projectId: "geoincidentesapp",
  storageBucket: "geoincidentesapp.firebasestorage.app",
  messagingSenderId: "270104398191",
  appId: "1:270104398191:web:fec1a9096734edbe8dc09a",
  measurementId: "G-QLH2QZEL6J"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta los servicios que usarás
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
