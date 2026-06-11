<p align="center">
  <img src="https://img.shields.io/badge/Sprout-Kids%20Learning-brightgreen?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHRleHQgeD0iMCIgeT0iMjAiIGZvbnQtc2l6ZT0iMjAiPvCfjLE8L3RleHQ+PC9zdmc+" alt="Sprout">
</p>

<h1 align="center">🌿 SPROUT — Product Design Document</h1>
<h2 align="center">🦁 Magic Animal Hunt</h2>
<h3 align="center">5-Minute Engagement Loop Design</h3>

---

| **Field**           | **Details**                          |
|---------------------|--------------------------------------|
| **Document Type**   | Product Design Specification         |
| **Version**         | 1.0                                  |
| **Date**            | June 2026                            |
| **Author**          | Sprout Product Team                  |
| **Target Age**      | 3–5 years                            |
| **Duration**        | 5 minutes                            |
| **Platform**        | iOS / Android (Mobile)               |
| **Status**          | Ready for Development                |

---

## PAGE 1 — ACTIVITY OVERVIEW & DESIGN

---

### 1. 🎮 Activity Name

**"Magic Animal Hunt"**

> *Find the hidden animals before they disappear! Tap, discover, and learn!*

---

### 2. 🎯 Goal

To create a **5-minute, self-contained engagement loop** where children aged 3–5 explore colorful illustrated environments, discover hidden animals through simple tap interactions, and learn animal names, sounds, and fun facts — all while being rewarded with stars, badges, and celebratory animations.

**Learning Outcomes:**
- Animal recognition & vocabulary building
- Fine motor skill development (tap accuracy)
- Pattern recognition & visual scanning
- Audio-visual association (animal → sound)
- Counting & number awareness (score tracking)

---

### 3. 💖 Why Children Enjoy It

| **Psychological Driver**       | **How We Leverage It**                                    |
|-------------------------------|----------------------------------------------------------|
| **Curiosity**                 | Animals peek out, wiggle, or make sounds to entice taps  |
| **Surprise & Delight**        | Each tap reveals a surprise animation + fun fact         |
| **Mastery & Competence**      | Difficulty ramps slowly; every child can succeed         |
| **Collectability**            | "Animal Album" fills up — kids want to find them all     |
| **Sensory Stimulation**       | Bright colors, bouncy sounds, haptic feedback            |
| **Autonomy**                  | Child drives the experience — no reading required        |

---

### 4. 📱 Step-by-Step Flow (5-Minute Loop)

```
┌─────────────────────────────────────────────────────────────┐
│  PHASE 1: WELCOME (0:00 – 0:15)                            │
│  ─────────────────────────────                              │
│  • Friendly mascot "Sprouty" waves and says:                │
│    🗣️ "Let's go on an animal hunt!"                         │
│  • Environment loads (e.g., Jungle, Ocean, Farm)            │
│  • Gentle countdown: "3... 2... 1... GO!"                   │
│  • Background music fades in (soft, playful)                │
├─────────────────────────────────────────────────────────────┤
│  PHASE 2: HUNT (0:15 – 3:30)                               │
│  ───────────────────────                                    │
│  • 6–8 animals hidden across the scene                      │
│  • Animals give hints:                                      │
│    - Subtle wiggle animation every 5 seconds                │
│    - Soft animal sound plays nearby                         │
│    - Sparkle particles around hiding spots                  │
│  • Child taps animal → POP animation                        │
│  • Animal jumps out with:                                   │
│    - Name label (large, colorful text)                      │
│    - Animal sound effect                                    │
│    - Voice: "You found the LION! 🦁 Roaaaar!"               │
│    - +1 star flies to score counter                         │
│  • 3-second celebration, then animal joins "Found" bar      │
│  • Difficulty progression:                                  │
│    - Animals 1-3: Partially visible, large                  │
│    - Animals 4-6: Smaller, more hidden                      │
│    - Animals 7-8: Fully hidden, need hint taps              │
├─────────────────────────────────────────────────────────────┤
│  PHASE 3: BONUS ROUND (3:30 – 4:15)                        │
│  ──────────────────────────────                             │
│  • 🗣️ "BONUS TIME! Quick, find the GOLDEN animal!"          │
│  • One special golden/sparkling animal appears              │
│  • Timer bar visible (45 seconds)                           │
│  • Finding it = 5 bonus stars + special animation           │
│  • Missing it = encouraging message + 2 stars anyway        │
├─────────────────────────────────────────────────────────────┤
│  PHASE 4: CELEBRATION (4:15 – 5:00)                        │
│  ──────────────────────────────                             │
│  • All found animals parade across screen                   │
│  • Star count displayed with fanfare                        │
│  • Badge unlocked: "Jungle Explorer!" 🏅                    │
│  • Animals dance together                                   │
│  • 🗣️ "Amazing job! You're a real animal expert!"            │
│  • Options: "Play Again" / "New World" / "My Album"         │
└─────────────────────────────────────────────────────────────┘
```

