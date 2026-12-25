import type {
  LevelBreakdownItem,
  NetworkMemberRecord,
  TeamSnapshot,
} from '../types';

export const REFERRAL_CODE = 'PCQPFJNC';
export const REFERRAL_URL = 'https://skylineinfotech.com/dapp/?ref=PCQPFJNC';

export const DEFAULT_SHARE_MESSAGE = `Here is my direct invite to SKYLINE Member Space. Use this verified link to set up your private vault account: ${REFERRAL_URL}`;

export const ATTRIBUTION_RULES = [
  {
    title: 'Permanent Attribution',
    body: 'Members who register through your referral link are permanently attributed to your network lineage without manual code entry.',
  },
  {
    title: 'Active Member Qualification',
    body: 'A referred member counts as Active once their vault activation settles on-chain. Pending and registered accounts remain clearly visible.',
  },
  {
    title: '15-Level Depth Tracking',
    body: 'Team overview counts track registered and activated members across Levels 1–15, grouped into Core, Expansion, and Deep Vault bands.',
  },
  {
    title: 'Private Vault Records',
    body: 'Member identifiers are masked for privacy and your network figures are visible only to you and authorised staff.',
  },
];

export const TEAM_LIVE_FEED = [
  {
    id: 'tf1',
    text: 'Level 2 member 0x4b...92E1 activated',
    amount: '$1,500.00 Vault',
    ago: '12s ago',
    tone: 'emerald' as const,
  },
  {
    id: 'tf2',
    text: 'Direct invite 0x8d...14A7 verified',
    amount: 'Level 1 • Active',
    ago: '38s ago',
    tone: 'cyan' as const,
  },
  {
    id: 'tf3',
    text: 'Team business milestone updated',
    amount: '$42,800.00 Total',
    ago: '1m ago',
    tone: 'gold' as const,
  },
  {
    id: 'tf4',
    text: 'Level 4 member 0x2c...71F0 joined',
    amount: 'Registered',
    ago: '2m ago',
    tone: 'cyan' as const,
  },
  {
    id: 'tf5',
    text: 'Level 3 member 0x9a...03D5 activated',
    amount: '$800.00 Vault',
    ago: '4m ago',
    tone: 'emerald' as const,
  },
];

export const BLURRED_PREVIEW_ROWS: Array<{
  id: string;
  initials: string;
  label: string;
  wallet: string;
  level: string;
  status: string;
  volume: string;
}> = [
  {
    id: 'prev-1',
    initials: 'AM',
    label: 'Member ••••',
    wallet: '0x94aF...3cE2',
    level: 'L1',
    status: 'Active',
    volume: '$2,500.00',
  },
  {
    id: 'prev-2',
    initials: 'RK',
    label: 'Member ••••',
    wallet: '0x3bC1...88D9',
    level: 'L2',
    status: 'Pending',
    volume: '$1,000.00',
  },
  {
    id: 'prev-3',
    initials: 'NS',
    label: 'Member ••••',
    wallet: '0x7e2A...19B4',
    level: 'L1',
    status: 'Active',
    volume: '$500.00',
  },
];

const POPULATED_LEVELS: LevelBreakdownItem[] = [
  { level: 1, totalCount: 14, activeCount: 9 },
  { level: 2, totalCount: 18, activeCount: 13 },
  { level: 3, totalCount: 15, activeCount: 11 },
  { level: 4, totalCount: 11, activeCount: 8 },
  { level: 5, totalCount: 9, activeCount: 7 },
  { level: 6, totalCount: 7, activeCount: 5 },
  { level: 7, totalCount: 6, activeCount: 5 },
  { level: 8, totalCount: 5, activeCount: 4 },
  { level: 9, totalCount: 3, activeCount: 2 },
  { level: 10, totalCount: 2, activeCount: 2 },
  { level: 11, totalCount: 2, activeCount: 1 },
  { level: 12, totalCount: 1, activeCount: 1 },
  { level: 13, totalCount: 1, activeCount: 0 },
  { level: 14, totalCount: 0, activeCount: 0 },
  { level: 15, totalCount: 0, activeCount: 0 },
];

