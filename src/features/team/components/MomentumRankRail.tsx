import { Check, Crown, Sparkles } from 'lucide-react';
import {
  MiniVipRing,
  OrbitalProgressRing,
  SegmentedEnergyBar,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import type { TeamSnapshot } from '../types';

interface MomentumRankRailProps {
  snapshot: TeamSnapshot;
}

export function MomentumRankRail({ snapshot }: MomentumRankRailProps) {
  const { milestone, mode } = snapshot;
  const isEmpty = mode === 'empty';
  const ratioLabel = `${milestone.activeDirectsCurrent}/${milestone.activeDirectsTarget} DIRECTS`;

  return (
    <TiltCard variant="sapphire" className="h-full p-5 sm:p-6">
      <div className="flex h-full flex-col justify-between gap-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="vault-gold-title">NETWORK MOMENTUM</h2>
          <span className="font-mono-num rounded-full border border-[#38D4FF]/24 bg-[#38D4FF]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[#38D4FF]">
            PRIVATE RANK
          </span>
        </div>

        {/* Tier Row */}
        <div className="flex items-center gap-3 rounded-xl border border-[#F5B942]/20 bg-[#071122]/80 px-3.5 py-2.5">
          <VaultMedallion size="md">
            <Crown className="h-4 w-4 text-[#F5B942]" />
          </VaultMedallion>
          <div className="min-w-0 flex-1">
            <p className="font-mono-num truncate text-xs font-bold tracking-[0.08em] text-white">
              {milestone.currentRank}
            </p>
            <p className="truncate text-[11px] text-slate-400">
              Next:{' '}
              <span className="font-semibold text-[#F5B942]">{milestone.nextRank}</span>
            </p>
          </div>
          <div className="sm:hidden">
            <MiniVipRing
              percent={milestone.progressPercent}
              label={`${milestone.progressPercent}%`}
            />
          </div>
        </div>

        {/* Desktop Orbital Endowed Progress Ring */}
        <div className="hidden flex-col items-center gap-3 py-1 sm:flex">
          <OrbitalProgressRing
            percent={milestone.progressPercent}
            label={isEmpty ? 'VAULT ACTIVE' : 'RANK PROGRESS'}
            sublabel={ratioLabel}
            size={146}
          />
          <p className="inline-flex max-w-[260px] items-center justify-center gap-1.5 rounded-full border border-[#F5B942]/26 bg-[#F5B942]/10 px-3 py-1 text-center text-[11px] font-medium text-[#FCD377]">
            <Sparkles className="h-3 w-3 shrink-0 text-[#F5B942]" />
            <span>{milestone.nudgeText}</span>
          </p>
        </div>

        {/* Mobile Compact Endowed Progress Bar */}
        <div className="space-y-2 sm:hidden">
          <SegmentedEnergyBar
            label={isEmpty ? 'Vault Active Progress' : 'Next Rank Progress'}
            currentText={`${milestone.activeDirectsCurrent}`}
            targetText={`${milestone.activeDirectsTarget} active directs`}
            percent={milestone.progressPercent}
            tone="gold"
            segments={12}
          />
          <p className="text-[11px] font-medium text-[#FCD377]">{milestone.nudgeText}</p>
        </div>

        {/* 3-Step Endowed Progress Checklist */}
        <ol className="space-y-2 border-t border-white/[0.06] pt-3.5">
          {milestone.steps.map((step, idx) => {
            const isNext =
              !step.done && milestone.steps.slice(0, idx).every((s) => s.done);
            return (
              <li
                key={step.label}
                className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs ${
                  step.done
                    ? 'bg-[#10B981]/[0.08] text-slate-100'
                    : isNext
                      ? 'border border-[#F5B942]/24 bg-[#F5B942]/[0.07] text-white'
                      : 'text-slate-500'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      step.done
                        ? 'border-[#10B981]/60 bg-[#10B981]/20 text-[#10B981]'
                        : isNext
                          ? 'border-[#F5B942]/60 bg-[#F5B942]/15'
                          : 'border-slate-700 bg-slate-900'
                    }`}
                  >
                    {step.done ? (
                      <Check className="h-2.5 w-2.5 stroke-[2.8]" />
                    ) : isNext ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F5B942]" />
                    ) : null}
                  </span>
                  <span className="font-medium">
                    {idx + 1}. {step.label}
                  </span>
                </span>
                <span
                  className={`font-mono-num text-[10px] font-semibold tracking-[0.06em] uppercase ${
                    step.done
                      ? 'text-[#10B981]'
                      : isNext
                        ? 'text-[#F5B942]'
                        : 'text-slate-600'
                  }`}
                >
                  {step.done ? 'Done' : isNext ? 'Next' : 'Locked'}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </TiltCard>
  );
}
