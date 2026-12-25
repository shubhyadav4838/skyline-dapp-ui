import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Save,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import {
  GoldVaultButton,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import {
  hasMixedCaseChecksum,
  isValidEvmAddress,
  truncateEvmAddress,
} from '../data/mockData';
import { CopyActionButton } from './CopyActionButton';

interface PayoutWalletCardProps {
  currentAddress: string;
  newAddressInput: string;
  onChangeNewAddress: (next: string) => void;
  onRequestSave: (trimmedAddress: string) => void;
  onCopied: (message: string) => void;
}

function HighlightedEvmAddress({ address }: { address: string }) {
  const clean = address.trim();
  const head = clean.slice(0, 6);
  const mid = clean.slice(6, -6);
  const tail = clean.slice(-6);

  return (
    <span className="font-mono-num text-xs leading-relaxed break-all sm:text-[13px]">
      <span className="font-bold text-[#F5B942]">{head}</span>
      <span className="text-slate-300">{mid}</span>
      <span className="font-bold text-[#38D4FF]">{tail}</span>
    </span>
  );
}

export function PayoutWalletCard({
  currentAddress,
  newAddressInput,
  onChangeNewAddress,
  onRequestSave,
  onCopied,
}: PayoutWalletCardProps) {
  const trimmed = newAddressInput.trim();
  const isEmpty = trimmed.length === 0;
  const isFormatValid = isValidEvmAddress(trimmed);
  const isSameAddress =
    isFormatValid && trimmed.toLowerCase() === currentAddress.trim().toLowerCase();
  const canSubmit = isFormatValid && !isSameAddress;
  const showChecksumNote = canSubmit && !hasMixedCaseChecksum(trimmed);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onRequestSave(trimmed);
  };

  return (
    <TiltCard variant="sapphire" className="h-full p-5 sm:p-6">
      <div className="relative z-10 flex h-full flex-col gap-5">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <VaultMedallion size="md">
              <Wallet className="h-4 w-4 text-[#F5B942]" />
            </VaultMedallion>
            <div>
              <h3 className="vault-gold-title">PAYOUT WALLET</h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Withdrawal destination bound to your account
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/38 bg-[#10B981]/12 px-3 py-1 font-mono-num text-[10px] font-bold tracking-[0.08em] text-[#34D399] uppercase">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>SAVED & VERIFIED • EVM</span>
          </span>
        </div>

        {/* Verbatim description from COMPONENTS.md */}
        <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
          Withdrawals are paid only to this wallet. It was set to your registration wallet
          when you joined; change it here if you want payouts sent to a different address.
        </p>

        {/* Current payout wallet */}
        <div className="vault-titanium rounded-xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="block font-mono-num text-[10px] font-semibold tracking-[0.11em] text-slate-400 uppercase">
                Current payout wallet
              </span>
              <div className="mt-1.5 rounded-lg border border-slate-700/75 bg-[#040915] px-3 py-2.5">
                <HighlightedEvmAddress address={currentAddress} />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-400">
                Highlighted:{' '}
                <span className="font-mono-num font-semibold text-[#F5B942]">
                  first 6
                </span>{' '}
                &amp;{' '}
                <span className="font-mono-num font-semibold text-[#38D4FF]">last 6</span>{' '}
                characters for quick anti-tamper verification.
              </p>
            </div>

            <CopyActionButton
              value={currentAddress}
              label="Copy"
              onCopied={() => onCopied('Current payout wallet copied to clipboard')}
              className="w-full shrink-0 sm:w-auto"
            />
          </div>
        </div>

        {/* Update payout wallet form */}
        <form onSubmit={handleSubmit} noValidate className="mt-auto space-y-3.5">
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="new-payout-wallet"
                className="font-mono-num text-[11px] font-semibold tracking-[0.08em] text-slate-200 uppercase"
              >
                New payout wallet address
              </label>
              <span
                className={`font-mono-num text-[11px] font-semibold ${
                  isFormatValid && !isSameAddress
                    ? 'text-[#34D399]'
                    : !isEmpty && (!isFormatValid || isSameAddress)
                      ? 'text-[#F43F5E]'
                      : 'text-slate-400'
                }`}
              >
                {trimmed.length}/42 chars
              </span>
            </div>

            <input
              id="new-payout-wallet"
              type="text"
              inputMode="text"
              autoComplete="off"
              spellCheck={false}
              value={newAddressInput}
              onChange={(e) => onChangeNewAddress(e.target.value)}
              placeholder="0x..."
              aria-invalid={!isEmpty && !canSubmit}
              aria-describedby="payout-wallet-helper"
              className={`min-h-[44px] w-full rounded-xl border bg-[#060E1F]/95 px-3.5 py-2.5 font-mono-num text-sm text-white placeholder-slate-500 outline-none transition ${
                isEmpty
                  ? 'border-slate-700/80 focus:border-[#F5B942]/70'
                  : canSubmit
                    ? 'border-[#10B981]/60 focus:border-[#10B981]'
                    : 'border-[#F43F5E]/70 focus:border-[#F43F5E]'
              }`}
            />

            <div id="payout-wallet-helper" className="mt-2 space-y-2">
              {isEmpty && (
                <p className="text-xs text-slate-400">
                  Enter a 42-character <code className="font-mono-num text-slate-300">0x</code>{' '}
                  EVM payout address.
                </p>
              )}

              {!isEmpty && !isFormatValid && (
                <p
                  role="alert"
                  className="flex items-start gap-1.5 text-xs font-medium text-[#F43F5E]"
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    Must start with <code className="font-mono-num">0x</code> and contain
                    40 hex characters (currently {trimmed.length}/42).
                  </span>
                </p>
              )}

              {isSameAddress && (
                <p
                  role="alert"
                  className="flex items-start gap-1.5 text-xs font-medium text-[#F43F5E]"
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    Matches your current payout wallet — enter a different address.
                  </span>
                </p>
              )}

              {canSubmit && (
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-2 text-xs text-[#A7F3D0]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                    <span className="font-medium">Valid new destination:</span>
                    <span className="font-mono-num font-semibold text-white">
                      {truncateEvmAddress(currentAddress, 6, 4)}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                    <span className="font-mono-num font-bold text-[#34D399]">
                      {truncateEvmAddress(trimmed, 6, 4)}
                    </span>
                  </div>

                  {showChecksumNote && (
                    <p className="text-[11px] text-[#FCD377]">
                      Advisory: address is not mixed-case EIP-55 checksummed — double-check
                      the highlighted characters in the review step.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <GoldVaultButton
              type="submit"
              size="lg"
              disabled={!canSubmit}
              className="min-h-[44px] w-full sm:w-auto"
            >
              <Save className="h-4 w-4" />
              <span>Save payout wallet</span>
            </GoldVaultButton>
            <span className="text-[11px] text-slate-400">
              Review diff modal opens before any change is saved.
            </span>
          </div>
        </form>
      </div>
    </TiltCard>
  );
}
