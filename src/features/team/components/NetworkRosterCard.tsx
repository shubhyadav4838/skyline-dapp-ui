import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Filter, UserPlus, Users, X } from 'lucide-react';
import {
  GoldVaultButton,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import { BLURRED_PREVIEW_ROWS } from '../data/mockData';
import type {
  MemberStatus,
  NetworkMemberRecord,
  RosterTabKey,
  TeamSnapshot,
} from '../types';

interface NetworkRosterCardProps {
  snapshot: TeamSnapshot;
  activeTab: RosterTabKey;
  selectedLevel: number | null;
  statusFilter: MemberStatus | 'All';
  onChangeTab: (tab: RosterTabKey) => void;
  onChangeStatusFilter: (status: MemberStatus | 'All') => void;
  onClearLevelFilter: () => void;
  onCopyLink: () => void;
}

const STATUS_OPTIONS: Array<MemberStatus | 'All'> = [
  'All',
  'Active',
  'Pending Activation',
  'Registered',
];

function StatusBadge({ status }: { status: MemberStatus }) {
  if (status === 'Active') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#10B981]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
        Active
      </span>
    );
  }
  if (status === 'Pending Activation') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B942]/40 bg-[#F5B942]/12 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#F5B942]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#F5B942]" />
        Pending Activation
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-600/60 bg-slate-800/70 px-2.5 py-0.5 font-mono-num text-[10px] font-semibold text-slate-300">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
      Registered
    </span>
  );
}

function filterMembers(
  records: NetworkMemberRecord[],
  activeTab: RosterTabKey,
  selectedLevel: number | null,
  statusFilter: MemberStatus | 'All'
) {
  return records.filter((member) => {
    if (activeTab === 'team' && selectedLevel !== null && member.level !== selectedLevel) {
      return false;
    }
    if (statusFilter !== 'All' && member.status !== statusFilter) {
      return false;
    }
    return true;
  });
}

