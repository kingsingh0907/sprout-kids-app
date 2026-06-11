# 🚀 Deployment Checklist

## Task 2 — Pop The Bubbles (Vercel Deployment)

### Prerequisites
- [ ] Node.js 18+ installed
- [ ] npm 9+ installed
- [ ] Vercel CLI installed (`npm i -g vercel`)
- [ ] Vercel account created at [vercel.com](https://vercel.com)
- [ ] GitHub repository created

### Step-by-Step

#### 1. Verify Build Locally
```bash
cd task2-pop-the-bubbles
npm install
npm run build
npm run preview
# Visit http://localhost:4173 to verify
```

#### 2. Push to GitHub
```bash
git init
git add .
git commit -m "🫧 Pop The Bubbles — production build"
git remote add origin https://github.com/<username>/sprout-pop-the-bubbles.git
git branch -M main
git push -u origin main
```

#### 3. Deploy to Vercel

**Option A: Via Vercel Dashboard (Recommended)**
- [ ] Go to [vercel.com/new](https://vercel.com/new)
- [ ] Import GitHub repository
- [ ] Framework Preset: Vite
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `dist`
- [ ] Click "Deploy"
- [ ] ✅ Live URL received

**Option B: Via CLI**
```bash
cd task2-pop-the-bubbles
vercel login
vercel --prod
# Follow prompts, accept defaults
```

#### 4. Post-Deployment
- [ ] Verify live URL works
- [ ] Test on mobile device
- [ ] Test bubble popping + sound
- [ ] Test celebration screen
- [ ] Add custom domain (optional)

---

## Task 4 — Nature Explorer (Expo Deployment)

### Prerequisites
- [ ] Node.js 18+ installed
- [ ] Expo CLI (`npm i -g expo-cli`)
- [ ] EAS CLI (`npm i -g eas-cli`)
- [ ] Expo account at [expo.dev](https://expo.dev)
- [ ] Apple Developer Account (for iOS)
- [ ] Google Play Console Account (for Android)

### Step-by-Step

#### 1. Test Locally
```bash
cd task4-nature-explorer
npm install
npx expo start
# Scan QR with Expo Go app on your phone
```

#### 2. Configure EAS
```bash
npx eas login
npx eas build:configure
```

This creates `eas.json` — verify it looks correct:
```json
{
  "build": {
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  }
}
```

#### 3. Build for Internal Testing
```bash
# Android APK (for testing)
npx eas build --platform android --profile preview

# iOS Simulator (for testing)
npx eas build --platform ios --profile preview
```

#### 4. Build for Production
```bash
# Android (AAB for Play Store)
npx eas build --platform android --profile production

# iOS (IPA for App Store)
npx eas build --platform ios --profile production
```

#### 5. Submit to Stores
```bash
# Android → Google Play
npx eas submit --platform android

# iOS → App Store Connect
npx eas submit --platform ios
```

#### 6. Post-Deployment
- [ ] Verify app opens correctly
- [ ] Test camera permissions flow
- [ ] Test photo capture → identification
- [ ] Test reward persistence (close app, reopen)
- [ ] Test all navigation flows
- [ ] Verify haptic feedback works
- [ ] Test on multiple device sizes

---

## GitHub Repository Setup

### Repository Descriptions

**Main Repository:**
```
🌿 Sprout — Children's Learning App | Complete product design + engineering evaluation featuring a 5-min engagement loop design, interactive bubble-popping game, drop-off diagnosis, and AI-powered Nature Explorer camera app
```

**Pop The Bubbles (if separate repo):**
```
🫧 Pop The Bubbles — Interactive bubble-popping game for kids aged 3-5 | React + Vite + Web Audio API | Sprout Kids Learning App
```

**Nature Explorer (if separate repo):**
```
📸 Nature Explorer — AI-powered camera app for children to discover nature | React Native + Expo + Google Vision API | Sprout Kids Learning App
```

### Recommended GitHub Settings
- [ ] Add description (above)
- [ ] Add topics: `children`, `education`, `react`, `react-native`, `expo`, `kids`, `learning-app`, `edtech`
- [ ] Add MIT license
- [ ] Enable GitHub Pages for Task 2 (Settings → Pages → Deploy from `dist` branch)
- [ ] Pin repository on profile

---

## Pre-Submission Final Checks

- [ ] All code compiles without errors
- [ ] Task 2 runs locally (`npm run dev`)
- [ ] Task 4 runs in Expo Go
- [ ] README.md is complete and formatted
- [ ] SUBMISSION.md has all deliverables checked
- [ ] COVER_NOTE.md is personalized
- [ ] All personal info placeholders are filled in
- [ ] Git history is clean (no debug commits)
- [ ] Repository is public
- [ ] Live demo URL is working (Task 2)

---

*✅ Checklist complete — ready for submission!*
