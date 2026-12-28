import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, RefreshCw } from 'lucide-react';
import { DarkGlassButton } from '../../components/VaultPrimitives';
import {
  InviteActionModal,
  type InviteModalMode,
} from './components/InviteActionModal';
import { LevelDepthMatrix } from './components/LevelDepthMatrix';
import { MomentumRankRail } from './components/MomentumRankRail';
import { NetworkRosterCard } from './components/NetworkRosterCard';
import { ReferralVaultHero } from './components/ReferralVaultHero';
import { TeamShell } from './components/TeamShell';
import {
  createEmptyTeamSnapshot,
  createPopulatedTeamSnapshot,
} from './data/mockData';
import type {
  LevelBandKey,
  MemberStatus,
  RosterTabKey,
  TeamNavKey,
  TeamSnapshot,
} from './types';

interface TeamPageProps {
  onNavigate?: (key: TeamNavKey) => void;
}

function formatSyncTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export default function TeamPage({ onNavigate }: TeamPageProps) {
  const [snapshot, setSnapshot] = useState<TeamSnapshot>(() =>
    createPopulatedTeamSnapshot()
  );
  const [activeBand, setActiveBand] = useState<LevelBandKey>('core');
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [rosterTab, setRosterTab] = useState<RosterTabKey>('direct');
  const [statusFilter, setStatusFilter] = useState<MemberStatus | 'All'>('All');
  const [copiedLink, setCopiedLink] = useState(false);
  const [burstId, setBurstId] = useState(0);
  const [tickKey, setTickKey] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [lastSyncedLabel, setLastSyncedLabel] = useState('Just now');
  const [inviteModal, setInviteModal] = useState<InviteModalMode>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => setToast(message);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  const handleNav = (key: TeamNavKey) => {
    if (key === 'Team') return;
    if (
      (key === 'Dashboard' ||
        key === 'Offers' ||
        key === 'Income' ||
        key === 'Activations' ||
        key === 'Payouts' ||
        key === 'Profile') &&
      onNavigate
    ) {
      onNavigate(key);
      return;
    }
    showToast(`${key} view is next in the SKYLINE build pipeline`);
  };

  const handleToggleMode = () => {
    setSnapshot((prev) => {
      const next =
        prev.mode === 'populated'
          ? createEmptyTeamSnapshot()
          : createPopulatedTeamSnapshot();
      showToast(
        next.mode === 'populated'
          ? 'Showing populated team preview ($42,800.00)'
          : 'Showing empty team state ($0.00 / 0 active)'
      );
      return next;
    });
    setSelectedLevel(null);
    setStatusFilter('All');
    setTickKey((k) => k + 1);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setLastSyncedLabel(formatSyncTime(new Date()));
      setTickKey((k) => k + 1);
      showToast('Team counts and level depth synced');
    }, 600);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(snapshot.member.referralUrl);
    } catch {
      // Fallback in restricted browser contexts
    }
    setCopiedLink(true);
    setBurstId((id) => id + 1);
    showToast('Referral link copied to clipboard');
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleSelectLevel = (level: number | null) => {
    setSelectedLevel(level);
    if (level !== null) {
      setRosterTab('team');
      showToast(`Filtered Team Members to Level ${level}`);
    }
  };

  return (
    <TeamShell
      member={snapshot.member}
      onNavigate={handleNav}
      onSignOut={() => showToast('Sign out intercepted in Team preview')}
    >
      {/* 8. PageHeader */}
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[34px]">
            Team
          </h1>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Your referral link, level counts and the members placed under you.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/60 bg-[#071122]/85 px-2.5 py-1.5 font-mono-num text-[10px] text-slate-400">
            <Clock className="h-3 w-3 text-[#38D4FF]" />
            <span>Last synced: {lastSyncedLabel}</span>
          </span>

          <button
            type="button"
            onClick={handleToggleMode}
            title="Switch between Populated preview and Empty ($0.00) state"
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-mono-num text-[10px] font-semibold tracking-[0.08em] transition sm:text-[11px] ${
              snapshot.mode === 'populated'
                ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981] hover:border-[#10B981]/75'
                : 'border-[#F5B942]/40 bg-[#F5B942]/10 text-[#F5B942] hover:border-[#F5B942]/75'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                snapshot.mode === 'populated' ? 'bg-[#10B981]' : 'bg-[#F5B942]'
              }`}
            />
            <span>
              {snapshot.mode === 'populated'
                ? 'NETWORK POPULATED'
                : 'EMPTY STATE ($0.00)'}
            </span>
          </button>

          <DarkGlassButton size="sm" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#F5B942] ${refreshing ? 'animate-spin' : ''}`}
            />
            <span>Refresh</span>
          </DarkGlassButton>
        </div>
      </section>

      {/* Row 1 — Asymmetric 7/5 Vault Command Bento (L1 + A1 + A2 + T1 + T2 + W4) */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ReferralVaultHero
            snapshot={snapshot}
            copied={copiedLink}
            burstId={burstId}
            tickKey={tickKey}
            onCopyLink={handleCopyLink}
            onOpenShare={() => setInviteModal('share')}
            onOpenQr={() => setInviteModal('qr')}
          />
        </div>
        <div className="lg:col-span-5">
          <MomentumRankRail snapshot={snapshot} />
        </div>
      </section>

      {/* Row 2 — Full-Width MEMBERS BY LEVEL Interactive Depth Matrix (L2 + W1) */}
      <section>
        <LevelDepthMatrix
          levels={snapshot.levels}
          activeBand={activeBand}
          selectedLevel={selectedLevel}
          onChangeBand={setActiveBand}
          onSelectLevel={handleSelectLevel}
        />
      </section>

      {/* Row 3 — Full-Width Unified Tabbed Vault Roster (L3 + A3 + T3) */}
      <section>
        <NetworkRosterCard
          snapshot={snapshot}
          activeTab={rosterTab}
          selectedLevel={selectedLevel}
          statusFilter={statusFilter}
          onChangeTab={setRosterTab}
          onChangeStatusFilter={setStatusFilter}
          onClearLevelFilter={() => setSelectedLevel(null)}
          onCopyLink={handleCopyLink}
        />
      </section>

      {/* Share / QR Pass Modal */}
      <InviteActionModal
        mode={inviteModal}
        referralCode={snapshot.member.referralCode}
        referralUrl={snapshot.member.referralUrl}
        onClose={() => setInviteModal(null)}
        onCopyLink={handleCopyLink}
        onToast={showToast}
      />

      {/* Sleek Glass Toast Confirmation */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="vault-glass-gold vault-shadow-gold fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white sm:right-6 sm:bottom-6"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </TeamShell>
  );
}
