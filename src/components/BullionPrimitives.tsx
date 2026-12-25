import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { formatUsd } from '../data/dashboardMock';

/* -------------------------------------------------------------------------- */
/*  BullionCard — Machined slate or Royal Navy VIP card with ±4° tilt         */
/* -------------------------------------------------------------------------- */

interface BullionCardProps {
  children: ReactNode;
  className?: string;
  vip?: boolean;
  enableTilt?: boolean;
}

export function BullionCard({
  children,
  className = '',
  vip = false,
  enableTilt = false,
}: BullionCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const sx = useMotionValue(50);
  const sy = useMotionValue(15);
  const sOpacity = useMotionValue(0);

  const rotateX = useSpring(rxRaw, { stiffness: 250, damping: 24, mass: 0.65 });
  const rotateY = useSpring(ryRaw, { stiffness: 250, damping: 24, mass: 0.65 });

  const sheenColor = vip ? 'rgba(230, 200, 117, 0.14)' : 'rgba(230, 200, 117, 0.08)';
  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${sx}% ${sy}%, ${sheenColor}, transparent 70%)`;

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
    // Cap strictly at ±4deg
    ryRaw.set((px - 0.5) * 8);
    rxRaw.set((0.5 - py) * 8);
    sx.set(px * 100);
    sy.set(py * 100);
    sOpacity.set(1);
  };

  const onMouseLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
    sOpacity.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full overflow-visible">
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={canTilt ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className={`relative h-full rounded-2xl will-change-transform ${
          vip ? 'bullion-card-vip' : 'bullion-card'
        } ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C875]/45 to-transparent" />
          {canTilt && (
            <motion.div
              className="absolute inset-0 transition-opacity duration-200"
              style={{ background: sheenBg, opacity: sOpacity }}
            />
          )}
        </div>
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  GoldHexBadge — Soft-hexagon brushed 3D gold emblem with ±4° hover tilt    */
/* -------------------------------------------------------------------------- */

interface GoldHexBadgeProps {
  children: ReactNode;
  size?: number;
  variant?: 'solid' | 'inlaid';
  className?: string;
}

