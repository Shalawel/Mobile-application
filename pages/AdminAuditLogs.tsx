
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const AdminAuditLogs: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <button onClick={() => navigate('/admin')} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center">Audit Logs</h2>
                <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800">
                    <span className="material-symbols-outlined">ios_share</span>
                </button>
            </header>

            <main className="p-4 space-y-6">
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                        <span className="material-symbols-outlined">search</span>
                    </span>
                    <input 
                        className="w-full bg-white dark:bg-surface-dark border-none rounded-2xl h-12 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 placeholder-slate-400 text-sm font-medium"
                        placeholder="Search by User ID or Ref #"
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {['All', 'User actions', 'Admin decisions', 'Rule changes'].map((filter, idx) => (
                        <button key={filter} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${idx === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5'}`}>
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="space-y-6">
                    <LogSection title="Today" items={[
                        { title: 'Manual Refund Approved', sub: 'Admin: Sarah J. • $450.00 USD', time: '14:30', status: 'success', icon: <span className="material-symbols-outlined">verified_user</span> },
                        { title: 'Transfer Limit Update', sub: 'Global • Changed 5k to 10k', time: '12:15', status: 'neutral', icon: <span className="material-symbols-outlined">tune</span> },
                        { title: 'Failed Login Attempt', sub: 'User #88291 • IP 192.168.x.x', time: '11:05', status: 'error', icon: <span className="material-symbols-outlined">gpp_bad</span> },
                    ]} />

                    <LogSection title="Yesterday" items={[
                        { title: 'Role Permission Change', sub: 'Admin: Mike T. • Support Lead', time: '16:45', status: 'neutral', icon: <span className="material-symbols-outlined">admin_panel_settings</span> },
                        { title: 'KYC Document Uploaded', sub: 'User #99102 • Passport', time: '14:10', status: 'neutral', icon: <span className="material-symbols-outlined">account_circle</span> },
                    ]} />
                </div>
                
                <div className="p-8 flex flex-col items-center gap-3 text-slate-400">
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    <span className="text-xs font-bold uppercase tracking-widest">Loading more logs...</span>
                </div>
            </main>
        </div>
    );
};

const LogSection: React.FC<{ title: string, items: any[] }> = ({ title, items }) => (
    <div className="space-y-3">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">{title}</h3>
        {items.map((item, idx) => (
            <div key={idx} className="p-3 bg-surface-light dark:bg-surface-dark rounded-[20px] border border-gray-100 dark:border-white/5 flex items-center gap-4 transition-all hover:border-primary/20">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${item.status === 'success' ? 'bg-emerald-500/10 text-emerald-500' : item.status === 'error' ? 'bg-red-500/10 text-red-500' : 'bg-primary/10 text-primary'}`}>
                    {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold leading-tight truncate">{item.title}</p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{item.sub}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className="text-[10px] font-bold text-slate-400">{item.time}</span>
                    {item.status !== 'neutral' && (
                        <div className={`w-2 h-2 rounded-full ${item.status === 'success' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                    )}
                </div>
            </div>
        ))}
    </div>
);

export default AdminAuditLogs;
