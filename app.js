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
  apiKey: "AIzaSyCgdwklLqbQfVEgHcR-aDOSUzVW-ySvcZc",
  authDomain: "chat-47sk.firebaseapp.com",
  projectId: "chat-47sk",
  storageBucket: "chat-47sk.firebasestorage.app",
  messagingSenderId: "205749388035",
  appId: "1:205749388035:web:c2fbd96307e31d76661f36",
  measurementId: "G-PPKVV55FRG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Messages collection
const messagesRef = collection(db, "messages");

// HTML Elements (इनके IDs या टैग्स आपके index.html से मैच होने चाहिए)
const form = document.querySelector("form");
const input = document.querySelector("input");
const messagesContainer = document.querySelector("#messages") || document.querySelector(".messages") || document.body;

// यूजर का नाम (अगर लॉगिन नहीं है तो रैंडम नाम देगा)
let myName = localStorage.getItem("chat_username");
if (!myName) {
  myName = "User_" + Math.floor(1000 + Math.random() * 9000);
  localStorage.setItem("chat_username", myName);
}

// Send Message Function
async function sendMessage(text) {
  if (!text.trim()) return;
  try {
    await addDoc(messagesRef, {
      name: myName,
      text: text,
      time: Date.now()
    });
  } catch (error) {
    console.error("Message sending failed:", error);
  }
}

// Form Submit Listener (यह पेज को रीलोड होने से रोकेगा)
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // पेज रीलोड रोकना सबसे ज़रूरी है
    if (input && input.value.trim() !== "") {
      const msgText = input.value;
      input.value = ""; // इनपुट बॉक्स खाली करें
      await sendMessage(msgText);
    }
  });
}

// मैसेज को स्क्रीन पर दिखाने का फंक्शन
function render(messages) {
  if (!messagesContainer) return;
  
  // अगर आपका पुराना render फंक्शन पहले से है तो वह काम करेगा, वरना यह बेसिक लिस्ट दिखाएगा
  const listEl = document.getElementById("chat-list") || document.getElementById("messages");
  if (listEl) {
    listEl.innerHTML = messages
      .map(
        (m) => `<div style="margin: 8px 0; padding: 8px; background: #222; color: #fff; border-radius: 6px;">
                  <strong style="color: #4ade80;">${m.name}:</strong> ${m.text}
                </div>`
      )
      .join("");
    listEl.scrollTop = listEl.scrollHeight;
  }
}

// Listen to all messages in real-time
const q = query(messagesRef, orderBy("time", "asc"));

onSnapshot(q, (snapshot) => {
  const messages = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }));
  render(messages);
});
