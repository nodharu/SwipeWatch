SWIPEWATCH APP  (version 2.0)
=============================

FILES
  index.html          the page (rarely changes)
  app.js              the app's logic   <- most updates are just this file
  catalog.js          the built-in anime list (updated titles/ordering)
  sw.js, manifest.webmanifest, icon-*.png   make it installable on a phone

A) TRY IT ON YOUR PC (no hosting)
  Unzip, double-click index.html (Chrome or Edge). Everything works,
  including the optional backup file and sync. It is not installable this way.

B) PHONE APP + ALWAYS-LATEST PC APP (free, ~10 minutes, one time)
  1. Make a free account on github.com.
  2. Click + (top right) > New repository. Name: swipewatch. Choose Public.
     (It only holds the app code, never your lists.) Create it.
  3. "uploading an existing file" link > drag ALL files from this folder in
     > Commit changes.
  4. Settings > Pages > Source: "Deploy from a branch", Branch: main, folder
     /(root) > Save. After 1-2 minutes your app is at
     https://YOUR-USERNAME.github.io/swipewatch/
  5. Open that link on your phone. Android Chrome: menu > Install app.
     iPhone Safari: Share > Add to Home Screen. Use the same link on your PC.

C) SYNC YOUR LISTS BETWEEN DEVICES
  1. github.com > Settings > Developer settings > Personal access tokens >
     Tokens (classic) > Generate new token (classic). Tick ONLY "gist". Copy it.
  2. In the app: tab "Data" > paste the token > Connect & sync.
     Do the same, with the SAME token, on every device.
  Your lists live in a private ("secret") gist on your GitHub account:
  unlisted, but anyone who had its long URL could read it. The token is kept
  only on the device where you paste it.

D) UPDATING WITHOUT REPLACING EVERYTHING
  When a new version of just app.js (or catalog.js) is sent to you:
  GitHub repo > Add file > Upload files > drop ONLY that file > Commit.
  Then close and reopen the app (twice if it still shows the old version).
  The Data tab shows the app and catalogue version numbers.
  On a PC-only setup, just replace that one file in the folder.
  Your lists are never touched by updates.

E) MOVIES & TV POSTERS
  Add a free TMDB API key in the Data tab (themoviedb.org > Settings > API).
  It syncs to your other devices with your lists.

F) SHARING WITH FRIENDS (version 2.5)
  Two entry points come from the same files you upload:
    index.html    YOUR app (has the Sync section)
    friends.html  the FRIENDS app (no sync section)
  Data tab > "Share link" sends friends.html's address. Each friend gets their
  own empty lists, stored only on their own phone. Nobody can see anyone
  else's lists. On Android: menu > Install app. iPhone: Share > Add to Home Screen.
  Friends add their OWN free TMDB key (section E) for movie/TV posters.
  Never give anyone your GitHub token or your TMDB key.
  Updates (section D) reach friends automatically; remember to upload
  app.js, catalog.js AND the two new files friends.html + friends.webmanifest
  (plus sw.js) the first time.

G) ONE TMDB KEY FOR EVERYONE (version 2.6)
  config.js already contains the owner's TMDB key, so every copy of the app
  (yours and your friends') loads movies and TV with it and no key box appears.
  Just upload ALL files from this folder to the GitHub repo (Add file >
  Upload files > drop everything > Commit). Do not edit anything.
  The key is readable by anyone who opens config.js on the public repo; if it
  is ever abused, regenerate it on themoviedb.org and replace it in config.js.
