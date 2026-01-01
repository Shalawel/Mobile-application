
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS, COLORS } from '../constants';
import { useGlobalState } from '../context/GlobalContext';

const UserDashboard: React.FC = () => {
    const navigate = useNavigate();
    const { state } = useGlobalState();
    const { userAccount, transactions } = state;

    const recentTransactions = transactions.slice(0, 3);

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between">
                <div 
                    onClick={() => navigate('/profile')}
                    className="flex items-center gap-3 cursor-pointer group"
                >
                    <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden ring-2 ring-transparent group-hover:ring-primary transition-all">
                        <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-medium text-slate-500">Good Morning</span>
                        <h2 className="text-lg font-bold leading-none">Welcome back 👋</h2>
                    </div>
                </div>
                <button className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center">
                    <ICONS.Notifications />
                </button>
            </header>

            <main className="p-4 space-y-6">
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-surface-dark to-background-dark p-6 shadow-xl border border-white/5">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -mr-16 -mt-16"></div>
                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 ${userAccount.kycStatus === 'Full' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-orange-500/10 border-orange-500/20 text-orange-500'}`}>
                                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${userAccount.kycStatus === 'Full' ? 'bg-emerald-500' : 'bg-orange-500'}`}></span>
                                KYC: {userAccount.kycStatus === 'Full' ? 'VERIFIED' : 'PENDING'}
                            </div>
                            {userAccount.status === 'Frozen' && (
                                <div className="bg-red-500 text-white px-3 py-1 rounded-full text-[10px] font-black animate-pulse">ACCOUNT FROZEN</div>
                            )}
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">Available Balance</p>
                            <h1 className="text-4xl font-extrabold tracking-tight">${userAccount.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h1>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">{userAccount.tier} ACCOUNT</span>
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-3 gap-3">
                    <button 
                        disabled={userAccount.status === 'Frozen'}
                        onClick={() => navigate('/send')} 
                        className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
                    >
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"><ICONS.Send /></div>
                        <span className="text-xs font-bold">Send</span>
                    </button>
                    <button onClick={() => navigate('/receive')} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-surface-light dark:bg-surface-dark shadow-sm active:scale-95 transition-all">
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center"><ICONS.Add /></div>
                        <span className="text-xs font-bold">Receive</span>
                    </button>
                    <button onClick={() => navigate('/history')} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-surface-light dark:bg-surface-dark shadow-sm active:scale-95 transition-all">
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center"><ICONS.History /></div>
                        <span className="text-xs font-bold">History</span>
                    </button>
                </section>

                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold">Recent Transfers</h3>
                        <button onClick={() => navigate('/history')} className="text-primary text-sm font-bold">View all</button>
                    </div>
                    <div className="space-y-3">
                        {recentTransactions.map(tx => (
                            <div key={tx.id} onClick={() => navigate('/history')} className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 transition-all hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <img src={tx.recipientAvatar} className="w-10 h-10 rounded-full bg-slate-200" alt={tx.recipientName} />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold leading-none mb-1">{tx.recipientName}</span>
                                        <span className="text-xs text-slate-500">{tx.date}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className={`text-sm font-bold ${tx.amount < 0 ? 'text-slate-900 dark:text-white' : 'text-emerald-500'}`}>
                                        {tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
                                    </span>
                                    <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                                        tx.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500' : 
                                        tx.status === 'Failed' || tx.status === 'Rejected' ? 'bg-red-500/10 text-red-500' : 
                                        'bg-orange-500/10 text-orange-500'
                                    }`}>
                                        {tx.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default UserDashboard;
