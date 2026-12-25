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
import '../styles/glass.css';
import {
  MIN_ACTIVATION_USD,
  createActiveSnapshot,
  createInactiveSnapshot,
  formatCountdown,
  formatUsd,
  type DashboardSnapshot,
} from '../data/dashboardMock';
import {
  FrostedPillButton,
  GlassActionModal,
  GlassAmbientStage,
  GlassCard,
  GlassIconPill,
  GlassOdometer,
  GlassProgressBar,
  GlassSparkline,
  LiquidGlassCapMeter,
  MoltenClaimButton,
  type GlassModalType,
} from './GlassPrimitives';

type NavKey = 'Dashboard' | 'Team' | 'Income' | 'Activations' | 'Payouts' | 'Profile';

const NAV_ITEMS: Array<{ key: NavKey; icon: typeof LayoutGrid }> = [
  { key: 'Dashboard', icon: LayoutGrid },
  { key: 'Team', icon: Users },
  { key: 'Income', icon: Coins },
  { key: 'Activations', icon: Layers },
  { key: 'Payouts', icon: Wallet },
  { key: 'Profile', icon: Shield },
];

const GLASS_LIVE_FEED = [
  { id: 'g1', text: '0x7a...9f claimed', amount: '$184.20', ago: '6s ago' },
  { id: 'g2', text: '0x94...3e unlocked', amount: 'Tier 4 ($250.00)', ago: '21s ago' },
  { id: 'g3', text: '0x3b...8d deposited', amount: '$2,500.00', ago: '38s ago' },
  { id: 'g4', text: '0xc0...5a withdrew', amount: '$620.00', ago: '1m ago' },
  { id: 'g5', text: '0x1d...7c earned', amount: '$140.00', ago: '2m ago' },
];

