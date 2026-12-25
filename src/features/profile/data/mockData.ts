import type { ProfileSnapshot, SecurityCheckItem } from '../types';

const BASE_MEMBER_DATA = {
  memberId: 'SL-0048',
  name: 'Shubh Yadav',
  initials: 'SY',
  tierLabel: 'SKY ONE MEMBER',
  email: 'shubhyadav4838@gmail.com',
  registrationWallet: '0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3',
  role: 'Member',
  sponsor: {
    id: 4,
    name: 'Administrator',
    walletShort: '0x0553...12CB',
    code: '6U0IKM3H',
  },
  referralCode: 'PCQPFJNC',
  referralLink: 'https://skylineinfotech.com/dapp/?ref=PCQPFJNC',
  registeredAt: '25 Dec 2026, 15:39',
  currentPayoutWallet: '0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3',
} as const;

export function createActiveProfileSnapshot(): ProfileSnapshot {
  return {
    mode: 'active',
    ...BASE_MEMBER_DATA,
    sponsor: { ...BASE_MEMBER_DATA.sponsor },
    status: 'Active',
    activatedAt: '25 Dec 2026, 16:04',
    standing: {
      principalUsd: 2500,
      roiWalletBalanceUsd: 184.5,
      mainWalletBalanceUsd: 620,
      roiEarnedSoFarUsd: 1715.13,
    },
    preferences: {
      payoutChangeLock: true,
      payoutAlerts: true,
      referralDigest: false,
    },
  };
}

export function createInactiveProfileSnapshot(): ProfileSnapshot {
  return {
    mode: 'inactive',
    ...BASE_MEMBER_DATA,
    sponsor: { ...BASE_MEMBER_DATA.sponsor },
    status: 'Inactive',
    activatedAt: null,
    standing: {
      principalUsd: 0,
      roiWalletBalanceUsd: 0,
      mainWalletBalanceUsd: 0,
      roiEarnedSoFarUsd: 0,
    },
    preferences: {
      payoutChangeLock: true,
      payoutAlerts: false,
      referralDigest: false,
    },
  };
}

export function deriveInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'SL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function isValidEvmAddress(addr: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(addr.trim());
}

export function hasMixedCaseChecksum(addr: string): boolean {
  const hex = addr.trim().slice(2);
  return /[a-f]/.test(hex) && /[A-F]/.test(hex);
}

export function truncateEvmAddress(addr: string, head = 8, tail = 6): string {
  const clean = addr.trim();
  if (clean.length <= head + tail + 3) return clean;
  return `${clean.slice(0, head)}...${clean.slice(-tail)}`;
}

export function computeSecurityScore(snapshot: ProfileSnapshot): {
  score: number;
  checks: SecurityCheckItem[];
} {
  const checks: SecurityCheckItem[] = [
    {
      id: 'wallet-bound',
      label: 'Wallet Bound',
      done: isValidEvmAddress(snapshot.registrationWallet),
      points: 25,
    },
    {
      id: 'signature-auth',
      label: 'Signature Auth',
      done: true,
      points: 25,
    },
    {
      id: 'payout-set',
      label: 'Payout Set',
      done: isValidEvmAddress(snapshot.currentPayoutWallet),
      points: 20,
    },
    {
      id: 'change-lock',
      label: 'Change Lock',
      done: snapshot.preferences.payoutChangeLock,
      points: 15,
    },
    {
      id: 'activated',
      label: 'Plan Active',
      done: snapshot.status === 'Active',
      points: 10,
    },
    {
      id: 'payout-alerts',
      label: 'Payout Alerts',
      done: snapshot.preferences.payoutAlerts,
      points: 5,
    },
  ];

  const score = checks.reduce((sum, item) => sum + (item.done ? item.points : 0), 0);
  return { score, checks };
}
