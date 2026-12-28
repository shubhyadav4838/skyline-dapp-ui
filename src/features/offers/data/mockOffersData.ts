import type {
  CarouselBannerItem,
  OfferItem,
  OffersFeedEvent,
  OffersMemberProfile,
  ReelItem,
} from '../types';

export const OFFERS_MEMBER_PROFILE: OffersMemberProfile = {
  name: 'Shubh Yadav',
  firstName: 'Shubh',
  initials: 'SY',
  tierLabel: 'SKY ONE MEMBER',
  referralCode: 'PCQPFJNC',
  referralBaseUrl: 'https://skylineinfotech.com/dapp/',
};

export const OFFERS_LIVE_FEED: OffersFeedEvent[] = [
  {
    id: 'of-1',
    text: '0x94...3e claimed Q4 Vault Multiplier',
    amount: '+$250.00',
    ago: '11s ago',
    tone: 'gold',
  },
  {
    id: 'of-2',
    text: '0x7a...9f shared Vault Briefing Reel',
    amount: '+2 Referrals',
    ago: '29s ago',
    tone: 'cyan',
  },
  {
    id: 'of-3',
    text: '0x3b...8d claimed Direct Sprint Bonus',
    amount: '+$125.00',
    ago: '54s ago',
    tone: 'emerald',
  },
  {
    id: 'of-4',
    text: '0xc0...5a unlocked Streak Yield Boost',
    amount: '+$50.00',
    ago: '1m ago',
    tone: 'gold',
  },
];

export function createCarouselBanners(): CarouselBannerItem[] {
  return [
    {
      id: 'banner-vip',
      offerId: 'offer-q4-vault-multiplier',
      badge: '+15% BOOST',
      eyebrow: 'VIP ACTIVATION POOL • EPOCH 48',
      title: 'Q4 Institutional Vault Multiplier',
      subtitle:
        'Instant +$250.00 treasury credit plus a +15% yield boost window for verified $5,000 vaults.',
      rewardHighlight: '+$250.00',
      imageUrl: '/assets/banners/banner-vip-activation.jpg',
      claimedPercent: 84,
      claimedLabel: '84% claimed',
      expiresInSeconds: 1 * 86400 + 6 * 3600 + 42 * 60 + 18,
      ctaLabel: 'Claim Offer',
    },
    {
      id: 'banner-referral',
      offerId: 'offer-direct-sprint',
      badge: '2X COMMISSION WEEK',
      eyebrow: 'NETWORK SPRINT • ZERO LOCKUP',
      title: 'Direct Referral Accelerator Bonus',
      subtitle:
        'Unlock +$125.00 cash credit and 2X level commission tracking across verified direct partners.',
      rewardHighlight: '+$125.00',
      imageUrl: '/assets/banners/banner-referral-multiplier.jpg',
      claimedPercent: 71,
      claimedLabel: '71% claimed',
      expiresInSeconds: 4 * 86400 + 11 * 3600 + 19 * 60 + 44,
      ctaLabel: 'Claim Offer',
    },
    {
      id: 'banner-yield',
      offerId: 'offer-tier3-velocity',
      badge: 'VIP FAST-TRACK',
      eyebrow: 'MEGA YIELD REBATE • LEVELS 1–5',
      title: 'Team Velocity Tier III Fast-Track',
      subtitle:
        'Cross $50,000 cumulative team business to unlock a +$180.00 rebate and 1.35x VIP multiplier.',
      rewardHighlight: '+$180.00',
      imageUrl: '/assets/banners/banner-mega-yield.jpg',
      claimedPercent: 63,
      claimedLabel: '63% claimed',
      expiresInSeconds: 9 * 86400 + 18 * 3600 + 5 * 60 + 12,
      ctaLabel: 'Unlock Tier',
    },
  ];
}

