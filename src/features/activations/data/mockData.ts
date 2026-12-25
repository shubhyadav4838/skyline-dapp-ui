import type {
  ActivationConfig,
  ActivationFeedItem,
  ActivationMemberProfile,
  ActivationSnapshot,
} from '../types';

export const ACTIVATION_MEMBER: ActivationMemberProfile = {
  initials: 'SY',
  name: 'Shubh Yadav',
  tierLabel: 'SKY ONE MEMBER',
};

export const ACTIVATION_CONFIG: ActivationConfig = {
  minimumUsd: 100,
  stepUsd: 100,
  paymentMode: 'Manual review',
  presetsUsd: [100, 200, 300, 500],
  dailyRoiPercent: 0.5,
  capMultiplier: 2,
};

export const ACTIVATION_LIVE_FEED: ActivationFeedItem[] = [
  {
    id: 'af-1',
    text: '0x9c...41e activated Prime Vault • Approved',
    amount: '$500.00',
    ago: '14s ago',
    tone: 'emerald',
  },
  {
    id: 'af-2',
    text: '0x4b...82a queued manual review activation',
    amount: '$1,000.00',
    ago: '42s ago',
    tone: 'cyan',
  },
  {
    id: 'af-3',
    text: '3-level sponsor payout settled on approval',
    amount: '+$45.00',
    ago: '1m ago',
    tone: 'gold',
  },
  {
    id: 'af-4',
    text: '0x71...c09 re-activated Core Vault before cap',
    amount: '$300.00',
    ago: '3m ago',
    tone: 'emerald',
  },
];

export function resolveTierName(amountUsd: number): string {
  if (amountUsd >= 1500) return 'Prime Vault';
  if (amountUsd >= 500) return 'Core Vault';
  return 'Growth Vault';
}

export function createPopulatedActivationSnapshot(): ActivationSnapshot {
  return {
    mode: 'populated',
    member: ACTIVATION_MEMBER,
    config: ACTIVATION_CONFIG,
    availableWalletUsd: 2450,
    totalPrincipalUsd: 2500,
    principalTrend: [500, 500, 1000, 1000, 1800, 2000, 2500],
    activePackages: [
      {
        id: 'pkg-1042',
        code: 'SKY-ACT-1042',
        tierName: 'Prime Vault',
        principalUsd: 1500,
        dailyRatePct: 0.5,
        dailyYieldUsd: 7.5,
        earnedUsd: 2460,
        capUsd: 3000,
        remainingDaysEst: 72,
        activatedDateLabel: '14 Aug 2026',
        status: 'Near Cap',
      },
      {
        id: 'pkg-1089',
        code: 'SKY-ACT-1089',
        tierName: 'Core Vault',
        principalUsd: 500,
        dailyRatePct: 0.5,
        dailyYieldUsd: 2.5,
        earnedUsd: 435,
        capUsd: 1000,
        remainingDaysEst: 226,
        activatedDateLabel: '03 Oct 2026',
        status: 'Active',
      },
      {
        id: 'pkg-1124',
        code: 'SKY-ACT-1124',
        tierName: 'Growth Vault',
        principalUsd: 500,
        dailyRatePct: 0.5,
        dailyYieldUsd: 2.5,
        earnedUsd: 125,
        capUsd: 1000,
        remainingDaysEst: 350,
        activatedDateLabel: '01 Dec 2026',
        status: 'Active',
      },
    ],
    requests: [
      {
        id: 'REQ-2048',
        dateIso: '2026-12-25',
        timestampLabel: '25 Dec 2026 • 18:14 UTC',
        amountUsd: 300,
        txHash: '0x7e4c81a2b9f04d6c13a85e2b7c9d40f1a6b3e824',
        referenceNote: 'USDT-BEP20-TOPUP-04',
        status: 'Pending review',
        adminNote: 'Awaiting manual verification (est. 15–45 min)',
        levelIncomeDistributed: false,
      },
      {
        id: 'REQ-1124',
        dateIso: '2026-12-01',
        timestampLabel: '01 Dec 2026 • 10:42 UTC',
        amountUsd: 500,
        txHash: '0x3b9a15d4e2f80c6b71d4e9a2c5b8f3e1d6a7c210',
        referenceNote: 'GROWTH-DEC-ALLOC',
        status: 'Approved',
        adminNote: 'Credited to principal • L1–L3 sponsor income paid',
        levelIncomeDistributed: true,
      },
      {
        id: 'REQ-1089',
        dateIso: '2026-10-03',
        timestampLabel: '03 Oct 2026 • 14:27 UTC',
        amountUsd: 500,
        txHash: '0x9f2d64c8a1b57e3f02c9d8b4a6e1f7c3b2d5a891',
        referenceNote: 'CORE-OCT-TRANCHE',
        status: 'Approved',
        adminNote: 'Credited to principal • L1–L3 sponsor income paid',
        levelIncomeDistributed: true,
      },
      {
        id: 'REQ-1042',
        dateIso: '2026-08-14',
        timestampLabel: '14 Aug 2026 • 09:05 UTC',
        amountUsd: 1500,
        txHash: '0x5c1e78b3d4a92f6c80e1b5d7a3f9c2e4b6d8a432',
        referenceNote: 'PRIME-VAULT-INIT',
        status: 'Approved',
        adminNote: 'Credited to principal • Reward levels re-evaluated',
        levelIncomeDistributed: true,
      },
    ],
  };
}

export function createEmptyActivationSnapshot(): ActivationSnapshot {
  return {
    mode: 'empty',
    member: ACTIVATION_MEMBER,
    config: ACTIVATION_CONFIG,
    availableWalletUsd: 0,
    totalPrincipalUsd: 0,
    principalTrend: [0, 0, 0, 0, 0, 0, 0],
    activePackages: [],
    requests: [],
  };
}
