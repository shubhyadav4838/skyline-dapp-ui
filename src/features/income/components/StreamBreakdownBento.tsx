import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BarChart3, Coins, Layers, TrendingUp } from 'lucide-react';
import { TiltCard, VaultMedallion } from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import type {
  IncomeSnapshot,
  IncomeStreamSummary,
  LedgerEntryType,
  TimeframeKey,
} from '../types';

interface StreamBreakdownBentoProps {
  snapshot: IncomeSnapshot;
  timeframe: TimeframeKey;
  selectedType: 'All types' | LedgerEntryType;
  onChangeTimeframe: (tf: TimeframeKey) => void;
  onSelectStream: (stream: IncomeStreamSummary) => void;
}

const TIMEFRAMES: TimeframeKey[] = ['7D', '30D', '90D', 'All'];

function StreamIcon({ id }: { id: string }) {
  if (id === 'stream-roi') return <TrendingUp className="h-3.5 w-3.5 text-[#38D4FF]" />;
  if (id === 'stream-level') return <Layers className="h-3.5 w-3.5 text-[#F5B942]" />;
  if (id === 'stream-override') return <Coins className="h-3.5 w-3.5 text-[#10B981]" />;
  return <Award className="h-3.5 w-3.5 text-[#F5B942]" />;
}