export function GoldHexBadge({
  children,
  size = 44,
  variant = 'inlaid',
  className = '',
}: GoldHexBadgeProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <motion.div
      whileHover={{ rotate: 4, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className={`relative inline-flex shrink-0 items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        className="absolute inset-0 overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`hex-rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3DFA0" />
            <stop offset="48%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8E6C22" />
          </linearGradient>
          <linearGradient id={`hex-core-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#142347" />
            <stop offset="100%" stopColor="#090E1A" />
          </linearGradient>
        </defs>
        {/* Outer brushed gold rounded hexagon */}
        <path
          d="M27.5 3.6a9 9 0 0 1 9 0l17.4 10a9 9 0 0 1 4.5 7.8v20a9 9 0 0 1-4.5 7.8l-17.4 10a9 9 0 0 1-9 0l-17.4-10a9 9 0 0 1-4.5-7.8v-20a9 9 0 0 1 4.5-7.8l17.4-10Z"
          fill={`url(#hex-rim-${uid})`}
        />
        {/* Recessed dark core for inlaid variant */}
        {variant === 'inlaid' && (
          <path
            d="M28.2 8.2a7.5 7.5 0 0 1 7.6 0l14.5 8.4a7.5 7.5 0 0 1 3.7 6.5v16.8a7.5 7.5 0 0 1-3.7 6.5l-14.5 8.4a7.5 7.5 0 0 1-7.6 0l-14.5-8.4a7.5 7.5 0 0 1-3.7-6.5V23.1a7.5 7.5 0 0 1 3.7-6.5l14.5-8.4Z"
            fill={`url(#hex-core-${uid})`}
            stroke="rgba(230,200,117,0.35)"
            strokeWidth="0.9"
          />
        )}
      </svg>
      <span
        className={`relative z-10 inline-flex items-center justify-center font-bold ${
          variant === 'solid' ? 'text-[#090E1A]' : 'text-[#E6C875]'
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

export function BullionGoldButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: ButtonProps) {
  const sz =
    size === 'sm'
      ? 'px-3.5 py-1.5 text-xs rounded-lg gap-1.5'
      : size === 'lg'
        ? 'px-6 py-3 text-sm rounded-xl gap-2'
        : 'px-4 py-2.5 text-sm rounded-xl gap-2';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-bullion-gold inline-flex cursor-pointer items-center justify-center font-bold tracking-tight disabled:cursor-not-allowed disabled:opacity-50 ${sz} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}

export function CobaltActionButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: ButtonProps) {
  const sz =
    size === 'sm'
      ? 'px-3.5 py-1.5 text-xs rounded-lg gap-1.5'
      : size === 'lg'
        ? 'px-6 py-3 text-sm rounded-xl gap-2'
        : 'px-4 py-2.5 text-sm rounded-xl gap-2';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-bullion-cobalt inline-flex cursor-pointer items-center justify-center font-semibold tracking-tight disabled:cursor-not-allowed disabled:opacity-50 ${sz} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  EmeraldLiveCounter — Exchange-grade #16C784 tabular ticking readout       */
/* -------------------------------------------------------------------------- */

interface EmeraldLiveCounterProps {
  value: number;
  decimals?: number;
  tickKey?: number;
  className?: string;
}

export function EmeraldLiveCounter({
  value,
  decimals = 2,
  tickKey = 0,
  className = '',
}: EmeraldLiveCounterProps) {
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    if (tickKey <= 0) return;
    setGlow(true);
    const id = window.setTimeout(() => setGlow(false), 520);
    return () => window.clearTimeout(id);
  }, [tickKey]);

  return (
    <span
      className={`font-mono-num inline-block transition-all duration-300 ${className} ${
        glow ? 'text-[#16C784] drop-shadow-[0_0_12px_rgba(22,199,132,0.55)]' : ''
      }`}
    >
      {formatUsd(value, decimals)}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  BrushedGoldSegmentedBar — Endowed progress with exact remaining caption   */
/* -------------------------------------------------------------------------- */

interface BrushedGoldSegmentedBarProps {
  label: string;
  currentText: string;
  targetText: string;
  remainingText: string;
  percent: number;
  segments?: number;
}

export function BrushedGoldSegmentedBar({
  label,
  currentText,
  targetText,
  remainingText,
  percent,
  segments = 16,
}: BrushedGoldSegmentedBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const unlocked = clamped >= 100;
  const filledCount = clamped <= 0 ? 0 : Math.ceil((clamped / 100) * segments);

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <span className="font-medium text-slate-200">{label}</span>
        <span
          className={`font-mono-num shrink-0 font-semibold ${
            unlocked ? 'text-[#16C784]' : 'text-[#E6C875]'
          }`}
        >
          {currentText} <span className="text-slate-400">/ {targetText}</span>
        </span>
      </div>
      <div
        className="flex items-center gap-1 rounded-lg border border-[#E6C875]/15 bg-[#060B16] p-1 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]"
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {Array.from({ length: segments }).map((_, i) => {
          const active = i < filledCount;
          return (
            <div
              key={i}
              className={`h-2 flex-1 rounded-[2px] border transition-all duration-300 ${
                active
                  ? unlocked
                    ? 'border-[#5FE3B0]/60 bg-gradient-to-b from-[#2CE09B] to-[#16C784] shadow-[0_0_8px_rgba(22,199,132,0.4)]'
                    : 'border-[#F3DFA0]/65 bg-gradient-to-b from-[#E6C875] via-[#D4AF37] to-[#9E7B2C] shadow-[0_0_8px_rgba(212,175,55,0.34)]'
                  : 'border-slate-800 bg-slate-900/75'
              }`}
            />
          );
        })}
      </div>
      <p className="font-mono-num text-[11px] text-slate-400">{remainingText}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  MiniSparkline — Exchange-emerald sparkline for Top-Earner leader cards    */
/* -------------------------------------------------------------------------- */

export function MiniSparkline({ points }: { points: number[] }) {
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
        <linearGradient id={`spark-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#16C784" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#16C784" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#spark-${uid})`} />
      <polyline
        points={line}
        fill="none"
        stroke="#16C784"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={coords[coords.length - 1].x}
        cy={coords[coords.length - 1].y}
        r="2.6"
        fill="#16C784"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  BullionActionModal — Sovereign Private Bank modal for actions             */
/* -------------------------------------------------------------------------- */

export type BullionModalType =
  | 'activate'
  | 'withdraw-roi'
  | 'withdraw-main'
  | 'claim-reward'
  | 'copy-strategy';

interface BullionActionModalProps {
  action: BullionModalType | null;
  availableRoi: number;
  availableMain: number;
  claimableReward?: { level: number; amountUsd: number } | null;
  selectedLeader?: { name: string; wallet: string; tier: string } | null;
  onClose: () => void;
  onConfirm: (type: BullionModalType, amount: number) => void;
}

export function BullionActionModal({
  action,
  availableRoi,
  availableMain,
  claimableReward,
  selectedLeader,
  onClose,
  onConfirm,
}: BullionActionModalProps) {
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
          eyebrow: 'PRIVATE BANK ALLOCATION',
          title: 'Activate Plan',
          subtitle: 'Minimum $100.00 ($100.00 step). Generates 0.5%/day up to 2x cap.',
          cta: `Confirm ${formatUsd(parsed)} Allocation`,
          useCobalt: true,
        }
      : action === 'withdraw-roi'
        ? {
            eyebrow: 'SEPARATE ROI SETTLEMENT',
            title: 'Withdraw ROI Wallet',
            subtitle: `Available: ${formatUsd(availableRoi)} • Minimum $10.00 • 0% fee`,
            cta: `Request ${formatUsd(parsed)} Settlement`,
            useCobalt: false,
          }
        : action === 'withdraw-main'
          ? {
              eyebrow: 'MAIN WALLET SETTLEMENT',
              title: 'Withdraw Main Wallet',
              subtitle: `Available: ${formatUsd(availableMain)} • Minimum $10.00 • 0% fee`,
              cta: `Request ${formatUsd(parsed)} Settlement`,
              useCobalt: false,
            }
          : action === 'copy-strategy'
            ? {
                eyebrow: 'INSTITUTIONAL ALLOCATION DESK',
                title: `Copy ${selectedLeader?.name ?? 'Leader'}`,
                subtitle: `${selectedLeader?.wallet ?? ''} • ${selectedLeader?.tier ?? ''}`,
                cta: 'Confirm Strategy Mirror',
                useCobalt: true,
              }
            : {
                eyebrow: 'ONE-TIME MILESTONE YIELD',
                title: `Claim Yield — Level ${claimableReward?.level ?? ''}`,
                subtitle: 'Direct credit to your Main Wallet in this preview.',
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
            className="absolute inset-0 bg-[#04070F]/82 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 310, damping: 26 }}
            role="dialog"
            aria-modal="true"
            aria-label={meta.title}
            className="bullion-card-vip relative z-10 w-full max-w-md rounded-2xl p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-num text-[10px] font-semibold tracking-[0.15em] text-[#E6C875]">
                  {meta.eyebrow}
                </p>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-white">
                  {meta.title}
                </h3>
                <p className="mt-1 text-xs text-slate-300">{meta.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="btn-bullion-outline flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {action === 'claim-reward' && claimableReward ? (
                <div className="bullion-subtile rounded-xl p-5 text-center">
                  <div className="mx-auto flex justify-center">
                    <GoldHexBadge size={52} variant="solid">
                      <CheckCircle2 className="h-5 w-5" />
                    </GoldHexBadge>
                  </div>
                  <p className="mt-3 text-xs uppercase tracking-[0.14em] text-slate-300">
                    Verified One-Time Bonus
                  </p>
                  <p className="font-mono-num mt-1 text-3xl font-bold text-[#E6C875]">
                    {formatUsd(claimableReward.amountUsd)}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Level {claimableReward.level} (one time) • Main Wallet
                  </p>
                </div>
              ) : action === 'copy-strategy' && selectedLeader ? (
                <div className="bullion-subtile space-y-2 rounded-xl p-4 text-xs text-slate-300">
                  <p>
                    Mirroring <strong className="text-white">{selectedLeader.name}</strong>'s
                    verified allocation template as a preview action.
                  </p>
                  <p className="font-mono-num text-[#16C784]">
                    Settlement: Instant • Custody: Self-sovereign
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="bullion-amount-input"
                      className="mb-1.5 block text-xs font-medium text-slate-200"
                    >
                      Amount (USD)
                    </label>
                    <input
                      id="bullion-amount-input"
                      type="number"
                      min={minAmount}
                      step={action === 'activate' ? 100 : 1}
                      value={amountStr}
                      onChange={(e) => setAmountStr(e.target.value)}
                      className="font-mono-num w-full rounded-xl border border-[#E6C875]/25 bg-[#080E1B] px-3.5 py-2.5 text-sm font-semibold text-white outline-none transition focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
                    />
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(action === 'activate' ? [100, 300, 500, 1000] : [25, 100, 250]).map(
                        (preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setAmountStr(String(preset))}
                            className="font-mono-num cursor-pointer rounded-full border border-[#E6C875]/20 bg-[#0A1326] px-3 py-1 text-[11px] font-medium text-slate-200 transition hover:border-[#D4AF37] hover:text-[#E6C875]"
                          >
                            {formatUsd(preset, 0)}
                          </button>
                        )
                      )}
                    </div>
                    {isInvalid && (
                      <p className="mt-2 text-xs text-[#E6C875]">
                        Enter an amount between {formatUsd(minAmount)} and{' '}
                        {action === 'activate' ? 'any step of $100.00' : formatUsd(maxBalance)}.
                      </p>
                    )}
                  </div>

                  {action === 'activate' && (
                    <div>
                      <label
                        htmlFor="bullion-tx-input"
                        className="mb-1.5 block text-xs font-medium text-slate-200"
                      >
                        Transaction hash (optional)
                      </label>
                      <input
                        id="bullion-tx-input"
                        type="text"
                        placeholder="0x..."
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        className="font-mono-num w-full rounded-xl border border-[#E6C875]/20 bg-[#080E1B] px-3.5 py-2.5 text-xs text-slate-200 placeholder:text-slate-500 outline-none transition focus:border-[#D4AF37]"
                      />
                    </div>
                  )}
                </>
              )}

              <div className="flex items-center gap-2 rounded-xl border border-[#E6C875]/25 bg-[#090E1A]/75 px-3 py-2 text-[11px] text-slate-300">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>Prototype preview only — no real on-chain transaction is executed.</span>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-bullion-outline cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
                {meta.useCobalt ? (
                  <CobaltActionButton
                    disabled={isInvalid}
                    onClick={() => {
                      onConfirm(action, parsed);
                      onClose();
                    }}
                  >
                    {meta.cta}
                  </CobaltActionButton>
                ) : (
                  <BullionGoldButton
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
                  </BullionGoldButton>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
