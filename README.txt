MALAYQUEST V6.2 — STREAK, BADGES & COMMUNITY UPDATE
====================================================
Base: V6.1.6.1 Custom Avatar Edition (not the cancelled Back Navigation build).
Only five requested features were added. The original 225 questions, learning
layout, Firebase project, avatar, profile, leaderboard and analytics remain.

DEPLOYMENT (required)
1. Firebase Console > Authentication > Sign-in method > Google > Enable.
   Select a project support email and Save. Keep Email/Password enabled.
2. Authentication > Settings > Authorized domains: confirm your GitHub Pages
   host syae1107.github.io. Add your own custom host only if used.
3. Firestore Database > Rules: publish the entire supplied firestore.rules.
   If other apps share your project, merge the announcement match into your
   existing rules instead of overwriting unrelated rules. Keep users/admins/
   leaderboard collections and data intact. No new project is required.
4. Upload index.html, style.css and script.js to the existing GitHub repo;
   commit and refresh after deployment. The HTML has updated cache versions.

DAILY STREAK / BADGES
- Checking at least one answer counts as a learning day in Malaysia time.
- Existing recorded activityDays are reused; no dates are invented. Current
  streak remains until the end of the next day. Best streak uses all recorded
  activity. Guest dates remain local; explicit guest import also imports dates.
- Nine badges are derived from recorded streaks and existing best scores.
  Badges do not grant additional XP. Reset progress clears score-based badges
  but not the previously recorded activity history or streak-based badges.
- Activity and scores are client-written practice data, not anti-cheat records.

GOOGLE SIGN-IN
- New users: Continue with Google. Existing users should first log in using
  their existing email/password, then Account > Link Google account, and
  choose the intended Google account. Linking preserves the existing UID.
- If a Google credential already belongs to another UID, no account merge or
  progress transfer is attempted. Keep one account per email enabled. If a
  user chooses a different Google account without linking, Firebase may create
  a separate profile. Google popup support is required; allow popups or try
  a regular browser rather than an embedded webview.
- Google sign-in is not an email-verification requirement for password users.

DARK MODE
- Moon/sun toggle in the header. Preference is saved on this browser only.
  Light mode is default. No changes to the original light palette.

ADMIN ANNOUNCEMENT
- Admin Dashboard > Admin announcement > Title and Message > Publish.
  One public message is shown across the site (including guests). Unpublish
  deletes only announcements/current. Never include personal or secret info.
- Rules allow public get of that single document, no list, and restrict writes
  and deletion to existing enabled admins. Other collections' rules unchanged.
- No paid notification service, email broadcast or push notifications added.
  Normal Firebase quotas apply. The site listens for announcement changes.

TESTING
- JS syntax and 225 generated questions verified. Chromium with simulated
  local storage and Firebase tested theme persistence, streak/badge display,
  Google sign-in/link flows, existing UID and 220 XP, announcement publish/
  unpublish, text escaping and mobile progress page width. Live Firebase,
  actual Google OAuth and deployed Firestore rule enforcement not tested.
- Test using admin and regular accounts after deployment; a regular account
  must not be able to write announcements or list private profiles. Check
  that the same UID and XP appear after linking and logging in with Google.

OLDER VERSION NOTES (historical; V6.2 deployment instructions take precedence)

MALAYQUEST V6.1.6.1 — CUSTOM PHOTO AVATARS
===========================================
Based on Profile & Leaderboard V6.1.6. Publish the supplied updated
firestore.rules BEFORE uploading the three web files to GitHub.
Account > My profile > Upload photo from device > choose a JPG, PNG or WebP
(up to 10 MB) > Save profile. The browser center-crops and re-encodes a small
JPEG (up to 128 x 128, max 20,000 ASCII characters including data URL prefix).
No original photo, EXIF metadata, Cloud Storage or external image hosting.
The avatar is stored in users/{uid}.customAvatar and shown in the header and
account. If opted in, the avatar is copied to leaderboard/{uid}.customAvatar.
Other authenticated learners can see it there; authorized admins can read the
private user document. Uncheck Join the leaderboard and save to remove the
shared entry. Pick a preset avatar and save to clear the stored custom photo.
Old avatars remain compatible. Refresh all devices after deployment. HEIC
images must be converted to JPEG before upload. Firestore free quotas still
apply; larger user bases may benefit from dedicated image storage and index
exemptions for customAvatar fields. Rules check format and size, not image
content; no content moderation is provided. Only share images you can publish.
Live Firebase rule deployment and actual mobile photo-picker tests are not
performed here. Test on your own phone after publishing the rules.

