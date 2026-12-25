import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Layers, X } from 'lucide-react';
import { TiltCard, VaultMedallion } from '../../../components/VaultPrimitives';
import type { LevelBandKey, LevelBreakdownItem } from '../types';

interface LevelDepthMatrixProps {
  levels: LevelBreakdownItem[];
  activeBand: LevelBandKey;
  selectedLevel: number | null;
  onChangeBand: (band: LevelBandKey) => void;
  onSelectLevel: (level: number | null) => void;
}

const BAND_CONFIG: Array<{
  key: LevelBandKey;
  label: string;
  range: [number, number];
}> = [
  { key: 'core', label: 'Core (L1–L5)', range: [1, 5] },
  { key: 'expansion', label: 'Expansion (L6–L10)', range: [6, 10] },
  { key: 'deep', label: 'Deep Vault (L11–L15)', range: [11, 15] },
  { key: 'all', label: 'All 15', range: [1, 15] },
];

export function LevelDepthMatrix({
  levels,
  activeBand,
  selectedLevel,
  onChangeBand,
  onSelectLevel,
}: LevelDepthMatrixProps) {
  const bandTotals = useMemo(() => {
    const map: Record<LevelBandKey, { total: number; active: number }> = {
      core: { total: 0, active: 0 },
      expansion: { total: 0, active: 0 },
      deep: { total: 0, active: 0 },
      all: { total: 0, active: 0 },
    };
    for (const item of levels) {
      map.all.total += item.totalCount;
      map.all.active += item.activeCount;
      if (item.level <= 5) {
        map.core.total += item.totalCount;
        map.core.active += item.activeCount;
      } else if (item.level <= 10) {
        map.expansion.total += item.totalCount;
        map.expansion.active += item.activeCount;
      } else {
        map.deep.total += item.totalCount;
        map.deep.active += item.activeCount;
      }
    }
    return map;
  }, [levels]);

  const visibleLevels = useMemo(() => {
    const config = BAND_CONFIG.find((b) => b.key === activeBand) ?? BAND_CONFIG[0];
    return levels.filter(
      (item) => item.level >= config.range[0] && item.level <= config.range[1]
    );
  }, [levels, activeBand]);

  return (
    <TiltCard variant="sapphire" enableTilt={false} className="p-5 sm:p-6">
      <div className="space-y-4">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <VaultMedallion size="sm">
              <Layers className="h-3.5 w-3.5" />
            </VaultMedallion>
            <div>
              <h2 className="vault-gold-title">MEMBERS BY LEVEL</h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Tap any level chip to filter your team roster below.
              </p>
            </div>
          </div>

          {selectedLevel !== null && (
            <button
              type="button"
              onClick={() => onSelectLevel(null)}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-[#F5B942]/45 bg-[#F5B942]/12 px-3 py-1 font-mono-num text-[11px] font-semibold text-[#F5B942] transition hover:bg-[#F5B942]/20"
            >
              <span>Level {selectedLevel}</span>
              <X className="h-3 w-3" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {/* L2 3-Band Segmented Switcher */}
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Member level depth bands"
        >
          {BAND_CONFIG.map((band) => {
            const isActive = activeBand === band.key;
            const summary = bandTotals[band.key];
            return (
              <button
                key={band.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeBand(band.key)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-[#F5B942]/48 bg-gradient-to-b from-[#F5B942]/18 to-[#0E1E3B]/90 text-white shadow-[inset_0_1px_0_rgba(255,240,195,0.22),0_6px_16px_-6px_rgba(245,185,66,0.28)]'
                    : 'border-slate-700/60 bg-[#071122]/75 text-slate-400 hover:border-[#38D4FF]/35 hover:text-slate-100'
                }`}
              >
                <span>{band.label}</span>
                <span
                  className={`font-mono-num rounded-md px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? 'bg-[#091326]/90 text-[#F5B942]'
                      : 'bg-slate-900/90 text-slate-400'
                  }`}
                >
                  {summary.total}/{summary.active}
                </span>
              </button>
            );
          })}
        </div>

        {/* W1 Interactive LevelCountChip Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {visibleLevels.map((item, idx) => {
            const isSelected = selectedLevel === item.level;
            const ratioPercent =
              item.totalCount > 0
                ? Math.min(100, Math.round((item.activeCount / item.totalCount) * 100))
                : 0;
            // Eliminate orphan half-cell on 390px mobile for 5-item bands and 15-item grid
            const isLastOddMobile =
              idx === visibleLevels.length - 1 && visibleLevels.length % 2 === 1;

            return (
              <motion.button
                key={item.level}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectLevel(isSelected ? null : item.level)}
                aria-pressed={isSelected}
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border p-3 text-left transition-all ${
                  isLastOddMobile ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isSelected
                    ? 'border-[#F5B942]/70 bg-gradient-to-b from-[#2A2218]/85 to-[#0B162B]/95 shadow-[inset_0_1px_0_rgba(255,240,195,0.28),0_0_20px_-6px_rgba(245,185,66,0.45)]'
                    : 'vault-titanium hover:border-[#38D4FF]/42'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono-num text-[11px] font-semibold tracking-[0.06em] ${
                      isSelected ? 'text-[#F5B942]' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    Level {item.level}
                  </span>
                  {item.totalCount > 0 && (
                    <span className="font-mono-num text-[10px] text-slate-500">
                      {ratioPercent}%
                    </span>
                  )}
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <span className="font-mono-num text-xl font-bold tracking-tight text-white">
                    {item.totalCount}
                  </span>
                  <span
                    className={`font-mono-num text-[11px] font-medium ${
                      item.activeCount > 0 ? 'text-[#10B981]' : 'text-slate-500'
                    }`}
                  >
                    {item.activeCount} active
                  </span>
                </div>

                {/* Slim active-ratio hairline bar */}
                <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-slate-800/90">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#F5B942] to-[#FCD377]'
                        : ratioPercent > 0
                          ? 'bg-gradient-to-r from-[#007BFF] via-[#38D4FF] to-[#10B981]'
                          : 'bg-transparent'
                    }`}
                    style={{ width: `${ratioPercent}%` }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </TiltCard>
  );
}
