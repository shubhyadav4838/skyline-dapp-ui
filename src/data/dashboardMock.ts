export type RewardTierStatus = 'Not yet' | 'Qualified' | 'Claimed';

export type IncomeType =
  | 'Daily ROI'
  | 'Level Income'
  | 'ROI Override'
  | 'Royalty Income'
  | 'Rewards Income'
  | 'Admin Adjustment'
  | 'Withdrawal'
  | 'Withdrawal Refund';

export interface RewardTier {
  level: number;
  amountUsd: number;
  frequency: 'one time';
  status: RewardTierStatus;
}

export interface IncomeBreakdownRow {
  incomeType: IncomeType;
  wallet: 'ROI' | 'Main';
  entries: number;
  amountUsd: number;
}

export interface DashboardSnapshot {
  dateLabel: string;
  member: {
    name: string;
    firstName: string;
    initials: string;
    tierLabel: string;
    isActive: boolean;
    walletShort: string;
    directSponsorName: string;
    sponsorCode: string;
    invitationLink: string;
  };
  balances: {
    roiWalletUsd: number;
    mainWalletUsd: number;
    totalEarnedUsd: number;
    withdrawnUsd: number;
    pendingWithdrawalsUsd: number;
  };
  roiProgress: {
    principalUsd: number;
    earnedUsd: number;
    dailyRatePercent: number;
    capMultiple: number;
  };
  teamSummary: {
    directReferrals: number;
    activeDirects: number;
    activeTeam: number;
    teamBusinessUsd: number;
  };
  royalty: {
    currentLevel: number | null;
    statusMessage: string;
    nextLevelLabel: string;
    activationBusinessCurrent: number;
    activationBusinessTarget: number;
    directReferralsCurrent: number;
    directReferralsTarget: number;
    activeIdsCurrent: number;
    activeIdsTarget: number;
  };
  rewards: {
    totalLevels: number;
    levels: RewardTier[];
    nextRewardLabel: string;
    activationBusinessCurrent: number;
    activationBusinessTarget: number;
    directReferralsCurrent: number;
    directReferralsTarget: number;
  };
  incomeBreakdown: IncomeBreakdownRow[];
}

export interface ActivityEvent {
  id: string;
  wallet: string;
  action: string;
  amount: string;
  timeAgo: string;
  tone: 'gold' | 'emerald' | 'cyan';
}

export const MIN_ACTIVATION_USD = 100;

export const LIVE_ACTIVITY_FEED: ActivityEvent[] = [
  {
    id: 'act-1',
    wallet: '0x94aF...3cE2',
    action: 'claimed Reward Tier 4',
    amount: '+$250.00',
    timeAgo: '14s ago',
    tone: 'gold',
  },
  {
    id: 'act-2',
    wallet: '0x3bC1...88D9',
    action: 'activated vault node',
    amount: '$2,500.00',
    timeAgo: '42s ago',
    tone: 'cyan',
  },
  {
    id: 'act-3',
    wallet: '0x7e2A...19B4',
    action: 'received Daily ROI',
    amount: '+$75.00',
    timeAgo: '1m ago',
    tone: 'emerald',
  },
  {
    id: 'act-4',
    wallet: '0xc01D...55A7',
    action: 'withdrew to Main Wallet',
    amount: '$620.00',
    timeAgo: '2m ago',
    tone: 'cyan',
  },
  {
    id: 'act-5',
    wallet: '0x5f88...02F1',
    action: 'qualified Royalty Level 1',
    amount: '$2.00/day',
    timeAgo: '3m ago',
    tone: 'gold',
  },
  {
    id: 'act-6',
    wallet: '0x1dE9...74C6',
    action: 'earned Level Income',
    amount: '+$140.00',
    timeAgo: '4m ago',
    tone: 'emerald',
  },
];

const REWARD_AMOUNTS = [10, 25, 50, 250, 750, 2000, 5000, 20000, 50000, 100000];

