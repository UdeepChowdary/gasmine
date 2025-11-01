# Quick Start Guide

## Current Status ✅
- ✅ Project structure complete
- ✅ All dependencies installed
- ✅ Error handling in place
- ✅ App should show login page even without Firebase

## What You Should See Now

1. **Run the dev server:**
   ```powershell
   npm run dev
   ```

2. **Open browser:** `http://localhost:5173`

3. **Expected Result:**
   - Login page with dark blue gradient background
   - Yellow warning banner at top: "⚠️ Firebase not configured"
   - Login/Register form visible

## If You See White Screen

1. **Open Browser Console (F12)**
   - Check the Console tab for red errors
   - Copy any error messages

2. **Common Issues:**

   **Issue: "Firebase: Error (auth/invalid-api-key)"**
   - **Solution:** This is expected without .env file
   - **Fix:** Create `.env` file (see below)

   **Issue: "Cannot read property of undefined"**
   - **Solution:** Check console for specific file
   - **Fix:** Share error message for help

   **Issue: Still white screen**
   - **Solution:** Check terminal output
   - **Fix:** Restart dev server

## To Make Authentication Work

### Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Name it (e.g., "PPE-Monitoring")
4. Complete setup

### Step 2: Enable Services
1. **Authentication:**
   - Go to Authentication → Get started
   - Enable "Email/Password"
   
2. **Firestore:**
   - Go to Firestore Database → Create database
   - Start in test mode
   - Choose location

### Step 3: Get Config
1. Go to Project Settings (gear icon)
2. Scroll to "Your apps"
3. Click Web icon (`</>`)
4. Copy the config values

### Step 4: Create .env File
Create `.env` in project root:

```env
VITE_FIREBASE_API_KEY=your-actual-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### Step 5: Restart Server
```powershell
# Stop current server (Ctrl+C)
# Then restart:
npm run dev
```

## Testing Without Firebase (Current State)

Even without Firebase, you should see:
- ✅ Login page UI
- ✅ Form fields
- ✅ Navigation structure
- ⚠️ Authentication won't work (will show errors when trying to login)

The app is designed to gracefully handle missing Firebase config!

## Need Help?

Share:
1. What you see on screen
2. Browser console errors (F12)
3. Terminal output from `npm run dev`

