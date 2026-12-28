import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Coins,
  Flame,
  Layers,
  LayoutGrid,
  LogOut,
  Menu,
  Shield,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { VaultMedallion } from '../../../components/VaultPrimitives';
import { PAYOUT_LIVE_FEED } from '../data/mockData';
import type { PayoutMemberProfile, PayoutNavKey } from '../types';

const NAV_ITEMS: Array<{
  key: PayoutNavKey;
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

interface PayoutsShellProps {
  member: PayoutMemberProfile;
  onNavigate: (key: PayoutNavKey) => void;
  onSignOut: () => void;
  children: ReactNode;
}

export function PayoutsShell({
  member,
  onNavigate,
  onSignOut,
  children,
}: PayoutsShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [feedIdx, setFeedIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFeedIdx((prev) => (prev + 1) % PAYOUT_LIVE_FEED.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  const currentFeed = PAYOUT_LIVE_FEED[feedIdx];

  const handleNav = (key: PayoutNavKey) => {
    setMobileMenuOpen(false);
    onNavigate(key);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col px-4 py-5">
      {/* 1. SidebarBrandHeader */}
      <button
        type="button"
        onClick={() => handleNav('Dashboard')}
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
            const isActive = key === 'Payouts';
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleNav(key)}
                aria-current={isActive ? 'page' : undefined}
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
          <span className="font-mono-num text-xs font-extrabold">{member.initials}</span>
        </VaultMedallion>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{member.name}</p>
          <p className="font-mono-num truncate text-[10px] tracking-[0.12em] text-[#F5B942]/80">
            {member.tierLabel}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setMobileMenuOpen(false);
          onSignOut();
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
              <span className="text-[#F5B942]">PAYOUTS</span>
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

        {/* Single-Line Live Settlement Feed Strip */}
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
                    </span>
                    <span className="ml-1.5 font-mono-num text-slate-500">
                      • {currentFeed.ago}
                    </span>
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
            <span className="hidden shrink-0 font-mono-num text-[10px] tracking-[0.1em] text-slate-500 sm:inline">
              SETTLEMENT FEED SYNC
            </span>
          </div>
        </div>

        <main className="mx-auto w-full max-w-[1320px] flex-1 space-y-5 px-4 pt-5 pb-12 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
