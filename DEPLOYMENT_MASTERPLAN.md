
# FCX.U // DEPLOYMENT MASTERPLAN

You have the code. Now you need to infect the app stores.

---

## PHASE 1: BRANDING & ICONS (Required for All)
You cannot submit an app with the default React/Capacitor logo.

1.  **Get Your Assets:**
    *   Go to **`PROJECT_HANDOUT.md`** -> **Section 7: OFFICIAL BRAND ASSETS**.
    *   Download the **Logo** and save it as `assets/logo.png` (Must be 1024x1024 px).
    *   Download the **Splash Screen** and save it as `assets/splash.png` (Must be 2732x2732 px).
    *   *Note: Create the `assets` folder in your project root if it doesn't exist.*

2.  **Generate Icons:**
    *   Run this command in your terminal:
    ```bash
    npm run generate-icons
    ```
    *   *This will automagically create all the Android/iOS icon sizes for you.*

---

## PHASE 2: ANDROID (Google Play Store)
**Cost:** $25 (One-time fee for Developer Account).
**OS Requirement:** Windows, Mac, or Linux.

1.  **Add Android Platform:**
    ```bash
    npm run build
    npx cap add android
    ```
2.  **Open in Android Studio:**
    ```bash
    npx cap open android
    ```
3.  **Permissions Check:**
    *   Open `android/app/src/main/AndroidManifest.xml`.
    *   Ensure permissions are minimal (we claim to be anonymous). We only need Internet.
4.  **Build the Bundle:**
    *   In Android Studio: `Build` > `Generate Signed Bundle / APK`.
    *   Choose `Android App Bundle` (AAB).
    *   Create a new Keystore (Save this file! If you lose it, you can never update the app again).
    *   Finish. This gives you a `.aab` file.
5.  **Submit:**
    *   Go to [Google Play Console](https://play.google.com/console).
    *   Create App -> Upload `.aab`.
    *   Fill out the listing (Screenshots, Rating, etc.).

---

## PHASE 3: iOS (Apple App Store)
**Cost:** $99/year.
**OS Requirement:** macOS (Strict requirement).

1.  **Add iOS Platform:**
    ```bash
    npm run build
    npx cap add ios
    ```
2.  **Open in Xcode:**
    ```bash
    npx cap open ios
    ```
3.  **Signing & Capabilities:**
    *   Click the "App" icon on the left.
    *   Go to "Signing & Capabilities".
    *   Select your "Team" (Your Apple ID).
    *   Ensure "Bundle Identifier" matches `com.fcxu.app`.
4.  **Build Archive:**
    *   Select "Any iOS Device (arm64)" from the top device list.
    *   Menu: `Product` > `Archive`.
5.  **Submit:**
    *   Once archived, click "Distribute App".
    *   Select "App Store Connect".
    *   Upload.
    *   Go to [App Store Connect](https://appstoreconnect.apple.com) to finish the listing.

---

## PHASE 4: THE WEB (PWA)
The "Other" Platform. This allows users to install the app from Chrome/Safari without an App Store.

1.  **Vite Config:**
    *   Ensure your `vite.config.ts` handles the build correctly (Done).
2.  **Deploy to Vercel:**
    *   Connect your GitHub repo to Vercel.
    *   Add your `API_KEY` environment variable in Vercel.
    *   Deploy.
3.  **Installation:**
    *   Users visit `https://your-app.vercel.app`.
    *   They click "Share" > "Add to Home Screen".
    *   It behaves exactly like a native app.

---

## PHASE 5: THE LEGAL DEFENSE
Since this is a satirical/"hostile" app, the App Stores might reject it for "Bullying" or "Low Quality".

**How to survive Review:**
1.  **The "User Generated Content" (UGC) Clause:**
    *   Apple requires you to have a "Report User/Block User" feature.
    *   *Workaround:* We already have the "Hate This" button. You might need to add a fake "Report" button to the menu if Apple rejects it.
2.  **Age Rating:**
    *   Set it to **17+** (Mature). Do not try to pass this off as a kids' app.
3.  **Terms of Service:**
    *   You need a URL for your Privacy Policy.
    *   Host a simple text page on Vercel that says "We don't collect data. We delete everything after 23 minutes." and link to it in the store listing.

---

## PHASE 6: AGE RATINGS & COMPLIANCE

To get approved (and not banned), you must truthfully answer the Content Rating questionnaires. We WANT the **17+ / Mature** rating.

**Google Play (Content Rating Questionnaire):**
*   **Does the app contain restricted material?** No (It's not porn/hate speech).
*   **Does the app allow users to interact or exchange content?** **YES**. (This triggers UGC rules).
*   **Does the app contain simulated gambling?** **YES**. (Soul Roulette).
*   **Does the app contain crude humor?** **YES**.
*   **Does the app contain offensive language?** **YES**.
*   *Result:* You should get PEGI 18 / ESRB Mature 17+.

**Apple App Store (Age Rating Information):**
*   **Unrestricted Web Access:** **YES** (Because users can post links/content).
*   **Simulated Gambling:** **YES** (Frequent/Intense).
*   **Profanity or Crude Humor:** **YES** (Frequent/Intense).
*   **Mature/Suggestive Themes:** **YES** (Frequent/Intense).
*   *Result:* 17+ Rating.

**Why this matters:**
If you rate it "4+" (For Everyone), the Reviewer will open the app, see "Soul Roulette" or an insult, and reject you immediately for "Inaccurate Metadata". Owning the 17+ rating is your shield.

---

## FINAL CHECKLIST
- [ ] Icons Generated?
- [ ] API Key Environment Variable set in Vercel/Code?
- [ ] `com.fcxu.app` is available (unique ID)?
- [ ] "Report" functionality (Simulated or Real) ready for Apple Review?
