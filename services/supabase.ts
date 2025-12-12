
import { createClient } from '@supabase/supabase-js';
import { ChatMessage, RagePost } from '../types';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

export const isMultiplayerEnabled = !!(supabaseUrl && supabaseAnonKey);

export const supabase = isMultiplayerEnabled 
  ? createClient(supabaseUrl!, supabaseAnonKey!) 
  : null;

// --- REALTIME CHAT (THE PIT) ---

export const sendRealMessage = async (content: string, handle: string, avatar: string, isVerified: boolean) => {
    if (!supabase) return null;
    const { error } = await supabase
        .from('messages')
        .insert({ content, author_handle: handle, avatar, is_verified: isVerified });
    if (error) console.error("Failed to send to void:", error);
};

export const subscribeToPit = (onMessage: (msg: ChatMessage) => void) => {
    if (!supabase) return () => {};

    const channel = supabase
        .channel('public:messages')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
            const newMsg = payload.new;
            const chatMsg: ChatMessage = {
                id: newMsg.id.toString(),
                authorHandle: newMsg.author_handle,
                avatar: newMsg.avatar,
                content: newMsg.content,
                timestamp: new Date(newMsg.created_at).getTime(),
                isUser: false // Will be checked against local ID in UI
            };
            onMessage(chatMsg);
        })
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
};

export const fetchRecentMessages = async (): Promise<ChatMessage[]> => {
    if (!supabase) return [];
    
    const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

    if (error) {
        console.error("Error fetching history:", error);
        return [];
    }

    return data.map((m: any) => ({
        id: m.id.toString(),
        authorHandle: m.author_handle,
        avatar: m.avatar,
        content: m.content,
        timestamp: new Date(m.created_at).getTime(),
        isUser: false
    })).reverse();
};

// --- REALTIME FEED (THE VOID) ---

export const postToRealVoid = async (post: RagePost) => {
    if(!supabase) return;
    
    const { error } = await supabase.from('posts').insert({
        content: post.content,
        author_handle: post.authorHandle,
        avatar: post.avatar,
        value: post.value,
        lifespan: post.lifespan
    });
    if(error) console.error("Void rejected post:", error);
}

export const subscribeToVoid = (onPost: (post: RagePost) => void) => {
    if (!supabase) return () => {};

    const channel = supabase
        .channel('public:posts')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'posts' }, (payload) => {
            const newPost = payload.new;
            onPost({
                id: newPost.id,
                authorHandle: newPost.author_handle,
                avatar: newPost.avatar,
                content: newPost.content,
                value: newPost.value,
                timestamp: new Date(newPost.created_at).getTime(),
                lifespan: newPost.lifespan,
                isPremium: false,
                locationOffset: { x: Math.random(), y: Math.random() } // Client-side jitter
            });
        })
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
}
