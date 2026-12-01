# Our Little Love Story 💗

A responsive, three-page romantic surprise website built with HTML, CSS and vanilla JavaScript. The supplied collage is included in `assets/` and used for the avatar scenes.

## Run locally
1. Download and unzip `our-little-love-story.zip`.
2. Open the `love-story-website` folder.
3. Double-click `index.html` to open it in a browser.

For a local development server (optional), open a terminal in the folder and run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Publish free with GitHub Pages
1. Sign in to GitHub and create a new **public** repository (for example, `our-little-love-story`).
2. Upload all files and folders from this project. Keep `index.html` at the repository root and keep the `assets` folder beside it.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish. Your site URL will appear in the Pages section.

## Personalize
- The visible wording is in `index.html`.
- Colors, typography and layout are in `style.css`.
- Button logic and animations are in `script.js`.
- Replace the files in `assets/` if you later want to use different avatar crops. Keep the same filenames, or update the matching image paths in `index.html`.

## Notes
- Google Fonts are loaded online; the site falls back to system fonts if unavailable.
- The animations respect the device's reduced-motion preference.
- The site is static and does not collect or send visitor data.
