import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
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
  Flame,
  Layers,
  LayoutGrid,
  LogOut,
  Menu,
  Plus,
  RefreshCw,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import {
  MIN_ACTIVATION_USD,
  createActiveSnapshot,
  createInactiveSnapshot,
  formatCountdown,
  formatUsd,
  type DashboardSnapshot,
} from '../data/dashboardMock';
import {
  DarkGlassButton,
  EnergyCapBar,
  GoldParticleBurst,
  GoldVaultButton,
  LiveCounter,
  MiniSparklineV1,
  MiniVipRing,
  OdometerNumber,
  OrbitalProgressRing,
  SegmentedEnergyBar,
  TiltCard,
  VaultActionModal,
  VaultMedallion,
  type ModalActionType,
} from './VaultPrimitives';
import { DashboardOfferStrip } from '../features/offers/components/DashboardOfferStrip';
import type { OffersTabKey } from '../features/offers/types';

type NavKey = 'Dashboard' | 'Offers' | 'Team' | 'Income' | 'Activations' | 'Payouts' | 'Profile';

const NAV_ITEMS: Array<{
  key: NavKey;
  label?: string;
  icon: typeof LayoutGrid;
  badgeDot?: boolean;
}> = [
  { key: 'Dashboard', icon: LayoutGrid },
  { key: 'Offers', label: 'Reels & Offers', icon: Flame, badgeDot: true },
  { key: 'Team', icon: Users },
  { key: 'Income', icon: Coins },
  { key: 'Activations', icon: Layers },
  { key: 'Payouts', icon: Wallet },
  { key: 'Profile', icon: Shield },
];

const SINGLE_LINE_FEED = [
  { id: 'f1', text: '0x7a...9f just claimed', amount: '$184.20 ROI', ago: '8s ago', tone: 'emerald' as const },
  { id: 'f2', text: '0x94...3e unlocked', amount: 'Tier 4 ($250.00)', ago: '24s ago', tone: 'gold' as const },
  { id: 'f3', text: '0x3b...8d activated', amount: '$2,500.00 Vault', ago: '41s ago', tone: 'cyan' as const },
  { id: 'f4', text: '0xc0...5a withdrew', amount: '$620.00 Main', ago: '1m ago', tone: 'emerald' as const },
  { id: 'f5', text: '0x1d...7c received', amount: '$140.00 Level', ago: '2m ago', tone: 'gold' as const },
];

function createV1ActiveSnapshot(): DashboardSnapshot {
  const base = createActiveSnapshot();
  return {
    ...base,
    balances: {
      ...base.balances,
      roiWalletUsd: 844.41,
      mainWalletUsd: 1685.4,
      totalEarnedUsd: 6113.9,
    },
    roiProgress: {
      ...base.roiProgress,
      principalUsd: 5000.0,
      earnedUsd: 3430.26,
    },
    incomeBreakdown: base.incomeBreakdown.map((row) =>
      row.incomeType === 'Daily ROI' ? { ...row, amountUsd: 3430.26 } : row
    ),
  };
}

interface DashboardPrototypeProps {
  onNavigate?: (key: NavKey) => void;
  onOpenOffers?: (initialTab?: OffersTabKey) => void;
}

