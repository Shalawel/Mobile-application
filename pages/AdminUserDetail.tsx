
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ICONS } from '../constants';
import { useGlobalState } from '../context/GlobalContext';

const AdminUserDetail: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { state, updateUserAccount } = useGlobalState();
    const { userAccount } = state;

    const toggleFreeze = () => {
        updateUserAccount({ status: userAccount.status === 'Frozen' ? 'Active' : 'Frozen' });
    };

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center">
                    <ICONS.Back />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center pr-10">User Management</h2>
            </header>

            <main className="p-6 space-y-8">
                <div className="flex flex-col items-center">
                    <img src={`https://picsum.photos/seed/user/200/200`} className="w-24 h-24 rounded-full border-4 border-white dark:border-surface-dark shadow-xl mb-4" alt="User" />
                    <h2 className="text-2xl font-black">Alex Thompson</h2>
                    <p className="text-sm font-bold text-slate-500">#{id || 'U-001'} • USA</p>
                    {userAccount.status === 'Frozen' && (
                        <div className="mt-3 px-3 py-1 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full animate-pulse shadow-lg shadow-red-500/20">
                            Account Frozen
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Balance</p>
                        <p className="text-xl font-black">${userAccount.balance.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Tier</p>
                        <p className="text-xl font-black text-primary">{userAccount.tier}</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest px-2">Compliance Controls</h3>
                    <div className="bg-white dark:bg-surface-dark rounded-[32px] border border-gray-100 dark:border-white/5 overflow-hidden shadow-sm">
                        <ActionButton 
                            icon={userAccount.status === 'Frozen' ? "lock_open" : "lock_person"} 
                            label={userAccount.status === 'Frozen' ? "Unfreeze Account" : "Freeze Account"} 
                            variant={userAccount.status === 'Frozen' ? "primary" : "danger"} 
                            onClick={toggleFreeze}
                        />
                        <ActionButton icon="verified" label="Reset KYC Status" onClick={() => updateUserAccount({ kycStatus: 'None', tier: 'Standard' })} />
                        <ActionButton icon="history" label="Review Activity Logs" onClick={() => navigate('/admin/audit')} />
                    </div>
                </div>

                <div className="p-6 rounded-[32px] bg-slate-50 dark:bg-white/5 border border-dashed border-slate-200 dark:border-white/10 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                        Freezing prevents all outgoing transfers and card payments instantly.
                    </p>
                </div>
            </main>
        </div>
    );
};

const ActionButton: React.FC<{ icon: string, label: string, variant?: 'primary' | 'danger', onClick?: () => void }> = ({ icon, label, variant, onClick }) => (
    <button 
        onClick={onClick}
        className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b last:border-0 border-gray-100 dark:border-white/5"
    >
        <span className={`material-symbols-outlined ${variant === 'danger' ? 'text-red-500' : 'text-primary'}`}>{icon}</span>
        <span className={`text-sm font-bold ${variant === 'danger' ? 'text-red-500' : ''}`}>{label}</span>
    </button>
);

export default AdminUserDetail;
