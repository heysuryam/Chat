
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCgvdwkLqbQfVEgHcR-aDOSUzVW-ySvcZc",
  authDomain: "chat-47sk.firebaseapp.com",
  projectId: "chat-47sk",
  storageBucket: "chat-47sk.firebasestorage.app",
  messagingSenderId: "205749388035",
  appId: "1:205749388035:web:c2fbd96307e31d76661f36",
  measurementId: "G-PPKVW55FRG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Messages collection
const messagesRef = collection(db, "messages");

// Send Message
async function sendMessage(myName, text) {
  try {
    await addDoc(messagesRef, {
      name: myName,
      text: text,
      time: Date.now()
    });

    console.log("Message sent successfully!");
  } catch (error) {
    console.error("Message sending failed:", error);
  }
}

// Listen to all messages in real-time
const q = query(messagesRef, orderBy("time", "asc"));

onSnapshot(q, (snap) => {
  const messages = snap.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  render(messages);
});
