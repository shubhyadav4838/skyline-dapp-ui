import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Coins,
  Copy,
  Crown,
  Layers,
  LayoutGrid,
  LogOut,
  Menu,
  RefreshCw,
  Shield,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import '../styles/swiss.css';
import {
  MIN_ACTIVATION_USD,
  createActiveSnapshot,
  createInactiveSnapshot,
  formatCountdown,
  formatUsd,
  type DashboardSnapshot,
} from '../data/dashboardMock';
import {
  SwissActionModal,
  SwissCard,
  SwissCobaltButton,
  SwissGoldButton,
  SwissGoldHex,
  SwissGoldProgressBar,
  SwissLiveCounter,
  SwissSparkline,
  type SwissModalType,
} from './SwissPrimitives';

type NavKey = 'Dashboard' | 'Team' | 'Income' | 'Activations' | 'Payouts' | 'Profile';

const NAV_ITEMS: Array<{ key: NavKey; icon: typeof LayoutGrid }> = [
  { key: 'Dashboard', icon: LayoutGrid },
  { key: 'Team', icon: Users },
  { key: 'Income', icon: Coins },
  { key: 'Activations', icon: Layers },
  { key: 'Payouts', icon: Wallet },
  { key: 'Profile', icon: Shield },
];

interface SocialLeader {
  rank: number;
  name: string;
  wallet: string;
  tier: string;
  profitUsd: number;
  timeAgo: string;
  sparkline: number[];
}

const SOCIAL_LEADERS: SocialLeader[] = [
  {
    rank: 1,
    name: 'A. Al-Mansoor',
    wallet: '0x94aF...3cE2',
    tier: 'Tier IV Partner',
    profitUsd: 48920.5,
    timeAgo: '6m ago',
    sparkline: [22, 26, 25, 31, 35, 34, 42, 46, 51],
  },
  {
    rank: 2,
    name: 'R. Khanna',
    wallet: '0x3bC1...88D9',
    tier: 'Tier III Partner',
    profitUsd: 31480.0,
    timeAgo: '19m ago',
    sparkline: [18, 20, 22, 21, 25, 29, 31, 33, 39],
  },
  {
    rank: 3,
    name: 'M. Lindqvist',
    wallet: '0x7e2A...19B4',
    tier: 'Tier III Partner',
    profitUsd: 24110.75,
    timeAgo: '41m ago',
    sparkline: [14, 15, 19, 18, 22, 24, 26, 28, 32],
  },
];

