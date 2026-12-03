MalayQuest V6.3 — Admin Insights & Notification Centre
Based on V6.2; original questions, account, Firebase project, UI, custom avatar, leaderboard, streak, achievements, Google login, dark mode and existing analytics retained. No generated audio added.

DEPLOYMENT
1. Keep a backup of the V6.2 files and your existing published rules. If you have custom rules, merge them rather than discarding unrelated permissions.
2. Publish firestore.rules in Firebase Console > Firestore > Rules for your existing MalayQuest project. The public maintenance setting and three private/admin collections need these rules. Leave users, admins, leaderboard and announcements intact. Do not manually create collections.
3. Upload index.html, style.css and script.js together to the same GitHub Pages repository. Commit and refresh after the deployment completes. Google sign-in remains configured as in V6.2.
4. Test regular user and admin sign-in, answer checking, report submission and resolution, publish/unpublish, maintenance on/off, and progress persistence with separate test accounts. Do not use a live learner's data for destructive tests.

FEATURES AND LIMITS
- Country analytics uses self-selected countries, including Not selected. Analytics cover the existing cap of 500 loaded profiles, not all Auth accounts.
- Popular lessons counts checked answers and distinct loaded learners. Question analytics counts total attempts and wrong answers (including repeats); top 25 with at least 3 attempts. Only answers checked by signed-in users in V6.3 and successfully saved count. No historical answer-level analytics reconstruction. Counts are client-reported, not audit-grade. Existing XP and scores are unchanged.
- Reports: signed-in learners may submit feedback or report a quiz question. Only admins can read reports and change status (open/resolved). Latest 100 in dashboard. No passwords or private details should be included. No anti-spam backend; monitor quotas.
- Announcement history: new publish/unpublish events recorded atomically with changes to the current announcement. Latest 50 events shown. Previous versions' announcements cannot be reconstructed. Public announcement content remains public.
- Maintenance: live setting blocks learning interactions in V6.3 and rules deny modifications to cloud learning fields while active, including existing users of older versions. Initial empty account creation and profile updates are allowed. A cached old app may still display learning content, and guest/fully offline local content cannot be remotely blocked. Pending unsaved progress can retry when maintenance ends; keep the page open. Avoid enabling maintenance while users are actively saving; communicate first. Admin can disable it without modifying rules.
- Notifications: current public announcement, maintenance, earned badges, streak reminder. In-app only; no push or email. Read state is stored per account on the current browser; cleared browser storage resets it. Historical announcements are admin-only.
- Free tier quotas apply. Extra reads/writes and report submissions use Firestore quota. Admin access continues to rely on admins/{UID}.enabled == true, not a client-side toggle.

Rollback: disable maintenance before reverting to V6.2. Restore V6.2 HTML/CSS/JS together. V6.3 rules can remain compatible with V6.2 when maintenance is off. Do not delete existing users or progress. New report/history data may be retained in the database.
