DAILY LIGHT — Android-friendly PWA MVP

CONTENTS
- index.html: app screen
- styles.css: dreamy pastel design
- app.js: 30 original daily growth cards, categories, saved cards, sharing
- manifest.webmanifest: installable app settings
- sw.js: offline caching
- icons/: app icons

IMPORTANT
This is a Progressive Web App (PWA), not an APK. It can be added to an Android home screen from Chrome after it is hosted on an HTTPS website. Opening index.html directly from the ZIP will not enable installation or offline service-worker features.

EASIEST FREE TEST ROUTE
1. Create a GitHub account (if needed).
2. Create a new public repository named daily-light.
3. Upload all files and folders from this package (not the ZIP itself).
4. In repository Settings > Pages, enable deployment from the main branch and root folder.
5. Wait for GitHub Pages to publish the HTTPS site.
6. Open the published site on your Android phone in Chrome.
7. Chrome menu (three dots) > Install app or Add to Home screen.

You can also use another HTTPS static host. Keep all files in the same folder structure.

MVP LIMITS
- Includes 30 original starter cards, cycling through them.
- Favorites are stored on this device/browser only.
- No login, backend, AI API, analytics, or payment.
- Daily card rotates by calendar day; the 30-card set repeats.
- Notifications are not included yet; browser notification permission and platform behavior need separate implementation/testing.
- Before public release, test installation/offline behavior on several Android devices and prepare privacy/support information.
