
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ICONS } from '../constants';
import { getMarketInsights } from '../services/geminiService';

const SendMoney: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [amount, setAmount] = useState('1000');
    const [insight, setInsight] = useState('Loading intelligence...');
    
    // Check if we just picked a recipient
    const recipient = location.state?.recipient || null;

    useEffect(() => {
        getMarketInsights(['USD', 'EUR']).then(setInsight);
    }, []);

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md">
                <button onClick={() => navigate('/dashboard')} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center pr-10">Send Money</h2>
            </header>

            <main className="p-6">
                <h1 className="text-[32px] font-extrabold leading-tight mb-8">Set your transfer</h1>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-500 ml-1">Recipient</label>
                        <button 
                            onClick={() => navigate('/select-recipient')}
                            className="w-full p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5 flex items-center justify-between group"
                        >
                            <div className="flex items-center gap-3">
                                {recipient ? (
                                    <>
                                        <img src={recipient.avatar} className="w-10 h-10 rounded-full" alt={recipient.name} />
                                        <div className="text-left">
                                            <p className="font-bold leading-none mb-1">{recipient.name}</p>
                                            <p className="text-xs text-slate-500">{recipient.bank || 'GlobalSend Wallet'}</p>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                                            <ICONS.Profile />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-bold leading-none mb-1">Choose a contact</p>
                                            <p className="text-xs text-slate-500">Search by name or email</p>
                                        </div>
                                    </>
                                )}
                            </div>
                            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">swap_horiz</span>
                        </button>
                    </div>

                    <div className="bg-surface-light dark:bg-surface-dark rounded-[32px] border border-gray-100 dark:border-white/5 overflow-hidden">
                        <div className="p-6 space-y-4">
                            <div className="flex justify-between items-center text-slate-500 text-sm">
                                <span>You send</span>
                                <div className="flex items-center gap-2 bg-background-light dark:bg-background-dark px-3 py-1.5 rounded-full border border-gray-100 dark:border-white/5">
                                    <span className="text-xs">🇺🇸</span>
                                    <span className="font-bold text-slate-900 dark:text-white">USD</span>
                                    <span className="material-symbols-outlined text-xs">expand_more</span>
                                </div>
                            </div>
                            <input 
                                type="number" 
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full bg-transparent text-5xl font-black focus:outline-none placeholder-slate-300"
                                placeholder="0.00"
                            />
                            
                            <div className="flex items-center gap-2 py-2">
                                <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-[14px]">show_chart</span>
                                    1 USD = 0.92 EUR
                                </div>
                            </div>

                            <div className="flex justify-between items-center text-slate-500 text-sm pt-4 border-t border-gray-100 dark:border-white/5">
                                <span>Recipient receives</span>
                                <div className="flex items-center gap-2 bg-background-light dark:bg-background-dark px-3 py-1.5 rounded-full border border-gray-100 dark:border-white/5">
                                    <span className="text-xs">🇪🇺</span>
                                    <span className="font-bold text-slate-900 dark:text-white">EUR</span>
                                    <span className="material-symbols-outlined text-xs">expand_more</span>
                                </div>
                            </div>
                            <p className="text-4xl font-bold text-slate-900 dark:text-white">{(Number(amount) * 0.92).toFixed(2)}</p>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">auto_awesome</span>
                        </div>
                        <div className="space-y-1">
                            <p className="text-xs font-bold uppercase tracking-wider text-primary">Intelligent Forecast</p>
                            <p className="text-sm leading-relaxed">{insight}</p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="fixed bottom-0 left-0 right-0 p-6 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md max-w-md mx-auto">
                <button 
                    disabled={!recipient}
                    onClick={() => navigate('/transfer-review', { state: { amount, recipient } })}
                    className="w-full bg-primary disabled:opacity-50 disabled:grayscale hover:bg-blue-600 transition-all text-white font-bold h-14 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                >
                    Continue to Review
                    <ICONS.Back />
                </button>
            </footer>
        </div>
    );
};

export default SendMoney;
