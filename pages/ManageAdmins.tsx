
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const ManageAdmins: React.FC = () => {
    const navigate = useNavigate();

    const admins = [
        { id: 'ADM-01', name: 'Alex Rivera', role: 'Support Lead', status: 'Online', lastActive: 'Now' },
        { id: 'ADM-02', name: 'Jordan Vane', role: 'Compliance Officer', status: 'Offline', lastActive: '2h ago' },
        { id: 'ADM-03', name: 'Casey Smith', role: 'Risk Analyst', status: 'Online', lastActive: 'Now' },
        { id: 'ADM-04', name: 'Morgan Lee', role: 'Financial Auditor', status: 'Online', lastActive: '5m ago' },
    ];

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center">Team Management</h2>
                <button className="w-10 h-10 rounded-full flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">person_add</span>
                </button>
            </header>

            <main className="p-4 space-y-6">
                <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-3xl">groups</span>
                    </div>
                    <div>
                        <p className="text-sm font-bold">Manage Admin Permissions</p>
                        <p className="text-xs text-slate-500">You have 12 total administrators. 4 currently online.</p>
                    </div>
                </div>

                <div className="space-y-3">
                    {admins.map(admin => (
                        <div key={admin.id} className="p-4 rounded-2xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                                        <ICONS.Profile />
                                    </div>
                                    <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-surface-dark ${admin.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                                </div>
                                <div>
                                    <p className="text-sm font-bold leading-tight">{admin.name}</p>
                                    <p className="text-[10px] font-black text-primary uppercase tracking-wider mt-0.5">{admin.role}</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-1.5">
                                <span className="text-[10px] text-slate-400 font-bold">{admin.lastActive}</span>
                                <button className="p-1 rounded hover:bg-slate-100 dark:hover:bg-white/5">
                                    <span className="material-symbols-outlined text-[18px] text-slate-400">settings</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-6 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-2xl flex flex-col items-center gap-2 text-slate-400">
                    <span className="material-symbols-outlined text-4xl">contact_support</span>
                    <p className="text-xs font-bold text-center">Need more staff slots? <span className="text-primary underline">Upgrade License</span></p>
                </div>
            </main>
        </div>
    );
};

export default ManageAdmins;
