import { ArrowUpRight, Layers, Wallet } from 'lucide-react';
import {
  MiniSparklineV1,
  OdometerNumber,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import type { ActivationSnapshot } from '../types';

interface ActivationBentoSummaryProps {
  snapshot: ActivationSnapshot;
  tickKey: number;
  onQuickTopUp: (amountUsd: number) => void;
}

export function ActivationBentoSummary({
  snapshot,
  tickKey,
  onQuickTopUp,
}: ActivationBentoSummaryProps) {
  const activeCount = snapshot.activePackages.length;
  const totalDailyYield = snapshot.activePackages.reduce(
    (sum, p) => sum + p.dailyYieldUsd,
    0
  );
  const totalRemainingCap = snapshot.activePackages.reduce(
    (sum, p) => sum + Math.max(0, p.capUsd - p.earnedUsd),
    0
  );
  const nearCapPackages = snapshot.activePackages.filter(
    (p) => p.capUsd > 0 && p.earnedUsd / p.capUsd >= 0.75
  );

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* Left Tile: Active Principal & Packages */}
      <TiltCard variant="sapphire" enableTilt={false} className="p-5">
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="vault-gold-title">ACTIVE PRINCIPAL &amp; PACKAGES</p>
              <div className="mt-2">
                <OdometerNumber
                  value={snapshot.totalPrincipalUsd}
                  tickKey={tickKey}
                  pulseTone="gold"
                  className="text-3xl font-bold tracking-tight text-white"
                />
              </div>
            </div>
            <VaultMedallion size="md">
              <Layers className="h-4 w-4 text-[#F5B942]" />
            </VaultMedallion>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-num rounded-full border border-slate-700/80 bg-[#071122] px-2.5 py-1 text-[11px] font-semibold text-slate-200">
                {activeCount} Active {activeCount === 1 ? 'Package' : 'Packages'}
              </span>
              <span className="font-mono-num rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-1 text-[11px] font-bold text-[#10B981]">
                +{formatUsd(totalDailyYield)}/day
              </span>
            </div>
            <MiniSparklineV1
              points={snapshot.principalTrend}
              color={activeCount > 0 ? '#10B981' : '#64748B'}
            />
          </div>
        </div>
      </TiltCard>

      {/* Right Tile: Available Wallet & Cap Headroom */}
      <TiltCard variant="sapphire" enableTilt={false} className="p-5">
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="vault-gold-title">AVAILABLE WALLET &amp; CAP HEADROOM</p>
              <div className="mt-2">
                <OdometerNumber
                  value={snapshot.availableWalletUsd}
                  tickKey={tickKey}
                  pulseTone="emerald"
                  className="text-3xl font-bold tracking-tight text-white"
                />
              </div>
            </div>
            <VaultMedallion size="md">
              <Wallet className="h-4 w-4 text-[#F5B942]" />
            </VaultMedallion>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-800/80 pt-3">
            <span className="text-xs text-slate-400">
              Cap headroom:{' '}
              <strong className="font-mono-num text-[#F5B942]">
                {formatUsd(totalRemainingCap)}
              </strong>
            </span>

            {nearCapPackages.length > 0 ? (
              <button
                type="button"
                onClick={() => onQuickTopUp(nearCapPackages[0].principalUsd)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F5B942]/45 bg-[#F5B942]/12 px-3 py-1 font-mono-num text-[11px] font-bold text-[#F5B942] transition hover:border-[#F5B942] hover:bg-[#F5B942]/20"
              >
                <span>
                  {nearCapPackages.length} near 200% cap • Top Up
                </span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            ) : (
              <span className="font-mono-num text-[11px] text-slate-500">
                {activeCount > 0 ? 'All packages healthy' : 'Ready to activate'}
              </span>
            )}
          </div>
        </div>
      </TiltCard>
    </section>
  );
}