export function StreamBreakdownBento({
  snapshot,
  timeframe,
  selectedType,
  onChangeTimeframe,
  onSelectStream,
}: StreamBreakdownBentoProps) {
  const series = snapshot.chartSeries[timeframe];
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeIdx =
    hoveredIdx !== null && hoveredIdx < series.length
      ? hoveredIdx
      : Math.max(0, series.length - 1);
  const activePoint = series[activeIdx];

  const maxTotal = useMemo(() => {
    const m = Math.max(...series.map((p) => p.roiUsd + p.mainUsd), 0);
    return m > 0 ? m : 100;
  }, [series]);

  const periodTotal = useMemo(
    () => series.reduce((sum, p) => sum + p.roiUsd + p.mainUsd, 0),
    [series]
  );

  const svgWidth = 420;
  const svgHeight = 160;
  const chartBottom = 132;
  const chartMaxHeight = 112;
  const slotWidth = series.length > 0 ? svgWidth / series.length : svgWidth;
  const barWidth = Math.min(34, Math.max(18, slotWidth * 0.48));

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left 7 Columns: W1 Interactive Earnings Velocity Chart */}
      <div className="lg:col-span-7">
        <TiltCard variant="sapphire" enableTilt={false} className="h-full p-5 sm:p-6">
          <div className="flex h-full flex-col justify-between gap-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="flex items-center gap-2.5">
                <VaultMedallion size="sm">
                  <BarChart3 className="h-3.5 w-3.5" />
                </VaultMedallion>
                <div>
                  <h2 className="vault-gold-title">EARNINGS VELOCITY</h2>
                  <p className="mt-0.5 font-mono-num text-[11px] text-slate-400">
                    Period total:{' '}
                    <span className="font-semibold text-white">
                      {formatUsd(periodTotal)}
                    </span>
                  </p>
                </div>
              </div>

              <div
                className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-700/60 bg-[#060E1F]/90 p-1"
                role="tablist"
                aria-label="Earnings chart timeframe"
              >
                {TIMEFRAMES.map((tf) => {
                  const isActive = timeframe === tf;
                  return (
                    <button
                      key={tf}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        onChangeTimeframe(tf);
                        setHoveredIdx(null);
                      }}
                      className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono-num text-[11px] font-semibold transition ${
                        isActive
                          ? 'bg-gradient-to-b from-[#F5B942]/24 to-[#0F203D] text-[#F5B942] shadow-[inset_0_1px_0_rgba(255,240,195,0.22)]'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tf}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Bar Readout Pill (clipping-safe alternative to floating tooltips) */}
            {activePoint && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#061121]/85 px-3.5 py-2 text-[11px]">
                <span className="font-mono-num font-bold text-white">
                  {activePoint.label}
                </span>
                <div className="flex flex-wrap items-center gap-3 font-mono-num">
                  <span className="inline-flex items-center gap-1.5 text-[#38D4FF]">
                    <span className="h-2 w-2 rounded-sm bg-[#38D4FF]" />
                    ROI {formatUsd(activePoint.roiUsd)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#F5B942]">
                    <span className="h-2 w-2 rounded-sm bg-[#F5B942]" />
                    Main {formatUsd(activePoint.mainUsd)}
                  </span>
                  <span className="font-bold text-[#10B981]">
                    {formatUsd(activePoint.roiUsd + activePoint.mainUsd)}
                  </span>
                </div>
              </div>
            )}

            {/* Stacked SVG Velocity Chart */}
            <div className="w-full overflow-hidden rounded-xl border border-slate-800/80 bg-[#050C1B]/80 px-2 pt-3 pb-1">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="h-[168px] w-full"
                role="img"
                aria-label={`Stacked earnings chart for ${timeframe}`}
              >
                <defs>
                  <linearGradient id="income-roi-bar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38D4FF" />
                    <stop offset="100%" stopColor="#007BFF" />
                  </linearGradient>
                  <linearGradient id="income-main-bar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FCD377" />
                    <stop offset="100%" stopColor="#D4942A" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = chartBottom - chartMaxHeight * frac;
                  return (
                    <line
                      key={frac}
                      x1="8"
                      x2={svgWidth - 8}
                      y1={y}
                      y2={y}
                      stroke="rgba(148,163,184,0.12)"
                      strokeDasharray={frac === 0 ? undefined : '3 5'}
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Stacked Bars */}
                {series.map((pt, idx) => {
                  const cx = slotWidth * idx + slotWidth / 2;
                  const x = cx - barWidth / 2;
                  const roiH =
                    pt.roiUsd > 0 ? Math.max(4, (pt.roiUsd / maxTotal) * chartMaxHeight) : 0;
                  const mainH =
                    pt.mainUsd > 0 ? Math.max(4, (pt.mainUsd / maxTotal) * chartMaxHeight) : 0;
                  const roiY = chartBottom - roiH;
                  const mainY = roiY - mainH - (roiH > 0 && mainH > 0 ? 2 : 0);
                  const isFocused = idx === activeIdx;

                  return (
                    <g
                      key={pt.label}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onClick={() => setHoveredIdx(idx)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${pt.label}: ROI ${formatUsd(pt.roiUsd)}, Main ${formatUsd(pt.mainUsd)}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setHoveredIdx(idx);
                        }
                      }}
                    >
                      {/* Hit area */}
                      <rect
                        x={slotWidth * idx}
                        y={0}
                        width={slotWidth}
                        height={svgHeight}
                        fill={isFocused ? 'rgba(245,185,66,0.06)' : 'transparent'}
                        rx={8}
                      />

                      {roiH > 0 && (
                        <rect
                          x={x}
                          y={roiY}
                          width={barWidth}
                          height={roiH}
                          rx={4}
                          fill="url(#income-roi-bar)"
                          opacity={isFocused ? 1 : 0.72}
                          className="transition-all duration-300"
                        />
                      )}
                      {mainH > 0 && (
                        <rect
                          x={x}
                          y={mainY}
                          width={barWidth}
                          height={mainH}
                          rx={4}
                          fill="url(#income-main-bar)"
                          opacity={isFocused ? 1 : 0.78}
                          className="transition-all duration-300"
                        />
                      )}
                      {roiH === 0 && mainH === 0 && (
                        <rect
                          x={x}
                          y={chartBottom - 3}
                          width={barWidth}
                          height={3}
                          rx={1.5}
                          fill="rgba(148,163,184,0.22)"
                        />
                      )}

                      <text
                        x={cx}
                        y={150}
                        textAnchor="middle"
                        fill={isFocused ? '#F5B942' : '#94A3B8'}
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight={isFocused ? '700' : '500'}
                      >
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </TiltCard>
      </div>

      {/* Right 5 Columns: L2 + A3 Interactive 2×2 INCOME STREAMS Bento */}
      <div className="lg:col-span-5">
        <TiltCard variant="sapphire" enableTilt={false} className="h-full p-5 sm:p-6">
          <div className="flex h-full flex-col gap-4">
            <div>
              <h2 className="vault-gold-title">INCOME STREAMS</h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Tap any stream tile to filter your payout ledger.
              </p>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
              {snapshot.streams.map((stream) => {
                const isSelected = selectedType === stream.filterType;
                return (
                  <motion.button
                    key={stream.id}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectStream(stream)}
                    aria-pressed={isSelected}
                    className={`flex cursor-pointer flex-col justify-between gap-2.5 rounded-xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-[#F5B942]/70 bg-gradient-to-b from-[#2A2218]/85 to-[#0B162B]/95 shadow-[inset_0_1px_0_rgba(255,240,195,0.28),0_0_20px_-6px_rgba(245,185,66,0.45)]'
                        : 'vault-titanium hover:border-[#38D4FF]/40'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                        <StreamIcon id={stream.id} />
                        <span className="truncate">{stream.label}</span>
                      </span>
                      <span
                        className={`font-mono-num text-[9px] font-bold tracking-[0.06em] uppercase ${
                          stream.wallet === 'ROI' ? 'text-[#38D4FF]' : 'text-[#F5B942]'
                        }`}
                      >
                        {stream.wallet}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono-num text-lg font-bold tracking-tight text-white">
                        {formatUsd(stream.totalUsd)}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-[10px]">
                        <span
                          className={`font-mono-num font-semibold ${
                            stream.todayDeltaUsd > 0
                              ? 'text-[#10B981]'
                              : 'text-slate-500'
                          }`}
                        >
                          {stream.todayDeltaUsd > 0
                            ? `+${formatUsd(stream.todayDeltaUsd)} today`
                            : 'No inflow today'}
                        </span>
                        <span className="font-mono-num text-slate-400">
                          {stream.sharePercent}%
                        </span>
                      </div>
                    </div>

                    <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800/90">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#F5B942] to-[#FCD377]'
                            : stream.wallet === 'ROI'
                              ? 'bg-gradient-to-r from-[#007BFF] to-[#38D4FF]'
                              : 'bg-gradient-to-r from-[#D4942A] to-[#F5B942]'
                        }`}
                        style={{ width: `${stream.sharePercent}%` }}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  );
}
