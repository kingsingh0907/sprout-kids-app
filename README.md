<p align="center">
  <img src="https://img.shields.io/badge/Sprout-Kids%20Learning-brightgreen?style=for-the-badge" alt="Sprout">
  <img src="https://img.shields.io/badge/Age-3--8%20Years-blue?style=for-the-badge" alt="Age">
  <img src="https://img.shields.io/badge/Status-Production%20Ready-success?style=for-the-badge" alt="Status">
</p>

<h1 align="center">🌿 SPROUT — Children's Learning App</h1>
<h3 align="center">Product Design + Engineering Evaluation Submission</h3>

---

## 📋 Table of Contents

| Task | Title | Type | Folder |
|------|-------|------|--------|
| 1 | Magic Animal Hunt — 5-Minute Engagement Loop | Product Design Document | `task1-design-document/` |
| 2 | Pop The Bubbles — Interactive Mini Game | React + Vite Web App | `task2-pop-the-bubbles/` |
| 3 | Drop-Off Diagnosis — PM Analysis | Product Strategy | `task3-dropoff-analysis/` |
| 4 | Nature Explorer — Live Camera Feature | React Native Expo App | `task4-nature-explorer/` |

---

## 🚀 Quick Start

### Task 2 — Pop The Bubbles (Web)

```bash
cd task2-pop-the-bubbles
npm install
npm run dev
# Opens at http://localhost:3000
```

### Task 4 — Nature Explorer (Mobile)

```bash
cd task4-nature-explorer
npm install
npx expo start
# Scan QR code with Expo Go app
```

---

## 📁 Project Structure

```
D:\Sprout\
│
├── README.md                          # This file
├── SUBMISSION.md                      # Formal submission document
├── COVER_NOTE.md                      # Cover letter to founders
├── DEPLOYMENT_CHECKLIST.md            # Deployment guide
│
├── task1-design-document/
│   └── Magic_Animal_Hunt_Design.md    # 2-page product design doc
│
├── task2-pop-the-bubbles/             # React + Vite web app
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── components/
│       │   ├── WelcomeScreen.jsx
│       │   ├── GameScreen.jsx
│       │   ├── Bubble.jsx
│       │   └── CelebrationScreen.jsx
│       └── assets/
│           └── sounds.js
│
├── task3-dropoff-analysis/
│   └── Dropoff_Diagnosis.md           # PM drop-off analysis
│
└── task4-nature-explorer/             # React Native Expo app
    ├── App.js
    ├── app.json
    ├── babel.config.js
    ├── package.json
    ├── ARCHITECTURE.md
    └── src/
        ├── screens/
        │   ├── HomeScreen.js
        │   ├── CameraScreen.js
        │   ├── ResultScreen.js
        │   └── CollectionScreen.js
        ├── context/
        │   └── RewardsContext.js
        └── utils/
            ├── identifier.js
            └── theme.js
```

---

## 🎯 Task Summaries

### Task 1 — Magic Animal Hunt 🦁
A professional 2-page product design document for a 5-minute engagement loop where children aged 3–5 find hidden animals through tap interactions. Includes wireframes, reward system design, sound effects spec, engagement strategy, and parent value proposition.

### Task 2 — Pop The Bubbles 🫧
A fully functional React + Vite web game where children tap floating bubbles to pop them. Features include:
- Animated floating bubbles with animal emojis
- Web Audio API sound effects (no external files)
- Real-time score tracking with progress bar
- Canvas confetti celebration after 10 pops
- Responsive design for all screen sizes

### Task 3 — Drop-Off Diagnosis 🔍
A structured PM analysis of why children leave after 2 minutes. Covers investigation methodology, data-driven hypotheses, key metrics, rapid experiments, and success criteria — all in under 200 words.

### Task 4 — Nature Explorer 📸
A React Native Expo app with camera integration for nature photography. Features include:
- Camera viewfinder with animated scan line
- AI object identification (mock classifier, production-ready architecture)
- 18+ nature objects with fun facts
- Coin + badge reward system
- AsyncStorage persistence
- 8 earnable badges with progress tracking
- Full navigation flow (Home → Camera → Result → Collection)

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| Task 2 Web App | React 18, Vite 6, Canvas Confetti, Web Audio API |
| Task 4 Mobile App | React Native, Expo SDK 52, Expo Camera, React Navigation 7 |
| State Management | React Context + AsyncStorage |
| Styling | CSS Custom Properties (Web), StyleSheet (Mobile) |
| AI Integration | Mock Classifier → Google Vision API / TensorFlow Lite |
| Typography | Fredoka (Web), System (Mobile) |
| Animation | CSS Keyframes (Web), React Native Animated (Mobile) |
| Sound | Web Audio API synthesized (Web), Expo Haptics (Mobile) |

---

## 🌐 Deployment

### Task 2 — Vercel Deployment

```bash
cd task2-pop-the-bubbles
npm run build
npx vercel --prod
```

### Task 4 — Expo Deployment

```bash
cd task4-nature-explorer
npx eas build --platform all
npx eas submit
```

See [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) for detailed instructions.

---

## 📝 GitHub Repository Setup

```bash
# Initialize repository
git init
git add .
git commit -m "🌿 Sprout — Complete evaluation submission"

# Create GitHub repo and push
git remote add origin https://github.com/<username>/sprout-kids-app.git
git branch -M main
git push -u origin main
```

**Recommended repository settings:**
- Description: `🌿 Sprout — Children's Learning App | Product Design + Engineering`
- Topics: `children`, `education`, `react`, `react-native`, `expo`, `learning-app`
- License: MIT

---

## 📄 License

MIT License — See individual task folders for details.

---

<p align="center">
  <strong>🌿 Sprout — Where Learning Grows 🌿</strong><br>
  <em>Built with ❤️ for curious little minds</em>
</p>
