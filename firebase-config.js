// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAMnGDeoJH0sAwpmDWLEQ_uy5XmZ5xgCUM",
    authDomain: "medisupplyapp-ebf4c.firebaseapp.com",
    projectId: "medisupplyapp-ebf4c",
    storageBucket: "medisupplyapp-ebf4c.firebasestorage.app",
    messagingSenderId: "426910388492",
    appId: "1:426910388492:web:77a88ad0a0d9e637ce7929"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Initialize services
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

// Enable offline persistence (optional)
db.enablePersistence()
  .catch((err) => {
      console.log("Firebase persistence error:", err.code);
  });

console.log("Firebase initialized for project:", firebaseConfig.projectId);