
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const Welcome: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col w-full max-w-md mx-auto min-h-screen bg-background-light dark:bg-background-dark overflow-x-hidden">
            <div className="flex flex-col w-full px-6 pt-10 pb-24">
                <div className="flex justify-center items-center gap-2 mb-8">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                        <ICONS.Swap />
                    </div>
                    <span className="text-2xl font-black tracking-tighter">GlobalSend</span>
                </div>

                <div className="text-center mb-10">
                    <h1 className="text-3xl font-black leading-tight mb-3 tracking-tight">
                        Experience the Future of Remittance
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                        Select a persona to explore the platform's multi-tier architecture.
                    </p>
                </div>

                <div className="space-y-4">
                    <PersonaCard 
                        title="End User" 
                        desc="Send money, track transfers, and complete KYC verification."
                        icon={<span className="material-symbols-outlined">person</span>}
                        color="bg-primary"
                        onClick={() => navigate('/auth/user/login')}
                    />
                    <PersonaCard 
                        title="Admin" 
                        desc="Review KYC, verify flagged payments, and manage users."
                        icon={<span className="material-symbols-outlined">admin_panel_settings</span>}
                        color="bg-slate-900 dark:bg-slate-700"
                        onClick={() => navigate('/auth/admin/login')}
                    />
                    <PersonaCard 
                        title="Super Admin" 
                        desc="Configure risk engines, manage teams, and view platform health."
                        icon={<span className="material-symbols-outlined">security</span>}
                        color="bg-amber-500"
                        onClick={() => navigate('/auth/super/login')}
                    />
                </div>
            </div>

            <div className="mt-auto p-6 text-center">
                <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black">
                    Powered by Gemini Intelligence & Secure Ledger
                </p>
            </div>
        </div>
    );
};

const PersonaCard: React.FC<{ title: string, desc: string, icon: React.ReactNode, color: string, onClick: () => void }> = ({ title, desc, icon, color, onClick }) => (
    <button 
        onClick={onClick}
        className="w-full text-left p-5 rounded-[28px] bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-5 group"
    >
        <div className={`w-14 h-14 rounded-[20px] ${color} text-white flex items-center justify-center shrink-0 shadow-lg group-hover:rotate-6 transition-transform`}>
            {icon}
        </div>
        <div className="flex-1">
            <h3 className="font-black text-lg leading-none mb-1">{title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{desc}</p>
        </div>
        <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
    </button>
);

export default Welcome;