---

### 5. 📲 Screens Involved

| **#** | **Screen**            | **Purpose**                                | **Duration** |
|-------|-----------------------|--------------------------------------------|--------------|
| 1     | Splash / Welcome      | Set context, choose environment            | 10 sec       |
| 2     | Hunt Arena            | Main gameplay — find & tap animals         | 195 sec      |
| 3     | Bonus Round           | Time-pressured golden animal               | 45 sec       |
| 4     | Celebration           | Reward, badge, animal parade               | 45 sec       |
| 5     | Album (optional)      | View collected animals & fun facts         | Post-game    |

---

### 6. 🏆 Reward System

```
╔══════════════════════════════════════════════════════════╗
║                   REWARD MECHANICS                       ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  ⭐ STARS (Micro-reward)                                 ║
║  • +1 star per animal found                              ║
║  • +5 stars for golden animal                            ║
║  • Stars animate flying to counter                       ║
║                                                          ║
║  🏅 BADGES (Session reward)                              ║
║  • "Jungle Explorer" — Complete jungle hunt              ║
║  • "Ocean Diver" — Complete ocean hunt                   ║
║  • "Farm Friend" — Complete farm hunt                    ║
║  • "Golden Eye" — Find 5 golden animals                  ║
║                                                          ║
║  📖 ALBUM (Collection reward)                            ║
║  • Each animal discovered adds to personal album         ║
║  • Album shows: picture, name, sound, fun fact           ║
║  • Progress: "12/50 animals discovered!"                 ║
║                                                          ║
║  🎉 CELEBRATIONS                                         ║
║  • Confetti burst on every find                          ║
║  • Fireworks on badge unlock                             ║
║  • Character dances on completion                        ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
```

---

### 7. 🎨 Visual Design Ideas

**Color Palette:**
```
Primary Green    ███ #4CAF50  (Nature, growth)
Sunshine Yellow  ███ #FFD700  (Joy, energy)
Sky Blue         ███ #64B5F6  (Calm, trust)
Coral Orange     ███ #FF7043  (Playful, warm)
Soft Purple      ███ #AB47BC  (Magic, wonder)
Cloud White      ███ #FAFAFA  (Clean background)
```

**Design Principles:**
- **Rounded everything** — No sharp edges, all corners radiused ≥16px
- **Large touch targets** — Minimum 64x64dp tap zones
- **High contrast** — WCAG AA minimum for text on backgrounds
- **Parallax depth** — Foreground bushes, mid-ground animals, background sky
- **Character style** — Soft, plush, Pixar-inspired animal illustrations
- **No text dependency** — All navigation via icons + voice prompts

**UI Elements:**
- Floating score counter (top-right, bouncy)
- Timer bar (bottom, color gradient green → yellow → red)
- "Found" animal thumbnails (bottom row, slide in)
- Hint button (large magnifying glass, pulses if idle >10s)

---

### 8. 🔊 Sound Effects

| **Event**             | **Sound**                              | **Duration** |
|-----------------------|----------------------------------------|--------------|
| Game start            | Cheerful jingle + bird chirps          | 2s           |
| Animal found          | "Pop!" + specific animal sound         | 1.5s         |
| Star earned           | Sparkle chime (ascending)              | 0.5s         |
| Hint activated        | Soft whistle + rustling leaves         | 1s           |
| Bonus round start     | Dramatic drumroll                      | 2s           |
| Golden animal found   | Triumphant fanfare                     | 3s           |
| Time warning (30s)    | Gentle tick-tock                       | Ongoing      |
| Game complete         | Full celebration orchestra             | 4s           |
| Badge unlock          | Level-up sound + crowd cheer           | 3s           |
| Background music      | Soft, looping, environment-themed      | Ongoing      |

**Voice-Over Specifications:**
- Warm, enthusiastic, child-friendly voice
- Short phrases: "You found it!" / "Amazing!" / "Look over there!"
- Available in: English, Spanish, Hindi, Mandarin

