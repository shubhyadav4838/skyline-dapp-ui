import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { formatUsd } from '../data/dashboardMock';

/* -------------------------------------------------------------------------- */
/*  GlassAmbientStage — Fixed GPU-accelerated 3D orbs & glass torus           */
/* -------------------------------------------------------------------------- */

export function GlassAmbientStage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070510]"
    >
      {/* Electric Amethyst Orb */}
      <div
        className="glass-orb-a absolute -top-32 left-[-8%] h-[520px] w-[520px] rounded-full blur-[110px] sm:h-[620px] sm:w-[620px]"
        style={{ background: 'rgba(124, 58, 237, 0.38)' }}
      />
      {/* Deep Royal Sapphire Orb */}
      <div
        className="glass-orb-b absolute top-[14%] right-[-10%] h-[500px] w-[500px] rounded-full blur-[115px] sm:h-[640px] sm:w-[640px]"
        style={{ background: 'rgba(37, 99, 235, 0.32)' }}
      />
      {/* Molten Champagne Gold Orb */}
      <div
        className="glass-orb-c absolute top-[46%] left-[22%] h-[420px] w-[420px] rounded-full blur-[115px] sm:h-[520px] sm:w-[520px]"
        style={{ background: 'rgba(245, 158, 11, 0.22)' }}
      />
      {/* Subtle Rose-Prism Highlight Orb */}
      <div
        className="glass-orb-a absolute right-[12%] bottom-[-8%] h-[380px] w-[380px] rounded-full blur-[110px] sm:h-[480px] sm:w-[480px]"
        style={{ background: 'rgba(236, 72, 153, 0.14)' }}
      />

      {/* Subtle 3D Glowing Glass Torus / Ring positioned behind top Hero card */}
      <div className="glass-torus absolute top-[6%] left-[38%] hidden h-[340px] w-[340px] rounded-full border-[18px] border-white/10 shadow-[inset_0_2px_18px_rgba(255,255,255,0.28),0_0_60px_rgba(124,58,237,0.34),0_0_90px_rgba(245,158,11,0.18)] lg:block" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  GlassCard — Precision-cut frosted crystal surface + prism ripple          */
/* -------------------------------------------------------------------------- */

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hero?: boolean;
  enableTilt?: boolean;
  prismFlashId?: number;
}

