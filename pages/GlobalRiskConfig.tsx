
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const GlobalRiskConfig: React.FC = () => {
    const navigate = useNavigate();
    const [sensitivity, setSensitivity] = useState(75);

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center">Risk Configuration</h2>
                <button 
                    onClick={() => navigate('/super')}
                    className="text-primary font-bold text-sm"
                >
                    Update
                </button>
            </header>

            <main className="p-5 space-y-8">
                <section className="space-y-4">
                    <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 px-1">
                        <span className="material-symbols-outlined text-[20px] text-amber-500">auto_awesome</span>
                        AI Engine Sensitivity
                    </h3>
                    <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 border border-gray-100 dark:border-white/5 space-y-6 shadow-sm">
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-sm font-bold">Detection Threshold</p>
                                <p className="text-xs text-slate-500">Lower values = more manual flags</p>
                            </div>
                            <span className="text-2xl font-black text-primary">{sensitivity}%</span>
                        </div>
                        <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={sensitivity}
                            onChange={(e) => setSensitivity(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-100 dark:bg-white/10 rounded-full appearance-none accent-primary cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <span>Lax</span>
                            <span>Standard</span>
                            <span>Paranoid</span>
                        </div>
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest px-1">Review Triggers</h3>
                    <div className="space-y-3">
                        <TriggerCard 
                            icon="payments" 
                            label="Transaction Amount" 
                            value="> $10,000" 
                            sub="Auto-flag for manual approval"
                            enabled 
                        />
                        <TriggerCard 
                            icon="map" 
                            label="High-Risk Corridors" 
                            value="3 Active" 
                            sub="Review all first-time transfers"
                            enabled 
                        />
                        <TriggerCard 
                            icon="group" 
                            label="Multiple Beneficiaries" 
                            value="> 5 / Week" 
                            sub="Flag for potential structuring"
                            enabled={false} 
                        />
                    </div>
                </section>

                <section className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20 space-y-3">
                    <div className="flex items-center gap-2 text-red-500">
                        <span className="material-symbols-outlined text-[20px]">warning</span>
                        <h3 className="text-xs font-black uppercase tracking-widest">Emergency System Lock</h3>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        In case of suspected platform-wide fraud, you can freeze all outgoing transactions instantly. 
                        Requires root verification.
                    </p>
                    <button 
                        onClick={() => navigate('/super/lockdown')}
                        className="w-full h-11 bg-red-500 text-white font-bold rounded-xl text-xs uppercase tracking-widest shadow-lg shadow-red-500/20 active:scale-95 transition-transform"
                    >
                        Initiate Lockdown
                    </button>
                </section>
            </main>
        </div>
    );
};

const TriggerCard: React.FC<{ icon: string, label: string, value: string, sub: string, enabled: boolean }> = ({ icon, label, value, sub, enabled }) => (
    <div className={`p-4 rounded-2xl bg-white dark:bg-surface-dark border transition-all flex items-center justify-between ${enabled ? 'border-gray-100 dark:border-white/5' : 'opacity-60 border-transparent bg-slate-50 dark:bg-slate-900/40'}`}>
        <div className="flex items-center gap-4">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${enabled ? 'bg-primary/10 text-primary' : 'bg-slate-200 text-slate-400'}`}>
                <span className="material-symbols-outlined">{icon}</span>
            </div>
            <div>
                <div className="flex items-center gap-2">
                    <p className="text-sm font-bold">{label}</p>
                    <span className="text-xs font-black text-slate-400">•</span>
                    <span className="text-xs font-black text-primary">{value}</span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium">{sub}</p>
            </div>
        </div>
        <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${enabled ? 'bg-primary' : 'bg-slate-300'}`}>
            <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${enabled ? 'right-1' : 'left-1'}`}></div>
        </div>
    </div>
);

export default GlobalRiskConfig;
