import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, RefreshCw } from 'lucide-react';
import { DarkGlassButton } from '../../components/VaultPrimitives';
import { formatUsd } from '../../data/dashboardMock';
import { ActivationBentoSummary } from './components/ActivationBentoSummary';
import { ActivationConfiguratorHero } from './components/ActivationConfiguratorHero';
import { ActivationRequestsCard } from './components/ActivationRequestsCard';
import { ActivationsShell } from './components/ActivationsShell';
import {
  createEmptyActivationSnapshot,
  createPopulatedActivationSnapshot,
  resolveTierName,
} from './data/mockData';
import type {
  ActivationNavKey,
  ActivationRequestItem,
  ActivationSnapshot,
  ActivationStatusFilter,
  ActivationTabKey,
  ActivePackageItem,
} from './types';

interface ActivationsPageProps {
  onNavigate?: (key: ActivationNavKey) => void;
}

function formatSyncTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function makeMockTxHash(): string {
  const chars = '0123456789abcdef';
  let body = '';
  for (let i = 0; i < 40; i += 1) {
    body += chars[(Math.floor(Date.now() / 13) + i * 11) % chars.length];
  }
  return `0x${body}`;
}

export default function ActivationsPage({ onNavigate }: ActivationsPageProps) {
  const [snapshot, setSnapshot] = useState<ActivationSnapshot>(() =>
    createPopulatedActivationSnapshot()
  );
  const [amountInput, setAmountInput] = useState('100.00');
  const [txHash, setTxHash] = useState('');
  const [referenceNote, setReferenceNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [burstId, setBurstId] = useState(0);
  const [tickKey, setTickKey] = useState(0);
  const [activeTab, setActiveTab] = useState<ActivationTabKey>('packages');
  const [statusFilter, setStatusFilter] = useState<ActivationStatusFilter>('All');
  const [refreshing, setRefreshing] = useState(false);
  const [lastSyncedLabel, setLastSyncedLabel] = useState('Just now');
  const [toast, setToast] = useState<string | null>(null);

  const configuratorRef = useRef<HTMLElement | null>(null);

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const handleNav = (key: ActivationNavKey) => {
    if (key === 'Activations') return;
    if (
      (key === 'Dashboard' ||
        key === 'Offers' ||
        key === 'Team' ||
        key === 'Income' ||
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
          ? createEmptyActivationSnapshot()
          : createPopulatedActivationSnapshot();
      setActiveTab(next.mode === 'populated' ? 'packages' : 'history');
      setStatusFilter('All');
      showToast(
        next.mode === 'populated'
          ? 'Showing active packages & activation history'
          : 'Showing empty activation state'
      );
      return next;
    });
    setTickKey((k) => k + 1);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setLastSyncedLabel(formatSyncTime(new Date()));
      setTickKey((k) => k + 1);
      showToast('Activation rules and request queue synced');
    }, 550);
  };

  const handleScrollToForm = (prefillAmount?: number, label?: string) => {
    if (typeof prefillAmount === 'number' && prefillAmount >= snapshot.config.minimumUsd) {
      setAmountInput(prefillAmount.toFixed(2));
      showToast(
        label
          ? `Pre-filled ${formatUsd(prefillAmount)} to top up ${label}`
          : `Pre-filled ${formatUsd(prefillAmount)} for activation`
      );
    }
    configuratorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmitActivation = () => {
    const amountUsd = Number(amountInput.replace(/,/g, '').trim());
    if (
      !Number.isFinite(amountUsd) ||
      amountUsd < snapshot.config.minimumUsd ||
      Math.round(amountUsd * 100) % (snapshot.config.stepUsd * 100) !== 0
    ) {
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const now = new Date();
      const dateIso = now.toISOString().slice(0, 10);
      const timeUtc = formatSyncTime(now).slice(0, 5);
      const dateDisplay = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const reqNum = 2050 + Math.floor(Math.random() * 900);
      const newRequest: ActivationRequestItem = {
        id: `REQ-${reqNum}`,
        dateIso,
        timestampLabel: `${dateDisplay} • ${timeUtc} UTC`,
        amountUsd,
        txHash: txHash.trim() || makeMockTxHash(),
        referenceNote: referenceNote.trim() || 'MANUAL-QUEUE-SUBMISSION',
        status: 'Pending review',
        adminNote: 'Awaiting manual verification (est. 15–45 min)',
        levelIncomeDistributed: false,
      };

      setSnapshot((prev) => ({
        ...prev,
        requests: [newRequest, ...prev.requests],
      }));
      setSubmitting(false);
      setBurstId((id) => id + 1);
      setTxHash('');
      setReferenceNote('');
      setActiveTab('history');
      setStatusFilter('All');
      showToast(
        `Activation request submitted (${formatUsd(amountUsd)}) • Queued for manual review`
      );
    }, 450);
  };

  const handleSimulateApproval = (requestId: string) => {
    const target = snapshot.requests.find(
      (r) => r.id === requestId && r.status === 'Pending review'
    );
    if (!target) return;

    const nowLabel = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const codeSuffix = target.id.replace('REQ-', '');
    const newPkg: ActivePackageItem = {
      id: `pkg-${Date.now()}`,
      code: `SKY-ACT-${codeSuffix}`,
      tierName: resolveTierName(target.amountUsd),
      principalUsd: target.amountUsd,
      dailyRatePct: snapshot.config.dailyRoiPercent,
      dailyYieldUsd: Number(
        (target.amountUsd * (snapshot.config.dailyRoiPercent / 100)).toFixed(2)
      ),
      earnedUsd: 0,
      capUsd: Number((target.amountUsd * snapshot.config.capMultiplier).toFixed(2)),
      remainingDaysEst: Math.round(
        (snapshot.config.capMultiplier * 100) / snapshot.config.dailyRoiPercent
      ),
      activatedDateLabel: nowLabel,
      status: 'Active',
    };

    setSnapshot((prev) => {
      const nextPrincipal = Number((prev.totalPrincipalUsd + target.amountUsd).toFixed(2));
      return {
        ...prev,
        mode: 'populated',
        availableWalletUsd: Math.max(
          0,
          Number((prev.availableWalletUsd - target.amountUsd).toFixed(2))
        ),
        totalPrincipalUsd: nextPrincipal,
        principalTrend: [...prev.principalTrend.slice(1), nextPrincipal],
        activePackages: [newPkg, ...prev.activePackages],
        requests: prev.requests.map((r) =>
          r.id === requestId
            ? {
                ...r,
                status: 'Approved',
                adminNote: 'Credited to principal • L1–L3 sponsor income paid',
                levelIncomeDistributed: true,
              }
            : r
        ),
      };
    });

    setBurstId((id) => id + 1);
    setTickKey((k) => k + 1);
    setActiveTab('packages');
    showToast(
      `Activation approved! +${formatUsd(target.amountUsd)} added to principal & 3-level sponsor income triggered`
    );
  };

  const handleCopyHash = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
    } catch {
      // Clipboard fallback
    }
    showToast('Transaction hash copied to clipboard');
  };

  return (
    <ActivationsShell
      member={snapshot.member}
      onNavigate={handleNav}
      onSignOut={() => showToast('Sign out intercepted in Activations preview')}
    >
      {/* 8. PageHeader — Exact verbatim H1 & 2-line subtitle from COMPONENTS.md */}
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[34px]">
            Activations
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
            Activate your account to start earning. Every approved activation adds to your
            principal and pays level income to your uplines.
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
            title="Switch between Active Packages preview and Empty State"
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
              {snapshot.mode === 'populated' ? 'ACTIVE PACKAGES' : 'EMPTY STATE'}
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

      {/* Row 1 — Asymmetric 7/5 Activation Configurator Hero & How It Works */}
      <ActivationConfiguratorHero
        sectionRef={configuratorRef}
        config={snapshot.config}
        availableWalletUsd={snapshot.availableWalletUsd}
        amountInput={amountInput}
        txHash={txHash}
        referenceNote={referenceNote}
        submitting={submitting}
        burstId={burstId}
        onChangeAmount={setAmountInput}
        onChangeTxHash={setTxHash}
        onChangeReference={setReferenceNote}
        onSubmit={handleSubmitActivation}
      />

      {/* Row 2 — Crisp 2-Column Bento Summary Tiles */}
      <ActivationBentoSummary
        snapshot={snapshot}
        tickKey={tickKey}
        onQuickTopUp={(amt) => handleScrollToForm(amt)}
      />

      {/* Row 3 — Full-Width Active Packages & Activation History Card */}
      <section>
        <ActivationRequestsCard
          activePackages={snapshot.activePackages}
          requests={snapshot.requests}
          activeTab={activeTab}
          statusFilter={statusFilter}
          onChangeTab={setActiveTab}
          onChangeStatusFilter={setStatusFilter}
          onTopUpPackage={(amt, code) => handleScrollToForm(amt, code)}
          onCopyHash={handleCopyHash}
          onSimulateApproval={handleSimulateApproval}
          onScrollToForm={() => handleScrollToForm()}
        />
      </section>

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
    </ActivationsShell>
  );
}
