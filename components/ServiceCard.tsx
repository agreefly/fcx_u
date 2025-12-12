
import React, { useState } from 'react';
import { RagePost } from '../types';
import { DollarSign, Clock, MapPin, Zap, MessageSquare, Share2, Check, Flag } from 'lucide-react';

interface RagePostCardProps {
  post: RagePost;
  onHate: (id: string) => void;
  onReply?: (post: RagePost) => void;
  onReport: (id: string) => void;
}

const RagePostCard: React.FC<RagePostCardProps> = ({ post, onHate, onReply, onReport }) => {
  const [copied, setCopied] = useState(false);
  const isCritical = post.lifespan < 60 && post.lifespan > 0; // Less than a minute left
  const isDead = post.lifespan <= 0; // Expired
  const glitchEffect = post.isPremium ? "animate-pulse" : "";

  // Format lifespan as MM:SS
  const mins = Math.max(0, Math.floor(post.lifespan / 60));
  const secs = Math.max(0, post.lifespan % 60);
  const timeDisplay = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const fakeLink = `https://fcx.u/p/${post.id}`;
    navigator.clipboard.writeText(`Check this garbage: ${fakeLink}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div 
      className={`
        relative group border-b p-6 transition-all duration-300
        border-zinc-200 dark:border-zinc-800 
        hover:bg-zinc-100 dark:hover:bg-zinc-900/50
        ${isDead ? 'animate-incinerate' : ''}
        ${post.isPremium ? 'bg-yellow-50 dark:bg-zinc-900/20' : 'bg-white dark:bg-transparent'}
      `}
    >
      {/* Glitch Overlay for Premium */}
      {post.isPremium && (
        <div className="absolute top-0 right-0 p-1">
          <Zap className="w-3 h-3 text-yellow-500 dark:text-yellow-400" />
        </div>
      )}

      {/* Header: Identity & Time */}
      <div className="flex justify-between items-start mb-3 font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded border flex items-center justify-center text-lg shadow-inner select-none bg-zinc-100 border-zinc-300 dark:bg-zinc-800 dark:border-zinc-700" title="Anon Avatar">
            {post.avatar}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`font-bold tracking-wider uppercase text-sm ${post.isPremium ? 'text-yellow-600 dark:text-yellow-400' : 'text-zinc-600 dark:text-zinc-400'}`}>
                @{post.authorHandle}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] uppercase text-zinc-500 dark:text-zinc-600">
              <MapPin className="w-3 h-3" />
              <span>Offset ±{(post.locationOffset.x + post.locationOffset.y).toFixed(1)}km</span>
            </div>
          </div>
        </div>
        <div className={`flex items-center gap-1 ${isCritical ? 'text-red-500 animate-pulse' : 'text-zinc-400 dark:text-zinc-500'}`}>
          <Clock className="w-3 h-3" />
          <span>{isDead ? 'DELETED' : timeDisplay}</span>
        </div>
      </div>

      {/* Content */}
      <div className={`text-sm md:text-base leading-relaxed mb-4 ${glitchEffect} font-mono pl-11 text-zinc-800 dark:text-zinc-200`}>
        {post.content}
        {post.mediaUrl && (
            <div className="mt-3 relative overflow-hidden border border-zinc-300 dark:border-zinc-800">
                <div className="absolute inset-0 bg-red-500 mix-blend-overlay opacity-20 animate-pulse"></div>
                <img src={post.mediaUrl} alt="corrupted" className="w-full h-48 object-cover grayscale contrast-150 hover:grayscale-0 transition-all" />
            </div>
        )}
      </div>

      {/* Footer: Actions */}
      <div className="flex justify-between items-center pl-11">
        <div className="flex items-center gap-2 font-mono font-bold text-lime-600 dark:text-lime-500">
          <DollarSign className="w-4 h-4" />
          <span>{post.value.toLocaleString()}</span>
          <span className="text-xs font-normal text-zinc-500 dark:text-zinc-600 uppercase ml-1">Rage Value</span>
        </div>
        
        <div className="flex gap-2">
          {/* Report Button (Required for App Store) */}
          <button 
             onClick={(e) => { e.stopPropagation(); onReport(post.id); }}
             className="p-1.5 text-zinc-400 hover:text-red-600 dark:text-zinc-600 dark:hover:text-red-500"
             title="Report Content"
          >
              <Flag className="w-4 h-4" />
          </button>

          <button 
             onClick={handleShare}
             className="p-1.5 text-zinc-400 hover:text-black dark:text-zinc-500 dark:hover:text-white"
             title="Share Fake Link"
          >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Share2 className="w-4 h-4" />}
          </button>

          {onReply && (
            <button
              onClick={(e) => { e.stopPropagation(); onReply(post); }}
              className="flex items-center gap-1 px-3 py-1.5 border transition-colors text-xs uppercase font-bold tracking-widest rounded-sm border-zinc-300 text-zinc-500 hover:bg-zinc-200 hover:text-black dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <MessageSquare className="w-3 h-3" /> Start Beef
            </button>
          )}

          <button 
            onClick={(e) => { e.stopPropagation(); onHate(post.id); }}
            className="px-4 py-1.5 border text-xs uppercase font-bold tracking-widest rounded-sm transition-colors bg-red-50 border-red-200 text-red-600 hover:bg-red-500 hover:text-white dark:bg-red-900/20 dark:border-red-900/50 dark:text-red-500 dark:hover:bg-red-600 dark:hover:text-white"
          >
            Hate This ($50)
          </button>
        </div>
      </div>
    </div>
  );
};

export default RagePostCard;
