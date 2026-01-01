
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { useGlobalState } from '../context/GlobalContext';

const EmergencyLockdown: React.FC = () => {
    const navigate = useNavigate();
    const { state, setSystemLocked } = useGlobalState();
    const [step, setStep] = useState(state.systemLocked ? 3 : 1);
    const [progress, setProgress] = useState(0);

    const initiateLockdown = () => {
        setStep(2);
        let p = 0;
        const interval = setInterval(() => {
            p += 5;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setSystemLocked(true);
                setStep(3);
            }
        }, 80);
    };

    const deactivateLockdown = () => {
        setSystemLocked(false);
        setStep(1);
    };

    return (
        <div className="flex flex-col min-h-screen bg-slate-900 text-white max-w-md mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-red-900/10 pointer-events-none animate-pulse"></div>
            
            <header className="p-6 flex items-center justify-between relative z-10">
                <button onClick={() => navigate('/super')} className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5">
                    <ICONS.Back />
                </button>
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-red-500">warning</span>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Protocol Red Control</span>
                </div>
                <div className="w-10 h-10"></div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-8 relative z-10">
                {step === 1 && (
                    <div className="space-y-10 text-center animate-in fade-in zoom-in duration-300">
                        <div className="w-24 h-24 rounded-[32px] bg-red-500/10 border-2 border-red-500/30 flex items-center justify-center mx-auto shadow-2xl shadow-red-500/20">
                            <span className="material-symbols-outlined text-red-500 text-5xl">lock_reset</span>
                        </div>
                        <div className="space-y-4">
                            <h1 className="text-3xl font-black tracking-tight">System Lockdown</h1>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                This will immediately freeze all activity across all user and admin modules.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <input 
                                type="password" 
                                placeholder="MASTER AUTH KEY"
                                className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl text-center text-xl font-mono tracking-widest focus:border-red-500 outline-none transition-all"
                            />
                            <button 
                                onClick={initiateLockdown}
                                className="w-full h-14 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl shadow-xl shadow-red-900/40 active:scale-95 transition-all"
                            >
                                CONFIRM LOCKDOWN
                            </button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="w-full space-y-8 animate-in fade-in duration-500 text-center">
                        <h2 className="text-xl font-black uppercase tracking-[0.4em] text-red-500 animate-pulse">Pushing Security Blocks</h2>
                        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-red-600 transition-all duration-100" style={{ width: `${progress}%` }}></div>
                        </div>
                        <div className="font-mono text-[10px] text-slate-500 text-left space-y-1 bg-black/40 p-4 rounded-xl">
                            <p>> DISCONNECTING NODES...</p>
                            <p>> BROADCASTING LOCKDOWN SIGNAL...</p>
                            <p>> SECURING USER WALLETS...</p>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-8 text-center animate-in zoom-in duration-500">
                        <div className="w-24 h-24 rounded-full bg-red-600 flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(220,38,38,0.5)]">
                            <span className="material-symbols-outlined text-white text-5xl">security</span>
                        </div>
                        <div className="space-y-2">
                            <h1 className="text-3xl font-black">PLATFORM FROZEN</h1>
                            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Global Status: OFFLINE</p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <button 
                                onClick={deactivateLockdown}
                                className="px-8 h-12 bg-white text-slate-900 rounded-full font-black text-xs uppercase tracking-widest transition-all"
                            >
                                Restore System Access
                            </button>
                            <button 
                                onClick={() => navigate('/super')}
                                className="px-8 h-12 border border-white/20 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white/5 transition-all"
                            >
                                Exit Terminal
                            </button>
                        </div>
                    </div>
                )}
            </main>

            <footer className="p-8 text-center opacity-40">
                <p className="text-[10px] font-black uppercase tracking-widest text-red-500">Super Administrator Session Active</p>
            </footer>
        </div>
    );
};

export default EmergencyLockdown;