export function createInitialOffers(): OfferItem[] {
  return [
    {
      id: 'offer-q4-vault-multiplier',
      code: 'SKY-Q4-250',
      promoBadge: '+15% BOOST',
      category: 'FLAGSHIP VAULT CAMPAIGN',
      title: 'Q4 Institutional Vault Multiplier',
      subtitle:
        'Qualified $5,000 active vault holders receive an instant treasury bonus credited directly to Main Wallet.',
      rewardLabel: '+$250.00 USDT',
      rewardUsd: 250,
      status: 'expiring',
      featured: true,
      expiresInSeconds: 1 * 86400 + 6 * 3600 + 42 * 60 + 18,
      claimedPercent: 84,
      tierLabel: 'Tier 2/2 • Ready',
      progressCurrent: 5000,
      progressTarget: 5000,
      progressUnit: 'usd',
      progressSummary: '$5,000 / $5,000 Active Vault Principal Verified',
      snapshotRule:
        'Principal snapshot locked at your activation timestamp — market price fluctuations never void eligibility.',
      settlementNote:
        'Instant credit to Main Wallet • Verified on-chain via SKYLINE Treasury Contract.',
      linkedReelId: 'reel-q4-multiplier',
      iconKey: 'crown',
    },
    {
      id: 'offer-direct-sprint',
      code: 'SKY-DIR-125',
      promoBadge: '2X COMMISSION WEEK',
      category: 'REFERRAL ACCELERATOR',
      title: 'Direct Network Sprint Bonus',
      subtitle:
        'Share your SKYLINE referral link and onboard active direct partners during Epoch 48 for a tiered cash bonus.',
      rewardLabel: '+$125.00 USDT',
      rewardUsd: 125,
      status: 'active',
      expiresInSeconds: 4 * 86400 + 11 * 3600 + 19 * 60 + 44,
      claimedPercent: 71,
      tierLabel: 'Tier 2/2 • Ready',
      progressCurrent: 3,
      progressTarget: 3,
      progressUnit: 'referrals',
      progressSummary: '3 / 3 Verified Direct Activations Completed',
      snapshotRule:
        'Direct invites count as soon as their minimum $100 vault activation clears on-chain confirmation.',
      settlementNote:
        'Zero lockup period • Available for immediate withdrawal or vault compounding.',
      linkedReelId: 'reel-referral-alpha',
      iconKey: 'users',
    },
    {
      id: 'offer-tier3-velocity',
      code: 'SKY-VEL-180',
      promoBadge: 'VIP FAST-TRACK',
      category: 'TIERED VOLUME CHALLENGE',
      title: 'Team Velocity Tier III Rebate',
      subtitle:
        'Reach $50,000 cumulative team volume across Levels 1–5 to unlock the Tier III treasury rebate and 1.35x multiplier.',
      rewardLabel: '+$180.00 USDT',
      rewardUsd: 180,
      status: 'in_progress',
      expiresInSeconds: 9 * 86400 + 18 * 3600 + 5 * 60 + 12,
      claimedPercent: 63,
      tierLabel: 'Tier 2/3 • 85.6% Qualified',
      progressCurrent: 42800,
      progressTarget: 50000,
      progressUnit: 'usd',
      progressSummary: '$42,800 / $50,000 Team Business ($7,200 remaining)',
      snapshotRule:
        'Rolling 30-day team volume across Levels 1–5 counts automatically; volume never resets on daily ROI claims.',
      settlementNote:
        'Unlocks automatically once $50,000 threshold clears on-chain ledger sync.',
      linkedReelId: 'reel-15-level-depth',
      iconKey: 'sparkles',
    },
    {
      id: 'offer-streak-10d',
      code: 'SKY-STR-050',
      promoBadge: 'STREAK REWARD',
      category: 'VIP LOYALTY REWARD',
      title: '10-Day Active Vault Streak Bonus',
      subtitle:
        'Maintained an active vault position and verified daily session check-in for 10 consecutive epochs.',
      rewardLabel: '+$50.00 USDT',
      rewardUsd: 50,
      status: 'claimed',
      expiresInSeconds: 12 * 86400 + 3 * 3600 + 20 * 60,
      claimedPercent: 100,
      tierLabel: 'Tier 1/1 • Settled',
      progressCurrent: 10,
      progressTarget: 10,
      progressUnit: 'days',
      progressSummary: '10 / 10 Consecutive Active Epochs Completed',
      snapshotRule:
        'Epoch check-in recorded automatically on wallet-signature session verification.',
      settlementNote: 'Credited to Main Wallet on Dec 23, 2026 • Tx #0x84c9...e104.',
      claimedAt: 'Dec 23, 2026',
      linkedReelId: 'reel-payout-proof',
      iconKey: 'flame',
    },
  ];
}

