import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Layers,
  XCircle,
} from 'lucide-react';
import { DarkGlassButton, TiltCard } from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import type {
  ActivationRequestItem,
  ActivationStatus,
  ActivationStatusFilter,
  ActivationTabKey,
  ActivePackageItem,
} from '../types';

interface ActivationRequestsCardProps {
  activePackages: ActivePackageItem[];
  requests: ActivationRequestItem[];
  activeTab: ActivationTabKey;
  statusFilter: ActivationStatusFilter;
  onChangeTab: (tab: ActivationTabKey) => void;
  onChangeStatusFilter: (filter: ActivationStatusFilter) => void;
  onTopUpPackage: (amountUsd: number, code: string) => void;
  onCopyHash: (hash: string) => void;
  onSimulateApproval: (requestId: string) => void;
  onScrollToForm: () => void;
}

const STATUS_FILTERS: ActivationStatusFilter[] = [
  'All',
  'Approved',
  'Pending review',
  'Rejected',
];

function truncateHash(hash: string): string {
  if (!hash) return '—';
  if (hash.length <= 14) return hash;
  return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
}

function StatusPill({ status }: { status: ActivationStatus }) {
  if (status === 'Approved') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-[#10B981]">
        <CheckCircle2 className="h-3 w-3" />
        Approved
      </span>
    );
  }
  if (status === 'Pending review') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#F5B942]/40 bg-[#F5B942]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-[#F5B942]">
        <Clock className="h-3 w-3" />
        Pending review
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[#F43F5E]/40 bg-[#F43F5E]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-[#F43F5E]">
      <XCircle className="h-3 w-3" />
      Rejected
    </span>
  );
}

function CompactCapBar({ percent }: { percent: number }) {
  const segments = 16;
  const clamped = Math.max(0, Math.min(100, percent));
  const filled = clamped <= 0 ? 0 : Math.ceil((clamped / 100) * segments);
  return (
    <div
      className="flex items-center gap-0.5 rounded-lg border border-slate-700/70 bg-[#040916]/95 p-1"
      role="progressbar"
      aria-label="Package ROI cap progress"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {Array.from({ length: segments }).map((_, idx) => {
        const isFilled = idx < filled;
        const isLead = isFilled && idx === filled - 1 && clamped < 100;
        const ratio = (idx + 1) / segments;
        const color =
          ratio > 0.68
            ? 'bg-gradient-to-b from-[#FFE08A] to-[#D4942A] border-[#FFE8A8]/65'
            : 'bg-gradient-to-b from-[#5BE0FF] to-[#007BFF] border-[#7CE6FF]/55';
        return (
          <span
            key={idx}
            className={`h-2.5 flex-1 rounded-[2px] border ${
              isFilled
                ? `${color} ${isLead ? 'energy-lead-pulse' : ''}`
                : 'border-slate-800/80 bg-[#0A1324]'
            }`}
          />
        );
      })}
    </div>
  );
}

