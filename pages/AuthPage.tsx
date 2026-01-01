
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ICONS } from '../constants';

type Persona = 'user' | 'admin' | 'super';
type Mode = 'login' | 'signup';

const AuthPage: React.FC = () => {
    const { persona = 'user', mode = 'login' } = useParams<{ persona: Persona; mode: Mode }>();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [show2FA, setShow2FA] = useState(false);
    
    // Config based on persona
    const config = {
        user: {
            title: 'GlobalSend Mobile',
            subtitle: mode === 'login' ? 'Welcome back to your wallet' : 'Join 2M+ users worldwide',
            color: 'bg-primary',
            btnText: mode === 'login' ? 'Sign In' : 'Create Account',
            target: '/dashboard',
            icon: 'person'
        },
        admin: {
            title: 'Admin Portal',
            subtitle: mode === 'login' ? 'Enterprise Access Required' : 'Register as Compliance Staff',
            color: 'bg-slate-800',
            btnText: mode === 'login' ? 'Authorize Access' : 'Register Staff',
            target: '/admin',
            icon: 'admin_panel_settings'
        },
        super: {
            title: 'Mission Control',
            subtitle: mode === 'login' ? 'Master Authentication' : 'Initialize Root Access',
            color: 'bg-amber-500',
            btnText: mode === 'login' ? 'Unlock Terminal' : 'Establish Root',
            target: '/super',
            icon: 'security'
        }
    }[persona as Persona];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate high-security check for Super Admin
        if (persona === 'super' && mode === 'login' && !show2FA) {
            setTimeout(() => {
                setShow2FA(true);
                setIsSubmitting(false);
            }, 1000);
            return;
        }

        // Standard redirect simulation
        setTimeout(() => {
            navigate(config.target);
        }, 1500);
    };

    return (
        <div className={`min-h-screen w-full max-w-md mx-auto flex flex-col bg-background-light dark:bg-background-dark overflow-hidden`}>
            {/* Dynamic Background Accents */}
            <div className={`absolute top-0 left-0 w-full h-64 ${config.color} opacity-10 blur-[100px] pointer-events-none`}></div>
            
            <header className="p-6 flex items-center justify-between relative z-10">
                <button onClick={() => navigate('/')} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-white/5">
                    <ICONS.Back />
                </button>
                <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg ${config.color} text-white flex items-center justify-center shadow-lg`}>
                        <span className="material-symbols-outlined text-[18px]">{config.icon}</span>
                    </div>
                    <span className="font-black tracking-tighter">{config.title}</span>
                </div>
                <div className="w-10 h-10"></div>
            </header>

            <main className="flex-1 p-6 flex flex-col justify-center relative z-10">
                <div className="mb-10">
                    <h1 className="text-4xl font-black tracking-tight mb-2">
                        {show2FA ? 'Verification' : mode === 'login' ? 'Sign In' : 'Sign Up'}
                    </h1>
                    <p className="text-slate-500 font-medium">{show2FA ? 'A security code was sent to your master device' : config.subtitle}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!show2FA ? (
                        <>
                            {mode === 'signup' && (
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                                    <input 
                                        required
                                        className="w-full h-14 bg-white dark:bg-surface-dark border-none rounded-2xl px-5 text-sm font-bold shadow-sm focus:ring-2 focus:ring-primary/20"
                                        placeholder="John Doe"
                                    />
                                </div>
                            )}
                            
                            <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                                <input 
                                    type="email"
                                    required
                                    className="w-full h-14 bg-white dark:bg-surface-dark border-none rounded-2xl px-5 text-sm font-bold shadow-sm focus:ring-2 focus:ring-primary/20"
                                    placeholder="name@company.com"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</label>
                                <input 
                                    type="password"
                                    required
                                    className="w-full h-14 bg-white dark:bg-surface-dark border-none rounded-2xl px-5 text-sm font-bold shadow-sm focus:ring-2 focus:ring-primary/20"
                                    placeholder="••••••••"
                                />
                            </div>

                            {persona === 'admin' && mode === 'signup' && (
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Employee Staff ID</label>
                                    <input 
                                        required
                                        className="w-full h-14 bg-white dark:bg-surface-dark border-none rounded-2xl px-5 text-sm font-bold shadow-sm focus:ring-2 focus:ring-primary/20"
                                        placeholder="ADM-XXXX"
                                    />
                                </div>
                            )}

                            {persona === 'super' && mode === 'signup' && (
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Master Access Key</label>
                                    <input 
                                        type="password"
                                        required
                                        className="w-full h-14 bg-white dark:bg-surface-dark border-none rounded-2xl px-5 text-sm font-bold shadow-sm focus:ring-2 focus:ring-amber-500/20"
                                        placeholder="ROOT-KEY-••••"
                                    />
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex justify-between gap-2">
                                {[1,2,3,4,5,6].map(i => (
                                    <input 
                                        key={i}
                                        type="text"
                                        maxLength={1}
                                        className="w-full h-14 bg-white dark:bg-surface-dark border-none rounded-xl text-center text-xl font-black shadow-sm focus:ring-2 focus:ring-amber-500/20"
                                    />
                                ))}
                            </div>
                            <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Resend code in 0:45</p>
                        </div>
                    )}

                    <button 
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full h-14 ${config.color} text-white font-black rounded-2xl shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 mt-4`}
                    >
                        {isSubmitting ? (
                            <span className="material-symbols-outlined animate-spin">progress_activity</span>
                        ) : (
                            <>
                                {config.btnText}
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <button 
                        onClick={() => navigate(`/auth/${persona}/${mode === 'login' ? 'signup' : 'login'}`)}
                        className="text-xs font-bold text-slate-500 hover:text-primary transition-colors"
                    >
                        {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                        <span className="underline">{mode === 'login' ? 'Sign Up' : 'Log In'}</span>
                    </button>
                </div>
            </main>

            {isSubmitting && (
                <div className="fixed inset-0 z-[100] bg-white/60 dark:bg-background-dark/60 backdrop-blur-md flex flex-col items-center justify-center gap-4 animate-in fade-in duration-300">
                    <div className={`w-16 h-16 rounded-3xl ${config.color} flex items-center justify-center text-white shadow-2xl animate-bounce`}>
                        <span className="material-symbols-outlined text-4xl">{config.icon}</span>
                    </div>
                    <p className="text-xs font-black uppercase tracking-[0.3em] animate-pulse">Establishing Secure Session</p>
                </div>
            )}

            <footer className="p-6 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Protected by Hardware-Level Encryption
            </footer>
        </div>
    );
};

export default AuthPage;
