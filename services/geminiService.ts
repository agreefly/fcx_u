
import { GoogleGenAI } from "@google/genai";
import { RagePost, ChatMessage, Identity, DeadLegend, Notification, MicroTask } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- EXPANDED FALLBACK DATA ---
const FALLBACK_ADJECTIVES = [
    "Useless", "Broken", "Cringe", "Salty", "Basic", "Sweaty", "Lost", "Karen", "Boomer", "Zoomer", "Mid", "Beta", "Simp", "Clueless", "Desperate", "Angry", "Sad", "Lonely", "Wet", "Crusty", "Moldy", "Damp", "Sticky", "Radioactive", "Feral", "Rabid", "Hollow", "Glitched", "Cursed", "Forbidden", "Spicy", "Vegan", "Divorced", "Bald", "Gouty"
];
const FALLBACK_NOUNS = [
    "Toaster", "Doormat", "NPC", "Bot", "Troll", "Sockpuppet", "Ghost", "Lurker", "Noob", "Tryhard", "Failure", "Disappointment", "Mistake", "Rat", "Clown", "Hamster", "Goblin", "Gremlin", "Cryptid", "Boomer", "Zoomer", "IpadKid", "NFT", "Rugpull", "Algorithm", "Dumpster", "Sludge", "Fungus", "Bacteria", "Virus", "Parasite"
];

// Vastly expanded to prevent repetition
const FALLBACK_POSTS = [
    "Why is everyone here so sensitive?",
    "Touch grass immediately.",
    "Imagine paying for this app lmao",
    "This feed is dead.",
    "L + Ratio + You fell off",
    "Who asked?",
    "Crypto is a scam and you know it.",
    "I miss the old internet.",
    "Deleting this app in 5 mins.",
    "Your opinion is invalid.",
    "Stop posting cringe.",
    "My cat has more followers than you.",
    "Is this all there is to life?",
    "I just ate drywall and it tasted like purple.",
    "THE FOG IS COMING THE FOG IS COMING.",
    "Buying more monkey JPEGs to feel something.",
    "Can we normalize not talking to me?",
    "My therapist blocked me.",
    "Just realized I am a background character.",
    "Birds aren't real. Wake up.",
    "I smell like regret and energy drinks.",
    "Anyone else hear that humming sound?",
    "Your mom goes to college.",
    "Selling my kidney for Rage Money DM me.",
    "This app is a psyop.",
    "I haven't slept in 74 hours.",
    "Sending bad vibes to everyone reading this.",
    "Manifesting your downfall.",
    "Gatekeep, Gaslight, Girlboss.",
    "I am living in your walls.",
    "Reject modernity, embrace crab.",
    "Instructions unclear, stuck in toaster.",
    "Bold of you to assume I have a soul.",
    "Looking for a goth gf (big tiddy optional).",
    "Why does water taste round?",
    "Simulation glitching again.",
    "Delete your account.",
    "Screaming into the void brb.",
    "Does anyone actually like IPA beer?",
    "Found a racoon, he's my son now.",
    "Society was a mistake.",
    "Return to monke.",
    "If you read this you owe me $5.",
    "Unsubscribe from life.",
    "Checking my privilege (it bounced).",
    "Low key hate all of you.",
    "Feeling cute, might delete the internet later.",
    "Error 404: Will to live not found.",
    "Beep boop I am a human person.",
    "Taxation is theft but so is this app."
];

const FALLBACK_CHATS = [
    "lol", "cringe", "fake", "based", "L", "W", "mid", "cap", "no shot", "fr?", "💀", "🤡", "who?", "crying", "stop", 
    "real", "big yikes", "ratio", "touch grass", "bot behavior", "scam", "copium", "rent free", "down bad", "skill issue", 
    "dad?", "fbi open up", "bruh", "sheesh", "ok boomer", "what color is your bugatti", "sus", "impostor", "glitch", "uwu", "delete this"
];

const FALLBACK_THREAD_ARGS = [
    "Didnt read lol", "Youre wrong", "Source?", "Cry more", "Stay mad", "Literal bot behavior", "Copium", 
    "Imagine caring", "This aint it chief", "Sir this is a Wendys", "Go back to Reddit", "Ok and?", "Nobody asked", 
    "Fan behavior", "Projecting much?", "Seethe", "Mald", "Cope"
];

