// ─────────────────────────────────────────────────────────────────────────────
// PUB NEWS CHALLENGE — Firebase Config
// ─────────────────────────────────────────────────────────────────────────────
// SETUP (takes ~5 minutes, free):
//
//  1. Go to https://console.firebase.google.com/
//  2. Click "Add project" → name it (e.g. "pub-news-challenge") → Continue
//  3. In the left sidebar, click "Firestore Database" → "Create database"
//     → choose "Start in production mode" → pick any region → Enable
//  4. In Firestore, click "Rules" tab and paste these rules, then Publish:
//
//       rules_version = '2';
//       service cloud.firestore {
//         match /databases/{database}/documents {
//           match /leaderboard/{initials} {
//             allow read: if true;
//             allow write: if request.resource.data.initials == initials
//                          && initials.matches('[A-Z]{1,3}');
//           }
//         }
//       }
//
//  5. In the left sidebar click "Project Settings" (gear icon)
//  6. Scroll to "Your apps" → click "</>" (Web) → register the app
//  7. Copy the firebaseConfig object values into the fields below
//  8. Save this file — the leaderboard is now live across all devices!
//
// ─────────────────────────────────────────────────────────────────────────────

var FIREBASE_CONFIG = {
  apiKey:            "",   // e.g. "AIzaSyABC123..."
  authDomain:        "",   // e.g. "my-project.firebaseapp.com"
  projectId:         "",   // e.g. "my-project-12345"
  storageBucket:     "",   // e.g. "my-project-12345.appspot.com"
  messagingSenderId: "",   // e.g. "123456789012"
  appId:             ""    // e.g. "1:123456789012:web:abc123..."
};
