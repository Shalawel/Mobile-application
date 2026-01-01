
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const ReceiveMoney: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center pr-10">Receive Funds</h2>
            </header>

            <main className="p-6 flex flex-col items-center">
                <h1 className="text-[32px] font-extrabold leading-tight mb-8 text-center">Your QR Code</h1>

                <div className="bg-white dark:bg-surface-dark p-8 rounded-[40px] shadow-2xl border border-gray-100 dark:border-white/5 mb-8">
                    <div className="w-64 h-64 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                        <span className="material-symbols-outlined text-8xl text-primary opacity-80 group-hover:scale-110 transition-transform">qr_code_2</span>
                    </div>
                </div>

                <div className="w-full space-y-4">
                    <div className="p-5 rounded-3xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                                <span className="material-symbols-outlined">wallet</span>
                            </div>
                            <div className="text-left min-w-0">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GlobalSend ID</p>
                                <p className="font-bold truncate">GS-USER-8823901</p>
                            </div>
                        </div>
                        <button className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary active:scale-90 transition-transform">
                            <span className="material-symbols-outlined">content_copy</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button className="h-14 bg-primary text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-[0.98]">
                            <ICONS.Share />
                            Share Link
                        </button>
                        <button className="h-14 bg-slate-900 dark:bg-slate-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98]">
                            <span className="material-symbols-outlined">download</span>
                            Save Image
                        </button>
                    </div>
                </div>

                <div className="mt-10 p-6 rounded-[32px] bg-slate-50 dark:bg-white/5 text-center space-y-2">
                    <p className="text-xs font-bold text-slate-500">Only send <span className="text-primary">USD</span> or <span className="text-primary">EUR</span> to this address.</p>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest leading-relaxed">Transactions are processed instantly within the GlobalSend Network.</p>
                </div>
            </main>
        </div>
    );
};

export default ReceiveMoney;
