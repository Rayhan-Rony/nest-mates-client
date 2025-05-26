import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
  apiKey: "AIzaSyBn3Bis8n-u7c7AnGYkGtsEf3f1GVDv2_Y",
  authDomain: "nestmates-client.firebaseapp.com",
  projectId: "nestmates-client",
  storageBucket: "nestmates-client.firebasestorage.app",
  messagingSenderId: "868790659196",
  appId: "1:868790659196:web:c0f46cb055d22d95be41f9",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
