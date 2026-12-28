import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, RefreshCw } from 'lucide-react';
import {
  DarkGlassButton,
  VaultActionModal,
  type ModalActionType,
} from '../../components/VaultPrimitives';
import { formatUsd } from '../../data/dashboardMock';
import { DualWalletHero } from './components/DualWalletHero';
import { IncomeLedgerCard } from './components/IncomeLedgerCard';
import { IncomeShell } from './components/IncomeShell';
import { IncomeSummaryBar } from './components/IncomeSummaryBar';
import { StreamBreakdownBento } from './components/StreamBreakdownBento';
import {
  createEmptyIncomeSnapshot,
  createPopulatedIncomeSnapshot,
} from './data/mockData';
import type {
  IncomeNavKey,
  IncomeSnapshot,
  IncomeStreamSummary,
  LedgerEntry,
  LedgerEntryType,
  QuickCategory,
  TimeframeKey,
  WalletScope,
} from './types';

interface IncomePageProps {
  onNavigate?: (key: IncomeNavKey) => void;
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
    body += chars[(Math.floor(Date.now() / 17) + i * 13) % chars.length];
  }
  return `0x${body}`;
}

export default function IncomePage({ onNavigate }: IncomePageProps) {
  const [snapshot, setSnapshot] = useState<IncomeSnapshot>(() =>
    createPopulatedIncomeSnapshot()
  );
  const [walletScope, setWalletScope] = useState<WalletScope>('all');
  const [quickCategory, setQuickCategory] = useState<QuickCategory>('all');
  const [selectedType, setSelectedType] = useState<'All types' | LedgerEntryType>('All types');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [timeframe, setTimeframe] = useState<TimeframeKey>('7D');
  const [modalAction, setModalAction] = useState<ModalActionType | null>(null);
  const [roiTickKey, setRoiTickKey] = useState(0);
  const [microTick, setMicroTick] = useState(14);
  const [mainBurstId, setMainBurstId] = useState(0);
  const [roiBurstId, setRoiBurstId] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [lastSyncedLabel, setLastSyncedLabel] = useState('Just now');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Live Money-in-Motion accrual on ROI Wallet in populated mode
  useEffect(() => {
    if (snapshot.mode !== 'populated') return;
    const id = window.setInterval(() => {
      setMicroTick((m) => (m + 19) % 100);
      setSnapshot((prev) => {
        if (prev.mode !== 'populated') return prev;
        if (prev.roiCap.earnedUsd >= prev.roiCap.capUsd) return prev;
        const delta = 0.01;
        return {
          ...prev,
          wallets: {
            ...prev.wallets,
            roiWalletUsd: Number((prev.wallets.roiWalletUsd + delta).toFixed(2)),
          },
          summary: {
            ...prev.summary,
            totalEarnedUsd: Number((prev.summary.totalEarnedUsd + delta).toFixed(2)),
          },
          roiCap: {
            ...prev.roiCap,
            earnedUsd: Number((prev.roiCap.earnedUsd + delta).toFixed(2)),
          },
          todayVelocityUsd: Number((prev.todayVelocityUsd + delta).toFixed(2)),
        };
      });
      setRoiTickKey((k) => k + 1);
    }, 3200);
    return () => window.clearInterval(id);
  }, [snapshot.mode]);

  const filteredEntries = useMemo(() => {
    if (fromDate && toDate && fromDate > toDate) return [];
    return snapshot.entries.filter((entry) => {
      if (walletScope === 'main' && entry.wallet !== 'Main') return false;
      if (walletScope === 'roi' && entry.wallet !== 'ROI') return false;
      if (quickCategory !== 'all' && entry.category !== quickCategory) return false;
      if (selectedType !== 'All types' && entry.type !== selectedType) return false;
      if (fromDate && entry.dateIso < fromDate) return false;
      if (toDate && entry.dateIso > toDate) return false;
      return true;
    });
  }, [snapshot.entries, walletScope, quickCategory, selectedType, fromDate, toDate]);

  const handleNav = (key: IncomeNavKey) => {
    if (key === 'Income') return;
    if (
      (key === 'Dashboard' ||
        key === 'Offers' ||
        key === 'Team' ||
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
          ? createEmptyIncomeSnapshot()
          : createPopulatedIncomeSnapshot();
      showToast(
        next.mode === 'populated'
          ? 'Showing populated dual-wallet income preview'
          : 'Showing empty $0.00 state'
      );
      return next;
    });
    handleResetFilters(false);
    setRoiTickKey((k) => k + 1);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setLastSyncedLabel(formatSyncTime(new Date()));
      setRoiTickKey((k) => k + 1);
      showToast('Dual-wallet balances and ledger synced');
    }, 600);
  };

  const handleResetFilters = (announce = true) => {
    setWalletScope('all');
    setQuickCategory('all');
    setSelectedType('All types');
    setFromDate('');
    setToDate('');
    if (announce) showToast('Ledger filters cleared');
  };

  const handleSelectStream = (stream: IncomeStreamSummary) => {
    const nextType: 'All types' | LedgerEntryType =
      stream.filterType === 'all' ? 'All types' : stream.filterType;
    if (selectedType === nextType) {
      setSelectedType('All types');
      setQuickCategory('all');
      showToast('Stream filter cleared');
      return;
    }
    setWalletScope('all');
    setQuickCategory('all');
    setSelectedType(nextType);
    showToast(`Filtered ledger to ${stream.label}`);
  };

  const handleCopyHash = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
    } catch {
      // Clipboard fallback
    }
    showToast('Transaction hash copied to clipboard');
  };

  const handleWithdrawConfirm = (type: ModalActionType, amount: number) => {
    const now = new Date();
    const dateIso = now.toISOString().slice(0, 10);
    const ts = `${now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })} • ${formatSyncTime(now).slice(0, 5)} UTC`;

    if (type === 'withdraw-main') {
      const entry: LedgerEntry = {
        id: `led-w-main-${Date.now()}`,
        dateIso,
        timestampLabel: ts,
        type: 'Withdrawal',
        category: 'bonus',
        wallet: 'Main',
        txHash: makeMockTxHash(),
        status: 'Pending',
        amountUsd: -amount,
        note: 'Queued Main Wallet payout request',
      };
      setSnapshot((prev) => ({
        ...prev,
        wallets: {
          ...prev.wallets,
          mainWalletUsd: Math.max(0, Number((prev.wallets.mainWalletUsd - amount).toFixed(2))),
        },
        summary: {
          ...prev.summary,
          pendingWithdrawalsUsd: Number((prev.summary.pendingWithdrawalsUsd + amount).toFixed(2)),
        },
        entries: [entry, ...prev.entries],
      }));
      setMainBurstId((id) => id + 1);
      showToast(`Main Wallet withdrawal hold placed: ${formatUsd(amount)}`);
      return;
    }

    if (type === 'withdraw-roi') {
      const entry: LedgerEntry = {
        id: `led-w-roi-${Date.now()}`,
        dateIso,
        timestampLabel: ts,
        type: 'Withdrawal',
        category: 'roi',
        wallet: 'ROI',
        txHash: makeMockTxHash(),
        status: 'Pending',
        amountUsd: -amount,
        note: 'Queued ROI Wallet payout request',
      };
      setSnapshot((prev) => ({
        ...prev,
        wallets: {
          ...prev.wallets,
          roiWalletUsd: Math.max(0, Number((prev.wallets.roiWalletUsd - amount).toFixed(2))),
        },
        summary: {
          ...prev.summary,
          pendingWithdrawalsUsd: Number((prev.summary.pendingWithdrawalsUsd + amount).toFixed(2)),
        },
        entries: [entry, ...prev.entries],
      }));
      setRoiBurstId((id) => id + 1);
      setRoiTickKey((k) => k + 1);
      showToast(`ROI Wallet withdrawal hold placed: ${formatUsd(amount)}`);
    }
  };

  return (
    <IncomeShell
      member={snapshot.member}
      onNavigate={handleNav}
      onSignOut={() => showToast('Sign out intercepted in Income preview')}
    >
      {/* Utility Header Row */}
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[34px]">
            Income
          </h1>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Dual-wallet earnings, stream momentum, and your verifiable payout ledger.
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
                ? 'LEDGER POPULATED'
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

      {/* Row 1 — Dominant Dual-Wallet Hero (MAIN left | ROI right per 03-income spec) */}
      <section>
        <DualWalletHero
          snapshot={snapshot}
          roiTickKey={roiTickKey}
          microDigits={String(microTick).padStart(2, '0')}
          mainBurstId={mainBurstId}
          roiBurstId={roiBurstId}
          onWithdrawMain={() => setModalAction('withdraw-main')}
          onWithdrawRoi={() => setModalAction('withdraw-roi')}
        />
      </section>

      {/* Row 2 — Full-Width Summary Strip + ROI 200% Cap */}
      <section>
        <IncomeSummaryBar snapshot={snapshot} tickKey={roiTickKey} />
      </section>

      {/* Row 3 — Asymmetric 7/5 Earnings Velocity Chart & Clickable Stream Tiles */}
      <section>
        <StreamBreakdownBento
          snapshot={snapshot}
          timeframe={timeframe}
          selectedType={selectedType}
          onChangeTimeframe={setTimeframe}
          onSelectStream={handleSelectStream}
        />
      </section>

      {/* Row 4 — Filterable Verifiable Ledger */}
      <section>
        <IncomeLedgerCard
          entries={filteredEntries}
          walletScope={walletScope}
          quickCategory={quickCategory}
          selectedType={selectedType}
          fromDate={fromDate}
          toDate={toDate}
          onChangeWalletScope={setWalletScope}
          onChangeQuickCategory={setQuickCategory}
          onChangeType={setSelectedType}
          onChangeFromDate={setFromDate}
          onChangeToDate={setToDate}
          onResetFilters={() => handleResetFilters(true)}
          onCopyHash={handleCopyHash}
        />
      </section>

      {/* Shared V1 Withdrawal Action Modal */}
      <VaultActionModal
        action={modalAction}
        availableRoi={snapshot.wallets.roiWalletUsd}
        availableMain={snapshot.wallets.mainWalletUsd}
        onClose={() => setModalAction(null)}
        onConfirm={handleWithdrawConfirm}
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
    </IncomeShell>
  );
}
