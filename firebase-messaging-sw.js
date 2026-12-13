importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCgvdwkLqbQfVEgHcR-aDOSUzVW-ySvcZc",
  authDomain: "chat-47sk.firebaseapp.com",
  projectId: "chat-47sk",
  storageBucket: "chat-47sk.firebasestorage.app",
  messagingSenderId: "205749388035",
  appId: "1:205749388035:web:c2fbd96307e31d76661f36"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const d = payload.data || {};
  self.registration.showNotification(d.title || "New message", {
    body: d.body || "",
    tag: "chat-msg",
    renotify: true
  });
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
      for (const c of list) {
        if ("focus" in c) return c.focus();
      }
      return clients.openWindow("./worldchat.html");
    })
  );
});
