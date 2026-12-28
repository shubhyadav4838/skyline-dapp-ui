export type ActivationNavKey =
  | 'Dashboard'
  | 'Offers'
  | 'Team'
  | 'Income'
  | 'Activations'
  | 'Payouts'
  | 'Profile';

export type ActivationViewMode = 'populated' | 'empty';

export type ActivationStatus = 'Approved' | 'Pending review' | 'Rejected';

export type ActivationTabKey = 'packages' | 'history';

export type ActivationStatusFilter = 'All' | ActivationStatus;

export interface ActivationMemberProfile {
  initials: string;
  name: string;
  tierLabel: string;
}

export interface ActivationConfig {
  minimumUsd: number;
  stepUsd: number;
  paymentMode: 'Manual review';
  presetsUsd: number[];
  dailyRoiPercent: number;
  capMultiplier: number;
}

export interface ActivePackageItem {
  id: string;
  code: string;
  tierName: string;
  principalUsd: number;
  dailyRatePct: number;
  dailyYieldUsd: number;
  earnedUsd: number;
  capUsd: number;
  remainingDaysEst: number;
  activatedDateLabel: string;
  status: 'Active' | 'Near Cap';
}

export interface ActivationRequestItem {
  id: string;
  dateIso: string;
  timestampLabel: string;
  amountUsd: number;
  txHash: string;
  referenceNote: string;
  status: ActivationStatus;
  adminNote: string;
  levelIncomeDistributed?: boolean;
}

export interface ActivationFeedItem {
  id: string;
  text: string;
  amount: string;
  ago: string;
  tone: 'gold' | 'emerald' | 'cyan';
}

export interface ActivationSnapshot {
  mode: ActivationViewMode;
  member: ActivationMemberProfile;
  config: ActivationConfig;
  availableWalletUsd: number;
  totalPrincipalUsd: number;
  activePackages: ActivePackageItem[];
  requests: ActivationRequestItem[];
  principalTrend: number[];
}
