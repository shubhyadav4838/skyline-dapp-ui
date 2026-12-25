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
/*  SwissCard — White 3D card or Royal Navy Hero anchor (±3° hover tilt)      */
/* -------------------------------------------------------------------------- */

interface SwissCardProps {
  children: ReactNode;
  className?: string;
  hero?: boolean;
  interactive?: boolean;
  enableTilt?: boolean;
}

export function SwissCard({
  children,
  className = '',
  hero = false,
  interactive = false,
  enableTilt = false,
}: SwissCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, { stiffness: 260, damping: 24, mass: 0.6 });
  const rotateY = useSpring(ryRaw, { stiffness: 260, damping: 24, mass: 0.6 });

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
    // Cap strictly at ±3 degrees
    ryRaw.set((px - 0.5) * 6);
    rxRaw.set((0.5 - py) * 6);
  };

  const onMouseLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  const baseClass = hero
    ? 'swiss-hero-vault'
    : `swiss-card ${interactive ? 'swiss-card-interactive' : ''}`;

  return (
    <div style={{ perspective: 1100 }} className="h-full overflow-visible">
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={canTilt ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className={`relative h-full rounded-2xl will-change-transform ${baseClass} ${className}`}
      >
        {/* Subtle brushed-gold corner glow on Hero Royal Navy vault card */}
        {hero && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(232,201,122,0.22)_0%,transparent_70%)]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8C97A]/55 to-transparent" />
          </div>
        )}
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SwissGoldHex — Rounded-corner 3D brushed-gold SVG hexagon badge           */
/* -------------------------------------------------------------------------- */

interface SwissGoldHexProps {
  children: ReactNode;
  size?: number;
  variant?: 'solid' | 'navy-inlaid';
  className?: string;
}