export function createInitialReels(): ReelItem[] {
  return [
    {
      id: 'reel-q4-multiplier',
      slug: 'q4-vault-multiplier',
      badge: 'OFFICIAL BRIEFING',
      promoBadge: '+15% BOOST',
      creatorHandle: '@skyline.treasury',
      creatorRole: 'Verified Protocol Desk',
      title: 'Q4 Vault Multiplier: Instant $250 Bonus',
      caption:
        'Active $5,000 vaults qualify for the Q4 treasury bonus with zero extra lockup. Claim directly below or share your link.',
      durationSec: 14,
      viewsCount: 28450,
      likesCount: 2140,
      sharesCount: 486,
      videoUrl: '/demo-reels/reel1.mp4',
      visualTheme: 'gold-vault',
      heroMetricLabel: '+$250.00',
      heroMetricSub: 'Q4 INSTITUTIONAL VAULT BONUS',
      metricTag: 'EPOCH 48 • SNAPSHOT LOCKED',
      waveformSeeds: [34, 68, 48, 86, 60, 92, 42, 76, 54, 82, 46, 66],
      linkedOfferId: 'offer-q4-vault-multiplier',
      linkedOfferTitle: 'Q4 Institutional Vault Multiplier',
      linkedOfferReward: '+$250.00',
    },
    {
      id: 'reel-referral-alpha',
      slug: 'direct-network-sprint',
      badge: 'NETWORK ALPHA',
      promoBadge: '2X COMMISSION WEEK',
      creatorHandle: '@skyline.growth',
      creatorRole: 'Partner Relations',
      title: '2X Commission Sprint: +$125 Instant Bonus',
      caption:
        'Tap Share on the right rail to copy your attributed SKYLINE referral link. Three verified directs unlock +$125.',
      durationSec: 14,
      viewsCount: 19320,
      likesCount: 1628,
      sharesCount: 712,
      videoUrl: '/demo-reels/reel2.mp4',
      visualTheme: 'sapphire-yield',
      heroMetricLabel: '+$125.00',
      heroMetricSub: 'DIRECT NETWORK SPRINT',
      metricTag: '3 VERIFIED DIRECTS • ZERO LOCKUP',
      waveformSeeds: [45, 72, 58, 90, 40, 78, 84, 52, 68, 94, 48, 62],
      linkedOfferId: 'offer-direct-sprint',
      linkedOfferTitle: 'Direct Network Sprint Bonus',
      linkedOfferReward: '+$125.00',
    },
    {
      id: 'reel-15-level-depth',
      slug: 'team-velocity-tier3',
      badge: 'VAULT STRATEGY',
      promoBadge: 'VIP FAST-TRACK',
      creatorHandle: '@skyline.vault',
      creatorRole: 'Yield Architecture',
      title: 'VIP Fast-Track: 1.35x Tier III Multiplier',
      caption:
        'See how active partners stack Daily ROI + 15-level overrides to cross $50K team volume and unlock the $180 rebate.',
      durationSec: 14,
      viewsCount: 15840,
      likesCount: 1295,
      sharesCount: 344,
      videoUrl: '/demo-reels/reel3.mp4',
      visualTheme: 'obsidian-network',
      heroMetricLabel: '1.35× BOOST',
      heroMetricSub: 'VIP TIER III + $180 REBATE',
      metricTag: 'LEVELS 1–5 CUMULATIVE VOLUME',
      waveformSeeds: [38, 62, 82, 54, 76, 88, 50, 64, 92, 58, 70, 44],
      linkedOfferId: 'offer-tier3-velocity',
      linkedOfferTitle: 'Team Velocity Tier III Rebate',
      linkedOfferReward: '+$180.00',
    },
    {
      id: 'reel-payout-proof',
      slug: 'onchain-settlement-speed',
      badge: 'ON-CHAIN PROOF',
      promoBadge: 'STREAK REWARD',
      creatorHandle: '@skyline.audit',
      creatorRole: 'Treasury Verification',
      title: 'On-Chain Dual-Wallet Settlement Proof',
      caption:
        'Every Main & ROI wallet claim settles transparently on-chain with verifiable hashes and zero hidden withdrawal spreads.',
      durationSec: 14,
      viewsCount: 34110,
      likesCount: 2890,
      sharesCount: 625,
      videoUrl: '/demo-reels/reel4.mp4',
      visualTheme: 'emerald-payout',
      heroMetricLabel: '14s AVG',
      heroMetricSub: 'VERIFIED ON-CHAIN SETTLEMENT',
      metricTag: 'AUDIT ACTIVE • MAIN & ROI WALLETS',
      waveformSeeds: [52, 74, 44, 88, 66, 94, 48, 80, 60, 72, 54, 86],
      linkedOfferId: 'offer-streak-10d',
      linkedOfferTitle: '10-Day Active Vault Streak Bonus',
      linkedOfferReward: '+$50.00',
    },
  ];
}

export function formatOfferCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const d = Math.floor(safe / 86400);
  const h = Math.floor((safe % 86400) / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  const hh = String(h).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return d > 0 ? `${d}D : ${hh}H : ${mm}M : ${ss}S` : `${hh}H : ${mm}M : ${ss}S`;
}

export function formatCompactCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return String(count);
}
