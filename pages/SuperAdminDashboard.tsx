
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const SuperAdminDashboard: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
                        <span className="material-symbols-outlined">security</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest leading-none">Super Administrator</span>
                        <h2 className="text-lg font-bold">System Mission Control</h2>
                    </div>
                </div>
            </header>

            <main className="p-4 space-y-8">
                {/* Platform Summary Card */}
                <section className="relative overflow-hidden rounded-[32px] bg-slate-900 p-8 shadow-2xl border border-white/10">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 blur-[80px] rounded-full -mr-24 -mt-24"></div>
                    <div className="relative z-10 space-y-6">
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-1">Total Fee Revenue (24h)</p>
                            <h1 className="text-4xl font-black text-white tracking-tight">$42,890.12</h1>
                            <p className="text-emerald-500 text-xs font-bold mt-1">+8.4% from average</p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                            <div>
                                <p className="text-slate-500 text-[10px] font-bold uppercase">Active Corridors</p>
                                <p className="text-lg font-black text-white">124</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-[10px] font-bold uppercase">Sys Health</p>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                    <p className="text-sm font-bold text-emerald-500">OPTIMAL</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Infrastructure Status */}
                <section className="space-y-4">
                    <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest px-1">Infrastructure Status</h3>
                    <div className="grid grid-cols-1 gap-3">
                        <HealthBar label="API Gateway" value={99.99} status="stable" />
                        <HealthBar label="Gemini AI Engine" value={98.5} status="stable" />
                        <HealthBar label="KYC Processor" value={94.2} status="warning" />
                    </div>
                </section>

                {/* Management Shortcuts */}
                <section className="grid grid-cols-2 gap-4">
                    <div 
                        onClick={() => navigate('/super/admins')}
                        className="p-5 rounded-2xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 shadow-sm hover:border-amber-500/30 transition-all cursor-pointer group"
                    >
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">badge</span>
                        </div>
                        <p className="font-black text-sm">Manage Admins</p>
                        <p className="text-[10px] text-slate-500 mt-1">12 active staff members</p>
                    </div>
                    <div 
                        onClick={() => navigate('/super/risk')}
                        className="p-5 rounded-2xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 shadow-sm hover:border-red-500/30 transition-all cursor-pointer group"
                    >
                        <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined">gpp_maybe</span>
                        </div>
                        <p className="font-black text-sm">Risk Thresholds</p>
                        <p className="text-[10px] text-slate-500 mt-1">Set system-wide limits</p>
                    </div>
                </section>

                <section>
                    <div className="flex items-center justify-between mb-4 px-1">
                        <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest">Regional Growth</h3>
                        <span className="text-[10px] font-bold text-primary">Live Data</span>
                    </div>
                    <div className="space-y-3">
                        <GrowthItem region="US -> India" growth="+12%" volume="$4.5M" />
                        <GrowthItem region="UK -> Nigeria" growth="+45%" volume="$1.2M" />
                        <GrowthItem region="EU -> Philippines" growth="-2%" volume="$0.8M" />
                    </div>
                </section>
            </main>
        </div>
    );
};

const HealthBar: React.FC<{ label: string, value: number, status: 'stable' | 'warning' | 'error' }> = ({ label, value, status }) => (
    <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-white/5 flex flex-col gap-2">
        <div className="flex justify-between items-center">
            <span className="text-xs font-bold">{label}</span>
            <span className={`text-[10px] font-black ${status === 'stable' ? 'text-emerald-500' : 'text-amber-500'}`}>{value}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
            <div 
                className={`h-full rounded-full ${status === 'stable' ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                style={{ width: `${value}%` }}
            ></div>
        </div>
    </div>
);

const GrowthItem: React.FC<{ region: string, growth: string, volume: string }> = ({ region, growth, volume }) => (
    <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-white/5 flex justify-between items-center shadow-sm">
        <div className="flex flex-col">
            <span className="text-sm font-bold">{region}</span>
            <span className="text-[10px] text-slate-500 font-medium">Monthly Volume: {volume}</span>
        </div>
        <span className={`text-xs font-black ${growth.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>{growth}</span>
    </div>
);

export default SuperAdminDashboard;