const POPULATED_DIRECT_REFERRALS: NetworkMemberRecord[] = [
  {
    id: 'd-1',
    name: 'Aarav Mehta',
    initials: 'AM',
    walletMasked: '0x94aF...3cE2',
    level: 1,
    status: 'Active',
    activationUsd: 5000,
    joinedAt: 'Dec 21, 2026',
    sponsorName: 'Shubh Yadav',
  },
  {
    id: 'd-2',
    name: 'Priya Nair',
    initials: 'PN',
    walletMasked: '0x4dC8...21B6',
    level: 1,
    status: 'Active',
    activationUsd: 2500,
    joinedAt: 'Dec 18, 2026',
    sponsorName: 'Shubh Yadav',
  },
  {
    id: 'd-3',
    name: 'Rohan Kapoor',
    initials: 'RK',
    walletMasked: '0x3bC1...88D9',
    level: 1,
    status: 'Pending Activation',
    activationUsd: 1000,
    joinedAt: 'Dec 16, 2026',
    sponsorName: 'Shubh Yadav',
  },
  {
    id: 'd-4',
    name: 'Neha Sharma',
    initials: 'NS',
    walletMasked: '0x7e2A...19B4',
    level: 1,
    status: 'Active',
    activationUsd: 3200,
    joinedAt: 'Dec 11, 2026',
    sponsorName: 'Shubh Yadav',
  },
  {
    id: 'd-5',
    name: 'Kabir Verma',
    initials: 'KV',
    walletMasked: '0xc01D...55A7',
    level: 1,
    status: 'Registered',
    activationUsd: 0,
    joinedAt: 'Dec 08, 2026',
    sponsorName: 'Shubh Yadav',
  },
  {
    id: 'd-6',
    name: 'Ananya Joshi',
    initials: 'AJ',
    walletMasked: '0x1dE9...74C6',
    level: 1,
    status: 'Active',
    activationUsd: 1800,
    joinedAt: 'Dec 03, 2026',
    sponsorName: 'Shubh Yadav',
  },
];

const POPULATED_TEAM_MEMBERS: NetworkMemberRecord[] = [
  ...POPULATED_DIRECT_REFERRALS,
  {
    id: 't-7',
    name: 'Vikram Desai',
    initials: 'VD',
    walletMasked: '0x4b12...92E1',
    level: 2,
    status: 'Active',
    activationUsd: 4500,
    joinedAt: 'Dec 22, 2026',
    sponsorName: 'Aarav Mehta',
  },
  {
    id: 't-8',
    name: 'Meera Iyer',
    initials: 'MI',
    walletMasked: '0x88f4...60A3',
    level: 2,
    status: 'Active',
    activationUsd: 2200,
    joinedAt: 'Dec 19, 2026',
    sponsorName: 'Priya Nair',
  },
  {
    id: 't-9',
    name: 'Siddharth Rao',
    initials: 'SR',
    walletMasked: '0x5a70...14C9',
    level: 2,
    status: 'Pending Activation',
    activationUsd: 750,
    joinedAt: 'Dec 14, 2026',
    sponsorName: 'Aarav Mehta',
  },
  {
    id: 't-10',
    name: 'Diya Kulkarni',
    initials: 'DK',
    walletMasked: '0x9a33...03D5',
    level: 3,
    status: 'Active',
    activationUsd: 3800,
    joinedAt: 'Dec 12, 2026',
    sponsorName: 'Vikram Desai',
  },
  {
    id: 't-11',
    name: 'Arjun Malhotra',
    initials: 'AM',
    walletMasked: '0x2c61...71F0',
    level: 4,
    status: 'Registered',
    activationUsd: 0,
    joinedAt: 'Dec 10, 2026',
    sponsorName: 'Diya Kulkarni',
  },
  {
    id: 't-12',
    name: 'Tanvi Bansal',
    initials: 'TB',
    walletMasked: '0x6f08...44B2',
    level: 5,
    status: 'Active',
    activationUsd: 2900,
    joinedAt: 'Dec 06, 2026',
    sponsorName: 'Arjun Malhotra',
  },
  {
    id: 't-13',
    name: 'Dev Patel',
    initials: 'DP',
    walletMasked: '0x71b0...89C1',
    level: 6,
    status: 'Active',
    activationUsd: 1650,
    joinedAt: 'Dec 04, 2026',
    sponsorName: 'Tanvi Bansal',
  },
  {
    id: 't-14',
    name: 'Isha Gupta',
    initials: 'IG',
    walletMasked: '0x33d9...52E8',
    level: 7,
    status: 'Active',
    activationUsd: 1200,
    joinedAt: 'Nov 29, 2026',
    sponsorName: 'Dev Patel',
  },
  {
    id: 't-15',
    name: 'Karan Sethi',
    initials: 'KS',
    walletMasked: '0xa901...31F4',
    level: 8,
    status: 'Pending Activation',
    activationUsd: 500,
    joinedAt: 'Nov 25, 2026',
    sponsorName: 'Isha Gupta',
  },
  {
    id: 't-16',
    name: 'Riya Chatterjee',
    initials: 'RC',
    walletMasked: '0x0e44...77A2',
    level: 10,
    status: 'Active',
    activationUsd: 2100,
    joinedAt: 'Nov 20, 2026',
    sponsorName: 'Karan Sethi',
  },
  {
    id: 't-17',
    name: 'Aditya Menon',
    initials: 'AM',
    walletMasked: '0x5f88...02F1',
    level: 12,
    status: 'Active',
    activationUsd: 950,
    joinedAt: 'Nov 14, 2026',
    sponsorName: 'Riya Chatterjee',
  },
];

