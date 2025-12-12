
# FCX.U // PROJECT HANDOUT

## 1. THE MANIFESTO
**FCX.U** is the "Anti-Social Network." It is a satirical, nihilistic platform designed to mock modern social media dynamics: vanity, ephemeral validation, rage-baiting, and the commodification of human interaction.

*   **Zero Trace:** No database. No history. Everything lives in RAM and dies after 23 minutes.
*   **Zero Identity:** Users are assigned insulting, random handles. No profiles.
*   **100% Rage:** The currency is "Rage Money". The goal is to hate and be hated.

---

## 2. CORE FEATURES

### A. The Void (Main Feed)
*   **Ephemeral Posting:** Posts exist for 23 minutes (`1380s`) before "dying" (visual glitch/fade out).
*   **Hate Boosting:** Users spend $50 Rage Money to "Hate" a post, extending its lifespan and increasing its visibility.
*   **Synthetic Noise:** The Gemini AI generates background "noise" (fake posts from fake users) so the feed never looks empty.

### B. The Pit (Chat Architecture)
*   **Global Frequency:** A live, chaotic chat room for all users.
*   **Trending Pits:** Context-specific rooms (e.g., `RoastYourExAt3AM`, `WorkplaceAnonymous`) where the AI generates context-aware trolling.
*   **Threaded Beefs:** Users can reply to any message to start a "Group," creating a nested thread stack.

### C. The Black Market (Store)
*   A fully functional (simulated) e-commerce modal.
*   **Items:**
    *   *Micro-Dose ($0.99)*: Small currency boost.
    *   *Ego Expansion ($4.99)*: Large currency boost.
    *   *Procrastination ($2.99)*: Extends session lifespan by 10 mins.
    *   *The Blue Check ($19.99)*: Adds a verified badge that does absolutely nothing.

### D. The Mechanics of Nihilism
*   **The Ego Ticker:** A scrolling marquee at the top. Users pay to hijack it for 10 seconds.
*   **Hand Out (Begging):** A button to beg for money. RNG determines if users get pity money, rejection, or get mugged.
*   **Soul Roulette:** A gambling mini-game. 50% chance of instant account deletion (Death).
*   **Bounty Hunter:** Users generate psychological trap links to trick friends.
*   **The Void Pass:** A generated ID card with a "Psych Diagnosis" and "Wanted For" crime based on the user's handle.

### E. The End Game
*   **23-Minute Session:** Hard limit.
*   **The Incinerator (Graveyard):** A leaderboard of dead users with "Causes of Death" (e.g., "Mom walked in").
*   **Autopsy Report:** Upon death (time expire or gambling loss), users see a summary of their wasted time before being banned for 60 seconds.

---

## 3. TECHNICAL ARCHITECTURE

### Stack
*   **Frontend:** React 19 + TypeScript
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS
*   **AI Engine:** Google Gemini (`@google/genai`)
*   **Mobile Bridge:** Capacitor (Android/iOS)
*   **Icons:** Lucide React

### Data Strategy
*   **No SQL/NoDB:** The app runs entirely in the client's browser memory.
*   **Gemini Service:** Used as a backend replacement to:
    *   Generate Identities (Handles/Avatars)
    *   Generate Feed Content (Noise)
    *   Calculate "Rage Value" of text
    *   Generate Chat Replies and Trolls
    *   Determine Gambling Fates

---

## 4. FILE STRUCTURE

```text
/
├── index.html              # Entry point (Vite)
├── index.tsx               # React DOM root
├── App.tsx                 # MAIN ORCHESTRATOR (Navigation, State, UI)
├── types.ts                # TypeScript Interfaces (Identity, Post, Chat, etc.)
├── metadata.json           # Project metadata
├── package.json            # Dependencies & Scripts
├── vite.config.ts          # Build config (Handles Env Vars)
├── tsconfig.json           # TS Config
├── capacitor.config.ts     # Mobile App Config
└── services/
    └── geminiService.ts    # The AI Brain (API calls + Offline Fallbacks)
└── components/
    └── ServiceCard.tsx     # Reusable UI for Feed Posts
```

---

## 5. DEPLOYMENT GUIDE

### Web (Vercel)
1.  Push code to GitHub.
2.  Import project to Vercel.
3.  **Environment Variables:** Set `API_KEY` to your Google Gemini API Key.
4.  Deploy.

### Mobile (Android)
1.  **Install Requirements:** Node.js, Android Studio.
2.  **Build Web Assets:**
    ```bash
    npm run build
    ```
3.  **Sync Capacitor:**
    ```bash
    npx cap sync
    ```
4.  **Open Android Studio:**
    ```bash
    npx cap open android
    ```
5.  Run on Emulator or Physical Device.

---

## 6. API & FALLBACKS
The `geminiService.ts` contains a robust "Dual-Mode Engine".
1.  **Online:** Tries to hit Google Gemini API for dynamic, creative content.
2.  **Offline/Quota Exceeded:** Automatically falls back to local dictionaries (`FALLBACK_ADJECTIVES`, `FALLBACK_POSTS`) to ensure the app never crashes, even without internet or API credits.

---

## 7. OFFICIAL BRAND ASSETS
**IMPORTANT:** The following assets must be saved to your project's `/assets` folder before running `npm run generate-icons`.

*   **App Logo (Square):** [Download Logo](https://files.oaiusercontent.com/file-2pW9E1gG6P1gB1qH8vJ4sK7L) -> Save as `assets/logo.png`
*   **Splash Screen (Rectangular):** [Download Splash](https://files.oaiusercontent.com/file-5vK8J2hG7P2gB2qH9vL5sM8N) -> Save as `assets/splash.png`

*Note: If the links above do not work, please use the images attached in the project chat history.*

---

*Est. 2025 // FCX.U // NO REFUNDS*
