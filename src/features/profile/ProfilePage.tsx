import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, RefreshCw } from 'lucide-react';
import { DarkGlassButton } from '../../components/VaultPrimitives';
import { PayoutWalletCard } from './components/PayoutWalletCard';
import { ProfileConfirmModal } from './components/ProfileConfirmModal';
import { ProfileIdentityHero } from './components/ProfileIdentityHero';
import { ProfileShell } from './components/ProfileShell';
import { ProfileStandingGrid } from './components/ProfileStandingGrid';
import { SecurityPreferencesCard } from './components/SecurityPreferencesCard';
import {
  computeSecurityScore,
  createActiveProfileSnapshot,
  createInactiveProfileSnapshot,
  deriveInitials,
  truncateEvmAddress,
} from './data/mockData';
import type {
  ProfileConfirmAction,
  ProfileNavKey,
  ProfileSnapshot,
  SecurityPreferences,
} from './types';

interface ProfilePageProps {
  onNavigate?: (key: ProfileNavKey) => void;
}

function formatSyncTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export default function ProfilePage({ onNavigate }: ProfilePageProps) {
  const [snapshot, setSnapshot] = useState<ProfileSnapshot>(() =>
    createActiveProfileSnapshot()
  );
  const [newWalletInput, setNewWalletInput] = useState('');
  const [confirmAction, setConfirmAction] = useState<ProfileConfirmAction>(null);
  const [submittingModal, setSubmittingModal] = useState(false);
  const [burstId, setBurstId] = useState(0);
  const [tickKey, setTickKey] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [lastSyncedLabel, setLastSyncedLabel] = useState('Just now');
  const [toast, setToast] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);

  const scheduleTimeout = (cb: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      cb();
    }, ms);
    timersRef.current.push(id);
    return id;
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const showToast = (message: string) => setToast(message);

  const { score: securityScore, checks: securityChecks } = useMemo(
    () => computeSecurityScore(snapshot),
    [snapshot]
  );

  const handleNav = (key: ProfileNavKey) => {
    if (key === 'Profile') return;
    if (onNavigate) {
      onNavigate(key);
      return;
    }
    showToast(`${key} navigation is active inside the full app shell`);
  };

  const handleToggleMode = () => {
    setSnapshot((prev) => {
      const next =
        prev.mode === 'active'
          ? createInactiveProfileSnapshot()
          : createActiveProfileSnapshot();
      // Preserve any customized name/email/payout wallet across preview toggles
      const merged: ProfileSnapshot = {
        ...next,
        name: prev.name,
        initials: prev.initials,
        email: prev.email,
        currentPayoutWallet: prev.currentPayoutWallet,
      };
      showToast(
        merged.mode === 'active'
          ? 'Showing Active Member standing & safeguards'
          : 'Showing Inactive Member state (Not yet activated, $0.00)'
      );
      return merged;
    });
    setTickKey((k) => k + 1);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    scheduleTimeout(() => {
      setRefreshing(false);
      setLastSyncedLabel(formatSyncTime(new Date()));
      setTickKey((k) => k + 1);
      showToast('Profile details, plan standing, and payout wallet synced');
    }, 450);
  };

  const handleSaveAccountDetails = (next: { name: string; email: string }) => {
    const nextInitials = deriveInitials(next.name);
    setSnapshot((prev) => ({
      ...prev,
      name: next.name,
      initials: nextInitials,
      email: next.email,
    }));
    showToast(`Profile updated for ${next.name}`);
  };

  const handleTogglePreference = (key: keyof SecurityPreferences) => {
    setSnapshot((prev) => {
      const nextValue = !prev.preferences[key];
      const labels: Record<keyof SecurityPreferences, string> = {
        payoutChangeLock: 'Payout Address Change Lock',
        payoutAlerts: 'On-Chain Payout Alerts',
        referralDigest: 'Referral & Activation Digest',
      };
      showToast(`${labels[key]} ${nextValue ? 'enabled' : 'disabled'}`);
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          [key]: nextValue,
        },
      };
    });
  };

  const handleConfirmModal = () => {
    if (!confirmAction) return;

    if (confirmAction.kind === 'sign-out') {
      setConfirmAction(null);
      showToast('Sign out confirmed (intercepted in Profile preview)');
      return;
    }

    const updatedAddress = confirmAction.newAddress;
    setSubmittingModal(true);
    scheduleTimeout(() => {
      setSnapshot((prev) => ({
        ...prev,
        currentPayoutWallet: updatedAddress,
      }));
      setNewWalletInput('');
      setSubmittingModal(false);
      setConfirmAction(null);
      setBurstId((id) => id + 1);
      setLastSyncedLabel(formatSyncTime(new Date()));
      showToast(
        `Payout wallet updated to ${truncateEvmAddress(updatedAddress, 6, 4)}`
      );
    }, 360);
  };

  return (
    <ProfileShell
      member={{
        name: snapshot.name,
        initials: snapshot.initials,
        tierLabel: snapshot.tierLabel,
      }}
      onNavigate={handleNav}
      onRequestSignOut={() => setConfirmAction({ kind: 'sign-out' })}
    >
      {/* 8. PageHeader — Verbatim H1 & subtitle from COMPONENTS.md */}
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[34px]">
            Profile
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
            Your wallet-linked account details. There is no password: access is proven by
            signing with your wallet.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-700/60 bg-[#071122]/85 px-3 py-1.5 font-mono-num text-[10px] text-slate-400">
            <Clock className="h-3 w-3 shrink-0 text-[#38D4FF]" />
            <span>Last synced: {lastSyncedLabel}</span>
          </span>

          <button
            type="button"
            onClick={handleToggleMode}
            title="Switch between Active Member view and screenshot Inactive state"
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-mono-num text-[10px] font-semibold tracking-[0.08em] transition sm:text-[11px] ${
              snapshot.mode === 'active'
                ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981] hover:border-[#10B981]/75'
                : 'border-[#F5B942]/40 bg-[#F5B942]/10 text-[#F5B942] hover:border-[#F5B942]/75'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                snapshot.mode === 'active' ? 'bg-[#10B981]' : 'bg-[#F5B942]'
              }`}
            />
            <span>
              {snapshot.mode === 'active' ? 'ACTIVE MEMBER' : 'INACTIVE STATE'}
            </span>
          </button>

          <DarkGlassButton
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
            className="min-h-[44px]"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#F5B942] ${refreshing ? 'animate-spin' : ''}`}
            />
            <span>Refresh</span>
          </DarkGlassButton>
        </div>
      </section>

      {/* Row 1 — Dominant Private Vault VIP Identity Card + Live Security Ring */}
      <ProfileIdentityHero
        snapshot={snapshot}
        securityScore={securityScore}
        securityChecks={securityChecks}
        burstId={burstId}
        onCopied={showToast}
      />

      {/* Row 2 — 2-Column Bento (ACCOUNT + PLAN STANDING) */}
      <ProfileStandingGrid
        snapshot={snapshot}
        tickKey={tickKey}
        onSaveAccountDetails={handleSaveAccountDetails}
        onCopied={showToast}
      />

      {/* Row 3 — Asymmetric 7/5 Protection Zone (PAYOUT WALLET + SECURITY & PREFERENCES) */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <PayoutWalletCard
            currentAddress={snapshot.currentPayoutWallet}
            newAddressInput={newWalletInput}
            onChangeNewAddress={setNewWalletInput}
            onRequestSave={(addr) =>
              setConfirmAction({ kind: 'update-wallet', newAddress: addr })
            }
            onCopied={showToast}
          />
        </div>

        <div className="lg:col-span-5">
          <SecurityPreferencesCard
            securityScore={securityScore}
            referralCode={snapshot.referralCode}
            preferences={snapshot.preferences}
            onTogglePreference={handleTogglePreference}
            onRequestSignOut={() => setConfirmAction({ kind: 'sign-out' })}
          />
        </div>
      </section>

      {/* Positive-Friction Confirmation Modal */}
      <ProfileConfirmModal
        action={confirmAction}
        currentPayoutWallet={snapshot.currentPayoutWallet}
        submitting={submittingModal}
        onClose={() => setConfirmAction(null)}
        onConfirm={handleConfirmModal}
      />

      {/* Frosted Glass Emerald Confirmation Toast */}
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
    </ProfileShell>
  );
}
