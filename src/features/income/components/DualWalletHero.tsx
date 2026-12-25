import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  GoldParticleBurst,
  GoldVaultButton,
  OdometerNumber,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import { WALLET_ROUTING_RULES } from '../data/mockData';
import type { IncomeSnapshot } from '../types';

interface DualWalletHeroProps {
  snapshot: IncomeSnapshot;
  roiTickKey: number;
  microDigits: string;
  mainBurstId: number;
  roiBurstId: number;
  onWithdrawMain: () => void;
  onWithdrawRoi: () => void;
}

export function DualWalletHero({
  snapshot,
  roiTickKey,
  microDigits,
  mainBurstId,
  roiBurstId,
  onWithdrawMain,
  onWithdrawRoi,
}: DualWalletHeroProps) {
  const [rulesOpen, setRulesOpen] = useState(false);
  const totalClaimable = snapshot.wallets.mainWalletUsd + snapshot.wallets.roiWalletUsd;
  const isPopulated = snapshot.mode === 'populated';

  return (
    <div className="space-y-4">
      {/* Combined Total Claimable + Velocity Strip + T2 Routing Rules */}
      <div className="vault-glass vault-shadow-sapphire vault-noise rounded-2xl px-4 py-3.5 sm:px-5">
        <div className="relative z-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="vault-gold-title">TOTAL CLAIMABLE</span>
            <OdometerNumber
              value={totalClaimable}
              decimals={2}
              prefix="$"
              pulseTone="gold"
              tickKey={roiTickKey}
              className="text-xl font-bold tracking-tight text-white sm:text-2xl"
            />
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono-num text-[10px] font-semibold ${
                isPopulated
                  ? 'border-[#10B981]/38 bg-[#10B981]/12 text-[#10B981]'
                  : 'border-slate-700/70 bg-slate-900/80 text-slate-400'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              {isPopulated
                ? `+${formatUsd(snapshot.todayVelocityUsd)} today • 0.5%/day active`
                : 'Vault idle • Ready for activation'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setRulesOpen((open) => !open)}
            aria-expanded={rulesOpen}
            className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-medium text-slate-300 transition hover:bg-white/[0.04] hover:text-white"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#38D4FF]" />
            <span>How wallet routing &amp; settlements work</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                rulesOpen ? 'rotate-180 text-[#F5B942]' : ''
              }`}
            />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {rulesOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 overflow-hidden"
            >
              <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-white/[0.07] pt-3 sm:grid-cols-2 lg:grid-cols-4">
                {WALLET_ROUTING_RULES.map((rule) => (
                  <div
                    key={rule.title}
                    className="rounded-xl border border-[#38D4FF]/16 bg-[#061121]/85 p-3"
                  >
                    <p className="font-mono-num text-[10px] font-bold tracking-[0.06em] text-[#38D4FF]">
                      {rule.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                      {rule.body}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2-Column Wallet Bento: MAIN WALLET (Left) | ROI WALLET (Right) per 03-income spec */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* MAIN WALLET (Left) */}
        <TiltCard variant="gold" heroSweep enableTilt={false} className="h-full p-5 sm:p-6">
          <div className="flex h-full flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="vault-gold-title">MAIN WALLET</h2>
                  <p className="mt-1 font-mono-num text-[10px] tracking-[0.08em] text-[#FCD377]/80 uppercase">
                    NETWORK • ROYALTY • REWARDS
                  </p>
                </div>
                <VaultMedallion size="md">
                  <Wallet className="h-4 w-4 text-[#F5B942]" />
                </VaultMedallion>
              </div>

              <div className="pt-1">
                <OdometerNumber
                  value={snapshot.wallets.mainWalletUsd}
                  decimals={2}
                  prefix="$"
                  pulseTone="gold"
                  className="text-3xl font-bold tracking-tight text-white sm:text-[38px]"
                />
              </div>

              <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                Level income, ROI overrides, royalty, rewards and adjustments.
              </p>
            </div>

            <div className="relative pt-1">
              <GoldVaultButton
                onClick={onWithdrawMain}
                className="w-full justify-center sm:w-auto"
              >
                <span>Withdraw Main</span>
                <ArrowRight className="h-4 w-4" />
              </GoldVaultButton>
              <GoldParticleBurst burstId={mainBurstId} />
            </div>
          </div>
        </TiltCard>

        {/* ROI WALLET (Right) */}
        <TiltCard variant="sapphire" enableTilt={false} className="h-full p-5 sm:p-6">
          <div className="flex h-full flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="vault-gold-title">ROI WALLET</h2>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono-num text-[10px] tracking-[0.08em] text-[#38D4FF]/90 uppercase">
                    {isPopulated && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
                    )}
                    <span>{isPopulated ? 'LIVE DAILY ACCRUAL • 0.5%/DAY' : 'PERSONAL VAULT ROI'}</span>
                  </p>
                </div>
                <VaultMedallion size="md">
                  <TrendingUp className="h-4 w-4 text-[#F5B942]" />
                </VaultMedallion>
              </div>

              <div className="pt-1">
                <OdometerNumber
                  value={snapshot.wallets.roiWalletUsd}
                  decimals={2}
                  prefix="$"
                  microDigits={isPopulated ? microDigits : undefined}
                  pulseTone="emerald"
                  tickKey={roiTickKey}
                  className="text-3xl font-bold tracking-tight text-white sm:text-[38px]"
                />
              </div>

              <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                Own daily ROI only, with a separate withdrawal option.
              </p>
            </div>

            <div className="relative pt-1">
              <GoldVaultButton
                onClick={onWithdrawRoi}
                className="w-full justify-center sm:w-auto"
              >
                <span>Withdraw ROI</span>
                <ArrowRight className="h-4 w-4" />
              </GoldVaultButton>
              <GoldParticleBurst burstId={roiBurstId} />
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  );
}
