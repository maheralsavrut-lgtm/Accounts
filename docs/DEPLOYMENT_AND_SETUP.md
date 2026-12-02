# BLACK BOX Accounts — Setup, Provider Configuration & Deployment Guide

Official Domain: `https://accounts.bbtech.cloud`

## 1. Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Verify `.env.example` and `firebase-applet-config.json` are present. Never commit private provider secrets or service account JSON files.
3. Run the development server on port `3000`:
   ```bash
   npm run dev
   ```
4. Run TypeScript checks, Firestore rules ESLint audit, and tests:
   ```bash
   npm run lint
   npx eslint firestore.rules
   npm test
   ```
5. Build for production:
   ```bash
   npm run build
   npm start
   ```

## 2. Firebase Project & Required Manual Provider Setup
The dedicated Firebase project (`even-map-607pf`) has been provisioned with Cloud Firestore and `firestore.rules` deployed.

Before Google, Facebook, GitHub, and Email/Password sign-in work end-to-end in production, complete these manual steps in the **Firebase Console** (`https://console.firebase.google.com/project/even-map-607pf`):

### A. Enable Sign-In Providers (Authentication -> Sign-in method)
1. **Email/Password:** Enable **Email/Password** (leave Passwordless disabled unless explicitly desired).
2. **Google:** Verify **Google** is enabled and a support email is selected.
3. **Facebook:**
   - Create an app at Meta for Developers (`https://developers.facebook.com/`), add **Facebook Login**, and copy the **App ID** and **App Secret**.
   - In Meta's Valid OAuth Redirect URIs, add:
     - `https://even-map-607pf.firebaseapp.com/__/auth/handler`
     - `https://accounts.bbtech.cloud/__/auth/handler`
   - Paste the **App ID** and **App Secret** into Firebase Console -> Facebook provider.
4. **GitHub:**
   - Create a GitHub OAuth App under **Settings -> Developer settings -> OAuth Apps**.
   - Set **Homepage URL** to `https://accounts.bbtech.cloud`.
   - Set **Authorization callback URL** to `https://even-map-607pf.firebaseapp.com/__/auth/handler`.
   - Paste the **Client ID** and **Client Secret** into Firebase Console -> GitHub provider.

### B. Authorized Domains (Authentication -> Settings -> Authorized domains)
Ensure all active domains are listed:
- `localhost`
- Your AI Studio preview domain
- `accounts.bbtech.cloud`

## 3. Production Deployment for `accounts.bbtech.cloud`
1. Build the frontend bundle: `npm run build` (outputs to `dist/`).
2. Deploy `server.ts` + `dist/` to Cloud Run (or deploy `dist/` to Firebase Hosting with a `"rewrites": [{ "source": "**", "destination": "/index.html" }]` rule so direct URL navigation and refresh on `/{username}`, `/privacy-policy`, and `/settings/*` always resolve).
3. Configure DNS for `accounts.bbtech.cloud` (CNAME / A records provided by Cloud Run or Firebase Hosting) and verify TLS/SSL certificate issuance.
4. Confirm `accounts.bbtech.cloud` is present in Firebase Authorized Domains and all OAuth provider callback lists before announcing availability.