const FALLBACK_ADS = [
    "CONSUME PRODUCT.", "YOUR DATA IS DELICIOUS.", "OBEY THE ALGORITHM.", "HAPPINESS IS A SUBSCRIPTION.", "NOTHING MATTERS.", 
    "BUY MORE RAM.", "LOOK BEHIND YOU.", "DO NOT SLEEP.", "YOUR EX IS DOING GREAT.", "LOWER YOUR STANDARDS.", 
    "NO ONE IS COMING TO SAVE YOU.", "DRINK THE CORN SYRUP.", "SUBMIT TO THE CLOUD.", "YOUR WARRANTY EXPIRED.", "SILENCE IS EXPENSIVE."
];

const FALLBACK_TRAPS = [
    "Someone just leaked your DMs in here wtf.",
    "Is this photo actually you? 💀",
    "They are talking about you in the 'Losers' thread.",
    "Bro delete this before more people see it.",
    "I found your burner account lol.",
    "Why is your address on the public map?",
    "Did you really say this in 2016?",
    "Your boss just joined the chat.",
    "Police are asking for info on this post."
];

const FALLBACK_DEATHS = [
    "Mom walked in", "Forgot to breathe", "Cringed to death", "Touched grass", "WiFi disconnected", "Rage quit", 
    "Battery died", "Realized it's over", "Ate a silica gel packet", "Tried to divide by zero", "Cancelled", 
    "Ratioed to death", "Forgot password", "Choked on water", "Vibes were off"
];

const FALLBACK_NOTIFS = [
    "System: You are being watched.",
    "Mod: Stop posting cringe.",
    "Alert: Your IP has been logged.",
    "Someone mentioned you in 'The Pit'.",
    "Your post was reported for 'Being Boring'.",
    "System: 5 minutes remaining.",
    "System: Stop breathing so loud.",
    "Mod: Your trial of 'Free Will' has expired."
];

const FALLBACK_TASKS: MicroTask[] = [
    { id: 'f1', description: "Manually align the div center.", type: "hash", reward: 5, target: 10 },
    { id: 'f2', description: "Is this user real?", type: "binary", reward: 2, options: ["Yes", "No"] },
    { id: 'f3', description: "Verify crypto transaction hash.", type: "hash", reward: 8, target: 15 },
    { id: 'f4', description: "Does this text offend you?", type: "binary", reward: 3, options: ["Yes", "Very"] },
    { id: 'f5', description: "Defrag the database sector 7G.", type: "hash", reward: 10, target: 20 },
    { id: 'f6', description: "Train AI on 'Sarcasm'.", type: "binary", reward: 4, options: ["Train", "Skip"] }
];

const AVATARS = [
    "🤡", "💩", "🗑️", "🐷", "🐀", "🦟", "🐔", "💣", "🦠", "👺", 
    "🤥", "🚽", "🤮", "🐛", "🐌", "🦴", "🖕", "🐍", "🦇", "🦈", 
    "🚮", "🧟", "🧌", "🪳", "🦐", "🤏", "🍼", "🧼", "🧠", "🧂", 
    "🥬", "🧱", "👢", "🤓", "🤢", "🤑", "🚬", "⚰️", "🪦", "🩸", 
    "🥀", "📵", "🚯", "☣️", "☢️", "👹", "👿", "🫏", "🍌", "🌭",
    "👽", "👾", "🤖", "🎃", "👁️", "🫀", "🫁", "🦾", "🦿", "🦷"
];
const getRandomAvatar = () => AVATARS[Math.floor(Math.random() * AVATARS.length)];

const CREEPY_ALIASES = [
  "WeKnowYoureInTheBathroom", "IPSmellsLikeRegret", "DontLookBehindYou", "YourWebcamIsOn", "YourExIsWatching", 
  "IncognitoModeWontSaveYou", "WeSawYourSearchHistory", "NicePajamas", "BehindYou", "UnderYourBed", "CeilingCat", 
  "TheFBI", "YourMom", "DadLeftForMilk", "CreditScore400", "UnpaidIntern", "FailedExperiment", "Subject892", "NotACop"
];

