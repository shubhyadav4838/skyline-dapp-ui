import { CheckCircle2, Clock, TrendingUp, Wallet } from 'lucide-react';
import {
  OdometerNumber,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import type { WithdrawalWalletType } from '../types';

interface WalletSelectorRowProps {
  selectedWallet: WithdrawalWalletType;
  roiBalanceUsd: number;
  mainBalanceUsd: number;
  roiHoldUsd: number;
  mainHoldUsd: number;
  minRoiUsd: number;
  minMainUsd: number;
  tickKey: number;
  settlementPulseWallet: WithdrawalWalletType | null;
  onSelectWallet: (wallet: WithdrawalWalletType) => void;
}

export function WalletSelectorRow({
  selectedWallet,
  roiBalanceUsd,
  mainBalanceUsd,
  roiHoldUsd,
  mainHoldUsd,
  minRoiUsd,
  minMainUsd,
  tickKey,
  settlementPulseWallet,
  onSelectWallet,
}: WalletSelectorRowProps) {
  const wallets: Array<{
    type: WithdrawalWalletType;
    title: string;
    balanceUsd: number;
    holdUsd: number;
    description: string;
    icon: typeof TrendingUp;
  }> = [
    {
      type: 'roi',
      title: 'ROI WALLET',
      balanceUsd: roiBalanceUsd,
      holdUsd: roiHoldUsd,
      description: `Own daily ROI · minimum ${formatUsd(minRoiUsd)}`,
      icon: TrendingUp,
    },
    {
      type: 'main',
      title: 'MAIN WALLET',
      balanceUsd: mainBalanceUsd,
      holdUsd: mainHoldUsd,
      description: `Level income, overrides, royalty, rewards · minimum ${formatUsd(minMainUsd)}`,
      icon: Wallet,
    },
  ];

  return (
    <section
      aria-label="Select withdrawal wallet"
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
    >
      {wallets.map(({ type, title, balanceUsd, holdUsd, description, icon: Icon }) => {
        const isSelected = selectedWallet === type;
        const isPulsing = settlementPulseWallet === type;

        return (
          <button
            key={type}
            type="button"
            onClick={() => onSelectWallet(type)}
            aria-pressed={isSelected}
            className="group h-full w-full cursor-pointer rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]/70"
          >
            <TiltCard
              variant={isSelected ? 'gold' : 'sapphire'}
              className={`p-5 transition-all duration-300 ${
                isPulsing
                  ? 'ring-2 ring-[#10B981]/75 shadow-[0_0_28px_rgba(16,185,129,0.28)]'
                  : ''
              }`}
            >
              {/* Symmetric aligned header row on BOTH cards (fixes screenshot wrap quirk) */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <VaultMedallion size="md">
                    <Icon className="h-4 w-4 text-[#F5B942]" />
                  </VaultMedallion>
                  <span className="vault-gold-title truncate">{title}</span>
                </div>

                {isSelected ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#F5B942]/45 bg-[#F5B942]/14 px-2.5 py-1 font-mono-num text-[10px] font-bold tracking-[0.06em] text-[#F5B942]">
                    <CheckCircle2 className="h-3 w-3 text-[#10B981]" />
                    Selected
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center rounded-full border border-slate-700/70 bg-[#081326]/80 px-2.5 py-1 font-mono-num text-[10px] font-medium text-slate-400 transition group-hover:border-[#38D4FF]/45 group-hover:text-slate-200">
                    Select wallet
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
                <OdometerNumber
                  value={balanceUsd}
                  tickKey={isSelected ? tickKey : 0}
                  pulseTone={isPulsing ? 'emerald' : 'gold'}
                  className="text-3xl font-bold tracking-tight text-white sm:text-[34px]"
                />

                {holdUsd > 0 && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#F5B942]/30 bg-[#F5B942]/10 px-2.5 py-1 font-mono-num text-[10px] font-semibold text-[#F5B942]">
                    <Clock className="h-3 w-3" />
                    On hold: {formatUsd(holdUsd)}
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                {description}
              </p>
            </TiltCard>
          </button>
        );
      })}
    </section>
  );
}
