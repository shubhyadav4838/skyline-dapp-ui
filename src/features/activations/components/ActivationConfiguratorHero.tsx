import type { CSSProperties, FormEvent, RefObject } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Layers,
  Loader2,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  GoldParticleBurst,
  GoldVaultButton,
  OdometerNumber,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { formatUsd } from '../../../data/dashboardMock';
import type { ActivationConfig } from '../types';

interface ActivationConfiguratorHeroProps {
  sectionRef: RefObject<HTMLElement | null>;
  config: ActivationConfig;
  availableWalletUsd: number;
  amountInput: string;
  txHash: string;
  referenceNote: string;
  submitting: boolean;
  burstId: number;
  onChangeAmount: (next: string) => void;
  onChangeTxHash: (next: string) => void;
  onChangeReference: (next: string) => void;
  onSubmit: () => void;
}

const SLIDER_MAX = 5000;

export function ActivationConfiguratorHero({
  sectionRef,
  config,
  availableWalletUsd,
  amountInput,
  txHash,
  referenceNote,
  submitting,
  burstId,
  onChangeAmount,
  onChangeTxHash,
  onChangeReference,
  onSubmit,
}: ActivationConfiguratorHeroProps) {
  const parsedAmount = Number(amountInput.replace(/,/g, '').trim());
  const isNumeric = Number.isFinite(parsedAmount) && parsedAmount > 0;
  const meetsMin = isNumeric && parsedAmount >= config.minimumUsd;
  const meetsStep = isNumeric && Math.round(parsedAmount * 100) % (config.stepUsd * 100) === 0;
  const isAmountValid = meetsMin && meetsStep;

  const trimmedHash = txHash.trim();
  const isHashInvalid =
    trimmedHash.length > 0 && !/^0x[a-fA-F0-9]{8,64}$/.test(trimmedHash);

  const canSubmit = isAmountValid && !isHashInvalid && !submitting;

  const previewPrincipal = isNumeric ? parsedAmount : 0;
  const dailyYield = Number((previewPrincipal * (config.dailyRoiPercent / 100)).toFixed(2));
  const thirtyDayEstimate = Number((dailyYield * 30).toFixed(2));
  const capTotal = Number((previewPrincipal * config.capMultiplier).toFixed(2));

  const sliderVal = Math.min(
    SLIDER_MAX,
    Math.max(
      config.minimumUsd,
      isNumeric ? Math.round(parsedAmount / config.stepUsd) * config.stepUsd : config.minimumUsd
    )
  );
  const sliderPct =
    ((sliderVal - config.minimumUsd) / (SLIDER_MAX - config.minimumUsd)) * 100;

  const walletSufficient =
    availableWalletUsd > 0 && previewPrincipal > 0 && previewPrincipal <= availableWalletUsd;

  const handleStep = (delta: number) => {
    const base = isNumeric ? parsedAmount : config.minimumUsd;
    const next = Math.max(config.minimumUsd, Math.round((base + delta) / config.stepUsd) * config.stepUsd);
    onChangeAmount(next.toFixed(2));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit();
  };

  return (
    <section
      ref={sectionRef}
      className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch"
    >
      {/* Left Card (7 cols): ActivationFormCard */}
      <div className="relative min-w-0 lg:col-span-7">
        <TiltCard variant="gold" heroSweep enableTilt={false} className="p-5 sm:p-6">
          <GoldParticleBurst burstId={burstId} />

          <form onSubmit={handleFormSubmit} className="flex h-full flex-col gap-5" noValidate>
            {/* Card Header */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <VaultMedallion size="md">
                  <Layers className="h-4 w-4 text-[#F5B942]" />
                </VaultMedallion>
                <div>
                  <h2 className="vault-gold-title">PACKAGE ACTIVATION</h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Configure amount, attach optional proof, and submit for approval.
                  </p>
                </div>
              </div>
              <span className="font-mono-num inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-[#10B981]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                {config.dailyRoiPercent.toFixed(2)}% / DAY ROI • {config.capMultiplier * 100}% CAP
              </span>
            </div>

            {/* 10. ActivationMetaChip (x3) — Fixed zero-gap layout */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <div className="flex flex-col gap-1 rounded-xl border border-slate-700/70 bg-[#060E1D]/90 px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <span className="text-[11px] font-medium text-slate-400">Minimum</span>
                <span className="font-mono-num text-sm font-bold text-white">
                  {formatUsd(config.minimumUsd)}
                </span>
              </div>
              <div className="flex flex-col gap-1 rounded-xl border border-slate-700/70 bg-[#060E1D]/90 px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <span className="text-[11px] font-medium text-slate-400">Step</span>
                <span className="font-mono-num text-sm font-bold text-white">
                  {formatUsd(config.stepUsd)}
                </span>
              </div>
              <div className="col-span-2 flex flex-col gap-1 rounded-xl border border-[#38D4FF]/24 bg-[#061124]/90 px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(56,212,255,0.08)] sm:col-span-1">
                <span className="text-[11px] font-medium text-slate-400">Payment mode</span>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#38D4FF]">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>{config.paymentMode}</span>
                </span>
              </div>
            </div>

            {/* 11. AmountInputWithPresets */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="activation-amount-input"
                  className="text-xs font-semibold text-slate-200 sm:text-sm"
                >
                  Amount (USD)
                </label>
                <span className="font-mono-num text-[11px] text-slate-400">
                  {availableWalletUsd > 0 ? (
                    <>
                      Wallet ready:{' '}
                      <span className="font-semibold text-[#10B981]">
                        {formatUsd(availableWalletUsd)}
                      </span>
                    </>
                  ) : (
                    <>Min {formatUsd(config.minimumUsd)} • Multiples of {formatUsd(config.stepUsd)}</>
                  )}
                </span>
              </div>

              <div className="flex items-stretch gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-config.stepUsd)}
                  disabled={isNumeric && parsedAmount <= config.minimumUsd}
                  aria-label="Decrease activation amount by $100"
                  className="btn-vault-darkglass flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-4 w-4 text-[#F5B942]" />
                </button>

                <div className="relative min-w-0 flex-1">
                  <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 font-mono-num text-base font-bold text-[#F5B942]">
                    $
                  </span>
                  <input
                    id="activation-amount-input"
                    type="text"
                    inputMode="decimal"
                    value={amountInput}
                    onChange={(e) => onChangeAmount(e.target.value)}
                    placeholder="100.00"
                    className={`font-mono-num h-12 w-full rounded-xl border bg-[#050C1A]/95 pr-4 pl-8 text-lg font-bold text-white shadow-[inset_0_2px_8px_rgba(0,0,0,0.65)] outline-none transition placeholder:text-slate-600 ${
                      !isAmountValid && amountInput.trim().length > 0
                        ? 'border-[#F43F5E]/70 focus:border-[#F43F5E]'
                        : 'border-slate-700/80 focus:border-[#F5B942]/75'
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleStep(config.stepUsd)}
                  aria-label="Increase activation amount by $100"
                  className="btn-vault-darkglass flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl"
                >
                  <Plus className="h-4 w-4 text-[#F5B942]" />
                </button>
              </div>

              {/* 4 Quick-Amount Preset Pills ($100.00 | $200.00 | $300.00 | $500.00) */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {config.presetsUsd.map((preset) => {
                  const isSelected =
                    isNumeric && Math.abs(parsedAmount - preset) < 0.001;
                  const isPopular = preset === 500;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onChangeAmount(preset.toFixed(2))}
                      className={`font-mono-num relative flex cursor-pointer items-center justify-center rounded-full border px-3 py-2 text-xs font-bold transition-all active:translate-y-[1px] ${
                        isSelected
                          ? 'border-[#F5B942] bg-gradient-to-b from-[#F5B942]/28 to-[#D4942A]/18 text-[#FFE4A0] shadow-[0_0_16px_-4px_rgba(245,185,66,0.55),inset_0_1px_0_rgba(255,240,195,0.35)]'
                          : 'border-slate-700/75 bg-[#071122]/90 text-slate-300 hover:border-[#F5B942]/45 hover:text-white'
                      }`}
                    >
                      <span>{formatUsd(preset)}</span>
                      {isPopular && (
                        <span className="absolute -top-2 right-2 rounded-full border border-[#F5B942]/60 bg-[#1B160B] px-1.5 py-[1px] text-[8px] font-bold tracking-[0.08em] text-[#F5B942]">
                          POPULAR
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tactile Step-$100 Range Slider */}
              <div className="space-y-1.5 pt-1">
                <input
                  type="range"
                  aria-label="Activation amount slider"
                  min={config.minimumUsd}
                  max={SLIDER_MAX}
                  step={config.stepUsd}
                  value={sliderVal}
                  onChange={(e) => onChangeAmount(Number(e.target.value).toFixed(2))}
                  style={{ '--range-progress': `${sliderPct}%` } as CSSProperties}
                  className="vault-range"
                />
                <div className="font-mono-num flex items-center justify-between text-[10px] text-slate-500">
                  <span>$100</span>
                  <span>$1,000</span>
                  <span>$2,500</span>
                  <span>$5,000+</span>
                </div>
              </div>

              {!isAmountValid && amountInput.trim().length > 0 && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#F43F5E]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {!meetsMin
                      ? `Minimum activation is ${formatUsd(config.minimumUsd)}.`
                      : `Amount must be in multiples of ${formatUsd(config.stepUsd)}.`}
                  </span>
                </p>
              )}
            </div>

            {/* Live Yield Previewer Strip */}
            <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-[#F5B942]/24 bg-[#050C1B]/90 p-3.5 sm:grid-cols-3">
              <div className="min-w-0">
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                  Est. Daily ROI ({config.dailyRoiPercent}%)
                </p>
                <div className="mt-1 flex items-baseline gap-1">
                  <OdometerNumber
                    value={dailyYield}
                    pulseTone="emerald"
                    className="text-lg font-bold text-[#10B981]"
                  />
                  <span className="font-mono-num text-[10px] text-slate-500">/day</span>
                </div>
              </div>
              <div className="min-w-0 border-t border-slate-800/80 pt-2.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3.5">
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                  30-Day Estimate
                </p>
                <div className="mt-1">
                  <OdometerNumber
                    value={thirtyDayEstimate}
                    pulseTone="cyan"
                    className="text-lg font-bold text-white"
                  />
                </div>
              </div>
              <div className="min-w-0 border-t border-slate-800/80 pt-2.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3.5">
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                  {config.capMultiplier * 100}% Total Cap
                </p>
                <div className="mt-1">
                  <OdometerNumber
                    value={capTotal}
                    pulseTone="gold"
                    className="text-lg font-bold text-[#F5B942]"
                  />
                </div>
              </div>
            </div>

            {/* 12. OptionalTextInput (x2) */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="activation-txhash-input"
                  className="block text-xs font-medium text-slate-300"
                >
                  Transaction hash (optional)
                </label>
                <input
                  id="activation-txhash-input"
                  type="text"
                  value={txHash}
                  onChange={(e) => onChangeTxHash(e.target.value)}
                  placeholder="0x..."
                  className={`font-mono-num h-10 w-full rounded-xl border bg-[#050C1A]/95 px-3 text-xs text-slate-100 outline-none transition placeholder:text-slate-600 ${
                    isHashInvalid
                      ? 'border-[#F43F5E]/70 focus:border-[#F43F5E]'
                      : 'border-slate-700/80 focus:border-[#38D4FF]/65'
                  }`}
                />
                {isHashInvalid && (
                  <p className="text-[11px] text-[#F43F5E]">
                    Enter a valid 0x hex hash (8–64 hex characters).
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="activation-reference-input"
                  className="block text-xs font-medium text-slate-300"
                >
                  Reference / note (optional)
                </label>
                <input
                  id="activation-reference-input"
                  type="text"
                  value={referenceNote}
                  onChange={(e) => onChangeReference(e.target.value)}
                  placeholder="Payment reference"
                  className="h-10 w-full rounded-xl border border-slate-700/80 bg-[#050C1A]/95 px-3 text-xs text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-[#38D4FF]/65"
                />
              </div>
            </div>

            {/* Pre-Confirmation Financial Receipt & Institutional Trust Anchor */}
            <div className="mt-auto space-y-3 rounded-xl border border-slate-700/65 bg-[#061020]/85 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-400">
                  Total Activation:{' '}
                  <strong className="font-mono-num text-white">
                    {formatUsd(previewPrincipal)}
                  </strong>
                </span>
                <span className="text-slate-400">
                  Platform Fee:{' '}
                  <strong className="font-mono-num text-[#10B981]">$0.00</strong>
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-mono-num text-[11px] font-semibold ${
                    walletSufficient ? 'text-[#10B981]' : 'text-[#38D4FF]'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {walletSufficient ? 'Wallet balance verified' : 'Manual deposit proof'}
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/80 pt-2.5 text-[11px] text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#38D4FF]" />
                <span>
                  Verified Smart Contract • Transparent Manual Review • 3-Level Sponsor Payout
                </span>
              </div>
            </div>

            {/* 13. SubmitActivationButton */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <GoldVaultButton
                type="submit"
                size="lg"
                disabled={!canSubmit}
                className="w-full sm:w-auto sm:min-w-[230px]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit activation</span>
                  </>
                )}
              </GoldVaultButton>
              <span className="font-mono-num text-[11px] text-slate-500 sm:ml-2">
                Instant queue ID • Est. review 15–45 min
              </span>
            </div>
          </form>
        </TiltCard>
      </div>

      {/* Right Card (5 cols): ActivationInfoCard */}
      <div className="min-w-0 lg:col-span-5">
        <TiltCard variant="sapphire" enableTilt={false} className="p-5 sm:p-6">
          <div className="flex h-full flex-col gap-5">
            <div className="flex items-center gap-3">
              <VaultMedallion size="md">
                <ShieldCheck className="h-4 w-4 text-[#F5B942]" />
              </VaultMedallion>
              <div>
                <h2 className="vault-gold-title">HOW ACTIVATION WORKS</h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Clear verification flow before your principal goes live.
                </p>
              </div>
            </div>

            {/* Verbatim 4-line paragraph from COMPONENTS.md #14 */}
            <p className="rounded-xl border border-[#38D4FF]/18 bg-[#061020]/80 p-4 text-sm leading-relaxed text-slate-300">
              Submit your activation amount above. An administrator reviews the request and
              approves it. On approval your account becomes active, the amount is added to
              your principal, level income is paid up to three levels of your sponsor chain,
              and reward levels are re-evaluated.
            </p>

            {/* 3-Step Endowed Progress Verification Timeline */}
            <div className="space-y-3">
              <p className="font-mono-num text-[10px] font-bold tracking-[0.12em] text-slate-400 uppercase">
                APPROVAL TIMELINE
              </p>
              <ol className="space-y-3">
                {[
                  {
                    step: '01',
                    title: 'Submit Request',
                    desc: 'Amount and optional 0x... payment proof are queued immediately with a tracking ID.',
                    tone: 'gold',
                  },
                  {
                    step: '02',
                    title: 'Admin Verification',
                    desc: 'Manual review confirms your payment reference (~15–45 min SLA).',
                    tone: 'cyan',
                  },
                  {
                    step: '03',
                    title: 'Principal & Rewards Active',
                    desc: 'Your principal credits, daily ROI accrues, and L1–L3 sponsor payouts settle.',
                    tone: 'emerald',
                  },
                ].map((item, idx) => (
                  <li key={item.step} className="relative flex items-start gap-3">
                    {idx < 2 && (
                      <span
                        aria-hidden="true"
                        className="absolute top-8 left-[15px] h-[calc(100%-8px)] w-px bg-gradient-to-b from-slate-600/70 to-transparent"
                      />
                    )}
                    <span
                      className={`font-mono-num relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-[11px] font-bold ${
                        item.tone === 'gold'
                          ? 'border-[#F5B942]/45 bg-[#F5B942]/12 text-[#F5B942]'
                          : item.tone === 'cyan'
                            ? 'border-[#38D4FF]/40 bg-[#38D4FF]/10 text-[#38D4FF]'
                            : 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="text-xs font-semibold text-white sm:text-sm">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* 3-Level Sponsor Payout Summary */}
            <div className="mt-auto space-y-2.5 rounded-xl border border-slate-700/65 bg-[#060F1E]/90 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Users className="h-3.5 w-3.5 text-[#F5B942]" />
                <span>3-Level Sponsor Chain Payout</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { lvl: 'Level 1', role: 'Direct Sponsor' },
                  { lvl: 'Level 2', role: '2nd Upline' },
                  { lvl: 'Level 3', role: '3rd Upline' },
                ].map((chip) => (
                  <div
                    key={chip.lvl}
                    className="rounded-lg border border-[#F5B942]/22 bg-[#091529]/90 px-2.5 py-2 text-center"
                  >
                    <p className="font-mono-num text-[11px] font-bold text-[#F5B942]">
                      {chip.lvl}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">{chip.role}</p>
                  </div>
                ))}
              </div>
              <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Sparkles className="h-3 w-3 shrink-0 text-[#10B981]" />
                <span>Reward levels are automatically re-evaluated upon approval.</span>
              </p>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
