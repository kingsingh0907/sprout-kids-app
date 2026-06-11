# 🏗️ Nature Explorer — Architecture Document

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                    │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│  │  Home    │  │  Camera  │  │  Result  │  │ Collec │ │
│  │  Screen  │→ │  Screen  │→ │  Screen  │  │ -tion  │ │
│  └──────────┘  └──────────┘  └──────────┘  └────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                    BUSINESS LOGIC                        │
│                                                         │
│  ┌──────────────────┐  ┌──────────────────────────────┐ │
│  │  RewardsContext  │  │  Nature Object Identifier   │ │
│  │  • coins         │  │  • identifyObject()         │ │
│  │  • badges        │  │  • checkBadges()            │ │
│  │  • discoveries   │  │  • getBadgesWithProgress()  │ │
│  └──────────────────┘  └──────────────────────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                    DATA / SERVICES                       │
│                                                         │
│  ┌──────────────┐  ┌───────────────┐  ┌──────────────┐ │
│  │ AsyncStorage │  │ Expo Camera   │  │ Google Vision│ │
│  │ (local)      │  │ (capture)     │  │ API / TFLite │ │
│  └──────────────┘  └───────────────┘  └──────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                    NATIVE LAYER                          │
│                                                         │
│  ┌──────────────┐  ┌───────────────┐  ┌──────────────┐ │
│  │ Camera HW    │  │ Haptic Engine │  │ File System  │ │
│  └──────────────┘  └───────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## Folder Structure

```
task4-nature-explorer/
├── App.js                         # Entry point, navigation setup
├── app.json                       # Expo configuration
├── babel.config.js                # Babel with Reanimated plugin
├── package.json                   # Dependencies
│
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js          # Landing page with stats
│   │   ├── CameraScreen.js       # Camera viewfinder & capture
│   │   ├── ResultScreen.js        # AI result + rewards
│   │   └── CollectionScreen.js    # Discoveries & badges gallery
│   │
│   ├── components/
│   │   └── (shared components)
│   │
│   ├── context/
│   │   └── RewardsContext.js      # Global rewards state + persistence
│   │
│   ├── utils/
│   │   ├── identifier.js         # AI identification + knowledge base
│   │   └── theme.js              # Design tokens (colors, fonts, etc.)
│   │
│   └── assets/
│       └── (images, fonts)
│
└── assets/
    ├── icon.png
    ├── splash.png
    └── adaptive-icon.png
```

## Navigation Flow

```
HomeScreen
    ├── → CameraScreen
    │       └── → ResultScreen
    │               ├── → CameraScreen (explore more)
    │               └── → HomeScreen (go home)
    └── → CollectionScreen
            └── → HomeScreen (back)
```

## Key Technical Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | React Native + Expo | Fastest cross-platform development |
| Navigation | React Navigation v7 | Industry standard, smooth animations |
| State Mgmt | React Context | Simple enough for MVP scope |
| Persistence | AsyncStorage | Offline-first, no server needed |
| Camera | expo-camera | Managed workflow, easy permissions |
| AI Backend | Mock → Google Vision | Swappable architecture |
| Animations | React Native Animated | No extra dependency needed |
| Haptics | expo-haptics | Tactile feedback for children |

## AI Integration Architecture

```
Current (MVP/Demo):
  Image → Mock Classifier → Random Nature Object → Display

Production Path 1 — Google Cloud Vision:
  Image → Base64 encode → HTTP POST to Vision API → Parse labels → Match to knowledge base → Display

Production Path 2 — TensorFlow Lite:
  Image → Preprocess tensor → Run local .tflite model → Top-K predictions → Match to knowledge base → Display
```

## Demo Script (2-Minute Video)

| Time | Action | Screen |
|------|--------|--------|
| 0:00 | App opens, mascot bounces | Home |
| 0:10 | Show coins/badges stats | Home |
| 0:15 | Tap "Start Exploring" | Home → Camera |
| 0:20 | Camera opens, viewfinder animates | Camera |
| 0:30 | Point at a plant, tap capture | Camera |
| 0:35 | Loading animation "Discovering..." | Result (loading) |
| 0:40 | Result appears with celebration | Result |
| 0:50 | Show fun fact, coins earned | Result |
| 1:00 | Tap "Explore More" | Result → Camera |
| 1:05 | Capture another object | Camera |
| 1:10 | New result + badge unlocked! | Result |
| 1:25 | Go Home, show updated stats | Home |
| 1:30 | Tap "My Discoveries" | Collection |
| 1:40 | Scroll through discoveries & badges | Collection |
| 1:55 | Return home, wave goodbye | Home |

## Screenshots Description

1. **Home Screen**: Dark gradient background with floating 🌿 mascot, coin/badge/scan counters at top, large green "Start Exploring" button, and "My Discoveries" secondary button
2. **Camera Screen**: Full-screen camera with green corner brackets as viewfinder, animated scan line, hint banner "Point at something in nature!", large circular green capture button at bottom
3. **Result Screen**: Purple gradient background with sparkles, large emoji display (e.g., 🦋), object name, category badge, fun fact card, coins earned animation, and "Explore More" CTA
4. **Collection Screen**: Dark background with scrollable grid of discovered objects (emoji + name), badges section with progress bars, stats row at top
5. **Permission Screen**: Friendly camera emoji, "Camera Access Needed!" title, green "Allow Camera" button — non-scary for parents