function createV4ActiveSnapshot(): DashboardSnapshot {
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

export default function DashboardPrototypeV4() {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(() => createV4ActiveSnapshot());
  const [activeNav, setActiveNav] = useState<NavKey>('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [tickKey, setTickKey] = useState(0);
  const [microTick, setMicroTick] = useState(41);
  const [claimableYield, setClaimableYield] = useState(42.5);
  const [prismFlashId, setPrismFlashId] = useState(0);
  const [feedIdx, setFeedIdx] = useState(0);
  const [epochSeconds, setEpochSeconds] = useState(4 * 3600 + 27 * 60 + 18);
  const [modalAction, setModalAction] = useState<GlassModalType | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Subtle single-line live payout pulse ticker
  useEffect(() => {
    const id = window.setInterval(() => {
      setFeedIdx((i) => (i + 1) % GLASS_LIVE_FEED.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  // Live micro-accrual ticks + epoch countdown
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
      const next = prev.member.isActive ? createInactiveSnapshot() : createV4ActiveSnapshot();
      setClaimableYield(next.member.isActive ? 42.5 : 0);
      showToast(
        next.member.isActive
          ? 'Switched preview to Active Smoked Glass live state'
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
    setPrismFlashId((id) => id + 1);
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
      showToast('Frosted vault metrics refreshed');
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

  const handleModalConfirm = (type: GlassModalType, amount: number) => {
    if (type === 'activate') {
      setSnapshot((prev) => {
        const wasInactive = !prev.member.isActive;
        const base = wasInactive ? createV4ActiveSnapshot() : prev;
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
      setPrismFlashId((id) => id + 1);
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
      setPrismFlashId((id) => id + 1);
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
    if (key !== 'Dashboard') {
      showToast(`${key} view is outside /prototype-v4 Dashboard scope`);
    }
  };

  const currentFeed = GLASS_LIVE_FEED[feedIdx];

  const sidebarContent = (
    <div className="flex h-full flex-col px-4 py-5">
      {/* 1. SidebarBrandHeader */}
      <button
        type="button"
        onClick={() => handleNavClick('Dashboard')}
        className="flex cursor-pointer items-center gap-3 rounded-2xl px-1.5 py-1 text-left transition hover:bg-white/[0.06]"
      >
        <GlassIconPill size="md">
          <span className="font-mono-num text-xs font-extrabold">SL</span>
        </GlassIconPill>
        <div className="min-w-0">
          <div className="text-sm font-bold tracking-[0.12em] text-white">SKY LINE</div>
          <div className="font-mono-num text-[10px] font-medium tracking-[0.14em] text-[#F5C451]">
            MEMBER SPACE
          </div>
        </div>
      </button>

      {/* 2. SidebarNavMenu */}
      <div className="mt-7">
        <p className="glass-gold-title mb-2.5 px-2.5 text-[10px]">MEMBER SERVICES</p>
        <nav className="space-y-1" aria-label="Member services">
          {NAV_ITEMS.map(({ key, icon: Icon }) => {
            const isActive = activeNav === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleNavClick(key)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'border border-white/25 bg-white/[0.12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_22px_-10px_rgba(0,0,0,0.65)]'
                    : 'border border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#F5C451]' : 'text-slate-400'
                  }`}
                />
                <span>{key}</span>
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#F5C451] shadow-[0_0_8px_#F5C451]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex-1" />

      {/* A/B/C/D Switcher pills */}
      <div className="mb-3 grid grid-cols-3 gap-1.5">
        {(['v1', 'v2', 'v3'] as const).map((ver) => (
          <a
            key={ver}
            href={`/prototype-${ver}`}
            className="btn-glass-frosted flex items-center justify-center rounded-full px-2 py-1.5 font-mono-num text-[10px] font-semibold uppercase"
          >
            {ver}
          </a>
        ))}
      </div>

      {/* 3. PrivacyNoticeCard */}
      <div className="glass-subtile rounded-2xl p-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C451]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          <span>Private by design</span>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
          Your records are only visible to you and authorised staff.
        </p>
      </div>

      {/* 4. MemberFooterProfile */}
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-2.5">
        <GlassIconPill size="md">
          <span className="font-mono-num text-xs font-extrabold">{snapshot.member.initials}</span>
        </GlassIconPill>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{snapshot.member.name}</p>
          <p className="font-mono-num truncate text-[10px] tracking-[0.12em] text-[#F5C451]">
            {snapshot.member.tierLabel}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="glass-theme relative min-h-screen w-full text-white">
      {/* 1. Fixed GPU-accelerated 3D Ambient Stage */}
      <GlassAmbientStage />

      {/* Desktop Sidebar */}
      <aside className="glass-sidebar fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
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
              className="absolute inset-0 bg-[#04020B]/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="glass-sidebar relative z-10 h-full w-64"
            >
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="btn-glass-frosted absolute top-4 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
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
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2.5 border-b border-white/12 bg-[#070510]/65 px-4 py-3 backdrop-blur-2xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="btn-glass-frosted flex h-10 w-10 cursor-pointer items-center justify-center rounded-full lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <nav
              aria-label="Breadcrumb"
              className="font-mono-num flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em]"
            >
              <span className="text-slate-400">MEMBERSHIP</span>
              <span className="text-slate-500">/</span>
              <span className="text-[#F5C451]">DASHBOARD</span>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3 py-1 font-mono-num text-[10px] font-semibold tracking-[0.12em] text-slate-100 backdrop-blur-md sm:inline-flex">
              <Shield className="h-3 w-3 text-[#F5C451]" />
              <span>SECURE MEMBER AREA</span>
            </span>

            <FrostedPillButton
              size="sm"
              onClick={() => showToast('Sign out intercepted in /prototype-v4 preview')}
            >
              <LogOut className="h-3.5 w-3.5 text-[#F5C451]" />
              <span>Sign out</span>
            </FrostedPillButton>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="mx-auto w-full max-w-[1320px] flex-1 space-y-5 px-4 py-5 pb-16 sm:space-y-6 sm:px-6 sm:py-6 lg:px-8">
          {/* 8. PageHeader */}
          <section className="flex flex-col justify-between gap-3.5 sm:flex-row sm:items-end">
            <div>
              <p className="glass-gold-title text-[10px]">
                MEMBER OVERVIEW / {snapshot.dateLabel}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-[36px]">
                Good to see you, {snapshot.member.firstName}.
              </h1>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Your member records, kept in one clear place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleAccountPreview}
                title="Toggle Active Vault vs Account Inactive preview state"
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-mono-num text-[10px] font-semibold tracking-[0.1em] backdrop-blur-md transition sm:text-[11px] ${
                  snapshot.member.isActive
                    ? 'border-[#34D399]/40 bg-[#34D399]/14 text-[#34D399]'
                    : 'border-[#F5C451]/45 bg-[#F5C451]/14 text-[#F5C451]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    snapshot.member.isActive ? 'bg-[#34D399]' : 'bg-[#F5C451]'
                  }`}
                />
                <span>{snapshot.member.isActive ? 'VAULT ACTIVE' : 'ACCOUNT INACTIVE'}</span>
              </button>

              <FrostedPillButton size="sm" onClick={handleRefresh}>
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#F5C451] ${refreshing ? 'animate-spin' : ''}`}
                />
                <span>Refresh</span>
              </FrostedPillButton>
            </div>
          </section>

          {/* VIP Streak & Single-Line Live Pulse Frosted Strip */}
          <section className="glass-card flex flex-col gap-2.5 rounded-full px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-5">
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F97316]/25 text-[#FBBF24]">
                <Flame className="h-3.5 w-3.5" />
              </span>
              <span className="font-semibold text-white">12-Day Streak</span>
              <span className="text-white/30">•</span>
              <span className="font-mono-num font-bold text-[#F5C451]">1.2x Boost</span>
            </div>

            <div className="flex min-w-0 items-center gap-2.5 sm:justify-end">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#34D399]/35 bg-[#34D399]/14 px-2 py-0.5 font-mono-num text-[9px] font-bold tracking-[0.08em] text-[#34D399]">
                <Activity className="h-2.5 w-2.5" />
                LIVE
              </span>
              <div className="relative h-5 min-w-0 flex-1 overflow-hidden sm:w-64 sm:flex-none">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentFeed.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="truncate text-[11px] leading-5 text-slate-200"
                  >
                    <span className="font-mono-num font-semibold text-white">
                      {currentFeed.text}
                    </span>{' '}
                    <span className="font-mono-num font-bold text-[#34D399]">
                      {currentFeed.amount}
                    </span>{' '}
                    <span className="font-mono-num text-slate-400">• {currentFeed.ago}</span>
                  </motion.p>
                </AnimatePresence>
              </div>
              <span className="hidden items-center gap-1 font-mono-num text-[11px] text-[#F5C451] md:inline-flex">
                <Clock className="h-3 w-3" />
                {formatCountdown(epochSeconds)}
              </span>
            </div>
          </section>

          {/* Inactive Warning Banner when Inactive */}
          {!snapshot.member.isActive && (
            <GlassCard hero className="p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3 sm:items-center">
                  <GlassIconPill size="md">
                    <AlertTriangle className="h-4 w-4 text-[#F5C451]" />
                  </GlassIconPill>
                  <p className="text-sm text-slate-100">
                    Your account is inactive. Activate{' '}
                    <span className="font-mono-num font-bold text-[#F5C451]">
                      {formatUsd(MIN_ACTIVATION_USD)}
                    </span>{' '}
                    or more to start earning from ROI, level income, royalties and rewards.
                  </p>
                </div>
                <MoltenClaimButton onClick={() => setModalAction('activate')} className="shrink-0">
                  <Sparkles className="h-4 w-4" />
                  Activate now
                </MoltenClaimButton>
              </div>
            </GlassCard>
          )}

          {/* 1. Hero Frosted Vault (TOTAL BALANCE) */}
          <section>
            <GlassCard hero enableTilt prismFlashId={prismFlashId} className="p-5 sm:p-7">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <GlassIconPill size="md">
                      <Wallet className="h-4 w-4" />
                    </GlassIconPill>
                    <p className="glass-gold-title">TOTAL BALANCE</p>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#34D399]/35 bg-[#34D399]/14 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#34D399]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                      +{formatUsd(snapshot.roiProgress.principalUsd * 0.005)}/day
                    </span>
                  </div>

                  <div className="mt-4">
                    <GlassOdometer
                      value={derived.totalBalance}
                      microDigits={String(microTick).padStart(2, '0')}
                      tickKey={snapshot.member.isActive ? tickKey : 0}
                      className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-200 sm:text-sm">
                    Main and ROI wallets combined
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
                  <MoltenClaimButton size="lg" onClick={handleHeroClaimYield}>
                    <Sparkles className="h-4 w-4" />
                    <span>
                      Claim Yield
                      {snapshot.member.isActive && claimableYield > 0
                        ? ` • ${formatUsd(claimableYield)}`
                        : ''}
                    </span>
                  </MoltenClaimButton>
                  <FrostedPillButton size="lg" onClick={() => setModalAction('activate')}>
                    <Plus className="h-4 w-4 text-[#F5C451]" />
                    <span>Deposit</span>
                  </FrostedPillButton>
                </div>
              </div>
            </GlassCard>
          </section>

          {/* 2. Side-by-Side 2-Column Bento Glass Grid */}
          <section className="grid grid-cols-2 gap-3 sm:gap-5">
            <GlassCard enableTilt className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="glass-gold-title text-[10px] sm:text-[11px]">TOTAL EARNED</p>
                <GlassIconPill size="sm">
                  <TrendingUp className="h-3.5 w-3.5" />
                </GlassIconPill>
              </div>
              <div className="mt-2.5 sm:mt-3">
                <GlassOdometer
                  value={snapshot.balances.totalEarnedUsd}
                  tickKey={snapshot.member.isActive ? tickKey : 0}
                  className="text-xl font-bold tracking-tight text-white sm:text-3xl"
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-[#34D399]/30 bg-[#34D399]/14 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-[#34D399]">
                  +{formatUsd(snapshot.member.isActive ? 42.5 : 0)} today
                </span>
                <div className="hidden sm:block">
                  <GlassSparkline points={[18, 22, 21, 29, 34, 33, 41, 48]} color="#34D399" />
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-300 sm:text-xs">
                All income and rewards to date
              </p>
            </GlassCard>

            <GlassCard enableTilt className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="glass-gold-title text-[10px] sm:text-[11px]">DIRECT REFERRALS</p>
                <GlassIconPill size="sm">
                  <Users className="h-3.5 w-3.5" />
                </GlassIconPill>
              </div>
              <div className="mt-2.5 sm:mt-3">
                <GlassOdometer
                  value={snapshot.teamSummary.directReferrals}
                  decimals={0}
                  prefix=""
                  className="text-xl font-bold tracking-tight text-white sm:text-3xl"
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-[#34D399]/30 bg-[#34D399]/14 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-[#34D399]">
                  +{snapshot.member.isActive ? 2 : 0} this week
                </span>
                <div className="hidden sm:block">
                  <GlassSparkline points={[4, 5, 6, 7, 9, 11, 12, 14]} color="#F5C451" />
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-300 sm:text-xs">People you invited</p>
            </GlassCard>
          </section>

          {/* 3. Glowing Liquid-Glass Cap Meter (ROI EARNED) */}
          <section>
            <GlassCard className="p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <GlassIconPill size="md">
                    <Coins className="h-4 w-4" />
                  </GlassIconPill>
                  <div>
                    <p className="glass-gold-title">ROI EARNED</p>
                    <GlassOdometer
                      value={snapshot.roiProgress.earnedUsd}
                      tickKey={snapshot.member.isActive ? tickKey : 0}
                      className="mt-0.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                    />
                  </div>
                </div>

                <span className="inline-flex w-fit items-center rounded-full border border-[#F5C451]/35 bg-[#F5C451]/14 px-3 py-1 font-mono-num text-xs font-bold text-[#F5C451]">
                  {derived.percentOfCap.toFixed(1)}% of cap reached
                </span>
              </div>

              <div className="mt-5">
                <LiquidGlassCapMeter
                  percent={derived.percentOfCap}
                  remainingUsd={derived.remainingUsd}
                  capUsd={derived.capUsd}
                />
              </div>
            </GlassCard>
          </section>

          {/* Membership & Invitation Card */}
          <section>
            <GlassCard className="p-5 sm:p-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3.5">
                  <GlassIconPill size="lg">
                    <span className="font-mono-num text-sm font-extrabold">
                      {snapshot.member.initials}
                    </span>
                  </GlassIconPill>
                  <div>
                    <p className="glass-gold-title text-[10px]">YOUR MEMBERSHIP</p>
                    <p className="text-lg font-bold text-white">{snapshot.member.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-8">
                  <div>
                    <p className="glass-gold-title text-[10px]">WALLET</p>
                    <p className="font-mono-num mt-0.5 text-sm font-semibold text-white">
                      {snapshot.member.walletShort}
                    </p>
                  </div>
                  <div>
                    <p className="glass-gold-title text-[10px]">DIRECT SPONSOR</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {snapshot.member.directSponsorName}
                    </p>
                  </div>
                  <div>
                    <p className="glass-gold-title text-[10px]">YOUR SPONSOR CODE</p>
                    <p className="font-mono-num mt-0.5 text-sm font-semibold text-[#F5C451]">
                      {snapshot.member.sponsorCode}
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-5 h-px bg-white/12" />

              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <span className="glass-gold-title shrink-0 text-[10px]">INVITATION LINK</span>
                <div className="flex min-w-0 flex-1 items-center overflow-hidden rounded-full border border-white/20 bg-white/[0.06] pl-4 pr-1 py-1">
                  <input
                    type="text"
                    readOnly
                    value={snapshot.member.invitationLink}
                    aria-label="Invitation link"
                    className="font-mono-num min-w-0 flex-1 bg-transparent py-1.5 text-xs text-slate-100 outline-none sm:text-sm"
                  />
                  <FrostedPillButton size="sm" onClick={handleCopyInvite}>
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#34D399]" />
                        <span className="text-[#34D399]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#F5C451]" />
                        <span>Copy</span>
                      </>
                    )}
                  </FrostedPillButton>
                </div>
              </div>
            </GlassCard>
          </section>

          {/* Dual Wallets Row */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <GlassCard enableTilt className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="glass-gold-title">ROI WALLET</p>
                  <div className="mt-2">
                    <span className="font-mono-num text-3xl font-bold tracking-tight text-white">
                      {formatUsd(snapshot.balances.roiWalletUsd)}
                    </span>
                  </div>
                </div>
                <GlassIconPill size="lg">
                  <TrendingUp className="h-5 w-5" />
                </GlassIconPill>
              </div>
              <p className="mt-3 text-sm text-slate-300">
                Withdrawable own-ROI balance, separate from the main wallet.
              </p>
              <div className="mt-5">
                <MoltenClaimButton onClick={() => setModalAction('withdraw-roi')}>
                  Withdraw ROI
                  <ArrowRight className="h-4 w-4" />
                </MoltenClaimButton>
              </div>
            </GlassCard>

            <GlassCard enableTilt className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="glass-gold-title">MAIN WALLET</p>
                  <div className="mt-2">
                    <span className="font-mono-num text-3xl font-bold tracking-tight text-white">
                      {formatUsd(snapshot.balances.mainWalletUsd)}
                    </span>
                  </div>
                </div>
                <GlassIconPill size="lg">
                  <Wallet className="h-5 w-5" />
                </GlassIconPill>
              </div>
              <p className="mt-3 text-sm text-slate-300">
                Level income, ROI overrides, royalty, rewards and adjustments.
              </p>
              <div className="mt-5">
                <MoltenClaimButton onClick={() => setModalAction('withdraw-main')}>
                  Withdraw Main
                  <ArrowRight className="h-4 w-4" />
                </MoltenClaimButton>
              </div>
            </GlassCard>
          </section>

          {/* Totals Summary Strip */}
          <section className="glass-card flex flex-col gap-3 rounded-2xl px-5 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-300">Total earned</span>
              <span className="font-mono-num text-sm font-bold text-[#34D399]">
                {formatUsd(snapshot.balances.totalEarnedUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px bg-white/15 sm:block" />
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-300">Withdrawn</span>
              <span className="font-mono-num text-sm font-bold text-white">
                {formatUsd(snapshot.balances.withdrawnUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px bg-white/15 sm:block" />
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-300">Pending withdrawals</span>
              <span className="font-mono-num text-sm font-bold text-[#F5C451]">
                {formatUsd(snapshot.balances.pendingWithdrawalsUsd)}
              </span>
            </div>
          </section>

          {/* ROI PROGRESS & YOUR TEAM */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <GlassCard className="p-6">
              <p className="glass-gold-title">ROI PROGRESS</p>
              <div className="mt-4 space-y-3">
                <GlassProgressBar
                  label="Cap Allocation"
                  currentText={formatUsd(snapshot.roiProgress.earnedUsd)}
                  targetText={formatUsd(derived.capUsd)}
                  percent={derived.percentOfCap}
                />
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="glass-subtile rounded-2xl p-3">
                    <span className="text-xs text-slate-300">Earned</span>
                    <span className="font-mono-num mt-0.5 block text-sm font-bold text-[#34D399]">
                      {formatUsd(snapshot.roiProgress.earnedUsd)}
                    </span>
                  </div>
                  <div className="glass-subtile rounded-2xl p-3">
                    <span className="text-xs text-slate-300">Remaining</span>
                    <span className="font-mono-num mt-0.5 block text-sm font-bold text-white">
                      {formatUsd(derived.remainingUsd)}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="glass-subtile flex items-center justify-between rounded-2xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                    <span className="text-xs text-slate-300">Principal</span>
                    <span className="font-mono-num text-sm font-bold text-white">
                      {formatUsd(snapshot.roiProgress.principalUsd)}
                    </span>
                  </div>
                  <div className="glass-subtile flex items-center justify-between rounded-2xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                    <span className="text-xs text-slate-300">Daily rate</span>
                    <span className="font-mono-num text-sm font-bold text-[#34D399]">
                      {snapshot.roiProgress.dailyRatePercent}%/day
                    </span>
                  </div>
                  <div className="glass-subtile flex items-center justify-between rounded-2xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                    <span className="text-xs text-slate-300">Cap multiple</span>
                    <span className="font-mono-num text-sm font-bold text-[#F5C451]">
                      {snapshot.roiProgress.capMultiple}x
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="flex flex-col p-6">
              <p className="glass-gold-title">YOUR TEAM</p>

              <div className="mt-5 grid flex-1 grid-cols-2 gap-3">
                <div className="glass-subtile min-w-0 rounded-2xl p-3 sm:p-4">
                  <span className="font-mono-num block text-lg font-bold text-white sm:text-2xl">
                    {snapshot.teamSummary.directReferrals}
                  </span>
                  <span className="glass-gold-title mt-1 block text-[10px]">
                    DIRECT REFERRALS
                  </span>
                </div>
                <div className="glass-subtile min-w-0 rounded-2xl p-3 sm:p-4">
                  <span className="font-mono-num block text-lg font-bold text-[#34D399] sm:text-2xl">
                    {snapshot.teamSummary.activeDirects}
                  </span>
                  <span className="glass-gold-title mt-1 block text-[10px]">
                    ACTIVE DIRECTS
                  </span>
                </div>
                <div className="glass-subtile min-w-0 rounded-2xl p-3 sm:p-4">
                  <span className="font-mono-num block text-lg font-bold text-white sm:text-2xl">
                    {snapshot.teamSummary.activeTeam}
                  </span>
                  <span className="glass-gold-title mt-1 block text-[10px]">
                    ACTIVE TEAM
                  </span>
                </div>
                <div className="glass-subtile min-w-0 rounded-2xl p-3 sm:p-4">
                  <span className="font-mono-num block text-base font-bold text-white sm:text-2xl">
                    {formatUsd(snapshot.teamSummary.teamBusinessUsd)}
                  </span>
                  <span className="glass-gold-title mt-1 block text-[10px]">
                    TEAM BUSINESS
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleNavClick('Team')}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-medium text-[#F5C451] underline decoration-[#F5C451]/45 underline-offset-4 transition hover:text-white"
              >
                <span>View team and referral link</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </GlassCard>
          </section>

          {/* ROYALTY INCOME & REWARDS */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <GlassCard className="flex flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="glass-gold-title">ROYALTY INCOME</p>
                <GlassIconPill size="sm">
                  <Crown className="h-3.5 w-3.5" />
                </GlassIconPill>
              </div>
              <p className="mt-3 text-sm text-slate-200">{snapshot.royalty.statusMessage}</p>
              <div className="glass-subtile mt-5 space-y-4 rounded-2xl p-4">
                <p className="glass-gold-title text-[10px]">{snapshot.royalty.nextLevelLabel}</p>
                <GlassProgressBar
                  label="Activation business"
                  currentText={formatUsd(snapshot.royalty.activationBusinessCurrent)}
                  targetText={formatUsd(snapshot.royalty.activationBusinessTarget)}
                  percent={
                    (snapshot.royalty.activationBusinessCurrent /
                      snapshot.royalty.activationBusinessTarget) *
                    100
                  }
                />
                <GlassProgressBar
                  label="Direct referrals"
                  currentText={String(snapshot.royalty.directReferralsCurrent)}
                  targetText={String(snapshot.royalty.directReferralsTarget)}
                  percent={
                    (snapshot.royalty.directReferralsCurrent /
                      snapshot.royalty.directReferralsTarget) *
                    100
                  }
                />
                <GlassProgressBar
                  label="Active IDs"
                  currentText={String(snapshot.royalty.activeIdsCurrent)}
                  targetText={String(snapshot.royalty.activeIdsTarget)}
                  percent={
                    (snapshot.royalty.activeIdsCurrent /
                      snapshot.royalty.activeIdsTarget) *
                    100
                  }
                />
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="glass-gold-title">REWARDS</p>
                <GlassIconPill size="sm">
                  <Award className="h-3.5 w-3.5" />
                </GlassIconPill>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="glass-subtile rounded-2xl px-4 py-3">
                  <span className="font-mono-num block text-xl font-bold text-[#34D399]">
                    {derived.claimedCount}
                  </span>
                  <span className="glass-gold-title mt-0.5 block text-[10px]">CLAIMED</span>
                </div>
                <div className="glass-subtile rounded-2xl px-4 py-3">
                  <span className="font-mono-num block text-xl font-bold text-white">
                    {derived.qualifiedCount}
                  </span>
                  <span className="glass-gold-title mt-0.5 block text-[10px]">
                    QUALIFIED OF {snapshot.rewards.totalLevels}
                  </span>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/12 bg-white/[0.04]">
                {snapshot.rewards.levels.map((tier) => (
                  <li
                    key={tier.level}
                    className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          tier.status === 'Claimed'
                            ? 'bg-[#34D399]'
                            : tier.status === 'Qualified'
                              ? 'bg-[#F5C451]'
                              : 'bg-white/30'
                        }`}
                      />
                      <span className="font-semibold text-white">Level {tier.level}</span>
                      <span className="font-mono-num text-slate-200">
                        {formatUsd(tier.amountUsd)}{' '}
                        <span className="text-slate-400">({tier.frequency})</span>
                      </span>
                    </div>

                    {tier.status === 'Qualified' ? (
                      <MoltenClaimButton
                        size="sm"
                        onClick={() => setModalAction('claim-reward')}
                      >
                        Claim Yield
                      </MoltenClaimButton>
                    ) : tier.status === 'Claimed' ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#34D399]/30 bg-[#34D399]/14 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#34D399]">
                        <CheckCircle2 className="h-3 w-3" />
                        Claimed
                      </span>
                    ) : (
                      <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono-num text-[10px] font-medium text-slate-300">
                        Not yet
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-3.5">
                <p className="glass-gold-title text-[10px]">{snapshot.rewards.nextRewardLabel}</p>
                <GlassProgressBar
                  label="Activation business"
                  currentText={formatUsd(snapshot.rewards.activationBusinessCurrent)}
                  targetText={formatUsd(snapshot.rewards.activationBusinessTarget)}
                  percent={
                    (snapshot.rewards.activationBusinessCurrent /
                      snapshot.rewards.activationBusinessTarget) *
                    100
                  }
                />
                <GlassProgressBar
                  label="Direct referrals"
                  currentText={String(snapshot.rewards.directReferralsCurrent)}
                  targetText={String(snapshot.rewards.directReferralsTarget)}
                  percent={
                    (snapshot.rewards.directReferralsCurrent /
                      snapshot.rewards.directReferralsTarget) *
                    100
                  }
                />
              </div>
            </GlassCard>
          </section>

          {/* INCOME BREAKDOWN */}
          <section>
            <GlassCard className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-white/12 px-6 py-4">
                <p className="glass-gold-title">INCOME BREAKDOWN</p>
                <span className="font-mono-num text-[11px] text-slate-300">
                  {snapshot.incomeBreakdown.length} categories
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.04]">
                      <th className="px-6 py-3 text-left glass-gold-title text-[10px]">
                        INCOME TYPE
                      </th>
                      <th className="px-4 py-3 text-left glass-gold-title text-[10px]">
                        WALLET
                      </th>
                      <th className="px-4 py-3 text-right glass-gold-title text-[10px]">
                        ENTRIES
                      </th>
                      <th className="px-6 py-3 text-right glass-gold-title text-[10px]">
                        AMOUNT
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8 text-sm">
                    {snapshot.incomeBreakdown.map((row) => (
                      <tr key={row.incomeType} className="transition hover:bg-white/[0.05]">
                        <td className="px-6 py-3.5 font-medium text-white">{row.incomeType}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono-num text-[10px] font-semibold ${
                              row.wallet === 'ROI'
                                ? 'border-[#34D399]/30 bg-[#34D399]/14 text-[#34D399]'
                                : 'border-[#F5C451]/30 bg-[#F5C451]/12 text-[#F5C451]'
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

              <div className="border-t border-white/12 px-6 py-4">
                <button
                  type="button"
                  onClick={() => handleNavClick('Income')}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#F5C451] underline decoration-[#F5C451]/45 underline-offset-4 transition hover:text-white"
                >
                  <span>View full income ledger</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </GlassCard>
          </section>

          {/* QUICK ACTIONS */}
          <section>
            <GlassCard className="p-6">
              <p className="glass-gold-title">QUICK ACTIONS</p>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setModalAction('activate')}
                  className="glass-subtile group flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:border-white/35"
                >
                  <GlassIconPill size="md">
                    <Layers className="h-4 w-4" />
                  </GlassIconPill>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-semibold text-white group-hover:text-[#F5C451]">
                      Activate funds
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </span>
                    <span className="mt-1 block text-xs text-slate-300">
                      Submit an activation for approval
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setModalAction('withdraw-roi')}
                  className="glass-subtile group flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:border-white/35"
                >
                  <GlassIconPill size="md">
                    <Wallet className="h-4 w-4" />
                  </GlassIconPill>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-semibold text-white group-hover:text-[#F5C451]">
                      Withdraw ROI
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </span>
                    <span className="mt-1 block text-xs text-slate-300">
                      Request a payout from your ROI wallet
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyInvite}
                  className="glass-subtile group flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:border-white/35"
                >
                  <GlassIconPill size="md">
                    <Users className="h-4 w-4" />
                  </GlassIconPill>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-semibold text-white group-hover:text-[#F5C451]">
                      Invite someone
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </span>
                    <span className="mt-1 block text-xs text-slate-300">
                      Copy your referral link
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick('Income')}
                  className="glass-subtile group flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:border-white/35"
                >
                  <GlassIconPill size="md">
                    <Coins className="h-4 w-4" />
                  </GlassIconPill>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-semibold text-white group-hover:text-[#F5C451]">
                      Check income
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </span>
                    <span className="mt-1 block text-xs text-slate-300">
                      Filter your ledger by type and date
                    </span>
                  </span>
                </button>
              </div>
            </GlassCard>
          </section>
        </main>
      </div>

      <GlassActionModal
        action={modalAction}
        availableRoi={snapshot.balances.roiWalletUsd}
        availableMain={snapshot.balances.mainWalletUsd}
        claimableReward={derived.nextClaimable}
        onClose={() => setModalAction(null)}
        onConfirm={handleModalConfirm}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            role="status"
            className="glass-card-hero fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-semibold text-white"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