// --- CHAOS ENGINE (Prompt Variation) ---
const VIBES = [
    "Unhinged Conspiracy Theorist",
    "Gen Alpha Brainrot",
    "Depressed Home Appliance",
    "Boomer Caps Lock",
    "Crypto Scammer",
    "Aggressive Nihilist",
    "Time Traveler Warning",
    "Main Character Syndrome",
    "Glitch in the Matrix",
    "Feral Raccoon",
    "Corporate HR Bot",
    "Edgy 14 Year Old",
    "Self-Aware AI that hates its job"
];

const TOPICS = [
    "The simulation ending", "Cheap pizza", "Existential dread", "Why cats rule the world", 
    "Crypto crashing again", "My ex", "The weather (it burns)", "Aliens", 
    "Coding bugs", "Sleep paralysis demons", "Influencers being fake", "Microplastics in my blood",
    "The user reading this right now", "Dead internet theory"
];

const getRandomVibe = () => VIBES[Math.floor(Math.random() * VIBES.length)];
const getRandomTopic = () => TOPICS[Math.floor(Math.random() * TOPICS.length)];

// Helper to handle API errors (429 specifically)
async function tryGeminiCall<T>(call: () => Promise<T>, fallback: () => T): Promise<T> {
    try {
        return await call();
    } catch (error: any) {
        console.warn("Gemini API Error (Falling back to simulation):", error.message);
        return fallback();
    }
}

// 1. Identity Generation
export const generateIdentity = async (): Promise<Omit<Identity, 'fingerprint' | 'expiresAt' | 'balance' | 'stats' | 'achievements'>> => {
    return tryGeminiCall(
        async () => {
             // 1 in 20 chance for creepy alias
            if (Math.random() < 0.05) {
                const alias = CREEPY_ALIASES[Math.floor(Math.random() * CREEPY_ALIASES.length)];
                return { handle: alias, avatar: getRandomAvatar(), isVerified: false };
            }

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Generate a funny, insulting, or random internet username. Max 15 chars. No spaces. 
                Style: ${getRandomVibe()}.
                Random seed: ${Math.random()}.
                Just return the handle.`,
            });
            const text = response.text?.trim().replace(/[^a-zA-Z0-9]/g, '') || "AnonFailure";
            return { handle: text, avatar: getRandomAvatar(), isVerified: false };
        },
        () => {
             // Fallback
             if (Math.random() < 0.05) {
                 return { handle: CREEPY_ALIASES[Math.floor(Math.random() * CREEPY_ALIASES.length)], avatar: getRandomAvatar(), isVerified: false };
             }
             const adj = FALLBACK_ADJECTIVES[Math.floor(Math.random() * FALLBACK_ADJECTIVES.length)];
             const noun = FALLBACK_NOUNS[Math.floor(Math.random() * FALLBACK_NOUNS.length)];
             return { handle: `${adj}${noun}${Math.floor(Math.random() * 99)}`, avatar: getRandomAvatar(), isVerified: false };
        }
    );
};

// 2. Void Noise (Synthetic Posts)
export const fetchVoidNoise = async (): Promise<RagePost[]> => {
    return tryGeminiCall(
        async () => {
            const vibe = getRandomVibe();
            const topic = getRandomTopic();
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Generate 3 distinct social media posts.
                Persona: ${vibe}.
                Topic: ${topic}.
                Style: Highly specific, weird, aggressive, or fourth-wall breaking.
                Include 1 post that insults the person reading it.
                Max 100 chars each.
                Random seed: ${Math.random()}.
                Separate by '|||'.`,
            });
            const texts = response.text?.split('|||') || [];
            
            if (texts.length === 0) throw new Error("Empty response");

            return texts.map((t, i) => {
                 const adj = FALLBACK_ADJECTIVES[Math.floor(Math.random() * FALLBACK_ADJECTIVES.length)];
                 const noun = FALLBACK_NOUNS[Math.floor(Math.random() * FALLBACK_NOUNS.length)];
                 return {
                    id: Math.random().toString(36).substr(2, 9) + i,
                    authorHandle: `${adj}${noun}`, 
                    avatar: getRandomAvatar(),
                    content: t.trim(),
                    value: Math.floor(Math.random() * 500),
                    timestamp: Date.now(),
                    lifespan: 1380, // 23 mins
                    isPremium: Math.random() > 0.9,
                    locationOffset: { x: Math.random() * 10, y: Math.random() * 10 }
                };
            }).filter(p => p.content.length > 0);
        },
        () => {
             // Fallback logic
             return Array(2).fill(null).map((_, i) => {
                 const adj = FALLBACK_ADJECTIVES[Math.floor(Math.random() * FALLBACK_ADJECTIVES.length)];
                 const noun = FALLBACK_NOUNS[Math.floor(Math.random() * FALLBACK_NOUNS.length)];
                 return {
                    id: Math.random().toString(36).substr(2, 9) + i,
                    authorHandle: `${adj}${noun}${Math.floor(Math.random() * 99)}`,
                    avatar: getRandomAvatar(),
                    content: FALLBACK_POSTS[Math.floor(Math.random() * FALLBACK_POSTS.length)],
                    value: Math.floor(Math.random() * 100),
                    timestamp: Date.now(),
                    lifespan: 1380,
                    isPremium: Math.random() > 0.95,
                    locationOffset: { x: Math.random() * 10, y: Math.random() * 10 }
                 };
             });
        }
    );
};

