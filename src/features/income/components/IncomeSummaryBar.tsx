import {
  OdometerNumber,
  SegmentedEnergyBar,
  TiltCard,
} from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import type { IncomeSnapshot } from '../types';

interface IncomeSummaryBarProps {
  snapshot: IncomeSnapshot;
  tickKey: number;
}

export function IncomeSummaryBar({ snapshot, tickKey }: IncomeSummaryBarProps) {
  const capPercent =
    snapshot.roiCap.capUsd > 0
      ? Math.min(100, (snapshot.roiCap.earnedUsd / snapshot.roiCap.capUsd) * 100)
      : 0;

  return (
    <TiltCard variant="sapphire" enableTilt={false} className="p-4 sm:p-5">
      <div className="space-y-4">
        {/* Balanced 3-column summary (2+1 full-width on 390px to prevent orphan cell) */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
          <div className="vault-titanium col-span-2 rounded-xl px-4 py-3 lg:col-span-1">
            <p className="font-mono-num text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
              Total earned
            </p>
            <OdometerNumber
              value={snapshot.summary.totalEarnedUsd}
              decimals={2}
              prefix="$"
              pulseTone="emerald"
              tickKey={tickKey}
              className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl"
            />
          </div>

          <div className="vault-titanium rounded-xl px-4 py-3">
            <p className="font-mono-num text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
              Withdrawn
            </p>
            <OdometerNumber
              value={snapshot.summary.withdrawnUsd}
              decimals={2}
              prefix="$"
              pulseTone="cyan"
              className="mt-1 text-lg font-bold tracking-tight text-white sm:text-2xl"
            />
          </div>

          <div className="vault-titanium rounded-xl px-4 py-3">
            <p className="font-mono-num text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
              Pending withdrawals
            </p>
            <OdometerNumber
              value={snapshot.summary.pendingWithdrawalsUsd}
              decimals={2}
              prefix="$"
              pulseTone="gold"
              className="mt-1 text-lg font-bold tracking-tight text-[#FCD377] sm:text-2xl"
            />
          </div>
        </div>

        {/* Slim ROI 200% Cap Momentum Meter */}
        <SegmentedEnergyBar
          label={`ROI 200% Cap Progress (${capPercent.toFixed(1)}%)`}
          currentText={formatUsd(snapshot.roiCap.earnedUsd)}
          targetText={formatUsd(snapshot.roiCap.capUsd)}
          percent={capPercent}
          tone="gold"
          segments={20}
        />
      </div>
    </TiltCard>
  );
}
