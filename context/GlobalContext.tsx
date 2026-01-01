
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Transaction, KYCApplicant } from '../types';

interface GlobalState {
    transactions: Transaction[];
    kycApplicants: KYCApplicant[];
    userAccount: {
        status: 'Active' | 'Frozen';
        tier: 'Standard' | 'Gold' | 'Platinum';
        kycStatus: 'Pending' | 'Full' | 'None';
        balance: number;
    };
    systemLocked: boolean;
}

interface GlobalContextType {
    state: GlobalState;
    updateTransaction: (id: string, status: any) => void;
    addTransaction: (tx: Transaction) => void;
    updateKYC: (id: string, status: any) => void;
    updateUserAccount: (updates: Partial<GlobalState['userAccount']>) => void;
    setSystemLocked: (locked: boolean) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<GlobalState>({
        transactions: [
            { id: 'TX1', recipientName: 'Maria Garcia', recipientAvatar: 'https://picsum.photos/seed/maria/100/100', amount: -500.00, currency: 'USD', date: 'Today, 10:42 AM', status: 'Completed' },
            { id: 'TX2', recipientName: 'Alex Morgan', recipientAvatar: 'https://picsum.photos/seed/alex/100/100', amount: -1250.00, currency: 'USD', date: 'Today, 09:15 AM', status: 'In Review' },
        ],
        kycApplicants: [
            { id: '8923-A', name: 'Alex Thompson', avatar: 'https://picsum.photos/seed/user/100/100', level: 2, time: 'Now', status: 'Pending', riskScore: 12 },
        ],
        userAccount: {
            status: 'Active',
            tier: 'Standard',
            kycStatus: 'None',
            balance: 12450.00
        },
        systemLocked: false
    });

    const updateTransaction = (id: string, status: any) => {
        setState(prev => ({
            ...prev,
            transactions: prev.transactions.map(tx => tx.id === id ? { ...tx, status } : tx)
        }));
    };

    const addTransaction = (tx: Transaction) => {
        setState(prev => ({
            ...prev,
            transactions: [tx, ...prev.transactions],
            userAccount: { ...prev.userAccount, balance: prev.userAccount.balance + tx.amount }
        }));
    };

    const updateKYC = (id: string, status: any) => {
        setState(prev => {
            const newApplicants = prev.kycApplicants.map(app => app.id === id ? { ...app, status } : app);
            let newKycStatus = prev.userAccount.kycStatus;
            let newTier = prev.userAccount.tier;
            
            if (status === 'Completed' || status === 'Approved') {
                newKycStatus = 'Full';
                newTier = 'Gold';
            }
            
            return {
                ...prev,
                kycApplicants: newApplicants,
                userAccount: { ...prev.userAccount, kycStatus: newKycStatus as any, tier: newTier as any }
            };
        });
    };

    const updateUserAccount = (updates: Partial<GlobalState['userAccount']>) => {
        setState(prev => ({
            ...prev,
            userAccount: { ...prev.userAccount, ...updates }
        }));
    };

    const setSystemLocked = (locked: boolean) => {
        setState(prev => ({ ...prev, systemLocked: locked }));
    };

    return (
        <GlobalContext.Provider value={{ state, updateTransaction, addTransaction, updateKYC, updateUserAccount, setSystemLocked }}>
            {children}
        </GlobalContext.Provider>
    );
};

export const useGlobalState = () => {
    const context = useContext(GlobalContext);
    if (!context) throw new Error('useGlobalState must be used within GlobalProvider');
    return context;
};
