import type { PayoutLiveFeedItem, PayoutsSnapshot } from '../types';

export const SAVED_PAYOUT_WALLET = '0x78115CFa5b6fdbD5975D2B9582BFC97DfeC9f1B3';

export const PAYOUT_RULES_COPY = [
  'The requested amount is placed on hold as soon as you submit the request.',
  'An administrator approves the request with an on-chain transaction hash, or rejects it and refunds the hold.',
  'ROI earnings and all other income stay in separate wallets and are withdrawn independently.',
];

export const PAYOUT_LIVE_FEED: PayoutLiveFeedItem[] = [
  {
    id: 'pf-1',
    text: '0x94aF...3cE2 settled ROI payout',
    amount: '+$420.00',
    ago: '18s ago',
    tone: 'emerald',
  },
  {
    id: 'pf-2',
    text: '0x3bC1...88D9 Main withdrawal verified',
    amount: '$680.00',
    ago: '46s ago',
    tone: 'cyan',
  },
  {
    id: 'pf-3',
    text: '0x7e2A...19B4 settled on-chain (0% fee)',
    amount: '+$1,250.00',
    ago: '1m ago',
    tone: 'gold',
  },
  {
    id: 'pf-4',
    text: '0xc01D...55A7 ROI payout dispatched',
    amount: '$195.40',
    ago: '3m ago',
    tone: 'emerald',
  },
  {
    id: 'pf-5',
    text: '0x5f88...02F1 Main payout confirmed',
    amount: '+$910.00',
    ago: '4m ago',
    tone: 'cyan',
  },
];

export function createPopulatedPayoutsSnapshot(): PayoutsSnapshot {
  return {
    mode: 'populated',
    member: {
      name: 'Shubh Yadav',
      initials: 'SY',
      tierLabel: 'SKY ONE MEMBER',
    },
    roiWalletBalanceUsd: 842.65,
    mainWalletBalanceUsd: 1685.4,
    totalWithdrawnUsd: 3250.0,
    pendingWithdrawalsUsd: 335.85,
    withdrawnTrend: [480, 920, 1450, 2100, 2680, 3250],
    savedPayoutWallet: SAVED_PAYOUT_WALLET,
    rules: {
      minRoiWithdrawalUsd: 10,
      minMainWithdrawalUsd: 10,
      processingFeePercent: 0,
      estimatedWindowLabel: '15–45 min • Admin review → On-chain',
    },
    requests: [
      {
        id: 'WD-4092',
        wallet: 'roi',
        amountUsd: 145.85,
        feeUsd: 0,
        netReceivedUsd: 145.85,
        destinationWallet: SAVED_PAYOUT_WALLET,
        networkLabel: 'EVM • On-Chain',
        dateIso: '2026-12-25',
        timestampLabel: '25 Dec 2026 • 21:40 UTC',
        status: 'pending',
        stage: 'verifying',
        txHash: '0x8b4c9e21f7d034aa6b19c8e50f27d4a31e9c02b85f4a61d70e3b82c41f9a7d2e',
        statusNote: 'Funds reserved • Admin reviewing on-chain dispatch',
        etaLabel: 'Est. 15–30 min remaining',
      },
      {
        id: 'WD-4089',
        wallet: 'main',
        amountUsd: 190.0,
        feeUsd: 0,
        netReceivedUsd: 190.0,
        destinationWallet: SAVED_PAYOUT_WALLET,
        networkLabel: 'EVM • On-Chain',
        dateIso: '2026-12-25',
        timestampLabel: '25 Dec 2026 • 19:15 UTC',
        status: 'pending',
        stage: 'submitted',
        txHash: '0x3a7d11c8b4e290f56d0c41e9a82b57f30d6c1e4a9b80f23d5e7a14c68b09d3a1',
        statusNote: 'Hold placed • Queued for verification — do not retry',
        etaLabel: 'Est. 25–45 min remaining',
      },
      {
        id: 'WD-4074',
        wallet: 'main',
        amountUsd: 1850.0,
        feeUsd: 0,
        netReceivedUsd: 1850.0,
        destinationWallet: SAVED_PAYOUT_WALLET,
        networkLabel: 'EVM • On-Chain',
        dateIso: '2026-12-18',
        timestampLabel: '18 Dec 2026 • 14:22 UTC',
        status: 'approved',
        stage: 'settled',
        txHash: '0x94af72c18e5b04d3a7f2c90e1b64d83f5a20c7e9b1d408f62a5c3e7d90b13ce2',
        statusNote: 'Approved & settled on-chain • Zero fee deducted',
      },
      {
        id: 'WD-4051',
        wallet: 'roi',
        amountUsd: 1400.0,
        feeUsd: 0,
        netReceivedUsd: 1400.0,
        destinationWallet: SAVED_PAYOUT_WALLET,
        networkLabel: 'EVM • On-Chain',
        dateIso: '2026-12-09',
        timestampLabel: '09 Dec 2026 • 10:08 UTC',
        status: 'approved',
        stage: 'settled',
        txHash: '0x62ed09a4f3b718c5d0e2a49b71c8f03d6e5a2b84c9d17f0a3e6b5c8d20f48a17',
        statusNote: 'Approved & settled on-chain • Zero fee deducted',
      },
      {
        id: 'WD-4038',
        wallet: 'roi',
        amountUsd: 85.0,
        feeUsd: 0,
        netReceivedUsd: 85.0,
        destinationWallet: SAVED_PAYOUT_WALLET,
        networkLabel: 'EVM • On-Chain',
        dateIso: '2026-12-03',
        timestampLabel: '03 Dec 2026 • 16:51 UTC',
        status: 'rejected',
        stage: 'rejected',
        txHash: '',
        statusNote: 'Returned to ROI wallet balance • Network congestion retry',
      },
    ],
  };
}

export function createEmptyPayoutsSnapshot(): PayoutsSnapshot {
  return {
    mode: 'empty',
    member: {
      name: 'Shubh Yadav',
      initials: 'SY',
      tierLabel: 'SKY ONE MEMBER',
    },
    roiWalletBalanceUsd: 0,
    mainWalletBalanceUsd: 0,
    totalWithdrawnUsd: 0,
    pendingWithdrawalsUsd: 0,
    withdrawnTrend: [0, 0, 0, 0, 0, 0],
    savedPayoutWallet: SAVED_PAYOUT_WALLET,
    rules: {
      minRoiWithdrawalUsd: 10,
      minMainWithdrawalUsd: 10,
      processingFeePercent: 0,
      estimatedWindowLabel: '15–45 min • Admin review → On-chain',
    },
    requests: [],
  };
}

export function splitChecksumAddress(address: string): {
  head: string;
  middle: string;
  tail: string;
} {
  if (address.length <= 12) {
    return { head: address, middle: '', tail: '' };
  }
  return {
    head: address.slice(0, 6),
    middle: address.slice(6, -6),
    tail: address.slice(-6),
  };
}