export function GlassCard({
  children,
  className = '',
  hero = false,
  enableTilt = false,
  prismFlashId = 0,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, { stiffness: 240, damping: 24, mass: 0.65 });
  const rotateY = useSpring(ryRaw, { stiffness: 240, damping: 24, mass: 0.65 });

  useEffect(() => {
    if (!enableTilt || typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(fine && !reduced);
  }, [enableTilt]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ryRaw.set((px - 0.5) * 8);
    rxRaw.set((0.5 - py) * 8);
  };

  const onMouseLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full overflow-visible">
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={canTilt ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className={`relative h-full rounded-3xl will-change-transform ${
          hero ? 'glass-card-hero' : 'glass-card'
        } ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
          {hero && <div className="glass-hero-sheen absolute inset-y-0 left-0 w-1/2" />}
          <AnimatePresence>
            {prismFlashId > 0 && (
              <motion.div
                key={prismFlashId}
                initial={{ opacity: 0.85, scale: 0.55 }}
                animate={{ opacity: 0, scale: 2.15 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-1/2 left-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(251,191,36,0.45) 0%, rgba(236,72,153,0.28) 40%, rgba(124,58,237,0.18) 65%, transparent 80%)',
                }}
              />
            )}
          </AnimatePresence>
        </div>
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  GlassIconPill — Circular frosted glass icon medallion                     */
/* -------------------------------------------------------------------------- */

export function GlassIconPill({
  children,
  size = 'md',
  className = '',
}: {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const dim =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  return (
    <span
      className={`glass-icon-pill inline-flex shrink-0 items-center justify-center rounded-full ${dim} ${className}`}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Buttons: Molten Claim CTA & Frosted Glass Pill                            */
/* -------------------------------------------------------------------------- */

interface BtnProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
  size?: 'sm' | 'md' | 'lg';
}

export function MoltenClaimButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: BtnProps) {
  const sz =
    size === 'sm'
      ? 'px-3.5 py-1.5 text-xs gap-1.5 min-h-[34px]'
      : size === 'lg'
        ? 'px-6 py-3 text-sm gap-2 min-h-[46px]'
        : 'px-4 py-2.5 text-sm gap-2 min-h-[42px]';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-glass-molten inline-flex cursor-pointer items-center justify-center rounded-full font-bold tracking-tight disabled:cursor-not-allowed disabled:opacity-50 ${sz} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}

export function FrostedPillButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: BtnProps) {
  const sz =
    size === 'sm'
      ? 'px-3.5 py-1.5 text-xs gap-1.5 min-h-[34px]'
      : size === 'lg'
        ? 'px-5 py-3 text-sm gap-2 min-h-[46px]'
        : 'px-4 py-2.5 text-sm gap-2 min-h-[42px]';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-glass-frosted inline-flex cursor-pointer items-center justify-center rounded-full font-semibold tracking-tight disabled:cursor-not-allowed disabled:opacity-50 ${sz} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  GlassOdometer — Smooth vertical slot digit roll-up (tabular-nums)         */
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
          transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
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

interface GlassOdometerProps {
  value: number;
  decimals?: number;
  prefix?: string;
  microDigits?: string;
  tickKey?: number;
  className?: string;
}

export function GlassOdometer({
  value,
  decimals = 2,
  prefix = '$',
  microDigits,
  tickKey = 0,
  className = '',
}: GlassOdometerProps) {
  const [mounted, setMounted] = useState(false);
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (tickKey <= 0) return;
    setGlow(true);
    const id = window.setTimeout(() => setGlow(false), 500);
    return () => window.clearTimeout(id);
  }, [tickKey]);

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Math.max(0, value));

  return (
    <span
      aria-label={`${prefix}${formatted}${microDigits ?? ''}`}
      className={`font-mono-num inline-flex items-baseline whitespace-nowrap transition-all duration-300 ${className} ${
        glow ? 'text-[#F5C451] drop-shadow-[0_0_14px_rgba(245,196,81,0.5)]' : ''
      }`}
    >
      {prefix && <span aria-hidden="true" className="mr-[0.04em] opacity-90">{prefix}</span>}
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
          className="font-mono-num ml-0.5 self-baseline text-[0.42em] font-semibold text-[#34D399]"
        >
          {microDigits}
        </span>
      )}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  LiquidGlassCapMeter — Amber-to-violet glowing liquid tube + milestones    */
/* -------------------------------------------------------------------------- */

const CAP_MILESTONES = [25, 50, 75, 100];

export function LiquidGlassCapMeter({
  percent,
  remainingUsd,
  capUsd,
}: {
  percent: number;
  remainingUsd: number;
  capUsd: number;
}) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div className="space-y-2.5">
      <div
        className="relative h-5 w-full overflow-visible rounded-full border border-white/20 bg-white/[0.06] p-1 shadow-[inset_0_2px_8px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)]"
        role="progressbar"
        aria-label="ROI cap progress"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${clamped}%`,
              background:
                'linear-gradient(90deg, #FBBF24 0%, #F97316 38%, #EC4899 72%, #7C3AED 100%)',
              boxShadow:
                '0 0 18px rgba(249, 115, 22, 0.55), 0 0 28px rgba(124, 58, 237, 0.45)',
            }}
          />
          {/* Specular tube glass streak */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[40%] rounded-full bg-gradient-to-b from-white/30 to-transparent" />
        </div>

        {/* Pulsing leading tip */}
        {clamped > 1 && (
          <span
            aria-hidden="true"
            className="liquid-tip-pulse pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-white bg-[#FFFBEB]"
            style={{ left: `calc(${Math.min(99, clamped)}% )` }}
          />
        )}
      </div>

      {/* Milestone ticks */}
      <div className="flex items-center justify-between text-[10px] font-semibold">
        {CAP_MILESTONES.map((m) => {
          const hit = clamped >= m;
          return (
            <span
              key={m}
              className={`font-mono-num tracking-[0.06em] ${
                hit ? 'text-[#F5C451]' : 'text-slate-400'
              }`}
            >
              {m}%{m === 100 ? ' CAP' : ''}
            </span>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-xs">
        <span className="text-slate-300">
          Remaining:{' '}
          <span className="font-mono-num font-bold text-white">
            {formatUsd(remainingUsd)}
          </span>
        </span>
        <span className="font-mono-num text-[11px] text-slate-300">
          Cap: <span className="font-semibold text-[#F5C451]">{formatUsd(capUsd)}</span>
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  GlassProgressBar — Compact liquid frosted bar for Royalty & Rewards       */
/* -------------------------------------------------------------------------- */

export function GlassProgressBar({
  label,
  currentText,
  targetText,
  percent,
}: {
  label: string;
  currentText: string;
  targetText: string;
  percent: number;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const met = clamped >= 100;
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-slate-200">{label}</span>
        <span
          className={`font-mono-num shrink-0 font-semibold ${
            met ? 'text-[#34D399]' : 'text-[#F5C451]'
          }`}
        >
          {currentText} <span className="text-slate-400">/ {targetText}</span>
        </span>
      </div>
      <div
        className="relative h-2.5 w-full overflow-hidden rounded-full border border-white/15 bg-white/[0.06] p-0.5"
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${clamped}%`,
            background: met
              ? 'linear-gradient(90deg, #10B981, #34D399)'
              : 'linear-gradient(90deg, #FBBF24 0%, #F97316 58%, #A855F7 100%)',
          }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  GlassSparkline — Clean luminous sparkline for 2-col Bento tiles           */
/* -------------------------------------------------------------------------- */

export function GlassSparkline({
  points,
  color = '#34D399',
}: {
  points: number[];
  color?: string;
}) {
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
        <linearGradient id={`gl-sp-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.34" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#gl-sp-${uid})`} />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={coords[coords.length - 1].x} cy={coords[coords.length - 1].y} r="2.5" fill={color} />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  GlassActionModal — Frosted crystal dialog                                 */
/* -------------------------------------------------------------------------- */

export type GlassModalType = 'activate' | 'withdraw-roi' | 'withdraw-main' | 'claim-reward';

interface GlassActionModalProps {
  action: GlassModalType | null;
  availableRoi: number;
  availableMain: number;
  claimableReward?: { level: number; amountUsd: number } | null;
  onClose: () => void;
  onConfirm: (type: GlassModalType, amount: number) => void;
}

export function GlassActionModal({
  action,
  availableRoi,
  availableMain,
  claimableReward,
  onClose,
  onConfirm,
}: GlassActionModalProps) {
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
            className="absolute inset-0 bg-[#04020B]/75 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            role="dialog"
            aria-modal="true"
            aria-label={meta.title}
            className="glass-card-hero relative z-10 w-full max-w-md rounded-3xl p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="glass-gold-title">{meta.eyebrow}</p>
                <h3 className="mt-1 text-xl font-bold text-white">{meta.title}</h3>
                <p className="mt-1 text-xs text-slate-300">{meta.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="btn-glass-frosted flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {action === 'claim-reward' && claimableReward ? (
                <div className="glass-subtile rounded-2xl p-5 text-center">
                  <div className="mx-auto flex justify-center">
                    <GlassIconPill size="lg">
                      <CheckCircle2 className="h-5 w-5 text-[#34D399]" />
                    </GlassIconPill>
                  </div>
                  <p className="mt-3 text-xs uppercase tracking-[0.12em] text-slate-300">
                    Unlocked Bonus
                  </p>
                  <p className="font-mono-num mt-1 text-3xl font-bold text-[#F5C451]">
                    {formatUsd(claimableReward.amountUsd)}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Level {claimableReward.level} (one time) • Main Wallet
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="glass-modal-amount"
                      className="mb-1.5 block text-xs font-medium text-slate-200"
                    >
                      Amount (USD)
                    </label>
                    <input
                      id="glass-modal-amount"
                      type="number"
                      min={minAmount}
                      step={action === 'activate' ? 100 : 1}
                      value={amountStr}
                      onChange={(e) => setAmountStr(e.target.value)}
                      className="font-mono-num w-full rounded-xl border border-white/20 bg-white/[0.06] px-3.5 py-2.5 text-sm font-semibold text-white outline-none transition focus:border-[#F5C451]"
                    />
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(action === 'activate' ? [100, 300, 500, 1000] : [25, 100, 250]).map(
                        (preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setAmountStr(String(preset))}
                            className="font-mono-num cursor-pointer rounded-full border border-white/20 bg-white/[0.07] px-3 py-1 text-[11px] font-medium text-white transition hover:border-[#F5C451] hover:text-[#F5C451]"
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
                        htmlFor="glass-modal-tx"
                        className="mb-1.5 block text-xs font-medium text-slate-200"
                      >
                        Transaction hash (optional)
                      </label>
                      <input
                        id="glass-modal-tx"
                        type="text"
                        placeholder="0x..."
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        className="font-mono-num w-full rounded-xl border border-white/18 bg-white/[0.05] px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none transition focus:border-[#F5C451]"
                      />
                    </div>
                  )}
                </>
              )}

              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 text-[11px] text-slate-200">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#F5C451]" />
                <span>Prototype preview only — no real on-chain transaction is executed.</span>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <FrostedPillButton size="sm" onClick={onClose}>
                  Cancel
                </FrostedPillButton>
                <MoltenClaimButton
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
                </MoltenClaimButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