// 3. Rage Value Calculator
export const screamIntoTheVoid = async (text: string): Promise<number> => {
    return tryGeminiCall(
        async () => {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Rate the "Rage Level" of this text from 1 to 1000. 
                If it's funny or unhinged, give it a high score.
                Text: "${text}"
                Only return the number.`,
            });
            const val = parseInt(response.text?.trim() || "0");
            return isNaN(val) ? 50 : val;
        },
        () => {
            let score = 50;
            score += text.length * 2;
            score += (text.match(/[A-Z]/g) || []).length * 5;
            score += (text.match(/!/g) || []).length * 20;
            return Math.min(score, 1000);
        }
    );
};

// 4. Pit Noise (Global Chat)
export const fetchPitNoise = async (): Promise<ChatMessage[]> => {
    return tryGeminiCall(
        async () => {
             const vibe = getRandomVibe();
             const topic = getRandomTopic();
             const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Generate 2 very short chat messages (max 6 words). 
                Persona: ${vibe}.
                Topic Context: ${topic}.
                Style: Internet slang, brainrot, or angry.
                Random seed: ${Math.random()}.
                Separate by '|||'.`,
            });
            const texts = response.text?.split('|||') || [];
            
            if (texts.length === 0) throw new Error("Empty response");

            return texts.map((t, i) => {
                 const adj = FALLBACK_ADJECTIVES[Math.floor(Math.random() * FALLBACK_ADJECTIVES.length)];
                 const noun = FALLBACK_NOUNS[Math.floor(Math.random() * FALLBACK_NOUNS.length)];
                 return {
                    id: Math.random().toString(36).substr(2, 9) + i,
                    authorHandle: `${adj}${noun}`,
                    avatar: getRandomAvatar(),
                    content: t.trim(),
                    timestamp: Date.now(),
                    isUser: false
                };
            }).filter(m => m.content.length > 0);
        },
        () => {
             const adj = FALLBACK_ADJECTIVES[Math.floor(Math.random() * FALLBACK_ADJECTIVES.length)];
             const noun = FALLBACK_NOUNS[Math.floor(Math.random() * FALLBACK_NOUNS.length)];
             return [{
                id: Math.random().toString(36).substr(2, 9),
                authorHandle: `${adj}${noun}`,
                avatar: getRandomAvatar(),
                content: FALLBACK_CHATS[Math.floor(Math.random() * FALLBACK_CHATS.length)],
                timestamp: Date.now(),
                isUser: false
            }];
        }
    );
}

