<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
  const analytics = getAnalytics(app);
</script>
