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
  Landmark,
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
import '../styles/bullion.css';
import {
  MIN_ACTIVATION_USD,
  createActiveSnapshot,
  createInactiveSnapshot,
  formatCountdown,
  formatUsd,
  type DashboardSnapshot,
} from '../data/dashboardMock';
import {
  BrushedGoldSegmentedBar,
  BullionActionModal,
  BullionCard,
  BullionGoldButton,
  CobaltActionButton,
  EmeraldLiveCounter,
  GoldHexBadge,
  MiniSparkline,
  type BullionModalType,
} from './BullionPrimitives';

type NavKey = 'Dashboard' | 'Team' | 'Income' | 'Activations' | 'Payouts' | 'Profile';

const NAV_ITEMS: Array<{ key: NavKey; icon: typeof LayoutGrid }> = [
  { key: 'Dashboard', icon: LayoutGrid },
  { key: 'Team', icon: Users },
  { key: 'Income', icon: Coins },
  { key: 'Activations', icon: Layers },
  { key: 'Payouts', icon: Wallet },
  { key: 'Profile', icon: Shield },
];

interface TopEarner {
  rank: number;
  name: string;
  wallet: string;
  tier: string;
  totalProfitUsd: number;
  lastPayout: string;
  deltaPct: string;
  sparkline: number[];
}

const TOP_EARNERS: TopEarner[] = [
  {
    rank: 1,
    name: 'A. Al-Mansoor',
    wallet: '0x94aF...3cE2',
    tier: 'Sovereign Tier IV',
    totalProfitUsd: 48920.5,
    lastPayout: '+$1,240.00 • 6m ago',
    deltaPct: '+18.4%',
    sparkline: [22, 26, 25, 31, 35, 34, 42, 46, 51],
  },
  {
    rank: 2,
    name: 'R. Khanna',
    wallet: '0x3bC1...88D9',
    tier: 'Private Tier III',
    totalProfitUsd: 31480.0,
    lastPayout: '+$780.00 • 19m ago',
    deltaPct: '+14.2%',
    sparkline: [18, 20, 22, 21, 25, 29, 31, 33, 39],
  },
  {
    rank: 3,
    name: 'M. Lindqvist',
    wallet: '0x7e2A...19B4',
    tier: 'Private Tier III',
    totalProfitUsd: 24110.75,
    lastPayout: '+$510.00 • 41m ago',
    deltaPct: '+11.7%',
    sparkline: [14, 15, 19, 18, 22, 24, 26, 28, 32],
  },
];

