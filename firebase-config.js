// الصق هنا الإعدادات من Firebase: Project settings > Your apps > Web
firebase.initializeApp({
  apiKey: "AIzaSyAcFhVg4KrJK3SlzfEWlmTCRKSw8YrUU98",
  authDomain: "evaluate-c30f6.firebaseapp.com",
  projectId: "evaluate-c30f6",
  appId: "1:215399036398:web:18432c68cb501f9fbe0aff"
});
const db = firebase.firestore();
const listRef = db.doc('config/doctors');
