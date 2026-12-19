# Official Site (static)

Pages: index.html (home), install.html, developer.html, privacy.html, terms.html, contact.html, 404.html.
Shared files are in `assets/`. Logo files: logo.png (full logo) and favicon.png (the M mark).

## Edit your details
Open `assets/config.js`: developer name, role, bio, photo, social links (TikTok is already set),
app version and the APK download link.

## App download link (APK)
1. Upload your APK to the repository root, for example `MultiSiteBrowser.apk`.
2. In `assets/config.js` set `apkUrl: "MultiSiteBrowser.apk"`.
3. Commit. Render redeploys and the Install page button starts working.

## GitHub + Render (free static site)
Upload ALL files and the `assets` folder to the repository root.
Render: Static Site, Build Command empty, Publish Directory `.`
