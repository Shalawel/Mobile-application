
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const AddRecipient: React.FC = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [account, setAccount] = useState('');

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        const newRecipient = {
            id: Date.now().toString(),
            name,
            avatar: `https://picsum.photos/seed/${name}/100/100`,
            bank: 'GlobalSend Recipient'
        };
        navigate('/send', { state: { recipient: newRecipient } });
    };

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center pr-10">New Recipient</h2>
            </header>

            <main className="p-6">
                <form onSubmit={handleSave} className="space-y-6">
                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Legal Name</label>
                        <input 
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full h-14 bg-white dark:bg-surface-dark border-none rounded-2xl px-5 text-sm font-bold shadow-sm focus:ring-2 focus:ring-primary/20"
                            placeholder="John Alexander Smith"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Destination Country</label>
                        <div className="w-full h-14 bg-white dark:bg-surface-dark rounded-2xl px-5 flex items-center justify-between cursor-pointer">
                            <div className="flex items-center gap-3">
                                <span>🇪🇺</span>
                                <span className="text-sm font-bold">European Union (EUR)</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-400">expand_more</span>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Bank Account Number / IBAN</label>
                        <input 
                            required
                            value={account}
                            onChange={(e) => setAccount(e.target.value)}
                            className="w-full h-14 bg-white dark:bg-surface-dark border-none rounded-2xl px-5 text-sm font-bold shadow-sm focus:ring-2 focus:ring-primary/20"
                            placeholder="GB 00 0000 0000 0000 0000"
                        />
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 flex gap-3">
                        <ICONS.Shield />
                        <p className="text-[10px] text-slate-500 leading-relaxed uppercase font-black tracking-widest">
                            GlobalSend verifies all beneficiary details against global banking lists to ensure security.
                        </p>
                    </div>

                    <button 
                        type="submit"
                        className="w-full h-14 bg-primary text-white font-black rounded-2xl shadow-xl transition-all active:scale-[0.98] mt-4"
                    >
                        Save & Continue
                    </button>
                </form>
            </main>
        </div>
    );
};

export default AddRecipient;
