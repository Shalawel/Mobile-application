
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { analyzeTransactionRisk } from '../services/geminiService';
import { useGlobalState } from '../context/GlobalContext';

const AdminTransactionQueue: React.FC = () => {
    const navigate = useNavigate();
    const { state, updateTransaction } = useGlobalState();
    const [selectedTxId, setSelectedTxId] = useState<string | null>(null);
    const [aiInsights, setAiInsights] = useState<string>('');
    const [loadingAi, setLoadingAi] = useState(false);
    const [processing, setProcessing] = useState<string | null>(null);

    // Filter only transactions that need verification
    const pendingTransactions = state.transactions.filter(tx => tx.status === 'In Review' || tx.status === 'Pending' || tx.status === 'Flagged');

    const fetchAiInsights = async (tx: any) => {
        setLoadingAi(true);
        setSelectedTxId(tx.id);
        const res = await analyzeTransactionRisk(Math.abs(tx.amount), tx.currency, 'MXN');
        setAiInsights(res);
        setLoadingAi(false);
    };

    const handleAction = (id: string, action: 'Completed' | 'Rejected') => {
        setProcessing(id);
        setTimeout(() => {
            updateTransaction(id, action);
            setProcessing(null);
            setSelectedTxId(null);
        }, 1200);
    };

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <h2 className="text-xl font-black tracking-tight">Payment Verification</h2>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Feed</span>
                </div>
            </header>

            <main className="p-4 space-y-6">
                <div className="flex items-center justify-between px-1">
                    <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Awaiting Review ({pendingTransactions.length})</h3>
                </div>

                {pendingTransactions.length === 0 ? (
                    <div className="text-center py-20 opacity-50">
                        <span className="material-symbols-outlined text-6xl mb-4">task_alt</span>
                        <p className="text-sm font-bold">Queue is clear</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {pendingTransactions.map(tx => (
                            <div key={tx.id} className={`p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border transition-all shadow-sm ${selectedTxId === tx.id ? 'border-primary ring-1 ring-primary/20' : 'border-gray-100 dark:border-white/5'} ${processing === tx.id ? 'opacity-50 grayscale' : ''}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                                            <ICONS.Swap />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold leading-none mb-1">{tx.recipientName}</p>
                                            <p className="text-[10px] text-slate-500">GlobalID: #{tx.id}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-base font-black">${Math.abs(tx.amount).toLocaleString()} {tx.currency}</p>
                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${Math.abs(tx.amount) > 1000 ? 'bg-red-500/10 text-red-500' : 'bg-orange-500/10 text-orange-500'}`}>
                                            {Math.abs(tx.amount) > 1000 ? 'High' : 'Medium'} Risk
                                        </span>
                                    </div>
                                </div>

                                {selectedTxId === tx.id && (
                                    <div className="mb-4 p-3 rounded-xl bg-primary/5 border border-primary/10 relative overflow-hidden animate-in fade-in duration-300">
                                         <div className="flex items-center gap-2 mb-2 text-primary">
                                            <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                                            <p className="text-[10px] font-black uppercase tracking-widest">Compliance AI Analysis</p>
                                         </div>
                                         <p className={`text-xs leading-relaxed text-slate-700 dark:text-slate-300 ${loadingAi ? 'animate-pulse' : ''}`}>
                                            {aiInsights || 'Generating risk assessment...'}
                                         </p>
                                    </div>
                                )}

                                <div className="flex gap-2">
                                    <button disabled={!!processing} onClick={() => handleAction(tx.id, 'Rejected')} className="flex-1 h-10 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-xl text-xs font-bold transition-all">Reject</button>
                                    {selectedTxId !== tx.id ? (
                                        <button disabled={!!processing} onClick={() => fetchAiInsights(tx)} className="flex-1 h-10 bg-primary/10 text-primary hover:bg-primary/20 rounded-xl text-xs font-bold transition-all">Analyze</button>
                                    ) : (
                                        <button disabled={!!processing} onClick={() => handleAction(tx.id, 'Completed')} className="flex-1 h-10 bg-primary text-white shadow-lg shadow-primary/20 rounded-xl text-xs font-bold transition-all flex items-center justify-center">
                                            {processing === tx.id ? <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span> : 'Approve'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminTransactionQueue;
