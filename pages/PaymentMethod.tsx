
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ICONS } from '../constants';
import { useGlobalState } from '../context/GlobalContext';

const PaymentMethod: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { addTransaction } = useGlobalState();
    const [selected, setSelected] = useState('bank');
    const { amount, recipient } = location.state || {};

    const handleConfirm = () => {
        const val = Number(amount);
        addTransaction({
            id: `TX-${Date.now().toString().slice(-4)}`,
            recipientName: recipient.name,
            recipientAvatar: recipient.avatar,
            amount: -val,
            currency: 'USD',
            date: 'Just now',
            status: val > 1000 ? 'In Review' : 'Completed'
        });
        navigate('/transfer-status', { state: { amount, recipient } });
    };

    const methods = [
        { id: 'bank', name: 'Chase Bank (Linked)', sub: '•••• 8829', icon: 'account_balance' },
        { id: 'card', name: 'Visa Credit', sub: '•••• 1045', icon: 'credit_card' },
        { id: 'apple', name: 'Apple Pay', sub: 'Instant payment', icon: 'smartphone' },
    ];

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center pr-10">How will you pay?</h2>
            </header>

            <main className="p-6 space-y-8">
                <div className="space-y-3">
                    {methods.map(m => (
                        <button 
                            key={m.id}
                            onClick={() => setSelected(m.id)}
                            className={`w-full p-5 rounded-3xl flex items-center justify-between border transition-all ${selected === m.id ? 'bg-primary/5 border-primary shadow-lg ring-1 ring-primary/20' : 'bg-white dark:bg-surface-dark border-gray-100 dark:border-white/5 shadow-sm'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selected === m.id ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>
                                    <span className="material-symbols-outlined">{m.icon}</span>
                                </div>
                                <div className="text-left">
                                    <p className="font-black text-sm">{m.name}</p>
                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">{m.sub}</p>
                                </div>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selected === m.id ? 'border-primary bg-primary' : 'border-slate-200'}`}>
                                {selected === m.id && <span className="material-symbols-outlined text-white text-[16px] font-bold">check</span>}
                            </div>
                        </button>
                    ))}
                </div>

                <div className="p-5 rounded-3xl bg-slate-900 text-white space-y-4 shadow-xl border border-white/5">
                    <div className="flex justify-between items-center opacity-60">
                        <span className="text-[10px] font-black uppercase tracking-widest">Subtotal</span>
                        <span className="text-sm font-bold">${Number(amount).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">GlobalSend Discount</span>
                        <span className="text-sm font-bold text-emerald-500">-$0.00</span>
                    </div>
                    <div className="h-px bg-white/10"></div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-black uppercase tracking-widest">Total Payable</span>
                        <span className="text-2xl font-black">${Number(amount).toFixed(2)}</span>
                    </div>
                </div>
            </main>

            <footer className="fixed bottom-0 left-0 right-0 p-6 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md max-w-md mx-auto z-20">
                <button 
                    onClick={handleConfirm}
                    className="w-full bg-primary hover:bg-blue-600 transition-all text-white font-black h-14 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95"
                >
                    Authorize Payment
                </button>
            </footer>
        </div>
    );
};

export default PaymentMethod;
