

export interface RagePost {
  id: string;
  authorHandle: string; // The random insult name
  avatar: string; // The insulting avatar emoji
  content: string;
  mediaUrl?: string; // Optional glitch image
  value: number; // Rage money amount
  timestamp: number; // Creation time
  lifespan: number; // Seconds remaining (starts at 23 mins)
  isPremium: boolean; // Did they pay to post?
  locationOffset: { x: number, y: number }; // Fake jitter
}

export interface ChatMessage {
  id: string;
  authorHandle: string;
  avatar: string;
  content: string;
  timestamp: number;
  isUser: boolean; // Is this the current user?
}

export interface Achievement {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockedAt?: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'alert' | 'mention' | 'system';
  timestamp: number;
  read: boolean;
}

export interface UserStats {
  postsCreated: number;
  rageSpent: number;
  hatesGiven: number;
  timeAlive: number;
}

export interface Identity {
  handle: string;
  avatar: string;
  fingerprint: string; // Fake hash
  expiresAt: number;
  balance: number; // User's Rage Money wallet
  isVerified: boolean; // Bought the blue check
  stats: UserStats;
  achievements: Achievement[];
}

export interface VoidResponse {
  posts: RagePost[];
}

export interface DeadLegend {
  id: string;
  handle: string;
  avatar: string;
  netWorth: number;
  causeOfDeath: string;
  timeWasted: string;
}

export interface StoreItem {
  id: string;
  name: string;
  description: string;
  price: string;
  effect: 'currency' | 'time' | 'status';
  amount?: number; // Amount of currency or time (minutes)
}

export interface MicroTask {
  id: string;
  description: string;
  type: 'binary' | 'hash'; // binary = decision, hash = manual clicking
  reward: number;
  options?: [string, string]; // For binary choice
  target?: number; // Clicks required for hash
}
