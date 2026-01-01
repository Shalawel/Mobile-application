
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const AdminUserSearch: React.FC = () => {
    const navigate = useNavigate();

    const users = [
        { id: 'U-001', name: 'Sarah Jenkins', email: 'sarah.j@example.com', status: 'Active', tier: 'Gold', country: 'USA' },
        { id: 'U-002', name: 'Michael Chen', email: 'm.chen@example.com', status: 'Active', tier: 'Silver', country: 'CAN' },
        { id: 'U-003', name: 'Amara Diop', email: 'amara@example.com', status: 'Pending', tier: 'Standard', country: 'SEN' },
        { id: 'U-004', name: 'Elena Rossi', email: 'elena@example.com', status: 'Suspended', tier: 'Standard', country: 'ITA' },
    ];

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <button onClick={() => navigate('/admin')} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center">User Directory</h2>
                <div className="w-10 h-10"></div>
            </header>

            <main className="p-4 space-y-6">
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                        <span className="material-symbols-outlined">search</span>
                    </span>
                    <input 
                        className="w-full bg-white dark:bg-surface-dark border-none rounded-2xl h-12 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 placeholder-slate-400 text-sm font-medium shadow-sm"
                        placeholder="Name, email, or user ID..."
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {['All Users', 'Active', 'Pending', 'Suspended'].map((filter, idx) => (
                        <button key={filter} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shadow-sm border ${idx === 0 ? 'bg-primary border-primary text-white' : 'bg-surface-light dark:bg-surface-dark border-gray-100 dark:border-white/5'}`}>
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="space-y-3">
                    {users.map(user => (
                        <div 
                            key={user.id} 
                            onClick={() => navigate(`/admin/users/${user.id}`)}
                            className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5 flex items-center justify-between hover:border-primary/30 transition-all cursor-pointer shadow-sm group"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                    <ICONS.Profile />
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <p className="font-bold truncate leading-tight">{user.name}</p>
                                    <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-1.5 shrink-0">
                                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : user.status === 'Suspended' ? 'bg-red-500/10 text-red-500' : 'bg-orange-500/10 text-orange-500'}`}>
                                    {user.status}
                                </span>
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] font-bold text-slate-400">{user.country}</span>
                                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                    <span className="text-[10px] font-black text-primary">{user.tier}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <div className="fixed bottom-20 left-1/2 -translate-x-1/2">
                <button 
                    onClick={() => navigate('/admin/users/new')}
                    className="h-12 px-6 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-black uppercase tracking-widest shadow-xl flex items-center gap-2 active:scale-95 transition-transform"
                >
                    <span className="material-symbols-outlined text-[18px]">person_add</span>
                    Register New User
                </button>
            </div>
        </div>
    );
};

export default AdminUserSearch;
