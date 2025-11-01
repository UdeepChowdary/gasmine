# Firebase Setup Guide

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard:
   - Enter project name (e.g., "PPE-Monitoring")
   - Enable/disable Google Analytics (optional)
   - Click "Create project"

## Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication** → **Get started**
2. Click on **Sign-in method** tab
3. Enable **Email/Password** provider:
   - Click on "Email/Password"
   - Toggle "Enable"
   - Click "Save"

## Step 3: Create Firestore Database

1. Go to **Firestore Database** → **Create database**
2. Choose **Start in test mode** (for development)
   - Or choose Production mode with security rules
3. Select a location closest to your users
4. Click "Enable"

### Firestore Security Rules (for test mode, update later):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write for authenticated users (temporary - update for production)
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Step 4: Get Firebase Configuration

1. Go to **Project Settings** (gear icon) → **General**
2. Scroll down to "Your apps"
3. Click the **Web icon** (`</>`) to add a web app
4. Register app with a nickname (e.g., "PPE Monitoring Web")
5. Copy the `firebaseConfig` object

## Step 5: Create .env File

1. Create a file named `.env` in the project root
2. Copy your Firebase config values:

```env
VITE_FIREBASE_API_KEY=your-api-key-here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

## Step 6: Firestore Collections Structure

The app will automatically create these collections when you use them, but here's the expected structure:

### Collections needed:
- `users` - User accounts and profiles
- `ppeCompliance` - PPE compliance records
- `vitalSigns` - Worker vital signs data
- `alerts` - System alerts and notifications
- `safetyScores` - Worker safety scores
- `workers` - Worker profiles and status
- `emergencyAlerts` - Emergency situation alerts
- `incidentReports` - Incident reporting
- `entryExitLogs` - Entry/exit logging
- `messages` - Communication messages

### Indexes needed (Firestore will prompt you to create these):

1. For `ppeCompliance`:
   - Collection: `ppeCompliance`
   - Fields: `workerId` (Ascending), `timestamp` (Descending)

2. For `vitalSigns`:
   - Collection: `vitalSigns`
   - Fields: `workerId` (Ascending), `timestamp` (Descending)

3. For `alerts`:
   - Collection: `alerts`
   - Fields: `workerId` (Ascending), `timestamp` (Descending)

## Step 7: Test the Setup

1. Restart your dev server: `npm run dev`
2. Go to `http://localhost:5173`
3. Try registering a new account
4. Check Firebase Console → Authentication to see the new user
5. Check Firestore Database to see collections being created

## Troubleshooting

### "Firebase: Error (auth/invalid-api-key)"
- Double-check your `.env` file values
- Make sure variable names start with `VITE_`
- Restart the dev server after creating `.env`

### "Missing or insufficient permissions"
- Check Firestore security rules
- For development, use test mode rules (shown above)
- For production, implement proper role-based rules

### Collections not appearing
- Collections are created automatically when you write data
- Make sure you're logged in
- Check browser console for errors

