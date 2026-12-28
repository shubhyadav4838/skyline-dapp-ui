export type ProfileNavKey =
  | 'Dashboard'
  | 'Offers'
  | 'Team'
  | 'Income'
  | 'Activations'
  | 'Payouts'
  | 'Profile';

export type ProfilePreviewMode = 'active' | 'inactive';

export type ProfileConfirmAction =
  | { kind: 'update-wallet'; newAddress: string }
  | { kind: 'sign-out' }
  | null;

export interface SponsorInfo {
  id: number;
  name: string;
  walletShort: string;
  code: string;
}

export interface PlanStandingMetrics {
  principalUsd: number;
  roiWalletBalanceUsd: number;
  mainWalletBalanceUsd: number;
  roiEarnedSoFarUsd: number;
}

export interface SecurityPreferences {
  payoutChangeLock: boolean;
  payoutAlerts: boolean;
  referralDigest: boolean;
}

export interface SecurityCheckItem {
  id: string;
  label: string;
  done: boolean;
  points: number;
}

export interface ProfileSnapshot {
  mode: ProfilePreviewMode;
  memberId: string;
  name: string;
  initials: string;
  tierLabel: string;
  email: string;
  registrationWallet: string;
  role: string;
  status: 'Active' | 'Inactive';
  sponsor: SponsorInfo;
  referralCode: string;
  referralLink: string;
  registeredAt: string;
  activatedAt: string | null;
  currentPayoutWallet: string;
  standing: PlanStandingMetrics;
  preferences: SecurityPreferences;
}
