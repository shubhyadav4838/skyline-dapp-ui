import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  FileSpreadsheet,
  RotateCcw,
} from 'lucide-react';
import { TiltCard, VaultMedallion } from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import { LEDGER_TYPE_OPTIONS, truncateTxHash } from '../data/mockData';
import type {
  LedgerEntry,
  LedgerEntryStatus,
  LedgerEntryType,
  QuickCategory,
  WalletScope,
} from '../types';

interface IncomeLedgerCardProps {
  entries: LedgerEntry[];
  walletScope: WalletScope;
  quickCategory: QuickCategory;
  selectedType: 'All types' | LedgerEntryType;
  fromDate: string;
  toDate: string;
  onChangeWalletScope: (scope: WalletScope) => void;
  onChangeQuickCategory: (cat: QuickCategory) => void;
  onChangeType: (type: 'All types' | LedgerEntryType) => void;
  onChangeFromDate: (date: string) => void;
  onChangeToDate: (date: string) => void;
  onResetFilters: () => void;
  onCopyHash: (hash: string) => void;
}

const WALLET_TABS: Array<{ key: WalletScope; label: string }> = [
  { key: 'all', label: 'All wallets' },
  { key: 'main', label: 'Main' },
  { key: 'roi', label: 'ROI' },
];

const QUICK_CATEGORIES: Array<{ key: QuickCategory; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'roi', label: 'ROI' },
  { key: 'team', label: 'Team' },
  { key: 'bonus', label: 'Bonus' },
];

function StatusPill({ status }: { status: LedgerEntryStatus }) {
  if (status === 'Settled') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/38 bg-[#10B981]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#10B981]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
        Settled
      </span>
    );
  }
  if (status === 'Pending') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#F5B942]/38 bg-[#F5B942]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#F5B942]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#F5B942]" />
        Pending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[#38D4FF]/38 bg-[#38D4FF]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#38D4FF]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#38D4FF]" />
      Refunded
    </span>
  );
}

