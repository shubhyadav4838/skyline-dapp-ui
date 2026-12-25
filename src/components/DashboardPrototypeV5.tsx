import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Coins,
  Copy,
  Crown,
  Layers,
  LayoutGrid,
  LogOut,
  Menu,
  Plus,
  RefreshCw,
  Shield,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import '../styles/monochrome.css';
import {
  MIN_ACTIVATION_USD,
  createActiveSnapshot,
  createInactiveSnapshot,
  formatUsd,
  type DashboardSnapshot,
} from '../data/dashboardMock';
import {
  ConcentricCapRing,
  MonoAccentButton,
  MonoActionModal,
  MonoOdometer,
  MonoPrecisionBar,
  MonoSecondaryButton,
  MonoSparkline,
  MonoWidget,
  type MonoModalType,
} from './MonoPrimitives';

type MonoThemeId = 'matte-black' | 'glossy-black' | 'royal-blue' | 'slate-blue';
type NavKey = 'Dashboard' | 'Team' | 'Income' | 'Activations' | 'Payouts' | 'Profile';

const MONO_THEMES: Array<{
  id: MonoThemeId;
  short: string;
  label: string;
  swatch: string;
}> = [
  { id: 'matte-black', short: 'Matte', label: 'Matte Black theme', swatch: '#18181B' },
  { id: 'glossy-black', short: 'Glossy', label: 'Glossy Black theme', swatch: '#020203' },
  { id: 'royal-blue', short: 'Royal', label: 'Deep Royal Blue theme', swatch: '#0D2A6B' },
  { id: 'slate-blue', short: 'Slate', label: 'Midnight Slate Blue theme', swatch: '#1E2C3E' },
];

const NAV_ITEMS: Array<{ key: NavKey; icon: typeof LayoutGrid }> = [
  { key: 'Dashboard', icon: LayoutGrid },
  { key: 'Team', icon: Users },
  { key: 'Income', icon: Coins },
  { key: 'Activations', icon: Layers },
  { key: 'Payouts', icon: Wallet },
  { key: 'Profile', icon: Shield },
];

