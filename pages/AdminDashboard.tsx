
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const AdminDashboard: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden ring-2 ring-primary/20">
                        <img src="https://picsum.photos/seed/admin/100/100" alt="Admin" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-medium text-slate-500">Wednesday, Oct 25</span>
                        <h2 className="text-lg font-bold leading-none">Good Morning, Admin</h2>
                    </div>
                </div>
                <button 
                    onClick={() => navigate('/admin/audit')}
                    className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center"
                >
                    <ICONS.Reports />
                </button>
            </header>

            <main className="p-4 space-y-8">
                <section className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                    <QuickAction onClick={() => navigate('/admin/users')} icon={<span className="material-symbols-outlined">person_search</span>} label="Search User" />
                    <QuickAction onClick={() => navigate('/admin/audit')} icon={<span className="material-symbols-outlined">download</span>} label="Export Logs" />
                    <QuickAction onClick={() => navigate('/admin/users')} icon={<span className="material-symbols-outlined">lock_person</span>} label="Freeze Acct" />
                    <QuickAction onClick={() => navigate('/admin/users')} icon={<span className="material-symbols-outlined">person_add</span>} label="Add User" />
                </section>

                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold">System Overview</h3>
                        <button onClick={() => navigate('/admin/audit')} className="text-primary text-sm font-bold">View History</button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <StatCard 
                            title="Pending KYC" 
                            value="14" 
                            meta="Oldest: 2h ago" 
                            color="blue" 
                            icon={<span className="material-symbols-outlined">verified_user</span>}
                            action={<button onClick={() => navigate('/admin/kyc')} className="w-full mt-2 py-1.5 bg-primary text-white text-[10px] font-bold rounded-lg transition-transform active:scale-95">Review Queue</button>}
                        />
                        <StatCard 
                            title="Flagged Pay" 
                            value="23" 
                            meta="Val: $12,450" 
                            color="purple" 
                            icon={<span className="material-symbols-outlined">currency_exchange</span>}
                            action={<button onClick={() => navigate('/admin/transactions')} className="w-full mt-2 py-1.5 bg-purple-500 text-white text-[10px] font-bold rounded-lg transition-transform active:scale-95">Verify Pay</button>}
                        />
                        <StatCard 
                            title="Risk Alerts" 
                            value="3" 
                            meta="High Priority" 
                            color="red" 
                            isUrgent
                            icon={<span className="material-symbols-outlined">gpp_maybe</span>}
                            action={<button onClick={() => navigate('/admin/transactions')} className="w-full mt-2 py-1.5 bg-red-500 text-white text-[10px] font-bold rounded-lg transition-transform active:scale-95">Alert Hub</button>}
                        />
                        <StatCard 
                            title="Daily Volume" 
                            value="$1.2M" 
                            meta="+12% vs yest" 
                            color="green" 
                            icon={<span className="material-symbols-outlined">trending_up</span>}
                        />
                    </div>
                </section>

                <section>
                    <h3 className="text-lg font-bold mb-4">Recent System Logs</h3>
                    <div className="space-y-3">
                        <LogItem 
                            title="User Verified: ID #8823" 
                            sub="Automated KYC check passed" 
                            time="2m ago" 
                            badge="Success" 
                            color="emerald" 
                            icon={<span className="material-symbols-outlined">check_circle</span>}
                        />
                        <LogItem 
                            title="Transfer Flagged" 
                            sub="Large amount threshold exceeded" 
                            time="15m ago" 
                            badge="Alert" 
                            color="red" 
                            icon={<span className="material-symbols-outlined">block</span>}
                        />
                        <LogItem 
                            title="New Admin Added" 
                            sub="Added by SuperAdmin" 
                            time="1h ago" 
                            badge="Log" 
                            color="blue" 
                            icon={<span className="material-symbols-outlined">person_add</span>}
                        />
                    </div>
                </section>
            </main>
        </div>
    );
};

const QuickAction: React.FC<{ icon: React.ReactNode, label: string, onClick: () => void }> = ({ icon, label, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center gap-2 min-w-[70px] active:scale-90 transition-transform">
        <div className="w-14 h-14 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5 flex items-center justify-center text-primary shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            {icon}
        </div>
        <span className="text-[10px] font-bold text-center whitespace-nowrap">{label}</span>
    </button>
);

const StatCard: React.FC<{ title: string, value: string, meta: string, color: string, icon: React.ReactNode, isUrgent?: boolean, action?: React.ReactNode }> = ({ title, value, meta, color, icon, isUrgent, action }) => {
    const colors: any = {
        blue: 'text-blue-500 bg-blue-500/10',
        purple: 'text-purple-500 bg-purple-500/10',
        red: 'text-red-500 bg-red-500/10 border-red-500/20',
        green: 'text-emerald-500 bg-emerald-500/10'
    };

    return (
        <div className={`p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5 flex flex-col justify-between shadow-sm transition-all hover:border-primary/20 ${isUrgent ? 'border-red-500/30 ring-1 ring-red-500/10' : ''}`}>
            <div className="flex justify-between items-start mb-3">
                <div className={`p-2 rounded-xl ${colors[color]}`}>
                    {icon}
                </div>
                {isUrgent && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>}
            </div>
            <div>
                <p className="text-2xl font-black">{value}</p>
                <p className="text-xs font-bold text-slate-500">{title}</p>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-100 dark:border-white/5">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{meta}</p>
                {action}
            </div>
        </div>
    );
};

const LogItem: React.FC<{ title: string, sub: string, time: string, badge: string, color: string, icon: React.ReactNode }> = ({ title, sub, time, badge, color, icon }) => {
    const colors: any = {
        emerald: 'bg-emerald-500/10 text-emerald-500',
        red: 'bg-red-500/10 text-red-500',
        blue: 'bg-primary/10 text-primary'
    };

    return (
        <div className="p-3 rounded-2xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5 flex items-center gap-4 transition-all hover:border-primary/20 cursor-default">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colors[color]}`}>
                {icon}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate leading-tight">{title}</p>
                <p className="text-xs text-slate-500 truncate">{sub}</p>
            </div>
            <div className="text-right shrink-0">
                <p className="text-[10px] text-slate-400 mb-1">{time}</p>
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${colors[color]}`}>{badge}</span>
            </div>
        </div>
    );
};

export default AdminDashboard;