export function IncomeLedgerCard({
  entries,
  walletScope,
  quickCategory,
  selectedType,
  fromDate,
  toDate,
  onChangeWalletScope,
  onChangeQuickCategory,
  onChangeType,
  onChangeFromDate,
  onChangeToDate,
  onResetFilters,
  onCopyHash,
}: IncomeLedgerCardProps) {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const hasActiveFilters =
    walletScope !== 'all' ||
    quickCategory !== 'all' ||
    selectedType !== 'All types' ||
    Boolean(fromDate) ||
    Boolean(toDate);

  const isInvalidRange = Boolean(fromDate && toDate && fromDate > toDate);

  const handleHashClick = (hash: string) => {
    onCopyHash(hash);
    setCopiedHash(hash);
    window.setTimeout(() => {
      setCopiedHash((prev) => (prev === hash ? null : prev));
    }, 1800);
  };

  return (
    <TiltCard variant="sapphire" enableTilt={false} className="p-5 sm:p-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <VaultMedallion size="sm">
              <FileSpreadsheet className="h-3.5 w-3.5" />
            </VaultMedallion>
            <h2 className="vault-gold-title">LEDGER</h2>
            <span className="font-mono-num rounded-full border border-slate-700/60 bg-[#071122]/85 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
              {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F5B942]/35 bg-[#F5B942]/10 px-3 py-1 font-mono-num text-[10px] font-semibold text-[#F5B942] transition hover:bg-[#F5B942]/20"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Filter Toolbar: WalletScopeTabs + Type + From + To (exact 03-income controls) */}
        <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="space-y-3">
            {/* WalletScopeTabs */}
            <div
              className="flex gap-5 overflow-x-auto border-b border-slate-800/80"
              role="tablist"
              aria-label="Wallet scope"
            >
              {WALLET_TABS.map((tab) => {
                const isActive = walletScope === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onChangeWalletScope(tab.key)}
                    className={`relative shrink-0 cursor-pointer pb-2.5 text-sm font-semibold transition ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="income-wallet-tab-underline"
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#38D4FF] to-[#F5B942] shadow-[0_0_10px_rgba(56,212,255,0.65)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* W2 Quick Category Chips */}
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Quick categories">
              {QUICK_CATEGORIES.map((cat) => {
                const isActive = quickCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => onChangeQuickCategory(cat.key)}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono-num text-[10px] font-semibold transition ${
                      isActive
                        ? 'border-[#38D4FF]/55 bg-[#38D4FF]/15 text-[#38D4FF]'
                        : 'border-slate-700/60 bg-[#071122]/75 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Type / From / To Filters */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:flex xl:items-end">
            <div className="col-span-2 flex flex-col gap-1 sm:col-span-1">
              <label
                htmlFor="ledger-type-select"
                className="font-mono-num text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase sm:text-right"
              >
                Type
              </label>
              <select
                id="ledger-type-select"
                value={selectedType}
                onChange={(e) =>
                  onChangeType(e.target.value as 'All types' | LedgerEntryType)
                }
                className="vault-titanium cursor-pointer rounded-xl px-3 py-2 text-xs text-slate-100 outline-none focus:border-[#F5B942]/60 xl:min-w-[168px]"
              >
                {LEDGER_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#091326] text-slate-100">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="ledger-from-date"
                className="font-mono-num text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase sm:text-right"
              >
                From
              </label>
              <input
                id="ledger-from-date"
                type="date"
                value={fromDate}
                placeholder="dd-mm-yyyy"
                onChange={(e) => onChangeFromDate(e.target.value)}
                className="vault-titanium font-mono-num rounded-xl px-3 py-2 text-xs text-slate-100 outline-none [color-scheme:dark] focus:border-[#F5B942]/60"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="ledger-to-date"
                className="font-mono-num text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase sm:text-right"
              >
                To
              </label>
              <input
                id="ledger-to-date"
                type="date"
                value={toDate}
                placeholder="dd-mm-yyyy"
                onChange={(e) => onChangeToDate(e.target.value)}
                className="vault-titanium font-mono-num rounded-xl px-3 py-2 text-xs text-slate-100 outline-none [color-scheme:dark] focus:border-[#F5B942]/60"
              />
            </div>
          </div>
        </div>

        {isInvalidRange && (
          <p className="rounded-lg border border-[#F43F5E]/35 bg-[#F43F5E]/10 px-3 py-2 text-xs text-[#FDA4AF]">
            Start date is after end date. Adjust the range to view ledger entries.
          </p>
        )}

        {/* Ledger Body */}
        <AnimatePresence mode="wait">
          {entries.length === 0 ? (
            <motion.div
              key="ledger-empty"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#38D4FF]/22 bg-[#061020]/80 px-4 py-12 text-center"
            >
              <h3 className="text-[15px] font-bold text-white">
                No ledger entries match these filters
              </h3>
              <p className="mt-1 max-w-md text-xs text-slate-400 sm:text-sm">
                Try widening the date range or clearing the type filter.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="btn-vault-darkglass mt-4 cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  Reset filters
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={`ledger-list-${walletScope}-${quickCategory}-${selectedType}-${fromDate}-${toDate}-${entries.length}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {/* Desktop Table (md+) */}
              <div className="hidden overflow-x-auto rounded-xl border border-slate-700/50 bg-[#061020]/75 md:block">
                <table className="w-full min-w-[700px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-800/90 font-mono-num text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      <th className="px-4 py-3">Date &amp; Time</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Wallet</th>
                      <th className="px-4 py-3">Tx Hash</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-sm">
                    {entries.map((row) => {
                      const isPositive = row.amountUsd >= 0;
                      const isCopied = copiedHash === row.txHash;
                      return (
                        <tr
                          key={row.id}
                          className="transition hover:bg-white/[0.025]"
                        >
                          <td className="px-4 py-3 font-mono-num text-xs text-slate-300">
                            {row.timestampLabel}
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-white">{row.type}</p>
                            <p className="text-[11px] text-slate-400">{row.note}</p>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-md border px-2 py-0.5 font-mono-num text-[10px] font-semibold ${
                                row.wallet === 'ROI'
                                  ? 'border-[#38D4FF]/28 bg-[#38D4FF]/10 text-[#38D4FF]'
                                  : 'border-[#F5B942]/28 bg-[#F5B942]/10 text-[#F5B942]'
                              }`}
                            >
                              {row.wallet}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => handleHashClick(row.txHash)}
                              title={`Copy full tx hash: ${row.txHash}`}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700/60 bg-[#0A1629] px-2 py-1 font-mono-num text-[11px] text-slate-300 transition hover:border-[#38D4FF]/50 hover:text-white"
                            >
                              <span>{truncateTxHash(row.txHash)}</span>
                              {isCopied ? (
                                <Check className="h-3 w-3 text-[#10B981]" />
                              ) : (
                                <Copy className="h-3 w-3 text-slate-500" />
                              )}
                            </button>
                          </td>
                          <td className="px-4 py-3">
                            <StatusPill status={row.status} />
                          </td>
                          <td
                            className={`px-4 py-3 text-right font-mono-num font-bold ${
                              isPositive ? 'text-[#10B981]' : 'text-[#F43F5E]'
                            }`}
                          >
                            {isPositive
                              ? `+${formatUsd(row.amountUsd)}`
                              : `-${formatUsd(Math.abs(row.amountUsd))}`}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Glass Cards (<768px) */}
              <div className="space-y-2.5 md:hidden">
                {entries.map((row) => {
                  const isPositive = row.amountUsd >= 0;
                  const isCopied = copiedHash === row.txHash;
                  return (
                    <article
                      key={row.id}
                      className="vault-titanium rounded-xl p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">
                            {row.type}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-slate-400">
                            {row.note}
                          </p>
                        </div>
                        <span
                          className={`font-mono-num shrink-0 text-sm font-bold ${
                            isPositive ? 'text-[#10B981]' : 'text-[#F43F5E]'
                          }`}
                        >
                          {isPositive
                            ? `+${formatUsd(row.amountUsd)}`
                            : `-${formatUsd(Math.abs(row.amountUsd))}`}
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex rounded-md border px-2 py-0.5 font-mono-num text-[10px] font-semibold ${
                            row.wallet === 'ROI'
                              ? 'border-[#38D4FF]/28 bg-[#38D4FF]/10 text-[#38D4FF]'
                              : 'border-[#F5B942]/28 bg-[#F5B942]/10 text-[#F5B942]'
                          }`}
                        >
                          {row.wallet}
                        </span>
                        <StatusPill status={row.status} />
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
                        <button
                          type="button"
                          onClick={() => handleHashClick(row.txHash)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700/60 bg-[#0A1629] px-2 py-1 font-mono-num text-[10px] text-slate-300"
                        >
                          <span>{truncateTxHash(row.txHash)}</span>
                          {isCopied ? (
                            <Check className="h-3 w-3 text-[#10B981]" />
                          ) : (
                            <Copy className="h-3 w-3 text-slate-500" />
                          )}
                        </button>
                        <span className="font-mono-num text-[10px] text-slate-400">
                          {row.timestampLabel}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </TiltCard>
  );
}
