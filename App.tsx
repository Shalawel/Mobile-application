
import React, { useState } from 'react';
import { HashRouter, Routes, Route, useNavigate, Link, useLocation } from 'react-router-dom';
import Welcome from './pages/Welcome';
import AuthPage from './pages/AuthPage';
import UserDashboard from './pages/UserDashboard';
import SendMoney from './pages/SendMoney';
import SelectRecipient from './pages/SelectRecipient';
import AddRecipient from './pages/AddRecipient';
import PaymentMethod from './pages/PaymentMethod';
import TransferReview from './pages/TransferReview';
import TransferStatus from './pages/TransferStatus';
import TransactionHistory from './pages/TransactionHistory';
import KYCFlow from './pages/KYCFlow';
import ReceiveMoney from './pages/ReceiveMoney';
import UserProfile from './pages/UserProfile';
import AdminDashboard from './pages/AdminDashboard';
import AdminKYCQueue from './pages/AdminKYCQueue';
import AdminKYCDetail from './pages/AdminKYCDetail';
import AdminAuditLogs from './pages/AdminAuditLogs';
import AdminSettings from './pages/AdminSettings';
import AdminTransactionQueue from './pages/AdminTransactionQueue';
import AdminUserSearch from './pages/AdminUserSearch';
import AdminUserDetail from './pages/AdminUserDetail';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import ManageAdmins from './pages/ManageAdmins';
import GlobalRiskConfig from './pages/GlobalRiskConfig';
import EmergencyLockdown from './pages/EmergencyLockdown';
import { ICONS } from './constants';
import { GlobalProvider, useGlobalState } from './context/GlobalContext';

const AppContent: React.FC = () => {
  const { state } = useGlobalState();
  
  return (
    <div className="flex flex-col min-h-screen relative">
      {state.systemLocked && <LockdownOverlay />}
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/auth/:persona/:mode" element={<AuthPage />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/send" element={<SendMoney />} />
        <Route path="/select-recipient" element={<SelectRecipient />} />
        <Route path="/add-recipient" element={<AddRecipient />} />
        <Route path="/payment-method" element={<PaymentMethod />} />
        <Route path="/transfer-review" element={<TransferReview />} />
        <Route path="/transfer-status" element={<TransferStatus />} />
        <Route path="/history" element={<TransactionHistory />} />
        <Route path="/kyc" element={<KYCFlow />} />
        <Route path="/receive" element={<ReceiveMoney />} />
        <Route path="/profile" element={<UserProfile />} />
        
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/kyc" element={<AdminKYCQueue />} />
        <Route path="/admin/kyc/:id" element={<AdminKYCDetail />} />
        <Route path="/admin/transactions" element={<AdminTransactionQueue />} />
        <Route path="/admin/users" element={<AdminUserSearch />} />
        <Route path="/admin/users/:id" element={<AdminUserDetail />} />
        <Route path="/admin/audit" element={<AdminAuditLogs />} />
        <Route path="/admin/settings" element={<AdminSettings />} />

        <Route path="/super" element={<SuperAdminDashboard />} />
        <Route path="/super/admins" element={<ManageAdmins />} />
        <Route path="/super/risk" element={<GlobalRiskConfig />} />
        <Route path="/super/lockdown" element={<EmergencyLockdown />} />
      </Routes>
      <NavigationController />
      <PersonaSwitcher />
    </div>
  );
};

const LockdownOverlay: React.FC = () => (
  <div className="fixed inset-0 z-[10000] bg-red-950/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center text-white">
    <div className="w-24 h-24 rounded-full bg-red-500/20 border-2 border-red-500/50 flex items-center justify-center mb-8 animate-pulse">
      <span className="material-symbols-outlined text-6xl text-red-500">lock</span>
    </div>
    <h1 className="text-3xl font-black mb-4 uppercase tracking-tighter">System Offline</h1>
    <p className="text-slate-400 max-w-xs mx-auto text-sm leading-relaxed mb-10">
      The platform is currently under an emergency security lockdown initiated by Super Administration. 
      All transactions and portal access are temporarily suspended.
    </p>
    <div className="px-6 py-2 bg-red-500/10 border border-red-500/30 rounded-full">
      <span className="text-[10px] font-black uppercase tracking-widest text-red-500">Protocol Red Active</span>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <GlobalProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </GlobalProvider>
  );
};

