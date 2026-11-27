import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Configuracao do Firebase do app
const firebaseConfig = {
  apiKey: 'AIzaSyD8kQ3vN7xLp2RtYb5WmC9eHj4sFu6gZa0',
  authDomain: 'catalogo-produtos-7f3a2.firebaseapp.com',
  projectId: 'catalogo-produtos-7f3a2',
  storageBucket: 'catalogo-produtos-7f3a2.firebasestorage.app',
  messagingSenderId: '418820037615',
  appId: '1:418820037615:web:3f9a1c7e5b2d4a6c8e0f12',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
