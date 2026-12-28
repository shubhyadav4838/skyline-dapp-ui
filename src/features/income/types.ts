export type IncomeNavKey =
  | 'Dashboard'
  | 'Offers'
  | 'Team'
  | 'Income'
  | 'Activations'
  | 'Payouts'
  | 'Profile';

export type WalletScope = 'all' | 'main' | 'roi';

export type QuickCategory = 'all' | 'roi' | 'team' | 'bonus';

export type TimeframeKey = '7D' | '30D' | '90D' | 'All';

export type LedgerEntryStatus = 'Settled' | 'Pending' | 'Refunded';

export type LedgerEntryType =
  | 'Daily ROI'
  | 'Level Income'
  | 'ROI Override'
  | 'Royalty Income'
  | 'Rewards Income'
  | 'Admin Adjustment'
  | 'Withdrawal'
  | 'Withdrawal Refund';

export interface IncomeMemberProfile {
  name: string;
  initials: string;
  tierLabel: string;
}

export interface IncomeStreamSummary {
  id: string;
  label: string;
  category: QuickCategory;
  filterType: LedgerEntryType | 'all';
  totalUsd: number;
  todayDeltaUsd: number;
  sharePercent: number;
  entries: number;
  wallet: 'Main' | 'ROI';
}

export interface EarningsChartPoint {
  label: string;
  roiUsd: number;
  mainUsd: number;
}

export interface LedgerEntry {
  id: string;
  dateIso: string; // YYYY-MM-DD for inclusive range filtering
  timestampLabel: string;
  type: LedgerEntryType;
  category: QuickCategory;
  wallet: 'Main' | 'ROI';
  txHash: string;
  status: LedgerEntryStatus;
  amountUsd: number; // positive inflow, negative outflow for Withdrawal
  note: string;
}

export interface IncomeSnapshot {
  mode: 'populated' | 'empty';
  member: IncomeMemberProfile;
  wallets: {
    mainWalletUsd: number;
    roiWalletUsd: number;
  };
  summary: {
    totalEarnedUsd: number;
    withdrawnUsd: number;
    pendingWithdrawalsUsd: number;
  };
  roiCap: {
    earnedUsd: number;
    capUsd: number;
  };
  todayVelocityUsd: number;
  streams: IncomeStreamSummary[];
  chartSeries: Record<TimeframeKey, EarningsChartPoint[]>;
  entries: LedgerEntry[];
}