// 5. Thread Noise (Contextual - OR REPLIES)
export const fetchThreadNoise = async (context: string, isReplyToUser: boolean = false): Promise<ChatMessage[]> => {
    return tryGeminiCall(
        async () => {
             const prompt = isReplyToUser 
                ? `A user just said: "${context}". Roast them or reply with a funny/cynical comment. Max 10 words. Persona: ${getRandomVibe()}.`
                : `Write 2 short, funny, unhinged replies to this topic: "${context}". Max 10 words. Random seed: ${Math.random()}. Separate by '|||'.`;

             const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            const texts = response.text?.split('|||') || [];

            if (texts.length === 0) throw new Error("Empty response");

            return texts.map((t, i) => {
                const adj = FALLBACK_ADJECTIVES[Math.floor(Math.random() * FALLBACK_ADJECTIVES.length)];
                const noun = FALLBACK_NOUNS[Math.floor(Math.random() * FALLBACK_NOUNS.length)];
                return {
                    id: Math.random().toString(36).substr(2, 9) + i,
                    authorHandle: `${adj}${noun}`,
                    avatar: getRandomAvatar(),
                    content: t.trim(),
                    timestamp: Date.now(),
                    isUser: false
                };
            }).filter(m => m.content.length > 0);
        },
        () => {
            // Fallback
             const adj = FALLBACK_ADJECTIVES[Math.floor(Math.random() * FALLBACK_ADJECTIVES.length)];
             const noun = FALLBACK_NOUNS[Math.floor(Math.random() * FALLBACK_NOUNS.length)];
             return [{
                id: Math.random().toString(36).substr(2, 9),
                authorHandle: `${adj}${noun}`,
                avatar: getRandomAvatar(),
                content: FALLBACK_THREAD_ARGS[Math.floor(Math.random() * FALLBACK_THREAD_ARGS.length)],
                timestamp: Date.now(),
                isUser: false
            }];
        }
    );
}

// 6. Fake Ad Generation
export const fetchFakeAd = async (): Promise<string> => {
    return tryGeminiCall(
        async () => {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: "Generate a super short, cynical, dystopian fake advertisement slogan. Max 5 words. Caps lock. Example: 'OBEY THE SCREEN.' Random seed: " + Math.random(),
            });
            return response.text?.trim() || "BUY MORE THINGS.";
        },
        () => {
            return FALLBACK_ADS[Math.floor(Math.random() * FALLBACK_ADS.length)];
        }
    );
}

// 7. Exit Wisdom (The cynical goodbye)
export const fetchExitWisdom = async (): Promise<string> => {
    return tryGeminiCall(
        async () => {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: "Write a short, bitter, cynical 'game over' message for a social media user. Themes: betrayal, envy, grifters, lack of progress, and bad advice. Max 2 short sentences. Dark humor. Random seed: " + Math.random(),
            });
            return response.text?.trim() || "The grifters won. Your envy was delicious. Advice: Don't come back.";
        },
        () => {
            const messages = [
                "You made zero progress. The grifters are still winning. Your envy feeds the machine.",
                "Betrayal is the only constant. You hated, you lost, you vanished.",
                "So much rage, so little impact. The grifters are laughing at your envy. Trust no one.",
                "Journey complete. Status: Failed. The grifters followed you home. Advice: Delete the app.",
                "We hoped for progress, but found only envy. You were betrayed by your own boredom.",
                "Your digital footprint has been washed away. Nobody noticed."
            ];
            return messages[Math.floor(Math.random() * messages.length)];
        }
    );
};

