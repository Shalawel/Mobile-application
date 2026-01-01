
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { performLiveVerification } from '../services/geminiService';

type FlowState = 'UPLOAD' | 'VERIFYING' | 'SUCCESS';

const KYCFlow: React.FC = () => {
    const navigate = useNavigate();
    const [state, setState] = useState<FlowState>('UPLOAD');
    const [liveLog, setLiveLog] = useState<string[]>([]);
    const [aiReport, setAiReport] = useState('');
    const [progress, setProgress] = useState(0);

    const startVerification = async () => {
        setState('VERIFYING');
        
        // Simulated steps
        const steps = [
            "Initializing secure biometric tunnel...",
            "Extracting OCR data from Passport front...",
            "Validating holographic security markers...",
            "Performing liveness check on selfie...",
            "Cross-referencing global sanctions lists...",
            "Generating risk profile..."
        ];

        for (let i = 0; i < steps.length; i++) {
            await new Promise(r => setTimeout(r, 800));
            setLiveLog(prev => [...prev, steps[i]]);
            setProgress(((i + 1) / steps.length) * 100);
        }

        const report = await performLiveVerification('International Passport');
        setAiReport(report);
        
        await new Promise(r => setTimeout(r, 2000));
        setState('SUCCESS');
    };

    if (state === 'SUCCESS') {
        return (
            <div className="flex flex-col h-screen max-w-md mx-auto bg-background-light dark:bg-background-dark items-center justify-center px-8 text-center animate-in fade-in duration-500">
                <div className="w-24 h-24 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6 animate-bounce">
                    <span className="material-symbols-outlined text-5xl font-black">task_alt</span>
                </div>
                <h1 className="text-[32px] font-black tracking-tight mb-2 leading-none">Verification Received</h1>
                <p className="text-slate-500 text-sm mb-8 font-medium">Your live session was successful. AI has flagged your profile for instant tier-2 approval.</p>
                
                <div className="w-full bg-white dark:bg-surface-dark rounded-3xl p-5 border border-gray-100 dark:border-white/5 mb-10 text-left">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2">Internal AI Report</p>
                    <p className="text-[11px] font-mono leading-relaxed opacity-70 italic">
                        {aiReport}
                    </p>
                </div>

                <button 
                    onClick={() => navigate('/dashboard')}
                    className="w-full h-14 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-all"
                >
                    Back to Dashboard
                </button>
            </div>
        );
    }

    if (state === 'VERIFYING') {
        return (
            <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-950 text-white overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/5 pointer-events-none animate-pulse"></div>
                
                {/* Scanner Interface */}
                <div className="flex-1 flex flex-col p-6 items-center justify-center relative z-10">
                    <div className="w-full max-w-[280px] aspect-[3/4] rounded-[40px] border-2 border-white/20 relative overflow-hidden bg-slate-900 shadow-2xl">
                        {/* Fake Camera Feed */}
                        <img src="https://picsum.photos/seed/kyc_id/600/800" className="w-full h-full object-cover opacity-40" alt="Scanning..." />
                        
                        {/* Scan Line Animation */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-[scan_2s_ease-in-out_infinite] shadow-[0_0_15px_#136dec]"></div>
                        
                        {/* Overlay Corners */}
                        <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-xl"></div>
                        <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-xl"></div>
                        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-xl"></div>
                        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-xl"></div>

                        {/* Analysis Points */}
                        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping"></div>
                        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-primary rounded-full animate-ping delay-75"></div>
                    </div>

                    <div className="mt-10 w-full space-y-4">
                        <div className="flex justify-between items-end mb-1">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Intelligent Processing</span>
                            <span className="text-xl font-black">{Math.round(progress)}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }}></div>
                        </div>

                        {/* Live Log Console */}
                        <div className="h-24 overflow-hidden flex flex-col-reverse font-mono text-[9px] text-slate-400 space-y-reverse space-y-1">
                            {liveLog.slice().reverse().map((log, i) => (
                                <p key={i} className={i === 0 ? 'text-primary animate-pulse' : ''}>
                                    {`> ${log}`}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>

                <footer className="p-8 text-center bg-slate-900/50 border-t border-white/5">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Live AI Compliance Verification</p>
                </footer>

                <style>{`
                    @keyframes scan {
                        0% { transform: translateY(0); }
                        100% { transform: translateY(370px); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-24 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center">
                    <ICONS.ArrowBackIos />
                </button>
                <h2 className="text-lg font-bold flex-1 text-center pr-10">Verification</h2>
            </header>

            <main className="p-6 space-y-6">
                <div className="space-y-3">
                    <h1 className="text-[32px] font-black tracking-tight leading-tight">Complete your verification</h1>
                    <p className="text-slate-500 font-medium leading-relaxed">System requires a live scan of your documents for real-time tier-2 approval.</p>
                </div>

                <div className="space-y-4">
                    <KYCCard 
                        title="Personal ID" 
                        subtitle="Passport or National ID Card" 
                        icon={<span className="material-symbols-outlined">badge</span>}
                        status="filled"
                    />
                    <KYCCard 
                        title="Proof of Address" 
                        subtitle="Bank statement or Utility bill" 
                        icon={<span className="material-symbols-outlined">location_on</span>}
                        status="empty"
                    />
                    <KYCCard 
                        title="Live Selfie Check" 
                        subtitle="Matching face to document" 
                        icon={<span className="material-symbols-outlined">face</span>}
                        status="filled"
                    />
                </div>

                <div className="p-5 rounded-[28px] bg-primary/5 border border-primary/10 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined">auto_awesome</span>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs font-black uppercase tracking-widest text-primary">Instant Approval</p>
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Our AI engine will review your documents in seconds. No more waiting 3-5 business days.</p>
                    </div>
                </div>
            </main>

            <footer className="fixed bottom-0 left-0 right-0 p-6 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md max-w-md mx-auto">
                <button 
                    onClick={startVerification}
                    className="w-full bg-primary hover:bg-blue-600 transition-all text-white font-black h-14 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95"
                >
                    Start AI Live Scan
                    <span className="material-symbols-outlined">bolt</span>
                </button>
            </footer>
        </div>
    );
};

const KYCCard: React.FC<{ title: string, subtitle: string, icon: React.ReactNode, status: 'empty' | 'filled' }> = ({ title, subtitle, icon, status }) => (
    <div className={`p-5 rounded-[24px] bg-white dark:bg-surface-dark border transition-all ${status === 'filled' ? 'border-primary/40' : 'border-gray-100 dark:border-white/5'}`}>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${status === 'filled' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-primary/10 text-primary'}`}>
                    {icon}
                </div>
                <div className="flex flex-col">
                    <p className="font-bold">{title}</p>
                    <p className="text-xs text-slate-500 font-medium">{subtitle}</p>
                </div>
            </div>
            {status === 'filled' ? (
                <span className="material-symbols-outlined text-emerald-500">check_circle</span>
            ) : (
                <button className="text-xs font-black text-primary uppercase underline">Add</button>
            )}
        </div>
    </div>
);

export default KYCFlow;