function createV5ActiveSnapshot(): DashboardSnapshot {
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

export default function DashboardPrototypeV5() {
  const [theme, setTheme] = useState<MonoThemeId>('matte-black');
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(() => createV5ActiveSnapshot());
  const [activeNav, setActiveNav] = useState<NavKey>('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [tickKey, setTickKey] = useState(0);
  const [microTick, setMicroTick] = useState(41);
  const [claimableYield, setClaimableYield] = useState(42.5);
  const [modalAction, setModalAction] = useState<MonoModalType | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Subtle live accrual ticks (money-in-motion)
  useEffect(() => {
    const interval = window.setInterval(() => {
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
      const next = prev.member.isActive ? createInactiveSnapshot() : createV5ActiveSnapshot();
      setClaimableYield(next.member.isActive ? 42.5 : 0);
      showToast(
        next.member.isActive
          ? 'Preview switched to Active live data'
          : 'Preview switched to Inactive ($0.00) state'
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
    showToast(`Claimed ${formatUsd(amt)} yield into Total Balance`);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      showToast('Ledger metrics synchronized');
    }, 550);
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

  const handleModalConfirm = (type: MonoModalType, amount: number) => {
    if (type === 'activate') {
      setSnapshot((prev) => {
        const wasInactive = !prev.member.isActive;
        const base = wasInactive ? createV5ActiveSnapshot() : prev;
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
            ? { ...row, entries: row.entries + 1, amountUsd: Number((row.amountUsd + amount).toFixed(2)) }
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
            ? { ...row, entries: row.entries + 1, amountUsd: Number((row.amountUsd + amount).toFixed(2)) }
            : row
        ),
      }));
      showToast(`Main withdrawal hold placed: ${formatUsd(amount)}`);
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
            ? { ...row, entries: row.entries + 1, amountUsd: Number((row.amountUsd + amount).toFixed(2)) }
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
      showToast(`${key} view is outside /prototype-v5 Dashboard scope`);
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col px-4 py-5">
      {/* 1. SidebarBrandHeader */}
      <button
        type="button"
        onClick={() => handleNavClick('Dashboard')}
        className="flex cursor-pointer items-center gap-3 rounded-xl px-1.5 py-1 text-left transition hover:opacity-90"
      >
        <span className="mono-icon-badge flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono-num text-xs font-bold">
          SL
        </span>
        <div className="min-w-0">
          <div
            className="text-sm font-bold tracking-[0.12em]"
            style={{ color: 'var(--m-text-primary)' }}
          >
            SKY LINE
          </div>
          <div className="mono-title text-[10px]">MEMBER SPACE</div>
        </div>
      </button>

      {/* 2. SidebarNavMenu */}
      <div className="mt-7">
        <p className="mono-title mb-2.5 px-2.5 text-[10px]">MEMBER SERVICES</p>
        <nav className="space-y-1" aria-label="Member services">
          {NAV_ITEMS.map(({ key, icon: Icon }) => {
            const isActive = activeNav === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleNavClick(key)}
                className="flex min-h-[42px] w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors"
                style={{
                  background: isActive ? 'var(--m-active-bg)' : 'transparent',
                  border: `1px solid ${isActive ? 'var(--m-border-strong)' : 'transparent'}`,
                  color: isActive ? 'var(--m-text-primary)' : 'var(--m-text-muted)',
                }}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{key}</span>
                {isActive && (
                  <span
                    className="ml-auto h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--m-accent-bright)' }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex-1" />

      {/* Switcher links to V1–V4 */}
      <div className="mb-3 grid grid-cols-4 gap-1.5">
        {(['v1', 'v2', 'v3', 'v4'] as const).map((ver) => (
          <a
            key={ver}
            href={`/prototype-${ver}`}
            className="btn-mono-secondary flex items-center justify-center rounded-lg py-1.5 font-mono-num text-[10px] font-semibold uppercase"
          >
            {ver}
          </a>
        ))}
      </div>

      {/* 3. PrivacyNoticeCard */}
      <div className="mono-subtile rounded-xl p-3.5">
        <div
          className="flex items-center gap-2 text-xs font-semibold"
          style={{ color: 'var(--m-text-primary)' }}
        >
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Private by design</span>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed" style={{ color: 'var(--m-text-muted)' }}>
          Your records are only visible to you and authorised staff.
        </p>
      </div>

      {/* 4. MemberFooterProfile */}
      <div className="mono-subtile mt-4 flex items-center gap-3 rounded-xl p-2.5">
        <span className="mono-icon-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono-num text-xs font-bold">
          {snapshot.member.initials}
        </span>
        <div className="min-w-0">
          <p
            className="truncate text-sm font-semibold"
            style={{ color: 'var(--m-text-primary)' }}
          >
            {snapshot.member.name}
          </p>
          <p className="mono-title truncate text-[10px]">{snapshot.member.tierLabel}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div data-mono-theme={theme} className="mono-root relative min-h-screen w-full">
      {/* Desktop Sidebar */}
      <aside className="mono-sidebar fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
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
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="mono-sidebar relative z-10 h-full w-64"
            >
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="btn-mono-secondary absolute top-4 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-h-screen flex-col lg:pl-64">
        {/* 5. TopHeaderBar + Monochrome 4-Mode Theme Switcher */}
        <header className="mono-topbar sticky top-0 z-20 px-4 py-3 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open navigation menu"
                  className="btn-mono-secondary flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg lg:hidden"
                >
                  <Menu className="h-4 w-4" aria-hidden="true" />
                </button>
                <nav
                  aria-label="Breadcrumb"
                  className="font-mono-num flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em]"
                >
                  <span style={{ color: 'var(--m-text-muted)' }}>MEMBERSHIP</span>
                  <span style={{ color: 'var(--m-border-strong)' }}>/</span>
                  <span style={{ color: 'var(--m-text-primary)' }}>DASHBOARD</span>
                </nav>
              </div>

              <div className="flex items-center gap-2 md:hidden">
                <MonoSecondaryButton
                  size="sm"
                  onClick={() => showToast('Sign out intercepted in /prototype-v5 preview')}
                >
                  <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Sign out</span>
                </MonoSecondaryButton>
              </div>
            </div>

            {/* 4-Shade Monochrome Theme Switcher Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
              <div
                role="group"
                aria-label="Monochrome theme"
                className="mono-subtile inline-flex w-full items-center justify-between gap-1 rounded-full p-1 sm:w-auto sm:justify-start"
              >
                {MONO_THEMES.map((t) => {
                  const active = theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={active}
                      aria-label={t.label}
                      onClick={() => setTheme(t.id)}
                      className="inline-flex min-h-[30px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all sm:flex-none"
                      style={{
                        background: active ? 'var(--m-active-bg)' : 'transparent',
                        color: active ? 'var(--m-text-primary)' : 'var(--m-text-muted)',
                        border: active
                          ? '1px solid var(--m-border-strong)'
                          : '1px solid transparent',
                      }}
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/30"
                        style={{ backgroundColor: t.swatch }}
                        aria-hidden="true"
                      />
                      <span>{t.short}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden items-center gap-2 md:flex">
                <span
                  className="mono-subtile hidden items-center gap-1.5 rounded-full px-3 py-1 font-mono-num text-[10px] font-semibold tracking-[0.1em] xl:inline-flex"
                  style={{ color: 'var(--m-text-secondary)' }}
                >
                  <Shield className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                  <span>SECURE MEMBER AREA</span>
                </span>

                <MonoSecondaryButton
                  size="sm"
                  onClick={() => showToast('Sign out intercepted in /prototype-v5 preview')}
                >
                  <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Sign out</span>
                </MonoSecondaryButton>
              </div>
            </div>
          </div>
        </header>

        {/* Workspace */}
        <main className="mx-auto w-full max-w-[1320px] flex-1 space-y-5 px-4 py-5 pb-16 sm:space-y-6 sm:px-6 sm:py-6 lg:px-8">
          {/* 8. PageHeader */}
          <section className="flex flex-col justify-between gap-3.5 sm:flex-row sm:items-end">
            <div>
              <p className="mono-title text-[10px]">
                MEMBER OVERVIEW / {snapshot.dateLabel}
              </p>
              <h1
                className="mt-1 text-2xl font-bold tracking-tight sm:text-[34px]"
                style={{ color: 'var(--m-text-primary)' }}
              >
                Good to see you, {snapshot.member.firstName}.
              </h1>
              <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--m-text-muted)' }}>
                Your member records, kept in one clear place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleAccountPreview}
                title="Toggle Active vs Inactive ($0.00) preview state"
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-full px-3 py-1 font-mono-num text-[10px] font-semibold tracking-[0.1em] transition sm:text-[11px]"
                style={{
                  backgroundColor: snapshot.member.isActive
                    ? 'var(--m-accent-soft)'
                    : 'var(--m-subtile)',
                  border: `1px solid ${
                    snapshot.member.isActive ? 'var(--m-accent-border)' : 'var(--m-border-strong)'
                  }`,
                  color: snapshot.member.isActive
                    ? 'var(--m-accent-bright)'
                    : 'var(--m-text-secondary)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: snapshot.member.isActive
                      ? 'var(--m-accent-bright)'
                      : 'var(--m-text-muted)',
                  }}
                />
                <span>{snapshot.member.isActive ? 'VAULT ACTIVE' : 'ACCOUNT INACTIVE'}</span>
              </button>

              <MonoSecondaryButton size="sm" onClick={handleRefresh}>
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Refresh</span>
              </MonoSecondaryButton>
            </div>
          </section>

          {/* Inactive Banner */}
          {!snapshot.member.isActive && (
            <MonoWidget hero className="p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3 sm:items-center">
                  <span className="mono-icon-badge flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                    <AlertTriangle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <p className="text-sm" style={{ color: 'var(--m-text-secondary)' }}>
                    Your account is inactive. Activate{' '}
                    <span
                      className="font-mono-num font-bold"
                      style={{ color: 'var(--m-text-primary)' }}
                    >
                      {formatUsd(MIN_ACTIVATION_USD)}
                    </span>{' '}
                    or more to start earning from ROI, level income, royalties and rewards.
                  </p>
                </div>
                <MonoAccentButton onClick={() => setModalAction('activate')} className="shrink-0">
                  Activate now
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </MonoAccentButton>
              </div>
            </MonoWidget>
          )}

          {/* 1. Hero Modular Widget (TOTAL BALANCE) */}
          <section>
            <MonoWidget hero className="p-5 sm:p-7">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="mono-icon-badge flex h-9 w-9 items-center justify-center rounded-xl">
                      <Wallet className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <p className="mono-title">TOTAL BALANCE</p>
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-num text-[10px] font-semibold"
                      style={{
                        backgroundColor: 'var(--m-accent-soft)',
                        border: '1px solid var(--m-accent-border)',
                        color: 'var(--m-accent-bright)',
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--m-accent-bright)' }}
                      />
                      +{formatUsd(snapshot.roiProgress.principalUsd * 0.005)}/day
                    </span>
                  </div>

                  <div className="mt-4">
                    <MonoOdometer
                      value={derived.totalBalance}
                      microDigits={String(microTick).padStart(2, '0')}
                      tickKey={snapshot.member.isActive ? tickKey : 0}
                      className="text-4xl font-bold tracking-tight sm:text-5xl"
                    />
                  </div>

                  <p className="mt-2 text-xs sm:text-sm" style={{ color: 'var(--m-text-muted)' }}>
                    Main and ROI wallets combined
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
                  <MonoAccentButton size="lg" onClick={handleHeroClaimYield}>
                    <span>
                      Claim Yield
                      {snapshot.member.isActive && claimableYield > 0
                        ? ` • ${formatUsd(claimableYield)}`
                        : ''}
                    </span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </MonoAccentButton>
                  <MonoSecondaryButton size="lg" onClick={() => setModalAction('activate')}>
                    <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Deposit</span>
                  </MonoSecondaryButton>
                </div>
              </div>
            </MonoWidget>
          </section>

          {/* 2. Side-by-Side 2-Col Bento Widgets */}
          <section className="grid grid-cols-2 gap-3 sm:gap-5">
            <MonoWidget interactive className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="mono-title text-[10px] sm:text-[11px]">TOTAL EARNED</p>
                <span className="mono-icon-badge flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
                  <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <div className="mt-2.5 sm:mt-3">
                <MonoOdometer
                  value={snapshot.balances.totalEarnedUsd}
                  tickKey={snapshot.member.isActive ? tickKey : 0}
                  className="text-xl font-bold tracking-tight sm:text-3xl"
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span
                  className="inline-flex items-center rounded-full px-2 py-0.5 font-mono-num text-[10px] font-semibold"
                  style={{
                    backgroundColor: 'var(--m-accent-soft)',
                    border: '1px solid var(--m-accent-border)',
                    color: 'var(--m-accent-bright)',
                  }}
                >
                  +{formatUsd(snapshot.member.isActive ? 42.5 : 0)} today
                </span>
                <div className="hidden sm:block">
                  <MonoSparkline points={[18, 22, 21, 29, 34, 33, 41, 48]} />
                </div>
              </div>
              <p className="mt-2 text-[11px] sm:text-xs" style={{ color: 'var(--m-text-muted)' }}>
                All income and rewards to date
              </p>
            </MonoWidget>

            <MonoWidget interactive className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="mono-title text-[10px] sm:text-[11px]">DIRECT REFERRALS</p>
                <span className="mono-icon-badge flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
                  <Users className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <div className="mt-2.5 sm:mt-3">
                <MonoOdometer
                  value={snapshot.teamSummary.directReferrals}
                  decimals={0}
                  prefix=""
                  className="text-xl font-bold tracking-tight sm:text-3xl"
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span
                  className="inline-flex items-center rounded-full px-2 py-0.5 font-mono-num text-[10px] font-semibold"
                  style={{
                    backgroundColor: 'var(--m-accent-soft)',
                    border: '1px solid var(--m-accent-border)',
                    color: 'var(--m-accent-bright)',
                  }}
                >
                  +{snapshot.member.isActive ? 2 : 0} this week
                </span>
                <div className="hidden sm:block">
                  <MonoSparkline points={[4, 5, 6, 7, 9, 11, 12, 14]} />
                </div>
              </div>
              <p className="mt-2 text-[11px] sm:text-xs" style={{ color: 'var(--m-text-muted)' }}>
                People you invited
              </p>
            </MonoWidget>
          </section>

          {/* 3. Dedicated ROI EARNED Widget — Concentric Ring + Precision Bar */}
          <section>
            <MonoWidget className="p-5 sm:p-6">
              <div className="flex flex-col items-center gap-6 sm:flex-row">
                <ConcentricCapRing percent={derived.percentOfCap} />
                <div className="w-full flex-1 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="mono-title">ROI EARNED</p>
                      <MonoOdometer
                        value={snapshot.roiProgress.earnedUsd}
                        tickKey={snapshot.member.isActive ? tickKey : 0}
                        className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
                      />
                    </div>
                    <span
                      className="mono-subtile rounded-full px-3 py-1 font-mono-num text-[11px] font-semibold"
                      style={{ color: 'var(--m-text-secondary)' }}
                    >
                      Remaining: {formatUsd(derived.remainingUsd)}
                    </span>
                  </div>

                  <MonoPrecisionBar
                    label="Cap completion"
                    currentText={formatUsd(snapshot.roiProgress.earnedUsd)}
                    targetText={formatUsd(derived.capUsd)}
                    percent={derived.percentOfCap}
                    showMilestones
                  />
                </div>
              </div>
            </MonoWidget>
          </section>

          {/* Membership & Invitation Card */}
          <section>
            <MonoWidget className="p-5 sm:p-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3.5">
                  <span className="mono-icon-badge flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-mono-num text-sm font-bold">
                    {snapshot.member.initials}
                  </span>
                  <div>
                    <p className="mono-title text-[10px]">YOUR MEMBERSHIP</p>
                    <p
                      className="text-lg font-bold"
                      style={{ color: 'var(--m-text-primary)' }}
                    >
                      {snapshot.member.name}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-8">
                  <div>
                    <p className="mono-title text-[10px]">WALLET</p>
                    <p
                      className="font-mono-num mt-0.5 text-sm font-semibold"
                      style={{ color: 'var(--m-text-primary)' }}
                    >
                      {snapshot.member.walletShort}
                    </p>
                  </div>
                  <div>
                    <p className="mono-title text-[10px]">DIRECT SPONSOR</p>
                    <p
                      className="mt-0.5 text-sm font-semibold"
                      style={{ color: 'var(--m-text-primary)' }}
                    >
                      {snapshot.member.directSponsorName}
                    </p>
                  </div>
                  <div>
                    <p className="mono-title text-[10px]">YOUR SPONSOR CODE</p>
                    <p
                      className="font-mono-num mt-0.5 text-sm font-semibold"
                      style={{ color: 'var(--m-text-primary)' }}
                    >
                      {snapshot.member.sponsorCode}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="my-5 h-px"
                style={{ backgroundColor: 'var(--m-border)' }}
              />

              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <span className="mono-title shrink-0 text-[10px]">INVITATION LINK</span>
                <div className="mono-subtile flex min-w-0 flex-1 items-center overflow-hidden rounded-xl pl-3.5 pr-1 py-1">
                  <input
                    type="text"
                    readOnly
                    value={snapshot.member.invitationLink}
                    aria-label="Invitation link"
                    className="font-mono-num min-w-0 flex-1 bg-transparent py-1.5 text-xs outline-none sm:text-sm"
                    style={{ color: 'var(--m-text-secondary)' }}
                  />
                  <MonoSecondaryButton size="sm" onClick={handleCopyInvite}>
                    {copiedLink ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5"
                          style={{ color: 'var(--m-accent-bright)' }}
                          aria-hidden="true"
                        />
                        <span style={{ color: 'var(--m-accent-bright)' }}>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </MonoSecondaryButton>
                </div>
              </div>
            </MonoWidget>
          </section>

          {/* Dual Wallets Row */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <MonoWidget interactive className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mono-title">ROI WALLET</p>
                  <p
                    className="font-mono-num mt-2 text-3xl font-bold tracking-tight"
                    style={{ color: 'var(--m-text-primary)' }}
                  >
                    {formatUsd(snapshot.balances.roiWalletUsd)}
                  </p>
                </div>
                <span className="mono-icon-badge flex h-10 w-10 items-center justify-center rounded-xl">
                  <TrendingUp className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-sm" style={{ color: 'var(--m-text-muted)' }}>
                Withdrawable own-ROI balance, separate from the main wallet.
              </p>
              <div className="mt-5">
                <MonoAccentButton onClick={() => setModalAction('withdraw-roi')}>
                  Withdraw ROI
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </MonoAccentButton>
              </div>
            </MonoWidget>

            <MonoWidget interactive className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mono-title">MAIN WALLET</p>
                  <p
                    className="font-mono-num mt-2 text-3xl font-bold tracking-tight"
                    style={{ color: 'var(--m-text-primary)' }}
                  >
                    {formatUsd(snapshot.balances.mainWalletUsd)}
                  </p>
                </div>
                <span className="mono-icon-badge flex h-10 w-10 items-center justify-center rounded-xl">
                  <Wallet className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-sm" style={{ color: 'var(--m-text-muted)' }}>
                Level income, ROI overrides, royalty, rewards and adjustments.
              </p>
              <div className="mt-5">
                <MonoSecondaryButton onClick={() => setModalAction('withdraw-main')}>
                  Withdraw Main
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </MonoSecondaryButton>
              </div>
            </MonoWidget>
          </section>

          {/* Totals Summary Strip */}
          <section className="mono-subtile flex flex-col gap-3 rounded-2xl px-5 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-xs" style={{ color: 'var(--m-text-muted)' }}>
                Total earned
              </span>
              <span
                className="font-mono-num text-sm font-bold"
                style={{ color: 'var(--m-accent-bright)' }}
              >
                {formatUsd(snapshot.balances.totalEarnedUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px sm:block" style={{ backgroundColor: 'var(--m-border)' }} />
            <div className="flex items-center gap-2.5">
              <span className="text-xs" style={{ color: 'var(--m-text-muted)' }}>
                Withdrawn
              </span>
              <span
                className="font-mono-num text-sm font-bold"
                style={{ color: 'var(--m-text-primary)' }}
              >
                {formatUsd(snapshot.balances.withdrawnUsd)}
              </span>
            </div>
            <div className="hidden h-4 w-px sm:block" style={{ backgroundColor: 'var(--m-border)' }} />
            <div className="flex items-center gap-2.5">
              <span className="text-xs" style={{ color: 'var(--m-text-muted)' }}>
                Pending withdrawals
              </span>
              <span
                className="font-mono-num text-sm font-bold"
                style={{ color: 'var(--m-text-secondary)' }}
              >
                {formatUsd(snapshot.balances.pendingWithdrawalsUsd)}
              </span>
            </div>
          </section>

          {/* ROI PROGRESS & YOUR TEAM */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <MonoWidget className="p-6">
              <p className="mono-title">ROI PROGRESS</p>
              <div className="mt-4 space-y-4">
                <MonoPrecisionBar
                  label="Cap Allocation"
                  currentText={formatUsd(snapshot.roiProgress.earnedUsd)}
                  targetText={formatUsd(derived.capUsd)}
                  percent={derived.percentOfCap}
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="mono-subtile flex items-center justify-between rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                    <span className="text-xs" style={{ color: 'var(--m-text-muted)' }}>
                      Principal
                    </span>
                    <span
                      className="font-mono-num text-sm font-bold"
                      style={{ color: 'var(--m-text-primary)' }}
                    >
                      {formatUsd(snapshot.roiProgress.principalUsd)}
                    </span>
                  </div>
                  <div className="mono-subtile flex items-center justify-between rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                    <span className="text-xs" style={{ color: 'var(--m-text-muted)' }}>
                      Daily rate
                    </span>
                    <span
                      className="font-mono-num text-sm font-bold"
                      style={{ color: 'var(--m-accent-bright)' }}
                    >
                      {snapshot.roiProgress.dailyRatePercent}%/day
                    </span>
                  </div>
                  <div className="mono-subtile flex items-center justify-between rounded-xl px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1">
                    <span className="text-xs" style={{ color: 'var(--m-text-muted)' }}>
                      Cap multiple
                    </span>
                    <span
                      className="font-mono-num text-sm font-bold"
                      style={{ color: 'var(--m-text-primary)' }}
                    >
                      {snapshot.roiProgress.capMultiple}x
                    </span>
                  </div>
                </div>
              </div>
            </MonoWidget>

            <MonoWidget className="flex flex-col p-6">
              <p className="mono-title">YOUR TEAM</p>

              <div className="mt-5 grid flex-1 grid-cols-2 gap-3">
                <div className="mono-subtile min-w-0 rounded-xl p-3 sm:p-4">
                  <span
                    className="font-mono-num block text-lg font-bold sm:text-2xl"
                    style={{ color: 'var(--m-text-primary)' }}
                  >
                    {snapshot.teamSummary.directReferrals}
                  </span>
                  <span className="mono-title mt-1 block text-[10px]">DIRECT REFERRALS</span>
                </div>
                <div className="mono-subtile min-w-0 rounded-xl p-3 sm:p-4">
                  <span
                    className="font-mono-num block text-lg font-bold sm:text-2xl"
                    style={{ color: 'var(--m-accent-bright)' }}
                  >
                    {snapshot.teamSummary.activeDirects}
                  </span>
                  <span className="mono-title mt-1 block text-[10px]">ACTIVE DIRECTS</span>
                </div>
                <div className="mono-subtile min-w-0 rounded-xl p-3 sm:p-4">
                  <span
                    className="font-mono-num block text-lg font-bold sm:text-2xl"
                    style={{ color: 'var(--m-text-primary)' }}
                  >
                    {snapshot.teamSummary.activeTeam}
                  </span>
                  <span className="mono-title mt-1 block text-[10px]">ACTIVE TEAM</span>
                </div>
                <div className="mono-subtile min-w-0 rounded-xl p-3 sm:p-4">
                  <span
                    className="font-mono-num block text-base font-bold sm:text-2xl"
                    style={{ color: 'var(--m-text-primary)' }}
                  >
                    {formatUsd(snapshot.teamSummary.teamBusinessUsd)}
                  </span>
                  <span className="mono-title mt-1 block text-[10px]">TEAM BUSINESS</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleNavClick('Team')}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-semibold underline underline-offset-4 transition hover:opacity-80"
                style={{ color: 'var(--m-text-primary)' }}
              >
                <span>View team and referral link</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </MonoWidget>
          </section>

          {/* ROYALTY INCOME & REWARDS */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <MonoWidget className="flex flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="mono-title">ROYALTY INCOME</p>
                <span className="mono-icon-badge flex h-8 w-8 items-center justify-center rounded-lg">
                  <Crown className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-sm" style={{ color: 'var(--m-text-secondary)' }}>
                {snapshot.royalty.statusMessage}
              </p>
              <div className="mono-subtile mt-5 space-y-4 rounded-xl p-4">
                <p className="mono-title text-[10px]">{snapshot.royalty.nextLevelLabel}</p>
                <MonoPrecisionBar
                  label="Activation business"
                  currentText={formatUsd(snapshot.royalty.activationBusinessCurrent)}
                  targetText={formatUsd(snapshot.royalty.activationBusinessTarget)}
                  percent={
                    (snapshot.royalty.activationBusinessCurrent /
                      snapshot.royalty.activationBusinessTarget) *
                    100
                  }
                />
                <MonoPrecisionBar
                  label="Direct referrals"
                  currentText={String(snapshot.royalty.directReferralsCurrent)}
                  targetText={String(snapshot.royalty.directReferralsTarget)}
                  percent={
                    (snapshot.royalty.directReferralsCurrent /
                      snapshot.royalty.directReferralsTarget) *
                    100
                  }
                />
                <MonoPrecisionBar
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
            </MonoWidget>

            <MonoWidget className="p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="mono-title">REWARDS</p>
                <span className="mono-icon-badge flex h-8 w-8 items-center justify-center rounded-lg">
                  <Award className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="mono-subtile rounded-xl px-4 py-3">
                  <span
                    className="font-mono-num block text-xl font-bold"
                    style={{ color: 'var(--m-accent-bright)' }}
                  >
                    {derived.claimedCount}
                  </span>
                  <span className="mono-title mt-0.5 block text-[10px]">CLAIMED</span>
                </div>
                <div className="mono-subtile rounded-xl px-4 py-3">
                  <span
                    className="font-mono-num block text-xl font-bold"
                    style={{ color: 'var(--m-text-primary)' }}
                  >
                    {derived.qualifiedCount}
                  </span>
                  <span className="mono-title mt-0.5 block text-[10px]">
                    QUALIFIED OF {snapshot.rewards.totalLevels}
                  </span>
                </div>
              </div>

              <ul
                className="mono-subtile mt-4 divide-y rounded-xl"
                style={{ borderColor: 'var(--m-border)' }}
              >
                {snapshot.rewards.levels.map((tier) => (
                  <li
                    key={tier.level}
                    className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs"
                    style={{ borderColor: 'var(--m-border)' }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor:
                            tier.status === 'Claimed' || tier.status === 'Qualified'
                              ? 'var(--m-accent-bright)'
                              : 'var(--m-text-muted)',
                        }}
                      />
                      <span className="font-semibold" style={{ color: 'var(--m-text-primary)' }}>
                        Level {tier.level}
                      </span>
                      <span
                        className="font-mono-num"
                        style={{ color: 'var(--m-text-secondary)' }}
                      >
                        {formatUsd(tier.amountUsd)}{' '}
                        <span style={{ color: 'var(--m-text-muted)' }}>({tier.frequency})</span>
                      </span>
                    </div>

                    {tier.status === 'Qualified' ? (
                      <MonoAccentButton
                        size="sm"
                        onClick={() => setModalAction('claim-reward')}
                      >
                        Claim Yield
                      </MonoAccentButton>
                    ) : tier.status === 'Claimed' ? (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-num text-[10px] font-semibold"
                        style={{
                          backgroundColor: 'var(--m-accent-soft)',
                          border: '1px solid var(--m-accent-border)',
                          color: 'var(--m-accent-bright)',
                        }}
                      >
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Claimed
                      </span>
                    ) : (
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono-num text-[10px] font-medium"
                        style={{
                          backgroundColor: 'var(--m-track)',
                          color: 'var(--m-text-muted)',
                        }}
                      >
                        Not yet
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-3.5">
                <p className="mono-title text-[10px]">{snapshot.rewards.nextRewardLabel}</p>
                <MonoPrecisionBar
                  label="Activation business"
                  currentText={formatUsd(snapshot.rewards.activationBusinessCurrent)}
                  targetText={formatUsd(snapshot.rewards.activationBusinessTarget)}
                  percent={
                    (snapshot.rewards.activationBusinessCurrent /
                      snapshot.rewards.activationBusinessTarget) *
                    100
                  }
                />
                <MonoPrecisionBar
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
            </MonoWidget>
          </section>

          {/* INCOME BREAKDOWN */}
          <section>
            <MonoWidget className="overflow-hidden p-0">
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{ borderBottom: '1px solid var(--m-border)' }}
              >
                <p className="mono-title">INCOME BREAKDOWN</p>
                <span
                  className="font-mono-num text-[11px]"
                  style={{ color: 'var(--m-text-muted)' }}
                >
                  {snapshot.incomeBreakdown.length} categories
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse">
                  <thead>
                    <tr
                      className="mono-subtile border-x-0 border-t-0"
                      style={{ borderBottom: '1px solid var(--m-border)' }}
                    >
                      <th className="px-6 py-3 text-left mono-title text-[10px]">INCOME TYPE</th>
                      <th className="px-4 py-3 text-left mono-title text-[10px]">WALLET</th>
                      <th className="px-4 py-3 text-right mono-title text-[10px]">ENTRIES</th>
                      <th className="px-6 py-3 text-right mono-title text-[10px]">AMOUNT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {snapshot.incomeBreakdown.map((row) => (
                      <tr
                        key={row.incomeType}
                        className="transition hover:bg-white/[0.03]"
                        style={{ borderBottom: '1px solid var(--m-border)' }}
                      >
                        <td
                          className="px-6 py-3.5 text-sm font-medium"
                          style={{ color: 'var(--m-text-primary)' }}
                        >
                          {row.incomeType}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className="inline-flex rounded-full px-2.5 py-0.5 font-mono-num text-[10px] font-semibold"
                            style={{
                              backgroundColor: 'var(--m-track)',
                              color:
                                row.wallet === 'ROI'
                                  ? 'var(--m-accent-bright)'
                                  : 'var(--m-text-secondary)',
                              border: `1px solid ${
                                row.wallet === 'ROI'
                                  ? 'var(--m-accent-border)'
                                  : 'var(--m-border)'
                              }`,
                            }}
                          >
                            {row.wallet}
                          </span>
                        </td>
                        <td
                          className="px-4 py-3.5 text-right font-mono-num text-sm"
                          style={{ color: 'var(--m-text-secondary)' }}
                        >
                          {row.entries}
                        </td>
                        <td
                          className="px-6 py-3.5 text-right font-mono-num text-sm font-bold"
                          style={{ color: 'var(--m-text-primary)' }}
                        >
                          {formatUsd(row.amountUsd)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="px-6 py-4">
                <button
                  type="button"
                  onClick={() => handleNavClick('Income')}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold underline underline-offset-4 transition hover:opacity-80"
                  style={{ color: 'var(--m-text-primary)' }}
                >
                  <span>View full income ledger</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </MonoWidget>
          </section>

          {/* QUICK ACTIONS */}
          <section>
            <MonoWidget className="p-6">
              <p className="mono-title">QUICK ACTIONS</p>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    icon: Layers,
                    title: 'Activate funds',
                    sub: 'Submit an activation for approval',
                    onClick: () => setModalAction('activate'),
                  },
                  {
                    icon: Wallet,
                    title: 'Withdraw ROI',
                    sub: 'Request a payout from your ROI wallet',
                    onClick: () => setModalAction('withdraw-roi'),
                  },
                  {
                    icon: Users,
                    title: 'Invite someone',
                    sub: 'Copy your referral link',
                    onClick: handleCopyInvite,
                  },
                  {
                    icon: Coins,
                    title: 'Check income',
                    sub: 'Filter your ledger by type and date',
                    onClick: () => handleNavClick('Income'),
                  },
                ].map(({ icon: Icon, title, sub, onClick }) => (
                  <button
                    key={title}
                    type="button"
                    onClick={onClick}
                    className="mono-subtile flex min-h-[72px] cursor-pointer items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 active:translate-y-[1px]"
                  >
                    <span className="mono-icon-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className="flex items-center gap-1 text-sm font-semibold"
                        style={{ color: 'var(--m-text-primary)' }}
                      >
                        {title}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </span>
                      <span
                        className="mt-1 block text-xs"
                        style={{ color: 'var(--m-text-muted)' }}
                      >
                        {sub}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </MonoWidget>
          </section>
        </main>
      </div>

      <MonoActionModal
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            className="mono-widget-hero fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
            style={{ color: 'var(--m-text-primary)' }}
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0"
              style={{ color: 'var(--m-accent-bright)' }}
              aria-hidden="true"
            />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