export default function DashboardPrototypeV2() {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(() => createActiveSnapshot());
  const [activeNav, setActiveNav] = useState<NavKey>('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [tickKey, setTickKey] = useState(0);
  const [epochSeconds, setEpochSeconds] = useState(4 * 3600 + 27 * 60 + 18);
  const [modalAction, setModalAction] = useState<BullionModalType | null>(null);
  const [selectedLeader, setSelectedLeader] = useState<TopEarner | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Exchange-grade live earnings ticker (matching V1 data behavior)
  useEffect(() => {
    const interval = window.setInterval(() => {
      setEpochSeconds((prev) => (prev <= 0 ? 86400 : prev - 1));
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
          ? 'Preview switched to Active Sovereign Account'
          : 'Preview switched to Inactive ($0.00) state'
      );
      return next;
    });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      showToast('Ledger and balances synchronized');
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

  const handleModalConfirm = (type: BullionModalType, amount: number) => {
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
      showToast(`Activated plan allocation of ${formatUsd(amount)}`);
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
      showToast(`ROI settlement hold placed: ${formatUsd(amount)}`);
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
      showToast(`Main settlement hold placed: ${formatUsd(amount)}`);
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
      showToast(`Claimed Level ${targetLevel} yield (+${formatUsd(amount)})`);
      return;
    }

    if (type === 'copy-strategy' && selectedLeader) {
      showToast(`Strategy mirrored from ${selectedLeader.name} (${selectedLeader.wallet})`);
    }
  };

  const handleNavClick = (key: NavKey) => {
    setActiveNav(key);
    setMobileMenuOpen(false);
    if (key !== 'Dashboard') {
      showToast(`${key} view is outside /prototype-v2 Dashboard scope`);
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col px-4 py-5">
      {/* 1. SidebarBrandHeader — 3D Gold Soft Hexagon */}
      <button
        type="button"
        onClick={() => handleNavClick('Dashboard')}
        className="flex cursor-pointer items-center gap-3 rounded-xl px-1.5 py-1 text-left transition hover:bg-white/[0.03]"
      >
        <GoldHexBadge size={42} variant="inlaid">
          <span className="font-mono-num text-xs font-bold tracking-tight">SL</span>
        </GoldHexBadge>
        <div className="min-w-0">
          <div className="text-sm font-extrabold tracking-[0.14em] text-white">SKY LINE</div>
          <div className="font-mono-num text-[10px] font-medium tracking-[0.14em] text-[#E6C875]/80">
            MEMBER SPACE
          </div>
        </div>
      </button>

      {/* 2. SidebarNavMenu */}
      <div className="mt-7">
        <p className="font-mono-num mb-2.5 px-2.5 text-[10px] font-semibold tracking-[0.16em] text-slate-500">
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
                className={`relative flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'border border-[#D4AF37]/35 bg-gradient-to-r from-[#0D2159] to-[#121D36] text-white shadow-[inset_0_1px_0_rgba(230,200,117,0.22),0_10px_20px_-10px_rgba(0,0,0,0.8)]'
                    : 'border border-transparent text-slate-400 hover:bg-white/[0.03] hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <span className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#E6C875] via-[#D4AF37] to-[#9E7B2C]" />
                )}
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#E6C875]' : 'text-slate-500'
                  }`}
                />
                <span>{key}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex-1" />

      {/* A/B Switcher link for effortless comparison */}
      <a
        href="/prototype-v1"
        className="mb-3 flex items-center justify-between rounded-xl border border-slate-700/60 bg-[#0A1120] px-3 py-2 text-[11px] font-medium text-slate-300 transition hover:border-[#D4AF37]/40 hover:text-[#E6C875]"
      >
        <span>Compare with V1</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>

      {/* 3. PrivacyNoticeCard */}
      <div className="bullion-subtile rounded-xl p-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#E6C875]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          <span>Private by design</span>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
          Your records are only visible to you and authorised staff.
        </p>
      </div>

      {/* 4. MemberFooterProfile — 3D Gold Soft Hexagon Avatar */}
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#E6C875]/18 bg-[#0A1120] p-2.5">
        <GoldHexBadge size={38} variant="solid">
          <span className="font-mono-num text-[11px] font-extrabold">
            {snapshot.member.initials}
          </span>
        </GoldHexBadge>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{snapshot.member.name}</p>
          <p className="font-mono-num truncate text-[10px] tracking-[0.12em] text-[#E6C875]/80">
            {snapshot.member.tierLabel}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bullion-theme bullion-canvas relative min-h-screen w-full text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="bullion-sidebar fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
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
              className="absolute inset-0 bg-[#04070F]/80 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="bullion-sidebar relative z-10 h-full w-64"
            >
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="btn-bullion-outline absolute top-4 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="relative z-10 flex min-h-screen flex-col lg:pl-64">
        {/* 5. TopHeaderBar + 6. SecurityStatusPill + 7. SignOutButton */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#E6C875]/14 bg-[#090E1A]/90 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="btn-bullion-outline flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <nav
              aria-label="Breadcrumb"
              className="font-mono-num flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em]"
            >
              <span className="text-slate-400">MEMBERSHIP</span>
              <span className="text-slate-600">/</span>
              <span className="text-white">DASHBOARD</span>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-full border border-[#E6C875]/28 bg-[#0D1526] px-3 py-1 font-mono-num text-[10px] font-semibold tracking-[0.12em] text-[#E6C875] sm:inline-flex">
              <Shield className="h-3 w-3 text-[#D4AF37]" />
              <span>SECURE MEMBER AREA</span>
            </span>

            <button
              type="button"
              onClick={() => showToast('Sign out intercepted in /prototype-v2 preview')}
              className="btn-bullion-outline inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
            >
              <LogOut className="h-3.5 w-3.5 text-[#E6C875]" />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        {/* Institutional Trust Bar (Gold Shield Authority Anchor + Epoch Clock) */}
        <div className="border-b border-[#E6C875]/12 bg-[#0B1222]/90 px-4 py-2 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-200">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" />
              <span className="font-medium tracking-wide">
                Audited Smart Contract <span className="text-[#D4AF37]">•</span> Instant Settlement{' '}
                <span className="text-[#D4AF37]">•</span> 24/7 Liquidity
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#16C784]">
                <span className="bullion-dot-emerald h-2 w-2 rounded-full bg-[#16C784]" />
                <span>Live Yield Desk</span>
              </span>
              <span className="h-3.5 w-px bg-slate-700" />
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Clock className="h-3.5 w-3.5 text-[#E6C875]" />
                <span>Next Settlement:</span>
                <span className="font-mono-num font-semibold text-[#E6C875]">
                  {formatCountdown(epochSeconds)}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Main Workspace */}
        <main className="mx-auto w-full max-w-[1320px] flex-1 space-y-6 px-4 py-6 pb-16 sm:px-6 lg:px-8">
          {/* 8. PageHeader + 9. AccountStatusPill */}
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-num text-[11px] font-semibold tracking-[0.16em] text-[#E6C875]">
                MEMBER OVERVIEW / {snapshot.dateLabel}
              </p>
              <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-white sm:text-[34px]">
                Good to see you, {snapshot.member.firstName}.
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                Your member records, kept in one clear place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleAccountPreview}
                title="Toggle Active vs Inactive ($0.00) preview state"
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-num text-[11px] font-semibold tracking-[0.1em] transition ${
                  snapshot.member.isActive
                    ? 'border-[#16C784]/45 bg-[#16C784]/12 text-[#16C784] hover:border-[#16C784]/75'
                    : 'border-[#D4AF37]/45 bg-[#D4AF37]/12 text-[#E6C875] hover:border-[#D4AF37]/75'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    snapshot.member.isActive ? 'bg-[#16C784]' : 'bg-[#D4AF37]'
                  }`}
                />
                <span>{snapshot.member.isActive ? 'VAULT ACTIVE' : 'ACCOUNT INACTIVE'}</span>
              </button>

              <button
                type="button"
                onClick={handleRefresh}
                className="btn-bullion-outline inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#E6C875] ${refreshing ? 'animate-spin' : ''}`}
                />
                <span>Refresh</span>
              </button>
            </div>
          </section>

          {/* 10. AccountInactiveBanner (or Private Banking Allocation bar when active) */}
          {!snapshot.member.isActive ? (
            <BullionCard vip className="p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3 sm:items-center">
                  <GoldHexBadge size={40} variant="inlaid">
                    <AlertTriangle className="h-4 w-4 text-[#E6C875]" />
                  </GoldHexBadge>
                  <p className="text-sm text-slate-100">
                    Your account is inactive. Activate{' '}
                    <span className="font-mono-num font-bold text-[#E6C875]">
                      {formatUsd(MIN_ACTIVATION_USD)}
                    </span>{' '}
                    or more to start earning from ROI, level income, royalties and rewards.
                  </p>
                </div>
                <CobaltActionButton onClick={() => setModalAction('activate')} className="shrink-0">
                  Activate now
                  <ArrowRight className="h-4 w-4" />
                </CobaltActionButton>
              </div>
            </BullionCard>
          ) : (
            <BullionCard className="p-4 sm:px-5">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <Landmark className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <p className="text-xs text-slate-200 sm:text-sm">
                    Active Principal Allocation:{' '}
                    <span className="font-mono-num font-bold text-white">
                      {formatUsd(snapshot.roiProgress.principalUsd)}
                    </span>{' '}
                    <span className="text-slate-400">•</span>{' '}
                    <span className="font-mono-num font-semibold text-[#16C784]">
                      +{formatUsd(snapshot.roiProgress.principalUsd * 0.005)}/day accruing
                    </span>
                  </p>
                </div>
                <CobaltActionButton size="sm" onClick={() => setModalAction('activate')}>
                  Activate Plan
                </CobaltActionButton>
              </div>
            </BullionCard>
          )}

          {/* 11. 4-Column KPI Row — TOTAL BALANCE featured in Royal Navy VIP */}
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <BullionCard vip enableTilt className="p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.15em] text-[#E6C875]">
                  TOTAL BALANCE
                </p>
                <GoldHexBadge size={34} variant="solid">
                  <Wallet className="h-3.5 w-3.5" />
                </GoldHexBadge>
              </div>
              <div className="mt-3">
                <EmeraldLiveCounter
                  value={derived.totalBalance}
                  tickKey={snapshot.member.isActive ? tickKey : 0}
                  className="text-3xl font-extrabold tracking-tight text-white"
                />
              </div>
              <p className="mt-2 text-xs text-slate-300">Main and ROI wallets combined</p>
            </BullionCard>

            <BullionCard enableTilt className="p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.15em] text-slate-400">
                  TOTAL EARNED
                </p>
                <GoldHexBadge size={34} variant="inlaid">
                  <TrendingUp className="h-3.5 w-3.5 text-[#16C784]" />
                </GoldHexBadge>
              </div>
              <div className="mt-3">
                <EmeraldLiveCounter
                  value={snapshot.balances.totalEarnedUsd}
                  tickKey={snapshot.member.isActive ? tickKey : 0}
                  className="text-3xl font-extrabold tracking-tight text-[#16C784]"
                />
              </div>
              <p className="mt-2 text-xs text-slate-400">All income and rewards to date</p>
            </BullionCard>

            <BullionCard enableTilt className="p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.15em] text-slate-400">
                  ROI EARNED
                </p>
                <GoldHexBadge size={34} variant="inlaid">
                  <Coins className="h-3.5 w-3.5 text-[#E6C875]" />
                </GoldHexBadge>
              </div>
              <div className="mt-3">
                <EmeraldLiveCounter
                  value={snapshot.roiProgress.earnedUsd}
                  tickKey={snapshot.member.isActive ? tickKey : 0}
                  className="text-3xl font-extrabold tracking-tight text-white"
                />
              </div>
              <p className="font-mono-num mt-2 text-xs text-[#E6C875]">
                {derived.percentOfCap.toFixed(1)}% of cap reached
              </p>
            </BullionCard>

            <BullionCard enableTilt className="p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.15em] text-slate-400">
                  DIRECT REFERRALS
                </p>
                <GoldHexBadge size={34} variant="inlaid">
                  <Users className="h-3.5 w-3.5 text-[#E6C875]" />
                </GoldHexBadge>
              </div>
              <div className="mt-3">
                <span className="font-mono-num text-3xl font-extrabold tracking-tight text-white">
                  {snapshot.teamSummary.directReferrals}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-400">People you invited</p>
            </BullionCard>
          </section>

          {/* 12. MembershipAndInvitationCard */}
          <section>
            <BullionCard className="p-5 sm:p-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3.5">
                  <GoldHexBadge size={50} variant="solid">
                    <span className="font-mono-num text-sm font-extrabold">
                      {snapshot.member.initials}
                    </span>
                  </GoldHexBadge>
                  <div>
                    <p className="font-mono-num text-[10px] font-semibold tracking-[0.15em] text-[#E6C875]">
                      YOUR MEMBERSHIP
                    </p>
                    <p className="text-lg font-bold tracking-tight text-white">
                      {snapshot.member.name}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-8">
                  <div>
                    <p className="font-mono-num text-[10px] font-semibold tracking-[0.14em] text-slate-400">
                      WALLET
                    </p>
                    <p className="font-mono-num mt-0.5 text-sm font-semibold text-white">
                      {snapshot.member.walletShort}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-num text-[10px] font-semibold tracking-[0.14em] text-slate-400">
                      DIRECT SPONSOR
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {snapshot.member.directSponsorName}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-num text-[10px] font-semibold tracking-[0.14em] text-slate-400">
                      YOUR SPONSOR CODE
                    </p>
                    <p className="font-mono-num mt-0.5 text-sm font-bold text-[#E6C875]">
                      {snapshot.member.sponsorCode}
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-5 h-px bg-gradient-to-r from-transparent via-[#E6C875]/25 to-transparent" />

              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <span className="font-mono-num shrink-0 text-[10px] font-semibold tracking-[0.15em] text-slate-300">
                  INVITATION LINK
                </span>
                <div className="flex min-w-0 flex-1 items-center overflow-hidden rounded-xl border border-[#E6C875]/20 bg-[#080E1B]">
                  <input
                    type="text"
                    readOnly
                    value={snapshot.member.invitationLink}
                    aria-label="Invitation link"
                    className="font-mono-num min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-xs text-slate-100 outline-none sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={handleCopyInvite}
                    className="btn-bullion-cobalt inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-0 px-4 py-2.5 text-xs font-semibold"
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
            </BullionCard>
          </section>

          {/* 13. Dual Wallets Row */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <BullionCard enableTilt className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-num text-[11px] font-semibold tracking-[0.15em] text-[#16C784]">
                    ROI WALLET
                  </p>
                  <div className="mt-2">
                    <EmeraldLiveCounter
                      value={snapshot.balances.roiWalletUsd}
                      tickKey={snapshot.member.isActive ? tickKey : 0}
                      className="text-3xl font-extrabold tracking-tight text-white"
                    />
                  </div>
                </div>
                <GoldHexBadge size={44} variant="inlaid">
                  <TrendingUp className="h-4 w-4 text-[#16C784]" />
                </GoldHexBadge>
              </div>
              <p className="mt-3 text-sm text-slate-300">
                Withdrawable own-ROI balance, separate from the main wallet.
              </p>
              <div className="mt-5">
                <BullionGoldButton onClick={() => setModalAction('withdraw-roi')}>
                  Withdraw ROI
                  <ArrowRight className="h-4 w-4" />
                </BullionGoldButton>
              </div>
            </BullionCard>

            <BullionCard enableTilt className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-num text-[11px] font-semibold tracking-[0.15em] text-[#E6C875]">
                    MAIN WALLET
                  </p>
                  <div className="mt-2">
                    <span className="font-mono-num text-3xl font-extrabold tracking-tight text-white">
                      {formatUsd(snapshot.balances.mainWalletUsd)}
                    </span>
                  </div>
                </div>
                <GoldHexBadge size={44} variant="solid">
                  <Wallet className="h-4 w-4" />
                </GoldHexBadge>
              </div>
              <p className="mt-3 text-sm text-slate-300">
                Level income, ROI overrides, royalty, rewards and adjustments.
              </p>
              <div className="mt-5">
                <BullionGoldButton onClick={() => setModalAction('withdraw-main')}>
                  Withdraw Main
                  <ArrowRight className="h-4 w-4" />
                </BullionGoldButton>
              </div>
            </BullionCard>
          </section>

          {/* 14. TotalsSummaryStrip */}
          <section className="bullion-subtile flex flex-col gap-3 rounded-2xl px-5 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-300">Total earned</span>
              <span className="font-mono-num text-sm font-bold text-[#16C784]">
                {formatUsd(snapshot.balances.totalEarnedUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px bg-[#E6C875]/20 sm:block" />
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-300">Withdrawn</span>
              <span className="font-mono-num text-sm font-bold text-white">
                {formatUsd(snapshot.balances.withdrawnUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px bg-[#E6C875]/20 sm:block" />
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-300">Pending withdrawals</span>
              <span className="font-mono-num text-sm font-bold text-[#E6C875]">
                {formatUsd(snapshot.balances.pendingWithdrawalsUsd)}
              </span>
            </div>
          </section>

          {/* 15. RoiProgressCard & 16. YourTeamCard */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <BullionCard className="p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[11px] font-semibold tracking-[0.15em] text-[#E6C875]">
                  ROI PROGRESS
                </p>
                <span className="rounded-full border border-[#16C784]/35 bg-[#16C784]/10 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#16C784]">
                  {derived.percentOfCap.toFixed(1)}% of cap reached
                </span>
              </div>

              <div className="mt-5">
                <BrushedGoldSegmentedBar
                  label="Yield Cap Allocation"
                  currentText={formatUsd(snapshot.roiProgress.earnedUsd)}
                  targetText={formatUsd(derived.capUsd)}
                  remainingText={`${formatUsd(derived.remainingCap)} remaining before 2x cap completes`}
                  percent={derived.percentOfCap}
                  segments={20}
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="bullion-subtile rounded-xl px-3.5 py-2.5">
                  <span className="text-slate-400">Earned</span>
                  <span className="font-mono-num mt-0.5 block text-sm font-bold text-[#16C784]">
                    {formatUsd(snapshot.roiProgress.earnedUsd)}
                  </span>
                </div>
                <div className="bullion-subtile rounded-xl px-3.5 py-2.5">
                  <span className="text-slate-400">Remaining</span>
                  <span className="font-mono-num mt-0.5 block text-sm font-bold text-white">
                    {formatUsd(derived.remainingCap)}
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="bullion-subtile flex items-center justify-between rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-slate-400">Principal</span>
                  <span className="font-mono-num text-sm font-bold text-white">
                    {formatUsd(snapshot.roiProgress.principalUsd)}
                  </span>
                </div>
                <div className="bullion-subtile flex items-center justify-between rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-slate-400">Daily rate</span>
                  <span className="font-mono-num text-sm font-bold text-[#16C784]">
                    {snapshot.roiProgress.dailyRatePercent}%/day
                  </span>
                </div>
                <div className="bullion-subtile flex items-center justify-between rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-slate-400">Cap multiple</span>
                  <span className="font-mono-num text-sm font-bold text-[#E6C875]">
                    {snapshot.roiProgress.capMultiple}x
                  </span>
                </div>
              </div>
            </BullionCard>

            <BullionCard className="flex flex-col p-6">
              <p className="font-mono-num text-[11px] font-semibold tracking-[0.15em] text-[#E6C875]">
                YOUR TEAM
              </p>

              <div className="mt-5 grid flex-1 grid-cols-2 gap-3">
                <div className="bullion-subtile rounded-xl p-4">
                  <span className="font-mono-num block text-2xl font-extrabold text-white">
                    {snapshot.teamSummary.directReferrals}
                  </span>
                  <span className="font-mono-num mt-1 block text-[10px] font-semibold tracking-[0.14em] text-slate-400">
                    DIRECT REFERRALS
                  </span>
                </div>
                <div className="bullion-subtile rounded-xl p-4">
                  <span className="font-mono-num block text-2xl font-extrabold text-[#16C784]">
                    {snapshot.teamSummary.activeDirects}
                  </span>
                  <span className="font-mono-num mt-1 block text-[10px] font-semibold tracking-[0.14em] text-slate-400">
                    ACTIVE DIRECTS
                  </span>
                </div>
                <div className="bullion-subtile rounded-xl p-4">
                  <span className="font-mono-num block text-2xl font-extrabold text-white">
                    {snapshot.teamSummary.activeTeam}
                  </span>
                  <span className="font-mono-num mt-1 block text-[10px] font-semibold tracking-[0.14em] text-slate-400">
                    ACTIVE TEAM
                  </span>
                </div>
                <div className="bullion-subtile rounded-xl p-4">
                  <span className="font-mono-num block text-2xl font-extrabold text-[#E6C875]">
                    {formatUsd(snapshot.teamSummary.teamBusinessUsd)}
                  </span>
                  <span className="font-mono-num mt-1 block text-[10px] font-semibold tracking-[0.14em] text-slate-400">
                    TEAM BUSINESS
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleNavClick('Team')}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-semibold text-[#E6C875] underline decoration-[#D4AF37]/50 underline-offset-4 transition hover:text-white"
              >
                <span>View team and referral link</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </BullionCard>
          </section>

          {/* Featured Top-Earner Social Proof Card (Royal Navy VIP #0D2159) */}
          <section>
            <BullionCard vip className="p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <GoldHexBadge size={36} variant="solid">
                    <Crown className="h-4 w-4" />
                  </GoldHexBadge>
                  <div>
                    <p className="font-mono-num text-[10px] font-semibold tracking-[0.16em] text-[#E6C875]">
                      TOP EARNER DESK • VERIFIED SETTLEMENTS
                    </p>
                    <h2 className="text-base font-bold tracking-tight text-white">
                      Institutional Performance Leaders
                    </h2>
                  </div>
                </div>
                <span className="font-mono-num text-[11px] text-slate-300">
                  Updated live • 30-day realized yield
                </span>
              </div>

              <div className="mt-5 divide-y divide-[#E6C875]/15">
                {TOP_EARNERS.map((leader) => (
                  <div
                    key={leader.rank}
                    className="flex flex-col gap-4 py-4 first:pt-1 last:pb-0 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <GoldHexBadge
                        size={42}
                        variant={leader.rank === 1 ? 'solid' : 'inlaid'}
                      >
                        <span className="font-mono-num text-xs font-extrabold">
                          #{leader.rank}
                        </span>
                      </GoldHexBadge>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-white">{leader.name}</span>
                          <span className="font-mono-num text-xs text-slate-300">
                            {leader.wallet}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#E6C875]/90">
                          {leader.tier} <span className="text-slate-400">• {leader.lastPayout}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end">
                      <MiniSparkline points={leader.sparkline} />

                      <div className="text-left md:text-right">
                        <p className="font-mono-num text-base font-extrabold text-[#16C784]">
                          {formatUsd(leader.totalProfitUsd)}
                        </p>
                        <p className="font-mono-num text-[11px] font-semibold text-slate-300">
                          {leader.deltaPct} ROI
                        </p>
                      </div>

                      <CobaltActionButton
                        size="sm"
                        onClick={() => {
                          setSelectedLeader(leader);
                          setModalAction('copy-strategy');
                        }}
                        className="rounded-full"
                      >
                        Copy Strategy
                      </CobaltActionButton>
                    </div>
                  </div>
                ))}
              </div>
            </BullionCard>
          </section>

          {/* 17. RoyaltyIncomeCard & 18. RewardsLadderCard */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <BullionCard className="flex flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[11px] font-semibold tracking-[0.15em] text-[#E6C875]">
                  ROYALTY INCOME
                </p>
                <GoldHexBadge size={34} variant="inlaid">
                  <Crown className="h-3.5 w-3.5 text-[#E6C875]" />
                </GoldHexBadge>
              </div>

              <p className="mt-3 text-sm text-slate-200">{snapshot.royalty.statusMessage}</p>

              <div className="bullion-subtile mt-5 rounded-xl p-4">
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.14em] text-[#E6C875]">
                  {snapshot.royalty.nextLevelLabel}
                </p>

                <div className="mt-4 space-y-4">
                  <BrushedGoldSegmentedBar
                    label="Activation business"
                    currentText={formatUsd(snapshot.royalty.activationBusinessCurrent)}
                    targetText={formatUsd(snapshot.royalty.activationBusinessTarget)}
                    remainingText={
                      derived.royaltyBizRem > 0
                        ? `${formatUsd(derived.royaltyBizRem)} more volume needed to unlock Level 1`
                        : 'Requirement met'
                    }
                    percent={
                      (snapshot.royalty.activationBusinessCurrent /
                        snapshot.royalty.activationBusinessTarget) *
                      100
                    }
                  />
                  <BrushedGoldSegmentedBar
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
                  <BrushedGoldSegmentedBar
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
                <div className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/8 px-3.5 py-2.5 text-xs text-slate-200">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>
                    Completing all three brackets unlocks daily royalty settlements to your Main Wallet.
                  </span>
                </div>
              </div>
            </BullionCard>

            <BullionCard className="p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-num text-[11px] font-semibold tracking-[0.15em] text-[#E6C875]">
                  REWARDS
                </p>
                <GoldHexBadge size={34} variant="solid">
                  <Award className="h-3.5 w-3.5" />
                </GoldHexBadge>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="bullion-subtile rounded-xl px-4 py-3">
                  <span className="font-mono-num block text-xl font-extrabold text-[#16C784]">
                    {derived.claimedCount}
                  </span>
                  <span className="font-mono-num mt-0.5 block text-[10px] font-semibold tracking-[0.14em] text-slate-400">
                    CLAIMED
                  </span>
                </div>
                <div className="bullion-subtile rounded-xl px-4 py-3">
                  <span className="font-mono-num block text-xl font-extrabold text-[#E6C875]">
                    {derived.qualifiedCount}
                  </span>
                  <span className="font-mono-num mt-0.5 block text-[10px] font-semibold tracking-[0.14em] text-slate-400">
                    QUALIFIED OF {snapshot.rewards.totalLevels}
                  </span>
                </div>
              </div>

              {/* All 10 exact reward tiers */}
              <ul className="mt-4 divide-y divide-slate-800/85 rounded-xl border border-[#E6C875]/14 bg-[#080E1B]/85">
                {snapshot.rewards.levels.map((tier) => (
                  <li
                    key={tier.level}
                    className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          tier.status === 'Claimed'
                            ? 'bg-[#16C784]'
                            : tier.status === 'Qualified'
                              ? 'bg-[#D4AF37]'
                              : 'bg-slate-600'
                        }`}
                      />
                      <span className="font-semibold text-white">Level {tier.level}</span>
                      <span className="font-mono-num text-slate-200">
                        {formatUsd(tier.amountUsd)}{' '}
                        <span className="text-slate-400">({tier.frequency})</span>
                      </span>
                    </div>

                    {tier.status === 'Qualified' ? (
                      <BullionGoldButton
                        size="sm"
                        onClick={() => setModalAction('claim-reward')}
                      >
                        Claim Yield
                      </BullionGoldButton>
                    ) : tier.status === 'Claimed' ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#16C784]/40 bg-[#16C784]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#16C784]">
                        <CheckCircle2 className="h-3 w-3" />
                        Claimed
                      </span>
                    ) : (
                      <span className="rounded-full border border-slate-700 bg-slate-800/70 px-2.5 py-0.5 font-mono-num text-[10px] font-medium text-slate-300">
                        Not yet
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-3.5">
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.14em] text-[#E6C875]">
                  {snapshot.rewards.nextRewardLabel}
                </p>
                <BrushedGoldSegmentedBar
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
                <BrushedGoldSegmentedBar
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
            </BullionCard>
          </section>

          {/* 20. IncomeBreakdownTableCard */}
          <section>
            <BullionCard className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-[#E6C875]/14 px-6 py-4">
                <p className="font-mono-num text-[11px] font-semibold tracking-[0.15em] text-[#E6C875]">
                  INCOME BREAKDOWN
                </p>
                <span className="font-mono-num text-[11px] text-slate-300">
                  {snapshot.incomeBreakdown.length} categories
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse">
                  <thead>
                    <tr className="border-b border-[#E6C875]/12 bg-[#090E1A]/65">
                      <th className="px-6 py-3 text-left font-mono-num text-[10px] font-semibold tracking-[0.14em] text-slate-300">
                        INCOME TYPE
                      </th>
                      <th className="px-4 py-3 text-left font-mono-num text-[10px] font-semibold tracking-[0.14em] text-slate-300">
                        WALLET
                      </th>
                      <th className="px-4 py-3 text-right font-mono-num text-[10px] font-semibold tracking-[0.14em] text-slate-300">
                        ENTRIES
                      </th>
                      <th className="px-6 py-3 text-right font-mono-num text-[10px] font-semibold tracking-[0.14em] text-slate-300">
                        AMOUNT
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/75 text-sm">
                    {snapshot.incomeBreakdown.map((row) => (
                      <tr key={row.incomeType} className="transition hover:bg-[#0D2159]/35">
                        <td className="px-6 py-3.5 font-medium text-white">
                          {row.incomeType}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono-num text-[10px] font-semibold ${
                              row.wallet === 'ROI'
                                ? 'border-[#16C784]/40 bg-[#16C784]/12 text-[#16C784]'
                                : 'border-[#E6C875]/30 bg-[#D4AF37]/10 text-[#E6C875]'
                            }`}
                          >
                            {row.wallet}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono-num text-slate-200">
                          {row.entries}
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono-num font-bold text-white">
                          {formatUsd(row.amountUsd)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-[#E6C875]/14 px-6 py-4">
                <button
                  type="button"
                  onClick={() => handleNavClick('Income')}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#E6C875] underline decoration-[#D4AF37]/50 underline-offset-4 transition hover:text-white"
                >
                  <span>View full income ledger</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </BullionCard>
          </section>

          {/* 21. QuickActionsCard */}
          <section>
            <BullionCard className="p-6">
              <p className="font-mono-num text-[11px] font-semibold tracking-[0.15em] text-[#E6C875]">
                QUICK ACTIONS
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setModalAction('activate')}
                  className="bullion-subtile group flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#2563EB]/70 active:translate-y-[1px]"
                >
                  <GoldHexBadge size={36} variant="inlaid">
                    <Layers className="h-3.5 w-3.5 text-[#E6C875]" />
                  </GoldHexBadge>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-bold text-white group-hover:text-[#E6C875]">
                      Activate funds
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-slate-300">
                      Submit an activation for approval
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setModalAction('withdraw-roi')}
                  className="bullion-subtile group flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#D4AF37]/60 active:translate-y-[1px]"
                >
                  <GoldHexBadge size={36} variant="solid">
                    <Wallet className="h-3.5 w-3.5" />
                  </GoldHexBadge>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-bold text-white group-hover:text-[#E6C875]">
                      Withdraw ROI
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-slate-300">
                      Request a payout from your ROI wallet
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyInvite}
                  className="bullion-subtile group flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#16C784]/60 active:translate-y-[1px]"
                >
                  <GoldHexBadge size={36} variant="inlaid">
                    <Users className="h-3.5 w-3.5 text-[#16C784]" />
                  </GoldHexBadge>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-bold text-white group-hover:text-[#16C784]">
                      Invite someone
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-slate-300">
                      Copy your referral link
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick('Income')}
                  className="bullion-subtile group flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#D4AF37]/60 active:translate-y-[1px]"
                >
                  <GoldHexBadge size={36} variant="inlaid">
                    <Coins className="h-3.5 w-3.5 text-[#E6C875]" />
                  </GoldHexBadge>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-bold text-white group-hover:text-[#E6C875]">
                      Check income
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-slate-300">
                      Filter your ledger by type and date
                    </span>
                  </span>
                </button>
              </div>
            </BullionCard>
          </section>
        </main>
      </div>

      {/* Action Modal */}
      <BullionActionModal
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
            className="bullion-card-vip fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16C784]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
