
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ICONS } from '../constants';

const TransferStatus: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { amount = '0', recipient } = location.state || {};

    return (
        <div className="flex flex-col h-screen max-w-md mx-auto bg-background-light dark:bg-background-dark">
            <header className="p-4 flex justify-end">
                <button onClick={() => navigate('/dashboard')} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800">
                    <span className="material-symbols-outlined">close</span>
                </button>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center px-8 text-center">
                <div className="mb-10 relative group">
                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse"></div>
                    <div className="relative w-28 h-28 rounded-[40px] bg-primary/10 border border-primary/20 flex items-center justify-center shadow-2xl transition-transform hover:scale-105">
                        <span className="material-symbols-outlined text-primary text-[56px] font-bold animate-in zoom-in duration-500">verified</span>
                    </div>
                </div>

                <h1 className="text-[32px] font-black tracking-tighter mb-4 leading-none">Transfer Sent!</h1>
                
                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 rounded-full mb-8">
                    <span className="material-symbols-outlined text-emerald-500 text-[18px] animate-pulse">check_circle</span>
                    <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Processing Successfully</span>
                </div>

                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-10 max-w-[280px]">
                    Your funds are on the way to <span className="text-slate-900 dark:text-white font-black">{recipient?.name || 'the recipient'}</span>. We'll notify you when it arrives.
                </p>

                <div className="w-full p-6 bg-white dark:bg-surface-dark rounded-[32px] border border-gray-100 dark:border-white/5 space-y-4 shadow-xl">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Reference Number</span>
                        <span className="text-xs font-black text-primary">GS-8392-1042</span>
                    </div>
                    <div className="h-px bg-slate-100 dark:bg-white/5 w-full"></div>
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Paid</span>
                        <span className="text-xl font-black">${Number(amount).toLocaleString()}</span>
                    </div>
                    {recipient && (
                        <div className="flex items-center gap-3 pt-2">
                            <img src={recipient.avatar} className="w-8 h-8 rounded-full shadow-md" alt={recipient.name} />
                            <div className="text-left">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">To</p>
                                <p className="text-sm font-black">{recipient.name}</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <footer className="p-6 space-y-3">
                <button 
                    onClick={() => navigate('/history')}
                    className="w-full h-14 bg-primary hover:bg-blue-600 transition-all text-white font-black rounded-2xl shadow-xl shadow-primary/20 active:scale-[0.98]"
                >
                    View in History
                </button>
                <button 
                    onClick={() => navigate('/dashboard')}
                    className="w-full h-14 bg-transparent text-slate-900 dark:text-white font-black rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                    Return to Dashboard
                </button>
            </footer>
        </div>
    );
};

export default TransferStatus;
