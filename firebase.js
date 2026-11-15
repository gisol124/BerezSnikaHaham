// ============================================================
//  Firebase settings - ONE place for the whole website
//
//  Paste your settings in the object below:
//  Firebase console -> ⚙️ Project settings -> "Your apps" -> Web app -> Config
//  (this key is meant to be public, it is safe to keep on GitHub)
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyDxJcY6s-0bK023BImwQR3TVCazREP0y-k",
  authDomain: "berezsnikahaham.firebaseapp.com",
  databaseURL: "https://berezsnikahaham-default-rtdb.firebaseio.com/",
  projectId: "berezsnikahaham",
  storageBucket: "berezsnikahaham.firebasestorage.app",
  messagingSenderId: "155543711641",
  appId: "1:155543711641:web:355a785329dd3aa89ead08"
};

// Start Firebase
firebase.initializeApp(firebaseConfig);

// Shortcut for the accounts system (login / sign up / logout)
const auth = firebase.auth();

// Turns Firebase error codes into short messages the user can understand
function friendlyError(error) {
    const messages = {
        "auth/invalid-credential": "Wrong email or password.",
        "auth/user-not-found": "Wrong email or password.",
        "auth/wrong-password": "Wrong email or password.",
        "auth/email-already-in-use": "This email already has an account.",
        "auth/weak-password": "The password must have at least 6 characters.",
        "auth/invalid-email": "This email is not valid.",
        "auth/too-many-requests": "Too many tries. Please wait a few minutes.",
        "auth/network-request-failed": "No internet connection.",
        "auth/invalid-api-key": "Firebase settings are missing. Paste them into firebase.js."
    };
    return messages[error.code] || error.message;
}
