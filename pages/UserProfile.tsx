
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const UserProfile: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center pr-10">My Profile</h2>
            </header>

            <main className="p-6">
                <div className="flex flex-col items-center mb-10">
                    <div className="relative mb-4">
                        <img src="https://picsum.photos/seed/user/200/200" className="w-24 h-24 rounded-full border-4 border-white dark:border-surface-dark shadow-xl" alt="User" />
                        <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center border-2 border-white dark:border-surface-dark shadow-lg">
                            <span className="material-symbols-outlined text-[16px]">edit</span>
                        </button>
                    </div>
                    <h2 className="text-2xl font-black">Alex Thompson</h2>
                    <p className="text-sm font-bold text-slate-500">Member since Oct 2023</p>
                </div>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">Account Settings</h3>
                        <div className="bg-white dark:bg-surface-dark rounded-[32px] border border-gray-100 dark:border-white/5 overflow-hidden">
                            <ProfileLink icon="person" label="Personal Information" />
                            <ProfileLink icon="payments" label="Linked Banks & Cards" />
                            <ProfileLink icon="shield_lock" label="Security & 2FA" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">Compliance</h3>
                        <div className="bg-white dark:bg-surface-dark rounded-[32px] border border-gray-100 dark:border-white/5 overflow-hidden">
                            <ProfileLink icon="verified" label="KYC Verification" status="Verified" />
                            <ProfileLink icon="receipt_long" label="Tax Statements" />
                        </div>
                    </div>

                    <button 
                        onClick={() => navigate('/')}
                        className="w-full h-14 bg-red-500/10 text-red-500 font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors"
                    >
                        <span className="material-symbols-outlined">logout</span>
                        Sign Out
                    </button>
                </div>
            </main>
        </div>
    );
};

const ProfileLink: React.FC<{ icon: string, label: string, status?: string }> = ({ icon, label, status }) => (
    <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b last:border-0 border-gray-100 dark:border-white/5">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                <span className="material-symbols-outlined">{icon}</span>
            </div>
            <span className="text-sm font-bold">{label}</span>
        </div>
        <div className="flex items-center gap-2">
            {status && <span className="text-[10px] font-black text-emerald-500 uppercase">{status}</span>}
            <span className="material-symbols-outlined text-slate-300">chevron_right</span>
        </div>
    </button>
);

export default UserProfile;
