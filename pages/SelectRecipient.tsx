
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const SelectRecipient: React.FC = () => {
    const navigate = useNavigate();

    const frequent = [
        { id: '1', name: 'Maria', avatar: 'https://picsum.photos/seed/maria/100/100', bank: 'Santander' },
        { id: '2', name: 'Alex', avatar: 'https://picsum.photos/seed/alex/100/100', bank: 'Revolut' },
        { id: '3', name: 'James', avatar: 'https://picsum.photos/seed/james/100/100', bank: 'HSBC' },
        { id: '4', name: 'Sofia', avatar: 'https://picsum.photos/seed/sofia/100/100', bank: 'Wise' },
    ];

    const contacts = [
        { id: '5', name: 'John Doe', avatar: 'https://picsum.photos/seed/john/100/100', bank: 'Chase Bank', lastSent: '2 days ago' },
        { id: '6', name: 'Emma Wilson', avatar: 'https://picsum.photos/seed/emma/100/100', bank: 'Barclays', lastSent: '1 week ago' },
        { id: '7', name: 'Lucas Silva', avatar: 'https://picsum.photos/seed/lucas/100/100', bank: 'Nubank', lastSent: 'Oct 15' },
    ];

    const handleSelect = (recipient: any) => {
        navigate('/send', { state: { recipient } });
    };

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center pr-10">Select Recipient</h2>
            </header>

            <main className="p-4 space-y-8">
                <div className="px-2">
                    <button 
                        onClick={() => navigate('/add-recipient')}
                        className="w-full p-4 rounded-2xl bg-primary/10 text-primary border-2 border-dashed border-primary/20 flex items-center justify-center gap-3 font-bold active:scale-[0.98] transition-transform"
                    >
                        <ICONS.Add />
                        Add New Recipient
                    </button>
                </div>

                <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest px-2">Frequent</h3>
                    <div className="flex gap-4 overflow-x-auto no-scrollbar px-2">
                        {frequent.map(p => (
                            <button key={p.id} onClick={() => handleSelect(p)} className="flex flex-col items-center gap-2 group min-w-[70px]">
                                <img src={p.avatar} className="w-16 h-16 rounded-full border-2 border-transparent group-active:border-primary transition-all shadow-md" alt={p.name} />
                                <span className="text-xs font-bold">{p.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="px-2 flex items-center justify-between">
                        <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest">All Contacts</h3>
                        <span className="text-[10px] font-bold text-slate-400">24 TOTAL</span>
                    </div>
                    <div className="space-y-2">
                        {contacts.map(contact => (
                            <div 
                                key={contact.id} 
                                onClick={() => handleSelect(contact)}
                                className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-white/5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <img src={contact.avatar} className="w-12 h-12 rounded-full" alt={contact.name} />
                                    <div>
                                        <p className="font-bold leading-none mb-1">{contact.name}</p>
                                        <p className="text-xs text-slate-500">{contact.bank}</p>
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400">{contact.lastSent}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SelectRecipient;
