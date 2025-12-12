
import React, { useState, useEffect } from 'react';
import { MicroTask } from '../types';
import { fetchMicroTask } from '../services/geminiService';
import { X, Cpu, Check, Loader2, Zap } from 'lucide-react';

interface MicroServiceProps {
    onClose: () => void;
    onComplete: (reward: number) => void;
}

const MicroServiceModal: React.FC<MicroServiceProps> = ({ onClose, onComplete }) => {
    const [task, setTask] = useState<MicroTask | null>(null);
    const [loading, setLoading] = useState(true);
    const [hashCount, setHashCount] = useState(0);
    const [completed, setCompleted] = useState(false);
    const [msg, setMsg] = useState("");

    const loadTask = async () => {
        setLoading(true);
        setCompleted(false);
        setHashCount(0);
        setMsg("");
        const t = await fetchMicroTask();
        setTask(t);
        setLoading(false);
    };

    useEffect(() => {
        loadTask();
    }, []);

    const handleHashClick = () => {
        if (!task || task.type !== 'hash' || !task.target) return;
        const newCount = hashCount + 1;
        setHashCount(newCount);
        
        if (newCount >= task.target) {
            finishTask();
        }
    };

    const handleOptionClick = () => {
        finishTask();
    };

    const finishTask = () => {
        if (!task || completed) return;
        setCompleted(true);
        onComplete(task.reward);
        setMsg(`PAYMENT RECEIVED: $${task.reward.toFixed(4)}`);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
            <div className="bg-zinc-950 border-2 border-green-500/50 w-full max-w-md p-6 relative shadow-[0_0_30px_rgba(34,197,94,0.2)] m-4 font-mono">
                <button onClick={onClose} className="absolute top-4 right-4 text-green-500 hover:text-white"><X /></button>

                <div className="flex items-center gap-2 text-green-500 mb-6 border-b border-green-900 pb-2">
                    <Cpu className="w-6 h-6 animate-pulse" />
                    <h2 className="text-xl font-bold uppercase tracking-wider">The Micro-Service</h2>
                </div>

                <div className="min-h-[200px] flex flex-col justify-center">
                    {loading ? (
                        <div className="text-center text-green-500/50 animate-pulse">
                            <Loader2 className="w-8 h-8 mx-auto mb-2 animate-spin" />
                            <p>ALLOCATING RESOURCES...</p>
                        </div>
                    ) : completed ? (
                        <div className="text-center">
                            <Check className="w-12 h-12 text-green-500 mx-auto mb-4" />
                            <p className="text-green-400 font-bold text-lg mb-2">TASK EXECUTED</p>
                            <p className="text-green-600 text-sm mb-6">{msg}</p>
                            <button 
                                onClick={loadTask}
                                className="bg-green-600 text-black font-bold px-6 py-3 hover:bg-green-500 w-full uppercase"
                            >
                                Next Task
                            </button>
                        </div>
                    ) : (
                        <div>
                            <div className="mb-2 text-xs text-green-700 uppercase">Current Assignment ID: {task?.id}</div>
                            <div className="text-white text-lg font-bold mb-8 leading-relaxed border-l-4 border-green-500 pl-4 py-2 bg-green-900/10">
                                {task?.description}
                            </div>

                            {task?.type === 'hash' ? (
                                <div>
                                    <div className="w-full bg-zinc-900 h-2 mb-4 border border-zinc-800">
                                        <div 
                                            className="h-full bg-green-500 transition-all duration-75"
                                            style={{ width: `${(hashCount / (task.target || 10)) * 100}%` }}
                                        ></div>
                                    </div>
                                    <button 
                                        onClick={handleHashClick}
                                        className="w-full bg-zinc-900 border border-green-500 text-green-500 hover:bg-green-900/30 py-4 font-bold uppercase active:scale-95 transition-transform"
                                    >
                                        <Zap className="w-4 h-4 inline mr-2" />
                                        EXECUTE HASH ({hashCount}/{task.target})
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-4">
                                    {task?.options?.map((opt, i) => (
                                        <button 
                                            key={i}
                                            onClick={handleOptionClick}
                                            className="bg-zinc-900 border border-green-500 text-green-500 hover:bg-green-500 hover:text-black py-4 font-bold uppercase transition-colors"
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="mt-6 text-right text-xs text-green-700">
                                EST. REWARD: ${task?.reward.toFixed(4)}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MicroServiceModal;