export function SwissGoldHex({
  children,
  size = 42,
  variant = 'navy-inlaid',
  className = '',
}: SwissGoldHexProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <motion.div
      whileHover={{ rotate: 3, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className={`relative inline-flex shrink-0 items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        className="absolute inset-0 overflow-visible drop-shadow-[0_6px_10px_rgba(14,42,104,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`shex-rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3DC9B" />
            <stop offset="50%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="#9E7624" />
          </linearGradient>
          <linearGradient id={`shex-core-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#132E6E" />
            <stop offset="100%" stopColor="#0B1F4D" />
          </linearGradient>
        </defs>
        <path
          d="M27.5 3.6a9 9 0 0 1 9 0l17.4 10a9 9 0 0 1 4.5 7.8v20a9 9 0 0 1-4.5 7.8l-17.4 10a9 9 0 0 1-9 0l-17.4-10a9 9 0 0 1-4.5-7.8v-20a9 9 0 0 1 4.5-7.8l17.4-10Z"
          fill={`url(#shex-rim-${uid})`}
        />
        {variant === 'navy-inlaid' && (
          <path
            d="M28.2 8.2a7.5 7.5 0 0 1 7.6 0l14.5 8.4a7.5 7.5 0 0 1 3.7 6.5v16.8a7.5 7.5 0 0 1-3.7 6.5l-14.5 8.4a7.5 7.5 0 0 1-7.6 0l-14.5-8.4a7.5 7.5 0 0 1-3.7-6.5V23.1a7.5 7.5 0 0 1 3.7-6.5l14.5-8.4Z"
            fill={`url(#shex-core-${uid})`}
            stroke="rgba(232,201,122,0.45)"
            strokeWidth="0.9"
          />
        )}
      </svg>
      <span
        className={`relative z-10 inline-flex items-center justify-center font-bold ${
          variant === 'solid' ? 'text-[#0B1F4D]' : 'text-[#E8C97A]'
        }`}
      >
        {children}
      </span>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tactile Gold & Institutional Cobalt Buttons                               */
/* -------------------------------------------------------------------------- */

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
  size?: 'sm' | 'md' | 'lg';
}

export function SwissGoldButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: ButtonProps) {
  const sz =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs rounded-lg gap-1.5 min-h-[36px]'
      : size === 'lg'
        ? 'px-6 py-3 text-sm rounded-xl gap-2 min-h-[46px]'
        : 'px-4 py-2.5 text-sm rounded-xl gap-2 min-h-[42px]';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-swiss-gold inline-flex cursor-pointer items-center justify-center font-bold tracking-tight disabled:cursor-not-allowed disabled:opacity-50 ${sz} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}

export function SwissCobaltButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: ButtonProps) {
  const sz =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs rounded-lg gap-1.5 min-h-[36px]'
      : size === 'lg'
        ? 'px-6 py-3 text-sm rounded-xl gap-2 min-h-[46px]'
        : 'px-4 py-2.5 text-sm rounded-xl gap-2 min-h-[42px]';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-swiss-cobalt inline-flex cursor-pointer items-center justify-center font-semibold tracking-tight disabled:cursor-not-allowed disabled:opacity-50 ${sz} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  SwissLiveCounter — Tabular monospace counter with subtle pulse            */
/* -------------------------------------------------------------------------- */

interface SwissLiveCounterProps {
  value: number;
  decimals?: number;
  tickKey?: number;
  onDark?: boolean;
  className?: string;
}

export function SwissLiveCounter({
  value,
  decimals = 2,
  tickKey = 0,
  onDark = false,
  className = '',
}: SwissLiveCounterProps) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (tickKey <= 0) return;
    setPulse(true);
    const id = window.setTimeout(() => setPulse(false), 520);
    return () => window.clearTimeout(id);
  }, [tickKey]);

  const pulseClass = pulse
    ? onDark
      ? 'text-[#E8C97A] drop-shadow-[0_0_12px_rgba(232,201,122,0.5)]'
      : 'text-[#0E9F6E]'
    : '';

  return (
    <span
      className={`font-mono-num inline-block transition-all duration-300 ${className} ${pulseClass}`}
    >
      {formatUsd(value, decimals)}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  SwissGoldProgressBar — Metallic gold bar on crisp #E2E8F0 track           */
/* -------------------------------------------------------------------------- */

interface SwissGoldProgressBarProps {
  label: string;
  currentText: string;
  targetText: string;
  remainingText: string;
  percent: number;
}

export function SwissGoldProgressBar({
  label,
  currentText,
  targetText,
  remainingText,
  percent,
}: SwissGoldProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const met = clamped >= 100;

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <span className="font-semibold text-[#0E2A68]">{label}</span>
        <span
          className={`font-mono-num shrink-0 font-bold ${
            met ? 'text-[#047857]' : 'text-[#7C5810]'
          }`}
        >
          {currentText} <span className="font-medium text-slate-500">/ {targetText}</span>
        </span>
      </div>
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0] shadow-[inset_0_1px_2px_rgba(14,42,104,0.12)]"
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            met
              ? 'bg-gradient-to-r from-[#047857] to-[#0E9F6E]'
              : 'bg-gradient-to-r from-[#9E7624] via-[#C89B3C] to-[#E8C97A] shadow-[0_0_8px_rgba(200,155,60,0.4)]'
          }`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      <p className="font-mono-num text-[11px] font-medium text-[#475569]">{remainingText}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SwissSparkline — Clean #0E9F6E sparkline with soft mint fill              */
/* -------------------------------------------------------------------------- */

export function SwissSparkline({ points }: { points: number[] }) {
  const uid = useId().replace(/:/g, '');
  const w = 104;
  const h = 30;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = Math.max(1, max - min);

  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - 4 - ((p - min) / span) * (h - 8);
    return { x, y };
  });

  const line = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const area = `0,${h} ${line} ${w},${h}`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="shrink-0 overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`sw-spark-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0E9F6E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0E9F6E" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#sw-spark-${uid})`} />
      <polyline
        points={line}
        fill="none"
        stroke="#0E9F6E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={coords[coords.length - 1].x} cy={coords[coords.length - 1].y} r="2.8" fill="#0E9F6E" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  SwissActionModal — Sculpted white private-bank dialog                     */
/* -------------------------------------------------------------------------- */

export type SwissModalType =
  | 'activate'
  | 'withdraw-roi'
  | 'withdraw-main'
  | 'claim-reward'
  | 'copy-leader';

interface SwissActionModalProps {
  action: SwissModalType | null;
  availableRoi: number;
  availableMain: number;
  claimableReward?: { level: number; amountUsd: number } | null;
  selectedLeader?: { name: string; wallet: string; tier: string } | null;
  onClose: () => void;
  onConfirm: (type: SwissModalType, amount: number) => void;
}

export function SwissActionModal({
  action,
  availableRoi,
  availableMain,
  claimableReward,
  selectedLeader,
  onClose,
  onConfirm,
}: SwissActionModalProps) {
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
  const needsAmount =
    action === 'activate' || action === 'withdraw-roi' || action === 'withdraw-main';
  const isInvalid = needsAmount && (parsed < minAmount || parsed > maxBalance);

  const meta =
    action === 'activate'
      ? {
          eyebrow: 'DEPOSIT / STAKE ALLOCATION',
          title: 'Stake Now',
          subtitle: 'Minimum $100.00 ($100.00 step). Earns 0.5%/day up to 2x cap.',
          cta: `Confirm ${formatUsd(parsed)} Deposit`,
          useCobalt: true,
        }
      : action === 'withdraw-roi'
        ? {
            eyebrow: 'SEPARATE ROI PAYOUT',
            title: 'Withdraw ROI Wallet',
            subtitle: `Available: ${formatUsd(availableRoi)} • Minimum $10.00 • 0% fee`,
            cta: `Request ${formatUsd(parsed)} Payout`,
            useCobalt: false,
          }
        : action === 'withdraw-main'
          ? {
              eyebrow: 'MAIN WALLET PAYOUT',
              title: 'Withdraw Main Wallet',
              subtitle: `Available: ${formatUsd(availableMain)} • Minimum $10.00 • 0% fee`,
              cta: `Request ${formatUsd(parsed)} Payout`,
              useCobalt: false,
            }
          : action === 'copy-leader'
            ? {
                eyebrow: 'INSTITUTIONAL ALLOCATION',
                title: `Copy ${selectedLeader?.name ?? 'Leader'}`,
                subtitle: `${selectedLeader?.wallet ?? ''} • ${selectedLeader?.tier ?? ''}`,
                cta: 'Confirm Allocation',
                useCobalt: true,
              }
            : {
                eyebrow: 'ONE-TIME MILESTONE YIELD',
                title: `Claim Yield — Level ${claimableReward?.level ?? ''}`,
                subtitle: 'Credits directly to your Main Wallet in this preview.',
                cta: `Claim ${formatUsd(claimableReward?.amountUsd ?? 0)}`,
                useCobalt: false,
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
            className="absolute inset-0 bg-[#0B1F4D]/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 310, damping: 26 }}
            role="dialog"
            aria-modal="true"
            aria-label={meta.title}
            className="swiss-card relative z-10 w-full max-w-md overflow-hidden rounded-2xl"
          >
            {/* Royal Navy Header Stripe */}
            <div className="swiss-hero-vault flex items-start justify-between gap-4 rounded-none border-x-0 border-t-0 px-6 py-5">
              <div>
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.15em] text-[#E8C97A]">
                  {meta.eyebrow}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">{meta.title}</h3>
                <p className="mt-1 text-xs text-slate-200">{meta.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              {action === 'claim-reward' && claimableReward ? (
                <div className="swiss-subtile rounded-xl p-5 text-center">
                  <div className="mx-auto flex justify-center">
                    <SwissGoldHex size={52} variant="solid">
                      <CheckCircle2 className="h-5 w-5" />
                    </SwissGoldHex>
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#475569]">
                    Unlocked Milestone Bonus
                  </p>
                  <p className="font-mono-num mt-1 text-3xl font-extrabold text-[#0E2A68]">
                    {formatUsd(claimableReward.amountUsd)}
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    Level {claimableReward.level} (one time) • Main Wallet
                  </p>
                </div>
              ) : action === 'copy-leader' && selectedLeader ? (
                <div className="swiss-subtile space-y-2 rounded-xl p-4 text-xs text-[#475569]">
                  <p>
                    Mirroring <strong className="text-[#0E2A68]">{selectedLeader.name}</strong>'s
                    verified allocation structure in preview mode.
                  </p>
                  <p className="font-mono-num font-semibold text-[#047857]">
                    Instant Settlement • Audited Protocol
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="swiss-amount-input"
                      className="mb-1.5 block text-xs font-semibold text-[#0E2A68]"
                    >
                      Amount (USD)
                    </label>
                    <input
                      id="swiss-amount-input"
                      type="number"
                      min={minAmount}
                      step={action === 'activate' ? 100 : 1}
                      value={amountStr}
                      onChange={(e) => setAmountStr(e.target.value)}
                      className="font-mono-num w-full rounded-xl border border-[#0E2A68]/20 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-bold text-[#0E2A68] outline-none transition focus:border-[#2563EB] focus:bg-white"
                    />
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(action === 'activate' ? [100, 300, 500, 1000] : [25, 100, 250]).map(
                        (preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setAmountStr(String(preset))}
                            className="font-mono-num cursor-pointer rounded-full border border-[#0E2A68]/15 bg-[#F8FAFC] px-3 py-1 text-[11px] font-semibold text-[#0E2A68] transition hover:border-[#C89B3C] hover:bg-[#FEFCE8]"
                          >
                            {formatUsd(preset, 0)}
                          </button>
                        )
                      )}
                    </div>
                    {isInvalid && (
                      <p className="mt-2 text-xs font-medium text-[#B45309]">
                        Enter an amount between {formatUsd(minAmount)} and{' '}
                        {action === 'activate' ? 'any step of $100.00' : formatUsd(maxBalance)}.
                      </p>
                    )}
                  </div>

                  {action === 'activate' && (
                    <div>
                      <label
                        htmlFor="swiss-tx-input"
                        className="mb-1.5 block text-xs font-semibold text-[#0E2A68]"
                      >
                        Transaction hash (optional)
                      </label>
                      <input
                        id="swiss-tx-input"
                        type="text"
                        placeholder="0x..."
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        className="font-mono-num w-full rounded-xl border border-[#0E2A68]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#0E2A68] placeholder:text-slate-400 outline-none transition focus:border-[#2563EB] focus:bg-white"
                      />
                    </div>
                  )}
                </>
              )}

              <div className="flex items-center gap-2 rounded-xl border border-[#C89B3C]/30 bg-[#FEFCE8] px-3 py-2 text-[11px] font-medium text-[#7C5810]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#9E7624]" />
                <span>Prototype preview only — no real on-chain transaction is executed.</span>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-swiss-outline min-h-[40px] cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
                {meta.useCobalt ? (
                  <SwissCobaltButton
                    disabled={isInvalid}
                    onClick={() => {
                      onConfirm(action, parsed);
                      onClose();
                    }}
                  >
                    {meta.cta}
                  </SwissCobaltButton>
                ) : (
                  <SwissGoldButton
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
                  </SwissGoldButton>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