export default function DashboardPrototype({
  onNavigate,
  onOpenOffers,
}: DashboardPrototypeProps) {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(() => createV1ActiveSnapshot());
  const [activeNav, setActiveNav] = useState<NavKey>('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [tickKey, setTickKey] = useState(0);
  const [microTick, setMicroTick] = useState(41);
  const [claimableYield, setClaimableYield] = useState(42.5);
  const [burstId, setBurstId] = useState(0);
  const [feedIdx, setFeedIdx] = useState(0);
  const [epochSeconds, setEpochSeconds] = useState(4 * 3600 + 27 * 60 + 18);
  const [modalAction, setModalAction] = useState<ModalActionType | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Subtle single-line activity feed crossfade
  useEffect(() => {
    const id = window.setInterval(() => {
      setFeedIdx((i) => (i + 1) % SINGLE_LINE_FEED.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  // Live Money-in-Motion accrual & epoch countdown
  useEffect(() => {
    const interval = window.setInterval(() => {
      setEpochSeconds((prev) => (prev <= 0 ? 86400 : prev - 1));
      setMicroTick((m) => (m + 17) % 100);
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
      setClaimableYield((c) => (snapshot.member.isActive ? Number((c + 0.01).toFixed(2)) : 0));
      setTickKey((k) => k + 1);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [snapshot.member.isActive]);

  const derived = useMemo(() => {
    const totalBalance = snapshot.balances.roiWalletUsd + snapshot.balances.mainWalletUsd;
    const capUsd = snapshot.roiProgress.principalUsd * snapshot.roiProgress.capMultiple;
    const remainingUsd = Math.max(0, capUsd - snapshot.roiProgress.earnedUsd);
    const percentOfCap = capUsd > 0 ? Math.min(100, (snapshot.roiProgress.earnedUsd / capUsd) * 100) : 0;
    const claimedCount = snapshot.rewards.levels.filter((t) => t.status === 'Claimed').length;
    const qualifiedCount = snapshot.rewards.levels.filter(
      (t) => t.status === 'Qualified' || t.status === 'Claimed'
    ).length;
    const nextClaimable = snapshot.rewards.levels.find((t) => t.status === 'Qualified') ?? null;

    return {
      totalBalance,
      capUsd,
      remainingUsd,
      percentOfCap,
      claimedCount,
      qualifiedCount,
      nextClaimable,
    };
  }, [snapshot]);

  const handleToggleAccountPreview = () => {
    setSnapshot((prev) => {
      const next = prev.member.isActive ? createInactiveSnapshot() : createV1ActiveSnapshot();
      setClaimableYield(next.member.isActive ? 42.5 : 0);
      showToast(
        next.member.isActive
          ? 'Switched preview to Active Vault live terminal'
          : 'Switched preview to Inactive ($0.00) state'
      );
      return next;
    });
  };

  const handleHeroClaimYield = () => {
    if (!snapshot.member.isActive) {
      setModalAction('activate');
      return;
    }
    const amt = claimableYield > 0 ? claimableYield : 12.5;
    setBurstId((id) => id + 1);
    setClaimableYield(0);
    setSnapshot((prev) => ({
      ...prev,
      balances: {
        ...prev.balances,
        mainWalletUsd: Number((prev.balances.mainWalletUsd + amt).toFixed(2)),
        totalEarnedUsd: Number((prev.balances.totalEarnedUsd + amt).toFixed(2)),
      },
      incomeBreakdown: prev.incomeBreakdown.map((row) =>
        row.incomeType === 'Daily ROI'
          ? { ...row, entries: row.entries + 1, amountUsd: Number((row.amountUsd + amt).toFixed(2)) }
          : row
      ),
    }));
    setTickKey((k) => k + 1);
    showToast(`Claimed ${formatUsd(amt)} yield into Total Balance!`);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      showToast('On-chain vault metrics synced');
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

  const handleModalConfirm = (type: ModalActionType, amount: number) => {
    if (type === 'activate') {
      setSnapshot((prev) => {
        const wasInactive = !prev.member.isActive;
        const base = wasInactive ? createV1ActiveSnapshot() : prev;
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
      setBurstId((id) => id + 1);
      showToast(`Deposited ${formatUsd(amount)} into your vault`);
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
      showToast(`ROI withdrawal hold placed: ${formatUsd(amount)}`);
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
      showToast(`Main withdrawal hold placed: ${formatUsd(amount)}`);
      return;
    }

    if (type === 'claim-reward' && derived.nextClaimable) {
      const targetLevel = derived.nextClaimable.level;
      setBurstId((id) => id + 1);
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
    }
  };

  const handleNavClick = (key: NavKey) => {
    setActiveNav(key);
    setMobileMenuOpen(false);
    if (
      (key === 'Offers' ||
        key === 'Team' ||
        key === 'Income' ||
        key === 'Activations' ||
        key === 'Payouts' ||
        key === 'Profile') &&
      onNavigate
    ) {
      onNavigate(key);
      return;
    }
    if (key !== 'Dashboard') {
      showToast(`${key} view is outside /prototype-v1 Dashboard scope`);
    }
  };

  const currentFeed = SINGLE_LINE_FEED[feedIdx];

  const sidebarContent = (
    <div className="flex h-full flex-col px-4 py-5">
      {/* 1. SidebarBrandHeader */}
      <button
        type="button"
        onClick={() => handleNavClick('Dashboard')}
        className="flex cursor-pointer items-center gap-3 rounded-xl px-1.5 py-1 text-left transition hover:bg-white/[0.03]"
      >
        <VaultMedallion size="md">
          <span className="font-mono-num text-xs font-extrabold tracking-tight text-[#F5B942]">
            SL
          </span>
        </VaultMedallion>
        <div className="min-w-0">
          <div className="text-sm font-bold tracking-[0.12em] text-white">SKY LINE</div>
          <div className="font-mono-num text-[10px] font-medium tracking-[0.14em] text-[#F5B942]/80">
            MEMBER SPACE
          </div>
        </div>
      </button>

      {/* 2. SidebarNavMenu */}
      <div className="mt-7">
        <p className="vault-gold-title mb-2.5 px-2.5 text-[10px]">MEMBER SERVICES</p>
        <nav className="space-y-1" aria-label="Member services">
          {NAV_ITEMS.map(({ key, label, icon: Icon, badgeDot }) => {
            const isActive = activeNav === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleNavClick(key)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'border border-[#F5B942]/38 bg-gradient-to-r from-[#F5B942]/18 via-[#0E1E3B]/90 to-[#091326]/90 text-white shadow-[inset_0_1px_0_rgba(255,240,195,0.22),0_8px_20px_-8px_rgba(245,185,66,0.28)]'
                    : badgeDot
                      ? 'border border-[#F5B942]/24 bg-[#F5B942]/[0.05] text-slate-200 hover:border-[#F5B942]/50 hover:bg-[#F5B942]/[0.1] hover:text-white'
                      : 'border border-transparent text-slate-400 hover:border-slate-700/60 hover:bg-white/[0.03] hover:text-slate-100'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive || badgeDot ? 'text-[#F5B942]' : 'text-slate-500'
                  }`}
                />
                <span>{label ?? key}</span>
                {isActive ? (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#F5B942] shadow-[0_0_8px_#F5B942]" />
                ) : badgeDot ? (
                  <span className="dot-pulse-gold ml-auto h-1.5 w-1.5 rounded-full bg-[#F5B942]" />
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex-1" />

      {/* 3. PrivacyNoticeCard */}
      <div className="vault-titanium vault-noise rounded-xl p-3.5">
        <div className="relative z-10 flex items-center gap-2 text-xs font-semibold text-[#F5B942]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          <span>Private by design</span>
        </div>
        <p className="relative z-10 mt-1.5 text-[11px] leading-relaxed text-slate-400">
          Your records are only visible to you and authorised staff.
        </p>
      </div>

      {/* 4. MemberFooterProfile */}
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#F5B942]/22 bg-[#071020]/85 p-2.5">
        <VaultMedallion size="md" className="rounded-full">
          <span className="font-mono-num text-xs font-extrabold">{snapshot.member.initials}</span>
        </VaultMedallion>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{snapshot.member.name}</p>
          <p className="font-mono-num truncate text-[10px] tracking-[0.12em] text-[#F5B942]/80">
            {snapshot.member.tierLabel}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setMobileMenuOpen(false);
          showToast('Sign out intercepted in /prototype-v1 preview');
        }}
        className="mt-2.5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-800/90 bg-[#060D1C]/80 px-3 py-2 text-xs font-medium text-slate-400 transition hover:border-[#F43F5E]/45 hover:bg-[#F43F5E]/10 hover:text-[#FDA4AF]"
      >
        <LogOut className="h-3.5 w-3.5 shrink-0" />
        <span>Sign out</span>
      </button>
    </div>
  );

  return (
    <div className="vault-canvas relative min-h-screen w-full text-slate-100">
      {/* Subtle 3D Horizon Grid */}
      <div className="vault-horizon-grid" aria-hidden="true" />

      {/* Fixed Desktop Sidebar */}
      <aside className="vault-sidebar-surface fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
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
              className="absolute inset-0 bg-[#020611]/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="vault-sidebar-surface relative z-10 h-full w-64 overflow-y-auto"
            >
              <div className="absolute top-4 right-3 z-20">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="btn-vault-darkglass flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-h-screen flex-col lg:pl-64">
        {/* 5. TopHeaderBar + 6. SecurityStatusPill + 7. SignOutButton */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#F5B942]/14 bg-[#040B1A]/85 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="btn-vault-darkglass flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <nav
              aria-label="Breadcrumb"
              className="font-mono-num flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em]"
            >
              <span className="text-slate-500">MEMBERSHIP</span>
              <span className="text-slate-600">/</span>
              <span className="text-[#F5B942]">DASHBOARD</span>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-[#38D4FF]/28 bg-[#071A33]/85 px-3 py-1 text-[11px] font-medium text-[#38D4FF] sm:inline-flex">
              <span className="dot-pulse-cyan h-2 w-2 rounded-full bg-[#38D4FF]" />
              <span className="font-mono-num tracking-[0.04em]">
                Verified On-Chain • Audit Active
              </span>
            </div>

            <div className="hidden items-center gap-1.5 rounded-full border border-[#F5B942]/24 bg-[#081326]/90 px-3 py-1 font-mono-num text-[10px] font-semibold tracking-[0.12em] text-[#F5B942]/90 md:inline-flex">
              <Shield className="h-3 w-3" />
              <span>SECURE MEMBER AREA</span>
            </div>
          </div>
        </header>

        {/* Single-Line Subtle FOMO Live Activity Strip */}
        <div className="border-b border-slate-800/80 bg-[#040914]/82 px-4 py-2 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2 py-0.5 font-mono-num text-[9px] font-bold tracking-[0.1em] text-[#10B981]">
                <Activity className="h-2.5 w-2.5" />
                LIVE
              </span>
              <div className="relative h-5 min-w-0 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentFeed.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    className="truncate text-[11px] leading-5 text-slate-300"
                  >
                    <span className="font-mono-num font-semibold text-white">
                      {currentFeed.text}
                    </span>{' '}
                    <span
                      className={`font-mono-num font-bold ${
                        currentFeed.tone === 'gold'
                          ? 'text-[#F5B942]'
                          : currentFeed.tone === 'emerald'
                            ? 'text-[#10B981]'
                            : 'text-[#38D4FF]'
                      }`}
                    >
                      {currentFeed.amount}
                    </span>{' '}
                    <span className="font-mono-num text-slate-500">• {currentFeed.ago}</span>
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono-num text-[11px] text-slate-300">
              <Clock className="h-3 w-3 text-[#F5B942]" />
              <span className="hidden sm:inline text-slate-400">Next Epoch:</span>
              <span className="font-semibold text-[#F5B942]">
                {formatCountdown(epochSeconds)}
              </span>
            </span>
          </div>
        </div>

        {/* Scrollable Workspace */}
        <main className="mx-auto w-full max-w-[1320px] flex-1 space-y-5 px-4 py-5 pb-16 sm:space-y-6 sm:px-6 sm:py-6 lg:px-8">
          {/* 8. PageHeader */}
          <section className="flex flex-col justify-between gap-3.5 sm:flex-row sm:items-end">
            <div>
              <p className="vault-gold-title text-[10px]">
                MEMBER OVERVIEW / {snapshot.dateLabel}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-[34px]">
                Good to see you, {snapshot.member.firstName}.
              </h1>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                Your member records, kept in one clear place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleAccountPreview}
                title="Toggle Active Vault vs Account Inactive preview state"
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-mono-num text-[10px] font-semibold tracking-[0.1em] transition sm:text-[11px] ${
                  snapshot.member.isActive
                    ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981] hover:border-[#10B981]/75'
                    : 'border-[#F5B942]/40 bg-[#F5B942]/10 text-[#F5B942] hover:border-[#F5B942]/75'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    snapshot.member.isActive ? 'bg-[#10B981]' : 'bg-[#F5B942]'
                  }`}
                />
                <span>{snapshot.member.isActive ? 'VAULT ACTIVE' : 'ACCOUNT INACTIVE'}</span>
              </button>

              <DarkGlassButton size="sm" onClick={handleRefresh}>
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#F5B942] ${refreshing ? 'animate-spin' : ''}`}
                />
                <span>Refresh</span>
              </DarkGlassButton>
            </div>
          </section>

          {/* VIP Rank & Active Streak Strip */}
          <section className="vault-glass vault-shadow-sapphire vault-noise flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5">
            <div className="relative z-10 flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F5B942]/40 bg-[#F5B942]/15 text-[#F5B942] shadow-[0_0_16px_rgba(245,185,66,0.35)]">
                <Flame className="h-4 w-4" />
              </span>
              <div className="text-xs sm:text-sm">
                <span className="font-bold text-white">12-Day Active Streak</span>
                <span className="mx-1.5 text-slate-600">•</span>
                <span className="font-mono-num font-semibold text-[#F5B942]">
                  1.2x Team Boost
                </span>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-3">
              <div className="text-right text-[11px]">
                <p className="font-bold text-white">VIP Tier II</p>
                <p className="font-mono-num text-slate-400">3d to Tier III (1.35x)</p>
              </div>
              <MiniVipRing percent={78} label="78%" />
            </div>
          </section>

          {/* Inactive Warning Banner when Inactive */}
          {!snapshot.member.isActive && (
            <motion.section
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="vault-glass-gold vault-shadow-gold vault-noise flex flex-col justify-between gap-4 rounded-2xl px-5 py-4 sm:flex-row sm:items-center"
            >
              <div className="relative z-10 flex items-start gap-3 sm:items-center">
                <VaultMedallion size="md">
                  <AlertTriangle className="h-4 w-4 text-[#F5B942]" />
                </VaultMedallion>
                <p className="text-sm text-slate-200">
                  Your account is inactive. Activate{' '}
                  <span className="font-mono-num font-semibold text-[#F5B942]">
                    {formatUsd(MIN_ACTIVATION_USD)}
                  </span>{' '}
                  or more to start earning from ROI, level income, royalties and rewards.
                </p>
              </div>
              <GoldVaultButton
                onClick={() => setModalAction('activate')}
                className="relative z-10 shrink-0"
              >
                <Sparkles className="h-4 w-4" />
                Activate now
              </GoldVaultButton>
            </motion.section>
          )}

          {/* =================================================================
              ASYMMETRIC BENTO HIERARCHY
              1) Top Hero 3D Vault Card (TOTAL BALANCE)
              2) Middle 2-Column Bento (TOTAL EARNED & DIRECT REFERRALS)
              3) Dedicated Visual Progress Card (ROI EARNED)
             ================================================================= */}

          {/* 1. Top Hero 3D Vault Card — TOTAL BALANCE */}
          <section className="relative">
            <TiltCard variant="gold" heroSweep className="p-5 sm:p-7">
              <GoldParticleBurst burstId={burstId} />

              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <VaultMedallion size="md">
                      <Wallet className="h-4 w-4 text-[#F5B942]" />
                    </VaultMedallion>
                    <p className="vault-gold-title">TOTAL BALANCE</p>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#10B981]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      Live accrual
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    <OdometerNumber
                      value={derived.totalBalance}
                      microDigits={String(microTick).padStart(2, '0')}
                      tickKey={snapshot.member.isActive ? tickKey : 0}
                      pulseTone="gold"
                      className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                    Main and ROI wallets combined{' '}
                    <span className="mx-1.5 text-slate-600">•</span>
                    <span className="font-mono-num font-semibold text-[#10B981]">
                      +{formatUsd(snapshot.roiProgress.principalUsd * 0.005)}/day
                    </span>
                  </p>
                </div>

                {/* Two Tactile 3D Quick-Action Buttons Directly Inside Hero */}
                <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
                  <GoldVaultButton size="lg" onClick={handleHeroClaimYield}>
                    <Sparkles className="h-4 w-4" />
                    <span>
                      Claim Yield
                      {snapshot.member.isActive && claimableYield > 0
                        ? ` • ${formatUsd(claimableYield)}`
                        : ''}
                    </span>
                  </GoldVaultButton>
                  <DarkGlassButton size="lg" onClick={() => setModalAction('activate')}>
                    <Plus className="h-4 w-4 text-[#F5B942]" />
                    <span>Deposit / Top Up</span>
                  </DarkGlassButton>
                </div>
              </div>
            </TiltCard>
          </section>

          {/* Compact VIP Offer Spotlight Teaser (Sleekly Positioned Below TOTAL BALANCE) */}
          <DashboardOfferStrip
            onOpenOffers={(tab) => {
              if (onOpenOffers) {
                onOpenOffers(tab);
              } else {
                handleNavClick('Offers');
              }
            }}
          />

          {/* 2. Middle 2-Column Bento Grid — Side-by-side on Mobile & Desktop */}
          <section className="grid grid-cols-2 gap-3 sm:gap-5">
            <TiltCard variant="sapphire" className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="vault-gold-title text-[10px] sm:text-[11px]">TOTAL EARNED</p>
                <VaultMedallion size="sm">
                  <TrendingUp className="h-3.5 w-3.5 text-[#F5B942]" />
                </VaultMedallion>
              </div>
              <div className="mt-2.5 sm:mt-3">
                <OdometerNumber
                  value={snapshot.balances.totalEarnedUsd}
                  tickKey={snapshot.member.isActive ? tickKey : 0}
                  pulseTone="emerald"
                  className="text-xl font-bold tracking-tight text-white sm:text-3xl"
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-[#10B981]">
                  +{formatUsd(snapshot.member.isActive ? 42.5 : 0)} today
                </span>
                <div className="hidden sm:block">
                  <MiniSparklineV1
                    points={[18, 22, 21, 29, 34, 33, 41, 48]}
                    color="#10B981"
                  />
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-400 sm:text-xs">
                All income and rewards to date
              </p>
            </TiltCard>

            <TiltCard variant="sapphire" className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="vault-gold-title text-[10px] sm:text-[11px]">DIRECT REFERRALS</p>
                <VaultMedallion size="sm">
                  <Users className="h-3.5 w-3.5 text-[#F5B942]" />
                </VaultMedallion>
              </div>
              <div className="mt-2.5 sm:mt-3">
                <OdometerNumber
                  value={snapshot.teamSummary.directReferrals}
                  decimals={0}
                  prefix=""
                  pulseTone="gold"
                  className="text-xl font-bold tracking-tight text-white sm:text-3xl"
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-[#10B981]">
                  +{snapshot.member.isActive ? 2 : 0} this week
                </span>
                <div className="hidden sm:block">
                  <MiniSparklineV1
                    points={[4, 5, 6, 7, 9, 11, 12, 14]}
                    color="#F5B942"
                  />
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-400 sm:text-xs">
                People you invited
              </p>
            </TiltCard>
          </section>

          {/* 3. Dedicated Visual Progress Card — ROI EARNED */}
          <section>
            <TiltCard variant="sapphire" enableTilt={false} className="p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <VaultMedallion size="md">
                    <Coins className="h-4 w-4 text-[#F5B942]" />
                  </VaultMedallion>
                  <div>
                    <p className="vault-gold-title">ROI EARNED</p>
                    <OdometerNumber
                      value={snapshot.roiProgress.earnedUsd}
                      tickKey={snapshot.member.isActive ? tickKey : 0}
                      pulseTone="cyan"
                      className="mt-0.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                    />
                  </div>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#F5B942]/38 bg-[#F5B942]/12 px-3 py-1 font-mono-num text-xs font-bold text-[#F5B942]">
                  {derived.percentOfCap.toFixed(1)}% of cap reached
                </span>
              </div>

              <div className="mt-5">
                <EnergyCapBar
                  percent={derived.percentOfCap}
                  remainingUsd={derived.remainingUsd}
                  capUsd={derived.capUsd}
                />
              </div>
            </TiltCard>
          </section>

          {/* Membership & Invitation Card */}
          <section>
            <TiltCard enableTilt={false} className="p-5 sm:p-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3.5">
                  <VaultMedallion size="lg" className="rounded-full">
                    <span className="font-mono-num text-sm font-extrabold">
                      {snapshot.member.initials}
                    </span>
                  </VaultMedallion>
                  <div>
                    <p className="vault-gold-title text-[10px]">YOUR MEMBERSHIP</p>
                    <p className="text-lg font-bold text-white">{snapshot.member.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-8">
                  <div>
                    <p className="vault-gold-title text-[10px]">WALLET</p>
                    <p className="font-mono-num mt-0.5 text-sm font-semibold text-slate-100">
                      {snapshot.member.walletShort}
                    </p>
                  </div>
                  <div>
                    <p className="vault-gold-title text-[10px]">DIRECT SPONSOR</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-100">
                      {snapshot.member.directSponsorName}
                    </p>
                  </div>
                  <div>
                    <p className="vault-gold-title text-[10px]">YOUR SPONSOR CODE</p>
                    <p className="font-mono-num mt-0.5 text-sm font-semibold text-white">
                      {snapshot.member.sponsorCode}
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-5 h-px bg-gradient-to-r from-transparent via-[#F5B942]/25 to-transparent" />

              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <span className="vault-gold-title shrink-0 text-[10px]">INVITATION LINK</span>
                <div className="flex min-w-0 flex-1 items-center overflow-hidden rounded-xl border border-slate-700/75 bg-[#050C1B]/90 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]">
                  <input
                    type="text"
                    readOnly
                    value={snapshot.member.invitationLink}
                    aria-label="Invitation link"
                    className="font-mono-num min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-xs text-slate-200 outline-none sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={handleCopyInvite}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-l border-slate-700/75 bg-gradient-to-b from-[#1A2742] to-[#0B1528] px-4 py-2.5 text-xs font-semibold text-white transition hover:text-[#F5B942]"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" />
                        <span className="text-[#10B981]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#F5B942]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </TiltCard>
          </section>

          {/* Dual Wallets Row */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <TiltCard variant="sapphire" className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="vault-gold-title">ROI WALLET</p>
                  <div className="mt-2">
                    <LiveCounter
                      value={snapshot.balances.roiWalletUsd}
                      tickKey={snapshot.member.isActive ? tickKey : 0}
                      pulseTone="emerald"
                      className="text-3xl font-bold tracking-tight text-white"
                    />
                  </div>
                </div>
                <VaultMedallion size="lg">
                  <TrendingUp className="h-5 w-5 text-[#F5B942]" />
                </VaultMedallion>
              </div>
              <p className="mt-3 text-sm text-slate-400">
                Withdrawable own-ROI balance, separate from the main wallet.
              </p>
              <div className="mt-5">
                <GoldVaultButton onClick={() => setModalAction('withdraw-roi')}>
                  Withdraw ROI
                  <ArrowRight className="h-4 w-4" />
                </GoldVaultButton>
              </div>
            </TiltCard>

            <TiltCard variant="sapphire" className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="vault-gold-title">MAIN WALLET</p>
                  <div className="mt-2">
                    <span className="font-mono-num text-3xl font-bold tracking-tight text-white">
                      {formatUsd(snapshot.balances.mainWalletUsd)}
                    </span>
                  </div>
                </div>
                <VaultMedallion size="lg">
                  <Wallet className="h-5 w-5 text-[#F5B942]" />
                </VaultMedallion>
              </div>
              <p className="mt-3 text-sm text-slate-400">
                Level income, ROI overrides, royalty, rewards and adjustments.
              </p>
              <div className="mt-5">
                <GoldVaultButton onClick={() => setModalAction('withdraw-main')}>
                  Withdraw Main
                  <ArrowRight className="h-4 w-4" />
                </GoldVaultButton>
              </div>
            </TiltCard>
          </section>

          {/* Totals Summary Strip */}
          <section className="vault-titanium vault-noise flex flex-col gap-3 rounded-2xl px-5 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="relative z-10 flex items-center gap-2.5">
              <span className="text-xs text-slate-400">Total earned</span>
              <span className="font-mono-num text-sm font-bold text-[#10B981]">
                {formatUsd(snapshot.balances.totalEarnedUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px bg-slate-700/80 sm:block" />
            <div className="relative z-10 flex items-center gap-2.5">
              <span className="text-xs text-slate-400">Withdrawn</span>
              <span className="font-mono-num text-sm font-bold text-white">
                {formatUsd(snapshot.balances.withdrawnUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px bg-slate-700/80 sm:block" />
            <div className="relative z-10 flex items-center gap-2.5">
              <span className="text-xs text-slate-400">Pending withdrawals</span>
              <span className="font-mono-num text-sm font-bold text-[#F5B942]">
                {formatUsd(snapshot.balances.pendingWithdrawalsUsd)}
              </span>
            </div>
          </section>

          {/* ROI PROGRESS & YOUR TEAM */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <TiltCard enableTilt={false} className="p-6">
              <p className="vault-gold-title">ROI PROGRESS</p>

              <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:items-center">
                <OrbitalProgressRing
                  percent={derived.percentOfCap}
                  label="OF CAP REACHED"
                  sublabel={`Cap ${formatUsd(derived.capUsd, 0)}`}
                />

                <div className="w-full flex-1 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Earned</span>
                    <span className="font-mono-num font-bold text-[#10B981]">
                      {formatUsd(snapshot.roiProgress.earnedUsd)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Cap</span>
                    <span className="font-mono-num font-bold text-white">
                      {formatUsd(derived.capUsd)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Remaining</span>
                    <span className="font-mono-num font-bold text-[#38D4FF]">
                      {formatUsd(derived.remainingUsd)}
                    </span>
                  </div>
                  <p className="font-mono-num text-[11px] text-slate-400">
                    {derived.percentOfCap.toFixed(1)}% of cap reached
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="vault-titanium flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-slate-400">Principal</span>
                  <span className="font-mono-num text-sm font-bold text-white">
                    {formatUsd(snapshot.roiProgress.principalUsd)}
                  </span>
                </div>
                <div className="vault-titanium flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-slate-400">Daily rate</span>
                  <span className="font-mono-num text-sm font-bold text-[#10B981]">
                    {snapshot.roiProgress.dailyRatePercent}%/day
                  </span>
                </div>
                <div className="vault-titanium flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-slate-400">Cap multiple</span>
                  <span className="font-mono-num text-sm font-bold text-[#F5B942]">
                    {snapshot.roiProgress.capMultiple}x
                  </span>
                </div>
              </div>
            </TiltCard>

            <TiltCard enableTilt={false} className="flex flex-col p-6">
              <p className="vault-gold-title">YOUR TEAM</p>

              <div className="mt-5 grid flex-1 grid-cols-2 gap-3">
                <div className="vault-titanium min-w-0 rounded-xl p-3 sm:p-4">
                  <span className="font-mono-num block text-lg font-bold text-white sm:text-2xl">
                    {snapshot.teamSummary.directReferrals}
                  </span>
                  <span className="vault-gold-title mt-1 block text-[10px]">
                    DIRECT REFERRALS
                  </span>
                </div>
                <div className="vault-titanium min-w-0 rounded-xl p-3 sm:p-4">
                  <span className="font-mono-num block text-lg font-bold text-[#10B981] sm:text-2xl">
                    {snapshot.teamSummary.activeDirects}
                  </span>
                  <span className="vault-gold-title mt-1 block text-[10px]">
                    ACTIVE DIRECTS
                  </span>
                </div>
                <div className="vault-titanium min-w-0 rounded-xl p-3 sm:p-4">
                  <span className="font-mono-num block text-lg font-bold text-[#38D4FF] sm:text-2xl">
                    {snapshot.teamSummary.activeTeam}
                  </span>
                  <span className="vault-gold-title mt-1 block text-[10px]">
                    ACTIVE TEAM
                  </span>
                </div>
                <div className="vault-titanium min-w-0 rounded-xl p-3 sm:p-4">
                  <span className="font-mono-num block text-base font-bold text-white sm:text-2xl">
                    {formatUsd(snapshot.teamSummary.teamBusinessUsd)}
                  </span>
                  <span className="vault-gold-title mt-1 block text-[10px]">
                    TEAM BUSINESS
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleNavClick('Team')}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-medium text-[#F5B942] underline decoration-[#F5B942]/45 underline-offset-4 transition hover:text-white"
              >
                <span>View team and referral link</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </TiltCard>
          </section>

          {/* ROYALTY INCOME & REWARDS */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <TiltCard variant="gold" enableTilt={false} className="flex flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="vault-gold-title">ROYALTY INCOME</p>
                <VaultMedallion size="sm">
                  <Crown className="h-3.5 w-3.5 text-[#F5B942]" />
                </VaultMedallion>
              </div>

              <p className="mt-3 text-sm text-slate-300">{snapshot.royalty.statusMessage}</p>

              <div className="vault-titanium mt-5 rounded-xl p-4">
                <p className="vault-gold-title text-[10px]">{snapshot.royalty.nextLevelLabel}</p>

                <div className="mt-4 space-y-4">
                  <SegmentedEnergyBar
                    label="Activation business"
                    currentText={formatUsd(snapshot.royalty.activationBusinessCurrent)}
                    targetText={formatUsd(snapshot.royalty.activationBusinessTarget)}
                    percent={
                      (snapshot.royalty.activationBusinessCurrent /
                        snapshot.royalty.activationBusinessTarget) *
                      100
                    }
                    tone="gold"
                  />
                  <SegmentedEnergyBar
                    label="Direct referrals"
                    currentText={String(snapshot.royalty.directReferralsCurrent)}
                    targetText={String(snapshot.royalty.directReferralsTarget)}
                    percent={
                      (snapshot.royalty.directReferralsCurrent /
                        snapshot.royalty.directReferralsTarget) *
                      100
                    }
                    tone="emerald"
                  />
                  <SegmentedEnergyBar
                    label="Active IDs"
                    currentText={String(snapshot.royalty.activeIdsCurrent)}
                    targetText={String(snapshot.royalty.activeIdsTarget)}
                    percent={
                      (snapshot.royalty.activeIdsCurrent /
                        snapshot.royalty.activeIdsTarget) *
                      100
                    }
                    tone="sapphire"
                  />
                </div>
              </div>

              <div className="mt-auto pt-5">
                <div className="flex items-center gap-2 rounded-xl border border-[#F5B942]/20 bg-[#F5B942]/6 px-3.5 py-2.5 text-xs text-slate-300">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#F5B942]" />
                  <span>
                    Qualify Level 1 thresholds to unlock automatic daily royalty credits to your Main Wallet.
                  </span>
                </div>
              </div>
            </TiltCard>

            <TiltCard variant="gold" enableTilt={false} className="p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="vault-gold-title">REWARDS</p>
                <VaultMedallion size="sm">
                  <Award className="h-3.5 w-3.5 text-[#F5B942]" />
                </VaultMedallion>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="vault-titanium rounded-xl px-4 py-3">
                  <span className="font-mono-num block text-xl font-bold text-[#10B981]">
                    {derived.claimedCount}
                  </span>
                  <span className="vault-gold-title mt-0.5 block text-[10px]">CLAIMED</span>
                </div>
                <div className="vault-titanium rounded-xl px-4 py-3">
                  <span className="font-mono-num block text-xl font-bold text-white">
                    {derived.qualifiedCount}
                  </span>
                  <span className="vault-gold-title mt-0.5 block text-[10px]">
                    QUALIFIED OF {snapshot.rewards.totalLevels}
                  </span>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-slate-800/75 rounded-xl border border-slate-700/50 bg-[#060E1F]/75">
                {snapshot.rewards.levels.map((tier) => (
                  <li
                    key={tier.level}
                    className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          tier.status === 'Claimed'
                            ? 'bg-[#10B981]'
                            : tier.status === 'Qualified'
                              ? 'bg-[#F5B942] shadow-[0_0_8px_#F5B942]'
                              : 'bg-slate-600'
                        }`}
                      />
                      <span className="font-semibold text-white">Level {tier.level}</span>
                      <span className="font-mono-num text-slate-300">
                        {formatUsd(tier.amountUsd)}{' '}
                        <span className="text-slate-500">({tier.frequency})</span>
                      </span>
                    </div>

                    {tier.status === 'Qualified' ? (
                      <GoldVaultButton
                        size="sm"
                        onClick={() => setModalAction('claim-reward')}
                      >
                        Claim Rewards
                      </GoldVaultButton>
                    ) : tier.status === 'Claimed' ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#10B981]">
                        <CheckCircle2 className="h-3 w-3" />
                        Claimed
                      </span>
                    ) : (
                      <span className="rounded-full border border-slate-700/70 bg-slate-800/65 px-2.5 py-0.5 font-mono-num text-[10px] font-medium text-slate-400">
                        Not yet
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-3.5">
                <p className="vault-gold-title text-[10px]">{snapshot.rewards.nextRewardLabel}</p>
                <SegmentedEnergyBar
                  label="Activation business"
                  currentText={formatUsd(snapshot.rewards.activationBusinessCurrent)}
                  targetText={formatUsd(snapshot.rewards.activationBusinessTarget)}
                  percent={
                    (snapshot.rewards.activationBusinessCurrent /
                      snapshot.rewards.activationBusinessTarget) *
                    100
                  }
                  tone="gold"
                />
                <SegmentedEnergyBar
                  label="Direct referrals"
                  currentText={String(snapshot.rewards.directReferralsCurrent)}
                  targetText={String(snapshot.rewards.directReferralsTarget)}
                  percent={
                    (snapshot.rewards.directReferralsCurrent /
                      snapshot.rewards.directReferralsTarget) *
                    100
                  }
                  tone="emerald"
                />
              </div>
            </TiltCard>
          </section>

          {/* INCOME BREAKDOWN Table Card */}
          <section>
            <TiltCard enableTilt={false} className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-slate-800/80 px-6 py-4">
                <p className="vault-gold-title">INCOME BREAKDOWN</p>
                <span className="font-mono-num text-[11px] text-slate-400">
                  {snapshot.incomeBreakdown.length} categories
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800/80 bg-[#060E1F]/55">
                      <th className="px-6 py-3 text-left vault-gold-title text-[10px]">
                        INCOME TYPE
                      </th>
                      <th className="px-4 py-3 text-left vault-gold-title text-[10px]">
                        WALLET
                      </th>
                      <th className="px-4 py-3 text-right vault-gold-title text-[10px]">
                        ENTRIES
                      </th>
                      <th className="px-6 py-3 text-right vault-gold-title text-[10px]">
                        AMOUNT
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/65 text-sm">
                    {snapshot.incomeBreakdown.map((row) => (
                      <tr
                        key={row.incomeType}
                        className="transition-colors hover:bg-[#F5B942]/[0.04]"
                      >
                        <td className="px-6 py-3.5 font-medium text-slate-100">
                          {row.incomeType}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono-num text-[10px] font-semibold ${
                              row.wallet === 'ROI'
                                ? 'border-[#38D4FF]/30 bg-[#38D4FF]/10 text-[#38D4FF]'
                                : 'border-[#F5B942]/30 bg-[#F5B942]/10 text-[#F5B942]'
                            }`}
                          >
                            {row.wallet}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono-num text-slate-300">
                          {row.entries}
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono-num font-semibold text-white">
                          {formatUsd(row.amountUsd)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-slate-800/80 px-6 py-4">
                <button
                  type="button"
                  onClick={() => handleNavClick('Income')}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#F5B942] underline decoration-[#F5B942]/45 underline-offset-4 transition hover:text-white"
                >
                  <span>View full income ledger</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </TiltCard>
          </section>

          {/* QUICK ACTIONS */}
          <section>
            <TiltCard enableTilt={false} className="p-6">
              <p className="vault-gold-title">QUICK ACTIONS</p>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setModalAction('activate')}
                  className="vault-titanium group flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#F5B942]/50 active:translate-y-[1px]"
                >
                  <VaultMedallion size="md">
                    <Layers className="h-4 w-4 text-[#F5B942]" />
                  </VaultMedallion>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-semibold text-white group-hover:text-[#F5B942]">
                      Activate funds
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-slate-400">
                      Submit an activation for approval
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setModalAction('withdraw-roi')}
                  className="vault-titanium group flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#F5B942]/50 active:translate-y-[1px]"
                >
                  <VaultMedallion size="md">
                    <Wallet className="h-4 w-4 text-[#F5B942]" />
                  </VaultMedallion>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-semibold text-white group-hover:text-[#F5B942]">
                      Withdraw ROI
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-slate-400">
                      Request a payout from your ROI wallet
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyInvite}
                  className="vault-titanium group flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#F5B942]/50 active:translate-y-[1px]"
                >
                  <VaultMedallion size="md">
                    <Users className="h-4 w-4 text-[#F5B942]" />
                  </VaultMedallion>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-semibold text-white group-hover:text-[#F5B942]">
                      Invite someone
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-slate-400">
                      Copy your referral link
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick('Income')}
                  className="vault-titanium group flex cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:border-[#F5B942]/50 active:translate-y-[1px]"
                >
                  <VaultMedallion size="md">
                    <Coins className="h-4 w-4 text-[#F5B942]" />
                  </VaultMedallion>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-semibold text-white group-hover:text-[#F5B942]">
                      Check income
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-slate-400">
                      Filter your ledger by type and date
                    </span>
                  </span>
                </button>
              </div>
            </TiltCard>
          </section>
        </main>
      </div>

      {/* Action Modal */}
      <VaultActionModal
        action={modalAction}
        availableRoi={snapshot.balances.roiWalletUsd}
        availableMain={snapshot.balances.mainWalletUsd}
        claimableReward={derived.nextClaimable}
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
            className="vault-glass-gold vault-shadow-gold fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