export function ActivationRequestsCard({
  activePackages,
  requests,
  activeTab,
  statusFilter,
  onChangeTab,
  onChangeStatusFilter,
  onTopUpPackage,
  onCopyHash,
  onSimulateApproval,
  onScrollToForm,
}: ActivationRequestsCardProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredRequests =
    statusFilter === 'All'
      ? requests
      : requests.filter((r) => r.status === statusFilter);

  const handleCopy = (req: ActivationRequestItem) => {
    if (!req.txHash) return;
    onCopyHash(req.txHash);
    setCopiedId(req.id);
    window.setTimeout(() => {
      setCopiedId((cur) => (cur === req.id ? null : cur));
    }, 1800);
  };

  return (
    <TiltCard variant="sapphire" enableTilt={false} className="p-5 sm:p-6">
      <div className="space-y-5">
        {/* Header + Segmented Tab Switcher */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="vault-gold-title">YOUR ACTIVATION REQUESTS</h2>
            <p className="mt-1 text-xs text-slate-400">
              Monitor live 200% package caps and track manual-review submissions.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Activation views"
            className="inline-flex w-full rounded-xl border border-slate-700/75 bg-[#050C1A]/90 p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'packages'}
              onClick={() => onChangeTab('packages')}
              className={`flex-1 cursor-pointer rounded-lg px-3 py-2 font-mono-num text-[11px] font-bold transition sm:flex-initial ${
                activeTab === 'packages'
                  ? 'border border-[#F5B942]/45 bg-[#F5B942]/16 text-[#FFE4A0]'
                  : 'border border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Active Packages ({activePackages.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'history'}
              onClick={() => onChangeTab('history')}
              className={`flex-1 cursor-pointer rounded-lg px-3 py-2 font-mono-num text-[11px] font-bold transition sm:flex-initial ${
                activeTab === 'history'
                  ? 'border border-[#F5B942]/45 bg-[#F5B942]/16 text-[#FFE4A0]'
                  : 'border border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Activation History ({requests.length})
            </button>
          </div>
        </div>

        {/* Tab 1: Active Packages Momentum Deck */}
        {activeTab === 'packages' && (
          <>
            {activePackages.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700/80 bg-[#071122]/80 px-5 py-10 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-[#0B172B] text-slate-400">
                  <Layers className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-bold text-white">No active packages yet</p>
                <p className="mt-1 text-xs text-slate-400">
                  Submit an activation above to start earning 0.5% daily ROI toward a 200% cap.
                </p>
                <div className="mt-4">
                  <DarkGlassButton size="sm" onClick={onScrollToForm}>
                    <span>Configure your first package</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F5B942]" />
                  </DarkGlassButton>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {activePackages.map((pkg) => {
                  const pct = pkg.capUsd > 0 ? Math.min(100, (pkg.earnedUsd / pkg.capUsd) * 100) : 0;
                  const isNearCap = pkg.status === 'Near Cap' || pct >= 75;
                  return (
                    <article
                      key={pkg.id}
                      className={`vault-titanium vault-noise flex h-full flex-col justify-between gap-4 rounded-xl p-4 transition hover:border-[#F5B942]/45 ${
                        isNearCap ? 'border-[#F5B942]/45' : ''
                      }`}
                    >
                      <div className="relative z-10 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-mono-num text-[11px] font-bold text-[#F5B942]">
                              {pkg.code}
                            </p>
                            <p className="text-sm font-semibold text-white">{pkg.tierName}</p>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono-num text-[10px] font-bold ${
                              isNearCap
                                ? 'border-[#F5B942]/50 bg-[#F5B942]/14 text-[#F5B942]'
                                : 'border-[#10B981]/40 bg-[#10B981]/12 text-[#10B981]'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isNearCap
                                  ? 'animate-pulse bg-[#F5B942]'
                                  : 'bg-[#10B981]'
                              }`}
                            />
                            {isNearCap ? 'Near Cap' : 'Active'}
                          </span>
                        </div>

                        <div className="flex items-end justify-between gap-2">
                          <div>
                            <p className="text-[11px] text-slate-400">Principal</p>
                            <p className="font-mono-num text-xl font-bold text-white">
                              {formatUsd(pkg.principalUsd)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-[11px] text-slate-400">Daily ROI</p>
                            <p className="font-mono-num text-sm font-bold text-[#10B981]">
                              +{formatUsd(pkg.dailyYieldUsd)}/day
                            </p>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-mono-num font-semibold text-slate-300">
                              {pct.toFixed(1)}% of 200% cap
                            </span>
                            <span className="font-mono-num text-slate-400">
                              ~{pkg.remainingDaysEst}d left
                            </span>
                          </div>
                          <CompactCapBar percent={pct} />
                          <div className="font-mono-num flex items-center justify-between text-[10px] text-slate-500">
                            <span>Earned: {formatUsd(pkg.earnedUsd)}</span>
                            <span>Cap: {formatUsd(pkg.capUsd)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-slate-700/60 pt-3">
                        <span className="font-mono-num text-[10px] text-slate-400">
                          Since {pkg.activatedDateLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onTopUpPackage(pkg.principalUsd, pkg.code)}
                          className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono-num text-[11px] font-bold transition active:translate-y-[1px] ${
                            isNearCap
                              ? 'border-[#F5B942]/65 bg-[#F5B942]/18 text-[#FFE4A0] hover:bg-[#F5B942]/28'
                              : 'border-slate-600/80 bg-[#0A162B] text-slate-200 hover:border-[#F5B942]/50 hover:text-white'
                          }`}
                        >
                          <span>{isNearCap ? 'Re-activate' : 'Top Up'}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* Tab 2: Activation History (Desktop Table + Mobile Stacked Cards) */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            {/* Status Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {STATUS_FILTERS.map((filter) => {
                  const active = statusFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => onChangeStatusFilter(filter)}
                      className={`cursor-pointer rounded-full border px-3 py-1 font-mono-num text-[11px] font-semibold transition ${
                        active
                          ? 'border-[#F5B942]/55 bg-[#F5B942]/15 text-[#FFE4A0]'
                          : 'border-slate-700/75 bg-[#061020] text-slate-400 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono-num text-[11px] text-slate-500">
                Showing {filteredRequests.length} of {requests.length}
              </span>
            </div>

            {requests.length === 0 ? (
              /* Verbatim Empty State from COMPONENTS.md #15 */
              <div className="rounded-xl border border-dashed border-slate-700/80 bg-[#071122]/80 px-5 py-10 text-center">
                <p className="text-[15px] font-bold text-white">No activation requests yet</p>
                <p className="mt-1.5 text-xs text-slate-400">
                  Use the form above to submit your first activation.
                </p>
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700/80 bg-[#071122]/80 px-5 py-8 text-center">
                <p className="text-sm font-bold text-white">
                  No requests match "{statusFilter}"
                </p>
                <div className="mt-3">
                  <DarkGlassButton
                    size="sm"
                    onClick={() => onChangeStatusFilter('All')}
                  >
                    Reset filter
                  </DarkGlassButton>
                </div>
              </div>
            ) : (
              <>
                {/* Desktop Aligned 6-Column Table (md+) */}
                <div className="hidden overflow-x-auto rounded-xl border border-slate-800/90 bg-[#050C1B]/70 md:block">
                  <table className="w-full min-w-[760px] text-left">
                    <thead className="border-b border-slate-800 bg-[#071226]/90 font-mono-num text-[10px] font-bold tracking-[0.1em] text-slate-400 uppercase">
                      <tr>
                        <th className="px-4 py-3">Request &amp; Date</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Tx Hash</th>
                        <th className="px-4 py-3">Reference</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Outcome / Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-xs">
                      {filteredRequests.map((req) => (
                        <tr
                          key={req.id}
                          className="transition hover:bg-white/[0.02]"
                        >
                          <td className="px-4 py-3.5">
                            <p className="font-mono-num font-bold text-white">{req.id}</p>
                            <p className="mt-0.5 font-mono-num text-[11px] text-slate-500">
                              {req.timestampLabel}
                            </p>
                          </td>
                          <td className="px-4 py-3.5 font-mono-num text-sm font-bold text-[#F5B942]">
                            {formatUsd(req.amountUsd)}
                          </td>
                          <td className="px-4 py-3.5">
                            {req.txHash ? (
                              <button
                                type="button"
                                onClick={() => handleCopy(req)}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700/70 bg-[#081326] px-2 py-1 font-mono-num text-[11px] text-[#38D4FF] transition hover:border-[#38D4FF]/55"
                                title="Copy transaction hash"
                              >
                                <span>{truncateHash(req.txHash)}</span>
                                {copiedId === req.id ? (
                                  <Check className="h-3 w-3 text-[#10B981]" />
                                ) : (
                                  <Copy className="h-3 w-3 opacity-80" />
                                )}
                              </button>
                            ) : (
                              <span className="font-mono-num text-slate-500">—</span>
                            )}
                          </td>
                          <td className="px-4 py-3.5 text-slate-300">
                            {req.referenceNote || <span className="text-slate-500">—</span>}
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusPill status={req.status} />
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            {req.status === 'Pending review' ? (
                              <button
                                type="button"
                                onClick={() => onSimulateApproval(req.id)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#10B981]/50 bg-[#10B981]/14 px-2.5 py-1.5 font-mono-num text-[10px] font-bold text-[#10B981] transition hover:bg-[#10B981]/24 active:translate-y-[1px]"
                              >
                                <CheckCircle2 className="h-3 w-3" />
                                Simulate Approval
                              </button>
                            ) : (
                              <span className="text-[11px] text-slate-400">
                                {req.adminNote}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked 3D Glass Cards (<768px) */}
                <div className="space-y-3 md:hidden">
                  {filteredRequests.map((req) => (
                    <article
                      key={req.id}
                      className="vault-titanium vault-noise space-y-3 rounded-xl p-4"
                    >
                      <div className="relative z-10 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-mono-num text-xs font-bold text-white">{req.id}</p>
                          <p className="mt-0.5 font-mono-num text-[11px] text-slate-400">
                            {req.timestampLabel}
                          </p>
                        </div>
                        <p className="font-mono-num shrink-0 text-base font-bold text-[#F5B942]">
                          {formatUsd(req.amountUsd)}
                        </p>
                      </div>

                      <div className="relative z-10 flex flex-wrap items-center gap-2">
                        <StatusPill status={req.status} />
                        {req.referenceNote && (
                          <span className="truncate rounded-md border border-slate-700/70 bg-[#071122] px-2 py-0.5 text-[11px] text-slate-300">
                            {req.referenceNote}
                          </span>
                        )}
                      </div>

                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-slate-700/60 pt-2.5">
                        {req.txHash ? (
                          <button
                            type="button"
                            onClick={() => handleCopy(req)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700/70 bg-[#071225] px-2 py-1 font-mono-num text-[11px] text-[#38D4FF]"
                          >
                            <span>{truncateHash(req.txHash)}</span>
                            {copiedId === req.id ? (
                              <Check className="h-3 w-3 text-[#10B981]" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </button>
                        ) : (
                          <span className="font-mono-num text-[11px] text-slate-500">
                            No tx hash
                          </span>
                        )}

                        {req.status === 'Pending review' ? (
                          <button
                            type="button"
                            onClick={() => onSimulateApproval(req.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#10B981]/50 bg-[#10B981]/14 px-2.5 py-1.5 font-mono-num text-[10px] font-bold text-[#10B981]"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            Simulate Approval
                          </button>
                        ) : (
                          <span className="text-[11px] text-slate-400">{req.adminNote}</span>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </TiltCard>
  );
}
