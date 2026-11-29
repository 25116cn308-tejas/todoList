# Glass To-Do List

A responsive to-do list built with semantic HTML, CSS, and vanilla JavaScript. Tasks are saved in the browser's Local Storage, so they persist across page reloads on the same browser and device.

## Features

- Add tasks using the form or Enter.
- Mark tasks complete and delete them.
- Save tasks in Local Storage.
- Animated task additions and deletions.
- Responsive glassmorphism design with an empty state.
- No frameworks, external fonts, icons, or other dependencies.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.

The app is static and does not require a build step or package installation. For a more consistent local development setup, serve the folder with any static file server.

## Publish with GitHub Pages

1. Create a GitHub repository and add `index.html`, `styles.css`, `app.js`, and this `README.md`.
2. Push the files to the repository's default branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the default branch and the repository root (`/`) as the source, then save.
6. Open the published URL shown in the Pages settings after deployment finishes.

## Project files

- `index.html` — semantic page structure.
- `styles.css` — responsive glassmorphism styles and animations.
- `app.js` — task interactions and Local Storage persistence.
