
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { KYCApplicant } from '../types';

const AdminKYCQueue: React.FC = () => {
    const navigate = useNavigate();

    const applicants: KYCApplicant[] = [
        { id: '8923-A', name: 'Sarah Smith', avatar: 'https://picsum.photos/seed/sarah/100/100', level: 1, time: '2 hrs ago', status: 'Urgent' },
        { id: '4421-B', name: 'Michael Brown', avatar: 'https://picsum.photos/seed/michael/100/100', level: 3, time: '5 hrs ago', status: 'Escalated' },
        { id: '1029-C', name: 'John Doe', avatar: 'https://picsum.photos/seed/john/100/100', level: 2, time: 'Oct 24', status: 'Pending' },
        { id: '5521-D', name: 'Ada Lovelace', avatar: 'https://picsum.photos/seed/ada/100/100', level: 1, time: 'Oct 24', status: 'Pending' },
    ];

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md">
                <h2 className="text-xl font-black tracking-tight flex-1">KYC verification queue</h2>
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
                        className="w-full bg-white dark:bg-surface-dark border-none rounded-2xl h-12 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 placeholder-slate-400 text-sm font-medium"
                        placeholder="Search applicants by name or ID"
                    />
                </div>

                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                    <MetricCard label="Pending" value="12" color="orange" icon={<span className="material-symbols-outlined">pending_actions</span>} />
                    <MetricCard label="Urgent" value="5" color="red" icon={<span className="material-symbols-outlined">error</span>} />
                    <MetricCard label="Escalated" value="2" color="purple" icon={<span className="material-symbols-outlined">flag</span>} />
                </div>

                <div className="space-y-4">
                    <div className="flex gap-2 overflow-x-auto no-scrollbar">
                        {['All', 'Tier 1', 'Tier 2', 'Tier 3'].map((tier, idx) => (
                            <button key={tier} className={`px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shadow-sm ${idx === 0 ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5'}`}>
                                {tier}
                            </button>
                        ))}
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Today</h3>
                        {applicants.map(app => (
                            <div 
                                key={app.id} 
                                onClick={() => navigate(`/admin/kyc/${app.id}`)}
                                className={`p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5 flex items-start justify-between shadow-sm cursor-pointer transition-all hover:translate-x-1 ${app.status === 'Urgent' ? 'border-l-4 border-l-red-500' : app.status === 'Escalated' ? 'border-l-4 border-l-purple-500' : ''}`}
                            >
                                <div className="flex items-center gap-3">
                                    <img src={app.avatar} className="w-12 h-12 rounded-full border-2 border-white dark:border-white/10" alt={app.name} />
                                    <div className="flex flex-col">
                                        <p className="font-bold leading-tight mb-1">{app.name}</p>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-primary/10 text-primary">Level {app.level}</span>
                                            <span className="text-[10px] text-slate-500 font-medium tracking-tight">ID: #{app.id}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-1.5">
                                    <div className={`px-2 py-1 rounded-md flex items-center gap-1 ${app.status === 'Urgent' ? 'bg-red-500/10 text-red-500' : app.status === 'Escalated' ? 'bg-purple-500/10 text-purple-500' : 'bg-orange-500/10 text-orange-500'}`}>
                                        <span className="material-symbols-outlined text-[12px]">{app.status === 'Urgent' ? 'error' : app.status === 'Escalated' ? 'flag' : 'hourglass_empty'}</span>
                                        <span className="text-[10px] font-bold uppercase">{app.status}</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400">{app.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

const MetricCard: React.FC<{ label: string, value: string, color: string, icon: React.ReactNode }> = ({ label, value, color, icon }) => {
    const colors: any = {
        orange: 'text-orange-500',
        red: 'text-red-500',
        purple: 'text-purple-500'
    };

    return (
        <div className="flex flex-col gap-2 min-w-[140px] flex-1 p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5 shadow-sm">
            <div className="flex items-center gap-2">
                <div className={colors[color]}>{icon}</div>
                <span className="text-xs font-bold text-slate-500">{label}</span>
            </div>
            <p className="text-2xl font-black tracking-tight">{value}</p>
        </div>
    );
};

export default AdminKYCQueue;