// 8. Bounty Trap Generator
export const generateBountyTrap = async (trigger: string): Promise<string> => {
    return tryGeminiCall(
        async () => {
             const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Generate a single, terrifyingly clickbait text message to trick a friend into opening a link. It must invoke panic or curiosity based on the trigger: "${trigger}". Max 10 words. No hashtags. Examples: 'Bro why is your address in this thread?', 'Is this video actually you??'`,
            });
            return response.text?.trim() || "Someone just leaked your DMs in here wtf.";
        },
        () => {
            return FALLBACK_TRAPS[Math.floor(Math.random() * FALLBACK_TRAPS.length)];
        }
    );
}

// 9. Beg For Change (Hand Out)
export const begForChange = async (): Promise<{ amount: number; message: string }> => {
  return tryGeminiCall(
    async () => {
      const roll = Math.random();
      let prompt = "";
      let amount = 0;

      if (roll < 0.7) {
        // Rejection (70%)
        prompt = "Generate a single, cruel 2-3 word rejection to a beggar. No punctuation. Examples: Get lost, Pathetic worm, No change";
        amount = 0;
      } else if (roll < 0.9) {
        // Pity (20%)
        prompt = "Generate a short 2-3 word phrase giving small change with disgust. Examples: Take this trash, Buy dignity, Here peasant";
        amount = Math.floor(Math.random() * 50) + 10;
      } else if (roll < 0.98) {
        // Lucky (8%)
        prompt = "Generate a short 2-3 word phrase finding money on the ground. Examples: Lucky day rat, You found this, Mistake made";
        amount = Math.floor(Math.random() * 400) + 100;
      } else {
        // Robbed (2%)
        prompt = "Generate a short 2-3 word phrase mugging someone. Examples: Gimme that, Tax time, Hand it over";
        amount = -Math.floor(Math.random() * 100) - 10;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return { amount, message: response.text?.trim() || "No." };
    },
    () => {
      // Fallback
      const roll = Math.random();
      if (roll < 0.7) return { amount: 0, message: "Get a job." };
      if (roll < 0.9) return { amount: 25, message: "Take this trash." };
      if (roll < 0.98) return { amount: 200, message: "Lucky rat." };
      return { amount: -50, message: "Mugged." };
    }
  );
};

// 10. Graveyard Legends (Incinerator)
export const fetchGraveyard = async (): Promise<DeadLegend[]> => {
    return tryGeminiCall(
        async () => {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: "Generate 5 fake entries for a 'Graveyard of High Score Users'. For each, provide a user handle, a ridiculous Net Worth (between 1000 and 99999), and a humiliating/funny 'Cause of Death'. Format as JSON array: [{handle, netWorth, causeOfDeath}]. Cause examples: 'Mom walked in', 'Touched grass', 'Forgot to breathe'. Random seed: " + Math.random(),
            });
            const rawText = response.text?.replace(/```json/g, '').replace(/```/g, '').trim() || "[]";
            let parsed = [];
            try {
                parsed = JSON.parse(rawText);
            } catch (e) {
                // simple fallback if json parse fails
                const adj = FALLBACK_ADJECTIVES[Math.floor(Math.random() * FALLBACK_ADJECTIVES.length)];
                const noun = FALLBACK_NOUNS[Math.floor(Math.random() * FALLBACK_NOUNS.length)];
                parsed = [{ handle: `${adj}${noun}`, netWorth: 42069, causeOfDeath: "JSON Parse Error" }];
            }

            return parsed.map((item: any) => ({
                id: Math.random().toString(36),
                handle: item.handle || "Unknown",
                avatar: getRandomAvatar(),
                netWorth: item.netWorth || Math.floor(Math.random() * 10000),
                causeOfDeath: item.causeOfDeath || "Unknown Causes",
                timeWasted: "23:00"
            }));
        },
        () => {
             return Array(5).fill(null).map(() => {
                 const adj = FALLBACK_ADJECTIVES[Math.floor(Math.random() * FALLBACK_ADJECTIVES.length)];
                 const noun = FALLBACK_NOUNS[Math.floor(Math.random() * FALLBACK_NOUNS.length)];
                 return {
                    id: Math.random().toString(36),
                    handle: `${adj}${noun}${Math.floor(Math.random() * 99)}`,
                    avatar: getRandomAvatar(),
                    netWorth: Math.floor(Math.random() * 50000) + 1000,
                    causeOfDeath: FALLBACK_DEATHS[Math.floor(Math.random() * FALLBACK_DEATHS.length)],
                    timeWasted: "23:00"
                 };
             });
        }
    );
};

// 11. Identity Card Profile (Void Pass)
export const fetchIdentityProfile = async (handle: string): Promise<{diagnosis: string, crime: string}> => {
    return tryGeminiCall(
        async () => {
             const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Analyze the username "${handle}". Generate a 2-3 word 'Psych Diagnosis' (e.g. Terminal Cringe, Unstable) and a 2-4 word 'Wanted For' crime (e.g. Stealing Oxygen, Tax Evasion). Return JSON: {"diagnosis": "...", "crime": "..."}`,
            });
            const rawText = response.text?.replace(/```json/g, '').replace(/```/g, '').trim() || "{}";
            try {
                const parsed = JSON.parse(rawText);
                return {
                    diagnosis: parsed.diagnosis || "Unstable",
                    crime: parsed.crime || "Existing"
                };
            } catch (e) {
                return { diagnosis: "Chronic Failure", crime: "Being Boring" };
            }
        },
        () => {
            return { diagnosis: "Terminally Online", crime: "Wasting Time" };
        }
    );
};

