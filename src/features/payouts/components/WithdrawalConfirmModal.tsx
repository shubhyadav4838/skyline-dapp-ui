import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Loader2, ShieldCheck, X } from 'lucide-react';
import {
  DarkGlassButton,
  GoldVaultButton,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import { splitChecksumAddress } from '../data/mockData';
import type { PayoutRules, WithdrawalWalletType } from '../types';

interface WithdrawalConfirmModalProps {
  open: boolean;
  wallet: WithdrawalWalletType;
  amountUsd: number;
  availableBalanceUsd: number;
  destinationWallet: string;
  rules: PayoutRules;
  submitting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function WithdrawalConfirmModal({
  open,
  wallet,
  amountUsd,
  availableBalanceUsd,
  destinationWallet,
  rules,
  submitting,
  onClose,
  onConfirm,
}: WithdrawalConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, submitting, onClose]);

  const feeUsd = Number(((amountUsd * rules.processingFeePercent) / 100).toFixed(2));
  const netReceivedUsd = Math.max(0, Number((amountUsd - feeUsd).toFixed(2)));
  const remainingAfterHold = Math.max(0, Number((availableBalanceUsd - amountUsd).toFixed(2)));
  const walletLabel = wallet === 'roi' ? 'ROI WALLET' : 'MAIN WALLET';
  const { head, middle, tail } = splitChecksumAddress(destinationWallet);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (!submitting) onClose();
            }}
            className="absolute inset-0 bg-[#020611]/80 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Review Withdrawal Summary"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="vault-glass-gold vault-shadow-gold vault-noise relative z-10 w-full max-w-md rounded-t-2xl p-5 sm:rounded-2xl sm:p-6"
          >
            <div className="relative z-10">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <VaultMedallion size="md">
                    <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  </VaultMedallion>
                  <div>
                    <p className="vault-gold-title text-[10px]">
                      CONFIRM ON-CHAIN PAYOUT
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold text-white">
                      Review Withdrawal Summary
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  aria-label="Close confirmation modal"
                  className="btn-vault-darkglass flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg disabled:opacity-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-3.5">
                {/* Source Wallet */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-700/65 bg-[#071122]/85 px-3.5 py-2.5 text-xs">
                  <div>
                    <span className="text-[10px] tracking-[0.08em] text-slate-400 uppercase">
                      Source Wallet
                    </span>
                    <p className="font-mono-num mt-0.5 font-bold text-[#F5B942]">
                      {walletLabel}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400">
                      Remaining After Hold
                    </span>
                    <p className="font-mono-num mt-0.5 font-semibold text-white">
                      {formatUsd(remainingAfterHold)}
                    </p>
                  </div>
                </div>

                {/* Destination Wallet */}
                <div className="rounded-xl border border-[#38D4FF]/28 bg-[#071122]/90 px-3.5 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                      Destination Wallet
                    </span>
                    <span className="font-mono-num inline-flex items-center gap-1 rounded-full border border-[#38D4FF]/30 bg-[#38D4FF]/10 px-2 py-0.5 text-[9px] font-bold text-[#38D4FF]">
                      <ShieldCheck className="h-3 w-3" />
                      Saved &amp; Verified EVM
                    </span>
                  </div>
                  <p className="font-mono-num mt-1.5 break-all text-xs leading-relaxed">
                    <span className="font-bold text-[#F5B942]">{head}</span>
                    <span className="text-slate-400">{middle}</span>
                    <span className="font-bold text-[#F5B942]">{tail}</span>
                  </p>
                </div>

                {/* Financial Breakdown */}
                <div className="vault-titanium space-y-2 rounded-xl p-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Gross Withdrawal</span>
                    <span className="font-mono-num font-semibold text-white">
                      {formatUsd(amountUsd)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">
                      Processing Fee ({rules.processingFeePercent}%)
                    </span>
                    <span className="font-mono-num font-semibold text-[#10B981]">
                      {formatUsd(feeUsd)}
                    </span>
                  </div>
                  <div className="border-t border-slate-700/70 pt-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold tracking-[0.04em] text-slate-200 uppercase">
                        Exact Net Received
                      </span>
                      <span className="font-mono-num text-xl font-bold text-[#10B981]">
                        {formatUsd(netReceivedUsd)}
                      </span>
                    </div>
                  </div>
                  <p className="flex items-center gap-1.5 pt-1 text-[11px] text-slate-400">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#38D4FF]" />
                    <span>Estimated Settlement: {rules.estimatedWindowLabel}</span>
                  </p>
                </div>

                <p className="text-[11px] leading-relaxed text-slate-400">
                  Your requested amount is placed on hold immediately. If an administrator
                  rejects the request, the full hold is refunded to your {walletLabel}.
                </p>
              </div>

              <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
                <DarkGlassButton
                  onClick={onClose}
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  Cancel
                </DarkGlassButton>
                <GoldVaultButton
                  onClick={onConfirm}
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Placing Hold...</span>
                    </>
                  ) : (
                    <span>Confirm &amp; Place Hold</span>
                  )}
                </GoldVaultButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
