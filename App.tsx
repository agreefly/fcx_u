

import React, { useState, useEffect, useRef } from 'react';
import { RagePost, Identity, ChatMessage, DeadLegend, StoreItem, Achievement, Notification } from './types';
import RagePostCard from './components/ServiceCard';
import MicroServiceModal from './components/MicroService';
import { generateIdentity, fetchVoidNoise, screamIntoTheVoid, fetchPitNoise, fetchThreadNoise, fetchFakeAd, fetchExitWisdom, generateBountyTrap, begForChange, fetchGraveyard, fetchIdentityProfile, gambleFate, fetchNotification, fetchIdleInsult } from './services/geminiService';
import { isMultiplayerEnabled, subscribeToPit, sendRealMessage, fetchRecentMessages, subscribeToVoid, postToRealVoid } from './services/supabase';
import { Skull, Flame, EyeOff, Lock, AlertTriangle, ArrowRight, Check, Copy, MessageSquare, Radio, Send, ArrowLeft, CornerUpLeft, Hash, X, Users, UserPlus, Globe, ChevronLeft, Menu, Megaphone, DollarSign, Clock, TrendingUp, RefreshCw, FileWarning, ShieldAlert, Timer, Ban, Crosshair, Target, Share2, Hand, Ghost, ScanFace, QrCode, Dices, ShoppingCart, BadgeCheck, Loader2, Heart, Coffee, Bell, PlusCircle, Trophy, Image as ImageIcon, Sun, Moon, Flag, Filter, Cpu, Wifi, WifiOff, Grip, Zap } from 'lucide-react';

// Union type for the Thread Header
type PitContext = RagePost | ChatMessage;

// Helper for static rooms to behave like contexts
interface StaticRoom {
  id: string;
  name: string;
  avatar: string;
  description: string;
}

// Custom Pit definition
interface CustomPit {
    id: string;
    name: string;
    description: string;
    expiresAt: number;
}

const STATIC_ROOMS: StaticRoom[] = [
  // MORNING REGRET
  { id: 'room_snooze', name: 'Snoozed14Times', avatar: '⏰', description: 'Why are we awake?' },
  { id: 'room_caffeine', name: 'IcedCoffeeAnxiety', avatar: '🧋', description: 'Palpitations are cardio.' },
  { id: 'room_mirror', name: 'LookingUglyToday', avatar: '🪞', description: 'Body dysmorphia check.' },
  
  // WORK / SCHOOL PURGATORY
  { id: 'room_pretend', name: 'PretendingToWork', avatar: '👨‍💻', description: 'Alt-tabbing when boss walks by.' },
  { id: 'room_toilet', name: 'PaidToPoop', avatar: '🚽', description: 'Hiding in the stall.' },
  { id: 'room_email', name: 'PerMyLastEmail', avatar: '📧', description: 'Passive aggressive warfare.' },
  { id: 'room_imposter', name: 'ImposterSyndrome', avatar: '🤡', description: 'I have no skills.' },

  // MID-DAY DELUSIONS
  { id: 'room_impulse', name: 'SpendingMoneyIDontHave', avatar: '💸', description: 'Klarna is my best friend.' },
  { id: 'room_diet', name: 'DietStartedTomorrow', avatar: '🍔', description: 'Eating garbage again.' },
  { id: 'room_ex', name: 'CheckingMyExsStory', avatar: '👀', description: 'Pain shopping.' },

  // EVENING ROT
  { id: 'room_flags', name: 'IgnoringRedFlags', avatar: '🚩', description: 'I can fix them.' },
  { id: 'room_text', name: 'HeDidntTextBack', avatar: '📱', description: 'Overanalyzing punctuation.' },
  { id: 'room_bed', name: 'BedRottingCentral', avatar: '🛏️', description: 'Horizontal life style.' },
  
  // 3AM CRISIS
  { id: 'room_awkward', name: 'ThatOneAwkwardMemory', avatar: '🧠', description: 'Replaying 2014 mistakes.' },
  { id: 'room_exist', name: 'ExistentialDreadLive', avatar: '🕳️', description: 'We are dust.' },
  { id: 'room_insomnia', name: 'TheDemonInTheCorner', avatar: '👹', description: 'Sleep paralysis demons.' },
  { id: 'room_motivation', name: '3AMMotivation', avatar: '💪', description: 'Gonna change my life tmrw (lie).' },
  
  // PERMANENT MOODS
  { id: 'room_grass', name: 'TouchGrassClub', avatar: '🌱', description: 'We refuse.' },
  { id: 'room_therapy', name: 'TherapyIsExpensive', avatar: '💊', description: 'Meme dumping instead.' },
  { id: 'room_cancel', name: 'CancelledByAll', avatar: '🚫', description: 'Safety for the problematic.' }
];

const DONATION_TIERS: StoreItem[] = [
    { id: 'tier_1', name: 'Server Hamster Food', description: 'Thanks for keeping the lights on. Have some credits.', price: '$1.00', effect: 'currency', amount: 500 },
    { id: 'tier_2', name: 'Caffeine Injection', description: 'Fueling our bad coding habits. You rock.', price: '$5.00', effect: 'currency', amount: 5000 },
    { id: 'tier_3', name: 'Rent Money', description: 'We might actually survive this month. +15 Mins Life.', price: '$10.00', effect: 'time', amount: 15 },
    { id: 'tier_4', name: 'Bad Financial Advice', description: 'You clearly have too much money. Here is a Blue Check.', price: '$20.00', effect: 'status' }
];

const ACHIEVEMENTS_LIST: Achievement[] = [
    { id: 'ach_yap', name: 'Yap God', icon: '🗣️', description: 'Created 5 Posts.' },
    { id: 'ach_whale', name: 'The Whale', icon: '🐋', description: 'Spent $500 Rage Money.' },
    { id: 'ach_toxic', name: 'Radioactive', icon: '☢️', description: 'Hated 5 Posts.' },
    { id: 'ach_survivor', name: 'Cockroach', icon: '🪳', description: 'Survived 10 Minutes.' }
];

const GLITCH_IMAGES = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnZ4cmU3cWc5Z3c5cWc5Z3c5cWc5Z3c5cWc5ZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26AHvcW0LBkuLI41i/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnZ4cmU3cWc5Z3c5cWc5Z3c5cWc5Z3c5cWc5ZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0HlO4p8jV9z1j9zW/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnZ4cmU3cWc5Z3c5cWc5Z3c5cWc5Z3c5cWc5ZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKrEzvJbsBAudFi/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnZ4cmU3cWc5Z3c5cWc5Z3c5cWc5Z3c5cWc5ZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xT9Igk31elskp2F2lG/giphy.gif"
];

function isRagePost(item: PitContext): item is RagePost {
  return (item as RagePost).value !== undefined;
}

// --- SUB COMPONENTS ---

