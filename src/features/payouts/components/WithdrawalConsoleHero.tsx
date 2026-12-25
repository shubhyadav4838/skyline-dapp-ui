import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  GoldParticleBurst,
  GoldVaultButton,
  OdometerNumber,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import { PAYOUT_RULES_COPY, splitChecksumAddress } from '../data/mockData';
import type { PayoutRules, WithdrawalWalletType } from '../types';

const QUICK_PERCENTS = [
  { label: '25%', pct: 0.25 },
  { label: '50%', pct: 0.5 },
  { label: '75%', pct: 0.75 },
  { label: 'MAX', pct: 1 },
];

interface WithdrawalConsoleHeroProps {
  selectedWallet: WithdrawalWalletType;
  availableBalanceUsd: number;
  amountInput: string;
  savedPayoutWallet: string;
  rules: PayoutRules;
  burstId: number;
  tickKey: number;
  onSelectWallet: (wallet: WithdrawalWalletType) => void;
  onChangeAmount: (next: string) => void;
  onRequestReview: () => void;
  onChangePayoutWallet: () => void;
  onCopyAddress: (address: string) => void;
}

export function WithdrawalConsoleHero({
  selectedWallet,
  availableBalanceUsd,
  amountInput,
  savedPayoutWallet,
  rules,
  burstId,
  tickKey,
  onSelectWallet,
  onChangeAmount,
  onRequestReview,
  onChangePayoutWallet,
  onCopyAddress,
}: WithdrawalConsoleHeroProps) {
  const [addressCopied, setAddressCopied] = useState(false);

  const minRequired =
    selectedWallet === 'roi' ? rules.minRoiWithdrawalUsd : rules.minMainWithdrawalUsd;
  const walletTitle = selectedWallet === 'roi' ? 'ROI' : 'Main';

  const parsedAmount = Number(amountInput.replace(/,/g, '').trim());
  const hasInput = amountInput.trim().length > 0;
  const isNumeric = hasInput && Number.isFinite(parsedAmount);
  const feeUsd = isNumeric && parsedAmount > 0
    ? Number(((parsedAmount * rules.processingFeePercent) / 100).toFixed(2))
    : 0;
  const netReceivedUsd = isNumeric && parsedAmount > 0
    ? Math.max(0, Number((parsedAmount - feeUsd).toFixed(2)))
    : 0;

  let validationError: string | null = null;
  if (hasInput && (!isNumeric || parsedAmount <= 0)) {
    validationError = 'Enter a valid USD amount.';
  } else if (isNumeric && parsedAmount < minRequired) {
    validationError = `Minimum ${walletTitle} withdrawal is ${formatUsd(minRequired)}.`;
  } else if (isNumeric && parsedAmount > availableBalanceUsd + 0.0001) {
    validationError = `Exceeds available ${walletTitle} balance (${formatUsd(availableBalanceUsd)}).`;
  }

  const canSubmit =
    isNumeric &&
    parsedAmount >= minRequired &&
    parsedAmount <= availableBalanceUsd + 0.0001;

  const { head, middle, tail } = splitChecksumAddress(savedPayoutWallet);

  const handleQuickPct = (pct: number) => {
    if (availableBalanceUsd <= 0) return;
    const raw = Math.floor(availableBalanceUsd * pct * 100) / 100;
    onChangeAmount(raw.toFixed(2));
  };

  const handleCopy = () => {
    onCopyAddress(savedPayoutWallet);
    setAddressCopied(true);
    window.setTimeout(() => setAddressCopied(false), 1800);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onRequestReview();
  };

  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left 7 Cols: RequestWithdrawalCard */}
      <div className="relative lg:col-span-7">
        <TiltCard variant="gold" heroSweep className="p-5 sm:p-6">
          <GoldParticleBurst burstId={burstId} />

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <VaultMedallion size="md">
                <Send className="h-4 w-4 text-[#F5B942]" />
              </VaultMedallion>
              <div>
                <h2 className="vault-gold-title">REQUEST A WITHDRAWAL</h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Instant hold placed on submit • Admin approves on-chain
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-1 font-mono-num text-[10px] font-semibold tracking-[0.04em] text-[#10B981]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              Verified On-Chain Settlement • Zero Hidden Fees
            </span>
          </div>

          <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
            {/* Wallet dropdown (synced 2-way with Row 1 selector cards) */}
            <div>
              <label
                htmlFor="payout-wallet-select"
                className="mb-1.5 block text-xs font-semibold text-slate-300"
              >
                Wallet
              </label>
              <div className="relative">
                <select
                  id="payout-wallet-select"
                  value={selectedWallet}
                  onChange={(e) =>
                    onSelectWallet(e.target.value as WithdrawalWalletType)
                  }
                  className="w-full cursor-pointer appearance-none rounded-xl border border-slate-700/75 bg-[#071122]/90 py-2.5 pr-10 pl-3.5 text-sm font-medium text-white transition focus:border-[#F5B942]/65 focus:outline-none focus:ring-2 focus:ring-[#F5B942]/20"
                >
                  <option value="roi" className="bg-[#091326] text-white">
                    ROI wallet
                  </option>
                  <option value="main" className="bg-[#091326] text-white">
                    Main wallet
                  </option>
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                />
              </div>
            </div>

            {/* Amount (USD) input + quick-amount pills */}
            <div>
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="payout-amount-input"
                  className="text-xs font-semibold text-slate-300"
                >
                  Amount (USD)
                </label>
                <span className="font-mono-num text-[11px] text-slate-400">
                  Available:{' '}
                  <span className="font-semibold text-white">
                    {formatUsd(availableBalanceUsd)}
                  </span>{' '}
                  • Min {formatUsd(minRequired)}
                </span>
              </div>

              <div className="relative">
                <span
                  aria-hidden="true"
                  className="font-mono-num pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-base font-bold text-[#F5B942]"
                >
                  $
                </span>
                <input
                  id="payout-amount-input"
                  type="text"
                  inputMode="decimal"
                  value={amountInput}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/[^0-9.]/g, '');
                    const parts = cleaned.split('.');
                    const normalized =
                      parts.length > 2
                        ? `${parts[0]}.${parts.slice(1).join('')}`
                        : cleaned;
                    onChangeAmount(normalized);
                  }}
                  placeholder="10.00"
                  aria-invalid={Boolean(validationError)}
                  aria-describedby={
                    validationError ? 'payout-amount-error' : 'payout-net-breakdown'
                  }
                  className={`font-mono-num w-full rounded-xl border bg-[#071122]/90 py-3 pr-4 pl-8 text-lg font-bold text-white placeholder:text-slate-600 transition focus:outline-none focus:ring-2 ${
                    validationError
                      ? 'border-[#F43F5E]/65 focus:border-[#F43F5E] focus:ring-[#F43F5E]/20'
                      : 'border-slate-700/75 focus:border-[#F5B942]/65 focus:ring-[#F5B942]/20'
                  }`}
                />
              </div>

              {/* Quick-amount percentage pills (>= 40px mobile tap targets) */}
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {QUICK_PERCENTS.map(({ label, pct }) => {
                  const targetAmt = Math.floor(availableBalanceUsd * pct * 100) / 100;
                  const isActive =
                    availableBalanceUsd > 0 &&
                    isNumeric &&
                    Math.abs(parsedAmount - targetAmt) < 0.01;
                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={availableBalanceUsd <= 0}
                      onClick={() => handleQuickPct(pct)}
                      className={`font-mono-num min-h-[40px] cursor-pointer rounded-xl border px-2 text-xs font-bold tracking-[0.06em] transition disabled:cursor-not-allowed disabled:opacity-40 ${
                        isActive
                          ? 'border-[#F5B942]/70 bg-[#F5B942]/18 text-[#F5B942] shadow-[0_0_16px_-4px_rgba(245,185,66,0.35)]'
                          : 'border-slate-700/70 bg-[#081326]/85 text-slate-300 hover:border-[#38D4FF]/50 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {validationError ? (
                <p
                  id="payout-amount-error"
                  role="alert"
                  className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#F43F5E]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{validationError}</span>
                </p>
              ) : availableBalanceUsd < minRequired ? (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#F5B942]/90">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Balance is below the {formatUsd(minRequired)} minimum required to submit a{' '}
                    {walletTitle} withdrawal.
                  </span>
                </p>
              ) : null}
            </div>

            {/* Live Gross / Fee / Net Received Breakdown */}
            <div
              id="payout-net-breakdown"
              className="vault-titanium rounded-xl p-4"
            >
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Gross Amount</span>
                  <span className="font-mono-num font-semibold text-white">
                    {formatUsd(isNumeric && parsedAmount > 0 ? parsedAmount : 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">
                    Network / Platform Fee ({rules.processingFeePercent}%)
                  </span>
                  <span className="font-mono-num font-semibold text-[#10B981]">
                    {formatUsd(feeUsd)}
                  </span>
                </div>
                <div className="border-t border-slate-700/60 pt-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold tracking-[0.04em] text-slate-200 uppercase">
                        Exact Net Received
                      </span>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                        <Clock className="h-3 w-3 text-[#38D4FF]" />
                        <span>{rules.estimatedWindowLabel}</span>
                      </p>
                    </div>
                    <OdometerNumber
                      value={netReceivedUsd}
                      tickKey={tickKey}
                      pulseTone="emerald"
                      className="text-2xl font-bold text-[#10B981]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Saved Payout Wallet Verification Box */}
            <div className="rounded-xl border border-[#38D4FF]/22 bg-[#071122]/85 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-300">
                  Payout wallet
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#38D4FF]/30 bg-[#38D4FF]/10 px-2 py-0.5 font-mono-num text-[9px] font-bold tracking-[0.08em] text-[#38D4FF]">
                  <ShieldCheck className="h-3 w-3" />
                  SAVED &amp; VERIFIED • EVM
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#040B18]/90 px-3 py-2">
                <code
                  title={savedPayoutWallet}
                  className="font-mono-num min-w-0 truncate text-xs sm:text-[13px]"
                >
                  <span className="font-bold text-[#F5B942]">{head}</span>
                  <span className="hidden text-slate-400 sm:inline">{middle}</span>
                  <span className="text-slate-500 sm:hidden">...</span>
                  <span className="font-bold text-[#F5B942]">{tail}</span>
                </code>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy payout wallet address"
                  className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-700/80 bg-[#0B172C] px-2.5 font-mono-num text-[10px] font-semibold text-slate-200 transition hover:border-[#F5B942]/50 hover:text-white"
                >
                  {addressCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                      <span className="text-[#10B981]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#F5B942]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Withdrawals are sent only to the payout wallet saved on your account.{' '}
                <button
                  type="button"
                  onClick={onChangePayoutWallet}
                  className="cursor-pointer whitespace-nowrap font-semibold text-[#38D4FF] underline decoration-[#38D4FF]/50 underline-offset-2 transition hover:text-[#7CE4FF]"
                >
                  Change payout wallet
                </button>
              </p>
            </div>

            {/* Primary Metallic Gold CTA */}
            <div className="pt-1">
              <GoldVaultButton
                type="submit"
                size="lg"
                disabled={!canSubmit}
                className="w-full sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Request {walletTitle} withdrawal</span>
              </GoldVaultButton>
            </div>
          </form>
        </TiltCard>
      </div>

      {/* Right 5 Cols: WithdrawalRulesCard */}
      <div className="lg:col-span-5">
        <TiltCard variant="sapphire" className="flex h-full flex-col p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <VaultMedallion size="md">
              <ShieldCheck className="h-4 w-4 text-[#F5B942]" />
            </VaultMedallion>
            <div>
              <h2 className="vault-gold-title">WITHDRAWAL RULES</h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Transparent limits &amp; zero hidden deductions
              </p>
            </div>
          </div>

          {/* 3 Properly Spaced RuleStatPill Cards (fixes flush screenshot quirk) */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="vault-titanium rounded-xl p-3.5">
              <p className="text-[11px] font-medium text-slate-400">
                Minimum ROI withdrawal
              </p>
              <p className="font-mono-num mt-1.5 text-lg font-bold text-white">
                {formatUsd(rules.minRoiWithdrawalUsd)}
              </p>
            </div>

            <div className="vault-titanium rounded-xl p-3.5">
              <p className="text-[11px] font-medium text-slate-400">
                Minimum Main withdrawal
              </p>
              <p className="font-mono-num mt-1.5 text-lg font-bold text-white">
                {formatUsd(rules.minMainWithdrawalUsd)}
              </p>
            </div>

            <div className="vault-titanium rounded-xl p-3.5 sm:col-span-2">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-300">Processing fee</p>
                <p className="font-mono-num text-xl font-bold text-[#10B981]">
                  {rules.processingFeePercent}%
                </p>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                100% of your requested withdrawal amount arrives on-chain.
              </p>
            </div>
          </div>

          {/* 3-Step Settlement Clarity Rail */}
          <div className="mt-5 rounded-xl border border-slate-700/60 bg-[#071122]/80 p-4">
            <p className="font-mono-num text-[10px] font-bold tracking-[0.12em] text-[#38D4FF] uppercase">
              SETTLEMENT TIMELINE
            </p>
            <ol className="mt-3 space-y-2.5 text-xs">
              <li className="flex items-start gap-2.5">
                <span className="font-mono-num flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#F5B942]/45 bg-[#F5B942]/12 text-[10px] font-bold text-[#F5B942]">
                  01
                </span>
                <div>
                  <span className="font-semibold text-white">Submitted &amp; Held</span>
                  <p className="text-[11px] text-slate-400">
                    Amount locks safely to prevent duplicate withdrawals.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-num flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#38D4FF]/45 bg-[#38D4FF]/12 text-[10px] font-bold text-[#38D4FF]">
                  02
                </span>
                <div>
                  <span className="font-semibold text-white">Admin Review &amp; Hash</span>
                  <p className="text-[11px] text-slate-400">
                    Administrator verifies wallet destination and dispatches payout.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-num flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#10B981]/45 bg-[#10B981]/12 text-[10px] font-bold text-[#10B981]">
                  03
                </span>
                <div>
                  <span className="font-semibold text-white">Settled On-Chain</span>
                  <p className="text-[11px] text-slate-400">
                    TX hash recorded permanently; rejections refund immediately.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* 3 Verbatim Policy Paragraphs from COMPONENTS.md */}
          <div className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-400">
            {PAYOUT_RULES_COPY.map((paragraph) => (
              <p key={paragraph} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5B942]/80" />
                <span>{paragraph}</span>
              </p>
            ))}
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
