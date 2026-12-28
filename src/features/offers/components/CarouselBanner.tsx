import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { GoldVaultButton, VaultMedallion } from '../../../components/VaultPrimitives';
import { formatOfferCountdown } from '../data/mockOffersData';
import type { CarouselBannerItem, OfferItem, OffersTabKey } from '../types';

interface CarouselBannerProps {
  banners: CarouselBannerItem[];
  variant?: 'hero' | 'compact';
  offers?: OfferItem[];
  onClaimOffer?: (offerId: string) => void;
  onOpenOffers?: (tab?: OffersTabKey, offerId?: string) => void;
  onDismiss?: () => void;
}

export function CarouselBanner({
  banners,
  variant = 'hero',
  offers = [],
  onClaimOffer,
  onOpenOffers,
  onDismiss,
}: CarouselBannerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tickTimers, setTickTimers] = useState<Record<string, number>>(() =>
    Object.fromEntries(banners.map((b) => [b.id, b.expiresInSeconds]))
  );
  const pointerStartX = useRef<number | null>(null);

  const count = banners.length;
  const activeBanner = banners[activeIdx % count] ?? banners[0];

  // Auto-advance slides unless user hovers or focuses inside the carousel
  useEffect(() => {
    if (paused || count <= 1) return;
    const ms = variant === 'hero' ? 5400 : 6200;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, ms);
    return () => window.clearInterval(id);
  }, [paused, count, variant]);

  // Independent 1s countdown clock for compact Dashboard mode (hero uses parent's live offers if passed)
  useEffect(() => {
    const id = window.setInterval(() => {
      setTickTimers((prev) => {
        const next: Record<string, number> = {};
        for (const [k, v] of Object.entries(prev)) {
          next[k] = v > 0 ? v - 1 : 0;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!activeBanner) return null;

  const matchedOffer = offers.find((o) => o.id === activeBanner.offerId);
  const isClaimed = matchedOffer?.status === 'claimed';
  const isInProgress = matchedOffer?.status === 'in_progress';
  const secondsLeft =
    matchedOffer?.expiresInSeconds ??
    tickTimers[activeBanner.id] ??
    activeBanner.expiresInSeconds;

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % count);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (dx <= -42) goNext();
    if (dx >= 42) goPrev();
  };

  /* ------------------------------------------------------------------------ */
  /*  COMPACT VARIANT — Dashboard "Limited Offer Spotlight" Rotating Strip    */
  /* ------------------------------------------------------------------------ */
  if (variant === 'compact') {
    return (
      <section
        aria-label="Limited Offer Spotlight Carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="vault-shadow-gold relative rounded-2xl border border-[#F5B942]/38 bg-[#060E1F]"
      >
        <div className="relative overflow-hidden rounded-2xl px-4 py-3 sm:px-5">
          {/* Background 3D Artwork Bleed */}
          <AnimatePresence mode="wait">
            <motion.img
              key={activeBanner.id}
              src={activeBanner.imageUrl}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.48, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
            />
          </AnimatePresence>

          {/* Protective Obsidian Scrim for WCAG Readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030712]/96 via-[#061022]/88 to-[#050C1B]/68"
          />

          <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <VaultMedallion size="sm" className="shrink-0">
                <Zap className="h-3.5 w-3.5 text-[#F5B942]" />
              </VaultMedallion>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 font-mono-num text-[10px] font-bold tracking-[0.12em] text-[#F5B942]">
                    <span className="dot-pulse-gold h-1.5 w-1.5 rounded-full bg-[#F5B942]" />
                    LIMITED OFFER SPOTLIGHT
                  </span>
                  <span className="rounded-full border border-[#F5B942]/45 bg-[#F5B942]/14 px-2 py-0.5 font-mono-num text-[9px] font-extrabold tracking-[0.08em] text-[#FCD377]">
                    {activeBanner.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-[#071123]/85 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-slate-200">
                    <Clock className="h-2.5 w-2.5 text-[#F5B942]" />
                    <span>{formatOfferCountdown(secondsLeft)}</span>
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeBanner.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="mt-0.5 truncate text-xs font-medium text-slate-200 sm:text-sm"
                  >
                    <span className="font-semibold text-white">{activeBanner.title}:</span>{' '}
                    <span className="font-mono-num font-bold text-[#10B981]">
                      {activeBanner.rewardHighlight}
                    </span>{' '}
                    <span className="hidden text-slate-300 md:inline">
                      • {activeBanner.claimedLabel}
                    </span>
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
              {/* Slide Dots */}
              <div className="flex items-center gap-1.5 pr-1" role="tablist" aria-label="Spotlight slides">
                {banners.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    aria-label={`Spotlight slide ${idx + 1}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all ${
                      idx === activeIdx
                        ? 'w-5 bg-[#F5B942] shadow-[0_0_8px_rgba(245,185,66,0.75)]'
                        : 'w-1.5 bg-slate-600 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenOffers?.('reels')}
                  className="btn-vault-darkglass inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-200"
                >
                  <Film className="h-3.5 w-3.5 text-[#38D4FF]" />
                  <span>Reels</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenOffers?.('offers', activeBanner.offerId)}
                  className="btn-vault-gold inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold"
                >
                  <span>Claim / View Offer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {onDismiss && (
                <button
                  type="button"
                  onClick={onDismiss}
                  aria-label="Dismiss offer spotlight"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-transparent text-slate-400 transition hover:border-slate-700/70 hover:bg-white/[0.06] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ------------------------------------------------------------------------ */
  /*  HERO VARIANT — Top Widescreen 3D Promo Carousel inside Offers Tab       */
  /* ------------------------------------------------------------------------ */
  return (
    <section
      aria-label="Featured Promotions Carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="vault-shadow-gold relative rounded-2xl border border-[#F5B942]/38 bg-[#050C1B]"
    >
      {/* Inner overflow-hidden crops widescreen 3D artwork cleanly without clipping outer vault-shadow-gold */}
      <div className="relative min-h-[275px] overflow-hidden rounded-2xl sm:min-h-[290px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBanner.id}
            initial={{ opacity: 0.25, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <img
              src={activeBanner.imageUrl}
              alt={activeBanner.title}
              className="h-full w-full object-cover object-right"
            />
          </motion.div>
        </AnimatePresence>

        {/* Protective Left-to-Right Institutional Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030712]/96 via-[#061022]/86 to-[#030712]/38"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030712]/90 to-transparent"
        />

        {/* Desktop Left/Right Arrow Controls */}
        <div className="absolute top-1/2 left-3 z-20 hidden -translate-y-1/2 sm:block">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous campaign banner"
            className="btn-vault-darkglass flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
        <div className="absolute top-1/2 right-3 z-20 hidden -translate-y-1/2 sm:block">
          <button
            type="button"
            onClick={goNext}
            aria-label="Next campaign banner"
            className="btn-vault-darkglass flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Live Foreground Overlay Content */}
        <div className="relative z-10 flex min-h-[275px] flex-col justify-between gap-5 p-5 sm:min-h-[290px] sm:px-14 sm:py-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            {/* Left Copy & Metrics */}
            <div className="min-w-0 max-w-xl flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B942]/60 bg-[#F5B942]/18 px-3 py-1 font-mono-num text-[10px] font-extrabold tracking-[0.1em] text-[#FCD377] shadow-[0_0_18px_-4px_rgba(245,185,66,0.45)] backdrop-blur-md">
                  <Sparkles className="h-3 w-3 text-[#F5B942]" />
                  {activeBanner.badge}
                </span>
                <p className="vault-gold-title text-[10px]">{activeBanner.eyebrow}</p>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBanner.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <h2 className="text-xl font-bold tracking-tight text-white sm:text-3xl">
                    {activeBanner.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                    {activeBanner.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Countdown + Pool Claimed Meter */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/14 bg-[#060E1F]/88 px-3 py-1.5 font-mono-num text-xs text-slate-200 backdrop-blur-md">
                  <Clock className="h-3.5 w-3.5 text-[#F5B942]" />
                  <span className="text-slate-400">Ends</span>
                  <span className="font-bold text-white">
                    {formatOfferCountdown(secondsLeft)}
                  </span>
                </div>

                <div className="min-w-[175px] flex-1 max-w-[230px] rounded-xl border border-[#10B981]/30 bg-[#060E1F]/86 px-3 py-1.5 backdrop-blur-md">
                  <div className="flex items-center justify-between font-mono-num text-[10px] font-bold">
                    <span className="text-[#10B981]">{activeBanner.claimedLabel}</span>
                    <span className="text-slate-400">{activeBanner.rewardHighlight}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#38D4FF] via-[#10B981] to-[#F5B942] transition-all duration-500"
                      style={{ width: `${activeBanner.claimedPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hero CTA */}
            <div className="flex shrink-0 flex-col items-start gap-2 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              {isClaimed ? (
                <span className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#10B981]/50 bg-[#10B981]/18 px-5 py-2.5 text-sm font-bold text-[#10B981] backdrop-blur-md">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Bonus Claimed</span>
                </span>
              ) : (
                <GoldVaultButton
                  size="lg"
                  onClick={() => {
                    if (isInProgress) {
                      onOpenOffers?.('offers', activeBanner.offerId);
                    } else {
                      onClaimOffer?.(activeBanner.offerId);
                    }
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  <span>
                    {isInProgress
                      ? activeBanner.ctaLabel
                      : `Claim ${activeBanner.rewardHighlight}`}
                  </span>
                </GoldVaultButton>
              )}
            </div>
          </div>

          {/* Bottom Indicator Dots & Swipe Cue */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2" role="tablist" aria-label="Carousel slides">
              {banners.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  aria-label={`View slide ${idx + 1}: ${b.title}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    idx === activeIdx
                      ? 'w-7 bg-[#F5B942] shadow-[0_0_12px_rgba(245,185,66,0.85)]'
                      : 'w-2 bg-slate-500/70 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>

            <span className="font-mono-num text-[10px] tracking-[0.1em] text-slate-400">
              {activeIdx + 1} / {count} • SWIPE OR CLICK DOTS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