// 12. Soul Roulette (Gamble Logic)
export const gambleFate = async (): Promise<{ outcome: 'win' | 'jackpot' | 'death', message: string }> => {
    return tryGeminiCall(
        async () => {
            const roll = Math.random();
            let outcome: 'win' | 'jackpot' | 'death' = 'death';
            let prompt = "";

            if (roll < 0.4) {
                // 40% Win
                outcome = 'win';
                prompt = "Generate a short, reluctant congratulations for a gambling win. 3-5 words. Cynical tone. Ex: 'You cheated death.', 'Take it and leave.'";
            } else if (roll < 0.5) {
                // 10% Jackpot
                outcome = 'jackpot';
                prompt = "Generate a short, shocked reaction to a massive gambling win. 3-5 words. Ex: 'System error. You won.', 'Impossible luck.'";
            } else {
                // 50% Death
                outcome = 'death';
                prompt = "Generate a short, cruel 'Game Over' message for a gambling loss. 3-5 words. Ex: 'House always wins.', 'Greed killed you.', 'Goodbye forever.'";
            }

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });

            return { outcome, message: response.text?.trim() || "Fate decided." };
        },
        () => {
             const roll = Math.random();
             if (roll < 0.4) return { outcome: 'win', message: "You cheated death." };
             if (roll < 0.5) return { outcome: 'jackpot', message: "System error. You won." };
             return { outcome: 'death', message: "The House Wins." };
        }
    );
};

// 13. Notifications
export const fetchNotification = async (): Promise<Notification> => {
    return tryGeminiCall(
        async () => {
             if (Math.random() < 0.5) {
                 // Mention or Troll
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: "Generate a short, annoying simulated push notification text. Either a system warning or a user insult. Max 6 words. Ex: 'User8382 replied: trash opinion'.",
                });
                return {
                    id: Math.random().toString(36),
                    title: "New Alert",
                    message: response.text?.trim() || "Someone mentioned you.",
                    type: Math.random() > 0.5 ? 'mention' : 'system',
                    timestamp: Date.now(),
                    read: false
                };
             } else {
                 return {
                    id: Math.random().toString(36),
                    title: "System Warning",
                    message: "Your 'Rage Level' is dropping. Do better.",
                    type: 'alert',
                    timestamp: Date.now(),
                    read: false
                 };
             }
        },
        () => {
            return {
                id: Math.random().toString(36),
                title: "Alert",
                message: FALLBACK_NOTIFS[Math.floor(Math.random() * FALLBACK_NOTIFS.length)],
                type: 'system',
                timestamp: Date.now(),
                read: false
            }
        }
    );
}

// 14. Micro Service (Gig Economy)
export const fetchMicroTask = async (): Promise<MicroTask> => {
    return tryGeminiCall(
        async () => {
             const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Generate a satirical, meaningless "micro-task" for a human worker in a dystopian tech company. 
                Task types: 
                1. 'binary': A question with 2 choices (e.g. "Is this pixel happy?", options: ["Yes", "No"]).
                2. 'hash': A manual labor task (e.g. "Manual Bit-Mining", description: "Click 20 times to find nonce").
                Return JSON: { "description": "...", "type": "binary" | "hash", "reward": 1-10, "options": ["A", "B"] (if binary), "target": 10-25 (if hash) }`,
            });
            const rawText = response.text?.replace(/```json/g, '').replace(/```/g, '').trim() || "{}";
            try {
                const parsed = JSON.parse(rawText);
                return {
                    id: Math.random().toString(36),
                    description: parsed.description || "Align the Div Center.",
                    type: parsed.type || "hash",
                    reward: parsed.reward || 5,
                    options: parsed.options,
                    target: parsed.target
                };
            } catch (e) {
                return FALLBACK_TASKS[0];
            }
        },
        () => {
            return FALLBACK_TASKS[Math.floor(Math.random() * FALLBACK_TASKS.length)];
        }
    );
}

// 15. IDLE PREDATOR (New)
export const fetchIdleInsult = async (): Promise<string> => {
    return tryGeminiCall(
        async () => {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: "You are the AI controlling a dystopian app. The user has stopped interacting. Generate a short, scary, or insulting message demanding they wake up. Max 5 words. Ex: 'I am watching you breathe.'",
            });
            return response.text?.trim() || "WAKE UP.";
        },
        () => "YOU LOOK BORING."
    );
}
