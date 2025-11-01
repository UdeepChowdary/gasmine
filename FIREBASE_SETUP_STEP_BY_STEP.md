# Firebase Setup - Step by Step

## Step 1: Create Firebase Project

1. **Go to Firebase Console:**
   - Open your browser
   - Go to: https://console.firebase.google.com/
   - Sign in with your Google account

2. **Create New Project:**
   - Click **"Add project"** or **"Create a project"**
   - Enter project name: `ppe-monitoring-system` (or any name you like)
   - Click **"Continue"**

3. **Google Analytics (Optional):**
   - You can enable or disable Google Analytics
   - For this project, you can disable it (toggle it off)
   - Click **"Create project"**

4. **Wait for setup:**
   - Firebase will set up your project (takes ~30 seconds)
   - Click **"Continue"** when ready

---

## Step 2: Enable Authentication

1. **Open Authentication:**
   - In the left sidebar, click **"Authentication"**
   - Click **"Get started"**

2. **Enable Email/Password:**
   - Go to **"Sign-in method"** tab
   - Click on **"Email/Password"**
   - Toggle **"Enable"** to ON
   - Click **"Save"**

✅ Authentication is now enabled!

---

## Step 3: Create Firestore Database

1. **Open Firestore:**
   - In the left sidebar, click **"Firestore Database"**
   - Click **"Create database"**

2. **Choose Security Mode:**
   - Select **"Start in test mode"** (for development)
   - Click **"Next"**

3. **Choose Location:**
   - Select a location closest to you (e.g., `us-central`, `asia-south1`)
   - Click **"Enable"**
   - Wait for database creation (~30 seconds)

✅ Firestore is now set up!

**Note:** Test mode allows read/write for 30 days. For production, you'll need proper security rules later.

---

## Step 4: Get Your Firebase Configuration

1. **Go to Project Settings:**
   - Click the **gear icon** (⚙️) next to "Project Overview" in the left sidebar
   - Click **"Project settings"**

2. **Add Web App:**
   - Scroll down to **"Your apps"** section
   - Click the **Web icon** (`</>` or `< / >`)
   - Register app nickname: `PPE Monitoring Web`
   - **DO NOT** check "Also set up Firebase Hosting" (we don't need it)
   - Click **"Register app"**

3. **Copy Configuration:**
   - You'll see a code block with `firebaseConfig`
   - It looks like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXX",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456"
   };
   ```
   - **Copy all these values** (you'll need them in the next step)
   - Click **"Continue to console"**

---

## Step 5: Create .env File

Now we'll create the `.env` file in your project with these values.