export function createActiveSnapshot(): DashboardSnapshot {
  return {
    dateLabel: 'DEC 25, 2026',
    member: {
      name: 'Shubh Yadav',
      firstName: 'Shubh',
      initials: 'SY',
      tierLabel: 'SKY ONE MEMBER',
      isActive: true,
      walletShort: '0x7811...f1B3',
      directSponsorName: 'Administrator',
      sponsorCode: 'PCQPFJNC',
      invitationLink: 'https://skylineinfotech.com/dapp/?ref=PCQPFJNC',
    },
    balances: {
      roiWalletUsd: 842.65,
      mainWalletUsd: 1685.4,
      totalEarnedUsd: 6113.9,
      withdrawnUsd: 3250.0,
      pendingWithdrawalsUsd: 335.85,
    },
    roiProgress: {
      principalUsd: 5000.0,
      earnedUsd: 3428.5,
      dailyRatePercent: 0.5,
      capMultiple: 2,
    },
    teamSummary: {
      directReferrals: 14,
      activeDirects: 9,
      activeTeam: 68,
      teamBusinessUsd: 42800.0,
    },
    royalty: {
      currentLevel: null,
      statusMessage: 'No qualifying royalty level yet. Level 1 must be qualified first.',
      nextLevelLabel: 'NEXT LEVEL: LEVEL 1 ($2.00/DAY)',
      activationBusinessCurrent: 1640.0,
      activationBusinessTarget: 2000.0,
      directReferralsCurrent: 1,
      directReferralsTarget: 1,
      activeIdsCurrent: 8,
      activeIdsTarget: 10,
    },
    rewards: {
      totalLevels: 10,
      levels: REWARD_AMOUNTS.map((amountUsd, idx) => {
        const level = idx + 1;
        const status: RewardTierStatus =
          level <= 3 ? 'Claimed' : level === 4 ? 'Qualified' : 'Not yet';
        return { level, amountUsd, frequency: 'one time', status };
      }),
      nextRewardLabel: 'NEXT REWARD LEVEL: LEVEL 5 ($750.00 ONE TIME)',
      activationBusinessCurrent: 860.0,
      activationBusinessTarget: 1000.0,
      directReferralsCurrent: 1,
      directReferralsTarget: 1,
    },
    incomeBreakdown: [
      { incomeType: 'Daily ROI', wallet: 'ROI', entries: 137, amountUsd: 3428.5 },
      { incomeType: 'Level Income', wallet: 'Main', entries: 42, amountUsd: 1420.0 },
      { incomeType: 'ROI Override', wallet: 'Main', entries: 96, amountUsd: 840.4 },
      { incomeType: 'Royalty Income', wallet: 'Main', entries: 12, amountUsd: 240.0 },
      { incomeType: 'Rewards Income', wallet: 'Main', entries: 3, amountUsd: 85.0 },
      { incomeType: 'Admin Adjustment', wallet: 'Main', entries: 1, amountUsd: 100.0 },
      { incomeType: 'Withdrawal', wallet: 'Main', entries: 4, amountUsd: 3250.0 },
      { incomeType: 'Withdrawal Refund', wallet: 'Main', entries: 0, amountUsd: 0.0 },
    ],
  };
}

export function createInactiveSnapshot(): DashboardSnapshot {
  return {
    dateLabel: 'DEC 25, 2026',
    member: {
      name: 'Shubh Yadav',
      firstName: 'Shubh',
      initials: 'SY',
      tierLabel: 'SKY ONE MEMBER',
      isActive: false,
      walletShort: '0x7811...f1B3',
      directSponsorName: 'Administrator',
      sponsorCode: 'PCQPFJNC',
      invitationLink: 'https://skylineinfotech.com/dapp/?ref=PCQPFJNC',
    },
    balances: {
      roiWalletUsd: 0,
      mainWalletUsd: 0,
      totalEarnedUsd: 0,
      withdrawnUsd: 0,
      pendingWithdrawalsUsd: 0,
    },
    roiProgress: {
      principalUsd: 0,
      earnedUsd: 0,
      dailyRatePercent: 0.5,
      capMultiple: 2,
    },
    teamSummary: {
      directReferrals: 0,
      activeDirects: 0,
      activeTeam: 0,
      teamBusinessUsd: 0,
    },
    royalty: {
      currentLevel: null,
      statusMessage: 'No qualifying royalty level yet. Level 1 must be qualified first.',
      nextLevelLabel: 'NEXT LEVEL: LEVEL 1 ($2.00/DAY)',
      activationBusinessCurrent: 0,
      activationBusinessTarget: 2000,
      directReferralsCurrent: 0,
      directReferralsTarget: 1,
      activeIdsCurrent: 0,
      activeIdsTarget: 10,
    },
    rewards: {
      totalLevels: 10,
      levels: REWARD_AMOUNTS.map((amountUsd, idx) => ({
        level: idx + 1,
        amountUsd,
        frequency: 'one time',
        status: 'Not yet',
      })),
      nextRewardLabel: 'NEXT REWARD LEVEL: LEVEL 1 ($10.00 ONE TIME)',
      activationBusinessCurrent: 0,
      activationBusinessTarget: 1000,
      directReferralsCurrent: 0,
      directReferralsTarget: 1,
    },
    incomeBreakdown: [
      { incomeType: 'Daily ROI', wallet: 'ROI', entries: 0, amountUsd: 0 },
      { incomeType: 'Level Income', wallet: 'Main', entries: 0, amountUsd: 0 },
      { incomeType: 'ROI Override', wallet: 'Main', entries: 0, amountUsd: 0 },
      { incomeType: 'Royalty Income', wallet: 'Main', entries: 0, amountUsd: 0 },
      { incomeType: 'Rewards Income', wallet: 'Main', entries: 0, amountUsd: 0 },
      { incomeType: 'Admin Adjustment', wallet: 'Main', entries: 0, amountUsd: 0 },
      { incomeType: 'Withdrawal', wallet: 'Main', entries: 0, amountUsd: 0 },
      { incomeType: 'Withdrawal Refund', wallet: 'Main', entries: 0, amountUsd: 0 },
    ],
  };
}

export function formatUsd(amount: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}
