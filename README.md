<div align="center">

# ⛏️ IoT Mining Safety System — GASMINE

### *Smart PPE Compliance Monitoring & Real-Time Safety Intelligence for Underground Coal Mines*

<br/>

[![HackMSC 2.0](https://img.shields.io/badge/HackMSC%202.0-4th%20Runner--Up%20🏆-gold?style=for-the-badge)](https://github.com/UdeepChowdary/gasmine)
[![Prize](https://img.shields.io/badge/Prize-₹5%2C000%20Cash%20%2B%20Trophy-brightgreen?style=for-the-badge)](https://github.com/UdeepChowdary/gasmine)
[![National Level](https://img.shields.io/badge/Level-National%20Hackathon-blue?style=for-the-badge)](https://github.com/UdeepChowdary/gasmine)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![React](https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb)](https://mongodb.com/)
[![Firebase](https://img.shields.io/badge/Auth-Firebase-FFCA28?style=for-the-badge&logo=firebase)](https://firebase.google.com/)

</div>

---

## 🏆 Hackathon Achievement

<table>
  <tr>
    <td align="center">🎯</td>
    <td><strong>Event</strong></td>
    <td>HackMSC 2.0 — National Level Hackathon</td>
  </tr>
  <tr>
    <td align="center">🥉</td>
    <td><strong>Achievement</strong></td>
    <td><strong>4th Runner-Up (5th Place Overall)</strong> out of a national pool of participants</td>
  </tr>
  <tr>
    <td align="center">💰</td>
    <td><strong>Cash Prize</strong></td>
    <td>₹5,000</td>
  </tr>
  <tr>
    <td align="center">🏅</td>
    <td><strong>Trophy</strong></td>
    <td>5th Position Official Trophy</td>
  </tr>
</table>

> Competing against teams from across the nation, our project stood out for its real-world applicability, technical depth, and the critical problem it addresses — worker safety in one of the world's most hazardous industries.

---

## 📌 Project Overview

**GASMINE** is a full-stack IoT-based safety monitoring system designed to protect and monitor mining workers in hazardous underground environments. The system provides real-time visibility into worker health vitals, PPE compliance, environmental gas levels, and equipment status — enabling supervisors and safety officers to act fast before incidents escalate.

### 🎯 Problem Statement

Underground mining is among the most dangerous occupations globally. Workers face constant risks from:
- **Toxic & explosive gas leaks** (methane, carbon monoxide)
- **PPE non-compliance** in hard-to-monitor deep tunnels
- **Delayed emergency response** due to lack of real-time communication
- **No centralized visibility** into worker health or zone-level environmental data

### 💡 Solution

An integrated IoT platform that:
- Tracks **worker vitals** (heart rate, temperature, oxygen saturation, fatigue)
- Monitors **PPE compliance** per worker in real-time
- Reads **environmental sensor data** (gas levels, air quality, humidity)
- Provides a **live map** of worker locations across mine zones
- Enables **emergency chat** between workers and management
- Generates **safety reports** with incident history and severity classification

---

## 📁 This Repository

> **This repo contains Udeep Chowdary's contribution to the project** — the backend infrastructure, real-time data pipelines, and the full-stack web application (frontend dashboard + backend API).

The physical IoT hardware model, sensor integration, and offline embedded system configurations are maintained in a separate repository by the hardware team member.

### Repository Structure

```
GASMINE/
├── backend/                    # Node.js + Express REST API server
│   ├── models/
│   │   └── Message.js          # MongoDB Mongoose schema for chat messages
│   ├── db.js                   # MongoDB connection logic
│   └── server.js               # Main server — REST API + Socket.IO
│
├── src/                        # React + TypeScript frontend
│   ├── components/
│   │   ├── auth/               # Login / Auth components
│   │   ├── common/             # Shared UI components
│   │   ├── management/         # Management dashboard components
│   │   └── worker/             # Worker dashboard components
│   ├── pages/
│   │   ├── LoginPage.tsx       # Auth entry point
│   │   ├── ManagementDashboard.tsx
│   │   └── WorkerDashboard.tsx
│   ├── firebase/               # Firebase Auth config & helpers
│   ├── store/                  # Zustand global state management
│   ├── hooks/                  # Custom React hooks
│   ├── types/                  # TypeScript type definitions
│   └── utils/                  # Utility/helper functions
│
├── firestore.rules             # Firebase Firestore security rules
├── tailwind.config.js          # Tailwind CSS configuration
├── vite.config.ts              # Vite build configuration
└── package.json                # Frontend dependencies
```

---

## 🛠️ Tech Stack

### Backend (My Contribution)
| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express.js** | RESTful API server |
| **Socket.IO** | Real-time bidirectional event communication |
| **MongoDB** | Persistent database for messages & data |
| **Mongoose** | MongoDB ODM & schema modeling |
| **dotenv** | Environment configuration management |

### Frontend (My Contribution)
| Technology | Purpose |
|---|---|
| **React 18** | UI component library |
| **TypeScript** | Static typing for reliability |
| **Vite** | Fast build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **Zustand** | Lightweight global state management |
| **TanStack Query** | Server state & API data fetching |
| **Recharts** | Data visualization & safety metric charts |
| **React Leaflet** | Interactive live map of worker zones |
| **Socket.IO Client** | Real-time updates from backend |

### Cloud & Auth
| Technology | Purpose |
|---|---|
| **Firebase Auth** | User authentication (role-based: worker / manager) |
| **Firebase Firestore** | Real-time cloud database (secondary data layer) |

---

## ⚙️ Key Backend Features

### 🔌 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/workers` | Fetch all worker data (vitals, PPE status, zone) |
| `PUT` | `/api/workers/:uid` | Update individual worker vitals or PPE status |
| `GET` | `/api/environment` | Get current environmental sensor readings |
| `POST` | `/api/environment` | Push new sensor data from IoT devices |
| `GET` | `/api/equipment` | Fetch equipment status (sensors, cameras, pumps) |
| `PUT` | `/api/equipment/:id` | Update equipment health/status |
| `GET` | `/api/reports` | Get all safety incident reports |
| `GET` | `/api/report-types` | Get report classification options |

### 📡 Real-Time Socket.IO Events

| Event | Direction | Description |
|---|---|---|
| `connection` | Server ← Client | Worker/manager connects to the system |
| `joinRoom` | Server ← Client | Join a zone-specific chat room |
| `messageHistory` | Server → Client | Send last 50 messages on room join |
| `chatMessage` | Server ← Client | Receive & persist a new chat message |
| `message` | Server → All in room | Broadcast message to everyone in the room |
| `disconnect` | Server | Cleanup on client disconnect |

### 📊 Data Models

**Worker Profile**
- UID, display name, role (worker / foreman)
- PPE compliance status, activity status
- Real-time vitals: heart rate, temperature, O₂ saturation, fatigue level
- GPS coordinates for live zone mapping

**Environmental Sensors**
- Air Quality Index (AQI)
- Gas levels: Methane (%), Carbon Monoxide (ppm), Oxygen (%)
- Ambient temperature and humidity

**Equipment Registry**
- Sensor IDs, types, operational health (0–100%)
- Status: `operational` / `warning` / `critical`

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn
- MongoDB (local instance or MongoDB Atlas URI)
- Firebase project (for auth & Firestore)

### 1. Clone the Repository

```bash
git clone https://github.com/UdeepChowdary/gasmine.git
cd gasmine
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm run dev
# Server starts on http://localhost:5000
```

### 3. Setup the Frontend

```bash
# From the project root
npm install
```

Configure Firebase by updating `src/firebase/` with your project credentials (see [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md) for full instructions).

Start the frontend dev server:

```bash
npm run dev
# App starts on http://localhost:5173
```

---

## 👥 Team & Contributions

This was a **multi-disciplinary team project** combining software engineering with embedded hardware systems.

### 🧑‍💻 Udeep Chowdary (Me) — Software & Backend
- Designed and built the **backend REST API** (Node.js + Express)
- Implemented **Socket.IO real-time communication** for zone-based emergency chat
- Set up **MongoDB** database layer with Mongoose schemas and message persistence
- Built the complete **full-stack frontend dashboard** (React + TypeScript + Tailwind)
- Integrated **Firebase Authentication** for role-based access (worker vs. management views)
- Designed data models for worker vitals, environmental sensors, and equipment tracking
- Built the **live interactive map** and **real-time analytics charts**

### 🔧 Teammate — Hardware & IoT Integration
- Built the **offline physical scale model** of the mine environment
- Integrated and configured **IoT sensors** (gas, temperature, humidity detectors)
- Handled **hardware programming** and sensor calibration
- Managed **embedded system logic** for edge-level data collection
- Bridged the physical hardware layer with the software data pipeline

---

## 📸 System Capabilities at a Glance

| Feature | Details |
|---|---|
| 🗺️ Live Zone Map | Interactive Leaflet map showing real-time worker positions |
| 💚 Vitals Monitoring | Heart rate, temperature, O₂ saturation, fatigue per worker |
| 🪖 PPE Compliance | Per-worker compliance status updated in real-time |
| ☠️ Gas Detection | Methane, CO, and O₂ level tracking with threshold alerts |
| 🔧 Equipment Health | Visual health scores for sensors, cameras, ventilators, pumps |
| 💬 Emergency Chat | Zone-based Socket.IO chat with persistent MongoDB message history |
| 📋 Incident Reports | Filterable safety report log with severity classification |
| 🔐 Role-Based Auth | Firebase Auth separating worker and management views |

---

## 📄 Additional Documentation

- [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md) — Complete Firebase project configuration guide
- [`FIREBASE_SETUP_STEP_BY_STEP.md`](./FIREBASE_SETUP_STEP_BY_STEP.md) — Step-by-step walkthrough for Firebase setup
- [`QUICK_START.md`](./QUICK_START.md) — Quick start guide for development

---

## 📜 License

This project is licensed under the **ISC License**.

---

<div align="center">

**Built with ❤️ for HackMSC 2.0**

*Protecting the people who power the nation — one sensor at a time.*

</div>