const IdlePredator = ({ onWakeUp }: { onWakeUp: () => void }) => {
    const [insult, setInsult] = useState("WAKE UP.");
    
    useEffect(() => {
        fetchIdleInsult().then(setInsult);
        // Haptic feedback loop
        const interval = setInterval(() => {
            if (navigator.vibrate) navigator.vibrate(50);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 z-[100] bg-red-600 flex flex-col items-center justify-center p-6 text-center animate-pulse cursor-pointer" onClick={onWakeUp}>
            <div className="text-9xl mb-4">👁️</div>
            <h1 className="text-4xl md:text-6xl font-black text-black uppercase tracking-tighter mb-4 glitch-text">{insult}</h1>
            <p className="text-black font-mono text-xl bg-white px-4 py-2 uppercase font-bold">Click to Survive (-$10)</p>
        </div>
    );
};

// ... (Rest of existing sub-components: AgeGate, ReportModal, EgoTicker, LandingPage, DeathScreen, VoidPassModal, BountyModal, CreatePitModal, GraveyardModal, DonationModal, GambleModal remain UNCHANGED) ...
const AgeGate = ({ onVerify }: { onVerify: () => void }) => (
  <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4">
    <div className="max-w-md w-full border border-zinc-800 p-8 text-center space-y-6">
      <h1 className="text-4xl font-black text-white tracking-tighter">FCX.U</h1>
      <p className="text-zinc-500 font-mono text-sm uppercase">
        Warning: content contains cynicism, brainrot, and existential dread.
      </p>
      <div className="flex gap-4">
        <button onClick={() => window.location.href = 'https://google.com'} className="flex-1 py-4 border border-zinc-800 text-zinc-500 hover:bg-zinc-900 uppercase font-bold text-xs">
          I am a child
        </button>
        <button onClick={onVerify} className="flex-1 py-4 bg-white text-black hover:bg-zinc-200 uppercase font-bold text-xs">
          Enter Decay
        </button>
      </div>
    </div>
  </div>
);

const ReportModal = ({ onClose, onSubmit }: { onClose: () => void, onSubmit: () => void }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
    <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-6 max-w-sm w-full space-y-4">
      <h3 className="font-bold text-lg flex items-center gap-2 text-slate-900 dark:text-white"><Flag className="w-5 h-5" /> Report Content</h3>
      <p className="text-sm text-zinc-500">Why are you being a snitch?</p>
      <div className="space-y-2">
        <button onClick={onSubmit} className="w-full text-left p-3 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm">It's too cringe</button>
        <button onClick={onSubmit} className="w-full text-left p-3 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm">I'm in this picture and I don't like it</button>
        <button onClick={onSubmit} className="w-full text-left p-3 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm">It's actually illegal</button>
      </div>
      <button onClick={onClose} className="w-full py-2 text-zinc-400 hover:text-black dark:hover:text-white uppercase text-xs font-bold">Cancel</button>
    </div>
  </div>
);

const EgoTicker = ({ identity, onSpend }: { identity: Identity, onSpend: (n: number) => boolean }) => {
    const [ad, setAd] = useState("LOADING CONSUMER PROGRAMMING...");
    
    useEffect(() => {
        fetchFakeAd().then(setAd);
        const interval = setInterval(async () => {
            const newAd = await fetchFakeAd();
            setAd(newAd);
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-black text-white overflow-hidden py-1 border-b border-zinc-800 flex relative">
            <div className="animate-marquee whitespace-nowrap font-mono text-[10px] uppercase tracking-widest flex gap-8 px-4">
                <span className="text-red-500 font-bold">LIVE:</span>
                <span>{ad}</span>
                <span className="text-zinc-500">|</span>
                <span>NET WORTH: ${identity.balance}</span>
                <span className="text-zinc-500">|</span>
                <span>RAGE SPENT: {identity.stats.rageSpent}</span>
                <span className="text-zinc-500">|</span>
                <span>TIME WASTED: {identity.stats.timeAlive}s</span>
                <span className="text-zinc-500">|</span>
                <span className="text-yellow-500">BUY BITCOIN (Just Kidding)</span>
            </div>
        </div>
    );
};

const LandingPage = ({ onEnter, bannedUntil, isLoading }: { onEnter: () => void, bannedUntil: number | null, isLoading: boolean }) => (
  <div className="min-h-screen bg-slate-50 dark:bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-500 via-zinc-900 to-black"></div>
      <div className="z-10 text-center space-y-8 max-w-lg w-full">
          <div className="space-y-2">
             <div className="inline-block p-2 bg-black dark:bg-white text-white dark:text-black font-mono text-xs font-bold uppercase tracking-widest mb-4">
                 Beta v0.9.4 (The Predator Update)
             </div>
             <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white mb-2">
                 FCX.U
             </h1>
             <p className="text-xl md:text-2xl font-light text-zinc-500 tracking-tight">
                 The Social Network for <span className="text-red-500 font-bold underline decoration-wavy">Nobody.</span>
             </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-left p-6 border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
             <div className="space-y-1">
                 <h3 className="font-bold text-sm uppercase text-slate-900 dark:text-white">Ephemeral</h3>
                 <p className="text-xs text-zinc-500">Everything deletes in 23 minutes.</p>
             </div>
             <div className="space-y-1">
                 <h3 className="font-bold text-sm uppercase text-slate-900 dark:text-white">Hostile</h3>
                 <p className="text-xs text-zinc-500">If you stop scrolling, we take your money.</p>
             </div>
             <div className="space-y-1">
                 <h3 className="font-bold text-sm uppercase text-slate-900 dark:text-white">Pointless</h3>
                 <p className="text-xs text-zinc-500">Points do nothing. Win anyway.</p>
             </div>
             <div className="space-y-1">
                 <h3 className="font-bold text-sm uppercase text-slate-900 dark:text-white">Unstable</h3>
                 <p className="text-xs text-zinc-500">The UI is glitching. It's a feature.</p>
             </div>
          </div>

          {bannedUntil ? (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-500 font-mono text-center animate-pulse">
                  <h3 className="font-bold text-lg mb-1">YOU DIED</h3>
                  <p className="text-xs uppercase">Respawn available in {Math.ceil((bannedUntil - Date.now()) / 1000)}s</p>
              </div>
          ) : (
              <button 
                  onClick={onEnter} 
                  disabled={isLoading}
                  className="w-full group relative overflow-hidden bg-slate-900 dark:bg-white text-white dark:text-black font-bold py-5 px-8 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
              >
                  <span className="relative z-10 flex items-center justify-center gap-2 uppercase tracking-widest">
                      {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Connect <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>}
                  </span>
              </button>
          )}
          
          <div className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono">
              By entering, you agree that nothing matters.
          </div>
      </div>
  </div>
);

const DeathScreen = ({ stats, advice, onRespawn }: { stats: any, advice: string, onRespawn: () => void }) => (
    <div className="fixed inset-0 z-50 bg-red-600 flex flex-col items-center justify-center text-white p-6 text-center animate-in fade-in duration-1000">
        <Skull className="w-24 h-24 mb-6 animate-pulse" />
        <h1 className="text-6xl font-black uppercase tracking-tighter mb-4">Wasted</h1>
        <p className="font-mono text-xl max-w-md mb-8 leading-relaxed bg-black/20 p-4 backdrop-blur-sm border border-white/20">
            "{advice}"
        </p>
        {stats && (
            <div className="grid grid-cols-2 gap-8 mb-12 font-mono text-sm">
                <div>
                    <div className="opacity-50 text-xs uppercase">Net Worth</div>
                    <div className="text-2xl font-bold">${stats.balance}</div>
                </div>
                <div>
                    <div className="opacity-50 text-xs uppercase">Legacy</div>
                    <div className="text-2xl font-bold">Forgotten</div>
                </div>
            </div>
        )}
        <button onClick={onRespawn} className="bg-white text-red-600 px-8 py-4 font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
            Try Again
        </button>
    </div>
);

const VoidPassModal = ({ identity, onClose }: { identity: Identity, onClose: () => void }) => {
    const [profile, setProfile] = useState<{diagnosis: string, crime: string} | null>(null);
    useEffect(() => {
        fetchIdentityProfile(identity.handle).then(setProfile);
    }, [identity.handle]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={onClose}>
             <div className="bg-white dark:bg-zinc-900 w-full max-w-md p-0 overflow-hidden relative shadow-2xl" onClick={e => e.stopPropagation()}>
                 <div className="h-32 bg-zinc-200 dark:bg-zinc-800 relative">
                     <div className="absolute -bottom-12 left-6 w-24 h-24 bg-white dark:bg-zinc-950 rounded-full border-4 border-white dark:border-zinc-900 flex items-center justify-center text-4xl shadow-lg">
                         {identity.avatar}
                     </div>
                 </div>
                 <div className="pt-14 pb-8 px-6">
                     <div className="flex justify-between items-start mb-4">
                         <div>
                             <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                                 @{identity.handle}
                                 {identity.isVerified && <BadgeCheck className="w-6 h-6 text-blue-500" />}
                             </h2>
                             <div className="font-mono text-xs text-zinc-500 uppercase tracking-widest">ID: {identity.fingerprint}</div>
                         </div>
                         <div className="text-right">
                             <div className="text-xs text-zinc-500 uppercase">Balance</div>
                             <div className="text-xl font-bold text-green-600 font-mono">${identity.balance.toFixed(2)}</div>
                         </div>
                     </div>
                     
                     {profile ? (
                         <div className="grid grid-cols-2 gap-4 mb-6">
                             <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50">
                                 <div className="text-[10px] text-red-500 uppercase font-bold mb-1">Diagnosis</div>
                                 <div className="text-sm font-bold text-red-700 dark:text-red-400">{profile.diagnosis}</div>
                             </div>
                             <div className="p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-900/50">
                                 <div className="text-[10px] text-orange-500 uppercase font-bold mb-1">Wanted For</div>
                                 <div className="text-sm font-bold text-orange-700 dark:text-orange-400">{profile.crime}</div>
                             </div>
                         </div>
                     ) : <div className="h-20 flex items-center justify-center"><Loader2 className="animate-spin text-zinc-400" /></div>}

                     <div className="space-y-3">
                         <div className="flex justify-between text-sm py-2 border-b border-zinc-100 dark:border-zinc-800">
                             <span className="text-zinc-500">Posts Created</span>
                             <span className="font-mono">{identity.stats.postsCreated}</span>
                         </div>
                         <div className="flex justify-between text-sm py-2 border-b border-zinc-100 dark:border-zinc-800">
                             <span className="text-zinc-500">Rage Spent</span>
                             <span className="font-mono">${identity.stats.rageSpent}</span>
                         </div>
                         <div className="flex justify-between text-sm py-2 border-b border-zinc-100 dark:border-zinc-800">
                             <span className="text-zinc-500">Hates Given</span>
                             <span className="font-mono">{identity.stats.hatesGiven}</span>
                         </div>
                     </div>
                 </div>
                 <button onClick={onClose} className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white rounded-full p-1"><X className="w-5 h-5" /></button>
             </div>
        </div>
    );
};

const BountyModal = ({ onClose }: { onClose: () => void }) => {
    const [trigger, setTrigger] = useState("");
    const [result, setResult] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const generate = async () => {
        if(!trigger.trim()) return;
        setLoading(true);
        const trap = await generateBountyTrap(trigger);
        setResult(trap);
        setLoading(false);
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-zinc-950 border border-red-900 p-6 max-w-sm w-full space-y-4" onClick={e => e.stopPropagation()}>
                <h3 className="text-red-500 font-bold uppercase tracking-widest flex items-center gap-2"><Crosshair /> Bounty Generator</h3>
                <p className="text-zinc-500 text-xs">Create a clickbait trap for your friends.</p>
                {!result ? (
                    <div className="space-y-4">
                        <input value={trigger} onChange={e => setTrigger(e.target.value)} placeholder="E.g. Address leaked, Ex girlfriend" className="w-full bg-black border border-zinc-800 p-3 text-white focus:border-red-500 outline-none" />
                        <button onClick={generate} disabled={loading} className="w-full bg-red-600 text-white py-3 font-bold uppercase hover:bg-red-500">{loading ? "Generating Trap..." : "Create Trap"}</button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="bg-zinc-900 p-4 border border-zinc-800 text-white font-mono text-sm">{result}</div>
                        <button onClick={() => { navigator.clipboard.writeText(result); onClose(); }} className="w-full bg-white text-black py-3 font-bold uppercase hover:bg-zinc-200">Copy & Close</button>
                    </div>
                )}
            </div>
        </div>
    );
};

const CreatePitModal = ({ onClose, onCreate }: { onClose: () => void, onCreate: (n: string, d: string) => void }) => {
    const [name, setName] = useState("");
    const [desc, setDesc] = useState("");
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 max-w-md w-full space-y-4 shadow-xl">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Dig a New Pit</h3>
                <input value={name} onChange={e => setName(e.target.value.replace(/[^a-zA-Z0-9]/g, ''))} placeholder="Pit Name (e.g. Area51)" className="w-full bg-zinc-100 dark:bg-black border border-zinc-300 dark:border-zinc-800 p-3 outline-none focus:border-black dark:focus:border-white text-slate-900 dark:text-white" maxLength={20} />
                <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Topic / Description" className="w-full bg-zinc-100 dark:bg-black border border-zinc-300 dark:border-zinc-800 p-3 h-24 outline-none focus:border-black dark:focus:border-white text-slate-900 dark:text-white" maxLength={100} />
                <div className="flex gap-2">
                    <button onClick={onClose} className="flex-1 py-3 text-zinc-500 hover:text-black dark:hover:text-white font-bold uppercase text-xs">Cancel</button>
                    <button onClick={() => name && onCreate(name, desc)} disabled={!name} className="flex-1 py-3 bg-black dark:bg-white text-white dark:text-black font-bold uppercase text-xs hover:opacity-80 disabled:opacity-50">Create</button>
                </div>
            </div>
        </div>
    );
};

const GraveyardModal = ({ onClose }: { onClose: () => void }) => {
    const [dead, setDead] = useState<DeadLegend[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGraveyard().then(d => { setDead(d); setLoading(false); });
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={onClose}>
            <div className="bg-zinc-950 border border-purple-900/50 p-6 max-w-md w-full max-h-[80vh] flex flex-col shadow-[0_0_50px_rgba(88,28,135,0.2)]" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-purple-500 font-bold uppercase tracking-widest flex items-center gap-2"><Ghost /> The Graveyard</h3>
                    <button onClick={onClose} className="text-zinc-500 hover:text-white"><X /></button>
                </div>
                
                {loading ? <div className="flex justify-center p-8"><Loader2 className="animate-spin text-purple-500" /></div> : (
                    <div className="overflow-y-auto space-y-3 custom-scrollbar">
                        {dead.map(d => (
                            <div key={d.id} className="bg-zinc-900/50 p-4 border border-zinc-800 flex items-center gap-4">
                                <div className="text-2xl grayscale opacity-50">{d.avatar}</div>
                                <div className="flex-1">
                                    <div className="flex justify-between">
                                        <span className="font-bold text-zinc-300">@{d.handle}</span>
                                        <span className="text-green-800 font-mono">${d.netWorth}</span>
                                    </div>
                                    <div className="text-xs text-zinc-500">Cause: {d.causeOfDeath}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const DonationModal = ({ onClose, onPurchase }: { onClose: () => void, onPurchase: (item: StoreItem) => Promise<boolean> }) => {
    const [buying, setBuying] = useState<string | null>(null);

    const handleBuy = async (item: StoreItem) => {
        setBuying(item.id);
        await onPurchase(item);
        setBuying(null);
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-xl text-pink-600 flex items-center gap-2"><Heart className="fill-current" /> Support The Void</h3>
                    <button onClick={onClose}><X className="text-zinc-500 hover:text-black dark:hover:text-white" /></button>
                </div>
                <div className="grid gap-4">
                    {DONATION_TIERS.map(item => (
                        <div key={item.id} className="flex items-center justify-between p-4 border border-zinc-200 dark:border-zinc-800 hover:border-pink-500 transition-colors group">
                            <div>
                                <div className="font-bold text-slate-900 dark:text-white">{item.name}</div>
                                <div className="text-xs text-zinc-500 max-w-[200px]">{item.description}</div>
                            </div>
                            <button 
                                onClick={() => handleBuy(item)}
                                disabled={buying !== null}
                                className="bg-zinc-100 dark:bg-zinc-900 text-slate-900 dark:text-white px-4 py-2 font-bold text-sm hover:bg-pink-600 hover:text-white transition-colors disabled:opacity-50 min-w-[80px]"
                            >
                                {buying === item.id ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : item.price}
                            </button>
                        </div>
                    ))}
                </div>
                <div className="mt-6 text-center text-[10px] text-zinc-400 uppercase">
                    All proceeds go to server costs and bad coffee.
                </div>
            </div>
        </div>
    );
};

const GambleModal = ({ onClose, onResult }: { onClose: () => void, onResult: (outcome: 'win' | 'jackpot' | 'death') => void }) => {
    const [spinning, setSpinning] = useState(false);
    const [message, setMessage] = useState("Risk it all?");

    const spin = async () => {
        if(spinning) return;
        setSpinning(true);
        setMessage("Negotiating with fate...");
        const result = await gambleFate();
        setMessage(result.message);
        setTimeout(() => {
            onResult(result.outcome);
            if(result.outcome !== 'death') {
                setSpinning(false);
            } else {
                onClose(); // Death screen will take over
            }
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={onClose}>
            <div className="bg-zinc-950 border border-zinc-800 p-8 text-center max-w-sm w-full space-y-8" onClick={e => e.stopPropagation()}>
                <Dices className="w-16 h-16 mx-auto text-white animate-bounce" />
                <div>
                    <h2 className="text-2xl font-black text-white uppercase mb-2">Soul Roulette</h2>
                    <p className="text-zinc-500 font-mono text-sm">{message}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs font-mono text-zinc-600 uppercase">
                    <div>40% Win (2x)</div>
                    <div>10% Jackpot (10x)</div>
                    <div className="col-span-2 text-red-900 font-bold">50% Instant Death</div>
                </div>
                <button 
                    onClick={spin} 
                    disabled={spinning}
                    className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-50"
                >
                    {spinning ? "Spinning..." : "ROLL THE DICE"}
                </button>
            </div>
        </div>
    );
};

// --- Component: The Pit (Group Chat) ---
const ThePit = ({ 
  identity, 
  onClose,
  initialThread = null,
  joinRoom = null,
  onInteraction
}: { 
  identity: Identity; 
  onClose: () => void;
  initialThread?: PitContext | null;
  joinRoom?: {id: string, name: string, desc: string} | null;
  onInteraction: () => void;
}) => {
  // Navigation Stack: [Global, ...Threads]
  const [activeChannels, setActiveChannels] = useState<{id: string, name: string, context?: PitContext, description?: string, expiresAt?: number}[]>([
      { id: 'global', name: 'Global Frequency' }
  ]);
  const [currentChannelId, setCurrentChannelId] = useState<string>('global');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [channelMessages, setChannelMessages] = useState<Record<string, ChatMessage[]>>({
      'global': []
  });

  const [lastUserAction, setLastUserAction] = useState(0);
  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // REALTIME SETUP
  useEffect(() => {
      // 1. Initial Load (If Multiplayer)
      if (isMultiplayerEnabled && currentChannelId === 'global') {
          fetchRecentMessages().then(msgs => {
              setChannelMessages(prev => ({
                  ...prev,
                  'global': msgs.map(m => ({...m, isUser: m.authorHandle === identity.handle}))
              }));
          });
      }

      // 2. Subscription (If Multiplayer)
      let unsubscribe: () => void = () => {};
      
      if (isMultiplayerEnabled && currentChannelId === 'global') {
          unsubscribe = subscribeToPit((msg) => {
              // Only add if not self (we add self optimistically)
              if (msg.authorHandle !== identity.handle) {
                  setChannelMessages(prev => ({
                      ...prev,
                      'global': [...(prev['global'] || []), msg].slice(-100)
                  }));
              }
          });
      }

      return () => unsubscribe();
  }, [currentChannelId, identity.handle]);

  // AI Noise Engine (Hybrid Mode)
  useEffect(() => {
    // We run AI noise even if multiplayer is active to keep the "vibe" alive
    // But we accept that AI noise is local-only (hallucinations) while real chat is shared.
    const shouldUseAI = true; 

    if (!shouldUseAI) return;

    const interval = setInterval(async () => {
      // Throttle AI if human just talked
      if (Date.now() - lastUserAction < 15000) return;

      let newMsgs: ChatMessage[] = [];
      
      const currentChannel = activeChannels.find(c => c.id === currentChannelId) || activeChannels[0];
      const isStatic = STATIC_ROOMS.some(r => r.id === currentChannelId);
      const isCustom = currentChannelId.startsWith('custom_');

      // AI Logic
      if (currentChannelId === 'global') {
          newMsgs = await fetchPitNoise();
      } else if (isStatic) {
          const room = STATIC_ROOMS.find(r => r.id === currentChannelId);
          newMsgs = await fetchThreadNoise(room ? room.name + " " + room.description : "General chat");
      } else if (currentChannel.context) {
          newMsgs = await fetchThreadNoise(currentChannel.context.content);
      } else if (isCustom) {
          newMsgs = await fetchThreadNoise(currentChannel.description || currentChannel.name);
      }

      if (newMsgs.length > 0) {
        setChannelMessages(prev => {
            const current = prev[currentChannelId] || [];
            return {
                ...prev,
                [currentChannelId]: [...current, ...newMsgs].slice(-50)
            };
        });
      }
    }, 4000); 

    return () => clearInterval(interval);
  }, [currentChannelId, lastUserAction, activeChannels]);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [channelMessages, currentChannelId]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLastUserAction(Date.now());
    onInteraction(); // Reset idle timer

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      authorHandle: identity.handle,
      avatar: identity.avatar,
      content: input,
      timestamp: Date.now(),
      isUser: true
    };

    // Optimistic UI Update
    setChannelMessages(prev => ({
        ...prev,
        [currentChannelId]: [...(prev[currentChannelId] || []), userMsg]
    }));
    
    const userText = input;
    setInput("");

    // REALTIME SEND
    if (isMultiplayerEnabled && currentChannelId === 'global') {
        await sendRealMessage(userText, identity.handle, identity.avatar, identity.isVerified);
    } 
    // AI FALLBACK / REPLY LOGIC
    else {
        // Trigger AI Reply Logic only in AI modes
        setTimeout(async () => {
            const replies = await fetchThreadNoise(userText, true); 
            setChannelMessages(prev => ({
                ...prev,
                [currentChannelId]: [...(prev[currentChannelId] || []), ...replies]
            }));
        }, 2500);
    }
  };

  const currentChannel = activeChannels.find(c => c.id === currentChannelId) || activeChannels[0];
  const isGlobal = currentChannelId === 'global';
  const isStatic = STATIC_ROOMS.some(r => r.id === currentChannelId);
  const isCustom = currentChannelId.startsWith('custom_');

  const handleReply = (msg: ChatMessage) => {
      onInteraction();
      const threadId = `thread_${msg.id}`;
      const existing = activeChannels.find(c => c.id === threadId);
      if (!existing) {
          setActiveChannels(prev => [...prev, { 
              id: threadId, 
              name: `Reply: ${msg.content.substring(0, 10)}...`, 
              context: msg 
          }]);
          setChannelMessages(prev => ({ ...prev, [threadId]: [] }));
      }
      setCurrentChannelId(threadId);
      setIsSidebarOpen(false);
  };

  const closeChannel = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      setActiveChannels(prev => prev.filter(c => c.id !== id));
      if (currentChannelId === id) setCurrentChannelId('global');
  };

  const joinStaticRoom = (room: StaticRoom) => {
      onInteraction();
      const existing = activeChannels.find(c => c.id === room.id);
      if (!existing) {
          setActiveChannels(prev => [...prev, { id: room.id, name: room.name }]);
          setChannelMessages(prev => ({ ...prev, [room.id]: [] }));
      }
      setCurrentChannelId(room.id);
      setIsSidebarOpen(false);
  }

  const handleCreateRoom = (name: string, desc: string) => {
      onInteraction();
      const id = `custom_${name}`; 
      const expiresAt = Date.now() + (23 * 60 * 1000); 
      setActiveChannels(prev => [...prev, { id, name: '#' + name, description: desc, expiresAt }]);
      setChannelMessages(prev => ({ ...prev, [id]: [] }));
      setCurrentChannelId(id);
      setShowCreateModal(false);
      setIsSidebarOpen(false);
  }

  const handleInvite = () => {
    onInteraction();
    const id = currentChannelId.replace('custom_', '');
    const desc = encodeURIComponent(currentChannel.description || "");
    const link = `https://fcxu.wtf/?pit=${id}&desc=${desc}`;
    navigator.clipboard.writeText(`Join the pit: ${currentChannel.name} \n${link}`);
    alert("INVITE LINK COPIED.");
  };

  return (
    <div className="fixed inset-0 z-40 bg-white dark:bg-black flex font-mono text-sm pt-safe pb-safe h-safe-screen">
      {showCreateModal && <CreatePitModal onClose={() => setShowCreateModal(false)} onCreate={handleCreateRoom} />}
      
      {/* Sidebar - Drawer on Mobile */}
      {isSidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>}
      <div className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-zinc-50 dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 flex flex-col transform transition-transform duration-300 ease-in-out md:static md:translate-x-0
          ${isSidebarOpen ? 'translate-x-0 pt-safe pb-safe' : '-translate-x-full md:transform-none'}
      `}>
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 font-bold text-zinc-500 uppercase tracking-wider flex justify-between items-center">
              <span>Channels</span>
              <button onClick={() => setIsSidebarOpen(false)} className="md:hidden"><X className="w-5 h-5" /></button>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
              <button 
                onClick={() => { setCurrentChannelId('global'); setIsSidebarOpen(false); }}
                className={`w-full text-left p-4 md:py-3 flex items-center gap-3 hover:bg-zinc-200 dark:hover:bg-zinc-900 border-l-2 transition-colors ${currentChannelId === 'global' ? 'border-green-500 bg-zinc-100 dark:bg-zinc-900 text-slate-900 dark:text-white' : 'border-transparent text-zinc-500'}`}
              >
                  <Globe className="w-5 h-5" />
                  <span className="truncate font-bold">THE PIT (GLOBAL)</span>
                  {isMultiplayerEnabled && <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse ml-auto"></div>}
              </button>

              <button
                  onClick={() => setShowCreateModal(true)}
                  className="w-full text-left p-4 md:py-3 flex items-center gap-3 hover:bg-zinc-200 dark:hover:bg-zinc-900 border-l-2 border-transparent text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors border-b border-zinc-200 dark:border-zinc-800/50"
              >
                  <PlusCircle className="w-5 h-5" />
                  <span className="font-bold">CREATE NEW PIT</span>
              </button>

              <div className="space-y-1 mb-4 mt-4">
                  {STATIC_ROOMS.slice(0, 12).map(room => (
                       <button 
                        key={room.id}
                        onClick={() => joinStaticRoom(room)}
                        className={`w-full text-left p-3 md:px-4 md:py-2 flex items-center gap-3 hover:bg-zinc-200 dark:hover:bg-zinc-900 border-l-2 transition-colors ${currentChannelId === room.id ? 'border-purple-500 bg-zinc-100 dark:bg-zinc-900 text-slate-900 dark:text-white' : 'border-transparent text-zinc-500'}`}
                      >
                          <span className="text-lg">{room.avatar}</span>
                          <div className="overflow-hidden"><div className="truncate font-bold text-xs">#{room.name}</div></div>
                      </button>
                  ))}
              </div>
              
              {/* Active Threads Render - Same as before */}
              {activeChannels.length > 1 && activeChannels.filter(c => c.id !== 'global' && !STATIC_ROOMS.some(r => r.id === c.id)).map(c => (
                  <button key={c.id} onClick={() => { setCurrentChannelId(c.id); setIsSidebarOpen(false); }} className={`group w-full text-left p-3 md:px-4 md:py-2 flex items-center gap-3 hover:bg-zinc-200 dark:hover:bg-zinc-900 border-l-2 transition-colors ${currentChannelId === c.id ? 'border-red-500 bg-zinc-100 dark:bg-zinc-900 text-slate-900 dark:text-white' : 'border-transparent text-zinc-500'}`}>
                      <Hash className="w-4 h-4 shrink-0" />
                      <div className="overflow-hidden flex-1"><div className="truncate text-xs font-bold">{c.name}</div></div>
                      <X onClick={(e) => closeChannel(c.id, e)} className="w-3 h-3 opacity-0 group-hover:opacity-100 hover:text-red-500" />
                  </button>
              ))}
          </div>

          <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
             <button onClick={onClose} className="flex items-center gap-2 text-zinc-500 hover:text-black dark:hover:text-white w-full justify-start">
                 <ArrowLeft className="w-4 h-4" /> <span>EXIT PIT</span>
             </button>
          </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-zinc-100 dark:bg-zinc-900/50 relative">
        <div className="h-14 border-b border-zinc-200 dark:border-zinc-800 flex items-center px-4 md:px-6 bg-white/80 dark:bg-zinc-950/80 backdrop-blur justify-between shrink-0">
           <div className="flex items-center gap-3 overflow-hidden">
               <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-zinc-500"><Menu className="w-6 h-6" /></button>
               <Users className="w-4 h-4 text-green-500 shrink-0" />
               <span className="font-bold uppercase text-slate-900 dark:text-white tracking-widest truncate">
                   {isGlobal ? "THE PIT" : currentChannel.name}
               </span>
           </div>
           
           <div className="flex items-center gap-3 shrink-0">
               {isMultiplayerEnabled && isGlobal && (
                   <span className="flex items-center gap-1 text-[10px] text-green-500 border border-green-500/20 px-2 py-0.5 rounded-full bg-green-500/10">
                       <Wifi className="w-3 h-3" /> LIVE
                   </span>
               )}
               {!isMultiplayerEnabled && isGlobal && (
                   <span className="flex items-center gap-1 text-[10px] text-yellow-500 border border-yellow-500/20 px-2 py-0.5 rounded-full bg-yellow-500/10" title="Add keys to go online">
                       <WifiOff className="w-3 h-3" /> SIMULATION
                   </span>
               )}
               {!isGlobal && <button onClick={handleInvite} className="text-zinc-400 hover:text-green-500 transition-colors"><UserPlus className="w-5 h-5" /></button>}
           </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
           {currentChannel.context && (
               <div className="mb-8 p-4 bg-zinc-200 dark:bg-zinc-800/30 border border-zinc-300 dark:border-zinc-700/50 rounded-sm opacity-70">
                   <div className="flex items-center gap-2 mb-2 text-xs text-zinc-500"><CornerUpLeft className="w-3 h-3" /> Replying to @{currentChannel.context.authorHandle}</div>
                   <div className="font-mono text-zinc-700 dark:text-zinc-300 italic text-sm">"{currentChannel.context.content}"</div>
               </div>
           )}

           {channelMessages[currentChannelId]?.map((msg) => (
             <div key={msg.id} className={`flex gap-3 ${msg.isUser ? 'flex-row-reverse' : ''} group`}>
               <div className="w-8 h-8 rounded bg-white dark:bg-black border border-zinc-300 dark:border-zinc-800 flex items-center justify-center select-none shadow-sm shrink-0 text-sm">{msg.avatar}</div>
               <div className={`flex flex-col max-w-[85%] md:max-w-[80%] ${msg.isUser ? 'items-end' : 'items-start'}`}>
                 <div className="flex items-center gap-2 mb-1">
                   <span className={`text-[10px] font-bold uppercase ${msg.isUser ? 'text-cyan-600 dark:text-cyan-400' : 'text-zinc-500'}`}>{msg.authorHandle}</span>
                   <span className="text-[10px] text-zinc-400 dark:text-zinc-700">{new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                 </div>
                 <div className={`px-3 py-2 text-sm md:text-base border ${msg.isUser ? 'bg-cyan-50 dark:bg-cyan-950/20 border-cyan-200 dark:border-cyan-900/50 text-cyan-900 dark:text-cyan-100 shadow-[0_0_15px_rgba(34,211,238,0.1)]' : 'bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300'}`}>
                   {msg.content}
                 </div>
                 {!msg.isUser && <button onClick={() => handleReply(msg)} className="mt-1 text-[10px] text-zinc-400 hover:text-black dark:text-zinc-600 dark:hover:text-zinc-300 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1"><MessageSquare className="w-3 h-3" /> Reply</button>}
               </div>
             </div>
           ))}
           <div ref={chatEndRef} />
        </div>

        <form onSubmit={handleSend} className="p-4 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 shrink-0 mb-safe">
          <div className="flex gap-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder={`Scream here...`} className="flex-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-red-500 font-mono text-sm" maxLength={150} autoFocus />
            <button type="submit" disabled={!input.trim()} className="bg-black dark:bg-zinc-100 text-white dark:text-black px-4 font-bold uppercase hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"><Send className="w-5 h-5" /></button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Component: Void Terminal (Feed) ---
// Note: Updating VoidTerminal to support real-time posting if enabled
const VoidTerminal = ({ 
  identity, 
  onLogout, 
  onBurn,
  onUpdateBalance,
  onGamble,
  onPurchase,
  notifications,
  onReadNotifications,
  toggleTheme,
  isDarkMode,
  autoJoinRoom,
  onInteraction
}: { 
  identity: Identity; 
  onLogout: () => void; 
  onBurn: () => void;
  onUpdateBalance: (amount: number) => boolean;
  onGamble: (outcome: 'win' | 'jackpot' | 'death') => void;
  onPurchase: (item: StoreItem) => Promise<boolean>;
  notifications: Notification[];
  onReadNotifications: () => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
  autoJoinRoom?: {id: string, name: string, desc: string} | null;
  onInteraction: () => void;
}) => {
  const [posts, setPosts] = useState<RagePost[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const [view, setView] = useState<'feed' | 'pit'>('feed');
  const [activeThread, setActiveThread] = useState<PitContext | null>(null);
  const feedEndRef = useRef<HTMLDivElement>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'value' | 'lifespan' | 'author'>('recent');
  const [attachedMedia, setAttachedMedia] = useState<string | null>(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Modals state...
  const [showBounty, setShowBounty] = useState(false);
  const [showGraveyard, setShowGraveyard] = useState(false);
  const [showVoidPass, setShowVoidPass] = useState(false);
  const [showGamble, setShowGamble] = useState(false);
  const [showStore, setShowStore] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showReport, setShowReport] = useState<string | null>(null);
  const [showMicroService, setShowMicroService] = useState(false);
  const [beggingState, setBeggingState] = useState<{msg: string, amount: number} | null>(null);
  const [isBegging, setIsBegging] = useState(false);

  useEffect(() => {
      if (autoJoinRoom) setView('pit');
  }, [autoJoinRoom]);

  // Initial Seed
  useEffect(() => {
    fetchVoidNoise().then(setPosts);
  }, []);

  // Realtime Subscription for Void
  useEffect(() => {
      if (isMultiplayerEnabled) {
          const unsubscribe = subscribeToVoid((post) => {
              setPosts(prev => [post, ...prev].slice(0, 50));
          });
          return () => unsubscribe();
      }
  }, []);

  // Noise Loop
  useEffect(() => {
    // If Multiplayer is on, we rely on user activity + occasional AI injection from edge?
    // For now, keep local AI noise but reduce frequency if MP enabled
    const interval = setInterval(async () => {
      // Add random background posts
      if (Math.random() > 0.6) { // Consistent noise level
        const noise = await fetchVoidNoise();
        setPosts(prev => [...prev, ...noise].slice(-30));
      }
      // Decay lifespan
      setPosts(prev => prev.map(p => ({ ...p, lifespan: p.lifespan - 1 })).filter(p => p.lifespan > -2));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isPosting) return;

    onInteraction();
    setIsPosting(true);
    const value = await screamIntoTheVoid(inputValue);
    
    const newPost: RagePost = {
      id: Date.now().toString(),
      authorHandle: identity.handle,
      avatar: identity.avatar,
      content: inputValue,
      value: value,
      timestamp: Date.now(),
      lifespan: 1380, // 23 mins
      isPremium: identity.isVerified,
      locationOffset: { x: 0, y: 0 },
      mediaUrl: attachedMedia || undefined
    };

    // Optimistic Update
    setPosts(prev => [...prev, newPost]);
    
    // Real Post
    if (isMultiplayerEnabled) {
        await postToRealVoid(newPost);
    }

    setInputValue("");
    setAttachedMedia(null);
    setIsPosting(false);
    
    if (sortBy === 'recent') setTimeout(() => feedEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const handleHate = (id: string) => {
    onInteraction();
    if (onUpdateBalance(-50)) {
        setPosts(prev => prev.map(p => p.id === id ? { ...p, value: p.value + 50, lifespan: p.lifespan + 60 } : p));
    } else {
        alert("YOU ARE POOR. BEG FOR MONEY.");
    }
  };

  const handleThreadStart = (post: RagePost) => {
      onInteraction();
      setActiveThread(post);
      setView('pit');
  };

  const handleReport = (id: string) => setShowReport(id);
  
  const confirmReport = () => {
      if (showReport) {
          setPosts(prev => prev.filter(p => p.id !== showReport));
          setShowReport(null);
      }
  }

  const handleBeg = async () => {
      if(isBegging) return;
      onInteraction();
      setIsBegging(true);
      const result = await begForChange();
      setBeggingState({ msg: result.message, amount: result.amount });
      onUpdateBalance(result.amount);
      setTimeout(() => { setIsBegging(false); setBeggingState(null); }, 3000);
  }

  const toggleNotifs = () => { onInteraction(); setShowNotifs(!showNotifs); if(!showNotifs) onReadNotifications(); }
  const attachRandomGlitch = () => setAttachedMedia(GLITCH_IMAGES[Math.floor(Math.random() * GLITCH_IMAGES.length)]);

  const sortedPosts = [...posts].sort((a, b) => {
    switch(sortBy) {
        case 'value': return b.value - a.value;
        case 'lifespan': return a.lifespan - b.lifespan;
        case 'author': return a.authorHandle.localeCompare(b.authorHandle);
        default: return b.timestamp - a.timestamp;
    }
  });

  if (view === 'pit') {
    return <ThePit identity={identity} onClose={() => { setView('feed'); setActiveThread(null); }} initialThread={activeThread} joinRoom={autoJoinRoom} onInteraction={onInteraction} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col relative transition-colors duration-300 pt-safe pb-safe">
      {/* Modals... */}
      {showBounty && <BountyModal onClose={() => setShowBounty(false)} />}
      {showGraveyard && <GraveyardModal onClose={() => setShowGraveyard(false)} />}
      {showVoidPass && <VoidPassModal identity={identity} onClose={() => setShowVoidPass(false)} />}
      {showGamble && <GambleModal onClose={() => setShowGamble(false)} onResult={onGamble} />}
      {showStore && <DonationModal onClose={() => setShowStore(false)} onPurchase={onPurchase} />}
      {showReport && <ReportModal onClose={() => setShowReport(null)} onSubmit={confirmReport} />}
      {showMicroService && <MicroServiceModal onClose={() => setShowMicroService(false)} onComplete={(amt) => onUpdateBalance(amt)} />}

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-950/80 backdrop-blur border-b border-zinc-200 dark:border-zinc-800 transition-colors">
        <div className="flex justify-between items-center px-4 py-3">
          <button onClick={() => setShowVoidPass(true)} className="flex items-center gap-3 hover:opacity-80 transition-opacity min-w-0">
            <div className="w-10 h-10 bg-slate-900 dark:bg-white text-white dark:text-black flex items-center justify-center font-black text-lg select-none relative shrink-0">{identity.avatar}</div>
            <div className="leading-tight text-left min-w-0">
              <div className="font-mono text-slate-900 dark:text-white font-bold tracking-wider flex items-center gap-1 truncate">@{identity.handle} {identity.isVerified && <BadgeCheck className="w-3 h-3 text-blue-500" />}</div>
              <div className="text-[10px] text-zinc-500 uppercase flex items-center gap-2 truncate"><span>ID: {identity.fingerprint.substring(0, 6)}</span></div>
            </div>
          </button>
          
          <div className="flex items-center gap-4 pl-2 shrink-0">
             <div className="hidden md:flex flex-col items-end mr-4">
                 <div className="text-lime-600 dark:text-lime-500 font-mono font-bold flex items-center gap-1"><DollarSign className="w-4 h-4" /> {identity.balance.toFixed(2)}</div>
             </div>
             
             {/* Always visible items */}
             <div className="flex gap-2">
                 <div className="relative">
                    <button onClick={toggleNotifs} className="p-2 text-zinc-400 hover:text-black dark:hover:text-white border border-zinc-200 dark:border-zinc-800 rounded relative"><Bell className="w-5 h-5" />{notifications.some(n => !n.read) && <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>}</button>
                    {showNotifs && (
                        <div className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-xl rounded z-50 overflow-hidden">
                            <div className="p-2 bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 text-[10px] uppercase font-bold text-zinc-500">Notifications</div>
                            <div className="max-h-60 overflow-y-auto">
                                {notifications.map(n => (
                                    <div key={n.id} className="p-3 border-b border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800/50">
                                        <div className="flex justify-between items-start mb-1"><span className={`text-[10px] font-bold uppercase ${n.type === 'alert' ? 'text-red-600 dark:text-red-500' : 'text-blue-600 dark:text-blue-400'}`}>{n.title}</span><span className="text-[10px] text-zinc-500">{new Date(n.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span></div>
                                        <div className="text-xs text-zinc-700 dark:text-zinc-300">{n.message}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                 </div>
                 
                 {/* Desktop Full Menu */}
                 <div className="hidden md:flex gap-2">
                    <button onClick={toggleTheme} className="p-2 text-zinc-400 hover:text-black dark:hover:text-white border border-zinc-200 dark:border-zinc-800 rounded">{isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}</button>
                    <button onClick={() => setShowMicroService(true)} className="p-2 text-green-500 hover:text-green-600 border border-green-500/30 hover:bg-green-500/10 rounded animate-pulse" title="The Micro-Service"><Cpu className="w-5 h-5" /></button>
                    <button onClick={() => setShowStore(true)} className="p-2 text-pink-500 hover:text-pink-600 dark:hover:text-pink-300 border border-pink-200 dark:border-pink-900/50 hover:bg-pink-50 dark:hover:bg-pink-900/10 rounded animate-pulse-slow"><Heart className="w-5 h-5" /></button>
                    <button onClick={handleBeg} disabled={isBegging} className="p-2 text-zinc-400 hover:text-yellow-500 dark:hover:text-yellow-400 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400/50 rounded relative group"><Hand className="w-5 h-5" />{beggingState && <div className={`absolute -bottom-10 right-0 whitespace-nowrap px-2 py-1 text-xs font-bold ${beggingState.amount >= 0 ? 'text-green-600 dark:text-green-500 bg-green-100 dark:bg-green-950' : 'text-red-600 dark:text-red-500 bg-red-100 dark:bg-red-950'}`}>{beggingState.msg} ({beggingState.amount >= 0 ? '+' : ''}{beggingState.amount})</div>}</button>
                    <button onClick={() => setShowGamble(true)} className="p-2 text-zinc-400 hover:text-red-600 border border-zinc-200 dark:border-zinc-800 hover:border-red-600/50 rounded"><Dices className="w-5 h-5" /></button>
                    <button onClick={() => setShowGraveyard(true)} className="p-2 text-zinc-400 hover:text-purple-500 dark:hover:text-purple-400 border border-zinc-200 dark:border-zinc-800 hover:border-purple-400/50 rounded"><Ghost className="w-5 h-5" /></button>
                    <button onClick={() => setShowBounty(true)} className="p-2 text-zinc-400 hover:text-red-500 border border-zinc-200 dark:border-zinc-800 hover:border-red-500/50 rounded"><Crosshair className="w-5 h-5" /></button>
                    <button onClick={() => setView('pit')} className="p-2 text-zinc-400 hover:text-black dark:hover:text-white border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded relative"><Radio className="w-5 h-5" /><span className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full animate-pulse"></span></button>
                    <button onClick={onBurn} className="p-2 bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-500 hover:text-white border border-red-200 dark:border-red-900 rounded transition-colors"><Flame className="w-5 h-5" /></button>
                 </div>

                 {/* Mobile Compact Menu */}
                 <div className="flex md:hidden gap-2">
                    <button onClick={() => setView('pit')} className="p-2 text-zinc-400 hover:text-black dark:hover:text-white border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded relative"><Radio className="w-5 h-5" /><span className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full animate-pulse"></span></button>
                    
                    <div className="relative">
                        <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="p-2 text-zinc-400 hover:text-black dark:hover:text-white border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900">
                            <Grip className="w-5 h-5" />
                        </button>
                        {showMobileMenu && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setShowMobileMenu(false)}></div>
                                <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-2 shadow-2xl rounded-lg grid grid-cols-4 gap-2 z-50">
                                    <button onClick={toggleTheme} className="p-3 flex items-center justify-center text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded hover:bg-zinc-100 dark:hover:bg-zinc-900">{isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}</button>
                                    <button onClick={() => setShowStore(true)} className="p-3 flex items-center justify-center text-pink-500 border border-pink-200 dark:border-pink-900 rounded hover:bg-pink-50 dark:hover:bg-pink-900/20"><Heart className="w-5 h-5" /></button>
                                    <button onClick={() => setShowMicroService(true)} className="p-3 flex items-center justify-center text-green-500 border border-green-200 dark:border-green-900 rounded hover:bg-green-50 dark:hover:bg-green-900/20"><Cpu className="w-5 h-5" /></button>
                                    <button onClick={handleBeg} className="p-3 flex items-center justify-center text-yellow-500 border border-yellow-200 dark:border-yellow-900 rounded hover:bg-yellow-50 dark:hover:bg-yellow-900/20"><Hand className="w-5 h-5" /></button>
                                    <button onClick={() => setShowGamble(true)} className="p-3 flex items-center justify-center text-red-500 border border-red-200 dark:border-red-900 rounded hover:bg-red-50 dark:hover:bg-red-900/20"><Dices className="w-5 h-5" /></button>
                                    <button onClick={() => setShowGraveyard(true)} className="p-3 flex items-center justify-center text-purple-500 border border-purple-200 dark:border-purple-900 rounded hover:bg-purple-50 dark:hover:bg-purple-900/20"><Ghost className="w-5 h-5" /></button>
                                    <button onClick={() => setShowBounty(true)} className="p-3 flex items-center justify-center text-orange-500 border border-orange-200 dark:border-orange-900 rounded hover:bg-orange-50 dark:hover:bg-orange-900/20"><Crosshair className="w-5 h-5" /></button>
                                    <button onClick={onBurn} className="p-3 flex items-center justify-center text-white bg-red-600 rounded hover:bg-red-700"><Flame className="w-5 h-5" /></button>
                                </div>
                            </>
                        )}
                    </div>
                 </div>
             </div>
          </div>
        </div>
        <EgoTicker identity={identity} onSpend={onUpdateBalance} />
      </header>

      {/* Main Feed */}
      <main className="flex-1 p-4 pb-32 max-w-3xl mx-auto w-full">
         <div className="flex items-center justify-between mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <h2 className="text-zinc-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2"><Globe className="w-3 h-3" /> Live Feed // Global</h2>
            <div className="flex gap-1 bg-zinc-100 dark:bg-zinc-900/50 p-1 rounded-sm">
                <button onClick={() => setSortBy('recent')} className={`p-1.5 rounded-sm transition-colors ${sortBy === 'recent' ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}><RefreshCw className="w-3 h-3" /></button>
                <button onClick={() => setSortBy('value')} className={`p-1.5 rounded-sm transition-colors ${sortBy === 'value' ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}><TrendingUp className="w-3 h-3" /></button>
                <button onClick={() => setSortBy('lifespan')} className={`p-1.5 rounded-sm transition-colors ${sortBy === 'lifespan' ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}><Clock className="w-3 h-3" /></button>
                 <button onClick={() => setSortBy('author')} className={`p-1.5 rounded-sm transition-colors ${sortBy === 'author' ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}><Users className="w-3 h-3" /></button>
            </div>
         </div>

         <div className="space-y-4">
             {sortedPosts.map(post => <RagePostCard key={post.id} post={post} onHate={handleHate} onReply={handleThreadStart} onReport={handleReport} />)}
             <div ref={feedEndRef} />
         </div>
      </main>

      {/* Input Area */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-950 border-t border-zinc-200 dark:border-zinc-800 p-4 transition-colors pb-safe z-20">
        <div className="max-w-3xl mx-auto">
             {attachedMedia && <div className="mb-2 inline-block relative group"><img src={attachedMedia} className="h-16 border border-red-500" alt="glitch" /><button onClick={() => setAttachedMedia(null)} className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-0.5"><X className="w-3 h-3" /></button></div>}
             <form onSubmit={handlePost} className="relative flex gap-2">
                 <div className="relative flex-1">
                    <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Scream into the void..." className="w-full bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-300 dark:border-zinc-700 p-4 pr-12 text-slate-900 dark:text-white placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none focus:border-red-500 font-mono" maxLength={140} />
                    <button type="button" onClick={attachRandomGlitch} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black dark:text-zinc-500 dark:hover:text-white"><ImageIcon className="w-5 h-5" /></button>
                 </div>
                 <button type="submit" disabled={!inputValue.trim() || isPosting} className="px-4 bg-black dark:bg-zinc-100 text-white dark:text-black font-bold uppercase hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">{isPosting ? "..." : "POST"}</button>
             </form>
             <div className="flex justify-between items-center mt-2 px-1"><div className="text-[10px] text-zinc-500 dark:text-zinc-600 font-mono uppercase">Posts auto-destruct in 23m</div><div className="text-[10px] text-zinc-500 dark:text-zinc-600 font-mono uppercase">{140 - inputValue.length} chars</div></div>
        </div>
      </footer>
    </div>
  );
};

const App = () => {
  // ... (App Orchestrator - Main Identity State, etc. remains the same)
  // Ensure we import and use the new components
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false); 
  const [showIdentityModal, setShowIdentityModal] = useState(false);
  const [isDead, setIsDead] = useState(false);
  const [autopsyStats, setAutopsyStats] = useState<any>(null);
  const [exitAdvice, setExitAdvice] = useState<string>("");
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [ageVerified, setAgeVerified] = useState(() => localStorage.getItem('fcx_age_verified') === 'true');
  const [sessionEnd, setSessionEnd] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<string>("23:00");
  const [bannedUntil, setBannedUntil] = useState<number | null>(null);
  const [pendingJoinRoom, setPendingJoinRoom] = useState<{id: string, name: string, desc: string} | null>(null);
  
  // IDLE PREDATOR LOGIC
  const [idleTime, setIdleTime] = useState(0);
  const [showIdlePredator, setShowIdlePredator] = useState(false);
  const [screenShake, setScreenShake] = useState(false);

  useEffect(() => {
      document.documentElement.classList.add('dark');
      const params = new URLSearchParams(window.location.search);
      const pitId = params.get('pit');
      const desc = params.get('desc');
      if (pitId) {
          setPendingJoinRoom({ id: `custom_${pitId}`, name: `#${pitId}`, desc: desc || "Deep link entry." });
      }
  }, []);

  const handleInteraction = () => {
      setIdleTime(0);
      if (showIdlePredator) {
          // If they were idle and woke up, allow them to dismiss, but we charge them logic happens in the wake up
      }
  };

  const handleWakeUp = () => {
      setShowIdlePredator(false);
      setIdleTime(0);
      handleUpdateBalance(-10); // Penalty for being boring
      triggerShake();
  };

  const triggerShake = () => {
      setScreenShake(true);
      setTimeout(() => setScreenShake(false), 500);
  }

  // Global Interaction Listener for Idle Timer
  useEffect(() => {
      const resetIdle = () => handleInteraction();
      window.addEventListener('mousemove', resetIdle);
      window.addEventListener('click', resetIdle);
      window.addEventListener('keypress', resetIdle);
      window.addEventListener('touchstart', resetIdle);
      
      const interval = setInterval(() => {
          if (!identity || isDead) return;
          setIdleTime(prev => {
              const next = prev + 1;
              if (next > 30 && !showIdlePredator) { // 30 seconds idle trigger
                  setShowIdlePredator(true);
              }
              return next;
          });
      }, 1000);

      return () => {
          window.removeEventListener('mousemove', resetIdle);
          window.removeEventListener('click', resetIdle);
          window.removeEventListener('keypress', resetIdle);
          window.removeEventListener('touchstart', resetIdle);
          clearInterval(interval);
      }
  }, [identity, isDead, showIdlePredator]);

  const toggleTheme = () => {
      const newTheme = theme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      if(newTheme === 'dark') document.documentElement.classList.add('dark'); else document.documentElement.classList.remove('dark');
  }

  // ... (Effects for ban, timer, notification, achievement remain same) ...
  useEffect(() => {
      const ban = localStorage.getItem('fcx_ban_until');
      if (ban) {
          const time = parseInt(ban);
          if (Date.now() < time) {
              setBannedUntil(time);
              const checkBan = setInterval(() => {
                  if (Date.now() >= time) { setBannedUntil(null); localStorage.removeItem('fcx_ban_until'); clearInterval(checkBan); }
              }, 1000);
              return () => clearInterval(checkBan);
          } else { localStorage.removeItem('fcx_ban_until'); }
      }
  }, []);

  useEffect(() => {
      if (!sessionEnd || !identity || isDead) return;
      const interval = setInterval(() => {
          const left = sessionEnd - Date.now();
          if (left <= 0) handleBurn();
          else {
              const m = Math.floor(left / 60000);
              const s = Math.floor((left % 60000) / 1000);
              setTimeRemaining(`${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
              setIdentity(prev => prev ? ({ ...prev, stats: { ...prev.stats, timeAlive: prev.stats.timeAlive + 1 } }) : null);
          }
      }, 1000);
      return () => clearInterval(interval);
  }, [sessionEnd, identity, isDead]);

  useEffect(() => {
      if(!identity || isDead) return;
      const interval = setInterval(async () => {
          if(Math.random() > 0.7) { 
             const notif = await fetchNotification();
             setNotifications(prev => [notif, ...prev].slice(0, 10));
          }
      }, 10000);
      return () => clearInterval(interval);
  }, [identity, isDead]);

  // Achievement Check Logic... (Shortened for brevity, logic identical to previous step)
  useEffect(() => {
      if(!identity) return;
      const newUnlocks: Achievement[] = [];
      const currentIds = identity.achievements.map(a => a.id);
      if(identity.stats.postsCreated >= 5 && !currentIds.includes('ach_yap')) newUnlocks.push(ACHIEVEMENTS_LIST.find(a => a.id === 'ach_yap')!);
      if(identity.stats.rageSpent >= 500 && !currentIds.includes('ach_whale')) newUnlocks.push(ACHIEVEMENTS_LIST.find(a => a.id === 'ach_whale')!);
      if(identity.stats.timeAlive >= 600 && !currentIds.includes('ach_survivor')) newUnlocks.push(ACHIEVEMENTS_LIST.find(a => a.id === 'ach_survivor')!);
      if(identity.stats.hatesGiven >= 5 && !currentIds.includes('ach_toxic')) newUnlocks.push(ACHIEVEMENTS_LIST.find(a => a.id === 'ach_toxic')!);
      if(newUnlocks.length > 0) {
          setIdentity(prev => prev ? ({ ...prev, achievements: [...prev.achievements, ...newUnlocks] }) : null);
          newUnlocks.forEach(u => setNotifications(prev => [{ id: Date.now().toString(), title: "ACHIEVEMENT UNLOCKED", message: u.name, type: 'system', timestamp: Date.now(), read: false }, ...prev]));
      }
  }, [identity?.stats]);

  const handleEnter = async () => {
    setLoading(true); setGenerating(true);
    setTimeout(async () => {
        const id = await generateIdentity();
        const expiresAt = Date.now() + (23 * 60 * 1000); 
        setIdentity({ ...id, fingerprint: Math.random().toString(36).substring(7), expiresAt: expiresAt, balance: 0, isVerified: false, stats: { postsCreated: 0, rageSpent: 0, hatesGiven: 0, timeAlive: 0 }, achievements: [] });
        setSessionEnd(expiresAt); setGenerating(false); setShowIdentityModal(true); setLoading(false);
    }, 1500);
  };

  const confirmIdentity = () => setShowIdentityModal(false);

  const handleUpdateBalance = (amount: number): boolean => {
      if (amount < 0) triggerShake(); // Shake on spending
      
      let success = false;
      setIdentity(prev => {
          if(!prev) return null;
          if (amount < 0 && prev.balance + amount < 0) return prev; // Insufficient funds
          
          success = true;
          const newStats = { ...prev.stats };
          if(amount < 0) { newStats.rageSpent += Math.abs(amount); if(amount === -50) newStats.hatesGiven += 1; }
          return { ...prev, balance: prev.balance + amount, stats: newStats };
      });
      return success;
  };

  const handlePurchase = async (item: StoreItem): Promise<boolean> => {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (!identity) return false;
      let success = false;
      setIdentity(prev => {
          if (!prev) return null;
          success = true;
          let updates = { ...prev };
          if (item.effect === 'currency' && item.amount) updates.balance += item.amount;
          else if (item.effect === 'time' && item.amount) setSessionEnd(curr => (curr || Date.now()) + (item.amount! * 60 * 1000));
          else if (item.effect === 'status') updates.isVerified = true;
          return updates;
      });
      return success;
  };

  const handleBurn = async () => {
      if (!identity) return;
      const advice = await fetchExitWisdom();
      setExitAdvice(advice); setAutopsyStats({ balance: identity.balance }); setIsDead(true);
      const banTime = Date.now() + 60000; localStorage.setItem('fcx_ban_until', banTime.toString()); setBannedUntil(banTime);
  };

  const handleRespawn = () => { if (bannedUntil) return; setIsDead(false); setIdentity(null); setAutopsyStats(null); };

  const handleGambleResult = (outcome: 'win' | 'jackpot' | 'death') => {
      if (!identity) return;
      if (outcome === 'death') handleBurn();
      else if (outcome === 'win') setIdentity(prev => prev ? ({ ...prev, balance: prev.balance * 2 }) : null);
      else if (outcome === 'jackpot') setIdentity(prev => prev ? ({ ...prev, balance: prev.balance * 10 }) : null);
  };

  const handleReadNotifs = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const handleAgeVerify = () => { localStorage.setItem('fcx_age_verified', 'true'); setAgeVerified(true); }

  if (!ageVerified) return <AgeGate onVerify={handleAgeVerify} />;
  if (bannedUntil && !isDead) return <LandingPage onEnter={handleEnter} bannedUntil={bannedUntil} isLoading={generating} />;
  if (isDead) return <DeathScreen stats={autopsyStats} advice={exitAdvice} onRespawn={handleRespawn} />;
  if (!identity) return <LandingPage onEnter={handleEnter} bannedUntil={bannedUntil} isLoading={generating} />;

  return (
    <div className={screenShake ? 'animate-shake' : ''}>
      {showIdlePredator && <IdlePredator onWakeUp={handleWakeUp} />}
      {showIdentityModal && (
        <div className="fixed inset-0 z-50 bg-white dark:bg-black flex flex-col items-center justify-center p-6 animate-in fade-in duration-300">
           <div className="max-w-md w-full text-center">
               <h2 className="text-zinc-500 font-mono uppercase tracking-widest mb-8">We don't care about you.</h2>
               <div className="mb-2 text-zinc-600 text-xs uppercase">Here is your temporary aka:</div>
               <div className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 mb-8 flex flex-col items-center gap-4 relative overflow-hidden group">
                   <div className="text-6xl animate-bounce">{identity.avatar}</div>
                   <div className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tighter break-all">@{identity.handle}</div>
                   <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="w-4 h-4 text-zinc-500" /></div>
               </div>
               <button onClick={confirmIdentity} className="w-full bg-black dark:bg-white text-white dark:text-black font-bold py-4 hover:opacity-80 transition-colors uppercase tracking-widest text-sm flex items-center justify-center gap-2">Enter The Void <ArrowRight className="w-4 h-4" /></button>
           </div>
        </div>
      )}
      <VoidTerminal identity={identity} onLogout={handleBurn} onBurn={handleBurn} onUpdateBalance={handleUpdateBalance} onGamble={handleGambleResult} onPurchase={handlePurchase} notifications={notifications} onReadNotifications={handleReadNotifs} toggleTheme={toggleTheme} isDarkMode={theme === 'dark'} autoJoinRoom={pendingJoinRoom} onInteraction={handleInteraction} />
      {!showIdentityModal && <div className="fixed bottom-safe right-0 p-1 bg-black text-[10px] text-red-600 font-mono z-50 border-tl border-red-900/30 flex items-center gap-1 opacity-50 hover:opacity-100 transition-opacity cursor-help" title="Session Autodestruct"><Timer className="w-3 h-3" /> DEATH IN: {timeRemaining}</div>}
      <div className="fixed bottom-safe left-0 p-1 text-[8px] text-zinc-500/50 font-mono pointer-events-none z-0">EST. 2025 // FCX.U</div>
    </div>
  );
};

export default App;