export function NetworkRosterCard({
  snapshot,
  activeTab,
  selectedLevel,
  statusFilter,
  onChangeTab,
  onChangeStatusFilter,
  onClearLevelFilter,
  onCopyLink,
}: NetworkRosterCardProps) {
  const isEmptyMode = snapshot.mode === 'empty';
  const baseRecords =
    activeTab === 'direct' ? snapshot.directReferrals : snapshot.teamMembers;
  const filteredRecords = filterMembers(
    baseRecords,
    activeTab,
    selectedLevel,
    statusFilter
  );

  const emptyHeading =
    activeTab === 'direct' ? 'No direct referrals yet' : 'Your team is empty';
  const emptyBody =
    activeTab === 'direct'
      ? 'Share your referral link to invite your first member.'
      : 'Activated and registered referrals within your team depth appear here.';

  return (
    <TiltCard variant="sapphire" enableTilt={false} className="p-5 sm:p-6">
      <div className="space-y-4">
        {/* Header & L3 Segmented Tab Switcher */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <VaultMedallion size="sm">
              {activeTab === 'direct' ? (
                <UserPlus className="h-3.5 w-3.5" />
              ) : (
                <Users className="h-3.5 w-3.5" />
              )}
            </VaultMedallion>
            <h2 className="vault-gold-title">
              {activeTab === 'direct' ? 'DIRECT REFERRALS' : 'TEAM MEMBERS'}
            </h2>
          </div>

          <div
            className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-700/60 bg-[#060E1F]/90 p-1 sm:inline-flex"
            role="tablist"
            aria-label="Network roster view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'direct'}
              onClick={() => onChangeTab('direct')}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === 'direct'
                  ? 'bg-gradient-to-b from-[#F5B942]/24 to-[#0F203D] text-white shadow-[inset_0_1px_0_rgba(255,240,195,0.22)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>Direct Referrals</span>
              <span className="font-mono-num rounded bg-[#091326]/90 px-1.5 py-0.5 text-[10px] text-[#F5B942]">
                {snapshot.directReferrals.length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'team'}
              onClick={() => onChangeTab('team')}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === 'team'
                  ? 'bg-gradient-to-b from-[#F5B942]/24 to-[#0F203D] text-white shadow-[inset_0_1px_0_rgba(255,240,195,0.22)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>Team Members</span>
              <span className="font-mono-num rounded bg-[#091326]/90 px-1.5 py-0.5 text-[10px] text-[#38D4FF]">
                {snapshot.teamMembers.length}
              </span>
            </button>
          </div>
        </div>

        {/* Status Filter & Active Level Filter Chip (Populated mode) */}
        {!isEmptyMode && (
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/[0.06] pt-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 font-mono-num text-[10px] font-semibold tracking-[0.08em] text-slate-500 uppercase">
                <Filter className="h-3 w-3" />
                Status
              </span>
              {STATUS_OPTIONS.map((opt) => {
                const isActive = statusFilter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onChangeStatusFilter(opt)}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono-num text-[10px] font-semibold transition ${
                      isActive
                        ? 'border-[#38D4FF]/55 bg-[#38D4FF]/15 text-[#38D4FF]'
                        : 'border-slate-700/60 bg-[#071122]/70 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {activeTab === 'team' && selectedLevel !== null && (
              <button
                type="button"
                onClick={onClearLevelFilter}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F5B942]/45 bg-[#F5B942]/12 px-2.5 py-1 font-mono-num text-[10px] font-semibold text-[#F5B942] transition hover:bg-[#F5B942]/20"
              >
                <span>Filtered: Level {selectedLevel}</span>
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        )}

        {/* A3 Blurred-Preview Empty State vs Populated Roster */}
        <AnimatePresence mode="wait">
          {isEmptyMode ? (
            <motion.div
              key={`empty-${activeTab}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="relative overflow-hidden rounded-xl border border-dashed border-[#F5B942]/30 bg-[#061020]/85 px-4 py-9 sm:px-6 sm:py-11"
            >
              {/* Faint blurred preview of unlocked ledger rows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-2.5 p-4 opacity-25 blur-[3px] select-none"
              >
                {BLURRED_PREVIEW_ROWS.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-700/60 bg-[#0E1B34]/70 px-3 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F5B942]/30 bg-[#091326] font-mono-num text-[10px] font-bold text-[#F5B942]">
                        {row.initials}
                      </span>
                      <div>
                        <p className="font-semibold text-white">{row.label}</p>
                        <p className="font-mono-num text-[10px] text-slate-400">{row.wallet}</p>
                      </div>
                    </div>
                    <span className="font-mono-num text-[10px] text-[#38D4FF]">{row.level}</span>
                    <span className="font-mono-num text-[10px] text-[#10B981]">{row.status}</span>
                    <span className="hidden font-mono-num text-xs font-bold text-white sm:inline">
                      {row.volume}
                    </span>
                  </div>
                ))}
              </div>

              {/* Crisp Empty State Overlay */}
              <div className="relative z-10 mx-auto flex max-w-md flex-col items-center text-center">
                <VaultMedallion size="md">
                  {activeTab === 'direct' ? (
                    <UserPlus className="h-4 w-4 text-[#F5B942]" />
                  ) : (
                    <Users className="h-4 w-4 text-[#F5B942]" />
                  )}
                </VaultMedallion>
                <h3 className="mt-3 text-base font-bold text-white">{emptyHeading}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {emptyBody}
                </p>
                <GoldVaultButton size="sm" onClick={onCopyLink} className="mt-4">
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy referral link</span>
                </GoldVaultButton>
              </div>
            </motion.div>
          ) : filteredRecords.length === 0 ? (
            <motion.div
              key="filter-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/70 bg-[#061020]/70 px-4 py-8 text-center"
            >
              <p className="text-sm font-semibold text-white">
                No members match the selected filter
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try another level or clear active filters to view all sample records.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClearLevelFilter();
                  onChangeStatusFilter('All');
                }}
                className="btn-vault-darkglass mt-3 cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold"
              >
                Clear filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`list-${activeTab}-${selectedLevel ?? 'all'}-${statusFilter}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto rounded-xl border border-slate-700/50 bg-[#061020]/75 md:block">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-800/90 font-mono-num text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      <th className="px-4 py-3">Member</th>
                      <th className="px-4 py-3">Level</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Activation Volume</th>
                      <th className="px-4 py-3 text-right">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-sm">
                    {filteredRecords.map((member) => (
                      <tr
                        key={member.id}
                        className="transition hover:bg-white/[0.025]"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F5B942]/30 bg-[#0E1B34] font-mono-num text-[11px] font-bold text-[#F5B942]">
                              {member.initials}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-white">
                                {member.name}
                              </p>
                              <p className="font-mono-num text-[11px] text-slate-400">
                                {member.walletMasked}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex rounded-md border border-[#38D4FF]/25 bg-[#38D4FF]/10 px-2 py-0.5 font-mono-num text-[11px] font-semibold text-[#38D4FF]">
                            Level {member.level}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={member.status} />
                        </td>
                        <td className="px-4 py-3 text-right font-mono-num font-semibold text-white">
                          {member.activationUsd > 0
                            ? formatUsd(member.activationUsd)
                            : '—'}
                        </td>
                        <td className="px-4 py-3 text-right font-mono-num text-xs text-slate-400">
                          {member.joinedAt}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Glass Cards (390px) */}
              <div className="space-y-2.5 md:hidden">
                {filteredRecords.map((member) => (
                  <article
                    key={member.id}
                    className="vault-titanium rounded-xl p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F5B942]/30 bg-[#0E1B34] font-mono-num text-[11px] font-bold text-[#F5B942]">
                          {member.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">
                            {member.name}
                          </p>
                          <p className="font-mono-num text-[11px] text-slate-400">
                            {member.walletMasked}
                          </p>
                        </div>
                      </div>
                      <StatusBadge status={member.status} />
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5 text-xs">
                      <span className="inline-flex rounded-md border border-[#38D4FF]/25 bg-[#38D4FF]/10 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-[#38D4FF]">
                        Level {member.level}
                      </span>
                      <span className="font-mono-num font-bold text-white">
                        {member.activationUsd > 0
                          ? formatUsd(member.activationUsd)
                          : '—'}
                      </span>
                      <span className="font-mono-num text-[10px] text-slate-400">
                        {member.joinedAt}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </TiltCard>
  );
}
