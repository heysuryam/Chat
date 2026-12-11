const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");

initializeApp();

// Yeh region tumhare Firestore database ki location jaisa hona chahiye
// (Firebase Console -> Firestore -> Data tab mein location dikhti hai)
const REGION = "asia-south1";

exports.notifyNewMessage = onDocumentCreated(
  { document: "messages/{id}", region: REGION },
  async event => {
    const msg = event.data.data();
    if (!msg || !msg.text) return;

    const db = getFirestore();
    const snap = await db.collection("tokens").get();

    const tokens = [];
    snap.forEach(d => {
      if (d.data().name !== msg.name) tokens.push(d.id);
    });
    if (tokens.length === 0) return;

    const body = msg.text.length > 100 ? msg.text.slice(0, 100) + "..." : msg.text;

    const res = await getMessaging().sendEachForMulticast({
      tokens,
      data: { title: msg.name, body },
      webpush: { headers: { Urgency: "high", TTL: "3600" } }
    });

    const batch = db.batch();
    res.responses.forEach((r, i) => {
      if (!r.success) {
        const code = r.error && r.error.code;
        if (code === "messaging/registration-token-not-registered" ||
            code === "messaging/invalid-registration-token") {
          batch.delete(db.collection("tokens").doc(tokens[i]));
        }
      }
    });
    await batch.commit();
  }
);