const PersonaSwitcher: React.FC = () => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    if (location.pathname === '/' || location.pathname.startsWith('/auth')) return null;

    const options = [
        { label: 'User Flow', path: '/dashboard', icon: 'person', color: 'bg-primary' },
        { label: 'Admin Flow', path: '/admin', icon: 'admin_panel_settings', color: 'bg-slate-800' },
        { label: 'Super Flow', path: '/super', icon: 'security', color: 'bg-amber-500' },
        { label: 'Logout', path: '/', icon: 'logout', color: 'bg-red-500' }
    ];

    return (
        <div className="fixed top-4 right-4 z-[9999] flex flex-col items-end gap-3">
            {open && (
                <div className="flex flex-col gap-2 items-end animate-in slide-in-from-top-4 fade-in duration-200">
                    {options.map((opt) => (
                        <button 
                            key={opt.path}
                            onClick={() => {
                                navigate(opt.path);
                                setOpen(false);
                            }}
                            className="flex items-center gap-3 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-xl border border-gray-200 dark:border-white/10 px-4 py-2.5 rounded-2xl shadow-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                        >
                            <span className="text-xs font-black uppercase tracking-widest">{opt.label}</span>
                            <div className={`w-8 h-8 rounded-lg ${opt.color} text-white flex items-center justify-center`}>
                                <span className="material-symbols-outlined text-[18px]">{opt.icon}</span>
                            </div>
                        </button>
                    ))}
                </div>
            )}
            <button 
                onClick={() => setOpen(!open)}
                className={`w-12 h-12 rounded-full shadow-2xl flex items-center justify-center transition-all ${open ? 'bg-slate-900 text-white rotate-90' : 'bg-primary text-white hover:scale-110'}`}
            >
                <span className="material-symbols-outlined">{open ? 'close' : 'sync_alt'}</span>
            </button>
        </div>
    );
};

const NavigationController: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const hiddenRoutes = ['/', '/transfer-status', '/admin/kyc/', '/auth', '/super/lockdown'];
    if (hiddenRoutes.some(route => location.pathname === route || (route !== '/' && location.pathname.startsWith(route)))) {
        return null;
    }

    const isAdmin = location.pathname.startsWith('/admin');
    const isSuper = location.pathname.startsWith('/super');

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white/95 backdrop-blur dark:bg-background-dark/95 dark:border-[#282f39] max-w-md mx-auto h-16 flex items-center justify-around px-2 pb-safe shadow-2xl">
            {isSuper ? (
                <>
                    <NavItem to="/super" icon={<ICONS.Dashboard />} label="Mission" active={location.pathname === '/super'} />
                    <NavItem to="/super/admins" icon={<ICONS.Group />} label="Team" active={location.pathname === '/super/admins'} />
                    <div className="relative -top-5">
                        <button onClick={() => navigate('/admin')} className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 shadow-lg shadow-amber-500/30 transition-transform active:scale-95 text-white">
                            <span className="material-symbols-outlined">shield_with_heart</span>
                        </button>
                    </div>
                    <NavItem to="/super/risk" icon={<ICONS.Shield />} label="Risk" active={location.pathname === '/super/risk'} />
                    <NavItem to="/admin/audit" icon={<ICONS.History />} label="Audit" active={false} />
                </>
            ) : isAdmin ? (
                <>
                    <NavItem to="/admin" icon={<ICONS.Dashboard />} label="Dash" active={location.pathname === '/admin'} />
                    <NavItem to="/admin/kyc" icon={<ICONS.Verified />} label="KYC" active={location.pathname.startsWith('/admin/kyc')} />
                    <div className="relative -top-5">
                        <button onClick={() => navigate('/admin/users')} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/30 transition-transform active:scale-95 text-white">
                            <ICONS.Group />
                        </button>
                    </div>
                    <NavItem to="/admin/transactions" icon={<ICONS.Swap />} label="Pay" active={location.pathname === '/admin/transactions'} />
                    <NavItem to="/admin/settings" icon={<ICONS.Settings />} label="Setup" active={location.pathname === '/admin/settings'} />
                </>
            ) : (
                <>
                    <NavItem to="/dashboard" icon={<ICONS.Dashboard />} label="Home" active={location.pathname === '/dashboard'} />
                    <NavItem to="/kyc" icon={<ICONS.Shield />} label="KYC" active={location.pathname === '/kyc'} />
                    <div className="relative -top-5">
                        <button onClick={() => navigate('/send')} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/30 transition-transform active:scale-95 text-white">
                            <ICONS.Swap />
                        </button>
                    </div>
                    <NavItem to="/history" icon={<ICONS.History />} label="History" active={location.pathname === '/history'} />
                    <NavItem to="/profile" icon={<ICONS.Profile />} label="Profile" active={location.pathname === '/profile'} />
                </>
            )}
        </nav>
    );
};

const NavItem: React.FC<{ to: string, icon: React.ReactNode, label: string, active: boolean }> = ({ to, icon, label, active }) => (
    <Link to={to} className={`flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${active ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}>
        <div className="flex h-8 items-center justify-center text-[24px]">
            {icon}
        </div>
        <p className={`text-[10px] ${active ? 'font-bold' : 'font-medium'}`}>{label}</p>
    </Link>
);

export default App;