---

## PAGE 2 — STRATEGY, WIREFRAMES & PARENT VALUE

---

### 9. 🧠 Engagement Strategy

**A. Retention Hooks**

| **Hook**                  | **Implementation**                                       |
|--------------------------|----------------------------------------------------------|
| **Variable Rewards**     | Random animal placement each play; surprise bonus items  |
| **Progressive Mastery**  | 3 difficulty tiers unlock as child improves              |
| **Social Proof**         | "Your friend found 5 animals today!"                    |
| **Streak Rewards**       | Play 3 days in a row → unlock special environment        |
| **New Content Drip**     | New animal pack every week                               |

**B. Anti-Frustration Design**

- **Auto-hints** after 15 seconds of no interaction
- **No fail state** — every child completes the hunt
- **Encouraging voice** on missed taps: "Almost! Try again!"
- **Adaptive difficulty** — if child struggles, animals become more visible
- **Generous time** — 5 minutes is comfortable, not stressful

**C. Session Cadence**

```
Day 1: Jungle (Tutorial mode, extra hints)
Day 2: Farm (Standard mode)
Day 3: Ocean (Introduces underwater mechanics)
Day 4: Desert (Camouflage challenge)
Day 5: Arctic (New animal types)
Day 6: Rainforest (Dense, complex scene)
Day 7: SPECIAL — "Safari World Tour" (mixed animals, double rewards)
```

---

### 10. ⏰ What Happens When Time Expires

