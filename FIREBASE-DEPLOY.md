# Firebase Hosting Deployment Guide

## Prerequisites

1. **Install Firebase CLI** (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**:
   ```bash
   firebase login
   ```

3. **Initialize Firebase** (if not already done):
   ```bash
   firebase init hosting
   ```
   - Select your Firebase project
   - Public directory: `dist/public`
   - Single-page app: Yes
   - Set up automatic builds: No (we'll build manually)

## Update Firebase Project ID

Edit `.firebaserc` and replace `your-firebase-project-id` with your actual Firebase project ID:

```json
{
  "projects": {
    "default": "your-actual-firebase-project-id"
  }
}
```

## Build for Firebase

Build the project for Firebase Hosting:

```bash
npm run build:firebase
```

This will:
- Build the React client
- Copy assets folder to `dist/public/assets`
- Copy resume.pdf to `dist/public/resume.pdf`
- Prepare everything for static hosting

## Deploy to Firebase

Deploy to Firebase Hosting:

```bash
firebase deploy --only hosting
```

Or use the npm script:

```bash
npm run deploy
```

## What Changed for Firebase

1. **Hooks Updated**: All data hooks now load directly from static JSON files in `/assets/data/` instead of API endpoints
2. **Contact Form**: Currently logs to console. You can integrate with:
   - Formspree (https://formspree.io/)
   - EmailJS (https://www.emailjs.com/)
   - Firebase Functions
   - Any other form service

## Post-Deployment

After deployment, your site will be available at:
- `https://your-project-id.web.app`
- `https://your-project-id.firebaseapp.com`

## Optional: Custom Domain

To use a custom domain:
1. Go to Firebase Console → Hosting
2. Add custom domain
3. Follow the DNS configuration steps

## Contact Form Integration

To make the contact form work, choose one:

### Option 1: Formspree (Easiest)
1. Sign up at https://formspree.io/
2. Get your form endpoint
3. Update `client/src/hooks/use-contact.ts` to POST to Formspree endpoint

### Option 2: EmailJS
1. Sign up at https://www.emailjs.com/
2. Configure email service
3. Update `client/src/hooks/use-contact.ts` to use EmailJS SDK

### Option 3: Firebase Functions
1. Create a Firebase Function to handle form submissions
2. Update `client/src/hooks/use-contact.ts` to POST to function URL






