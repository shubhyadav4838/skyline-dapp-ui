import { useState, type RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { DarkGlassButton, TiltCard } from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import { splitChecksumAddress } from '../data/mockData';
import type {
  SettlementStage,
  WithdrawalRequestItem,
  WithdrawalStatusFilter,
} from '../types';

const FILTER_TABS: Array<{ key: WithdrawalStatusFilter; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'approved', label: 'Approved' },
  { key: 'rejected', label: 'Rejected' },
];

interface WithdrawalHistoryCardProps {
  sectionRef?: RefObject<HTMLElement | null>;
  requests: WithdrawalRequestItem[];
  activeFilter: WithdrawalStatusFilter;
  onChangeFilter: (filter: WithdrawalStatusFilter) => void;
  onCopyHash: (hash: string) => void;
  onSimulateSettle: (requestId: string) => void;
}

function truncateHash(hash: string): string {
  if (!hash) return '—';
  if (hash.length <= 16) return hash;
  return `${hash.slice(0, 6)}...${hash.slice(-6)}`;
}

function SettlementStepper({ stage }: { stage: SettlementStage }) {
  if (stage === 'rejected') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F43F5E]/40 bg-[#F43F5E]/12 px-2.5 py-1 font-mono-num text-[10px] font-bold text-[#F43F5E]">
        <XCircle className="h-3.5 w-3.5 shrink-0" />
        Rejected • Refunded
      </span>
    );
  }

  const activeIndex = stage === 'submitted' ? 0 : stage === 'verifying' ? 1 : 2;
  const steps = ['Submitted', 'Verifying', 'Settled'];

  return (
    <div className="inline-flex flex-col gap-1">
      <div className="flex items-center gap-1.5" aria-label={`Status: ${steps[activeIndex]}`}>
        {steps.map((label, idx) => {
          const isComplete = idx < activeIndex || stage === 'settled';
          const isCurrent = idx === activeIndex && stage !== 'settled';
          return (
            <div key={label} className="flex items-center gap-1">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono-num text-[9px] font-bold tracking-[0.04em] ${
                  isComplete
                    ? 'border-[#10B981]/40 bg-[#10B981]/14 text-[#10B981]'
                    : isCurrent
                      ? 'border-[#F5B942]/50 bg-[#F5B942]/16 text-[#F5B942]'
                      : 'border-slate-700/70 bg-slate-900/70 text-slate-500'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isComplete
                      ? 'bg-[#10B981]'
                      : isCurrent
                        ? 'animate-pulse bg-[#F5B942]'
                        : 'bg-slate-600'
                  }`}
                />
                {label}
              </span>
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`h-px w-2 ${
                    idx < activeIndex || stage === 'settled'
                      ? 'bg-[#10B981]/70'
                      : 'bg-slate-700'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WithdrawalHistoryCard({
  sectionRef,
  requests,
  activeFilter,
  onChangeFilter,
  onCopyHash,
  onSimulateSettle,
}: WithdrawalHistoryCardProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    requests[0]?.id ?? null
  );

  const counts: Record<WithdrawalStatusFilter, number> = {
    all: requests.length,
    pending: requests.filter((r) => r.status === 'pending').length,
    approved: requests.filter((r) => r.status === 'approved').length,
    rejected: requests.filter((r) => r.status === 'rejected').length,
  };

  const filtered =
    activeFilter === 'all'
      ? requests
      : requests.filter((r) => r.status === activeFilter);

  const handleCopy = (row: WithdrawalRequestItem) => {
    if (!row.txHash) return;
    onCopyHash(row.txHash);
    setCopiedId(row.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === row.id ? null : prev));
    }, 1800);
  };

  return (
    <section ref={sectionRef} aria-label="Withdrawal history">
      <TiltCard variant="sapphire" className="p-5 sm:p-6">
        {/* Header Row + StatusFilterTabs */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="vault-gold-title">WITHDRAWAL HISTORY</h2>
            <p className="mt-1 text-xs text-slate-400">
              {filtered.length} request{filtered.length === 1 ? '' : 's'} shown •
              Track every payout from hold to on-chain settlement
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter withdrawal history by status"
            className="flex flex-wrap items-center gap-4"
          >
            {FILTER_TABS.map(({ key, label }) => {
              const isActive = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeFilter(key)}
                  className={`relative cursor-pointer pb-2 text-xs font-semibold transition sm:text-[13px] ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {label}
                    <span
                      className={`font-mono-num rounded-full px-1.5 py-0.5 text-[10px] ${
                        isActive
                          ? 'bg-[#F5B942]/18 text-[#F5B942]'
                          : 'bg-slate-800/90 text-slate-500'
                      }`}
                    >
                      {counts[key]}
                    </span>
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="payout-history-tab-underline"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#F5B942] shadow-[0_0_10px_rgba(245,185,66,0.75)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State (exact verbatim copy from COMPONENTS.md) */}
        {filtered.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-700/85 bg-[#071122]/75 px-5 py-12 text-center">
            <p className="text-sm font-bold text-white">No withdrawal requests</p>
            <p className="mt-1.5 text-xs text-slate-400">
              Submitted requests and their status appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop 6-Column Aligned Table (>= 768px) */}
            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-800/90 font-mono-num text-[10px] font-bold tracking-[0.12em] text-slate-500 uppercase">
                    <th className="py-3 pr-3">Request &amp; Date</th>
                    <th className="px-3 py-3">Wallet</th>
                    <th className="px-3 py-3">Gross / Fee / Net</th>
                    <th className="px-3 py-3">Destination</th>
                    <th className="px-3 py-3">Settlement Status</th>
                    <th className="py-3 pl-3 text-right">TX Hash / Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs">
                  {filtered.map((row) => {
                    const dest = splitChecksumAddress(row.destinationWallet);
                    const isCopied = copiedId === row.id;

                    return (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="py-3.5 pr-3 align-middle">
                          <div className="font-mono-num font-bold text-white">
                            {row.id}
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-400">
                            {row.timestampLabel}
                          </div>
                        </td>

                        <td className="px-3 py-3.5 align-middle">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono-num text-[10px] font-bold uppercase ${
                              row.wallet === 'roi'
                                ? 'border-[#38D4FF]/35 bg-[#38D4FF]/10 text-[#38D4FF]'
                                : 'border-[#F5B942]/35 bg-[#F5B942]/10 text-[#F5B942]'
                            }`}
                          >
                            {row.wallet === 'roi' ? 'ROI Wallet' : 'Main Wallet'}
                          </span>
                        </td>

                        <td className="px-3 py-3.5 align-middle">
                          <div className="font-mono-num text-sm font-bold text-[#10B981]">
                            {formatUsd(row.netReceivedUsd)}
                          </div>
                          <div className="font-mono-num mt-0.5 text-[10px] text-slate-400">
                            Gross {formatUsd(row.amountUsd)} • Fee {formatUsd(row.feeUsd)}
                          </div>
                        </td>

                        <td className="px-3 py-3.5 align-middle">
                          <div className="font-mono-num text-[11px] text-slate-300">
                            <span className="font-bold text-[#F5B942]">{dest.head}</span>
                            <span className="text-slate-500">...</span>
                            <span className="font-bold text-[#F5B942]">{dest.tail}</span>
                          </div>
                          <div className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-500">
                            <ShieldCheck className="h-3 w-3 text-[#38D4FF]" />
                            {row.networkLabel}
                          </div>
                        </td>

                        <td className="px-3 py-3.5 align-middle">
                          <SettlementStepper stage={row.stage} />
                          <p className="mt-1 max-w-[240px] text-[11px] text-slate-400">
                            {row.statusNote}
                          </p>
                        </td>

                        <td className="py-3.5 pl-3 text-right align-middle">
                          <div className="inline-flex flex-col items-end gap-1.5">
                            {row.txHash ? (
                              <button
                                type="button"
                                onClick={() => handleCopy(row)}
                                aria-label={`Copy TX hash for ${row.id}`}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#081326] px-2.5 py-1.5 font-mono-num text-[11px] text-slate-200 transition hover:border-[#F5B942]/50 hover:text-white"
                              >
                                <span>{truncateHash(row.txHash)}</span>
                                {isCopied ? (
                                  <Check className="h-3.5 w-3.5 text-[#10B981]" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5 text-[#F5B942]" />
                                )}
                              </button>
                            ) : (
                              <span className="font-mono-num text-[11px] text-slate-500">
                                No hash (refunded)
                              </span>
                            )}

                            {row.status === 'pending' && (
                              <DarkGlassButton
                                size="sm"
                                onClick={() => onSimulateSettle(row.id)}
                                className="px-2.5 py-1 text-[10px]"
                              >
                                <CheckCircle2 className="h-3 w-3 text-[#10B981]" />
                                Simulate Settle
                              </DarkGlassButton>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Expandable Stacked 3D Glass Receipt Cards (< 768px) */}
            <div className="mt-4 space-y-3 md:hidden">
              {filtered.map((row) => {
                const isExpanded = expandedId === row.id;
                const dest = splitChecksumAddress(row.destinationWallet);
                const isCopied = copiedId === row.id;

                return (
                  <div
                    key={row.id}
                    className="vault-titanium vault-noise rounded-xl p-3.5"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : row.id)
                      }
                      aria-expanded={isExpanded}
                      className="relative z-10 flex w-full cursor-pointer items-center justify-between gap-2 text-left"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-num text-base font-bold text-[#10B981]">
                            {formatUsd(row.netReceivedUsd)}
                          </span>
                          <span
                            className={`rounded-full border px-2 py-0.5 font-mono-num text-[9px] font-bold uppercase ${
                              row.wallet === 'roi'
                                ? 'border-[#38D4FF]/35 bg-[#38D4FF]/10 text-[#38D4FF]'
                                : 'border-[#F5B942]/35 bg-[#F5B942]/10 text-[#F5B942]'
                            }`}
                          >
                            {row.wallet === 'roi' ? 'ROI' : 'Main'}
                          </span>
                        </div>
                        <p className="mt-1 font-mono-num text-[11px] text-slate-400">
                          {row.id} • {row.timestampLabel}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono-num text-[9px] font-bold uppercase ${
                            row.status === 'approved'
                              ? 'border-[#10B981]/40 bg-[#10B981]/14 text-[#10B981]'
                              : row.status === 'rejected'
                                ? 'border-[#F43F5E]/40 bg-[#F43F5E]/12 text-[#F43F5E]'
                                : 'border-[#F5B942]/45 bg-[#F5B942]/16 text-[#F5B942]'
                          }`}
                        >
                          {row.status === 'approved'
                            ? 'Settled'
                            : row.status === 'rejected'
                              ? 'Refunded'
                              : row.stage === 'verifying'
                                ? 'Verifying'
                                : 'Submitted'}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-400 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="relative z-10 overflow-hidden"
                        >
                          <div className="mt-3 space-y-3 border-t border-slate-800 pt-3 text-xs">
                            <SettlementStepper stage={row.stage} />

                            <p className="text-[11px] text-slate-400">
                              {row.statusNote}
                            </p>

                            <div className="grid grid-cols-2 gap-2 rounded-lg border border-slate-800 bg-[#050C1A]/85 p-2.5">
                              <div>
                                <span className="text-[10px] text-slate-500">
                                  Gross Amount
                                </span>
                                <p className="font-mono-num font-semibold text-white">
                                  {formatUsd(row.amountUsd)}
                                </p>
                              </div>
                              <div>
                                <span className="text-[10px] text-slate-500">
                                  Fee (0%)
                                </span>
                                <p className="font-mono-num font-semibold text-[#10B981]">
                                  {formatUsd(row.feeUsd)}
                                </p>
                              </div>
                              <div className="col-span-2 border-t border-slate-800/80 pt-2">
                                <span className="text-[10px] text-slate-500">
                                  Destination ({row.networkLabel})
                                </span>
                                <p className="font-mono-num text-[11px]">
                                  <span className="font-bold text-[#F5B942]">
                                    {dest.head}
                                  </span>
                                  <span className="text-slate-500">...</span>
                                  <span className="font-bold text-[#F5B942]">
                                    {dest.tail}
                                  </span>
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              {row.txHash && (
                                <button
                                  type="button"
                                  onClick={() => handleCopy(row)}
                                  className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#081326] px-3 font-mono-num text-[11px] font-semibold text-slate-200 transition hover:border-[#F5B942]/50"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                                      <span className="text-[#10B981]">
                                        TX Hash Copied
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3.5 w-3.5 text-[#F5B942]" />
                                      <span>Copy TX {truncateHash(row.txHash)}</span>
                                    </>
                                  )}
                                </button>
                              )}

                              {row.status === 'pending' && (
                                <DarkGlassButton
                                  size="sm"
                                  onClick={() => onSimulateSettle(row.id)}
                                  className="min-h-[40px] flex-1"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                                  Simulate Settle
                                </DarkGlassButton>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </TiltCard>
    </section>
  );
}