export function createEmptyTeamSnapshot(): TeamSnapshot {
  return {
    mode: 'empty',
    member: {
      name: 'Shubh Yadav',
      initials: 'SY',
      tierLabel: 'SKY ONE MEMBER',
      referralCode: REFERRAL_CODE,
      referralUrl: REFERRAL_URL,
    },
    teamBusinessUsd: 0,
    activeTeamCount: 0,
    totalTeamCount: 0,
    directReferralsCount: 0,
    levels: Array.from({ length: 15 }, (_, idx) => ({
      level: idx + 1,
      totalCount: 0,
      activeCount: 0,
    })),
    directReferrals: [],
    teamMembers: [],
    milestone: {
      currentRank: 'SKY ONE MEMBER',
      nextRank: 'Level 1–3 Momentum',
      progressPercent: 20,
      activeDirectsCurrent: 0,
      activeDirectsTarget: 1,
      nudgeText: '1 active direct away from activating Level 1–3 momentum',
      steps: [
        { label: 'Vault Active', done: true },
        { label: 'Share Invite Link', done: false },
        { label: 'First Active Member', done: false },
      ],
    },
  };
}

export function createPopulatedTeamSnapshot(): TeamSnapshot {
  return {
    mode: 'populated',
    member: {
      name: 'Shubh Yadav',
      initials: 'SY',
      tierLabel: 'SKY ONE MEMBER',
      referralCode: REFERRAL_CODE,
      referralUrl: REFERRAL_URL,
    },
    teamBusinessUsd: 42800.0,
    activeTeamCount: 68,
    totalTeamCount: 94,
    directReferralsCount: 14,
    levels: POPULATED_LEVELS,
    directReferrals: POPULATED_DIRECT_REFERRALS,
    teamMembers: POPULATED_TEAM_MEMBERS,
    milestone: {
      currentRank: 'SKY ONE MEMBER',
      nextRank: 'Sky Two Partner',
      progressPercent: 72,
      activeDirectsCurrent: 9,
      activeDirectsTarget: 11,
      nudgeText: '2 active directs away from Sky Two Partner',
      steps: [
        { label: 'Vault Active', done: true },
        { label: 'First Invite Shared', done: true },
        { label: 'Reach 11 Active Directs', done: false },
      ],
    },
  };
}
