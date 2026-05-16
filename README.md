# ✨ Vibe Tasks | Digital Zen

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen?style=for-the-badge)](https://vibe-tasks-app-2026.web.app)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Firebase](https://img.shields.io/badge/firebase-%23039BE5.svg?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**Vibe Tasks** is a high-fidelity, production-grade productivity dashboard designed with a "Digital Zen" aesthetic. It combines minimal glassmorphism, fluid animations, and real-time synchronization to provide a premium task management experience.

🔗 **Live Link:** [https://vibe-tasks-app-2026.web.app](https://vibe-tasks-app-2026.web.app)

---

## 🎨 Design Philosophy: Digital Zen
Inspired by modern minimalism and high-end workspace aesthetics, Vibe Tasks features:
- **Glassmorphic UI**: Translucent layers with deep blur and subtle borders.
- **Dynamic Theme Engine**: Smooth transitions between **Deep Obsidian** (Dark) and **Ethereal Glass** (Light) modes, persisted via localStorage.
- **Micro-animations**: Powered by `framer-motion` for a tactile, responsive feel.
- **Typography**: Elegant pairing of Playfair Display (Serif) and Inter (Sans).

---

## 🚀 Key Features

### 🧘 Focus Mode (Pomodoro Engine)
- **Real-Time Countdown**: Optimized timer logic that stays accurate even if the browser tab is backgrounded.
- **SVG Progress Ring**: A smooth, animated visual representation of your session progress.
- **Task Promotion**: Promote any task to the "Focus" area to eliminate distractions.
- **Auto-Sync**: Automatically updates task status to "Review Pending" upon session completion.

### 📊 Professional Analytics
- **Productivity Scoring**: Dynamic metrics calculated from your real task completion history.
- **Weekly Progress**: Visual tracking of your daily flow and task trends.
- **Flow State Streak**: Keep track of your most productive periods.

### 🛠️ Task Management
- **Optimistic UI**: Instant updates for creation, deletion, and toggling of tasks.
- **Global Search**: Find tasks across all categories with a responsive search bar.
- **Priority Badging**: Clear visual indicators for task urgency.

### ⚙️ User Personalization
- **Profile Management**: Update your display name and sync it across Firebase Auth and Firestore.
- **Theme Persistence**: Your preference is saved and applied instantly on return.

---

## 🛠️ Tech Stack

- **Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Vanilla CSS (Glassmorphism), Lucide React (Icons)
- **Animation**: Framer Motion
- **Backend/DB**: Firebase Firestore (Real-time sync)
- **Auth**: Firebase Authentication (Google Sign-In)
- **Deployment**: Firebase Hosting

---

## 💻 Getting Started

### Prerequisites
- Node.js (v18+)
- Firebase CLI (`npm install -g firebase-tools`)

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/ThirupathiBurra/Vibe-Tasks.git
   cd vibe-tasks
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Firebase:**
   Create a `.env` file (or update `src/firebase.ts`) with your Firebase config:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "vibe-tasks-app-2026.firebaseapp.com",
     projectId: "vibe-tasks-app-2026",
     storageBucket: "vibe-tasks-app-2026.firebasestorage.app",
     messagingSenderId: "...",
     appId: "..."
   };
   ```

4. **Run in development:**
   ```bash
   npm run dev
   ```

### Deployment
To deploy your own version:
```bash
npm run build
firebase deploy
```

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

*Built with ❤️ for the GSSOC community.*
