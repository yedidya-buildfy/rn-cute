import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAspjypkS7Igw--BYyV2FYJFRZy37KJntI",
  authDomain: "fitness-app-b0d5d.firebaseapp.com",
  projectId: "fitness-app-b0d5d",
  storageBucket: "fitness-app-b0d5d.firebasestorage.app",
  messagingSenderId: "635350082922",
  appId: "1:635350082922:web:604daf593d30749eebb113",
  measurementId: "G-4TQ7K8XND7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;