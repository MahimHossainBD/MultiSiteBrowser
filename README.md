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

## New pages and features
- install.html: version, size, date and download count come from GitHub automatically; QR code (desktop only); share button; screenshots.
- whatsnew.html: release notes from GitHub Releases (fallback list is `changelog` in assets/config.js).
- help.html: fixes for common install and usage problems.
- Screenshots: upload pictures to a `shots` folder and list them in `screenshots` in assets/config.js.
- qr-install.svg is the QR code for https://multisitebrowser.onrender.com/install.html (regenerate it if the address changes).
