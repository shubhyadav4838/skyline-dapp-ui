import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import {
  MiniSparklineV1,
  OdometerNumber,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import type { PayoutsSnapshot } from '../types';

interface PayoutBentoSummaryProps {
  snapshot: PayoutsSnapshot;
  tickKey: number;
  onViewPending: () => void;
}

export function PayoutBentoSummary({
  snapshot,
  tickKey,
  onViewPending,
}: PayoutBentoSummaryProps) {
  const settledCount = snapshot.requests.filter((r) => r.status === 'approved').length;
  const pendingCount = snapshot.requests.filter((r) => r.status === 'pending').length;

  return (
    <section
      aria-label="Payout summary metrics"
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
    >
      {/* Left: TOTAL WITHDRAWN */}
      <TiltCard variant="sapphire" className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <VaultMedallion size="sm">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              </VaultMedallion>
              <h3 className="vault-gold-title">TOTAL WITHDRAWN</h3>
            </div>
            <div className="mt-3">
              <OdometerNumber
                value={snapshot.totalWithdrawnUsd}
                tickKey={tickKey}
                pulseTone="emerald"
                className="text-3xl font-bold tracking-tight text-white"
              />
            </div>
          </div>

          <div className="pt-2">
            <MiniSparklineV1 points={snapshot.withdrawnTrend} color="#10B981" />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-400">
            {settledCount} settled on-chain payout{settledCount === 1 ? '' : 's'}
          </span>
          <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-[#10B981]">
            0% platform fee deducted
          </span>
        </div>
      </TiltCard>

      {/* Right: PENDING PAYOUTS */}
      <TiltCard variant="sapphire" className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <VaultMedallion size="sm">
                <Clock className="h-4 w-4 text-[#F5B942]" />
              </VaultMedallion>
              <h3 className="vault-gold-title">PENDING PAYOUTS</h3>
            </div>
            <div className="mt-3">
              <OdometerNumber
                value={snapshot.pendingWithdrawalsUsd}
                tickKey={tickKey}
                pulseTone="gold"
                className="text-3xl font-bold tracking-tight text-white"
              />
            </div>
          </div>

          {pendingCount > 0 && (
            <button
              type="button"
              onClick={onViewPending}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[#F5B942]/35 bg-[#F5B942]/12 px-2.5 py-1 font-mono-num text-[10px] font-bold text-[#F5B942] transition hover:border-[#F5B942]/70"
            >
              <span>View Pending</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-400">
            {pendingCount} active hold{pendingCount === 1 ? '' : 's'} in review
          </span>
          <span className="font-mono-num text-[11px] text-slate-400">
            Safely reserved • Auto-refunded if rejected
          </span>
        </div>
      </TiltCard>
    </section>
  );
}
