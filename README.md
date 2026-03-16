# MTC Word Bingo

A complete production-ready React web application for a mobile-first bingo game. 
No backend required, entirely client-side using `localStorage`.

## Features
- Ask for Student/Staff ID (SID) on launch.
- Generates a unique, randomized 4x4 interactive board.
- Tiles turn blue when selected (cannot be unmarked).
- Persistent state using `localStorage`.
- Final point-based scoring upon submission.

## Tech Stack
- Vite
- React
- Vanilla CSS

## Development
To run locally:
```bash
npm install
npm run dev
```

## Deployment
This app is ready to be deployed to Vercel out of the box.

1. Push this repository to GitHub.
2. Log in to Vercel and click "Add New... -> Project".
3. Import your GitHub repository.
4. Framework Preset will auto-detect as **Vite**.
5. Leave Build Command and Output Directory as defaults (`npm run build`, `dist`).
6. Click **Deploy**.
