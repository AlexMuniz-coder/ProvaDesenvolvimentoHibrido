import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Configuracao do Firebase do app
const firebaseConfig = {
  apiKey: "AIzaSyDWbc8OF0dB2EZnNtSdUEeDJiAMIjKVYmw",
  authDomain: "provadesenvolvimentohibr-6a49d.firebaseapp.com",
  projectId: "provadesenvolvimentohibr-6a49d",
  storageBucket: "provadesenvolvimentohibr-6a49d.firebasestorage.app",
  messagingSenderId: "320287322328",
  appId: "1:320287322328:web:58cd7d9bd8adc28fa6e7ad",
  measurementId: "G-C54PHP3T4C"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
