
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ICONS, COLORS } from '../constants';
import { analyzeRiskFactor } from '../services/geminiService';
import { useGlobalState } from '../context/GlobalContext';

const AdminKYCDetail: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { updateKYC } = useGlobalState();
    const [analysis, setAnalysis] = useState('Initiating compliance analysis...');
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        analyzeRiskFactor('Alex Thompson', 12).then((res) => {
            setAnalysis(res);
            setLoading(false);
        });
    }, []);

    const handleApprove = () => {
        setProcessing(true);
        setTimeout(() => {
            updateKYC(id || '8923-A', 'Completed');
            setProcessing(false);
            navigate('/admin/kyc');
        }, 1500);
    };

    return (
        <div className="flex-1 max-w-md mx-auto w-full bg-background-light dark:bg-background-dark pb-32 overflow-x-hidden">
            <header className="p-4 flex items-center justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-white/5">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                    <ICONS.ArrowBackIos />
                </button>
                <div className="flex flex-col items-center">
                    <h1 className="text-lg font-bold leading-tight">KYC Review</h1>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">#{id || '839201'}</span>
                </div>
                <div className="w-10 h-10"></div>
            </header>

            <main className="p-5 space-y-8">
                <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                        <img 
                            src="https://picsum.photos/seed/user/100/100" 
                            className="w-24 h-24 rounded-full border-4 border-white dark:border-surface-dark shadow-xl" 
                            alt="Applicant" 
                        />
                        <div className="absolute bottom-0 right-0 bg-primary rounded-full p-1.5 border-2 border-white dark:border-surface-dark flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined text-white text-[16px] font-bold">bolt</span>
                        </div>
                    </div>
                    <div className="text-center">
                        <h2 className="text-2xl font-black">Alex Thompson</h2>
                        <div className="flex items-center justify-center gap-2 mt-1">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold bg-primary/10 text-primary uppercase tracking-widest">
                                Live Session Active
                            </span>
                        </div>
                    </div>
                </div>

                <section className="bg-slate-900 rounded-[32px] p-6 space-y-4 relative overflow-hidden shadow-2xl border border-white/5">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full -mr-16 -mt-16"></div>
                    <div className="flex items-center gap-2 text-primary relative z-10">
                        <span className="material-symbols-outlined text-[20px]">psychology</span>
                        <h3 className="text-xs font-black uppercase tracking-widest">Gemini Compliance Agent</h3>
                    </div>
                    <div className="space-y-4 relative z-10">
                        <div className="flex justify-between items-end border-b border-white/5 pb-4">
                            <div>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Confidence</p>
                                <p className="text-3xl font-black text-white">98%</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Risk Score</p>
                                <p className="text-lg font-black text-emerald-500">LOW (12)</p>
                            </div>
                        </div>
                        <p className={`text-sm leading-relaxed text-slate-300 font-medium ${loading ? 'animate-pulse' : ''}`}>
                            {analysis}
                        </p>
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                        <ICONS.Profile />
                        Personal Profile
                    </h3>
                    <div className="bg-surface-light dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/5 overflow-hidden text-sm shadow-sm">
                        <DetailRow label="Legal Name" value="Alex R. Thompson" />
                        <DetailRow label="Date of Birth" value="Jan 12, 1992" />
                        <DetailRow label="Document" value="Passport (US)" isVerified />
                    </div>
                </section>
            </main>

            <footer className="fixed bottom-0 left-0 right-0 p-6 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-slate-200 dark:border-white/5 max-w-md mx-auto z-20">
                <div className="flex gap-3">
                    <button className="flex-1 h-14 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl font-black uppercase tracking-widest text-[10px]">Decline</button>
                    <button 
                        disabled={processing}
                        onClick={handleApprove}
                        className="flex-[2] h-14 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all uppercase tracking-widest text-[10px] flex items-center justify-center"
                    >
                        {processing ? <span className="material-symbols-outlined animate-spin">progress_activity</span> : 'Verify Applicant'}
                    </button>
                </div>
            </footer>
        </div>
    );
};

const DetailRow: React.FC<{ label: string, value: string, isVerified?: boolean }> = ({ label, value, isVerified }) => (
    <div className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-white/5 last:border-b-0">
        <span className="text-slate-500 font-medium">{label}</span>
        <div className="flex items-center gap-2">
            <span className="font-bold">{value}</span>
            {isVerified && <span className="material-symbols-outlined text-emerald-500 text-[18px]">verified</span>}
        </div>
    </div>
);

export default AdminKYCDetail;
