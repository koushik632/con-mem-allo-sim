# Deployment Guide

This is a Vite + React project.

## Local verification

```bash
npm install
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Deploy to Netlify

1. Push this project to GitHub.
2. Add the repository in Netlify.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Deploy.

## Static hosting

The `dist/` directory produced by `npm run build` contains the deployable frontend.
