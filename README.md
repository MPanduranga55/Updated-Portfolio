# M. Panduranga Portfolio

A static, dependency-free portfolio site. No build step.

## Run
Open `index.html` in a browser, or in VS Code right-click it and choose "Open with Live Server".
To serve the folder instead: `python3 -m http.server 8000`

## Files
- `index.html`  page structure
- `styles.css`  design tokens (`:root`) and all styles
- `script.js`   loader, F1 car, scroll stages, skills carousel

## Edit your content
Everything personal is in the `CONFIG` object at the top of `script.js`:
name, bio, education, skills (each with a car style and emblem) and projects.
Add `email`, `github` (your profile URL) and `links` there to show the email copy button and social links. Each project also has a `repo` field for its own GitHub link.

## Deploy
Drag the folder onto app.netlify.com/drop, or push it to GitHub and enable Pages (Settings > Pages).

Fonts (Archivo, Big Shoulders Display, IBM Plex Mono) load from Google Fonts and fall back to system fonts offline.

## Car photos

The cars come from the `assets/` folder: `f1-side.webp` is the hero and driving car, and `f1-ferrari.webp`, `f1-aston.webp`, `f1-renault.webp`, `f1-audi.webp` are the skill cars. To swap a photo, replace the file (same name) or change `img` in the `skills` list of `CONFIG` in `script.js`. Keep the `assets` folder next to `index.html` when you deploy. Photos need to be served over http (VS Code Live Server or any host), as the drawn cars show instead if the files cannot load.
