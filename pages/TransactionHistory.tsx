
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { useGlobalState } from '../context/GlobalContext';

const TransactionHistory: React.FC = () => {
    const navigate = useNavigate();
    const { state } = useGlobalState();
    const { transactions } = state;

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <h2 className="text-xl font-black tracking-tight flex-1">Payment History</h2>
                <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800">
                    <ICONS.Tune />
                </button>
            </header>

            <main className="p-4 space-y-6">
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                        <span className="material-symbols-outlined">search</span>
                    </span>
                    <input 
                        className="w-full bg-white dark:bg-surface-dark border-none rounded-2xl h-12 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 placeholder-slate-400 text-sm font-medium shadow-sm"
                        placeholder="Search transfers or recipients"
                    />
                </div>

                <div className="space-y-6">
                    <section className="space-y-3">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">Live Timeline</h3>
                        {transactions.length === 0 ? (
                            <div className="text-center py-10 opacity-30 font-bold italic">No transactions yet</div>
                        ) : (
                            transactions.map(tx => (
                                <div key={tx.id} className="p-4 bg-white dark:bg-surface-dark rounded-[24px] border border-gray-100 dark:border-white/5 flex items-center justify-between shadow-sm transition-all hover:scale-[1.01] cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="relative">
                                            <img src={tx.recipientAvatar} className="w-12 h-12 rounded-full border border-slate-100 dark:border-white/10" alt={tx.recipientName} />
                                            <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white dark:border-surface-dark flex items-center justify-center ${
                                                tx.status === 'Completed' ? 'bg-emerald-500' : 
                                                tx.status === 'Failed' || tx.status === 'Rejected' ? 'bg-red-500' : 
                                                'bg-primary'
                                            }`}>
                                                <span className="material-symbols-outlined text-white text-[12px] font-bold">
                                                    {tx.status === 'Completed' ? 'check' : 
                                                     tx.status === 'Failed' || tx.status === 'Rejected' ? 'close' : 'sync'}
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm leading-tight mb-1">{tx.recipientName}</p>
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">{tx.date}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-black text-sm ${tx.status === 'Failed' || tx.status === 'Rejected' ? 'text-slate-400 line-through' : ''}`}>
                                            ${Math.abs(tx.amount).toFixed(2)}
                                        </p>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                                            tx.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500' : 
                                            tx.status === 'Failed' || tx.status === 'Rejected' ? 'bg-red-500/10 text-red-500' : 
                                            'bg-primary/10 text-primary'
                                        }`}>
                                            {tx.status}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </section>
                </div>

                <div className="p-8 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-[32px] flex flex-col items-center gap-3 text-slate-400">
                    <span className="material-symbols-outlined text-4xl">receipt_long</span>
                    <p className="text-xs font-bold uppercase tracking-widest text-center">Export Verified Ledger</p>
                    <button className="px-6 py-2 bg-slate-100 dark:bg-white/5 rounded-full text-[10px] font-black text-primary uppercase tracking-widest">Generate PDF</button>
                </div>
            </main>
        </div>
    );
};

export default TransactionHistory;
