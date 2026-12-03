V6.1.4 — USERNAME SYNC FIX
- If a learner has no saved display name, Account opens after login.
- Enter Username (display name) and click Save username. This merges only
  displayName into the existing users/{uid} document, retaining scores/drafts.
- Existing Firestore names are preserved; Authentication names backfill only
  missing values. Authentication profile updates are best effort.
- Refresh Admin Dashboard after the learner has saved their name.
- No changes to Firebase configuration or rules; upload the three web files.

V6.1.4 UPDATE — USERNAMES IN LEARNING PROFILES
================================================
Upload index.html, style.css and script.js, replacing V6.1.2 files.
No Firestore rules, admin role or Firebase configuration changes are needed.
A Username column now shows the registered Firebase Auth display name (not a
unique login ID). The signed-in user's name is merged into users/{uid} on
sign-in or reload when missing or changed, without modifying lessons or the
last learning timestamp. Existing accounts must sign in/reload at least once
on V6.1.4, then refresh the admin dashboard. Accounts without an Auth display
name show Not synced. Search matches username and UID on the current page.
Names are self-chosen, not verified identities. No emails or passwords added.

MALAYQUEST V6.1.4 — ADMIN USERNAME UPDATE
===================================
Upgrade from V6.1.1: fixed login errors when cached HTML lacks the Admin
button. The Admin button is safely created after successful role verification.
Asset version tags have been updated. Existing Firestore rules are unchanged.
Existing Firebase configuration, accounts, password toggle, progress and
225 questions are preserved. No audio files or AI voice were added.

ADMIN SETUP (ONE TIME)
1. Log in or register normally on MalayQuest using your own admin email.
2. Firebase Console > Authentication > Users: copy YOUR account's User UID.
   Do not use your email address or another learner's UID.
3. Firestore Database > Rules: replace the previous MalayQuest rules with the
   contents of firestore.rules in this ZIP. Click Publish. If you have other
   apps in this project, merge carefully rather than replacing their rules.
4. Firestore Database > Data > Start collection (at database ROOT, not inside
   users). Collection ID: admins. Document ID: paste your exact User UID.
   Add field: enabled | type: boolean | value: true. Click Save.
   Only a project owner/editor with console permission can grant this role.
   Client-side writes to admins are denied, even for an admin user.
5. Upload index.html, style.css, script.js to the existing GitHub Pages folder.
   Commit changes. After deployment, refresh (Ctrl+F5) and log in again.
   The Admin menu appears only after your role is verified by the server.
   To revoke access, set enabled to false or delete the admins/UID document.
   Previously viewed data cannot be unviewed; new reads are denied immediately
   by Firestore rules. Reload/logout to clear the dashboard display.
6. Test: sign in with a normal learner in another browser/private window.
   No Admin menu should appear; Firestore Rules must deny collection listing.

DASHBOARD SCOPE
- Total cloud profiles (Firestore users document count, not Auth account count).
- 50 profiles per page, XP, mastered lessons, progress by level, unfinished quiz
  counts and last saved timestamp in Malaysia time; search the current page.
- Page-level summaries are labeled, including saves in the previous 7 days,
  average XP and course completions. Refresh for current data.
- Admin access to other learner documents is read-only; their existing rights
  to their own progress remain unchanged. No passwords or answer text displayed.
- Account email listing/deletion and disabling require Firebase Console (linked
  from the dashboard). No client-side Admin SDK or service-account keys used.
- Each refresh/page can read up to 51 progress docs plus count and role checks.
  No live polling. XP remains a learner-controlled practice score.
- The console role document is created manually. Uploading firestore.rules to
  GitHub alone does not publish security rules. Do NOT open the database to all.

ORIGINAL CLOUD ACCOUNT & PROGRESS SETUP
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
Firestore rules restrict ordinary users to their own document; admins can read learning profiles. XP is a client-side
learning score, not a tamper-proof exam or leaderboard result.
Firebase quotas apply. No real Firebase account was created during development.
JavaScript syntax and simulated browser account/quiz/save/reset tests passed.
Live Firebase authentication, database rules, network and mic require testing
in your own Firebase project and browser.
