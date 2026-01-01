
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ICONS } from '../constants';

const TransferReview: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { amount = '0', recipient } = location.state || {};

    if (!recipient) {
        return <div className="p-10 text-center">Invalid state. Please start over.</div>;
    }

    const calculatedReceive = (Number(amount) * 0.92).toFixed(2);

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center pr-10">Review Transfer</h2>
            </header>

            <main className="p-6 space-y-8">
                <div className="text-center space-y-2">
                    <p className="text-slate-500 text-sm font-medium">{recipient.name} receives</p>
                    <h1 className="text-5xl font-black text-primary tracking-tight">€{calculatedReceive}</h1>
                    <div className="inline-flex items-center gap-2 bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
                        <span className="material-symbols-outlined text-emerald-500 text-[18px]">verified</span>
                        <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Mid-Market Rate Guaranteed</span>
                    </div>
                </div>

                <div className="bg-white dark:bg-surface-dark rounded-[32px] p-6 border border-gray-100 dark:border-white/5 shadow-xl space-y-6">
                    <div className="flex items-center gap-4">
                        <img src={recipient.avatar} className="w-14 h-14 rounded-full shadow-lg" alt={recipient.name} />
                        <div>
                            <p className="font-black text-lg">{recipient.name}</p>
                            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">{recipient.bank}</p>
                        </div>
                    </div>
                    
                    <div className="h-px bg-slate-100 dark:bg-white/5"></div>

                    <div className="space-y-4">
                        <DetailRow label="Exchange Rate" value="1 USD = 0.92 EUR" />
                        <DetailRow label="Sending Amount" value={`$${Number(amount).toLocaleString()}`} />
                        <DetailRow label="Service Fee" value="FREE" highlight />
                        <DetailRow label="Transfer Time" value="Within 24 Hours" />
                    </div>

                    <div className="p-4 bg-slate-50 dark:bg-background-dark rounded-2xl flex justify-between items-center">
                        <span className="font-black text-xs uppercase tracking-widest text-slate-400">Total to Pay</span>
                        <span className="text-xl font-black">${Number(amount).toLocaleString()}</span>
                    </div>
                </div>

                <div className="flex items-start gap-3 justify-center text-slate-400">
                    <span className="material-symbols-outlined text-[18px]">lock</span>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] max-w-[240px] text-center">FCA & FINCEN REGULATED TRANSACTIONS</p>
                </div>
            </main>

            <footer className="fixed bottom-0 left-0 right-0 p-6 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md max-w-md mx-auto">
                <button 
                    onClick={() => navigate('/payment-method', { state: { amount, recipient } })}
                    className="w-full bg-primary hover:bg-blue-600 transition-all text-white font-black h-14 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                >
                    Choose Payment Method
                </button>
            </footer>
        </div>
    );
};

const DetailRow: React.FC<{ label: string, value: string, highlight?: boolean }> = ({ label, value, highlight }) => (
    <div className="flex justify-between items-center">
        <span className="text-xs font-bold text-slate-500">{label}</span>
        <span className={`text-xs font-black ${highlight ? 'text-emerald-500' : ''}`}>{value}</span>
    </div>
);

export default TransferReview;
