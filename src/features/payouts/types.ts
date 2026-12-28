export type PayoutNavKey =
  | 'Dashboard'
  | 'Offers'
  | 'Team'
  | 'Income'
  | 'Activations'
  | 'Payouts'
  | 'Profile';

export type WithdrawalWalletType = 'roi' | 'main';

export type WithdrawalStatus = 'pending' | 'approved' | 'rejected';

export type SettlementStage = 'submitted' | 'verifying' | 'settled' | 'rejected';

export type WithdrawalStatusFilter = 'all' | 'pending' | 'approved' | 'rejected';

export interface PayoutMemberProfile {
  name: string;
  initials: string;
  tierLabel: string;
}

export interface PayoutRules {
  minRoiWithdrawalUsd: number;
  minMainWithdrawalUsd: number;
  processingFeePercent: number;
  estimatedWindowLabel: string;
}

export interface WithdrawalRequestItem {
  id: string;
  wallet: WithdrawalWalletType;
  amountUsd: number;
  feeUsd: number;
  netReceivedUsd: number;
  destinationWallet: string;
  networkLabel: string;
  dateIso: string;
  timestampLabel: string;
  status: WithdrawalStatus;
  stage: SettlementStage;
  txHash: string;
  statusNote: string;
  etaLabel?: string;
}

export interface PayoutsSnapshot {
  mode: 'populated' | 'empty';
  member: PayoutMemberProfile;
  roiWalletBalanceUsd: number;
  mainWalletBalanceUsd: number;
  totalWithdrawnUsd: number;
  pendingWithdrawalsUsd: number;
  withdrawnTrend: number[];
  savedPayoutWallet: string;
  rules: PayoutRules;
  requests: WithdrawalRequestItem[];
}

export interface PayoutLiveFeedItem {
  id: string;
  text: string;
  amount: string;
  ago: string;
  tone: 'gold' | 'emerald' | 'cyan';
}
