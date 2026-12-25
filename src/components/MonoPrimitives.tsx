import { useEffect, useId, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { formatUsd } from '../data/dashboardMock';

/* -------------------------------------------------------------------------- */
/*  MonoWidget — Self-contained monochromatic tonal Bento widget              */
/* -------------------------------------------------------------------------- */

interface MonoWidgetProps {
  children: ReactNode;
  className?: string;
  hero?: boolean;
  interactive?: boolean;
}

export function MonoWidget({
  children,
  className = '',
  hero = false,
  interactive = false,
}: MonoWidgetProps) {
  return (
    <div
      className={`h-full rounded-2xl ${
        hero ? 'mono-widget-hero' : 'mono-widget'
      } ${interactive ? 'mono-widget-hover' : ''} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
        <div className="mono-gloss-sheen absolute inset-0" />
      </div>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  MonoOdometer — Smooth vertical slot digit roll-up (tabular-nums)          */
/* -------------------------------------------------------------------------- */

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function DigitReel({ digit, active }: { digit: number; active: boolean }) {
  return (
    <span
      className="relative inline-block overflow-hidden align-top"
      style={{ height: '1.12em', lineHeight: '1.12em', width: '0.62em' }}
    >
      <span
        className="flex flex-col will-change-transform"
        style={{
          transform: `translateY(-${(active ? digit : 0) * 10}%)`,
          transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="flex items-center justify-center" style={{ height: '1.12em' }}>
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

interface MonoOdometerProps {
  value: number;
  decimals?: number;
  prefix?: string;
  microDigits?: string;
  tickKey?: number;
  className?: string;
}

export function MonoOdometer({
  value,
  decimals = 2,
  prefix = '$',
  microDigits,
  tickKey = 0,
  className = '',
}: MonoOdometerProps) {
  const [mounted, setMounted] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (tickKey <= 0) return;
    setPulse(true);
    const id = window.setTimeout(() => setPulse(false), 480);
    return () => window.clearTimeout(id);
  }, [tickKey]);

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Math.max(0, value));

  return (
    <span
      aria-label={`${prefix}${formatted}${microDigits ?? ''}`}
      className={`font-mono-num inline-flex items-baseline whitespace-nowrap transition-colors duration-300 ${className}`}
      style={{ color: pulse ? 'var(--m-accent-bright)' : 'var(--m-text-primary)' }}
    >
      {prefix && (
        <span aria-hidden="true" className="mr-[0.04em] opacity-80">
          {prefix}
        </span>
      )}
      <span aria-hidden="true" className="inline-flex items-start">
        {formatted.split('').map((ch, idx) =>
          /\d/.test(ch) ? (
            <DigitReel key={`${idx}-${formatted.length}`} digit={Number(ch)} active={mounted} />
          ) : (
            <span
              key={`sep-${idx}-${ch}`}
              className="inline-block text-center"
              style={{ height: '1.12em', lineHeight: '1.12em', width: ch === ',' ? '0.3em' : '0.32em' }}
            >
              {ch}
            </span>
          )
        )}
      </span>
      {microDigits !== undefined && (
        <span
          aria-hidden="true"
          className="font-mono-num ml-0.5 self-baseline text-[0.42em] font-semibold"
          style={{ color: 'var(--m-accent-bright)' }}
        >
          {microDigits}
        </span>
      )}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  MonoSparkline — Smooth inline monochromatic SVG sparkline                 */
/* -------------------------------------------------------------------------- */

export function MonoSparkline({ points }: { points: number[] }) {
  const uid = useId().replace(/:/g, '');
  const w = 104;
  const h = 26;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = Math.max(1, max - min);

  const coords = points.map((p, i) => ({
    x: (i / (points.length - 1)) * w,
    y: h - 4 - ((p - min) / span) * (h - 8),
  }));
  const line = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const area = `0,${h} ${line} ${w},${h}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-6 w-24 overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`ms-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--m-spark)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--m-spark)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#ms-${uid})`} />
      <polyline
        points={line}
        fill="none"
        stroke="var(--m-spark)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={coords[coords.length - 1].x}
        cy={coords[coords.length - 1].y}
        r="2.4"
        fill="var(--m-accent-bright)"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  ConcentricCapRing — Precision radial ring for ROI EARNED widget           */
/* -------------------------------------------------------------------------- */

export function ConcentricCapRing({ percent, size = 132 }: { percent: number; size?: number }) {
  const uid = useId().replace(/:/g, '');
  const clamped = Math.max(0, Math.min(100, percent));
  const stroke = 8;
  const r = (size - stroke * 2 - 12) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <div
      className="relative flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${clamped.toFixed(1)}% of ROI cap reached`}
      >
        <defs>
          <linearGradient id={`mr-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--m-ring-start)" />
            <stop offset="100%" stopColor="var(--m-ring-end)" />
          </linearGradient>
        </defs>
        {/* Outer calibrated tick ring */}
        <circle
          cx={cx}
          cy={cy}
          r={r + 8}
          fill="none"
          stroke="var(--m-border-strong)"
          strokeWidth="1"
          strokeDasharray="1.5 6.5"
        />
        {/* Inner hairline ring */}
        <circle
          cx={cx}
          cy={cy}
          r={r - 10}
          fill="none"
          stroke="var(--m-border)"
          strokeWidth="1"
        />
        {/* Track */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--m-track)"
          strokeWidth={stroke}
        />
        {/* Progress arc */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={`url(#mr-${uid})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${cx} ${cy})`}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          className="font-mono-num text-xl font-bold"
          style={{ color: 'var(--m-text-primary)' }}
        >
          {clamped.toFixed(1)}%
        </span>
        <span className="mono-title mt-0.5 text-[9px]">OF CAP</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  MonoPrecisionBar — Tonal progress bar + milestone ticks                   */
/* -------------------------------------------------------------------------- */

export function MonoPrecisionBar({
  label,
  currentText,
  targetText,
  percent,
  showMilestones = false,
}: {
  label: string;
  currentText: string;
  targetText: string;
  percent: number;
  showMilestones?: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const met = clamped >= 100;

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span style={{ color: 'var(--m-text-secondary)' }}>{label}</span>
        <span
          className="font-mono-num shrink-0 font-semibold"
          style={{ color: met ? 'var(--m-accent-bright)' : 'var(--m-text-primary)' }}
        >
          {currentText}{' '}
          <span style={{ color: 'var(--m-text-muted)' }}>/ {targetText}</span>
        </span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full"
        style={{ backgroundColor: 'var(--m-track)' }}
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${clamped}%`,
            background: met
              ? 'var(--m-accent-bright)'
              : 'linear-gradient(90deg, var(--m-bar-start), var(--m-bar-end))',
          }}
        />
      </div>
      {showMilestones && (
        <div className="flex items-center justify-between font-mono-num text-[10px]">
          {[25, 50, 75, 100].map((m) => (
            <span
              key={m}
              style={{
                color: clamped >= m ? 'var(--m-text-primary)' : 'var(--m-text-muted)',
              }}
            >
              {m}%{m === 100 ? ' CAP' : ''}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Buttons: Accent ("Claim Yield") & Monochrome Secondary                    */
/* -------------------------------------------------------------------------- */

interface BtnProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
  size?: 'sm' | 'md' | 'lg';
}

export function MonoAccentButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: BtnProps) {
  const sz =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs gap-1.5 min-h-[36px]'
      : size === 'lg'
        ? 'px-5 py-3 text-sm gap-2 min-h-[46px]'
        : 'px-4 py-2.5 text-sm gap-2 min-h-[42px]';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-mono-accent inline-flex cursor-pointer items-center justify-center rounded-xl font-bold tracking-tight whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50 ${sz} ${className}`}
    >
      {children}
    </button>
  );
}

export function MonoSecondaryButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: BtnProps) {
  const sz =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs gap-1.5 min-h-[36px]'
      : size === 'lg'
        ? 'px-5 py-3 text-sm gap-2 min-h-[46px]'
        : 'px-4 py-2.5 text-sm gap-2 min-h-[42px]';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-mono-secondary inline-flex cursor-pointer items-center justify-center rounded-xl font-semibold tracking-tight whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50 ${sz} ${className}`}
    >
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  MonoActionModal — Theme-reactive monochromatic modal                      */
/* -------------------------------------------------------------------------- */

export type MonoModalType = 'activate' | 'withdraw-roi' | 'withdraw-main' | 'claim-reward';

interface MonoActionModalProps {
  action: MonoModalType | null;
  availableRoi: number;
  availableMain: number;
  claimableReward?: { level: number; amountUsd: number } | null;
  onClose: () => void;
  onConfirm: (type: MonoModalType, amount: number) => void;
}

export function MonoActionModal({
  action,
  availableRoi,
  availableMain,
  claimableReward,
  onClose,
  onConfirm,
}: MonoActionModalProps) {
  const [amountStr, setAmountStr] = useState('500');
  const [txHash, setTxHash] = useState('');

  useEffect(() => {
    if (!action) return;
    if (action === 'activate') setAmountStr('500');
    if (action === 'withdraw-roi') {
      setAmountStr(availableRoi > 0 ? Math.min(250, Math.floor(availableRoi)).toString() : '10');
    }
    if (action === 'withdraw-main') {
      setAmountStr(availableMain > 0 ? Math.min(500, Math.floor(availableMain)).toString() : '10');
    }
    setTxHash('');
  }, [action, availableRoi, availableMain]);

  const parsed = Number(amountStr) || 0;
  const minAmount = action === 'activate' ? 100 : 10;
  const maxBalance =
    action === 'withdraw-roi' ? availableRoi : action === 'withdraw-main' ? availableMain : Infinity;
  const isInvalid = action !== 'claim-reward' && (parsed < minAmount || parsed > maxBalance);

  const meta =
    action === 'activate'
      ? {
          eyebrow: 'DEPOSIT / TOP UP',
          title: 'Activate Vault Funds',
          subtitle: 'Minimum $100.00 ($100.00 step). Generates 0.5%/day up to 2x cap.',
          cta: `Confirm ${formatUsd(parsed)} Deposit`,
        }
      : action === 'withdraw-roi'
        ? {
            eyebrow: 'SEPARATE ROI PAYOUT',
            title: 'Withdraw ROI Wallet',
            subtitle: `Available: ${formatUsd(availableRoi)} • Minimum $10.00 • 0% fee`,
            cta: `Request ${formatUsd(parsed)} Payout`,
          }
        : action === 'withdraw-main'
          ? {
              eyebrow: 'MAIN WALLET PAYOUT',
              title: 'Withdraw Main Wallet',
              subtitle: `Available: ${formatUsd(availableMain)} • Minimum $10.00 • 0% fee`,
              cta: `Request ${formatUsd(parsed)} Payout`,
            }
          : {
              eyebrow: 'ONE-TIME MILESTONE REWARD',
              title: `Claim Level ${claimableReward?.level ?? ''}`,
              subtitle: 'Instant preview credit to your Main Wallet.',
              cta: `Claim ${formatUsd(claimableReward?.amountUsd ?? 0)}`,
            };

  return (
    <AnimatePresence>
      {action && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={meta.title}
            className="mono-widget-hero relative z-10 w-full max-w-md rounded-2xl p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mono-title">{meta.eyebrow}</p>
                <h3
                  className="mt-1 text-xl font-bold"
                  style={{ color: 'var(--m-text-primary)' }}
                >
                  {meta.title}
                </h3>
                <p className="mt-1 text-xs" style={{ color: 'var(--m-text-muted)' }}>
                  {meta.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="btn-mono-secondary flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {action === 'claim-reward' && claimableReward ? (
                <div className="mono-subtile rounded-xl p-5 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#34D399]/35 bg-[#10B981]/14 text-[#34D399]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mono-title mt-3">UNLOCKED BONUS</p>
                  <p
                    className="font-mono-num mt-1 text-3xl font-bold"
                    style={{ color: 'var(--m-text-primary)' }}
                  >
                    {formatUsd(claimableReward.amountUsd)}
                  </p>
                  <p className="mt-1 text-xs" style={{ color: 'var(--m-text-muted)' }}>
                    Level {claimableReward.level} (one time) • Main Wallet
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="mono-modal-amount"
                      className="mb-1.5 block text-xs font-medium"
                      style={{ color: 'var(--m-text-secondary)' }}
                    >
                      Amount (USD)
                    </label>
                    <input
                      id="mono-modal-amount"
                      type="number"
                      min={minAmount}
                      step={action === 'activate' ? 100 : 1}
                      value={amountStr}
                      onChange={(e) => setAmountStr(e.target.value)}
                      className="font-mono-num w-full rounded-xl px-3.5 py-2.5 text-sm font-semibold outline-none"
                      style={{
                        backgroundColor: 'var(--m-canvas)',
                        border: '1px solid var(--m-border-strong)',
                        color: 'var(--m-text-primary)',
                      }}
                    />
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(action === 'activate' ? [100, 300, 500, 1000] : [25, 100, 250]).map(
                        (preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setAmountStr(String(preset))}
                            className="btn-mono-secondary font-mono-num cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium"
                          >
                            {formatUsd(preset, 0)}
                          </button>
                        )
                      )}
                    </div>
                    {isInvalid && (
                      <p className="mt-2 text-xs text-[#FBBF24]">
                        Enter an amount between {formatUsd(minAmount)} and{' '}
                        {action === 'activate' ? 'any step of $100.00' : formatUsd(maxBalance)}.
                      </p>
                    )}
                  </div>

                  {action === 'activate' && (
                    <div>
                      <label
                        htmlFor="mono-modal-tx"
                        className="mb-1.5 block text-xs font-medium"
                        style={{ color: 'var(--m-text-secondary)' }}
                      >
                        Transaction hash (optional)
                      </label>
                      <input
                        id="mono-modal-tx"
                        type="text"
                        placeholder="0x..."
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        className="font-mono-num w-full rounded-xl px-3.5 py-2.5 text-xs outline-none"
                        style={{
                          backgroundColor: 'var(--m-canvas)',
                          border: '1px solid var(--m-border)',
                          color: 'var(--m-text-primary)',
                        }}
                      />
                    </div>
                  )}
                </>
              )}

              <div
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-[11px]"
                style={{
                  backgroundColor: 'var(--m-accent-soft)',
                  border: '1px solid var(--m-accent-border)',
                  color: 'var(--m-text-secondary)',
                }}
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                <span>Prototype preview only — no real on-chain transaction is executed.</span>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <MonoSecondaryButton size="sm" onClick={onClose}>
                  Cancel
                </MonoSecondaryButton>
                <MonoAccentButton
                  disabled={isInvalid}
                  onClick={() => {
                    onConfirm(
                      action,
                      action === 'claim-reward' ? claimableReward?.amountUsd ?? 0 : parsed
                    );
                    onClose();
                  }}
                >
                  {meta.cta}
                </MonoAccentButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
