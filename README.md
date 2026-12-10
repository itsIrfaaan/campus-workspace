# Campus Workspace
A private notes workspace for students with a verified `ac.bd` email (React, Vite, React Router, shadcn/ui-style components, Firebase).

## Features
Landing page, registration with email verification, sign-in/out, protected dashboard and notes, note create/read/update/delete, responsive navigation, not-found page.

## Installation
Needs Node.js 20.19+ or 22.12+.

    npm install
    cp .env.example .env    # then fill in your values
    npm run dev

## Environment variables
Copy the six values from Firebase Console > Project settings > Your apps > Web app into `.env`. Never commit `.env`.

## Firebase configuration
1. Create a project and add a Web app.
2. Authentication > Sign-in method: enable Email/Password.
3. Create a Firestore database in production mode.
4. The app uses one collection, `notes`: title, content, userId, createdAt.

## Firestore rules
Paste `firestore.rules` into Firestore > Rules and Publish. They require sign-in, a verified `ac.bd` email and document ownership.

## Deployment (Vercel)
1. Push to GitHub and import the repository in Vercel.
2. Add the six `VITE_FIREBASE_*` variables, then deploy (`vercel.json` handles SPA routes).
3. In Firebase Authentication > Settings > Authorized domains, add your Vercel domain.

For MP5, deploy and check every route; signing in needs the Firebase variables.
