export type TeamNavKey =
  | 'Dashboard'
  | 'Offers'
  | 'Team'
  | 'Income'
  | 'Activations'
  | 'Payouts'
  | 'Profile';

export type MemberStatus = 'Active' | 'Pending Activation' | 'Registered';

export type LevelBandKey = 'core' | 'expansion' | 'deep' | 'all';

export type RosterTabKey = 'direct' | 'team';

export type TeamSnapshotMode = 'populated' | 'empty';

export interface TeamMemberProfile {
  name: string;
  initials: string;
  tierLabel: string;
  referralCode: string;
  referralUrl: string;
}

export interface LevelBreakdownItem {
  level: number;
  totalCount: number;
  activeCount: number;
}

export interface NetworkMemberRecord {
  id: string;
  name: string;
  initials: string;
  walletMasked: string;
  level: number;
  status: MemberStatus;
  activationUsd: number;
  joinedAt: string;
  sponsorName: string;
}

export interface TeamRankMilestone {
  currentRank: string;
  nextRank: string;
  progressPercent: number;
  activeDirectsCurrent: number;
  activeDirectsTarget: number;
  nudgeText: string;
  steps: Array<{ label: string; done: boolean }>;
}

export interface TeamSnapshot {
  mode: TeamSnapshotMode;
  member: TeamMemberProfile;
  teamBusinessUsd: number;
  activeTeamCount: number;
  totalTeamCount: number;
  directReferralsCount: number;
  levels: LevelBreakdownItem[];
  directReferrals: NetworkMemberRecord[];
  teamMembers: NetworkMemberRecord[];
  milestone: TeamRankMilestone;
}