MALAYQUEST V6.1.6 — PROFILE & LEADERBOARD EDITION
================================================
Based on V6.1.5, NOT the cancelled Home/Learn layout update.
1. Firebase Console > Firestore Database > Rules: paste the contents of the
   supplied firestore.rules and Publish. If other apps share this project,
   merge the new leaderboard rules with your existing rules instead.
2. Upload index.html, style.css and script.js to GitHub and commit. Refresh
   after deployment. Existing users, admin roles and progress stay in place.
3. Log in > Account: choose country/region (optional) and one of 12 avatars,
   edit username and optionally join the leaderboard. Save profile.
4. Leaderboard shows top 100 opted-in signed-in learners, ordered by existing
   XP (best scores, max 2250). Guests cannot read the collection. Users can
   leave the leaderboard by unchecking Join and saving. The collection is
   created automatically when someone joins; do not create it manually.
5. Profile and leaderboard updates are transactional. XP projection refreshes
   after completed quizzes/resets, on login and when opening the leaderboard.
   If a leaderboard refresh fails, core progress remains saved; refresh again.
   No new paid backend, Cloud Storage, audio or Google sign-in is needed.
6. Test two accounts, profile persistence, opt-in/out, XP update and regular
   user access. Only authorized admins can list private user documents. The
   leaderboard contains displayName, country, avatar and XP only; document
   IDs are Firebase UIDs visible to authenticated learners. Avoid using a
   personal email as a public display name. Previously viewed data cannot be
   recalled. The score is learner-controlled, not tamper-proof: existing
   owner-write rules allow learners to modify their own private scores.
   Normal read/write quotas apply; leaderboard queries are capped at 100.
   No real Firebase rules deployment or live account test was performed.

MALAYQUEST V6.1.5 — ADMIN ANALYTICS EDITION
============================================
Upload index.html, style.css, script.js to the existing GitHub repository.
No changes to Firebase configuration or published V6.1.4 rules are needed.
Do not delete existing users, admins or learning progress.

New fields in users/{uid}: email, registeredAt and lastLoginAt (ISO dates
mirrored from the signed-in user's Firebase Auth metadata), activityDays
(map of MYT dates on which a question was checked and successfully saved).
Metadata sync merges only account fields, preserving scores and drafts.
Existing users should log out and log in again to backfill metadata. Missing
values show Not synced. Dates are shown in Malaysia time (UTC+8). The email
and dates are client-written mirrors, not trusted audit logs. Admins can
verify authoritative records in Firebase Console Authentication.

Dashboard: counts all cloud profiles via aggregate count; charts, search,
statistics and export cover up to the first 500 profiles by UID (explicitly
labelled when truncated). Refresh reads up to 501 documents plus count.
Search across the loaded profiles and paginate 50 rows. Registration chart
uses known original signup dates. Daily active chart counts users who checked
at least one question on each MYT day and saved to cloud, from V6.1.5 onward.
No previous activity is invented; device clock can affect dates. The learning
level chart counts users mastering all 3 lessons per level.
Export CSV includes selected field groups and all matching loaded profiles,
not just the visible page. Formula-like cells are escaped. Keep exports
private. Passwords, tokens, and quiz answers are not exported. The learner
account page discloses administrator visibility. Existing admin role and
rules are unchanged; user documents remain private to owner and admins.

Previous version notes follow for reference (older admin table descriptions
are superseded by the above).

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
