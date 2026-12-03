MALAYQUEST V6 — CLOUD ACCOUNT & PROGRESS
=======================================
Firebase project: malayquest-f88e8
Your Firebase web configuration is already in script.js.
No npm, server, Firebase Hosting or Analytics is required. The Firebase web SDK
is loaded from Google's CDN. Use an internet connection and HTTP(S), not file://.

SETUP (ONE TIME)
1. Firebase Console > MalayQuest project > Authentication > Get started.
   Sign-in method > Email/Password > Enable > Save.
2. Firestore Database > Create database > Standard edition > Production mode.
   If it already exists, do not create another one.
3. Firestore Database > Rules: replace the rules with the contents of
   firestore.rules and Publish. If the project serves other apps, merge the
   users rule carefully instead of replacing their rules.
4. Authentication > Settings > Authorized domains: add your GitHub Pages host
   (e.g. syae1107.github.io); for Live Server add localhost or 127.0.0.1.
5. Extract the ZIP. Replace index.html, style.css and script.js in the existing
   GitHub Pages repository (the directory containing the old index.html).
   No audio folder is needed. Commit changes and refresh the deployed page.
   For local testing use VS Code Live Server.

VERIFY
- Sign up using a new account and complete several questions.
- Wait for the header to say 'Saved to cloud'.
- In Firebase Console > Authentication > Users, check that your account exists.
- Firestore Database > Data > users > [your authentication UID] should contain
  a lessons map with scores and saved quiz drafts.
- Log out, then log in on a second device/private window with the same email
  and password. Confirm the same XP and resume position in Practice.
- The old V5 local account credentials do not automatically migrate. Create a
  Firebase account. You can import current guest progress at registration.

NOTES
Cloud saves require internet. The app reports pending and failed writes; use
Account > Retry cloud save if needed. Do not close the page or switch devices
until it says Saved to cloud. Logging out waits for pending writes.
The current version loads cloud progress when signing in/reloading. Avoid
working on the same lesson simultaneously on multiple devices; the latest
save to that lesson wins. Guest mode stays local. Mic uses browser speech
recognition with ms-MY where supported; no synthetic voice playback or MP3s.
Firestore rules restrict users to their own document. XP is a client-side
learning score, not a tamper-proof exam or leaderboard result.
Firebase quotas apply. No real Firebase account was created during development.
JavaScript syntax and simulated browser account/quiz/save/reset tests passed.
Live Firebase authentication, database rules, network and mic require testing
in your own Firebase project and browser.
