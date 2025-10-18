React Tic-Tac-Toe 3x3

Simple Tic-Tac-Toe (Caro) 3x3 implemented with React (CDN) for a minimal demo.

Features implemented (requirements mapping):
- For the current move only, show “You are at move #…” instead of a button: Done
- Board uses two loops to render squares: Done
- Toggle button to sort moves ascending/descending: Done
- Highlight winning three squares; show "Draw" when no winner: Done
- Display move location as (row, col) in move history: Done
- Upload to public host: Instructions below (cannot upload from this environment): guidance provided

How to run locally
1. Open `index.html` in a browser. No build step required because React is loaded from CDN.

Deploying to a public host
- GitHub Pages: create a repo, push these files, enable GitHub Pages from main branch.
- Netlify/Vercel: drag-and-drop the project folder or connect the repo and deploy.

Notes
- This demo uses React 17 via CDN + Babel for JSX. For production, convert to a proper build with Create React App / Vite.
