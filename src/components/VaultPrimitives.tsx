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
/*  TiltCard — Mouse-tracked ±5° 3D perspective + matte noise + sheen         */
/* -------------------------------------------------------------------------- */

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'sapphire' | 'gold' | 'titanium';
  enableTilt?: boolean;
  heroSweep?: boolean;
}

export function TiltCard({
  children,
  className = '',
  variant = 'sapphire',
  enableTilt = true,
  heroSweep = false,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(20);
  const sheenOpacity = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24, mass: 0.6 });

  const sheenColor =
    variant === 'gold' ? 'rgba(245, 185, 66, 0.16)' : 'rgba(56, 212, 255, 0.14)';
  const sheenBg = useMotionTemplate`radial-gradient(320px circle at ${sheenX}% ${sheenY}%, ${sheenColor}, transparent 68%)`;

  useEffect(() => {
    if (!enableTilt || typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(fine && !reduced);
  }, [enableTilt]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateYRaw.set((px - 0.5) * 10);
    rotateXRaw.set((0.5 - py) * 10);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
    sheenOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    sheenOpacity.set(0);
  };

  const surfaceClass =
    variant === 'gold'
      ? 'vault-glass-gold vault-shadow-gold'
      : variant === 'titanium'
        ? 'vault-titanium'
        : 'vault-glass vault-shadow-sapphire';

  return (
    <div style={{ perspective: 1100 }} className="h-full overflow-visible">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          canTilt
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className={`vault-noise relative h-full rounded-2xl transition-colors duration-200 will-change-transform ${surfaceClass} ${className}`}
      >
        {/* Inner clipped rim, cursor sheen & optional hero ambient light sweep */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div
            className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
              variant === 'gold' ? 'via-[#F5B942]/75' : 'via-white/32'
            }`}
          />
          {heroSweep && (
            <div className="vault-hero-sweep absolute inset-y-0 left-0 w-1/2" />
          )}
          {canTilt && (
            <motion.div
              className="absolute inset-0 transition-opacity duration-200"
              style={{ background: sheenBg, opacity: sheenOpacity }}
            />
          )}
        </div>
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  VaultMedallion — Cohesive 3D metallic gold/obsidian icon medallion        */
/* -------------------------------------------------------------------------- */

interface VaultMedallionProps {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function VaultMedallion({
  children,
  size = 'md',
  className = '',
}: VaultMedallionProps) {
  const dim =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-11 w-11 rounded-xl'
        : 'h-9 w-9 rounded-xl';

  return (
    <span
      className={`vault-medallion inline-flex shrink-0 items-center justify-center ${dim} ${className}`}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  OdometerNumber — Vertical slot-style digit reel roll-up (tabular-nums)    */
/* -------------------------------------------------------------------------- */

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function DigitReel({ digit, active }: { digit: number; active: boolean }) {
  const targetIndex = active ? digit : 0;
  return (
    <span
      className="relative inline-block overflow-hidden align-top"
      style={{ height: '1.12em', lineHeight: '1.12em', width: '0.62em' }}
    >
      <span
        className="flex flex-col will-change-transform"
        style={{
          transform: `translateY(-${targetIndex * 10}%)`,
          transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {DIGITS.map((d) => (
          <span
            key={d}
            className="flex items-center justify-center"
            style={{ height: '1.12em' }}
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

interface OdometerNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  microDigits?: string;
  pulseTone?: 'gold' | 'emerald' | 'cyan';
  tickKey?: number;
  className?: string;
}

export function OdometerNumber({
  value,
  decimals = 2,
  prefix = '$',
  microDigits,
  pulseTone = 'gold',
  tickKey = 0,
  className = '',
}: OdometerNumberProps) {
  const [mounted, setMounted] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (tickKey <= 0) return;
    setPulsing(true);
    const id = window.setTimeout(() => setPulsing(false), 540);
    return () => window.clearTimeout(id);
  }, [tickKey]);

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Math.max(0, value));

  const pulseClass = pulsing
    ? pulseTone === 'emerald'
      ? 'text-[#10B981] drop-shadow-[0_0_14px_rgba(16,185,129,0.55)]'
      : pulseTone === 'cyan'
        ? 'text-[#38D4FF] drop-shadow-[0_0_14px_rgba(56,212,255,0.5)]'
        : 'text-[#F5B942] drop-shadow-[0_0_16px_rgba(245,185,66,0.6)]'
    : '';

  return (
    <span
      aria-label={`${prefix}${formatted}${microDigits ?? ''}`}
      className={`font-mono-num inline-flex items-baseline whitespace-nowrap transition-colors duration-300 ${className} ${pulseClass}`}
    >
      {prefix && (
        <span aria-hidden="true" className="mr-[0.04em] opacity-90">
          {prefix}
        </span>
      )}
      <span aria-hidden="true" className="inline-flex items-start">
        {formatted.split('').map((ch, idx) =>
          /\d/.test(ch) ? (
            <DigitReel
              key={`${idx}-${formatted.length}`}
              digit={Number(ch)}
              active={mounted}
            />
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
          className="font-mono-num ml-0.5 self-baseline text-[0.44em] font-semibold tracking-tight text-[#10B981] opacity-95"
        >
          {microDigits}
        </span>
      )}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  GoldParticleBurst — Celebration shimmer burst when claiming yield         */
/* -------------------------------------------------------------------------- */

const BURST_PARTICLES = Array.from({ length: 18 }).map((_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 56 + (i % 3) * 28;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist * 0.72,
    size: i % 3 === 0 ? 7 : 5,
    color: i % 4 === 0 ? '#10B981' : i % 3 === 0 ? '#FFF3C4' : '#F5B942',
    delay: (i % 5) * 0.02,
  };
});

export function GoldParticleBurst({ burstId }: { burstId: number }) {
  return (
    <AnimatePresence>
      {burstId > 0 && (
        <div
          key={burstId}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/4 z-30 -translate-x-1/2 -translate-y-1/2"
        >
          <motion.span
            initial={{ scale: 0.3, opacity: 0.9 }}
            animate={{ scale: 2.35, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="absolute -inset-10 rounded-full border-2 border-[#F5B942]/80 shadow-[0_0_28px_rgba(245,185,66,0.65)]"
          />
          {BURST_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
              animate={{ x: p.x, y: p.y, scale: [0, 1.2, 0], opacity: [1, 1, 0] }}
              transition={{ duration: 0.85, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
              className="absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 10px ${p.color}`,
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tactile 3D Gold & Dark Glass Buttons                                      */
/* -------------------------------------------------------------------------- */

interface VaultButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
  size?: 'sm' | 'md' | 'lg';
}

export function GoldVaultButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: VaultButtonProps) {
  const sizeClass =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs gap-1.5 rounded-lg'
      : size === 'lg'
        ? 'px-6 py-3 text-sm gap-2 rounded-xl'
        : 'px-4 py-2.5 text-sm gap-2 rounded-xl';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-vault-gold inline-flex cursor-pointer items-center justify-center font-bold tracking-tight disabled:cursor-not-allowed disabled:opacity-50 ${sizeClass} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}