function formatClockTime(d: Date): string {
  return d.toLocaleTimeString('en-GB', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function DashboardPrototypeV3() {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(() => createActiveSnapshot());
  const [activeNav, setActiveNav] = useState<NavKey>('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [tickKey, setTickKey] = useState(0);
  const [epochSeconds, setEpochSeconds] = useState(4 * 3600 + 27 * 60 + 18);
  const [lastUpdated, setLastUpdated] = useState(() => formatClockTime(new Date()));
  const [modalAction, setModalAction] = useState<SwissModalType | null>(null);
  const [selectedLeader, setSelectedLeader] = useState<SocialLeader | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Live earnings accrual + freshness timestamp
  useEffect(() => {
    const interval = window.setInterval(() => {
      setEpochSeconds((prev) => (prev <= 0 ? 86400 : prev - 1));
      setLastUpdated(formatClockTime(new Date()));
      setSnapshot((prev) => {
        if (!prev.member.isActive || prev.roiProgress.principalUsd <= 0) return prev;
        const capUsd = prev.roiProgress.principalUsd * prev.roiProgress.capMultiple;
        if (prev.roiProgress.earnedUsd >= capUsd) return prev;

        const applied = Number(
          (Math.min(capUsd, prev.roiProgress.earnedUsd + 0.01) - prev.roiProgress.earnedUsd).toFixed(2)
        );
        if (applied <= 0) return prev;

        return {
          ...prev,
          balances: {
            ...prev.balances,
            roiWalletUsd: Number((prev.balances.roiWalletUsd + applied).toFixed(2)),
            totalEarnedUsd: Number((prev.balances.totalEarnedUsd + applied).toFixed(2)),
          },
          roiProgress: {
            ...prev.roiProgress,
            earnedUsd: Number((prev.roiProgress.earnedUsd + applied).toFixed(2)),
          },
          incomeBreakdown: prev.incomeBreakdown.map((row) =>
            row.incomeType === 'Daily ROI'
              ? { ...row, amountUsd: Number((row.amountUsd + applied).toFixed(2)) }
              : row
          ),
        };
      });
      setTickKey((k) => k + 1);
    }, 2000);
    return () => window.clearInterval(interval);
  }, []);

  const derived = useMemo(() => {
    const totalBalance = snapshot.balances.roiWalletUsd + snapshot.balances.mainWalletUsd;
    const capUsd = snapshot.roiProgress.principalUsd * snapshot.roiProgress.capMultiple;
    const remainingCap = Math.max(0, capUsd - snapshot.roiProgress.earnedUsd);
    const percentOfCap = capUsd > 0 ? Math.min(100, (snapshot.roiProgress.earnedUsd / capUsd) * 100) : 0;
    const claimedCount = snapshot.rewards.levels.filter((t) => t.status === 'Claimed').length;
    const qualifiedCount = snapshot.rewards.levels.filter(
      (t) => t.status === 'Qualified' || t.status === 'Claimed'
    ).length;
    const nextClaimable = snapshot.rewards.levels.find((t) => t.status === 'Qualified') ?? null;

    const royaltyBizRem = Math.max(
      0,
      snapshot.royalty.activationBusinessTarget - snapshot.royalty.activationBusinessCurrent
    );
    const royaltyDirRem = Math.max(
      0,
      snapshot.royalty.directReferralsTarget - snapshot.royalty.directReferralsCurrent
    );
    const royaltyIdsRem = Math.max(
      0,
      snapshot.royalty.activeIdsTarget - snapshot.royalty.activeIdsCurrent
    );
    const rewardBizRem = Math.max(
      0,
      snapshot.rewards.activationBusinessTarget - snapshot.rewards.activationBusinessCurrent
    );
    const rewardDirRem = Math.max(
      0,
      snapshot.rewards.directReferralsTarget - snapshot.rewards.directReferralsCurrent
    );

    return {
      totalBalance,
      capUsd,
      remainingCap,
      percentOfCap,
      claimedCount,
      qualifiedCount,
      nextClaimable,
      royaltyBizRem,
      royaltyDirRem,
      royaltyIdsRem,
      rewardBizRem,
      rewardDirRem,
    };
  }, [snapshot]);

  const handleToggleAccountPreview = () => {
    setSnapshot((prev) => {
      const next = prev.member.isActive ? createInactiveSnapshot() : createActiveSnapshot();
      showToast(
        next.member.isActive
          ? 'Preview switched to Active Vault live data'
          : 'Preview switched to Inactive ($0.00) state'
      );
      return next;
    });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setLastUpdated(formatClockTime(new Date()));
      showToast('Member ledger refreshed');
    }, 600);
  };

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(snapshot.member.invitationLink);
    } catch {
      // Headless fallback
    }
    setCopiedLink(true);
    showToast('Invitation link copied to clipboard');
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleModalConfirm = (type: SwissModalType, amount: number) => {
    if (type === 'activate') {
      setSnapshot((prev) => {
        const wasInactive = !prev.member.isActive;
        const base = wasInactive ? createActiveSnapshot() : prev;
        return {
          ...base,
          member: { ...base.member, isActive: true },
          roiProgress: {
            ...base.roiProgress,
            principalUsd: wasInactive
              ? amount
              : Number((base.roiProgress.principalUsd + amount).toFixed(2)),
          },
          royalty: {
            ...base.royalty,
            activationBusinessCurrent: Number(
              (base.royalty.activationBusinessCurrent + amount).toFixed(2)
            ),
          },
        };
      });
      showToast(`Deposited ${formatUsd(amount)} in preview account`);
      return;
    }

    if (type === 'withdraw-roi') {
      setSnapshot((prev) => ({
        ...prev,
        balances: {
          ...prev.balances,
          roiWalletUsd: Math.max(0, Number((prev.balances.roiWalletUsd - amount).toFixed(2))),
          pendingWithdrawalsUsd: Number((prev.balances.pendingWithdrawalsUsd + amount).toFixed(2)),
        },
        incomeBreakdown: prev.incomeBreakdown.map((row) =>
          row.incomeType === 'Withdrawal'
            ? {
                ...row,
                entries: row.entries + 1,
                amountUsd: Number((row.amountUsd + amount).toFixed(2)),
              }
            : row
        ),
      }));
      showToast(`ROI payout request placed: ${formatUsd(amount)}`);
      return;
    }

    if (type === 'withdraw-main') {
      setSnapshot((prev) => ({
        ...prev,
        balances: {
          ...prev.balances,
          mainWalletUsd: Math.max(0, Number((prev.balances.mainWalletUsd - amount).toFixed(2))),
          pendingWithdrawalsUsd: Number((prev.balances.pendingWithdrawalsUsd + amount).toFixed(2)),
        },
        incomeBreakdown: prev.incomeBreakdown.map((row) =>
          row.incomeType === 'Withdrawal'
            ? {
                ...row,
                entries: row.entries + 1,
                amountUsd: Number((row.amountUsd + amount).toFixed(2)),
              }
            : row
        ),
      }));
      showToast(`Main payout request placed: ${formatUsd(amount)}`);
      return;
    }

    if (type === 'claim-reward' && derived.nextClaimable) {
      const targetLevel = derived.nextClaimable.level;
      setSnapshot((prev) => ({
        ...prev,
        balances: {
          ...prev.balances,
          mainWalletUsd: Number((prev.balances.mainWalletUsd + amount).toFixed(2)),
          totalEarnedUsd: Number((prev.balances.totalEarnedUsd + amount).toFixed(2)),
        },
        rewards: {
          ...prev.rewards,
          levels: prev.rewards.levels.map((tier) =>
            tier.level === targetLevel ? { ...tier, status: 'Claimed' } : tier
          ),
        },
        incomeBreakdown: prev.incomeBreakdown.map((row) =>
          row.incomeType === 'Rewards Income'
            ? {
                ...row,
                entries: row.entries + 1,
                amountUsd: Number((row.amountUsd + amount).toFixed(2)),
              }
            : row
        ),
      }));
      showToast(`Claimed Level ${targetLevel} reward (+${formatUsd(amount)})`);
      return;
    }

    if (type === 'copy-leader' && selectedLeader) {
      showToast(`Copied allocation strategy from ${selectedLeader.name}`);
    }
  };

  const handleNavClick = (key: NavKey) => {
    setActiveNav(key);
    setMobileMenuOpen(false);
    if (key !== 'Dashboard') {
      showToast(`${key} view is outside /prototype-v3 Dashboard scope`);
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col px-4 py-5">
      {/* 1. SidebarBrandHeader */}
      <button
        type="button"
        onClick={() => handleNavClick('Dashboard')}
        className="flex cursor-pointer items-center gap-3 rounded-xl px-1.5 py-1 text-left transition hover:bg-[#F4F7FB]"
      >
        <SwissGoldHex size={42} variant="navy-inlaid">
          <span className="font-mono-num text-xs font-bold tracking-tight">SL</span>
        </SwissGoldHex>
        <div className="min-w-0">
          <div className="text-sm font-extrabold tracking-[0.14em] text-[#0E2A68]">
            SKY LINE
          </div>
          <div className="font-mono-num text-[10px] font-semibold tracking-[0.14em] text-[#7C5810]">
            MEMBER SPACE
          </div>
        </div>
      </button>

      {/* 2. SidebarNavMenu */}
      <div className="mt-7">
        <p className="font-mono-num mb-2.5 px-2.5 text-[10px] font-semibold tracking-[0.16em] text-[#475569]">
          MEMBER SERVICES
        </p>
        <nav className="space-y-1" aria-label="Member services">
          {NAV_ITEMS.map(({ key, icon: Icon }) => {
            const isActive = activeNav === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleNavClick(key)}
                className={`relative flex min-h-[42px] w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? 'border border-[#C89B3C]/45 bg-[#0B1F4D] text-white shadow-[0_8px_18px_-8px_rgba(11,31,77,0.45)]'
                    : 'border border-transparent text-[#475569] hover:bg-[#F4F7FB] hover:text-[#0E2A68]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#E8C97A]' : 'text-[#64748B]'
                  }`}
                />
                <span>{key}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex-1" />

      {/* A/B/C Switcher links */}
      <div className="mb-3 grid grid-cols-2 gap-2">
        <a
          href="/prototype-v1"
          className="btn-swiss-outline flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold"
        >
          <span>V1</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
        <a
          href="/prototype-v2"
          className="btn-swiss-outline flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold"
        >
          <span>V2</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      {/* 3. PrivacyNoticeCard */}
      <div className="swiss-subtile rounded-xl p-3.5">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7C5810]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#9E7624]" />
          <span>Private by design</span>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569]">
          Your records are only visible to you and authorised staff.
        </p>
      </div>

      {/* 4. MemberFooterProfile */}
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#0E2A68]/10 bg-[#F8FAFC] p-2.5">
        <SwissGoldHex size={38} variant="solid">
          <span className="font-mono-num text-[11px] font-extrabold">
            {snapshot.member.initials}
          </span>
        </SwissGoldHex>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#0E2A68]">{snapshot.member.name}</p>
          <p className="font-mono-num truncate text-[10px] font-semibold tracking-[0.1em] text-[#7C5810]">
            {snapshot.member.tierLabel}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="swiss-theme swiss-canvas relative min-h-screen w-full text-[#0E2A68]">
      {/* Fixed Desktop Sidebar */}
      <aside className="swiss-sidebar fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-[#0B1F4D]/45 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="swiss-sidebar relative z-10 h-full w-64"
            >
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="btn-swiss-outline absolute top-4 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-h-screen flex-col lg:pl-64">
        {/* 5. TopHeaderBar + 6. SecurityStatusPill + 7. SignOutButton */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#0E2A68]/10 bg-white/90 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="btn-swiss-outline flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <nav
              aria-label="Breadcrumb"
              className="font-mono-num flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em]"
            >
              <span className="text-[#475569]">MEMBERSHIP</span>
              <span className="text-slate-400">/</span>
              <span className="text-[#0E2A68]">DASHBOARD</span>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-full border border-[#C89B3C]/40 bg-[#FEFCE8] px-3 py-1 font-mono-num text-[10px] font-bold tracking-[0.1em] text-[#7C5810] sm:inline-flex">
              <Shield className="h-3 w-3 text-[#9E7624]" />
              <span>SECURE MEMBER AREA</span>
            </span>

            <button
              type="button"
              onClick={() => showToast('Sign out intercepted in /prototype-v3 preview')}
              className="btn-swiss-outline inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
            >
              <LogOut className="h-3.5 w-3.5 text-[#0E2A68]" />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        {/* Institutional Trust Bar with explicit freshness indicator */}
        <div className="border-b border-[#0E2A68]/8 bg-[#FFFFFF]/75 px-4 py-2 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-[#0E2A68]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#9E7624]" />
              <span>
                Verified On-Chain <span className="text-[#9E7624]">•</span> Instant Settlement{' '}
                <span className="text-[#9E7624]">•</span> Audited Protocol
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0E9F6E]/25 bg-[#ECFDF5] px-2.5 py-0.5 font-mono-num text-[11px] font-semibold text-[#047857]">
                <span className="swiss-dot-live h-1.5 w-1.5 rounded-full bg-[#0E9F6E]" />
                <span>Live • As of {lastUpdated}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[#475569]">
                <Clock className="h-3.5 w-3.5 text-[#9E7624]" />
                <span>Epoch:</span>
                <span className="font-mono-num font-bold text-[#0E2A68]">
                  {formatCountdown(epochSeconds)}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Workspace Content */}
        <main className="mx-auto w-full max-w-[1320px] flex-1 space-y-6 px-4 py-6 pb-16 sm:px-6 lg:px-8">
          {/* 8. PageHeader + 9. AccountStatusPill */}
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-num text-[11px] font-bold tracking-[0.16em] text-[#7C5810]">
                MEMBER OVERVIEW / {snapshot.dateLabel}
              </p>
              <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#0E2A68] sm:text-[34px]">
                Good to see you, {snapshot.member.firstName}.
              </h1>
              <p className="mt-1 text-sm text-[#475569]">
                Your member records, kept in one clear place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleAccountPreview}
                title="Toggle Active vs Inactive ($0.00) preview state"
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-num text-[11px] font-bold tracking-[0.08em] transition ${
                  snapshot.member.isActive
                    ? 'border-[#0E9F6E]/35 bg-[#ECFDF5] text-[#047857] hover:border-[#0E9F6E]'
                    : 'border-[#C89B3C]/50 bg-[#FEFCE8] text-[#7C5810] hover:border-[#9E7624]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    snapshot.member.isActive ? 'bg-[#0E9F6E]' : 'bg-[#9E7624]'
                  }`}
                />
                <span>{snapshot.member.isActive ? 'VAULT ACTIVE' : 'ACCOUNT INACTIVE'}</span>
              </button>

              <button
                type="button"
                onClick={handleRefresh}
                className="btn-swiss-outline inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#0E2A68] ${refreshing ? 'animate-spin' : ''}`}
                />
                <span>Refresh</span>
              </button>
            </div>
          </section>

          {/* 10. AccountInactiveBanner (shown when Inactive) */}
          {!snapshot.member.isActive && (
            <SwissCard className="border-[#C89B3C]/45 bg-[#FEFCE8]/90 p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3 sm:items-center">
                  <SwissGoldHex size={40} variant="navy-inlaid">
                    <AlertTriangle className="h-4 w-4 text-[#E8C97A]" />
                  </SwissGoldHex>
                  <p className="text-sm font-medium text-[#0E2A68]">
                    Your account is inactive. Activate{' '}
                    <span className="font-mono-num font-bold text-[#7C5810]">
                      {formatUsd(MIN_ACTIVATION_USD)}
                    </span>{' '}
                    or more to start earning from ROI, level income, royalties and rewards.
                  </p>
                </div>
                <SwissCobaltButton onClick={() => setModalAction('activate')} className="shrink-0">
                  Activate now
                  <ArrowRight className="h-4 w-4" />
                </SwissCobaltButton>
              </div>
            </SwissCard>
          )}

          {/* 11. HERO Royal Navy Vault Centerpiece + 3 White KPI Cards */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            {/* Contrast Anchor: Royal Navy Black-Card Centerpiece */}
            <div className="xl:col-span-5">
              <SwissCard hero enableTilt className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono-num text-[10px] font-semibold tracking-[0.16em] text-[#E8C97A]">
                        TOTAL BALANCE • PRIMARY VAULT
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        Main and ROI wallets combined
                      </p>
                    </div>
                    <SwissGoldHex size={44} variant="solid">
                      <Wallet className="h-4 w-4" />
                    </SwissGoldHex>
                  </div>

                  <div className="mt-5">
                    <SwissLiveCounter
                      value={derived.totalBalance}
                      tickKey={snapshot.member.isActive ? tickKey : 0}
                      onDark
                      className="text-4xl font-extrabold tracking-tight text-white sm:text-[42px]"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#34D399]/40 bg-[#064E3B]/70 px-2.5 py-0.5 font-mono-num text-[11px] font-semibold text-[#6EE7B7]">
                      <TrendingUp className="h-3 w-3" />
                      +{formatUsd(snapshot.roiProgress.principalUsd * 0.005)}/day
                    </span>
                    <span className="font-mono-num text-[11px] text-slate-300">
                      {derived.percentOfCap.toFixed(1)}% of 2x cap reached
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-5">
                  <SwissCobaltButton onClick={() => setModalAction('activate')}>
                    Stake Now
                    <ArrowRight className="h-4 w-4" />
                  </SwissCobaltButton>
                  {derived.nextClaimable ? (
                    <SwissGoldButton onClick={() => setModalAction('claim-reward')}>
                      Claim Yield ({formatUsd(derived.nextClaimable.amountUsd, 0)})
                    </SwissGoldButton>
                  ) : (
                    <SwissGoldButton onClick={() => setModalAction('withdraw-roi')}>
                      Withdraw ROI
                    </SwissGoldButton>
                  )}
                </div>
              </SwissCard>
            </div>

            {/* 3 Gold-Trimmed Crisp White KPI Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 xl:col-span-7">
              <SwissCard interactive enableTilt className="flex flex-col justify-between p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                    TOTAL EARNED
                  </p>
                  <SwissGoldHex size={34} variant="navy-inlaid">
                    <TrendingUp className="h-3.5 w-3.5" />
                  </SwissGoldHex>
                </div>
                <div className="mt-4">
                  <SwissLiveCounter
                    value={snapshot.balances.totalEarnedUsd}
                    tickKey={snapshot.member.isActive ? tickKey : 0}
                    className="text-2xl font-extrabold tracking-tight text-[#0E2A68] sm:text-[26px]"
                  />
                  <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 font-mono-num text-[10px] font-bold text-[#047857]">
                    <ArrowUpRight className="h-3 w-3" />
                    +{snapshot.roiProgress.dailyRatePercent}%/day
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#475569]">All income and rewards to date</p>
              </SwissCard>

              <SwissCard interactive enableTilt className="flex flex-col justify-between p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                    ROI EARNED
                  </p>
                  <SwissGoldHex size={34} variant="navy-inlaid">
                    <Coins className="h-3.5 w-3.5" />
                  </SwissGoldHex>
                </div>
                <div className="mt-4">
                  <SwissLiveCounter
                    value={snapshot.roiProgress.earnedUsd}
                    tickKey={snapshot.member.isActive ? tickKey : 0}
                    className="text-2xl font-extrabold tracking-tight text-[#0E2A68] sm:text-[26px]"
                  />
                  <p className="font-mono-num mt-2 text-xs font-bold text-[#7C5810]">
                    {derived.percentOfCap.toFixed(1)}% of cap reached
                  </p>
                </div>
                <p className="mt-3 text-xs text-[#475569]">Own daily ROI accrual</p>
              </SwissCard>

              <SwissCard interactive enableTilt className="flex flex-col justify-between p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                    DIRECT REFERRALS
                  </p>
                  <SwissGoldHex size={34} variant="navy-inlaid">
                    <Users className="h-3.5 w-3.5" />
                  </SwissGoldHex>
                </div>
                <div className="mt-4">
                  <span className="font-mono-num text-2xl font-extrabold tracking-tight text-[#0E2A68] sm:text-[26px]">
                    {snapshot.teamSummary.directReferrals}
                  </span>
                  <p className="font-mono-num mt-2 text-xs font-semibold text-[#047857]">
                    {snapshot.teamSummary.activeDirects} active directs
                  </p>
                </div>
                <p className="mt-3 text-xs text-[#475569]">People you invited</p>
              </SwissCard>
            </div>
          </section>

          {/* 12. MembershipAndInvitationCard */}
          <section>
            <SwissCard className="p-5 sm:p-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3.5">
                  <SwissGoldHex size={50} variant="solid">
                    <span className="font-mono-num text-sm font-extrabold">
                      {snapshot.member.initials}
                    </span>
                  </SwissGoldHex>
                  <div>
                    <p className="font-mono-num text-[10px] font-bold tracking-[0.15em] text-[#7C5810]">
                      YOUR MEMBERSHIP
                    </p>
                    <p className="text-lg font-extrabold text-[#0E2A68]">{snapshot.member.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-8">
                  <div>
                    <p className="font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                      WALLET
                    </p>
                    <p className="font-mono-num mt-0.5 text-sm font-bold text-[#0E2A68]">
                      {snapshot.member.walletShort}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                      DIRECT SPONSOR
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#0E2A68]">
                      {snapshot.member.directSponsorName}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                      YOUR SPONSOR CODE
                    </p>
                    <p className="font-mono-num mt-0.5 text-sm font-extrabold text-[#7C5810]">
                      {snapshot.member.sponsorCode}
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-5 h-px bg-[#0E2A68]/10" />

              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <span className="font-mono-num shrink-0 text-[10px] font-bold tracking-[0.15em] text-[#475569]">
                  INVITATION LINK
                </span>
                <div className="flex min-w-0 flex-1 items-center overflow-hidden rounded-xl border border-[#0E2A68]/14 bg-[#F8FAFC]">
                  <input
                    type="text"
                    readOnly
                    value={snapshot.member.invitationLink}
                    aria-label="Invitation link"
                    className="font-mono-num min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-xs font-medium text-[#0E2A68] outline-none sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={handleCopyInvite}
                    className="btn-swiss-cobalt inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 border-0 px-4 py-2 text-xs font-semibold"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </SwissCard>
          </section>

          {/* 13. Dual Wallets Row */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <SwissCard interactive enableTilt className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-num text-[11px] font-bold tracking-[0.14em] text-[#047857]">
                    ROI WALLET
                  </p>
                  <div className="mt-2">
                    <SwissLiveCounter
                      value={snapshot.balances.roiWalletUsd}
                      tickKey={snapshot.member.isActive ? tickKey : 0}
                      className="text-3xl font-extrabold tracking-tight text-[#0E2A68]"
                    />
                  </div>
                </div>
                <SwissGoldHex size={44} variant="navy-inlaid">
                  <TrendingUp className="h-4 w-4" />
                </SwissGoldHex>
              </div>
              <p className="mt-3 text-sm text-[#475569]">
                Withdrawable own-ROI balance, separate from the main wallet.
              </p>
              <div className="mt-5">
                <SwissGoldButton onClick={() => setModalAction('withdraw-roi')}>
                  Withdraw ROI
                  <ArrowRight className="h-4 w-4" />
                </SwissGoldButton>
              </div>
            </SwissCard>

            <SwissCard interactive enableTilt className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-num text-[11px] font-bold tracking-[0.14em] text-[#7C5810]">
                    MAIN WALLET
                  </p>
                  <div className="mt-2">
                    <span className="font-mono-num text-3xl font-extrabold tracking-tight text-[#0E2A68]">
                      {formatUsd(snapshot.balances.mainWalletUsd)}
                    </span>
                  </div>
                </div>
                <SwissGoldHex size={44} variant="solid">
                  <Wallet className="h-4 w-4" />
                </SwissGoldHex>
              </div>
              <p className="mt-3 text-sm text-[#475569]">
                Level income, ROI overrides, royalty, rewards and adjustments.
              </p>
              <div className="mt-5">
                <SwissGoldButton onClick={() => setModalAction('withdraw-main')}>
                  Withdraw Main
                  <ArrowRight className="h-4 w-4" />
                </SwissGoldButton>
              </div>
            </SwissCard>
          </section>

          {/* 14. TotalsSummaryStrip */}
          <section className="swiss-card flex flex-col gap-3 rounded-2xl px-5 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-medium text-[#475569]">Total earned</span>
              <span className="font-mono-num text-sm font-extrabold text-[#047857]">
                +{formatUsd(snapshot.balances.totalEarnedUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px bg-[#0E2A68]/12 sm:block" />
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-medium text-[#475569]">Withdrawn</span>
              <span className="font-mono-num text-sm font-extrabold text-[#0E2A68]">
                {formatUsd(snapshot.balances.withdrawnUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px bg-[#0E2A68]/12 sm:block" />
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-medium text-[#475569]">Pending withdrawals</span>
              <span className="font-mono-num text-sm font-extrabold text-[#7C5810]">
                {formatUsd(snapshot.balances.pendingWithdrawalsUsd)}
              </span>
            </div>
          </section>

          {/* Clean Social Proof Strip — Verified Payout Leaders on Crisp White Cards */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono-num text-[11px] font-bold tracking-[0.15em] text-[#7C5810]">
                VERIFIED PAYOUT LEADERS
              </p>
              <span className="text-xs font-medium text-[#475569]">
                Recent settled distributions
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {SOCIAL_LEADERS.map((leader) => (
                <SwissCard key={leader.rank} interactive className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <SwissGoldHex
                        size={38}
                        variant={leader.rank === 1 ? 'solid' : 'navy-inlaid'}
                      >
                        <span className="font-mono-num text-[11px] font-extrabold">
                          #{leader.rank}
                        </span>
                      </SwissGoldHex>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0E2A68]">{leader.name}</p>
                        <p className="font-mono-num truncate text-[11px] text-[#475569]">
                          {leader.wallet} • {leader.timeAgo}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <SwissSparkline points={leader.sparkline} />
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#0E9F6E]/25 bg-[#ECFDF5] px-2.5 py-1 font-mono-num text-xs font-bold text-[#047857]">
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#0E9F6E]" />
                      +{formatUsd(leader.profitUsd, 0)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#0E2A68]/8 pt-3">
                    <span className="text-[11px] font-semibold text-[#7C5810]">{leader.tier}</span>
                    <SwissCobaltButton
                      size="sm"
                      onClick={() => {
                        setSelectedLeader(leader);
                        setModalAction('copy-leader');
                      }}
                    >
                      Deposit
                    </SwissCobaltButton>
                  </div>
                </SwissCard>
              ))}
            </div>
          </section>

          {/* 15. RoiProgressCard & 16. YourTeamCard */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <SwissCard className="p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[11px] font-bold tracking-[0.15em] text-[#0E2A68]">
                  ROI PROGRESS
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-[#047857]">
                  <TrendingUp className="h-3 w-3" />
                  {derived.percentOfCap.toFixed(1)}% of cap reached
                </span>
              </div>

              <div className="mt-5">
                <SwissGoldProgressBar
                  label="Cap Allocation Progress"
                  currentText={formatUsd(snapshot.roiProgress.earnedUsd)}
                  targetText={formatUsd(derived.capUsd)}
                  remainingText={`${formatUsd(derived.remainingCap)} remaining until 2x cap completes`}
                  percent={derived.percentOfCap}
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="swiss-subtile rounded-xl px-3.5 py-2.5">
                  <span className="text-xs font-medium text-[#475569]">Earned</span>
                  <span className="font-mono-num mt-0.5 block text-sm font-extrabold text-[#047857]">
                    +{formatUsd(snapshot.roiProgress.earnedUsd)}
                  </span>
                </div>
                <div className="swiss-subtile rounded-xl px-3.5 py-2.5">
                  <span className="text-xs font-medium text-[#475569]">Remaining</span>
                  <span className="font-mono-num mt-0.5 block text-sm font-extrabold text-[#0E2A68]">
                    {formatUsd(derived.remainingCap)}
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="swiss-subtile flex items-center justify-between rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-[#475569]">Principal</span>
                  <span className="font-mono-num text-sm font-bold text-[#0E2A68]">
                    {formatUsd(snapshot.roiProgress.principalUsd)}
                  </span>
                </div>
                <div className="swiss-subtile flex items-center justify-between rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-[#475569]">Daily rate</span>
                  <span className="font-mono-num text-sm font-bold text-[#047857]">
                    {snapshot.roiProgress.dailyRatePercent}%/day
                  </span>
                </div>
                <div className="swiss-subtile flex items-center justify-between rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-[#475569]">Cap multiple</span>
                  <span className="font-mono-num text-sm font-bold text-[#7C5810]">
                    {snapshot.roiProgress.capMultiple}x
                  </span>
                </div>
              </div>
            </SwissCard>

            <SwissCard className="flex flex-col p-6">
              <p className="font-mono-num text-[11px] font-bold tracking-[0.15em] text-[#0E2A68]">
                YOUR TEAM
              </p>

              <div className="mt-5 grid flex-1 grid-cols-2 gap-3">
                <div className="swiss-subtile rounded-xl p-4">
                  <span className="font-mono-num block text-2xl font-extrabold text-[#0E2A68]">
                    {snapshot.teamSummary.directReferrals}
                  </span>
                  <span className="font-mono-num mt-1 block text-[10px] font-bold tracking-[0.12em] text-[#475569]">
                    DIRECT REFERRALS
                  </span>
                </div>
                <div className="swiss-subtile rounded-xl p-4">
                  <span className="font-mono-num block text-2xl font-extrabold text-[#047857]">
                    {snapshot.teamSummary.activeDirects}
                  </span>
                  <span className="font-mono-num mt-1 block text-[10px] font-bold tracking-[0.12em] text-[#475569]">
                    ACTIVE DIRECTS
                  </span>
                </div>
                <div className="swiss-subtile rounded-xl p-4">
                  <span className="font-mono-num block text-2xl font-extrabold text-[#0E2A68]">
                    {snapshot.teamSummary.activeTeam}
                  </span>
                  <span className="font-mono-num mt-1 block text-[10px] font-bold tracking-[0.12em] text-[#475569]">
                    ACTIVE TEAM
                  </span>
                </div>
                <div className="swiss-subtile rounded-xl p-4">
                  <span className="font-mono-num block text-2xl font-extrabold text-[#7C5810]">
                    {formatUsd(snapshot.teamSummary.teamBusinessUsd)}
                  </span>
                  <span className="font-mono-num mt-1 block text-[10px] font-bold tracking-[0.12em] text-[#475569]">
                    TEAM BUSINESS
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleNavClick('Team')}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-bold text-[#2563EB] underline decoration-[#2563EB]/40 underline-offset-4 transition hover:text-[#1D4ED8]"
              >
                <span>View team and referral link</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </SwissCard>
          </section>

          {/* 17. RoyaltyIncomeCard & 18. RewardsLadderCard */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <SwissCard className="flex flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[11px] font-bold tracking-[0.15em] text-[#7C5810]">
                  ROYALTY INCOME
                </p>
                <SwissGoldHex size={34} variant="navy-inlaid">
                  <Crown className="h-3.5 w-3.5" />
                </SwissGoldHex>
              </div>

              <p className="mt-3 text-sm text-[#475569]">{snapshot.royalty.statusMessage}</p>

              <div className="swiss-subtile mt-5 rounded-xl p-4">
                <p className="font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#7C5810]">
                  {snapshot.royalty.nextLevelLabel}
                </p>

                <div className="mt-4 space-y-4">
                  <SwissGoldProgressBar
                    label="Activation business"
                    currentText={formatUsd(snapshot.royalty.activationBusinessCurrent)}
                    targetText={formatUsd(snapshot.royalty.activationBusinessTarget)}
                    remainingText={
                      derived.royaltyBizRem > 0
                        ? `${formatUsd(derived.royaltyBizRem)} more needed to unlock commission tier`
                        : 'Requirement met'
                    }
                    percent={
                      (snapshot.royalty.activationBusinessCurrent /
                        snapshot.royalty.activationBusinessTarget) *
                      100
                    }
                  />
                  <SwissGoldProgressBar
                    label="Direct referrals"
                    currentText={String(snapshot.royalty.directReferralsCurrent)}
                    targetText={String(snapshot.royalty.directReferralsTarget)}
                    remainingText={
                      derived.royaltyDirRem > 0
                        ? `${derived.royaltyDirRem} direct referral needed`
                        : 'Requirement met'
                    }
                    percent={
                      (snapshot.royalty.directReferralsCurrent /
                        snapshot.royalty.directReferralsTarget) *
                      100
                    }
                  />
                  <SwissGoldProgressBar
                    label="Active IDs"
                    currentText={String(snapshot.royalty.activeIdsCurrent)}
                    targetText={String(snapshot.royalty.activeIdsTarget)}
                    remainingText={
                      derived.royaltyIdsRem > 0
                        ? `${derived.royaltyIdsRem} more active IDs needed`
                        : 'Requirement met'
                    }
                    percent={
                      (snapshot.royalty.activeIdsCurrent /
                        snapshot.royalty.activeIdsTarget) *
                      100
                    }
                  />
                </div>
              </div>

              <div className="mt-auto pt-5">
                <div className="flex items-center gap-2 rounded-xl border border-[#C89B3C]/30 bg-[#FEFCE8] px-3.5 py-2.5 text-xs font-medium text-[#7C5810]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#9E7624]" />
                  <span>
                    Daily royalty settles automatically to your Main Wallet once Level 1 is qualified.
                  </span>
                </div>
              </div>
            </SwissCard>

            <SwissCard className="p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[11px] font-bold tracking-[0.15em] text-[#7C5810]">
                  REWARDS
                </p>
                <SwissGoldHex size={34} variant="solid">
                  <Award className="h-3.5 w-3.5" />
                </SwissGoldHex>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="swiss-subtile rounded-xl px-4 py-3">
                  <span className="font-mono-num block text-xl font-extrabold text-[#047857]">
                    {derived.claimedCount}
                  </span>
                  <span className="font-mono-num mt-0.5 block text-[10px] font-bold tracking-[0.12em] text-[#475569]">
                    CLAIMED
                  </span>
                </div>
                <div className="swiss-subtile rounded-xl px-4 py-3">
                  <span className="font-mono-num block text-xl font-extrabold text-[#7C5810]">
                    {derived.qualifiedCount}
                  </span>
                  <span className="font-mono-num mt-0.5 block text-[10px] font-bold tracking-[0.12em] text-[#475569]">
                    QUALIFIED OF {snapshot.rewards.totalLevels}
                  </span>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-[#0E2A68]/8 rounded-xl border border-[#0E2A68]/10 bg-[#F8FAFC]">
                {snapshot.rewards.levels.map((tier) => (
                  <li
                    key={tier.level}
                    className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          tier.status === 'Claimed'
                            ? 'bg-[#0E9F6E]'
                            : tier.status === 'Qualified'
                              ? 'bg-[#C89B3C]'
                              : 'bg-slate-300'
                        }`}
                      />
                      <span className="font-bold text-[#0E2A68]">Level {tier.level}</span>
                      <span className="font-mono-num font-semibold text-[#0E2A68]">
                        {formatUsd(tier.amountUsd)}{' '}
                        <span className="font-normal text-[#475569]">({tier.frequency})</span>
                      </span>
                    </div>

                    {tier.status === 'Qualified' ? (
                      <SwissGoldButton
                        size="sm"
                        onClick={() => setModalAction('claim-reward')}
                      >
                        Unlock Tier
                      </SwissGoldButton>
                    ) : tier.status === 'Claimed' ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#0E9F6E]/25 bg-[#ECFDF5] px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-[#047857]">
                        <CheckCircle2 className="h-3 w-3" />
                        Claimed
                      </span>
                    ) : (
                      <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#475569]">
                        Not yet
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-3.5">
                <p className="font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#7C5810]">
                  {snapshot.rewards.nextRewardLabel}
                </p>
                <SwissGoldProgressBar
                  label="Activation business"
                  currentText={formatUsd(snapshot.rewards.activationBusinessCurrent)}
                  targetText={formatUsd(snapshot.rewards.activationBusinessTarget)}
                  remainingText={
                    derived.rewardBizRem > 0
                      ? `${formatUsd(derived.rewardBizRem)} remaining to unlock next tier`
                      : 'Requirement met'
                  }
                  percent={
                    (snapshot.rewards.activationBusinessCurrent /
                      snapshot.rewards.activationBusinessTarget) *
                    100
                  }
                />
                <SwissGoldProgressBar
                  label="Direct referrals"
                  currentText={String(snapshot.rewards.directReferralsCurrent)}
                  targetText={String(snapshot.rewards.directReferralsTarget)}
                  remainingText={
                    derived.rewardDirRem > 0
                      ? `${derived.rewardDirRem} direct referral needed`
                      : 'Requirement met'
                  }
                  percent={
                    (snapshot.rewards.directReferralsCurrent /
                      snapshot.rewards.directReferralsTarget) *
                    100
                  }
                />
              </div>
            </SwissCard>
          </section>

          {/* 20. IncomeBreakdownTableCard */}
          <section>
            <SwissCard className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-[#0E2A68]/10 px-6 py-4">
                <p className="font-mono-num text-[11px] font-bold tracking-[0.15em] text-[#0E2A68]">
                  INCOME BREAKDOWN
                </p>
                <span className="font-mono-num text-[11px] font-medium text-[#475569]">
                  {snapshot.incomeBreakdown.length} categories
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse">
                  <thead>
                    <tr className="border-b border-[#0E2A68]/10 bg-[#F8FAFC]">
                      <th className="px-6 py-3 text-left font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                        INCOME TYPE
                      </th>
                      <th className="px-4 py-3 text-left font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                        WALLET
                      </th>
                      <th className="px-4 py-3 text-right font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                        ENTRIES
                      </th>
                      <th className="px-6 py-3 text-right font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#475569]">
                        AMOUNT
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0E2A68]/8 text-sm">
                    {snapshot.incomeBreakdown.map((row) => (
                      <tr key={row.incomeType} className="transition hover:bg-[#F4F7FB]">
                        <td className="px-6 py-3.5 font-semibold text-[#0E2A68]">
                          {row.incomeType}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono-num text-[10px] font-bold ${
                              row.wallet === 'ROI'
                                ? 'border-[#0E9F6E]/25 bg-[#ECFDF5] text-[#047857]'
                                : 'border-[#C89B3C]/35 bg-[#FEFCE8] text-[#7C5810]'
                            }`}
                          >
                            {row.wallet}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono-num font-medium text-[#475569]">
                          {row.entries}
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono-num font-extrabold text-[#0E2A68]">
                          {formatUsd(row.amountUsd)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-[#0E2A68]/10 bg-[#F8FAFC]/60 px-6 py-4">
                <button
                  type="button"
                  onClick={() => handleNavClick('Income')}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[#2563EB] underline decoration-[#2563EB]/40 underline-offset-4 transition hover:text-[#1D4ED8]"
                >
                  <span>View full income ledger</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </SwissCard>
          </section>

          {/* 21. QuickActionsCard */}
          <section>
            <SwissCard className="p-6">
              <p className="font-mono-num text-[11px] font-bold tracking-[0.15em] text-[#0E2A68]">
                QUICK ACTIONS
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setModalAction('activate')}
                  className="swiss-subtile group flex min-h-[72px] cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-white active:translate-y-[1px]"
                >
                  <SwissGoldHex size={36} variant="navy-inlaid">
                    <Layers className="h-3.5 w-3.5" />
                  </SwissGoldHex>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-bold text-[#0E2A68] group-hover:text-[#2563EB]">
                      Activate funds
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-[#475569]">
                      Submit an activation for approval
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setModalAction('withdraw-roi')}
                  className="swiss-subtile group flex min-h-[72px] cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#C89B3C]/60 hover:bg-white active:translate-y-[1px]"
                >
                  <SwissGoldHex size={36} variant="solid">
                    <Wallet className="h-3.5 w-3.5" />
                  </SwissGoldHex>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-bold text-[#0E2A68] group-hover:text-[#7C5810]">
                      Withdraw ROI
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-[#475569]">
                      Request a payout from your ROI wallet
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyInvite}
                  className="swiss-subtile group flex min-h-[72px] cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#0E9F6E]/55 hover:bg-white active:translate-y-[1px]"
                >
                  <SwissGoldHex size={36} variant="navy-inlaid">
                    <Users className="h-3.5 w-3.5" />
                  </SwissGoldHex>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-bold text-[#0E2A68] group-hover:text-[#047857]">
                      Invite someone
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-[#475569]">
                      Copy your referral link
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick('Income')}
                  className="swiss-subtile group flex min-h-[72px] cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-white active:translate-y-[1px]"
                >
                  <SwissGoldHex size={36} variant="navy-inlaid">
                    <Coins className="h-3.5 w-3.5" />
                  </SwissGoldHex>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-bold text-[#0E2A68] group-hover:text-[#2563EB]">
                      Check income
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-[#475569]">
                      Filter your ledger by type and date
                    </span>
                  </span>
                </button>
              </div>
            </SwissCard>
          </section>
        </main>
      </div>

      {/* Action Modal */}
      <SwissActionModal
        action={modalAction}
        availableRoi={snapshot.balances.roiWalletUsd}
        availableMain={snapshot.balances.mainWalletUsd}
        claimableReward={derived.nextClaimable}
        selectedLeader={selectedLeader}
        onClose={() => setModalAction(null)}
        onConfirm={handleModalConfirm}
      />

      {/* Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            role="status"
            className="swiss-hero-vault fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6EE7B7]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
