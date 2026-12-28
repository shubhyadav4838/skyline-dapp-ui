export type OffersNavKey =
  | 'Dashboard'
  | 'Offers'
  | 'Team'
  | 'Income'
  | 'Activations'
  | 'Payouts'
  | 'Profile';

export type OffersTabKey = 'reels' | 'offers';

export type OfferStatus = 'active' | 'expiring' | 'in_progress' | 'claimed';

export type OfferFilterKey = 'all' | 'ready' | 'in_progress' | 'claimed';

export type OfferIconKey = 'crown' | 'sparkles' | 'flame' | 'users';

export interface OffersMemberProfile {
  name: string;
  firstName: string;
  initials: string;
  tierLabel: string;
  referralCode: string;
  referralBaseUrl: string;
}

export interface OfferItem {
  id: string;
  code: string;
  promoBadge: string;
  category: string;
  title: string;
  subtitle: string;
  rewardLabel: string;
  rewardUsd: number;
  status: OfferStatus;
  featured?: boolean;
  expiresInSeconds: number;
  claimedPercent: number;
  tierLabel: string;
  progressCurrent: number;
  progressTarget: number;
  progressUnit: 'usd' | 'referrals' | 'days';
  progressSummary: string;
  snapshotRule: string;
  settlementNote: string;
  claimedAt?: string;
  linkedReelId?: string;
  iconKey: OfferIconKey;
}

export interface CarouselBannerItem {
  id: string;
  offerId: string;
  badge: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  rewardHighlight: string;
  imageUrl: string;
  claimedPercent: number;
  claimedLabel: string;
  expiresInSeconds: number;
  ctaLabel: string;
}

export type ReelVisualTheme =
  | 'gold-vault'
  | 'sapphire-yield'
  | 'emerald-payout'
  | 'obsidian-network';

export interface ReelItem {
  id: string;
  slug: string;
  badge: string;
  promoBadge: string;
  creatorHandle: string;
  creatorRole: string;
  title: string;
  caption: string;
  durationSec: number;
  viewsCount: number;
  likesCount: number;
  sharesCount: number;
  videoUrl: string;
  visualTheme: ReelVisualTheme;
  heroMetricLabel: string;
  heroMetricSub: string;
  metricTag: string;
  waveformSeeds: number[];
  linkedOfferId: string;
  linkedOfferTitle: string;
  linkedOfferReward: string;
}

export interface OffersFeedEvent {
  id: string;
  text: string;
  amount: string;
  ago: string;
  tone: 'gold' | 'emerald' | 'cyan';
}
