# RAN IT Tech - React Website

A pixel-perfect React recreation of the RAN IT Tech landing page.

## Tech Stack
- React 18
- CSS3 (no extra UI libraries)
- Google Fonts (Rajdhani + Inter)

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Build for Production

```bash
npm run build
```

## Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://<your-username>.github.io/ran-it-tech",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Then run:
```bash
npm run deploy
```

## Project Structure

```
ran-it-tech/
├── public/
│   └── index.html
├── src/
│   ├── App.js        ← Main component
│   ├── App.css       ← All styles
│   ├── index.js      ← Entry point
│   └── index.css     ← Global reset
└── package.json
```
