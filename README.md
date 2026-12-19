# Official Site (static)

Files: index.html (whole site), 404.html, robots.txt.
Add your logo as `logo.png` and `favicon.png` next to index.html.

## GitHub + Render (free static site)
1. Create a new GitHub repository and upload these files to the repository root.
2. On render.com: New > Static Site > connect the repository.
3. Build Command: leave empty. Publish Directory: `.` (a single dot).
4. Create the site. Render gives you a link like https://your-name.onrender.com.
5. Put that link in the Android app: `SiteConfig.java` > `LIVE_URL`, and raise `VERSION` by 1.

## Customise
Open index.html and edit the CONFIG block at the top of the script:
brand name, tagline, logo file, app download link, contacts and default shortcuts.

## Logo files
logo.png = full logo (transparent background). favicon.png = the M mark. Replace them any time with the same names.
