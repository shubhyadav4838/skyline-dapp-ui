import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, RefreshCw } from 'lucide-react';
import { DarkGlassButton } from '../../components/VaultPrimitives';
import { formatUsd } from '../../data/dashboardMock';
import { PayoutBentoSummary } from './components/PayoutBentoSummary';
import { PayoutsShell } from './components/PayoutsShell';
import { WalletSelectorRow } from './components/WalletSelectorRow';
import { WithdrawalConfirmModal } from './components/WithdrawalConfirmModal';
import { WithdrawalConsoleHero } from './components/WithdrawalConsoleHero';
import { WithdrawalHistoryCard } from './components/WithdrawalHistoryCard';
import {
  createEmptyPayoutsSnapshot,
  createPopulatedPayoutsSnapshot,
} from './data/mockData';
import type {
  PayoutNavKey,
  PayoutsSnapshot,
  WithdrawalRequestItem,
  WithdrawalStatusFilter,
  WithdrawalWalletType,
} from './types';

interface PayoutsPageProps {
  onNavigate?: (key: PayoutNavKey) => void;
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
  for (let i = 0; i < 64; i += 1) {
    body += chars[(Math.floor(Date.now() / 11) + i * 13) % chars.length];
  }
  return `0x${body}`;
}

export default function PayoutsPage({ onNavigate }: PayoutsPageProps) {
  const [snapshot, setSnapshot] = useState<PayoutsSnapshot>(() =>
    createPopulatedPayoutsSnapshot()
  );
  const [selectedWallet, setSelectedWallet] = useState<WithdrawalWalletType>('roi');
  const [amountInput, setAmountInput] = useState('100.00');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [burstId, setBurstId] = useState(0);
  const [tickKey, setTickKey] = useState(0);
  const [settlementPulseWallet, setSettlementPulseWallet] =
    useState<WithdrawalWalletType | null>(null);
  const [statusFilter, setStatusFilter] = useState<WithdrawalStatusFilter>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [lastSyncedLabel, setLastSyncedLabel] = useState('Just now');
  const [toast, setToast] = useState<string | null>(null);

  const historyRef = useRef<HTMLElement | null>(null);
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

  const activeBalanceUsd =
    selectedWallet === 'roi'
      ? snapshot.roiWalletBalanceUsd
      : snapshot.mainWalletBalanceUsd;

  const roiHoldUsd = Number(
    snapshot.requests
      .filter((r) => r.wallet === 'roi' && r.status === 'pending')
      .reduce((acc, r) => acc + r.amountUsd, 0)
      .toFixed(2)
  );
  const mainHoldUsd = Number(
    snapshot.requests
      .filter((r) => r.wallet === 'main' && r.status === 'pending')
      .reduce((acc, r) => acc + r.amountUsd, 0)
      .toFixed(2)
  );

  const parsedAmount = Number(amountInput.replace(/,/g, '').trim()) || 0;

  const handleNav = (key: PayoutNavKey) => {
    if (key === 'Payouts') return;
    if (
      (key === 'Dashboard' ||
        key === 'Offers' ||
        key === 'Team' ||
        key === 'Income' ||
        key === 'Activations' ||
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
          ? createEmptyPayoutsSnapshot()
          : createPopulatedPayoutsSnapshot();
      setAmountInput(next.mode === 'populated' ? '100.00' : '');
      setStatusFilter('all');
      showToast(
        next.mode === 'populated'
          ? 'Showing active balances & payout history'
          : 'Showing empty payout state ($0.00 balances)'
      );
      return next;
    });
    setTickKey((k) => k + 1);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    scheduleTimeout(() => {
      setRefreshing(false);
      setLastSyncedLabel(formatSyncTime(new Date()));
      setTickKey((k) => k + 1);
      showToast('Wallet balances, payout rules, and history synced');
    }, 500);
  };

  const handleSelectWallet = (wallet: WithdrawalWalletType) => {
    setSelectedWallet(wallet);
    if (snapshot.mode === 'populated') {
      const targetBal =
        wallet === 'roi'
          ? snapshot.roiWalletBalanceUsd
          : snapshot.mainWalletBalanceUsd;
      const currentNum = Number(amountInput.replace(/,/g, '').trim()) || 0;
      if (currentNum > targetBal) {
        setAmountInput(targetBal > 0 ? targetBal.toFixed(2) : '');
      }
    }
  };

  const handleConfirmWithdrawal = () => {
    const minRequired =
      selectedWallet === 'roi'
        ? snapshot.rules.minRoiWithdrawalUsd
        : snapshot.rules.minMainWithdrawalUsd;
    if (parsedAmount < minRequired || parsedAmount > activeBalanceUsd + 0.0001) {
      setConfirmOpen(false);
      return;
    }

    setSubmitting(true);
    const submitWallet = selectedWallet;
    const submitAmount = Number(parsedAmount.toFixed(2));

    scheduleTimeout(() => {
      const now = new Date();
      const dateIso = now.toISOString().slice(0, 10);
      const timeUtc = formatSyncTime(now).slice(0, 5);
      const dateDisplay = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const reqId = `WD-${4100 + Math.floor(Math.random() * 890)}`;
      const feeUsd = Number(
        ((submitAmount * snapshot.rules.processingFeePercent) / 100).toFixed(2)
      );
      const netReceivedUsd = Number((submitAmount - feeUsd).toFixed(2));

      const newRequest: WithdrawalRequestItem = {
        id: reqId,
        wallet: submitWallet,
        amountUsd: submitAmount,
        feeUsd,
        netReceivedUsd,
        destinationWallet: snapshot.savedPayoutWallet,
        networkLabel: 'EVM • On-Chain',
        dateIso,
        timestampLabel: `${dateDisplay} • ${timeUtc} UTC`,
        status: 'pending',
        stage: 'submitted',
        txHash: makeMockTxHash(),
        statusNote: 'Hold placed • Queued for verification — do not retry',
        etaLabel: 'Est. 15–45 min remaining',
      };

      setSnapshot((prev) => ({
        ...prev,
        roiWalletBalanceUsd:
          submitWallet === 'roi'
            ? Math.max(0, Number((prev.roiWalletBalanceUsd - submitAmount).toFixed(2)))
            : prev.roiWalletBalanceUsd,
        mainWalletBalanceUsd:
          submitWallet === 'main'
            ? Math.max(0, Number((prev.mainWalletBalanceUsd - submitAmount).toFixed(2)))
            : prev.mainWalletBalanceUsd,
        pendingWithdrawalsUsd: Number(
          (prev.pendingWithdrawalsUsd + submitAmount).toFixed(2)
        ),
        requests: [newRequest, ...prev.requests],
      }));

      setSubmitting(false);
      setConfirmOpen(false);
      setBurstId((id) => id + 1);
      setTickKey((k) => k + 1);
      setSettlementPulseWallet(submitWallet);
      setStatusFilter('all');
      setAmountInput('');
      showToast(
        `${formatUsd(submitAmount)} ${submitWallet === 'roi' ? 'ROI' : 'Main'} withdrawal placed on hold`
      );

      scheduleTimeout(() => {
        setSettlementPulseWallet(null);
      }, 1800);

      // Advance live status from Submitted → Verifying so user sees progress
      scheduleTimeout(() => {
        setSnapshot((prev) => ({
          ...prev,
          requests: prev.requests.map((r) =>
            r.id === reqId && r.status === 'pending' && r.stage === 'submitted'
              ? {
                  ...r,
                  stage: 'verifying',
                  statusNote: 'Funds reserved • Admin reviewing on-chain dispatch',
                }
              : r
          ),
        }));
      }, 1600);
    }, 420);
  };

  const handleSimulateSettle = (requestId: string) => {
    const target = snapshot.requests.find(
      (r) => r.id === requestId && r.status === 'pending'
    );
    if (!target) return;

    setSnapshot((prev) => {
      const nextWithdrawn = Number(
        (prev.totalWithdrawnUsd + target.amountUsd).toFixed(2)
      );
      return {
        ...prev,
        totalWithdrawnUsd: nextWithdrawn,
        pendingWithdrawalsUsd: Math.max(
          0,
          Number((prev.pendingWithdrawalsUsd - target.amountUsd).toFixed(2))
        ),
        withdrawnTrend: [...prev.withdrawnTrend.slice(1), nextWithdrawn],
        requests: prev.requests.map((r) =>
          r.id === requestId
            ? {
                ...r,
                status: 'approved',
                stage: 'settled',
                statusNote: 'Approved & settled on-chain • Zero fee deducted',
              }
            : r
        ),
      };
    });

    setBurstId((id) => id + 1);
    setTickKey((k) => k + 1);
    showToast(
      `Payout ${target.id} settled on-chain (${formatUsd(target.netReceivedUsd)})`
    );
  };

  const handleCopyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard fallback in non-HTTPS contexts
    }
    showToast(label);
  };

  const handleViewPending = () => {
    setStatusFilter('pending');
    historyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PayoutsShell
      member={snapshot.member}
      onNavigate={handleNav}
      onSignOut={() => showToast('Sign out intercepted in Payouts preview')}
    >
      {/* 8. PageHeader — Exact verbatim H1 & 2-line subtitle from COMPONENTS.md */}
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[34px]">
            Payouts
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
            Withdraw from your two separate wallets. Requests are reviewed by an
            administrator and paid on-chain.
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
            title="Switch between Active Payouts preview and Empty State"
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
              {snapshot.mode === 'populated' ? 'ACTIVE PAYOUTS' : 'EMPTY STATE'}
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

      {/* Row 1 — Symmetric Dual-Wallet Selector Row */}
      <WalletSelectorRow
        selectedWallet={selectedWallet}
        roiBalanceUsd={snapshot.roiWalletBalanceUsd}
        mainBalanceUsd={snapshot.mainWalletBalanceUsd}
        roiHoldUsd={roiHoldUsd}
        mainHoldUsd={mainHoldUsd}
        minRoiUsd={snapshot.rules.minRoiWithdrawalUsd}
        minMainUsd={snapshot.rules.minMainWithdrawalUsd}
        tickKey={tickKey}
        settlementPulseWallet={settlementPulseWallet}
        onSelectWallet={handleSelectWallet}
      />

      {/* Row 2 — Asymmetric 7/5 Withdrawal Console & Rules */}
      <WithdrawalConsoleHero
        selectedWallet={selectedWallet}
        availableBalanceUsd={activeBalanceUsd}
        amountInput={amountInput}
        savedPayoutWallet={snapshot.savedPayoutWallet}
        rules={snapshot.rules}
        burstId={burstId}
        tickKey={tickKey}
        onSelectWallet={handleSelectWallet}
        onChangeAmount={setAmountInput}
        onRequestReview={() => setConfirmOpen(true)}
        onChangePayoutWallet={() => {
          if (onNavigate) {
            onNavigate('Profile');
            return;
          }
          showToast('Payout wallet updates are managed in Profile → PAYOUT WALLET');
        }}
        onCopyAddress={(addr) =>
          handleCopyText(addr, 'Payout wallet address copied to clipboard')
        }
      />

      {/* Row 3 — Crisp 2-Column Bento Summary Tiles */}
      <PayoutBentoSummary
        snapshot={snapshot}
        tickKey={tickKey}
        onViewPending={handleViewPending}
      />

      {/* Row 4 — Full-Width Filterable Withdrawal History Ledger */}
      <WithdrawalHistoryCard
        sectionRef={historyRef}
        requests={snapshot.requests}
        activeFilter={statusFilter}
        onChangeFilter={setStatusFilter}
        onCopyHash={(hash) =>
          handleCopyText(hash, 'Transaction hash copied to clipboard')
        }
        onSimulateSettle={handleSimulateSettle}
      />

      {/* Frosted Glass Review & Confirmation Modal */}
      <WithdrawalConfirmModal
        open={confirmOpen}
        wallet={selectedWallet}
        amountUsd={parsedAmount}
        availableBalanceUsd={activeBalanceUsd}
        destinationWallet={snapshot.savedPayoutWallet}
        rules={snapshot.rules}
        submitting={submitting}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmWithdrawal}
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
    </PayoutsShell>
  );
}
