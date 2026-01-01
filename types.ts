
export type TransactionStatus = 'Completed' | 'Pending' | 'Failed' | 'In Review';

export interface Transaction {
    id: string;
    recipientName: string;
    recipientAvatar: string;
    amount: number;
    currency: string;
    date: string;
    status: TransactionStatus;
}

export interface ExchangeRate {
    from: string;
    to: string;
    rate: number;
    trend: number;
}

export interface KYCApplicant {
    id: string;
    name: string;
    avatar: string;
    level: number;
    time: string;
    status: 'Urgent' | 'Escalated' | 'Pending' | 'In Review';
    riskScore?: number;
}