```
┌─────────────────────────────────────────────────────┐
│              TIME'S UP — GENTLE ENDING               │
├─────────────────────────────────────────────────────┤
│                                                     │
│  IF all animals found:                              │
│  → "WOW! You found them ALL! You're a SUPERSTAR!"  │
│  → Extra badge: "Speed Explorer"                    │
│  → Confetti + fireworks + character dance            │
│                                                     │
│  IF most animals found (≥60%):                      │
│  → "Great job! You found [X] animals!"              │
│  → Remaining animals pop up to show locations       │
│  → "Want to play again and find them all?"          │
│  → Full celebration anyway                          │
│                                                     │
│  IF few animals found (<60%):                       │
│  → "You found [X] animals! That's awesome!"         │
│  → Tutorial hints for unfound animals               │
│  → "Let's try again — I'll help you!"              │
│  → Gentle encouragement, NO negative feedback       │
│                                                     │
│  CRITICAL: A child should NEVER feel like they      │
│  "lost" or "failed." Every outcome is positive.     │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

### 11. 👨‍👩‍👧 Parent Value

**Parent Dashboard Features:**
- **Session Summary**: "Today, Maya found 7 animals and learned about elephants!"
- **Skill Progress**: Visual charts showing fine motor improvement
- **Vocabulary Growth**: New words learned this week
- **Time Tracking**: Automatic 5-minute sessions (no over-use worry)
- **Content Safety**: 100% ad-free, no in-app purchases in child mode

**Value Proposition for Parents:**
```
┌─────────────────────────────────────────────────────────────┐
│  "While your child plays Magic Animal Hunt, they are:       │
│                                                             │
│  ✅ Building vocabulary (animal names in 4 languages)        │
│  ✅ Developing fine motor skills (precision tapping)          │
│  ✅ Learning animal science (habitats, sounds, diets)         │
│  ✅ Practicing patience & observation                         │
│  ✅ Building confidence through achievable challenges         │
│  ✅ Staying within safe, timed play sessions                  │
│                                                             │
│  Screen time you can feel good about." 💚                    │
└─────────────────────────────────────────────────────────────┘
```

---

### 12. 🖼️ Wireframe Sketches (ASCII)

**Screen 1: Welcome / Environment Select**
```
╔══════════════════════════════════════╗
║          🌿 SPROUT 🌿                ║
║                                      ║
║     🗣️ "Where shall we explore?"      ║
║                                      ║
║   ┌──────────┐  ┌──────────┐        ║
║   │  🌴🦁    │  │  🌊🐠    │        ║
║   │ JUNGLE   │  │  OCEAN   │        ║
║   │  ⭐⭐⭐  │  │  ⭐⭐🔒  │        ║
║   └──────────┘  └──────────┘        ║
║   ┌──────────┐  ┌──────────┐        ║
║   │  🌾🐄    │  │  🏜️🦎    │        ║
║   │  FARM    │  │  DESERT  │        ║
║   │  ⭐🔒🔒  │  │  🔒🔒🔒  │        ║
║   └──────────┘  └──────────┘        ║
║                                      ║
║          [  START  🚀  ]             ║
╚══════════════════════════════════════╝
```

**Screen 2: Main Hunt Arena**
```
╔══════════════════════════════════════╗
║  ⭐ 3/8        🕐 3:42    💡 Hint   ║
║══════════════════════════════════════║
║                                      ║
║   ☁️            ☁️        🌞         ║
║                                      ║
║       🌳          🌳     🌲         ║
║      /   \    🐒         /  \       ║
║     /     \  (hiding)   /    \      ║
║    🌿      🌿          🌿    🌿     ║
║                                      ║
║  🌺    🦜     🪨               🌺   ║
║       (tail   (🐍 behind)           ║
║       visible)                       ║
║                                      ║
║  💧💧💧    🪵🪵🪵    🌿🌿🌿        ║
║  (🐸 in    (🐞 on top) (🦎 camo)   ║
║   water)                             ║
║                                      ║
║──────────────────────────────────────║
║  Found: [🦜][🐸][🐒] [ ][ ][ ][ ][ ]║
╚══════════════════════════════════════╝
```

**Screen 3: Animal Found Popup**
```
╔══════════════════════════════════════╗
║                                      ║
║           ✨✨✨✨✨                  ║
║         ╭──────────────╮            ║
║         │              │            ║
║         │    🦁        │            ║
║         │   (bouncing) │            ║
║         │              │            ║
║         ╰──────────────╯            ║
║                                      ║
║        L  I  O  N  !                 ║
║                                      ║
║    🔊 "ROAAAAR!"                     ║
║                                      ║
║    💡 "Lions live in Africa          ║
║       and sleep 20 hours a day!"     ║
║                                      ║
║         ⭐ +1 Star!                  ║
║                                      ║
║       [  CONTINUE  ▶  ]             ║
║                                      ║
╚══════════════════════════════════════╝
```

**Screen 4: Celebration / Results**
```
╔══════════════════════════════════════╗
║                                      ║
║    🎉 🎊  AMAZING JOB!  🎊 🎉      ║
║                                      ║
║         ⭐⭐⭐⭐⭐⭐⭐⭐             ║
║            8 STARS!                  ║
║                                      ║
║    🦁 🐸 🦜 🐒 🐍 🐞 🦎 🐠         ║
║    (animals dancing in a row)        ║
║                                      ║
║   ╭────────────────────────╮        ║
║   │  🏅 NEW BADGE!         │        ║
║   │  "Jungle Explorer"     │        ║
║   ╰────────────────────────╯        ║
║                                      ║
║   ┌──────────┐  ┌──────────┐        ║
║   │ PLAY     │  │ NEW      │        ║
║   │ AGAIN 🔄 │  │ WORLD 🌍 │        ║
║   └──────────┘  └──────────┘        ║
║        ┌──────────────┐             ║
║        │  MY ALBUM 📖  │             ║
║        └──────────────┘             ║
║                                      ║
╚══════════════════════════════════════╝
```

---

### Technical Specifications

| **Aspect**          | **Specification**                         |
|---------------------|-------------------------------------------|
| **Engine**          | React Native / Flutter                    |
| **Animation**       | Lottie + React Native Animated            |
| **Audio**           | expo-av / react-native-sound              |
| **State Mgmt**      | React Context + AsyncStorage             |
| **Analytics**       | Firebase Analytics (custom events)        |
| **Accessibility**   | VoiceOver/TalkBack compatible             |
| **Offline**         | Full offline play, sync on reconnect      |
| **Bundle Size**     | < 25MB (initial), lazy-load environments  |
| **Frame Rate**      | Locked 60fps for smooth animations        |

---

### Key Metrics to Track

| **Metric**                    | **Target**     |
|-------------------------------|----------------|
| Average session duration      | ≥ 4.5 min      |
| Session completion rate       | ≥ 85%          |
| Animals found per session     | ≥ 6/8          |
| Day-1 → Day-7 retention      | ≥ 40%          |
| Parent satisfaction (NPS)     | ≥ 70           |
| Hint usage rate               | ≤ 30%          |

---

<p align="center"><em>Document prepared by Sprout Product Team — Confidential</em></p>
<p align="center">🌿 Sprout — Where Learning Grows 🌿</p>