export function DarkGlassButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  size = 'md',
}: VaultButtonProps) {
  const sizeClass =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs gap-1.5 rounded-lg'
      : size === 'lg'
        ? 'px-6 py-3 text-sm gap-2 rounded-xl'
        : 'px-4 py-2.5 text-sm gap-2 rounded-xl';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-vault-darkglass inline-flex cursor-pointer items-center justify-center font-semibold tracking-tight disabled:cursor-not-allowed disabled:opacity-50 ${sizeClass} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  MiniSparklineV1 — Compact sparkline for 2-col Bento stat tiles            */
/* -------------------------------------------------------------------------- */

export function MiniSparklineV1({
  points,
  color = '#10B981',
}: {
  points: number[];
  color?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const w = 112;
  const h = 28;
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
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-7 w-full max-w-[120px] overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`v1-spark-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.34" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#v1-spark-${uid})`} />
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={coords[coords.length - 1].x}
        cy={coords[coords.length - 1].y}
        r="2.6"
        fill={color}
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  EnergyCapBar — Dedicated 3D segmented energy bar with milestones          */
/* -------------------------------------------------------------------------- */

interface EnergyCapBarProps {
  percent: number;
  remainingUsd: number;
  capUsd: number;
  segments?: number;
}

const MILESTONES = [
  { pct: 25, label: '25%' },
  { pct: 50, label: '50%' },
  { pct: 75, label: '75%' },
  { pct: 100, label: '100% CAP' },
];

export function EnergyCapBar({
  percent,
  remainingUsd,
  capUsd,
  segments = 20,
}: EnergyCapBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const filledCount = clamped <= 0 ? 0 : Math.ceil((clamped / 100) * segments);

  return (
    <div className="space-y-2.5">
      <div
        className="relative flex items-center gap-1 rounded-xl border border-[#F5B942]/25 bg-[#040916]/95 p-1.5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)]"
        role="progressbar"
        aria-label="ROI cap energy progress"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {Array.from({ length: segments }).map((_, i) => {
          const isFilled = i < filledCount;
          const isLeading = isFilled && i === filledCount - 1 && clamped < 100;
          const ratio = (i + 1) / segments;
          const cellBg =
            ratio > 0.65
              ? 'bg-gradient-to-b from-[#FFE08A] via-[#F5B942] to-[#C8881E] border-[#FFE8A8]/70'
              : ratio > 0.3
                ? 'bg-gradient-to-b from-[#5BE0FF] to-[#1D9BF0] border-[#96EEFF]/60'
                : 'bg-gradient-to-b from-[#38D4FF] to-[#007BFF] border-[#7CE6FF]/55';

          return (
            <div
              key={i}
              className={`h-4 flex-1 rounded-[4px] border transition-all duration-300 ${
                isFilled
                  ? `${cellBg} ${
                      isLeading
                        ? 'energy-lead-pulse'
                        : 'shadow-[0_0_8px_rgba(56,212,255,0.28)]'
                    }`
                  : 'border-slate-800/80 bg-[#0A1324]'
              }`}
            />
          );
        })}
      </div>

      {/* Milestone markers: 25%, 50%, 75%, 100% CAP */}
      <div className="flex items-center justify-between gap-2 text-[10px] font-semibold">
        {MILESTONES.map((m) => {
          const reached = clamped >= m.pct;
          return (
            <span
              key={m.pct}
              className={`font-mono-num inline-flex items-center gap-1 tracking-[0.06em] ${
                reached ? 'text-[#F5B942]' : 'text-slate-500'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  reached
                    ? 'bg-[#F5B942] shadow-[0_0_8px_rgba(245,185,66,0.85)]'
                    : 'bg-slate-700'
                }`}
              />
              {m.label}
            </span>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/75 pt-2.5 text-xs">
        <span className="text-slate-400">
          Remaining cap:{' '}
          <span className="font-mono-num font-bold text-white">
            {formatUsd(remainingUsd)}
          </span>
        </span>
        <span className="font-mono-num text-[11px] text-slate-400">
          Total cap: <span className="font-semibold text-[#F5B942]">{formatUsd(capUsd)}</span>
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  MiniVipRing — Compact glowing SVG ring for Active Streak / VIP Strip      */
/* -------------------------------------------------------------------------- */

export function MiniVipRing({ percent, label }: { percent: number; label: string }) {
  const size = 34;
  const stroke = 3.2;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.max(0, Math.min(100, percent)) / 100) * c;
  return (
    <div className="relative flex h-[34px] w-[34px] shrink-0 items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(148,163,184,0.2)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#F5B942"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ filter: 'drop-shadow(0 0 6px rgba(245,185,66,0.75))' }}
        />
      </svg>
      <span className="font-mono-num absolute text-[9px] font-bold text-[#F5B942]">
        {label}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  LiveCounter — Legacy simple counter retained for secondary sections       */
/* -------------------------------------------------------------------------- */

interface LiveCounterProps {
  value: number;
  decimals?: number;
  pulseTone?: 'emerald' | 'gold' | 'cyan';
  className?: string;
  tickKey?: number;
}

export function LiveCounter({
  value,
  decimals = 2,
  pulseTone = 'emerald',
  className = '',
  tickKey = 0,
}: LiveCounterProps) {
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    if (tickKey <= 0) return;
    setPulsing(true);
    const id = window.setTimeout(() => setPulsing(false), 520);
    return () => window.clearTimeout(id);
  }, [tickKey]);

  const pulseClass = pulsing
    ? pulseTone === 'gold'
      ? 'text-[#F5B942] drop-shadow-[0_0_12px_rgba(245,185,66,0.55)]'
      : pulseTone === 'cyan'
        ? 'text-[#38D4FF] drop-shadow-[0_0_12px_rgba(56,212,255,0.5)]'
        : 'text-[#10B981] drop-shadow-[0_0_12px_rgba(16,185,129,0.5)]'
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
/*  OrbitalProgressRing — 3D glowing orbital gauge for ROI PROGRESS section   */
/* -------------------------------------------------------------------------- */

interface OrbitalProgressRingProps {
  percent: number;
  label?: string;
  sublabel?: string;
  size?: number;
}

export function OrbitalProgressRing({
  percent,
  label = 'CAP REACHED',
  sublabel,
  size = 148,
}: OrbitalProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const stroke = 10;
  const radius = (size - stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  const angleRad = ((clamped / 100) * 360 - 90) * (Math.PI / 180);
  const cx = size / 2;
  const cy = size / 2;
  const nodeX = cx + radius * Math.cos(angleRad);
  const nodeY = cy + radius * Math.sin(angleRad);

  return (
    <div
      className="relative flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <div className="pointer-events-none absolute inset-3 rounded-full bg-[radial-gradient(circle,rgba(245,185,66,0.16)_0%,rgba(56,212,255,0.06)_52%,transparent_76%)]" />
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible"
        role="img"
        aria-label={`${clamped.toFixed(1)}% of ROI cap reached`}
      >
        <defs>
          <linearGradient id="skyline-orbital-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#007BFF" />
            <stop offset="56%" stopColor="#38D4FF" />
            <stop offset="100%" stopColor="#F5B942" />
          </linearGradient>
          <filter id="skyline-orbital-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx={cx}
          cy={cy}
          r={radius + 6}
          fill="none"
          stroke="rgba(245, 185, 66, 0.16)"
          strokeWidth="1"
          strokeDasharray="2 7"
        />
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="rgba(15, 23, 42, 0.9)"
          strokeWidth={stroke}
        />
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.15)"
          strokeWidth={stroke}
        />
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="url(#skyline-orbital-grad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${cx} ${cy})`}
          filter="url(#skyline-orbital-glow)"
          className="transition-all duration-700 ease-out"
        />
        {clamped > 0 && (
          <circle
            cx={nodeX}
            cy={nodeY}
            r={5}
            fill="#FFF3C4"
            stroke="#F5B942"
            strokeWidth="2"
            filter="url(#skyline-orbital-glow)"
          />
        )}
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono-num text-2xl font-bold tracking-tight text-white">
          {clamped.toFixed(1)}%
        </span>
        <span className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#F5B942]">
          {label}
        </span>
        {sublabel && (
          <span className="font-mono-num mt-0.5 text-[10px] text-slate-400">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SegmentedEnergyBar — Endowed progress meter for Royalty & Rewards         */
/* -------------------------------------------------------------------------- */

interface SegmentedEnergyBarProps {
  label: string;
  currentText: string;
  targetText: string;
  percent: number;
  tone?: 'sapphire' | 'gold' | 'emerald';
  segments?: number;
}

export function SegmentedEnergyBar({
  label,
  currentText,
  targetText,
  percent,
  tone = 'sapphire',
  segments = 16,
}: SegmentedEnergyBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const effectiveTone = clamped >= 100 ? 'emerald' : tone;
  const filledCount = clamped <= 0 ? 0 : Math.ceil((clamped / 100) * segments);

  const filledStyle =
    effectiveTone === 'gold'
      ? 'bg-gradient-to-b from-[#F5B942] to-[#D4942A] shadow-[0_0_10px_rgba(245,185,66,0.45)] border-[#FFE096]/60'
      : effectiveTone === 'emerald'
        ? 'bg-gradient-to-b from-[#34D399] to-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.45)] border-[#6EE7B7]/60'
        : 'bg-gradient-to-b from-[#38D4FF] to-[#007BFF] shadow-[0_0_10px_rgba(56,212,255,0.4)] border-[#7CE6FF]/50';

  const ratioTone =
    effectiveTone === 'emerald'
      ? 'text-[#10B981]'
      : effectiveTone === 'gold'
        ? 'text-[#F5B942]'
        : 'text-slate-200';

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
        <span className="min-w-0 font-medium text-slate-300">{label}</span>
        <span className={`font-mono-num shrink-0 font-semibold ${ratioTone}`}>
          {currentText} <span className="text-slate-500">/ {targetText}</span>
        </span>
      </div>
      <div
        className="flex items-center gap-1 rounded-lg border border-slate-700/60 bg-[#060D1E]/90 p-1 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]"
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {Array.from({ length: segments }).map((_, i) => {
          const isFilled = i < filledCount;
          return (
            <div
              key={i}
              className={`h-2 flex-1 rounded-[3px] border transition-all duration-300 ${
                isFilled
                  ? filledStyle
                  : 'border-slate-800/80 bg-slate-800/50'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  VaultActionModal — Interactive 3D modal for Deposit / Withdraw / Claim    */
/* -------------------------------------------------------------------------- */

export type ModalActionType = 'activate' | 'withdraw-roi' | 'withdraw-main' | 'claim-reward';

interface VaultActionModalProps {
  action: ModalActionType | null;
  availableRoi: number;
  availableMain: number;
  claimableReward?: { level: number; amountUsd: number } | null;
  onClose: () => void;
  onConfirm: (type: ModalActionType, amount: number) => void;
}

export function VaultActionModal({
  action,
  availableRoi,
  availableMain,
  claimableReward,
  onClose,
  onConfirm,
}: VaultActionModalProps) {
  const [amountStr, setAmountStr] = useState('500');
  const [txHash, setTxHash] = useState('');
  const prevActionRef = useRef<ModalActionType | null>(null);

  useEffect(() => {
    if (action === prevActionRef.current) return;
    prevActionRef.current = action;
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

  const parsedAmount = Number(amountStr) || 0;
  const maxBalance =
    action === 'withdraw-roi' ? availableRoi : action === 'withdraw-main' ? availableMain : Infinity;
  const minAmount = action === 'activate' ? 100 : 10;
  const isInvalid =
    action !== 'claim-reward' && (parsedAmount < minAmount || parsedAmount > maxBalance);

  const meta =
    action === 'activate'
      ? {
          eyebrow: 'VAULT DEPOSIT / TOP UP',
          title: 'Deposit / Top Up',
          subtitle: 'Minimum $100.00 ($100.00 step). Generates 0.5%/day up to 2x cap.',
          cta: `Confirm ${formatUsd(parsedAmount)} Deposit`,
        }
      : action === 'withdraw-roi'
        ? {
            eyebrow: 'SEPARATE ROI PAYOUT',
            title: 'Withdraw ROI Wallet',
            subtitle: `Available: ${formatUsd(availableRoi)} • Minimum $10.00 • 0% fee`,
            cta: `Request ${formatUsd(parsedAmount)} ROI Withdrawal`,
          }
        : action === 'withdraw-main'
          ? {
              eyebrow: 'MAIN WALLET PAYOUT',
              title: 'Withdraw Main Wallet',
              subtitle: `Available: ${formatUsd(availableMain)} • Minimum $10.00 • 0% fee`,
              cta: `Request ${formatUsd(parsedAmount)} Main Withdrawal`,
            }
          : {
              eyebrow: 'ONE-TIME MILESTONE REWARD',
              title: `Claim Reward Level ${claimableReward?.level ?? ''}`,
              subtitle: 'Instant preview credit to your Main Wallet balance.',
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
            className="absolute inset-0 bg-[#020611]/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            role="dialog"
            aria-modal="true"
            aria-label={meta.title}
            className="vault-glass-gold vault-shadow-gold vault-noise relative z-10 w-full max-w-md rounded-2xl p-6"
          >
            <div className="relative z-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="vault-gold-title">{meta.eyebrow}</p>
                  <h3 className="mt-1 text-xl font-bold text-white">{meta.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{meta.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="btn-vault-darkglass flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {action === 'claim-reward' && claimableReward ? (
                  <div className="vault-titanium rounded-xl p-5 text-center">
                    <div className="mx-auto flex justify-center">
                      <VaultMedallion size="lg">
                        <CheckCircle2 className="h-5 w-5 text-[#F5B942]" />
                      </VaultMedallion>
                    </div>
                    <p className="mt-3 text-xs uppercase tracking-[0.14em] text-slate-400">
                      Unlocked Bonus
                    </p>
                    <p className="font-mono-num mt-1 text-3xl font-bold text-[#F5B942]">
                      {formatUsd(claimableReward.amountUsd)}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Level {claimableReward.level} (one time) • Main Wallet
                    </p>
                  </div>
                ) : (
                  <>
                    <div>
                      <label
                        htmlFor="vault-modal-amount"
                        className="mb-1.5 block text-xs font-medium text-slate-300"
                      >
                        Amount (USD)
                      </label>
                      <input
                        id="vault-modal-amount"
                        type="number"
                        min={minAmount}
                        step={action === 'activate' ? 100 : 1}
                        value={amountStr}
                        onChange={(e) => setAmountStr(e.target.value)}
                        className="font-mono-num w-full rounded-xl border border-slate-700/80 bg-[#060D1E] px-3.5 py-2.5 text-sm font-semibold text-white outline-none transition focus:border-[#F5B942] focus:ring-2 focus:ring-[#F5B942]/20"
                      />
                      <div className="mt-2 flex flex-wrap gap-2">
                        {(action === 'activate' ? [100, 300, 500, 1000] : [25, 100, 250]).map(
                          (preset) => (
                            <button
                              key={preset}
                              type="button"
                              onClick={() => setAmountStr(String(preset))}
                              className="font-mono-num cursor-pointer rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-[11px] font-medium text-slate-300 transition hover:border-[#F5B942]/60 hover:text-[#F5B942]"
                            >
                              {formatUsd(preset, 0)}
                            </button>
                          )
                        )}
                      </div>
                      {isInvalid && (
                        <p className="mt-2 text-xs text-amber-400">
                          Enter an amount between {formatUsd(minAmount)} and{' '}
                          {action === 'activate' ? 'any step of $100.00' : formatUsd(maxBalance)}.
                        </p>
                      )}
                    </div>

                    {action === 'activate' && (
                      <div>
                        <label
                          htmlFor="vault-modal-tx"
                          className="mb-1.5 block text-xs font-medium text-slate-300"
                        >
                          Transaction hash (optional)
                        </label>
                        <input
                          id="vault-modal-tx"
                          type="text"
                          placeholder="0x..."
                          value={txHash}
                          onChange={(e) => setTxHash(e.target.value)}
                          className="font-mono-num w-full rounded-xl border border-slate-700/80 bg-[#060D1E] px-3.5 py-2.5 text-xs text-slate-200 placeholder:text-slate-600 outline-none transition focus:border-[#F5B942]"
                        />
                      </div>
                    )}
                  </>
                )}

                <div className="flex items-center gap-2 rounded-xl border border-[#F5B942]/25 bg-[#F5B942]/8 px-3 py-2 text-[11px] text-slate-200">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#F5B942]" />
                  <span>Prototype preview only — no real on-chain transaction is executed.</span>
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-1">
                  <DarkGlassButton size="sm" onClick={onClose}>
                    Cancel
                  </DarkGlassButton>
                  <GoldVaultButton
                    disabled={isInvalid}
                    onClick={() => {
                      onConfirm(
                        action,
                        action === 'claim-reward'
                          ? claimableReward?.amountUsd ?? 0
                          : parsedAmount
                      );
                      onClose();
                    }}
                  >
                    {meta.cta}
                  </GoldVaultButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
