import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDown,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { DarkGlassButton, GoldVaultButton } from '../../../components/VaultPrimitives';
import type { ProfileConfirmAction } from '../types';

interface ProfileConfirmModalProps {
  action: ProfileConfirmAction;
  currentPayoutWallet: string;
  submitting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

function DiffAddressParts({
  address,
  tone,
}: {
  address: string;
  tone: 'current' | 'new';
}) {
  const clean = address.trim();
  const head = clean.slice(0, 6);
  const mid = clean.slice(6, -6);
  const tail = clean.slice(-6);

  const highlight = tone === 'new' ? 'text-[#34D399]' : 'text-[#F5B942]';

  return (
    <p className="mt-1 font-mono-num text-xs leading-relaxed break-all sm:text-[13px]">
      <span className={`font-bold ${highlight}`}>{head}</span>
      <span className="text-slate-400">{mid}</span>
      <span className={`font-bold ${highlight}`}>{tail}</span>
    </p>
  );
}

export function ProfileConfirmModal({
  action,
  currentPayoutWallet,
  submitting,
  onClose,
  onConfirm,
}: ProfileConfirmModalProps) {
  useEffect(() => {
    if (!action) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [action, submitting, onClose]);

  const isWalletUpdate = action?.kind === 'update-wallet';

  return (
    <AnimatePresence>
      {action && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-confirm-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (!submitting) onClose();
            }}
            className="absolute inset-0 bg-[#020611]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className={`vault-glass-gold vault-shadow-gold relative z-10 w-full max-w-lg rounded-t-2xl border p-5 sm:rounded-2xl sm:p-6 ${
              isWalletUpdate
                ? 'border-[#F5B942]/45'
                : 'border-[#F43F5E]/45'
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    isWalletUpdate
                      ? 'border-[#F5B942]/45 bg-[#F5B942]/14 text-[#F5B942]'
                      : 'border-[#F43F5E]/45 bg-[#F43F5E]/14 text-[#F43F5E]'
                  }`}
                >
                  {isWalletUpdate ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <ShieldAlert className="h-5 w-5" />
                  )}
                </span>
                <div>
                  <h2
                    id="profile-confirm-title"
                    className="text-base font-bold text-white sm:text-lg"
                  >
                    {isWalletUpdate
                      ? 'Review Payout Wallet Change'
                      : 'Sign Out of SKY LINE?'}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {isWalletUpdate
                      ? 'Signature Nutrition Label • Verify before saving'
                      : 'Wallet-signed session confirmation'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={onClose}
                aria-label="Close confirmation modal"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-700/80 bg-[#0A1529]/90 text-slate-300 transition hover:text-white disabled:opacity-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isWalletUpdate ? (
              <div className="mt-5 space-y-4">
                {/* Signature Nutrition Label */}
                <div className="grid grid-cols-1 gap-2 rounded-xl border border-[#38D4FF]/24 bg-[#061224]/90 p-3.5 text-xs sm:grid-cols-3">
                  <div>
                    <span className="block font-mono-num text-[9px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                      Action
                    </span>
                    <span className="mt-0.5 block font-semibold text-white">
                      Update Payout Destination
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono-num text-[9px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                      Scope
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#F5B942]">
                      Future Withdrawals Only
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono-num text-[9px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                      Token Spend Risk
                    </span>
                    <span className="mt-0.5 block font-mono-num font-bold text-[#34D399]">
                      None (0.00)
                    </span>
                  </div>
                </div>

                {/* Current -> New Visual Diff */}
                <div className="space-y-2">
                  <div className="rounded-xl border border-slate-700/80 bg-[#050C1B] p-3">
                    <span className="block font-mono-num text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                      Current Payout Wallet
                    </span>
                    <DiffAddressParts address={currentPayoutWallet} tone="current" />
                  </div>

                  <div className="flex justify-center">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#F5B942]/35 bg-[#0A1529] text-[#F5B942]">
                      <ArrowDown className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#10B981]/45 bg-[#06211A]/60 p-3">
                    <span className="block font-mono-num text-[10px] font-semibold tracking-[0.1em] text-[#34D399] uppercase">
                      New Payout Wallet
                    </span>
                    <DiffAddressParts address={action.newAddress} tone="new" />
                  </div>
                </div>

                <p className="flex items-start gap-2 rounded-xl border border-[#F5B942]/24 bg-[#F5B942]/8 px-3 py-2.5 text-xs text-slate-300">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5B942]" />
                  <span>
                    Compare the highlighted first-6 and last-6 characters against your
                    receiving wallet before confirming.
                  </span>
                </p>

                <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
                  <DarkGlassButton
                    size="md"
                    disabled={submitting}
                    onClick={onClose}
                    className="min-h-[44px] w-full sm:w-auto"
                  >
                    <span>Cancel / Keep current wallet</span>
                  </DarkGlassButton>
                  <GoldVaultButton
                    size="md"
                    disabled={submitting}
                    onClick={onConfirm}
                    className="min-h-[44px] w-full sm:w-auto"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>
                      {submitting ? 'Saving...' : 'Confirm & Save Payout Wallet'}
                    </span>
                  </GoldVaultButton>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-relaxed text-slate-300">
                  Signing out disconnects your current wallet-signed session on this
                  device. Your funds, active plan standing, and payout wallet settings
                  remain completely safe on-chain.
                </p>

                <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
                  <DarkGlassButton
                    size="md"
                    disabled={submitting}
                    onClick={onClose}
                    className="min-h-[44px] w-full sm:w-auto"
                  >
                    <span>Stay signed in</span>
                  </DarkGlassButton>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={onConfirm}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#F43F5E]/65 bg-[#F43F5E]/22 px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(244,63,94,0.45)] transition hover:bg-[#F43F5E]/34 active:translate-y-[2px] disabled:opacity-50 sm:w-auto"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign out now</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
