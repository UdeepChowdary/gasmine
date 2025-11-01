# Smart PPE Compliance Monitoring and Reporting System

A comprehensive web application for monitoring Personal Protective Equipment (PPE) compliance and worker safety in underground coal mines.

## Features

### Worker Dashboard
- **Personal Safety Status**: Real-time PPE compliance, vital signs, environmental data, safety score
- **Alerts & Notifications**: Push notifications for missing PPE, environmental hazards, health alerts
- **Personal History**: Daily/weekly compliance reports, health trends, training progress
- **Communication**: Direct messaging, emergency panic button, incident reporting

### Management Dashboard
- **Real-Time Monitoring**: Live worker locations on interactive mine map, vital signs dashboard
- **Compliance Management**: PPE statistics, non-compliance alerts, entry/exit logs
- **Risk Analytics**: AI-powered predictive assessment, zone risk analysis, fatigue analytics
- **Emergency Response**: One-click emergency alerts, worker headcount, incident management
- **Reporting**: Automated safety reports, compliance audit trails
- **Worker Management**: Individual profiles, zone assignment, shift scheduling
- **Equipment Monitoring**: Equipment health, sensor status, system health dashboard

## Tech Stack

### Frontend
- **React 18** + **TypeScript**
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **React Query** - Data fetching
- **Firebase** - Authentication & Firestore database
- **Recharts** - Data visualization
- **Leaflet** - Interactive maps
- **Lucide React** - Icons

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Firebase project with Firestore enabled

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Set up Firebase:**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Get your Firebase config from Project Settings

3. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Add your Firebase configuration:
```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

4. **Set up Firestore collections:**
   The app expects the following collections:
   - `users` - User accounts with role information
   - `ppeCompliance` - PPE compliance records
   - `vitalSigns` - Worker vital signs data
   - `alerts` - System alerts
   - `safetyScores` - Worker safety scores
   - `workers` - Worker profiles
   - `emergencyAlerts` - Emergency alerts
   - `incidentReports` - Incident reports
   - `entryExitLogs` - Entry/exit logging
   - `messages` - Communication messages

5. **Run the development server:**
```bash
npm run dev
```

6. **Open your browser:**
   - Navigate to `http://localhost:5173`
   - Register a new account (will default to 'worker' role)
   - Or login with existing credentials

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── worker/          # Worker dashboard components
│   │   ├── management/       # Management dashboard components
│   │   ├── auth/            # Authentication components
│   │   └── common/          # Shared components
│   ├── layouts/             # Page layouts
│   ├── pages/               # Route pages
│   ├── hooks/               # Custom React hooks
│   ├── store/               # Zustand state management
│   ├── types/               # TypeScript types
│   ├── firebase/            # Firebase configuration
│   └── utils/               # Utility functions
├── public/                  # Static assets
└── package.json
```

## Firebase Firestore Structure

### Collections Overview:
- **users**: User authentication and profile data
- **ppeCompliance**: Real-time PPE compliance status
- **vitalSigns**: Worker health metrics
- **alerts**: System-wide alerts and notifications
- **safetyScores**: Calculated safety scores per worker
- **workers**: Extended worker profiles
- **emergencyAlerts**: Emergency situation alerts
- **incidentReports**: Incident reporting system
- **entryExitLogs**: Access control logging
- **messages**: Communication between workers and management

## Features in Development

- [ ] Real-time location tracking integration
- [ ] Video surveillance feed integration
- [ ] Advanced analytics with AI predictions
- [ ] Mobile responsive optimizations
- [ ] Offline mode with sync capability
- [ ] PDF report generation
- [ ] Multi-language support

## License

MIT
