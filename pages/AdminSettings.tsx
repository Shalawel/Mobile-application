
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const AdminSettings: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <button onClick={() => navigate('/admin')} className="w-10 h-10 rounded-full flex items-center justify-center">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center">Fees & FX Setup</h2>
                <button className="text-primary font-bold text-sm">Save</button>
            </header>

            <main className="p-5 space-y-8">
                <section className="space-y-4">
                    <h3 className="text-base font-black tracking-tight">Global Convenience Charge</h3>
                    <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden border border-gray-100 dark:border-white/5">
                        <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"><span className="material-symbols-outlined">payments</span></div>
                                <div>
                                    <p className="text-sm font-bold">Enable Global Charge</p>
                                    <p className="text-[10px] text-slate-500 font-medium">Apply base fees to all transfers</p>
                                </div>
                            </div>
                            <div className="w-12 h-6 bg-primary rounded-full relative"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
                        </div>
                        <div className="p-4 grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Percentage (%)</label>
                                <input className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl h-12 px-4 text-sm font-bold" placeholder="0.00" type="number" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Flat Fee</label>
                                <input className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl h-12 px-4 text-sm font-bold" placeholder="$ 0.00" type="number" />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-base font-black tracking-tight">Global FX Margin</h3>
                    <div className="bg-white dark:bg-surface-dark rounded-2xl p-5 border border-gray-100 dark:border-white/5 space-y-4 shadow-sm">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><span className="material-symbols-outlined">currency_exchange</span></div>
                            <div className="space-y-1 flex-1">
                                <p className="text-sm font-bold">Base FX Markup</p>
                                <p className="text-[10px] text-slate-500 font-medium leading-relaxed">The percentage added on top of the mid-market exchange rate.</p>
                            </div>
                        </div>
                        <div className="relative">
                            <input className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl h-14 px-5 text-xl font-black" defaultValue="1.50" type="number" />
                            <span className="absolute right-5 top-1/2 -translate-y-1/2 font-black text-slate-400">%</span>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                             <div className="flex items-center gap-2"><ICONS.Back /><span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Preview</span></div>
                             <div className="text-right">
                                <p className="text-[10px] text-slate-500 font-medium">Mid-market: 1 USD = 0.92 EUR</p>
                                <p className="text-sm font-black text-primary">Client Rate: 1 USD = 0.90 EUR</p>
                             </div>
                        </div>
                    </div>
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-base font-black tracking-tight">Corridor Overrides</h3>
                        <button className="text-primary text-xs font-black uppercase tracking-widest">+ Add Override</button>
                    </div>
                    <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden border border-gray-100 dark:border-white/5 shadow-sm">
                        <OverrideItem route="USD to INR" settings="2.1% FX" sub="No Fee" />
                        <OverrideItem route="GBP to NGN" settings="1.8% FX" sub="$2.00 Fee" />
                        <OverrideItem route="EUR to PHP" settings="Default" sub="Custom Fee" />
                    </div>
                </section>

                <button className="w-full py-4 rounded-2xl bg-slate-200 dark:bg-slate-800 font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                    <ICONS.History />
                    View Change Log
                </button>
            </main>
        </div>
    );
};

const OverrideItem: React.FC<{ route: string, settings: string, sub: string }> = ({ route, settings, sub }) => (
    <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between last:border-b-0 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer">
        <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
                <span className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white dark:border-surface-dark"></span>
                <span className="w-6 h-6 rounded-full bg-slate-300 border-2 border-white dark:border-surface-dark"></span>
            </div>
            <span className="text-sm font-bold">{route}</span>
        </div>
        <div className="flex items-center gap-3">
            <div className="text-right">
                <p className="text-sm font-bold">{settings}</p>
                <p className="text-[10px] font-bold text-slate-500">{sub}</p>
            </div>
            <span className="material-symbols-outlined text-slate-300">chevron_right</span>
        </div>
    </div>
);

export default AdminSettings;
